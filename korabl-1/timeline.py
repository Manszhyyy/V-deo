"""Время кадров → out/tl.json. (кадр, [(фраза, пауза)], хвост)"""
import json
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('ostrov', [('v01', .15)], .30), ('zaliv', [('v02', .10)], .30), ('lozhka', [('v03', .10)], .30), ('stena', [('v04', .10)], .35), ('korpus', [('v05', .10)], .40), ('golova', [('v06', .10)], .35), ('plashi', [('v07', .10)], .35), ('data', [('v08', .35)], .35), ('krovat', [('v09', .10)], .40), ('chetvero', [('v10', .10)], .45), ('krysha', [('v11', .10)], .60), ('utro', [('v12', .10)], .35), ('veslo', [('v13', .10)], .40), ('delo', [('v14', .10)], .45), ('final', [('v15', .20)], 1.9)]
t = 0; shots = []; vo = []
for n, v, tail in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t += tail; shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
