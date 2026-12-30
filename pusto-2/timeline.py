"""Время кадров → out/tl.json"""
import json, shutil
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('fon', [('p1', .02)], .05, 0), ('kol', [('p2', .02)], .02, 0), ('svet', [('p3', .02)], .25, 0), ('nol', [('p4', .03)], .10, 0), ('ruk', [('p5', .03)], .10, 0), ('isch', [('p6', .02)], .20, 0), ('boit', [('p7', .03)], .10, 0), ('mol', [('p8', .03)], .10, 0), ('lam', [('p9', .05)], .20, 0), ('vid', [('p10', .05)], .55, 0), ('mal', [('p11', .10)], .45, 0), ('pry', [('p12', .05)], .35, 0), ('cher', [('p13', .10)], .90, 0), ('fin', [], 3.0, 0)]
t = 0; shots = []; vo = []
for n, v, tail, mn in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t = max(t + tail, a + mn); shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); shutil.copy('vo/lips.json', 'out/lips.json'); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
