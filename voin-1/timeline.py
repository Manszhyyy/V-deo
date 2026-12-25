"""Время кадров и фраз → out/tl.json. Кадр: (имя, фраза, пауза перед ней, хвост после)."""
import json
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('gold', 'v01', .35, .45), ('coin', 'v02', .10, .45), ('open', 'v03', .10, .45), ('sp1', 'v04', .10, 1.0), ('sp2', 'v05', .05, .95), ('sp3', 'v06', .10, 1.0), ('sp4', 'v07', .05, .95), ('vs', 'v08', .25, .70), ('bear', 'v09', .15, .60), ('axe', 'v10', .10, .75), ('flee', 'v11', .05, .45), ('trap', 'v12', .15, .45), ('salt', 'v13', .10, .70), ('lasso', 'v14', .10, .70), ('dawn', 'v15', .25, .45), ('hand', 'v16', .20, 1.1), ('end', 'v17', .15, 1.6)]
t = 0; shots = []; vo = []
for n, k, g, e in S: vo.append(dict(id=k, a=round(t + g, 3), b=round(t + g + D[k], 3), s=n)); L = g + D[k] + e; shots.append(dict(n=n, a=round(t, 3), b=round(t + L, 3))); t += L
FIX = json.load(open('vo/fix.json')) if __import__('os').path.exists('vo/fix.json') else {}
for k in W: W[k][0][1] = min(W[k][0][1], .05); [W[k][int(i)].__setitem__(1, v) for i, v in FIX.get(k, {}).items()]
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
