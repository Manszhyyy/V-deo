"""Время кадров → out/tl.json. Кадры w1 w2 w3 — выходы: 5 с без голоса, сюда автор ставит песни"""
import json, shutil
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('gor', [('v1', .05)], .10, 0), ('prav', [('v2', .03)], .20, 0), ('k1', [('a1', .05)], .25, 0), ('w1', [], 5.0, 0), ('r1', [('a2', .05)], .30, 0), ('k2', [('b1', .05)], .25, 0), ('w2', [], 5.0, 0), ('r2', [('b2', .05)], .35, 0), ('k3', [('c1', .05)], .25, 0), ('w3', [], 5.0, 0), ('r3', [('c2', .05)], .35, 0), ('tih', [('d1', .20)], 1.5, 0), ('cena', [('p1', .05)], .10, 0), ('zvon', [('d2', .05)], 1.15, 0), ('mama', [('m1', .05)], .35, 0), ('prod', [('p2', .05)], .10, 0), ('fin', [('d3', .10)], 2.6, 0)]
t = 0; shots = []; vo = []
for n, v, tail, mn in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t = max(t + tail, a + mn); shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); shutil.copy('vo/lips.json', 'out/lips.json'); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
