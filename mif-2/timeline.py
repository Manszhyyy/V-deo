"""Время кадров → out/tl.json"""
import json, shutil
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json')); c = round(W['v01'][4][1], 2)
S = [('ban1', [], 0, c), ('ban2', [('v01', -c + .05)], .35, 0), ('kartaT', [('v02', .05)], .20, 0), ('kartaK', [('v03', .05)], .20, 0), ('tartar', [('v04', .05)], .20, 0), ('udar', [('v05', .05)], .55, 0), ('mig', [('v06', .15)], .75, 0), ('zmei', [('v07', .05)], .15, 0), ('sto', [('v08', .05)], .45, 0), ('kolen', [('v09', .05)], .30, 0), ('brat', [('t1', .05)], .05, 0), ('pod', [('k1', .05)], .10, 0), ('stuk', [('v10', .05)], 1.1, 0), ('fin', [], 3.2, 0)]
t = 0; shots = []; vo = []
for n, v, tail, mn in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t = max(t + tail, a + mn); shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); shutil.copy('vo/lips.json', 'out/lips.json'); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
