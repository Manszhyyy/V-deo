"""Время кадров и фраз → out/tl.json. Кадр: (имя, [(фраза, пауза перед ней)], хвост после голоса)."""
import json
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('msg', [('v01', .45)], .20), ('yes', [('v02', .03)], .40), ('wheel', [('v03', .08)], .60), ('rule', [('v04', .03)], .25), ('mirror', [('v05', .05)], .95), ('body', [('v06', .05)], .20), ('couch', [('v07', .03)], .15), ('gags', [('v08', .03)], .20), ('call', [('v09', .30), ('uchit', .08)], .10), ('class', [('v10', .03)], .25), ('even', [('v11', .15)], .60), ('night', [('v12', .35)], .35), ('kitch', [('v13', .05)], .12), ('mama', [('mama1', .08)], .20), ('knew', [('v14', .10)], .45), ('anya', [('mama2', .05)], .35), ('again', [('v15', .25)], .95), ('end', [('v16', .10)], 1.5)]
t = 0; shots = []; vo = []
for n, v, tail in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t += tail; shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
for k in W: W[k][0][1] = min(W[k][0][1], .05)
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
