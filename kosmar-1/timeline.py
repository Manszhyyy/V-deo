"""Время кадров и фраз → out/tl.json. Кадр: (имя, длина, [(фраза, сдвиг от начала кадра)])."""
import json, os
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('spinH', 1.72, [('v01', .12)]), ('revH', 1.45, [('v02', .04)]), ('cardH', 3.80, [('v03', .06)]), ('spinP', 1.62, [('v04', .10)]), ('revP', 2.12, [('v05', .04)]), ('cardP', 3.72, [('v06', .06)]), ('vs', 1.75, [('v07', .45)]),
     ('night', 3.80, [('v08', .05)]), ('knock', 4.75, [('v09', .72)]), ('glass', 3.35, [('v10', .05), ('drac', 1.62)]), ('quiet', 3.20, [('v11', .08)]), ('door', 6.60, [('v12', .06), ('mama', 4.08)]), ('yell', 3.35, [('v13', .05), ('boy', 2.36)]), ('enter', 2.65, [('v14', .72)]), ('three', 2.45, [('v15', .08)]),
     ('wall', 2.45, [('v16', .02)]), ('bite', 4.60, [('v17', .05)]), ('hug', 5.60, [('v18', .06)]), ('ray', 3.90, [('v19', .06)]), ('keys', 3.55, [('v20', .06)]), ('end', 2.60, [('v21', .10)])]
t = 0; shots = []; vo = []
for n, d, v in S:
    for k, o in v: vo.append(dict(id=k, a=round(t + o, 3), b=round(t + o + D[k], 3), s=n)); assert k in ('v21',) or o + D[k] < d + .05, (k, o + D[k], d)
    shots.append(dict(n=n, a=round(t, 3), b=round(t + d, 3))); t += d
for a, b in zip(vo, vo[1:]): assert b['a'] >= a['b'] - .03, (a, b)
for k in W: W[k][0][1] = min(W[k][0][1], .05)
def ticks(a, tgt):   # щелчки рулетки — та же формула, что в main.js
    o = []; p = None
    for i in range(1700): u = i / 1000; x = int(tgt - 7 * (1 - u / 1.62) ** 2.2 + 50.5) if u < 1.62 else p; (o.append(round(a + u, 3)) if p is not None and x != p else None); p = x
    return o
A = {s['n']: s['a'] for s in shots}; json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=ticks(A['spinH'], 3) + ticks(A['spinP'], 8)), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
