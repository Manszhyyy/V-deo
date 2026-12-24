"""Разметка ролика по длине реплик → out/tl.json (читают main.js и mix.py)."""
import json; D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json')); T = json.load(open('vo/lines.json')); S = []; V = []; t = 0.
def shot(n, d): global t; S.append(dict(n=n, a=round(t, 3), b=round(t + d, 3))); t += d
def say(i, at): V.append(dict(id=i, a=round(at, 3), d=D[i])); return at + D[i]
ticks = []
def spin(n, d, dist): 
    k0 = 0
    for i in range(int(d * 400) + 1): u = i / 400 / d; k = int(dist * (1 - (1 - u) ** 3) + .5); (ticks.append(round(t + i / 400, 3)) if k > k0 else None); k0 = max(k, k0)
    shot(n, d)
say('v01', .12); spin('spinH', 3.45, 19); say('v02', t + .02); shot('revH', 1.55)
say('v03', t + .10); spin('spinP', 2.75, 17); say('v04', t + .02); shot('revP', 1.55); shot('vs', 1.35)
def line(n, *ids, pre=.10, post=.16, mn=0, gap=.12):
    global t; a = t + pre
    for i in ids: a = say(i, a) + gap
    shot(n, max(mn, a - gap + post - t))
line('camp', 'v05', pre=.35, post=.1, mn=2.3833); line('brother', 'v06', post=.25); line('rule', 'v07'); line('scrape', 'v08'); line('shadow', 'v09'); line('voice', 'v10', 'bro', gap=.10, post=.35); line('slash', 'v11', post=.25); line('stare', 'v12', post=.45); line('hush', 'v13', pre=.35, post=.05); line('step', 'v14', post=.45); line('grab', 'v15', post=.55); line('spark', 'v16', post=.15); line('bucket', 'v17', pre=.05, post=.05); line('sink', 'v18', post=.25); line('silence', 'v19', pre=.45, post=.75); line('morning', 'v20', post=.2); line('loop', 'v21', post=.05); line('again', 'v22', post=.2); line('end', 'v23', pre=.15, post=1.7)
RED = {'жезтырнак', 'охотиться', 'полночь', 'никому', 'звон', 'медь', 'тень', 'когти', 'режут', 'раз', 'два', 'три', 'прямо', 'замолчал', 'искру', 'огня', 'снова', 'не', 'отпускает', 'открой', 'час'}; BLUE = {'леший', 'защитит', 'корнями', 'корни', 'деревья', 'ведро', 'спас', 'домой', 'гаснет'}
import re; C = []
for v in V:
    if v['id'] in ('v02', 'v04'): continue
    w = W.get(v['id']) or [['Открой…', 0.], ['это', .95], ['я…', 1.35]]; g = []
    for i, (q, a) in enumerate(w):
        k = re.sub(r'[^а-яё]', '', q.lower()); c = 'r' if k in RED else 'b' if k in BLUE else 'w'
        if g and (len(' '.join(x[0] for x in g[-1]['w'])) + len(q) > 15 or re.search(r'[.!?…:,]$', g[-1]['w'][-1][0])): g.append(dict(w=[], a=v['a'] + a))
        if not g: g.append(dict(w=[], a=v['a'] + a))
        g[-1]['w'].append([q, c])
    for i, x in enumerate(g): x['a'] = round(x['a'], 2); x['b'] = round(g[i + 1]['a'] if i + 1 < len(g) else v['a'] + v['d'] + .12, 2)
    C += g
json.dump(dict(shots=S, vo=V, cap=C, ticks=ticks, dur=round(t, 3)), open('out/tl.json', 'w'), ensure_ascii=False); print('длина', round(t, 1), [(s['n'], s['a']) for s in S])
