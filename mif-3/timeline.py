"""Время кадров → out/tl.json"""
import json, shutil
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json')); c = round(next(b for a, b in W['v01'] if a.startswith('Синие')), 2)
S = [('ban1', [], 0, c), ('ban2', [('v01', -c + .05)], .35, 0), ('kartaT', [('v02', .05)], .20, 0), ('kartaK', [('v03', .05)], .20, 0), ('pesok', [('v04', .05)], .25, 0), ('tartar', [('v05', .05)], .25, 0), ('noch', [('v06', .05)], .20, 0), ('otdai', [('t1', .05)], .05, 0), ('stena', [('v07', .05)], .50, 0), ('mig', [('v08', .15)], .70, 0), ('zmei', [('v09', .05)], .30, 0), ('kteb', [('v10', .05)], .15, 0), ('vopros', [('m1', .15)], .35, 0), ('otdal', [('v11', .05)], .20, 0), ('spas', [('t2', .05)], .10, 0), ('obn', [('v12', .05)], .30, 0), ('utro', [('v13', .10)], 3.4, 0)]
t = 0; shots = []; vo = []
for n, v, tail, mn in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t = max(t + tail, a + mn); shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); shutil.copy('vo/lips.json', 'out/lips.json'); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
