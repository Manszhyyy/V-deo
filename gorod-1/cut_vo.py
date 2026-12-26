"""Нарезка рассказа: vo/raw.wav + vo/lines.json → vo/<id>.wav, dur.json, words.json. python cut_vo.py [темп]"""
import soundfile as sf, numpy as np, json, re, sys, subprocess, difflib
from faster_whisper import WhisperModel
K = float(sys.argv[1]) if len(sys.argv) > 1 else 1.0
if K != 1: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'vo/raw.wav', '-af', f'atempo={K}', '-ar', '24000', 'vo/raw_k.wav'], check=True)
x, sr = sf.read('vo/raw_k.wav' if K != 1 else 'vo/raw.wav'); n = sr // 100; e = np.array([np.sqrt((x[i:i+n]**2).mean()) for i in range(0, len(x) - n, n)]); on = e > .02 * e.max(); L = json.load(open('vo/lines.json'))
W = [(re.sub(r'\W', '', w.word.lower()), w.start) for s in WhisperModel('medium', device='cpu', compute_type='int8', cpu_threads=4).transcribe(x if sr == 16000 else 'vo/raw_k.wav' if K != 1 else 'vo/raw.wav', language='ru', word_timestamps=True)[0] for w in s.words]; W = [w for w in W if w[0]]
tok = lambda s: [q for q in s.split() if re.search(r'\w', q)]; p = 0; st = []
for l in L:
    a = re.sub(r'\W', '', tok(l['text'])[0].lower()); i = max(range(p, min(p + 12, len(W))), key=lambda j: difflib.SequenceMatcher(None, a, W[j][0]).ratio() - .02 * (j - p)); st.append(i); p = i + 1
cut = lambda t: next((j for j in range(int((t + .12) * 100), max(0, int((t - .5) * 100)), -1) if j < len(on) and not on[max(0, j - 3):j + 1].any()), max(0, int(t * 100))) / 100
C = [0] + [cut(W[i][1]) for i in st[1:]] + [len(x) / sr]; D = {}; O = {}
for k, l in enumerate(L):
    y = x[int(C[k] * sr):int(C[k + 1] * sr)]; z = np.nonzero(np.abs(y) > .012)[0]; o = max(0, z[0] - 480); y = y[o:z[-1] + 1500].copy(); y[:200] *= np.linspace(0, 1, 200); y[-800:] *= np.linspace(1, 0, 800); y /= np.abs(y).max() / .9; sf.write(f"vo/{l['id']}.wav", y, sr); D[l['id']] = round(len(y) / sr, 3)
    t = tok(l['text']); w = W[st[k]:st[k + 1] if k + 1 < len(L) else None]; off = C[k] + o / sr
    if len(w) == len(t): O[l['id']] = [[a, round(max(0, b[1] - off), 2)] for a, b in zip(t, w)]
    else:
        q = np.array([np.sqrt((y[i:i+n]**2).mean()) for i in range(0, len(y) - n, n)]); v = np.nonzero(q > .05 * q.max())[0]; c = np.cumsum([0] + [len(a) + 1 for a in t]); O[l['id']] = [[a, round(float(v[int(c[i] / c[-1] * (len(v) - 1))]) / 100, 2)] for i, a in enumerate(t)]; print('по длине:', l['id'])
    O[l['id']][0][1] = min(O[l['id']][0][1], .05)
json.dump(D, open('vo/dur.json', 'w')); json.dump(O, open('vo/words.json', 'w'), ensure_ascii=False); print(D); print(json.dumps(O, ensure_ascii=False))
