"""Голос + звуки двора + тёплая музыка → out/mix.wav"""
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 48000; D = 18.3; N = int(D * SR); r = np.random.default_rng(7); X = np.zeros((N, 2)); MU = np.zeros((N, 2)); pi = np.pi
T = lambda d: np.arange(int(d * SR)) / SR; nrm = lambda x: x / (np.abs(x).max() + 1e-9); ns = lambda d: r.standard_normal(int(d * SR)); bp = lambda x, a, b: sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x); env = lambda d, k, a=.004: np.exp(-T(d) * k) * np.minimum(1, T(d) / a); sw = lambda f: np.sin(2 * pi * np.cumsum(f) / SR)
def add(x, z, g, p=0., b=None): b = X if b is None else b; i = max(0, int(z * SR)); x = x[:max(0, N - i)]; b[i:i + len(x), 0] += x * g * min(1, 1 - p); b[i:i + len(x), 1] += x * g * min(1, 1 + p)
def fo(x, q=.02): n = int(q * SR); x = x.copy(); x[-n:] *= np.linspace(1, 0, n); return x
bum = lambda d=.5, a=150, b=45, k=7: fo(nrm(sw(b + (a - b) * np.exp(-T(d) * 20)) * env(d, k, .002))); vzh = lambda d, a, b: nrm(bp(ns(d), a, b) * np.sin(pi * np.linspace(0, 1, int(d * SR))) ** 2); pop = lambda k=1.: nrm(sw(380 * k + 1000 * k * T(.11) / .11) * env(.11, 26))
def boing(d=.35, f=230): t = T(d); return fo(nrm(sw(f * (1 + .8 * t / d) * (1 + .10 * np.sin(2 * pi * 15 * t))) * env(d, 7)))
def zv(f, d=.7, k=6): t = T(d); return fo(nrm(sum(a * np.sin(2 * pi * f * m * t) for m, a in ((1, 1), (2.01, .35), (3.02, .15))) * env(d, k)))
shag = lambda: nrm(bp(ns(.07), 200, 1400) * env(.07, 55, .002))
def ptica(z, p):
    for i in range(3): t = T(.07); add(nrm(sw(3200 + 900 * np.sin(pi * t / .07) + 200 * i) * np.sin(pi * t / .07)), z + i * .10, .028, p)
[ptica(z, p) for z, p in ((.3, -.6), (4.6, .6), (7.3, -.5), (11.0, .5), (16.5, -.5), (17.3, .5))]
for z in (.02, .47, .92): add(pop(1 + .15 * (z > .9)), z, .22, -.3)
[add(shag(), .1 + i * .085, .07, (-1) ** i * .5) for i in range(18)]
add(vzh(.22, 400, 3500), 1.75, .22); add(pop(.8), 3.30, .16); add(boing(.3, 320), 3.32, .10); add(vzh(.3, 400, 3000), 4.05, .18, .3); add(boing(.4, 200), 4.47, .22, .2); add(vzh(.22, 400, 3000), 5.25, .18)
for i in range(4): add(zv(1400 + 120 * i, .3, 14), 6.55 + i * .12, .05, -.5)
for i in range(4): z = 7.1 + (i + 0) / 2.35; z < 8.5 and (add(boing(.3, 260), z + .02, .17), add(shag(), z, .25))
add(vzh(.2, 500, 5000), 8.45, .24); add(bum(.5, 120, 45), 8.55, .35); add(bum(.9, 90, 32, 4), 9.48, .6); add(vzh(.7, 200, 1500), 9.45, .3); [add(fo(nrm(sw(160 + 300 * T(.12) / .12) * env(.12, 20))), 9.7 + .11 * i + .05 * r.random(), .09, r.uniform(-.6, .6)) for i in range(8)]; add(vzh(.4, 400, 3000), 9.55, .2, .4); add(boing(.4, 180), 10.02, .24, .4)
add(shag(), 10.68, .2); add(vzh(.25, 300, 2000), 10.66, .2); add(bum(.5, 130, 50), 11.45, .35); [add(nrm(bp(ns(.09), 1500, 6000) * np.sin(pi * np.linspace(0, 1, int(.09 * SR)))), 11.6 + .07 * i, .06 * (1 - i / 10), .3 + .06 * i) for i in range(9)]
add(vzh(.2, 400, 3000), 12.7, .18); add(pop(1.2), 14.56, .2, .3); add(vzh(.3, 400, 4000), 15.95, .24); add(pop(.9), 16.26, .26); add(zv(1318, 1.2, 4), 16.28, .12); add(zv(1976, 1.2, 4), 16.40, .08)
# музыка: укулеле и музыкальная шкатулка, 112 уд/мин
B = 60 / 112; F = lambda n: 440 * 2 ** ((n - 69) / 12)
def uk(f, d=.5): t = T(d); return fo(nrm(sum(a * np.sin(2 * pi * f * m * t) * np.exp(-t * (6 + 3 * m)) for m, a in ((1, 1), (2, .6), (3, .35), (4, .2), (5, .1))) * np.minimum(1, t / .002)))
m = lambda x, z, g, p=0.: add(x, z, g, p, MU); hat = nrm(bp(ns(.04), 6000, 12000) * env(.04, 90, .001)); kik = bum(.22, 120, 48, 12); AK = ((60, 64, 67, 72), (55, 62, 67, 71), (57, 64, 69, 72), (53, 60, 69, 72)); ME = (76, 79, 0, 84, 0, 83, 79, 0, 74, 79, 0, 83, 0, 79, 76, 0, 76, 79, 0, 84, 0, 88, 84, 0, 81, 79, 77, 0, 76, 0, 74, 0)
for i, z in enumerate(np.arange(0, 17.1, B / 2)):
    if 11.35 < z < 12.9: continue
    q = AK[i // 8 % 4]; up = i % 2; [m(uk(F(n)), z + j * .012, .085 if up else .12, (j - 1.5) * .25) for j, n in enumerate(q[::-1] if up else q)]; n = ME[i % 32]; n and m(zv(F(n + 12), .6, 6), z, .07, .3 * (-1) ** i); i % 4 == 0 and (m(uk(F(q[0] - 12), .6), z, .25), m(kik, z, .28)); m(hat, z, .03 if up else .015)
[m(zv(F(n), 1.4, 2.6), 17.1 + j * .07, .10) for j, n in enumerate((60, 64, 67, 72, 79))]
v, sr = sf.read('vo/golos.wav'); v = v if v.ndim == 1 else v.mean(1); v = np.interp(np.arange(int(len(v) * SR / sr)) * sr / SR, np.arange(len(v)), v); vo = np.zeros(N); vo[:len(v)] = v[:N]; vo = np.tanh(vo / np.sqrt((v[np.abs(v) > .02] ** 2).mean()) * .19) / 1.05
e = np.sqrt(np.convolve(vo ** 2, np.ones(7200) / 7200, 'same')); rms = lambda x: np.sqrt((x ** 2).mean()); MU *= .050 / rms(MU); M = np.tanh((X * .6 * (1 - .25 * np.clip(e / .09, 0, 1))[:, None] + MU * (1 - .45 * np.clip(e / .09, 0, 1))[:, None] + vo[:, None] * 1.25) * 1.05); f = int(.3 * SR); M[-f:] *= np.linspace(1, 0, f)[:, None]; sf.write('out/mix.wav', M, SR); print('ok', round(float(np.abs(M).max()), 2))
