import sys, json, numpy as np, librosa
from scipy.signal import butter, sosfilt
from pathlib import Path

def band_env(y, sr, lo, hi):
    sos = butter(4, [lo, hi], btype='band', fs=sr, output='sos')
    ye = sosfilt(sos, y)
    env = librosa.onset.onset_strength(y=ye, sr=sr)
    times = librosa.times_like(env, sr=sr)
    return env, times

def analyze(path, dur=None, out=None):
    y, sr = librosa.load(path, sr=None, mono=True, duration=dur)
    print('loaded', Path(path).name, 'sr', sr, 'len', round(len(y)/sr,2), 's')
    tempo, beats = librosa.beat.beat_track(y=y, sr=sr, tightness=400, units='time')
    print('librosa tempo', tempo, 'beats', len(beats))
    i = np.arange(len(beats)); A = np.vstack([i, np.ones_like(i)]).T
    (T, t0), *_ = np.linalg.lstsq(A, beats, rcond=None)
    bpm = 60.0 / T
    residual = beats - (t0 + i * T)
    print(f'GRID BPM={bpm:.3f} t0={t0:.4f}s T={T:.5f}s residual max {np.abs(residual).max()*1000:.1f}ms mean {np.abs(residual).mean()*1000:.1f}ms')
    # beat indices actually returned
    print('first 12 beats', [round(float(b),3) for b in beats[:12]])
    # band envelopes
    yp = librosa.effects.hpss(y)[1]
    kick, kt = band_env(yp, sr, 40, 160)
    snare_lo, st = band_env(yp, sr, 150, 500)
    snare_hi, _ = band_env(yp, sr, 1000, 3000)
    snare = snare_lo * (snare_hi[:len(snare_lo)] if len(snare_hi)>=len(snare_lo) else snare_hi)
    hihat, ht = band_env(yp, sr, 6000, 14000)
    hop_s = kt[1]-kt[0]
    print('env hop', round(hop_s,4), 'frames', len(kick))
    # grid stats over 0..dur
    n_beats = int((len(y)/sr - t0)/T) + 1
    grid = t0 + np.arange(n_beats)*T
    def at(env, times, t, win=0.04):
        m = (times >= t-win) & (times <= t+win)
        return float(env[m].max()) if m.any() else 0.0
    ks = [at(kick, kt, t) for t in grid]
    ss = [at(snare, st, t) for t in grid]
    hs = [at(hihat, ht, t) for t in grid]
    ks=np.array(ks); ss=np.array(ss); hs=np.array(hs)
    # half-beat energies for comparison
    kh = np.array([at(kick, kt, t+T/2) for t in grid])
    print('kick mean on-beat %.2f half-beat %.2f' % (ks.mean(), kh.mean()))
    # RMS per beat
    rms = librosa.feature.rms(y=y)[0]
    rt = librosa.times_like(rms, sr=sr)
    rbeats = [float(rms[(rt>=t-T/2)&(rt<t+T/2)].mean()) for t in grid]
    print('BPM', round(float(bpm),2))
    print('beat # : time(s) : frame@30 : kick : snare : hihat : rms')
    for n in range(min(n_beats, 70)):
        print(f'{n:3d}  {grid[n]:7.3f}  f={grid[n]*30:7.2f}  k={ks[n]:6.2f} s={ss[n]:6.2f} h={hs[n]:6.2f} rms={rbeats[n]:.3f}')
    if out:
        data = {'file': str(path), 'bpm': float(bpm), 't0': float(t0), 'T': float(T), 'beats':[float(b) for b in beats],
                'grid':[float(t) for t in grid], 'kick':[float(v) for v in ks], 'snare':[float(v) for v in ss],
                'hihat':[float(v) for v in hs], 'rms':rbeats}
        Path(out).write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding='utf-8')
        print('wrote', out)

if __name__ == '__main__':
    analyze(sys.argv[1], float(sys.argv[2]) if len(sys.argv)>2 else None, sys.argv[3] if len(sys.argv)>3 else None)
