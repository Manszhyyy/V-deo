"""Время кадров и фраз → out/tl.json. Кадр: (имя, фразы с паузами перед ними, хвост, не короче)."""
import json, os
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('spinH', [('v01', .12)], .15, 1.72), ('revH', [('v02', .04)], .60, 1.45), ('cardH', [('v03', .06)], .22, 0), ('spinP', [('v04', .10)], .22, 1.62), ('revP', [('v05', .04)], .70, 1.7), ('cardP', [('v06', .06)], .25, 0), ('vs', [], 1.8, 0),
     ('night', [('v08', .30)], 1.0, 0), ('knock', [('v09', .72)], .30, 0), ('glass', [('drac', 1.05)], .30, 0), ('quiet', [('net', .12), ('v11', .20)], .55, 0), ('door', [('v12', .06), ('mama', .30)], .20, 0), ('yell', [('boy', .25)], .25, 0), ('enter', [('v14', .72)], .20, 0), ('three', [('v15', .45)], .80, 0),
     ('wall', [('v16', .10)], 2.05, 0), ('bite', [('v17', .45)], .45, 0), ('hug', [('v18', .10)], .35, 0), ('ray', [('v19', .10)], .75, 0), ('keys', [('v20', .30), ('kto', 1.15)], .60, 0), ('end', [('v21', .10)], 2.0, 0)]   # (кадр, [(фраза, пауза перед ней)], хвост, не короче)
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
