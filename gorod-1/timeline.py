"""Время кадров -> out/tl.json (shots, vo, w, ticks) и звук -> out/mix.wav. (кадр, [(фраза, пауза)], хвост, не короче)"""
import json, math, numpy as np, soundfile as sf
D = json.load(open('vo/dur.json')); WD = json.load(open('vo/words.json'))
S = [('intro', [('v01', .5)], .4, 0), ('sila', [('v02', .9)], .5, 2.9), ('skor', [('v03', .8)], .4, 2.4), ('nichego', [('v04', .4)], .8, 4.0),
     ('smeh', [('v05', .3)], .6, 2.6), ('noch', [('v06', .5)], .6, 3.4), ('zhret', [('v07', .3)], .6, 3.6), ('pogas', [('v08', .2)], .5, 2.4),
     ('nevidit', [('v09', .3)], .5, 0), ('yadro', [('v10', .3)], .9, 0), ('vernulis', [('v11', .3)], .6, 2.4), ('pravilo', [('v12', .4)], .8, 0), ('end', [('v13', .3)], 2.0, 0)]
t = 0; shots = []; vo = []
for n, v, tail, mn in S:
    a = t
    for k, g in v: t += g; vo.append(dict(id=k, a=round(t, 3), b=round(t + D[k], 3), s=n)); t += D[k]
    t = max(t + tail, a + mn); shots.append(dict(n=n, a=round(a, 3), b=round(t, 3)))
A = {s['n']: s['a'] for s in shots}; B = {s['n']: s['b'] for s in shots}; V = {v['id']: v for v in vo}
def ticks(a, d=1.6, n=9):
    o = []; p = None
    for i in range(1600):
        u = i / 1600; k = int(n * (1 - (1 - u) ** 2.3) + .5)
        if p is not None and k != p: o.append(round(a + u * d, 3))
        p = k
    return o
TK = ticks(A['sila'], 1.2, 14) + ticks(A['skor'], 1.0, 10) + ticks(A['nichego'], 2.2, 10)
json.dump(dict(dur=round(t, 3), shots=shots, vo=vo, w=WD, ticks=TK), open('out/tl.json', 'w'), ensure_ascii=False)
print('длина', round(t, 2)); print(' '.join(f"{s['n']}:{s['a']:.1f}" for s in shots))
# ---------------- звук (свои синтезированные эффекты, без музыки)
SR = 48000; n = int((t + .5) * SR); mix = np.zeros(n); R = np.random.default_rng(3); T = lambda d: np.arange(int(d * SR)) / SR
def add(x, at, g=1.):
    i = int(at * SR)
    if i >= n: return
    x = x[:n - i]; mix[i:i + len(x)] += x * g
def ns(d): return R.standard_normal(int(d * SR))
def lp(x, k): return np.convolve(x, np.ones(k) / k, 'same')
def ex(d, r): return np.exp(-T(d) * r)
def nrm(x): return x / (np.abs(x).max() + 1e-9)
def tone(f, d, r): return np.sin(2 * np.pi * f * T(d)) * ex(d, r)
click = nrm(np.diff(ns(.02), prepend=0) * ex(.02, 300) + tone(1700, .02, 250)) * .35
boom = nrm(np.sin(2 * np.pi * np.cumsum(45 + 60 * ex(1.6, 12)) / SR) * ex(1.6, 2.2) + lp(ns(1.6), 50) * ex(1.6, 6)) * .9
whoosh = nrm(lp(ns(.5), 18) * np.sin(np.pi * T(.5) / .5) ** 2) * .45
glitch = nrm(np.sign(np.sin(2 * np.pi * 90 * T(1.0) * (1 + 4 * T(1.0)))) * (R.random(int(SR)) > .45)) * .16
drone = lambda d, f=55: nrm(sum(np.sin(2 * np.pi * f * k * T(d) + np.sin(2 * np.pi * .3 * k * T(d))) / k for k in (1, 1.5, 2)) * np.minimum(1, T(d) / 1.5) * np.minimum(1, (d - T(d)) / 1.0)) * .12
freeze = nrm(lp(ns(1.2), 4) * np.minimum(1, T(1.2) / .9) * ex(1.2, 1) + .4 * np.sin(2 * np.pi * 2400 * T(1.2)) * ex(1.2, 3)) * .35
crack = nrm(sum(np.pad(np.diff(ns(.03), prepend=0) * ex(.03, 120), (int(R.random() * .4 * SR), 0)) for _ in range(9)) if False else 0)
cr = np.zeros(int(.6 * SR))
for _ in range(10): i = int(R.random() * .5 * SR); b = np.diff(ns(.04), prepend=0) * ex(.04, 90); cr[i:i + len(b)] += b
cr = nrm(cr) * .6
punch = nrm(np.sin(2 * np.pi * np.cumsum(180 * ex(.4, 9) + 45) / SR) * ex(.4, 9) + .7 * lp(ns(.4), 6) * ex(.4, 30)) * .8
swarm = lambda d: nrm(sum(np.sin(2 * np.pi * (180 + 40 * k) * T(d) + 3 * np.sin(2 * np.pi * (7 + k) * T(d))) for k in range(6)) * (.5 + .5 * lp(R.random(int(d * SR)), 400)) * np.minimum(1, T(d) / .3) * np.minimum(1, (d - T(d)) / .3)) * .13
slap = nrm(lp(ns(.18), 2) * ex(.18, 40) + np.sin(2 * np.pi * 220 * T(.18)) * ex(.18, 30)) * .9
light = nrm(tone(90, .3, 8) + np.diff(ns(.3), prepend=0) * ex(.3, 60)) * .5
whis = nrm((np.sin(2 * np.pi * np.cumsum(1500 + 700 * np.sin(2 * np.pi * .9 * T(1.6))) / SR)) * np.sin(np.pi * T(1.6) / 1.6) ** 2) * .22
hit = nrm(tone(880, 1.2, 3) + .6 * tone(1320, 1.2, 4) + .3 * tone(1760, 1.2, 5)) * .25
W8 = lambda i, j: V[i]['a'] + WD[i][j][1]
for k in TK: add(click, k)
add(hit, A['sila'] + 1.2, .6); add(punch, A['sila'] + 1.4, .6); add(hit, A['skor'] + 1.0, .6); add(whoosh, A['skor'] + 1.2, 1.2)
add(glitch, A['nichego'] + 2.2, 1.0); add(drone(B['smeh'] - A['nichego'] - 2.2, 45), A['nichego'] + 2.2, .7)
add(drone(B['nevidit'] - A['noch'], 38), A['noch'], 1.6); add(boom, A['noch'] + 2.0, .8); add(swarm(B['zhret'] - A['zhret'] - .3), A['zhret'] + .3, .7)
add(light, A['pogas'] + .2); add(light, A['pogas'] + .9); add(light, A['pogas'] + 1.5); add(swarm(B['nevidit'] - A['nevidit']), A['nevidit'], .4)
add(punch, W8('v10', 6), .9); add(boom, W8('v10', 6) + .05, .7); add(cr, A['vernulis'] + .3); add(hit, A['vernulis'] + .2, .8)
add(hit, A['pravilo'] + .3, .5); add(whoosh, A['end'] + .05)
for v in vo:
    y, sr = sf.read(f"vo/{v['id']}.wav"); y = np.interp(np.arange(0, len(y), sr / SR), np.arange(len(y)), y); add(y, v['a'], .95)
mix /= max(1, np.abs(mix).max() / .95); sf.write('out/mix.wav', mix, SR); print('звук ok')
