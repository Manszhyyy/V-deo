"""Время кадров → out/tl.json. (кадр, [(фраза, пауза)], хвост, не короче)"""
import json
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('spinH', [('v01', .12)], .10, 1.75), ('revH', [('v02', .45)], .30, 0), ('cardH', [('v03', .10)], .25, 0), ('spinP', [('v04', .10)], .10, 1.7), ('revP', [('v05', .50)], .35, 0), ('cardP', [('v06', .12)], .35, 0),
     ('mech', [('v07', .30), ('v08', .20)], .55, 0), ('kto', [('a0', .20)], .15, 0), ('pry', [('v09', .15)], .35, 0), ('ispug', [('a1', .10)], .10, 0), ('ruka', [('b1', .30)], .20, 0), ('kop', [], 1.15, 0), ('af', [('f1', .12)], .35, 0), ('mad', [('a2', .10)], .20, 0), ('um', [('f2', .15)], .30, 0), ('dysh', [('f3', .20)], .25, 0), ('vyd', [('v10', .15)], .30, 0), ('gde', [('a3', .25)], .25, 0), ('sova', [], 1.9, 0), ('udar', [], 2.7, 0), ('ura', [('b2', .55)], .35, 0),
     ('mif0', [('v11', .15)], .20, 0), ('mif1', [('v12', .10)], .45, 0), ('mif2', [('v13', .10)], .75, 0), ('end', [('v14', .15)], 1.9, 0)]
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
GZ = [[round(A[n] + o, 3), v] for n, o, v in (('mech', 0, 72), ('mech', 2.7, 78), ('mech', 3.8, 118), ('kto', 1.5, 136), ('pry', 3.6, 160), ('ispug', 4.5, 180), ('ruka', .8, 192), ('af', 0, 190), ('af', 2.0, 168), ('mad', .5, 180), ('um', 2.0, 160), ('dysh', 2.4, 150), ('vyd', .5, 148), ('vyd', 2.6, 61), ('gde', .5, 60), ('sova', 1.8, 66), ('udar', 2, 70), ('ura', 1, 74))]   # пульс
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, puls=GZ, ticks=ticks(A['spinH']) + ticks(A['spinP'])), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
