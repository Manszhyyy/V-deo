"""Время кадров и фраз → out/tl.json. Кадр: (имя, фразы с паузами перед ними, хвост, не короче)."""
import json, os
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('spinH', [('v01', .12)], .15, 1.72), ('revH', [('v02', .04)], .58, 1.45), ('cardH', [('v03', .06)], .14, 0), ('spinP', [('v04', .10)], .22, 1.62), ('revP', [('v05', .04)], .16, 0), ('cardP', [('v06', .06)], .16, 0), ('vs', [('v07', .45)], .45, 0),
     ('night', [('v08', .05)], .12, 0), ('knock', [('v09', .72)], .14, 0), ('glass', [('v10', .05), ('drac', .25)], .45, 0), ('quiet', [('v11', .08)], .14, 0), ('door', [('v12', .06), ('mama', .18)], .22, 0), ('yell', [('v13', .05), ('boy', .12)], .22, 0), ('enter', [('v14', .72)], .18, 0), ('three', [('v15', .08)], .15, 0),
     ('wall', [('v16', .02)], .65, 0), ('bite', [('v17', .05)], .22, 0), ('hug', [('v18', .06)], .15, 0), ('ray', [('v19', .06)], .32, 0), ('keys', [('v20', .06)], .62, 0), ('end', [('v21', .10)], 1.9, 0)]   # (кадр, [(фраза, пауза перед ней)], хвост, не короче)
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
