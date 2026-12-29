"""Время кадров → out/tl.json. (кадр, [(фраза, пауза)], хвост, не короче)"""
import json
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('start', [('v01', .12)], .45, 0), ('korabl', [('v02', .10)], .30, 0), ('veselo', [('v03', .10)], .30, 0), ('klouny', [('v04', .10)], .55, 0), ('moroz', [('v05', .10), ('h1', .25)], .25, 0), ('vniz', [('v06', .10), ('k1', .20)], .25, 0),
     ('smeshat', [('v07', .10)], .45, 0), ('ryba', [('v08', .10)], .45, 0), ('vzlet', [('h2', .05), ('v09', .10)], .60, 0), ('nebo', [('v10', .10)], .15, 0), ('chih', [('h3', .05)], 1.7, 0)]
t = 0; shots = []; vo = []
for n, v, tail, mn in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t = max(t + tail, a + mn); shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
