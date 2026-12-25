"""Время раундов → out/tl.json. Раунд: спин 1.5 с, фраза, таймер, развязка."""
import json
D = json.load(open('vo/dur.json')); shots = []; vo = [dict(id='v0', a=.12, b=round(.12 + D['v0'], 3), s='r1')]; t = 0
for i in range(1, 5):
    sp = 2.2 if i == 1 else 1.35; a = t; v = a + sp - .30; q = max(v + D[f'v{i}'] - .35, a + sp + .5); r = q + (1.9 if i < 4 else 2.3); vo.append(dict(id=f'v{i}', a=round(v, 3), b=round(v + D[f'v{i}'], 3), s=f'r{i}'))
    if i == 4: vo.append(dict(id='v5', a=round(r, 3), b=round(r + D['v5'], 3), s='r4'))
    t = r + (1.55 if i < 4 else 2.6); shots.append(dict(n=f'r{i}', a=round(a, 3), b=round(t, 3), sp=sp, q=round(q, 3), r=round(r, 3)))
def ticks(a, D_, tgt, N):
    o = []; p = None
    for i in range(int(D_ * 1000)): k = int(tgt - N * (1 - i / 1000 / D_) ** 2.2 + 50.5); (o.append(round(a + i / 1000, 3)) if p is not None and k != p else None); p = k
    return o
T = []; [T.extend(ticks(s['a'], s['sp'] - .3, 5, 6) + ticks(s['a'], s['sp'], 8, 7)) for s in shots]
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w={}, ticks=T), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 2), [(s['n'], s['a'], s['q'], s['r']) for s in shots])
