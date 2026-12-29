"""Время кадров → out/tl.json. (кадр, [(фраза, пауза)], хвост, не короче)"""
import json
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('gorod', [('v01', .10)], .10, 0), ('boty', [('v02', .08)], .12, 0), ('klass', [('v03', .08)], .15, 0), ('krovat', [('v04', .08)], .25, 0), ('mer', [('v05', .08)], .15, 0), ('sharik', [('v06', .08), ('v07', .10)], .25, 0), ('vzgl', [('v08', .20)], .75, 0),
     ('lico', [('v09', .10), ('v10', .15)], .20, 0), ('pohozh', [('v11', .08)], .15, 0), ('ruka', [('v12', .08)], .25, 0), ('kto', [('v13', .10)], .25, 0), ('tiho', [('g1', .10), ('g2', .20)], 1.5, 0), ('ty', [('v14', .35)], 1.3, 0)]
t = 0; shots = []; vo = []
for n, v, tail, mn in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t = max(t + tail, a + mn); shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
