"""Время кадров и фраз → out/tl.json. Кадр: (имя, фраза, пауза перед ней, хвост после)."""
import json
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('intro', 'v01', .15, .15), ('s1', 'v02', .05, .55), ('s2', 'v03', .05, .40), ('s3', 'v04', .05, .20), ('s4', 'v05', .05, 1.05), ('enemy', 'v06', .10, .75), ('vs', 'v07', .15, .55), ('f1', 'v08', .10, .55), ('f2', 'v09', .05, .65), ('f3', 'v10', .05, .75), ('f4', 'v11', .05, .75), ('win', 'v12', .10, .45), ('end', 'v13', .10, 2.7)]
t = 0; shots = []; vo = []
for n, k, g, e in S: vo.append(dict(id=k, a=round(t + g, 3), b=round(t + g + D[k], 3), s=n)); L = g + D[k] + e; shots.append(dict(n=n, a=round(t, 3), b=round(t + L, 3))); t += L
for k in W: W[k][0][1] = min(W[k][0][1], .05)
for k, v in dict(v02=[.02, 1.36], v03=[.08, 1.36], v04=[.02, 1.34, 1.62, 2.76], v05=[.04, 1.58, 2.15, 3.24, 3.5]).items():   # начала слов по громкости: распознавание тут ошибается
    for q, t0 in zip(W[k], v): q[1] = t0
W['v06'][9][1] = 4.86; W['v09'][6][1] = 2.7; W['v09'][7][1] = 2.86
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
