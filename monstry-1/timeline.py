"""Время кадров → out/tl.json. (кадр, [(фраза, пауза)], хвост, не короче)"""
import json
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('spinH', [('v01', .12)], .10, 1.75), ('revH', [('v02', .45)], .35, 0), ('cardH', [('v03', .10)], .25, 0), ('spinP', [('v04', .10)], .10, 1.7), ('revP', [('v05', .50)], .45, 0), ('cardP', [('v06', .15)], .35, 0),
     ('tresk', [('v07', .25)], 1.35, 0), ('niz', [('v08', .10)], .45, 0), ('verh', [('v09', .15), ('m1', .55)], .30, 0), ('ruka', [('v10', .25), ('b1', .10)], .45, 0), ('dver', [('n1', 1.45)], .30, 0), ('protiv', [], 2.1, 0), ('tiho', [('n2', .15)], .10, 0), ('udar', [], 3.1, 0), ('zvezdy', [('v11', .55), ('n3', .55)], .35, 0), ('end', [('v12', .20)], 1.9, 0)]
t = 0; shots = []; vo = []
for n, v, tail, mn in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t = max(t + tail, a + mn); shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
def ticks(a):
    o = []; p = None
    for i in range(1500): k = int(9 * (1 - (1 - i / 1500) ** 2.3) + .5); (o.append(round(a + i / 1000, 3)) if p is not None and k != p else None); p = k
    return o
A = {s['n']: s['a'] for s in shots}; json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=ticks(A['spinH']) + ticks(A['spinP'])), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
