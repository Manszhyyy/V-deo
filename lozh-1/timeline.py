"""Время кадров → out/tl.json. (кадр, [(фраза, пауза)], хвост, не короче)"""
import json
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('gorod', [('v01', .10)], .15, 0), ('bus', [('s1', .10), ('v02', .10)], .25, 0), ('ischez', [('s2', .10), ('v03', .10)], .30, 0), ('dir', [('v04', .05), ('s3', .05), ('v05', .45)], .35, 0), ('klass', [('v06', .08), ('t1', .10)], .55, 0),
     ('meteor', [('v07', .10)], .35, 0), ('vse', [('v08', .10)], .30, 0), ('zvonok', [('v09', .10), ('m1', .10)], .10, 0), ('lozh', [('t2', .15)], .55, 0), ('sila', [('v10', .15)], .15, 0), ('udar', [], 1.7, 0), ('tv', [('m2', .10)], .35, 0), ('end', [('v11', .20)], 1.5, 0)]
t = 0; shots = []; vo = []
for n, v, tail, mn in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t = max(t + tail, a + mn); shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
