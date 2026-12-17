# Measure the rendered audio pipeline offset (OUTPUT_AUDIO_OFFSET_F) and beat/SFX residuals.
# Usage: python scripts/measure_sync.py out/promo.mp4 [--cand 1.28]
# Method: decode rendered audio (mono 48k) and each source file, normalized cross-correlation
# of the rendered window against the source waveform; the peak position gives the actual
# placement frame. No assumptions besides the candidate offset used to size the search window.
import json, re, subprocess, sys
from pathlib import Path

import imageio_ffmpeg
import numpy as np
from scipy.signal import correlate

ROOT = Path(__file__).resolve().parent.parent
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
SR = 48000
FPS = 30
S = SR // FPS  # samples per frame


def decode(path: Path) -> np.ndarray:
    out = subprocess.run(
        [FFMPEG, '-v', 'error', '-i', str(path), '-vn', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
        capture_output=True, check=True,
    ).stdout
    return np.frombuffer(out, dtype=np.float32).astype(np.float64)


def src_consts():
    t = (ROOT / 'src' / 'Main.tsx').read_text(encoding='utf-8')
    beat0 = float(re.search(r'SOURCE_BEAT0 = ([0-9.]+)', t).group(1))
    bint = float(re.search(r'BEAT_INT = ([0-9.]+)', t).group(1))
    off = float(re.search(r'OUTPUT_AUDIO_OFFSET_F = ([0-9.]+)', t).group(1))
    bgm_start = int(round(float(re.search(r'BGM_SOURCE_START_F = ([0-9.]+)', t).group(1)) - off))
    return beat0, bint, off, bgm_start


def search(rendered: np.ndarray, src: np.ndarray, exp_start_f: float, half_frames: int = 24):
    """Find where `src` actually starts in `rendered` near exp_start_f (frames)."""
    a = max(0, int(round((exp_start_f - half_frames) * S)))
    b = min(len(rendered), a + len(src) + int(2 * half_frames * S))
    win = rendered[a:b]
    if len(win) < len(src):
        return None
    c = correlate(win, src, mode='valid', method='fft')
    # normalise by local energy of the rendered window
    csum = np.concatenate([[0.0], np.cumsum(win * win)])
    e = csum[len(src):] - csum[:-len(src)]
    denom = np.sqrt(np.maximum(e, 1e-12)) * np.linalg.norm(src)
    score = c / denom
    k = int(np.argmax(score))
    start = (a + k) / S
    return start, float(score[k])


def main():
    mp4 = (ROOT / sys.argv[1]).resolve() if not Path(sys.argv[1]).is_absolute() else Path(sys.argv[1])
    beat0, bint, off_const, bgm_start = src_consts()
    cand = off_const
    for i, arg in enumerate(sys.argv):
        if arg == '--cand':
            cand = float(sys.argv[i + 1])
    print(f'file={mp4.name}  cand_offset={cand}  BGM_START={bgm_start}')
    R = decode(mp4)
    print(f'rendered audio: {len(R) / SR:.3f}s')

    # ── SFX probes: (label, source file, target peak frame, source peak lag frames) ──
    probes = [
        ('S0 soft-hit', 'sfx/fs-653910.mp3', 10, 0.45),
        ('S1 Switch', 'sfx/fs-842480.mp3', 95, 0.15),
        ('S1 LowThud', 'sfx/fs-879272.mp3', 119, 0.45),
        ('S1 Impact', 'sfx/fs-558238.mp3', 180, 4.35),
        ('S2 LowThud', 'sfx/fs-879272.mp3', 269, 0.45),
        ('S3 key 1', 'sfx/fs-348239.mp3', 399, 0.45),
        ('S3 click', 'sfx/fs-678248.mp3', 428, 14.55),
        ('S4 click chip', 'sfx/fs-678248.mp3', 587, 14.55),
        ('S5 click label', 'sfx/fs-678248.mp3', 710, 14.55),
        ('S6 RiserHit', 'sfx/fs-511865.mp3', 805, 24.15),
        ('S6 LowThud', 'sfx/fs-879272.mp3', 805, 0.45),
    ]
    print('\n── SFX probes ──')
    offs = []
    cache = {}
    for label, rel, target, lag in probes:
        if rel not in cache:
            cache[rel] = decode(ROOT / 'public' / 'audio' / rel)
        src = cache[rel]
        exp_from = round(target - lag - cand)
        exp_start = exp_from + cand  # where the source's t=0 should land with the candidate offset
        narrow = rel in ('sfx/fs-678248.mp3', 'sfx/fs-348238.mp3', 'sfx/fs-348239.mp3', 'sfx/fs-842480.mp3')
        res = search(R, src, exp_start, half_frames=6 if narrow else 24)
        if res is None:
            print(f'{label:16s} no window'); continue
        m, sc = res
        off = m - exp_from
        offs.append(off)
        print(f'{label:16s} seq_from={exp_from:4d}  measured_start={m:8.2f}  offset={off:6.2f}f  score={sc:.3f}')
    if offs:
        med = float(np.median(offs))
        inl = [o for o in offs if abs(o - med) <= 1.0]
        outl = [o for o in offs if abs(o - med) > 1.0]
        if inl:
            med = float(np.median(inl))
        print(f'median SFX offset = {med:.2f}f   inliers {len(inl)}/{len(offs)} range {min(inl):.2f}-{max(inl):.2f}f'
              + (f'   outlier probes (overlapping sibling cue, excluded): {outl}' if outl else ''))
    else:
        med = cand

    # ── BGM probes: windows with strong music, correlate against the source track ──
    print('\n── BGM probes (window -> source time) ──')
    bgm = decode(ROOT / 'public' / 'audio' / 'bgm.mp3')
    windows = [(40, 88), (222, 264), (560, 640), (640, 700), (700, 770), (820, 870)]
    for w0, w1 in windows:
        rw = R[w0 * S:w1 * S]
        # source slice covering the window under the candidate offset, +/- 0.4s margin
        ts = (w0 - bgm_start - cand) / FPS
        margin = 0.4
        a = max(0, int(round((ts - margin) * SR)))
        b = min(len(bgm), int(round((ts + (w1 - w0) / FPS + margin) * SR)))
        sw = bgm[a:b]
        c = correlate(sw, rw, mode='valid', method='fft')
        csum = np.concatenate([[0.0], np.cumsum(sw * sw)])
        e = csum[len(rw):] - csum[:-len(rw)]
        score = c / (np.sqrt(np.maximum(e, 1e-12)) * np.linalg.norm(rw))
        k = int(np.argmax(score))
        t_meas = (a + k) / SR
        off = w0 - bgm_start - t_meas * FPS
        sc = float(score[k])
        if sc < 0.5:
            print(f'film {w0:3d}-{w1:3d}: no BGM correlation (score={sc:.3f}) — skipped (no-BGM render?)')
            continue
        print(f'film {w0:3d}-{w1:3d}: source_t0={t_meas:8.4f}s  offset={off:5.2f}f  score={sc:.3f}')

    print('\n── residuals with measured median ──')
    print(f'measured offset ≈ {med:.2f}f')
    for n in [4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 47, 48, 51, 53, 55]:
        beat_exact = bgm_start + med + (beat0 + n * bint) * FPS
        print(f'b{n:<2d} exact={beat_exact:7.2f}  beatF(cand)={round(bgm_start + cand + (beat0 + n * bint) * FPS)}  residual={(bgm_start + med + (beat0 + n * bint) * FPS) - round(bgm_start + cand + (beat0 + n * bint) * FPS):+.2f}f')


if __name__ == '__main__':
    main()
