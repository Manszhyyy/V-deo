"""Голос + звуки + музыка → out/mix.wav"""
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 48000; D = 59.4; N = int(D * SR); r = np.random.default_rng(5); X = np.zeros((N, 2)); MU = np.zeros((N, 2)); pi = np.pi
T = lambda d: np.arange(int(d * SR)) / SR; nrm = lambda x: x / (np.abs(x).max() + 1e-9); ns = lambda d: r.standard_normal(int(d * SR)); bp = lambda x, a, b: sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x); env = lambda d, k, a=.004: np.exp(-T(d) * k) * np.minimum(1, T(d) / a); sw = lambda f: np.sin(2 * pi * np.cumsum(f) / SR)
def add(x, z, g, p=0., b=None): b = X if b is None else b; i = max(0, int(z * SR)); x = x[:max(0, N - i)]; b[i:i + len(x), 0] += x * g * min(1, 1 - p); b[i:i + len(x), 1] += x * g * min(1, 1 + p)
def fadeo(x, q=.02): n = int(q * SR); x = x.copy(); x[-n:] *= np.linspace(1, 0, n); return x
bum = lambda d=.6, a=150, b=42, k=6: fadeo(nrm(sw(b + (a - b) * np.exp(-T(d) * 20)) * env(d, k, .002)))
def udar(k=1.): d = .5; return nrm(.9 * bum(d, 190 / k, 48, 7) + .55 * nrm(bp(ns(d), 250, 2600) * env(d, 26, .001)) + .25 * nrm(bp(ns(d), 1500, 7000) * env(d, 60, .001)))
def vzh(d, a, b): return nrm(bp(ns(d), a, b) * np.sin(pi * np.linspace(0, 1, int(d * SR))) ** 2)
def pop(k=1.): return nrm(sw(380 * k + 1000 * k * T(.11) / .11) * env(.11, 26))
def boing(d=.45, f=210): t = T(d); return nrm(sw(f * (1 + .9 * t / d) * (1 + .12 * np.sin(2 * pi * 16 * t))) * env(d, 5))
def zvon(f=1320, d=.7, k=6): t = T(d); return fadeo(nrm(sum(a * np.sin(2 * pi * f * m * t) for m, a in ((1, 1), (2.01, .4), (3.02, .18))) * env(d, k)))
def shlep(): return nrm(bp(ns(.10), 300, 2400) * env(.10, 48, .002))
# --- звуки по картинке
for i in range(4): add(shlep(), .22 + i * .42, .05)
add(pop(1), .14, .20, -.3); add(pop(1.2), .28, .20, .3); add(vzh(.3, 400, 3500), 2.26, .20); add(udar(1.3), 2.57, .34)
add(vzh(.2, 600, 5000), 3.74, .25); add(udar(.9), 3.92, .62); add(vzh(.6, 300, 2500), 3.95, .18, -.4); add(bum(.5, 110, 40), 4.54, .55, -.3)
add(bum(1.0, 90, 34, 3.5), 5.92, .6); add(pop(.6), 6.76, .30); add(vzh(.3, 500, 4000), 8.58, .26); add(udar(.8), 9.66, .60); add(vzh(.7, 300, 2600), 9.7, .18); add(bum(.5, 110, 40), 10.48, .5)
for i in range(6): add(pop(1.5 - i * .17), 10.55 + i * .07, .14)
add(pop(1.1), 15.5, .24); add(boing(.3, 330), 16.86, .24); add(vzh(.5, 300, 2000), 17.9, .10); add(bum(.3, 120, 50, 10), 18.43, .38)
for i, f in enumerate((784, 988, 1175, 1568)): add(zvon(f, .5, 8), 18.58 + i * .09, .13)
for i in range(4): add(shlep(), 19.2 + i * .285, .10)
add(boing(.5, 240), 20.28, .20); add(shlep(), 20.98, .2)
for i in range(4): z = 25.3 + .275 + .55 * i; add(bum(.7, 100, 32, 5), z, .45 + .10 * i); add(nrm(bp(ns(.4), 120, 900) * env(.4, 12)), z, .10 + .03 * i)
add(bum(1.2, 80, 30, 3), 27.5, .8); add(udar(.6), 27.54, .4); add(vzh(.35, 300, 2600), 28.75, .22)
for i in range(7): add(shlep(), 31.66 + i * .14, .10, (-1) ** i * .4)
for i, z in enumerate((32.74, 33.18, 33.74)): add(pop(.8 + .15 * i), z, .28, (-.4, .4, 0)[i]); add(bum(.3, 130, 50, 9), z, .28)
t = T(.55); add(nrm(bp(ns(.55), 500, 2600) * (t / .55) ** 2), 34.68, .16); add(nrm(bp(ns(.9), 180, 3600) * env(.9, 5, .004)), 35.27, .50); add(udar(.6), 35.27, .62); add(vzh(.8, 250, 1800), 35.3, .2)
for i in range(4): add(shlep(), 36.15 + i * .42, .12)
for i in range(2): add(shlep(), 37.6 + i * .42, .24)
add(pop(1.3), 38.46, .18)
k = 0; z = 41.2
while z < 43.6: add(zvon(700 * 1.045 ** k, .09, 40), z, .07 + .0015 * k, (-1) ** k * .2); z += max(.035, .11 - .002 * k); k += 1
for i, z in enumerate((42.36, 42.94, 43.62)): add(bum(.8, 120 + 20 * i, 36, 4.5), z, .5 + .12 * i); add(zvon(880 * (1, 1.26, 1.5)[i], .6, 6), z, .16)
t = T(3.2); add(fadeo(nrm(sw(90 + 380 * (t / 3.2) ** 2.2) * (t / 3.2) ** 2 + .5 * bp(ns(3.2), 400, 4000) * .4 * (t / 3.2) ** 3)), 41.25, .13)
for i in range(9): add(zvon(1900 + 2200 * r.random(), .35, 12), 44.62 + .03 * i + .05 * r.random(), .09, r.uniform(-.7, .7))
add(udar(.55), 44.62, .6); add(bum(1.1, 90, 30, 3), 44.64, .6); add(vzh(.35, 500, 5000), 45.48, .30); add(zvon(1760, .9, 4.5), 45.78, .14); add(vzh(.3, 600, 6000), 46.26, .36)
add(udar(.5), 46.49, 1.); add(bum(1.3, 120, 28, 3), 46.49, .9); t = T(.55); add(fadeo(nrm(sw(1500 - 1000 * t / .55) * np.minimum(1, t / .05))), 46.52, .07)
add(nrm(bp(ns(.9), 300, 5000) * env(.9, 5, .006)), 47.12, .42); add(bum(.6, 120, 40), 47.12, .5); [add(pop(.5 + .5 * r.random()), 47.4 + .13 * i, .08, r.uniform(-.5, .5)) for i in range(6)]
add(bum(1.3, 75, 28, 2.6), 53.2, .8); t = T(1.3); add(fadeo(nrm(sum(np.sin(2 * pi * f * t) for f in (110, 116.5, 155.6)) * np.exp(-t * 1.6)), .2), 53.2, .16); add(udar(.6), 53.66, .3)
for i, (f, d) in enumerate(((311, .22), (294, .22), (277, .22), (262, .75))): t = T(d); add(fadeo(nrm(sum(np.sin(2 * pi * f * m * t * (1 + .0 * t) + .25 * np.sin(2 * pi * 6 * t) * (i == 3)) / m for m in (1, 2, 3, 4)) * np.minimum(1, t / .02)), .05), 57.05 + i * .25, .09)
add(pop(1.), 57.15, .2); add(zvon(1320, .8, 5), 58.1, .10)
# --- музыка: бодрый щипковый мотив, 126 уд/мин; своё настроение у каждого куска
B = 60 / 126; F = lambda n: 440 * 2 ** ((n - 69) / 12)
def pl(f, d=.25, k=12, h=(1, .5, .25, .12)): t = T(d); return fadeo(nrm(sum(a * np.sin(2 * pi * f * (m + 1) * t) for m, a in enumerate(h)) * env(d, k, .003)))
def pia(f, d=1.6): t = T(d); return fadeo(nrm(sum(a * np.sin(2 * pi * f * m * t) * np.exp(-t * (1.6 + m * .9)) for m, a in ((1, 1), (2, .45), (3, .2), (4, .1))) * np.minimum(1, t / .006)), .1)
hat = nrm(bp(ns(.04), 6000, 12000) * env(.04, 90, .001)); sn = nrm(bp(ns(.16), 900, 6000) * env(.16, 26, .001)); kik = bum(.24, 130, 48, 12); m = lambda x, z, g, p=0.: add(x, z, g, p, MU)
AK = ((60, 64, 67), (57, 60, 64), (65, 69, 72), (67, 71, 74)); MEL = (76, 0, 79, 0, 81, 79, 76, 0, 72, 0, 76, 79, 0, 76, 74, 0, 77, 0, 81, 0, 84, 81, 77, 0, 79, 0, 74, 79, 83, 0, 79, 0)
def bod(a, b, g=1.):
    for i, z in enumerate(np.arange(a, b - .05, B / 2)):
        q = AK[i // 8 % 4]; n = MEL[i % 32]; n and m(pl(F(n), .24, 13), z, .17 * g, (-1) ** i * .35); i % 2 and [m(pl(F(x), .13, 22), z, .07 * g, (j - 1) * .4) for j, x in enumerate(q)]; i % 2 == 0 and m(pl(F(q[0] - 24), .28, 8, (1, .6, .3)), z, .28 * g); i % 2 == 0 and m(kik, z, .34 * g); i % 4 == 2 and m(sn, z, .12 * g); m(hat, z + B / 4, .035 * g); i % 2 and m(hat, z, .05 * g)
def gru(a, b): [m(pia(F(n), 1.3), a + i * .42, .20, (-1) ** i * .2) for i, n in enumerate((69, 67, 64, 60, 62, 59, 57)) if a + i * .42 < b - .2]
def boss(a, b):
    for i, z in enumerate(np.arange(a, b - .05, B / 2)): n = (33, 33, 36, 33, 39, 33, 36, 32)[i % 8]; m(pl(F(n), .26, 7, (1, .8, .6, .45, .3)), z, .30); i % 2 == 0 and m(kik, z, .40); i % 4 == 2 and m(sn, z, .18); i % 8 in (0, 3) and [m(pl(F(x), .22, 9, (1, .7, .5, .35)), z, .09, p) for x, p in ((57, -.4), (60, .4), (63, 0))]; m(hat, z, .05)
def epik(a, b):
    for i, z in enumerate(np.arange(a, b - .05, B / 2)): c = ((57, 60, 64), (65, 69, 72), (60, 64, 67), (67, 71, 74))[i // 4 % 4]; [m(pl(F(x), .26, 6, (1, .7, .5, .3)), z, .12, (j - 1) * .5) for j, x in enumerate(c)]; m(pl(F(c[0] - 24), .26, 5, (1, .7, .4)), z, .30); i % 2 == 0 and m(kik, z, .42); i % 4 == 2 and m(sn, z, .22); m(pl(F(c[i % 3] + 12), .2, 12), z, .13)
bod(0, 11.6); gru(11.9, 14.9); bod(15.0, 24.05); gru(24.15, 25.4); boss(25.3, 35.2)
[m(pl(F(n), .22, 16), 36.1 + i * B, .22) for i, n in enumerate((60, 64, 60, 67, 60, 64, 62, 59, 60, 64, 60)) if 36.1 + i * B < 41.1]
epik(44.64, 48.4)
for i, c in enumerate(((60, 67, 72, 76), (57, 64, 69, 72), (65, 69, 72, 77), (67, 71, 74, 79))): [m(pia(F(n), 1.9), 48.55 + i * 1.17 + j * .15, .17, (j - 1.5) * .2) for j, n in enumerate(c) if 48.55 + i * 1.17 + j * .15 < 53.05]
bod(54.62, 56.95, .8); bod(57.95, 58.9, .9); m(pia(F(72), 1.2), 58.95, .2); m(pia(F(60), 1.2), 58.95, .2)
v, sr = sf.read('out/golos.wav'); v = v if v.ndim == 1 else v.mean(1); v = np.interp(np.arange(int(len(v) * SR / sr)) * sr / SR, np.arange(len(v)), v); vo = np.zeros(N); vo[:len(v)] = v[:N]; vo = np.tanh(vo / np.sqrt((v[np.abs(v) > .02] ** 2).mean()) * .17 * 1.15) / 1.05
e = np.sqrt(np.convolve(vo ** 2, np.ones(7200) / 7200, 'same')); du = 1 - .45 * np.clip(e / .09, 0, 1); rms = lambda x: np.sqrt((x ** 2).mean()); MU *= .050 / rms(MU)
M = np.tanh((X * .62 * (1 - .25 * np.clip(e / .09, 0, 1))[:, None] + MU * du[:, None] + vo[:, None] * 1.25) * 1.05); f = int(.25 * SR); M[-f:] *= np.linspace(1, 0, f)[:, None]; sf.write('out/mix.wav', M, SR); print('голос', round(rms(vo[:len(v)]), 3), 'музыка', round(rms(MU * du[:, None]), 3), 'звуки', round(rms(X * .62), 3), 'пик', round(float(np.abs(M).max()), 2))
