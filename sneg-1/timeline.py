"""Время кадров и фраз → out/tl.json. Кадр: (имя, фразы с паузами перед ними, хвост, не короче)."""
import json, os
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('spinH', [('v01', .12)], .12, 1.72), ('revH', [('v02', .04)], .30, 1.6), ('cardH', [('v03', .10)], .55, 0), ('spinP', [('v04', .10)], .15, 1.62), ('revP', [('v05', .04)], .60, 1.6), ('cardP', [('v06', .10)], .60, 0), ('vs', [], 1.6, 0),
     ('den', [('v07', .20)], .25, 0), ('okno1', [('v08', .30)], .55, 0), ('okno2', [('v09', .15)], .60, 0), ('okno3', [('v10', .10), ('s1', .55)], .25, 0), ('krik', [('b1', .12)], .20, 0), ('ded', [('d1', .85)], .10, 0), ('udar', [], 1.55, 0),
     ('rost', [('v11', .15), ('v12', .25), ('d2', .15)], .40, 0), ('fen', [('b2', .10)], .90, 0), ('taet', [('s2', .70), ('v13', .25)], .45, 0), ('opyat', [('b3', 1.95)], .45, 0), ('end', [('v14', .10)], 1.7, 0)]   # (кадр, [(фраза, пауза перед ней)], хвост, не короче)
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
