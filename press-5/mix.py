"""Звук: новые голоса + свой зал (гул, «ооо», свист), затворы, шаги, удары. Чужой записи нет. python mix.py ВЫХОД.wav"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
TL = json.load(open('out/tl.json')); SR = 48000; D = TL['dur']; N = int(D * SR); r = np.random.default_rng(3); X = np.zeros((N, 2)); Z = np.zeros((N, 2)); A = {s['n']: s['a'] for s in TL['shots']}
T = lambda d: np.arange(int(d * SR)) / SR; ex = lambda d, k: np.exp(-T(d) * k); ns = lambda d: r.standard_normal(int(d * SR)); nrm = lambda x: x / (np.abs(x).max() + 1e-9); bp = lambda x, a, b: sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def add(x, z, g, p=0., B=None): B = X if B is None else B; i = max(0, int(z * SR)); x = x[:N - i]; B[i:i + len(x), 0] += x * g * min(1, 1 - p); B[i:i + len(x), 1] += x * g * min(1, 1 + p)
def bum(d=1.2, a=110, b=30): return nrm(np.sin(2 * np.pi * np.cumsum(b + (a - b) * np.exp(-T(d) * 16)) / SR) * ex(d, 4))
def shot(): return nrm(np.concatenate([bp(ns(.02), 2500, 9000) * ex(.02, 200), np.zeros(int(.045 * SR)), .7 * bp(ns(.03), 1800, 8000) * ex(.03, 120)]))
def vzh(d, a, b): n = ns(d); return nrm(bp(n, a, b) * np.sin(np.pi * np.linspace(0, 1, len(n))) ** 2)
def dz(f): return nrm(sum(np.sin(2 * np.pi * f * k * T(1.1)) / k ** 1.4 * ex(1.1, 4 + k) for k in (1, 2.01, 3.02)))
def zal(d, f0=1., n=40):   # много голосов: гласные с разной высотой
    t = T(d); y = np.zeros(len(t))
    for i in range(n): f = r.uniform(110, 330) * f0; p = np.cumsum(f * (1 + .03 * np.sin(2 * np.pi * r.uniform(.2, .9) * t + r.uniform(0, 6)) + .012 * np.sin(2 * np.pi * r.uniform(4, 6.5) * t))) / SR; a = np.clip(.5 + .6 * np.sin(2 * np.pi * r.uniform(.12, .5) * t + r.uniform(0, 6)), 0, 1); y += a * (np.sin(2 * np.pi * p) + .7 * np.sin(4 * np.pi * p + 1) + .5 * np.sin(6 * np.pi * p) + .35 * np.sin(8 * np.pi * p) + .2 * np.sin(10 * np.pi * p))
    return nrm(nrm(bp(y, 250, 2400)) + .55 * nrm(bp(ns(d)[:len(t)], 400, 3500)))
def okr(d, a=.18, b=.5): t = T(d); return np.minimum(1, t / a) * np.minimum(1, (d - t) / b)
def svist(d=.55): t = T(d); return nrm(np.sin(2 * np.pi * np.cumsum(1900 + 900 * np.sin(np.pi * t / d) + 40 * np.sin(2 * np.pi * 26 * t)) / SR)) * okr(d, .04, .15)
def hlop(d): y = np.zeros(int(d * SR)); [y.__setitem__(slice(i, i + 700), y[i:i + 700] + bp(r.standard_normal(700), 900, 5000) * np.exp(-np.arange(700) / 150) * r.uniform(.3, 1)) for i in r.integers(0, len(y) - 800, int(d * 170))]; return nrm(y)
g = zal(D); add(g, 0, .10, 0, Z); add(zal(D, 1.2), 0, .06, .5, Z)
for z, d, k in ((.0, 2.6, .26), (2.1, 1.8, .34), (8.0, 1.2, .20), (10.3, 2.0, .34), (14.7, 1.0, .26), (17.2, 2.2, .26), (23.2, 1.3, .30), (27.3, 2.2, .36), (30.6, 2.6, .36), (33.4, 1.0, .40)): add(zal(d, 1.1 if z != 33.4 else 1.35) * okr(d), z, k, r.uniform(-.3, .3), Z)
for z, d in ((.0, 2.0), (17.3, 1.9), (28.0, 1.5), (32.0, 1.2)): add(hlop(d) * okr(d), z, .22, 0, Z)
[add(svist(), z, .05, p, Z) for z, p in ((.5, -.5), (1.5, .6), (18.3, .4), (28.4, -.4), (31.9, .5))]
[add(shot(), z, r.uniform(.05, .13), r.uniform(-.8, .8)) for a, b, n in ((0, 2.5, 14), (2.7, 5.8, 5), (16, 19.4, 30), (24, 27, 8), (27.4, 29.4, 18), (29.6, 32.4, 18)) for z in r.uniform(a, b, n)]
add(bum(1.6, 80, 26), .02, .7); [add(nrm(bp(ns(.10), 120, 900) * ex(.10, 40)), .12 + i * .331, .30, (-1) ** i * .4) for i in range(6)]; add(bum(1.4, 130, 28), 2.12, 1.0); add(nrm(bp(ns(.2), 200, 2500) * ex(.2, 25)), 2.12, .3)
for n in ('ruki', 'k1', 'k2', 'k3', 'hab', 'k4', 'foto', 'k5', 'k6', 'k7', 'morg'): add(vzh(.24, 400, 4500), A[n] - .12, .18)
for z, k in ((A['k2'], .6), (TL['paz'] - .08, .55), (A['hab'], .8), (A['k5'], .6), (TL['sled'] - .05, .5), (A['k7'], .9), (A['morg'], .6)): add(bum(1.1, 110, 30), z, k)
for z, f, p in ((TL['belt'], 1568, -.3), (TL['suit'], 2093, .3)): add(bum(.7, 150, 45), z - .05, .5); add(dz(f), z - .02, .20, p)
add(dz(2637), TL['morg'], .30); [add(bum(.35, 70, 40), z, .5) for z in (32.62, 32.85, 33.12)]
v, sr = sf.read('out/golos.wav'); v = resample_poly(v, 48000, sr) if sr != 48000 else v; v = sosfilt(butter(2, 85, 'high', fs=SR, output='sos'), np.pad(v, (0, max(0, N - len(v))))[:N]); e = np.sqrt(np.convolve(v ** 2, np.ones(7200) / 7200, 'same')); du = 1 - .55 * np.clip(e / .06, 0, 1)
ec = np.zeros(N); [ec.__setitem__(slice(int(q * SR), None), ec[int(q * SR):] + v[:N - int(q * SR)] * k) for q, k in ((.043, .10), (.071, .07), (.117, .05), (.19, .03))]   # гулкий зал
M = np.tanh(Z * .8 * du[:, None] + X * .6 * (.5 + .5 * du[:, None]) + (v + ec)[:, None] * 1.75); f = int(.12 * SR); M[-f:] *= np.linspace(1, 0, f)[:, None]; sf.write(sys.argv[1], M, SR); print('пик', np.abs(M).max())
