"""Звук: запись автора как есть + тихие затворы, шаги и удары на склейках. python mix.py ВЫХОД.wav"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
TL = json.load(open('out/tl.json')); SR = 48000; D = TL['dur']; N = int(D * SR); r = np.random.default_rng(3); X = np.zeros((N, 2)); A = {s['n']: s['a'] for s in TL['shots']}
T = lambda d: np.arange(int(d * SR)) / SR; ex = lambda d, k: np.exp(-T(d) * k); ns = lambda d: r.standard_normal(int(d * SR)); nrm = lambda x: x / (np.abs(x).max() + 1e-9); bp = lambda x, a, b: sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def add(x, z, g, p=0.): i = max(0, int(z * SR)); x = x[:N - i]; X[i:i + len(x), 0] += x * g * min(1, 1 - p); X[i:i + len(x), 1] += x * g * min(1, 1 + p)
def bum(d=1.2, a=110, b=30): return nrm(np.sin(2 * np.pi * np.cumsum(b + (a - b) * np.exp(-T(d) * 16)) / SR) * ex(d, 4))
def shot(): return nrm(np.concatenate([bp(ns(.02), 2500, 9000) * ex(.02, 200), np.zeros(int(.045 * SR)), .7 * bp(ns(.03), 1800, 8000) * ex(.03, 120)]))
def dz(f): return nrm(sum(np.sin(2 * np.pi * f * k * T(1.1)) / k ** 1.4 * ex(1.1, 4 + k) for k in (1, 2.01, 3.02)))
[add(shot(), z, r.uniform(.04, .10), r.uniform(-.8, .8)) for a, b, n in ((0, 5.4, 14), (19.4, 20.4, 5), (27.4, 29.8, 7), (29.9, 32.1, 24), (33.3, 37.3, 16)) for z in r.uniform(a, b, n)]
[add(nrm(bp(ns(.10), 120, 900) * ex(.10, 40)), .2 + i * .385, .16, (-1) ** i * .4) for i in range(12)]; add(bum(1.4, 130, 28), 4.70, .8)
for z, k in ((A['k2'], .4), (A['ali2'], .4), (A['hab'], .7), (TL['sled'], .4), (A['k7'], .5), (A['morg'], .6)): add(bum(1.1, 110, 30), z, k)
add(dz(1568), TL['belt'], .13, -.3); add(dz(2093), TL['suit'], .13, .3); add(dz(2637), TL['morg'], .28); [add(bum(.35, 70, 40), z, .5) for z in (37.62, 37.86, 38.10)]
v, sr = sf.read('out/golos.wav'); v = resample_poly(v, 48000, sr) if sr != 48000 else v; v = sosfilt(butter(2, 80, 'high', fs=SR, output='sos'), np.pad(v, (0, max(0, N - len(v))))[:N])
M = np.tanh(X * .55 + v[:, None] * 1.7); f = int(.2 * SR); M[-f:] *= np.linspace(1, 0, f)[:, None]; sf.write(sys.argv[1], M, SR); print('пик', np.abs(M).max())
