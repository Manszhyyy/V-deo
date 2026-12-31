"""Время кадров → tl.json"""
import json
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('son', [('v1', .55)], .45), ('stol', [('v2', .05)], .45), ('dos', [('v3', .10)], .65), ('prav', [('v4', .05)], .35), ('tren', [('v5', .05)], .70), ('mych', [('v6', .05)], .30), ('pog', [('v7', .05)], .70), ('bros', [('v8', .10)], 1.75), ('ura', [('v9', .15)], .95), ('bud', [('v10', .35)], .35), ('ode', [('v11', .10)], 1.35), ('vybor', [('v12', .05)], 1.9)]
t = 0; shots = []; vo = []
for n, v, tail in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t += tail; shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
bit = [round(.0 + i * .5, 3) for i in range(int(t / .5) + 1)]
_o = dict(ticks=[], dur=round(t, 3), shots=shots, vo=vo, w=W, rot=json.load(open('vo/lips.json')), bit=bit); [json.dump(_o, open(f, 'w'), ensure_ascii=False) for f in ('tl.json', 'out/tl.json')]; print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
