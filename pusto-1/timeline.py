"""Время кадров → out/tl.json"""
import json, shutil
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('sin', [('n1', .02)], .10, 0), ('kras', [('s1', .02)], .02, 0), ('pust', [('s2', .02)], .10, 0), ('sled', [('s3', .05)], .45, 1.7), ('gas', [('n2', .05)], .25, 0), ('prop', [('n3', .03)], .15, 0), ('moln', [('n4', .03)], .45, 0), ('zev', [('s4', .05)], .30, 0), ('odna', [('n5', .05)], .20, 0), ('neob', [('s5', .10)], .45, 1.9), ('nadp', [('n6', .05)], .25, 0), ('fon', [('n7', .05)], .20, 0), ('za', [('s6', .05)], 0, 0), ('fin', [], 2.9, 0)]
t = 0; shots = []; vo = []
for n, v, tail, mn in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t = max(t + tail, a + mn)
    if n == 'za': t = a + .05 + W['s6'][3][1] + .42   # обрыв на полуслове
    shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
vo[-1]['b'] = min(vo[-1]['b'], shots[-2]['b'])
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); shutil.copy('vo/lips.json', 'out/lips.json'); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
