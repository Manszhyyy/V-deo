"""Время кадров и фраз → out/tl.json. Кадр: (имя, длина, [(фраза, сдвиг от начала кадра)])."""
import json
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json'))
S = [('spinB', 2.00, .08), ('revB', 1.30, .02), ('podr', 2.95, .08), ('spinR', 1.75, .08), ('broke', 3.75, .10), ('bed', 3.65, .08), ('tv', 3.55, .08), ('lift', 6.40, .08), ('mann', 5.05, .08), ('phone', 4.40, .32), ('dlin', 2.15, .08), ('mirror', 3.25, .08), ('hush', 4.25, .08), ('whis', 2.45, .05), ('moon', 5.00, .15), ('fall', 1.55, .10), ('blank', 4.70, .15), ('rule', 3.85, .20), ('morn', 5.25, .20), ('end', 3.00, .35)]
t = 0; shots = []; vo = []
for i, (n, d, o) in enumerate(S): k = f'v{i + 1:02d}'; assert o + D[k] < d + .02, (k, o + D[k], d); vo.append(dict(id=k, a=round(t + o, 3), b=round(t + o + D[k], 3), s=n)); shots.append(dict(n=n, a=round(t, 3), b=round(t + d, 3))); t += d
for k in W: W[k][0][1] = min(W[k][0][1], .05)
def ticks(a, tgt):   # щелчки рулетки — та же формула, что в main.js
    o = []; p = None
    for i in range(1700): u = i / 1000; x = int(tgt - 7 * (1 - u / 1.62) ** 2.2 + 50.5) if u < 1.62 else p; (o.append(round(a + u, 3)) if p is not None and x != p else None); p = x
    return o
A = {s['n']: s['a'] for s in shots}; json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=W, ticks=ticks(A['spinB'], 8) + ticks(A['spinR'], 12)), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 2), [(s['n'], s['a']) for s in shots])
