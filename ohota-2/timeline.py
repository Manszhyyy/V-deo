"""Разметка серии 2 → out/tl.json (main.js и mix.py)."""
import json, re; D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json')); S = []; V = []; t = 0.; ticks = []
def shot(n, d): global t; d = round(d * 30) / 30; S.append(dict(n=n, a=round(t, 4), b=round(t + d, 4))); t += d
def say(i, at): V.append(dict(id=i, a=round(at, 3), d=D[i])); return at + D[i]
def spin(n, d, dist):
    k0 = 0
    for i in range(int(d * 400) + 1): u = i / 400 / d; k = int(dist * (1 - (1 - u) ** 3) + .5); (ticks.append(round(t + i / 400, 3)) if k > k0 else None); k0 = max(k, k0)
    shot(n, d)
def line(n, *ids, pre=.08, post=.14, mn=0, gap=.12):
    global t; a = t + pre
    for i in ids: a = say(i, a) + gap
    shot(n, max(mn, a - gap + post - t))
say('v01', .12); spin('spinH', 3.45, 19); say('v02', t + .02); shot('revH', 1.5)
say('v03', t + .10); spin('spinP', 2.6, 17); say('v04', t + .02); shot('revP', 1.5); shot('vs', 1.3)
line('boat', 'v05', pre=.35, post=.12); line('sleep', 'v06', post=.55); line('still', 'v07', post=.25); line('black', 'v08', post=.12); line('lights', 'v09', post=.45); line('rise', 'v10', pre=.15, post=.10); line('offer', 'aid', pre=.15, post=.20); line('rule', 'v11', post=.10); line('throw', 'v12', post=.55); line('chains', 'v13', post=.40); line('wave', 'v14', pre=.25, post=.30); line('strike', 'v15', pre=.05, post=.40); line('helm', 'v16', pre=.15, post=.45); line('rain', 'v17', post=.35); line('hit', 'v18', pre=.10, post=.35); line('quiet', 'v19', pre=.35, post=.55); line('morning', 'v20', post=.25); line('papa', 'papa', pre=.15, post=.30); line('end', 'v21', pre=.62, post=3.75)
RED = {'аид', 'охотиться', 'три', 'ночи', 'замирает', 'чёрной', 'мёртвых', 'огня', 'навсегда', 'зёрнышко', 'цепи', 'раз', 'два', 'исчезает', 'съешь', 'гранат', 'шлем', 'правило'}; BLUE = {'посейдон', 'защитит', 'волна', 'дома', 'фонарь', 'дождь', 'удар', 'рвутся', 'живы'}; C = []
for v in V:
    if v['id'] in ('v02', 'v04'): continue
    g = []
    for q, a in W[v['id']]:
        k = re.sub(r'[^а-яё]', '', q.lower()); c = 'r' if k in RED and not (v['id'] == 'v15' and k == 'цепи') else 'b' if k in BLUE else 'w'
        if not g or len(' '.join(x[0] for x in g[-1]['w'])) + len(q) > 15 or re.search(r'[.!?…:,]$', g[-1]['w'][-1][0]): g.append(dict(w=[], a=v['a'] + a))
        g[-1]['w'].append([q, c])
    for i, x in enumerate(g): x['a'] = round(x['a'], 2); x['b'] = round(g[i + 1]['a'] if i + 1 < len(g) else v['a'] + v['d'] + .12, 2)
    C += g
json.dump(dict(shots=S, vo=V, cap=C, w={k: [q[1] for q in v] for k, v in W.items()}, ticks=ticks, dur=round(t, 4)), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 1), [(s['n'], round(s['a'], 1)) for s in S])
