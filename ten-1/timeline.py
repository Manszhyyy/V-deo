"""Время кадров → tl.json"""
import json
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('avto', [('v1', .15)], .20), ('nazad', [('v2', .05)], .40), ('dver', [('v3', .35)], .30), ('ushel', [('v4', .75)], .85), ('urok', [('v5', .10)], .45), ('ten', [('v6', .10)], .55), ('zakaz', [('v7', .15)], .35), ('krysha', [('v8', .10)], .70), ('otec', [('v9', .45)], .55), ('golos', [('b1', .10), ('b2', .30)], .35), ('kolco', [('v10', .05)], .50), ('vybor', [('v11', .10)], 2.9)]
t = 0; shots = []; vo = []
for n, v, tail in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t += tail; shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
bit = [round(.0 + i * .5, 3) for i in range(int(t / .5) + 1)]
_o = dict(ticks=[], dur=round(t, 3), shots=shots, vo=vo, w=W, rot=json.load(open('vo/lips.json')), bit=bit); [json.dump(_o, open(f, 'w'), ensure_ascii=False) for f in ('tl.json', 'out/tl.json')]; print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
