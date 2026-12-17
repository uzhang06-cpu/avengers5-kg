# Mix QA on the two rendered deliverables: per-cue audibility, clipping, BGM level.
# Usage: python scripts/measure_mix.py out/promo.mp4 out/promo-nobgm.mp4
# R = with BGM, N = without BGM (SFX only). BGM estimate = R - N (linear mix before AAC).
import json, subprocess, sys
from pathlib import Path

import imageio_ffmpeg
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
SR = 48000
FPS = 30
S = SR // FPS


def decode(path):
    # true stereo (2 ch) so peaks/energies are per-channel; -ac 1 would downmix and overstate peaks
    out = subprocess.run(
        [FFMPEG, '-v', 'error', '-i', str(path), '-vn', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
        capture_output=True, check=True,
    ).stdout
    return np.frombuffer(out, dtype=np.float32).astype(np.float64).reshape(-1, 2)


def rms(x):
    return np.sqrt(np.mean(x ** 2)) if x.size else 0.0


def db(x):
    return 20 * np.log10(max(float(x), 1e-9))


def main():
    R = decode(Path(sys.argv[1]).resolve())
    N = decode(Path(sys.argv[2]).resolve())
    T = json.loads((ROOT / 'analysis' / 'timeline.json').read_text(encoding='utf-8'))
    total = int(T['TOTAL'] if 'TOTAL' in T else 900)
    L = min(len(R), len(N), total * S)
    R, N = R[:L], N[:L]
    B = R - N
    print(f'len R={len(R) / SR:.3f}s N={len(N) / SR:.3f}s  (film {total / FPS:.2f}s)')
    print(f'master peak (per channel): withBGM L/R={db(np.abs(R[:, 0]).max()):.2f}/{db(np.abs(R[:, 1]).max()):.2f} dBFS  '
          f'nobgm L/R={db(np.abs(N[:, 0]).max()):.2f}/{db(np.abs(N[:, 1]).max()):.2f} dBFS   '
          f'samples>=0.999: R={int((np.abs(R) >= 0.999).sum())} N={int((np.abs(N) >= 0.999).sum())}')
    print(f'overall RMS: withBGM={db(rms(R)):.2f}  nobgm(SFX)={db(rms(N)):.2f}  bgm-est={db(rms(B)):.2f} dBFS')

    off = T['OUTPUT_AUDIO_OFFSET_F']
    lag = T['SOURCE_PEAK_LAG_F']
    print('\n── per-cue audibility (nobgm = SFX-only; bgm-est = R - N) ──')
    print(f'{"#":>2} {"from":>4} {"peak":>4} {"vol":>4} {"sfx_pk":>7} {"sfx_rms":>8} {"bgm_rms":>8} {"snr":>6} {"pk-bgm":>6}  label')
    bad = []
    for i, c in enumerate(T['SFX']):
        src = c['src']
        pk_target = c['from'] + lag.get(src, 0) + off
        s0 = max(0, int((pk_target - 2) * S)); s1 = min(L, int((pk_target + 2) * S))
        w0 = max(0, int((pk_target - 4) * S)); w1 = min(L, int((pk_target + 4) * S))
        pk = np.abs(N[s0:s1]).max() if s1 > s0 else 0
        srms = rms(N[w0:w1])
        brms = rms(B[w0:w1])
        snr = db(srms) - db(brms)
        # audibility criterion: the cue's peak must clear BGM by >= 6 dB (transient clicks/keys are
        # judged by peak, not by +-4f RMS, which is mostly silence for short clicks)
        flag = ''
        if db(pk) < -14 or db(pk) - db(brms) < 6:
            flag = '  <-- CHECK'; bad.append((i, c['label'], round(db(pk), 1), round(db(pk) - db(brms), 1)))
        print(f'{i:2d} {c["from"]:4d} {pk_target:4.0f} {c["volume"]:4.2f} {db(pk):7.1f} {db(srms):8.1f} {db(brms):8.1f} {snr:+6.1f} {db(pk) - db(brms):+6.1f}  {c["label"]}{flag}')
    print(f'\nflagged cues: {len(bad)}')
    for b in bad:
        print('  ', b)

    # BGM level by section (estimated clean of SFX)
    print('\n── BGM-estimated RMS by section (dBFS) ──')
    for name, a, b in [('S0 0-94', 0, 94), ('S1 94-210', 94, 210), ('cardA 210-268', 210, 268), ('S2 268-384', 268, 384),
                       ('S3 384-500', 384, 500), ('cardB 500-558', 500, 558), ('S4 558-674', 558, 674), ('S5 674-776', 674, 776),
                       ('S6 776-900', 776, 900), ('drop 500-700', 500, 700)]:
        seg = B[int(a * S):int(b * S)]
        if len(seg):
            print(f'  {name:14s} rms={db(rms(seg)):6.1f}  peak={db(np.abs(seg).max()):6.1f}')


if __name__ == '__main__':
    main()
