"""Время кадров → out/tl.json. (кадр, [(фраза, пауза)], хвост, не короче)"""
import json
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('gorod', [('v01', .10)], .20, 0), ('bus', [('s1', .10), ('v02', .15)], .30, 0), ('ischez', [('s2', .10), ('v03', .20)], .35, 0), ('dir', [('v04', .05), ('s3', .10), ('v05', .60)], .40, 0), ('klass', [('v06', .08), ('t1', .15)], .65, 0),
     ('meteor', [('v07', .15)], .90, 0), ('vse', [('k1', .10), ('k2', .15), ('v08', .30)], .35, 0), ('zvonok', [('v09', .10), ('m1', .15)], .15, 0), ('lozh', [('t2', .15)], .60, 0), ('sila', [('v10', .40)], .20, 0), ('udar', [], 1.8, 0), ('tv', [('m2', .12)], .40, 0), ('end', [('v11', .15)], 1.5, 0)]
t = 0; shots = []; vo = []
for n, v, tail, mn in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t = max(t + tail, a + mn); shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
