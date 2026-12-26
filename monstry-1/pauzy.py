"""Паузы внутри фраз рассказчика длиннее 0,34 с сжать до 0,2 с, времена слов сдвинуть. Запускать один раз после cut_vo.py"""
import soundfile as sf, numpy as np, json
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
for k in [k for k in D if k[0] == 'v']:
    y, sr = sf.read(f'vo/{k}.wav'); n = sr // 100; e = np.array([np.sqrt((y[i:i+n]**2).mean()) for i in range(0, len(y) - n + 1, n)]); q = e < .03 * e.max(); R = []; i = 0
    while i < len(q):
        if q[i]:
            j = i
            while j < len(q) and q[j]: j += 1
            if i > 0 and j - i > (34 if j < len(q) else 12): R.append((i + 10, (j - 10) if j < len(q) else j))
            i = j
        else: i += 1
    if not R: continue
    o = []; p = 0
    for a, b in R: o.append(y[p * n:a * n]); p = b
    o.append(y[p * n:]); z = np.concatenate(o); sh = lambda t: t - sum(max(0, min(t, b / 100) - a / 100) for a, b in R); W[k] = [[w, round(max(0, sh(t)), 2)] for w, t in W[k]]; sf.write(f'vo/{k}.wav', z, sr); print(k, D[k], '→', round(len(z) / sr, 2)); D[k] = round(len(z) / sr, 3)
json.dump(D, open('vo/dur.json', 'w')); json.dump(W, open('vo/words.json', 'w'), ensure_ascii=False)
