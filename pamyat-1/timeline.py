"""Время кадров → out/tl.json. (кадр, [(фраза, пауза)], хвост, не короче)"""
import json
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('lavka', [('v01', .15), ('v02', .12)], .30, 0), ('bulka', [('v03', .08)], .30, 0), ('velik', [('v04', .08)], .30, 0), ('sila', [('v05', .08)], .35, 0), ('silach', [('v06', .08)], .40, 0), ('letun', [('v07', .08)], .40, 0), ('zabor', [('v08', .10)], .70, 0),
     ('avtomat', [('v09', .10)], .15, 0), ('cena', [('v10', .08)], .35, 0), ('da', [('v11', .05)], 1.1, 0), ('polet', [('v12', .10)], .45, 0), ('mama', [('v13', .05), ('m1', .05)], .15, 0), ('kto', [('v14', .20)], .80, 0), ('end', [('v15', .40)], 2.1, 0)]
t = 0; shots = []; vo = []
for n, v, tail, mn in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t = max(t + tail, a + mn); shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
