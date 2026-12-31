"""Звук: голос автора + затворы камер, удары, «дзинь» на пояс и костюм. python mix.py ВЫХОД.wav"""
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
TL = json.load(open('out/tl.json')); SR = 48000; D = TL['dur']; N = int(D * SR); r = np.random.default_rng(3); X = np.zeros((N, 2)); A = {s['n']: s['a'] for s in TL['shots']}
T = lambda d: np.arange(int(d * SR)) / SR; ex = lambda d, k: np.exp(-T(d) * k); ns = lambda d: r.standard_normal(int(d * SR)); nrm = lambda x: x / (np.abs(x).max() + 1e-9); bp = lambda x, a, b: sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def add(x, z, g, p=0.): i = max(0, int(z * SR)); x = x[:N - i]; X[i:i + len(x), 0] += x * g * min(1, 1 - p); X[i:i + len(x), 1] += x * g * min(1, 1 + p)
def bum(d=1.2, a=110, b=30): return nrm(np.sin(2 * np.pi * np.cumsum(b + (a - b) * np.exp(-T(d) * 16)) / SR) * ex(d, 4))
def shot(): return nrm(np.concatenate([bp(ns(.02), 2500, 9000) * ex(.02, 200), np.zeros(int(.045 * SR)), .7 * bp(ns(.03), 1800, 8000) * ex(.03, 120)]))
def vzh(d, a, b): n = ns(d); return nrm(bp(n, a, b) * np.sin(np.pi * np.linspace(0, 1, len(n))) ** 2)
def dz(f): return nrm(sum(np.sin(2 * np.pi * f * k * T(1.1)) / k ** 1.4 * ex(1.1, 4 + k) for k in (1, 2.01, 3.02)))
[add(shot(), z, r.uniform(.05, .13), r.uniform(-.8, .8)) for a, b, n in ((0, 3.3, 9), (A['poza'], A['fin'], 12), (A['fin'], D - .3, 34)) for z in r.uniform(a, b, n)]
add(bum(2.2, 80, 24), .02, .8); [add(bum(.35, 70, 40), z, .45) for z in (.7, .92, 1.42, 2.55, 2.77)]
for n in ('ali', 'kid', 'habib', 'poza'): add(vzh(.24, 400, 4500), A[n] - .12, .22)
add(bum(1., 120, 34), A['ali'], .6); add(bum(1.6, 75, 26), A['habib'], .8); add(bum(.7, 150, 45), TL['belt'], .55); add(dz(1568), TL['belt'], .20, -.3); add(bum(.7, 150, 45), TL['suit'], .55); add(dz(2093), TL['suit'], .20, .3); add(bum(1.8, 100, 26), A['fin'], .9); add(vzh(.5, 300, 6000), A['fin'] - .3, .3)
g, sr = sf.read('out/golos.wav'); g = resample_poly(g, 48000, sr) if sr != 48000 else g; vo = sosfilt(butter(2, 90, 'high', fs=SR, output='sos'), np.pad(g, (0, max(0, N - len(g))))[:N]); M = np.tanh((X * .55 + vo[:, None] * 2.2)); M[-int(.05 * SR):] *= np.linspace(1, 0, int(.05 * SR))[:, None]; sf.write(sys.argv[1], M, SR); print('пик', np.abs(M).max())
