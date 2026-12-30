"""Время кадров → out/tl.json"""
import json, shutil
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('gor', [('v1', .05)], .10), ('ceny', [('v2', .02)], .15), ('bogach', [('v3', .03)], .45), ('ya', [('v4', .05)], 2.5), ('kredit', [('v5', .05)], .05), ('vzyal', [('v6', .05)], .75), ('noch', [('v7', .20)], .55), ('dver', [('k1', .45)], .15), ('otj', [('v8', .10)], .15), ('dolg', [('k2', .05)], .10), ('kuh', [('v9', .05)], .45), ('mam', [('m1', .05)], .10), ('pal', [('v10', .05)], 2.4), ('avt', [('k3', .20)], .45), ('tar', [('m2', .10)], .05), ('fin', [], 3.6)]
t = 0; shots = []; vo = []
for n, v, tail in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t += tail; shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); shutil.copy('vo/lips.json', 'out/lips.json'); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
