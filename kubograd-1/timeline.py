"""Время кадров → out/tl.json. (кадр, [(фраза, пауза)], хвост, не короче)"""
import json
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('hook', [('v01', .15)], .25, 0), ('vhod', [('v02', .55)], .30, 0), ('mashut', [('v03', .05)], .25, 0), ('glaza', [('v04', .10)], .65, 0), ('pravilo', [('v05', .10)], .35, 0), ('chasy', [('v06', .10)], .95, 0), ('temno', [('v07', .35)], .75, 0), ('okno', [('v08', .15), ('z1', .10)], .15, 0),
     ('chat', [('v09', .10), ('v10', .30)], .40, 0), ('zerk', [('v11', .15)], .55, 0), ('uje', [('v12', .20)], 1.0, 0), ('end', [('v13', .35)], 2.1, 0)]
t = 0; shots = []; vo = []
for n, v, tail, mn in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t = max(t + tail, a + mn); shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
