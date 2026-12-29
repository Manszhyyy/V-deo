"""Время кадров → out/tl.json. (кадр, [(фраза, пауза)], хвост, не короче)"""
import json, shutil
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json')); sh = W['v01'][6][1] if len(W['v01']) > 6 else 2.2
S = [('spinH', [], 0, round(sh, 2)), ('spinP', [('v01', -round(sh, 2) + .05)], .10, 0), ('revH', [('v02', .05)], .35, 0), ('revP', [('v03', .05)], .35, 0), ('vs', [], 1.05, 0), ('solnce', [('v04', .05)], .15, 0), ('ukus', [('z1', .10)], .35, 0), ('temno', [('v05', .05)], .25, 0), ('udar', [('v06', .10)], .55, 0), ('est', [('z2', .10)], .15, 0), ('rost', [('v07', .05)], .25, 0), ('ruki', [('v08', .10)], .20, 0), ('esh', [('g1', .10)], .20, 0), ('vse', [('v09', .10)], .70, 0), ('rassvet', [('v10', .10)], .45, 0), ('noch', [('v11', .25)], 3.0, 0)]
t = 0; shots = []; vo = []
for n, v, tail, mn in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t = max(t + tail, a + mn); shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); shutil.copy('vo/lips.json', 'out/lips.json'); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
