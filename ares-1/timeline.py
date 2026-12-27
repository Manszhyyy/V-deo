"""Время кадров → out/tl.json. (кадр, [(фраза, пауза)], хвост, не короче)"""
import json
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('spinH', [('v01', .12)], .10, 1.75), ('revH', [('v02', .45)], .30, 0), ('cardH', [('v03', .10)], .25, 0), ('spinP', [('v04', .10)], .10, 1.7), ('revP', [('v05', .50)], .35, 0), ('cardP', [('v06', .12)], .35, 0),
     ('hram', [('v07', .30)], .55, 0), ('serd', [('v08', .10)], .60, 0), ('ispug', [('v09', .10), ('a1', .55)], .20, 0), ('ruka', [('b1', .35)], .30, 0), ('kop', [], 1.15, 0), ('af', [('f1', .10)], .25, 0), ('mad', [('a2', .10)], .25, 0), ('um', [('f2', .15)], .25, 0), ('sova', [], 1.9, 0), ('udar', [], 2.7, 0), ('lezh', [('v10', .15)], .75, 0), ('mif', [('v11', .12)], .75, 0), ('end', [('v12', .15)], 1.9, 0)]
t = 0; shots = []; vo = []
for n, v, tail, mn in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t = max(t + tail, a + mn); shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
def ticks(a):
    o = []; p = None
    for i in range(1500): k = int(9 * (1 - (1 - i / 1500) ** 2.3) + .5); (o.append(round(a + i / 1000, 3)) if p is not None and k != p else None); p = k
    return o
A = {s['n']: s['a'] for s in shots}
GZ = [[round(A[n] + o, 3), v] for n, o, v in (('hram', 0, 78), ('hram', 2.2, 84), ('serd', .3, 92), ('serd', 2.3, 118), ('ispug', .3, 124), ('ispug', 1.6, 156), ('ispug', 5.5, 172), ('ruka', .6, 192), ('af', 0, 190), ('af', 2.2, 150), ('mad', .3, 168), ('um', .4, 140), ('um', 2.6, 118), ('sova', 1.2, 124), ('udar', 1.4, 110), ('lezh', .6, 74))]   # пульс
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, puls=GZ, ticks=ticks(A['spinH']) + ticks(A['spinP'])), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
