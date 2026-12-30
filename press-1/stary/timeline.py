"""Время кадров → out/tl.json"""
import json, shutil
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('start', [('b1', .45)], .15), ('i0', [('b2', .02)], .55), ('i1', [('b3', .02)], .45), ('i2', [('b4', .02)], .55), ('i3', [('b5', .02)], 1.0), ('q1', [('r1', .05)], .05), ('kto', [('k1', .05)], .10), ('ooo', [], 1.15), ('izv', [('u1', .05)], .35), ('niper', [('u2', .02)], .65), ('grab', [('t1', .05)], .15), ('polozh', [('b6', .02)], .15), ('q2', [('r2', .10)], .15), ('voda', [('n1', .55)], .55), ('smeh', [], 1.5), ('slysh', [('k2', .05)], .10), ('skinul', [('n2', .75)], .45), ('chit', [('k3', .45)], .35), ('oborot', [], 1.35), ('tma', [], 2.3), ('chemp', [('b7', .55)], .35), ('vopros', [('n3', .25)], .50), ('fin', [], 2.7)]
t = 0; shots = []; vo = []
for n, v, tail in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t += tail; shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); shutil.copy('vo/lips.json', 'out/lips.json'); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
