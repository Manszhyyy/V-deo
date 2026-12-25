"""Нарезка по словам whisper и тишине → vo/v0..v5.wav, vo/dur.json"""
import soundfile as sf, numpy as np, json
from faster_whisper import WhisperModel
x, sr = sf.read('vo/raw.wav'); n = 240; e = np.array([np.sqrt((x[i:i+n]**2).mean()) for i in range(0, len(x)-n, n)]); on = e > .02*e.max()
W = [w for s in WhisperModel('medium', device='cpu', compute_type='int8', cpu_threads=4).transcribe('vo/raw.wav', language='ru', word_timestamps=True)[0] for w in s.words]; print([(w.word.strip(), round(w.start, 2), round(w.end, 2)) for w in W])
st = [W[q].start for q in (0, 2, 5, 8, 11, 14)]   # первое слово каждой фразы
st += [len(x)/sr]
D = {}
for i in range(6):
    a = st[i]; b = st[i+1]
    # граница — середина самой длинной тишины перед следующей фразой
    def cut(t):
        if t >= len(x)/sr - .01: return len(x)/sr
        lo, hi = int((t-.45)*100), int((t+.45)*100); lo = max(lo, 0); q = [j for j in range(lo, min(hi, len(on))) if not on[j]]; return (q[len(q)//2] if q else lo)/100
    y = x[int((cut(a) if i else 0)*sr):int(cut(b)*sr)]; k = np.nonzero(np.abs(y) > .015)[0]; y = y[max(0, k[0]-480):k[-1]+1600].copy(); y[:200] *= np.linspace(0, 1, 200); y[-900:] *= np.linspace(1, 0, 900); y = y/np.abs(y).max()*.9; sf.write(f'vo/v{i}.wav', y, sr); D[f'v{i}'] = round(len(y)/sr, 3)
json.dump(D, open('vo/dur.json', 'w')); print(D)
