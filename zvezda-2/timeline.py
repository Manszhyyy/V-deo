"""Время кадров → out/tl.json. (кадр, [(фраза, пауза)], хвост, не короче)"""
import json, shutil
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json')); wd = lambda k, i: W[k][i][1]
S = [('kol1', [], 0, round(wd('v01', 4), 2)), ('kol2', [('v01', -round(wd('v01', 4), 2) + .05)], .30, 0), ('kartaS', [('v02', .05)], .15, 0), ('kartaG', [('v03', .05)], .20, 0), ('doma', [('v04', .05)], .15, 0), ('nebo', [('v05', .05)], .20, 0), ('okno', [('v06', .05)], .25, 0), ('tel', [('v07', .05)], .15, 0), ('dai', [('z1', .05)], .10, 0), ('krysha', [('v08', .05)], .25, 0), ('boi', [('v09', .05)], .10, 0), ('esh', [('z2', .05)], .05, 0), ('udl', [('v10', .05)], .20, 0), ('kush', [('g1', .05)], .15, 0), ('zar', [], 1.5, 0), ('bum', [('v11', .02)], .25, 0), ('konec', [('v12', .05)], .25, 0), ('schet', [('g2', .10)], 3.0, 0)]
t = 0; shots = []; vo = []
for n, v, tail, mn in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t = max(t + tail, a + mn); shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); shutil.copy('vo/lips.json', 'out/lips.json'); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
