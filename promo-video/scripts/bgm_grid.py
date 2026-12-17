import json, numpy as np, librosa
from scipy.signal import butter, sosfilt, find_peaks
from pathlib import Path

SRC = r"C:/Users/26423/.claude/skills/video-shotcraft/assets/audio/bgm/bgm-tech-house.mp3"
BGM_START_F = 28  # film frame at which BGM source t=0 starts

y, sr = librosa.load(SRC, sr=None, mono=True, duration=40.0)
# percussive separation for onset analysis
y_h, y_p = librosa.effects.hpss(y)

# 1) librosa beat track over the full loaded range, then fit grid on 15.5..40s
tempo, beats = librosa.beat.beat_track(y=y_p, sr=sr, tightness=400, units='time')
beats = np.array(beats)
beats = beats[beats > 15.0]
i = np.arange(len(beats))
A = np.vstack([i, np.ones_like(i)]).T
(T, t0_hi), *_ = np.linalg.lstsq(A, beats, rcond=None)
res = beats - (t0_hi + i * T)
print(f'late-section fit: BPM={60/T:.4f} T={T:.6f} t0_hi={t0_hi:.4f} max_res={np.abs(res).max()*1000:.1f}ms')

# extrapolate back to first beat > 0
n_back = int(np.floor(t0_hi / T))
t0 = t0_hi - n_back * T
print('extrapolated t0 (first grid beat >=0):', round(t0,4), 'beat index shift', -(n_back))

# 2) onset peaks on percussive signal for snap / verification
hop = 128
oenv = librosa.onset.onset_strength(y=y_p, sr=sr, hop_length=hop)
ot = librosa.times_like(oenv, sr=sr, hop_length=hop)
peaks, props = find_peaks(oenv, height=np.percentile(oenv, 75), distance=int(0.09*sr/hop))
ptimes = ot[peaks]

# grid candidates: 0.5x, 1x, 2x
def eval_grid(t0c, Tc, times):
    # match each grid beat to nearest peak within 60ms
    n = int((times[-1]-t0c)/Tc)+1
    grid = t0c + np.arange(n)*Tc
    diffs=[]; matched=0
    for t in grid:
        d = times[np.abs(times-t) <= 0.06] - t
        if len(d):
            # nearest peak
            j = np.argmin(np.abs(d)); diffs.append(d[j])
        else:
            diffs.append(np.nan)
    diffs=np.array(diffs); v=diffs[~np.isnan(diffs)]
    return {'beats':n,'match_rate':round(float(len(v)/n),3),'mean_abs_ms':round(float(np.abs(v).mean()*1000),1) if len(v) else None,'max_abs_ms':round(float(np.abs(v).max()*1000),1) if len(v) else None,'drift_ms_per_min':None}

cands=[]
for mult,label in [(0.5,'0.5x'),(1.0,'1x'),(2.0,'2x')]:
    Tc=T/mult; t0c=t0
    # verify on high-energy region peaks only (15.5-38s)
    tm = ptimes[(ptimes>15.5)&(ptimes<38)]
    r=eval_grid(t0c,Tc,tm); r['cand']=label; r['T']=round(Tc,6); r['bpm']=round(60/Tc,3)
    cands.append(r)
print(json.dumps(cands, indent=1))

# refine grid using early+late peaks matched to extrapolated grid (within 35ms)
n = int((40 - t0)/T)+1
grid = t0 + np.arange(n)*T
matched_t=[]; matched_n=[]
for k,t in enumerate(grid):
    if t>38: break
    d = ptimes[np.abs(ptimes-t)<=0.035] - t
    if len(d):
        j=np.argmin(np.abs(d)); matched_t.append(t + d[j]); matched_n.append(k)
matched_t=np.array(matched_t); matched_n=np.array(matched_n)
A2=np.vstack([matched_n, np.ones_like(matched_n)]).T
(T2, t0_2), *_ = np.linalg.lstsq(A2, matched_t, rcond=None)
res2 = matched_t-(t0_2+matched_n*T2)
print(f'refined fit over {len(matched_n)} matched beats: BPM={60/T2:.4f} T={T2:.6f} t0={t0_2:.4f} max_res={np.abs(res2).max()*1000:.1f}ms mean={np.abs(res2).mean()*1000:.1f}ms')

# drum band envelopes (10ms frames)
def band_env(y, sr, lo, hi):
    sos=butter(4,[lo,hi],btype='band',fs=sr,output='sos'); ye=sosfilt(sos,y)
    env=librosa.onset.onset_strength(y=ye, sr=sr, hop_length=256); t=librosa.times_like(env, sr=sr, hop_length=256); return env,t
kick,k_t=band_env(y_p,sr,40,160)
body,b_t=band_env(y_p,sr,150,500)
snap,s_t=band_env(y_p,sr,1500,4000)
hat,h_t=band_env(y_p,sr,6000,14000)
def at(env,times,t,win=0.035):
    m=(times>=t-win)&(times<=t+win); return float(env[m].max()) if m.any() else 0.0

# grid in film frames: film_t = BGM_START_F/30 + source_t
grid_t = t0_2 + np.arange(int((30.0-BGM_START_F/30 - t0_2)/T2)+1)*T2
rows=[]
for k,t in enumerate(grid_t):
    film = (BGM_START_F/30 + t)*30
    rows.append({'beat':k,'src_s':round(float(t),4),'film_f':round(float(film),2),
                 'kick':round(at(kick,k_t,t),1),'body':round(at(body,b_t,t),1),'snap':round(at(snap,s_t,t),1),'hat':round(at(hat,h_t,t),1)})
print('\nbeat table (film coords, BGM starts at f%d):'%BGM_START_F)
for r in rows:
    print(f"b{r['beat']:02d} src={r['src_s']:6.3f}s film={r['film_f']:6.2f}  kick={r['kick']:5.1f} body={r['body']:5.1f} snap={r['snap']:5.1f} hat={r['hat']:5.1f}")
# RMS per film second from source 0..30
rms=librosa.feature.rms(y=y, frame_length=2048, hop_length=512)[0]; rt=librosa.times_like(rms,sr=sr,hop_length=512)
print('\nsource RMS per 1s (0-30s):', ' '.join(f'{rms[(rt>=s)&(rt<s+1)].mean():.2f}' for s in range(30)))

out = {'file':SRC,'bgmStartFrame':BGM_START_F,'bpm':float(60/T2),'T':float(T2),'t0':float(t0_2),
       'beats_film':[r['film_f'] for r in rows],'rows':rows,
       'grid_candidates':cands,
       'fit':{'n':int(len(matched_n)),'max_res_ms':float(np.abs(res2).max()*1000),'mean_res_ms':float(np.abs(res2).mean()*1000)}}
Path('analysis/beat_data.json').write_text(json.dumps(out,ensure_ascii=False,indent=1),encoding='utf-8')
print('\nwrote analysis/beat_data.json')
