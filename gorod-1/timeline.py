"""Время кадров → out/tl.json. (кадр, [(фраза, пауза перед ней)], хвост, не короче)"""
import json
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('pusto', [('v0', .15)], .35, 0), ('komment', [('v1', .10)], .85, 4.0), ('primer', [('v2', .15)], .75, 0), ('imya', [('v3', .10)], .55, 0), ('net', [('v4', .75)], 1.15, 0), ('dom', [('v5', .15)], 1.7, 3.6), ('ostalos', [('v6', .15)], .40, 0), ('final', [('v7', .10)], 1.9, 0)]
t = 0; shots = []; vo = []
for n, v, tail, mn in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t = max(t + tail, a + mn); shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
