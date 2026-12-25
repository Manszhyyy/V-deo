"""Время кадров и фраз → out/tl.json. Кадр: (имя, фразы с паузами перед ними, хвост, не короче)."""
import json, os
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('spinH', [('v01', .12)], .12, 1.72), ('revH', [('v02', .04)], .30, 1.6), ('cardH', [('v03', .06)], .20, 0), ('spinP', [('v04', .10)], .15, 1.62), ('revP', [('v05', .04)], .60, 1.6), ('cardP', [('v06', .06)], .22, 0), ('vs', [], 1.6, 0),
     ('phone', [('v07', .25)], 2.55, 0), ('school', [('v08', .25)], .35, 0), ('door', [('x1', .85)], .20, 0), ('me', [('b1', .25)], .25, 0), ('swing', [('v09', .12)], .35, 0), ('stop', [('f1', .85)], .20, 0), ('smen', [('x2', 1.0)], .35, 0),
     ('punch', [('v10', .15)], 1.55, 0), ('ten', [('f2', .12)], .20, 0), ('run', [('v11', .25)], 1.5, 0), ('tired', [('x3', .15)], .85, 0), ('ko', [('v12', .15)], .50, 0), ('win', [('b2', .15)], .20, 0), ('evil', [('f3', 1.05)], .40, 0),
     ('swap', [('v13', .20)], .45, 0), ('run2', [('x4', .20)], 1.5, 0), ('end', [('v14', .10)], 1.7, 0)]   # (кадр, [(фраза, пауза перед ней)], хвост, не короче)
t = 0; shots = []; vo = []
for n, v, tail, mn in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t = max(t + tail, a + mn); shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
for a, b in zip(vo, vo[1:]): assert b['a'] >= a['b'] - .03, (a, b)
FIX = json.load(open('vo/fix.json')) if os.path.exists('vo/fix.json') else {}
for k in W: W[k][0][1] = min(W[k][0][1], .05); [W[k][int(i)].__setitem__(1, v) for i, v in FIX.get(k, {}).items()]
def ticks(a, tgt):   # щелчки рулетки — та же формула, что в main.js
    o = []; p = None
    for i in range(1700): u = i / 1000; x = int(tgt - 7 * (1 - u / 1.62) ** 2.2 + 50.5) if u < 1.62 else p; (o.append(round(a + u, 3)) if p is not None and x != p else None); p = x
    return o
A = {s['n']: s['a'] for s in shots}; json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=ticks(A['spinH'], 3) + ticks(A['spinP'], 8)), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
