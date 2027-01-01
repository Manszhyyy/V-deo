"""Звук всей серии (seria.py): свой гул, дыхание лампы, щелчки фотоаппарата, зарядка вспышки, бумага, удар. python zvuk2.py → out/mix2.wav (48 кГц)"""
import numpy as np, soundfile as sf, subprocess
from scipy.signal import butter, sosfilt
SR = 48000; D = 62.5; N = int(SR * D); t = np.arange(N) / SR; rg = np.random.default_rng(7); mu = np.zeros(N); fx = np.zeros(N); f = lambda x, a, b=None: sosfilt(butter(2, a if b is None else (a, b), 'low' if b is None else 'band', fs=SR, output='sos'), x); sh = lambda n: rg.standard_normal(n)
def put(x, at, g=1., b=None): b = fx if b is None else b; i = int(at * SR); n = min(len(x), N - i); b[i:i + n] += x[:n] * g
env = lambda n, a, d: np.minimum(1, np.arange(n) / SR / a) * np.exp(-np.arange(n) / SR / d)
O2, O3, O4, O5, GAP = 11.2, 25.35, 35.8, 46.5, 1.1; KL = O5 + 5.3   # KL — чужой щелчок
up = np.interp(t, [0, 3.6, 6.2, 9.1, 10.9, 11.3, 24.5, 25.3, 28.8, 34., 35.6, 36., 42., 46., 49.5, KL - .75, KL - .7, KL + .9, KL + 1.6, D], [.55, .7, .6, 1., 1.3, .6, .75, .6, .8, 1.15, .8, .65, 1.2, .85, 1.5, 1.3, 0, 0, .7, 1.1]); w = f(sh(N), 300)
mu += up * (.10 * np.sin(2 * np.pi * 55 * t) + .09 * np.sin(2 * np.pi * 55.7 * t) + .05 * np.sin(2 * np.pi * 82.4 * t + .6 * np.sin(2 * np.pi * .3 * t)) + .075 * w)
for a, b, h in ((7.6, 10.9, 620), (30.5, 34.9, 466), (40., 42.1, 587), (47.8, 50.2, 659)): q = np.clip((t - a) / (b - a), 0, 1) ** 2 * (t < b); mu += q * .042 * (np.sin(2 * np.pi * (h + 50 * q) * t + 3 * np.sin(2 * np.pi * 5.5 * t)) + .9 * np.sin(2 * np.pi * (h * 1.06 + 50 * q) * t))
# редкие ноты, как старая музыкальная шкатулка (своя мелодия)
def nota(at, h, g=.05): n = int(2.2 * SR); k = np.arange(n) / SR; put((np.sin(2 * np.pi * h * k) + .35 * np.sin(2 * np.pi * h * 2.76 * k) * np.exp(-k * 9)) * env(n, .002, .55), at, g, mu)
[nota(a, h) for a, h in ((16.7, 659.3), (17.45, 622.3), (18.2, 493.9), (19.7, 659.3), (20.45, 587.3), (21.2, 440), (22.6, 493.9), (23.9, 311.1), (26.2, 659.3), (27.0, 622.3), (28.1, 493.9), (53.4, 659.3), (54.2, 622.3), (55.3, 493.9), (56.4, 587.3), (57.3, 440), (58.6, 659.3), (59.4, 622.3), (60.2, 493.9), (61.0, 311.1))]
def serd(at, g): [put(np.sin(2 * np.pi * (52 - 14 * np.arange(9000) / 9000) * np.arange(9000) / SR) * env(9000, .004, .05), at + k, g * a) for k, a in ((0, 1), (.17, .7))]
T_ = .05
while T_ < D - .6:   # сердце: чем страшнее, тем чаще
    if not KL - .7 < T_ < KL + 1.2: serd(T_, .34 + .2 * (40 < T_ < KL) + .1 * (30 < T_ < 35.5))
    T_ += float(np.interp(T_, [0, 9, 12, 28, 34, 37, 42, 46, 51], [.95, .7, 1.05, .9, .66, .85, .6, .6, .48])) if T_ < KL else .72
def shch(at, g=1.):   # щелчок затвора: два коротких удара + металл
    for k, a in ((0, 1), (.055, .75)): n = 2600; put(f(sh(n), 1500, 7000) * env(n, .0005, .007) * 1.6 + np.sin(2 * np.pi * 210 * np.arange(n) / SR) * env(n, .001, .012) * .5, at + k, .5 * g * a)
def puf(at, g=1.): n = int(.5 * SR); put(f(sh(n), 200, 2600) * env(n, .002, .07), at, .5 * g); put(np.sin(2 * np.pi * (70 - 25 * np.arange(n) / n) * np.arange(n) / SR) * env(n, .002, .12), at, .45 * g); m = int(.55 * SR); w = np.arange(m) / m; put(np.sin(2 * np.pi * np.cumsum(2600 + 5200 * w ** .6) / SR) * np.sin(np.pi * w) * .5, at + .06, .022 * g)
for a in (3.9, 4.66, 5.42): shch(a); puf(a)
def bum(at, L, g): n = int(L * SR); put(f(sh(n), 900, 6000) * np.sin(np.pi * np.arange(n) / n) ** 2 * (.6 + .4 * np.sin(np.arange(n) / SR * 170)), at, g)
bum(0, .3, .20); bum(3.3, .5, .22); bum(6.15, .45, .22); bum(O2 + 5.65, .5, .28); bum(O3 + 6.2, .45, .26); bum(O4, .4, .18)
def udar(at, g=.75, L=1.6): n = int(L * SR); put(np.sin(2 * np.pi * np.cumsum(95 * np.exp(-np.arange(n) / SR * 3) + 32) / SR) * env(n, .002, .42), at, g)
udar(9.62); udar(O2 + 12.7, .5); udar(O3 + 4.5, .45); udar(O3 + 8.9, .7); udar(O4 + 6.24, .95); udar(O5 + 2.3, .8); udar(O5 + 6.55 + GAP, .5); udar(O5 + 7.66 + GAP, .5)
def pik(at, h=1900, g=.10): n = int(.09 * SR); put(np.sin(2 * np.pi * h * np.arange(n) / SR) * np.sin(np.pi * np.arange(n) / n) ** .5, at, g)
[pik(O4 + .1 + .4 * i) for i in range(4)]; pik(O4 + 7.4, 1500)
def metall(at, g=.3): [put(f(sh(1800), 2500, 9000) * env(1800, .0006, .012), at + k, g * a) for k, a in ((0, 1), (.07, .6), (.13, .8), (.2, .4))]
metall(O3 + 1.2); metall(O3 + 2.55, .2); put(f(sh(int(1.1 * SR)), 400, 5000) * np.abs(np.sin(np.arange(int(1.1 * SR)) / SR * 21)) ** 2 * .5, O3 + 8.3, .12)   # цепочка, задвижка, штрихи
def skrip(at, g): n = int(.9 * SR); k = np.arange(n) / SR; put(np.sign(np.sin(2 * np.pi * np.cumsum(70 + 50 * k + 12 * np.sin(k * 31)) / SR)) * np.sin(np.pi * k / .9) ** 2 * .3, at, g)
r0 = fx.copy(); fx[:] = 0; skrip(O5 + 3.55, .30); fx[:] = f(fx, 900) + r0   # половица за спиной
shch(KL, 1.9); puf(KL, 1.4); udar(KL + .02, .7)
[put(f(sh(900), 1800, 6000) * env(900, .0005, .006), 57.9 + GAP * 0 + i * .5, .35) for i in range(1, 9)]   # тиканье на выборе
v = np.zeros(N)
def gol(p, at, a=0, b=None): x, _ = sf.read(p); x = x[int(a * SR):None if b is None else int(b * SR)].copy(); m = int(.01 * SR); x[:m] *= np.linspace(0, 1, m); x[-m:] *= np.linspace(1, 0, m); i = int(at * SR); v[i:i + len(x)] += x[:N - i]
subprocess.run('ffmpeg -v error -y -i out/golos-1.mp3 -ar 48000 -ac 1 out/g.wav', shell=True); gol('out/g.wav', 0); gol('out/s2.wav', O2); gol('out/s3.wav', O3); gol('out/s4.wav', O4); x, _ = sf.read('out/s5.wav'); e = np.convolve(x ** 2, np.ones(960) / 960, 'same'); c = 4.5 + np.argmin(e[int(4.5 * SR):int(5.0 * SR)]) / SR; gol('out/s5.wav', O5, 0, c); gol('out/s5.wav', O5 + c + GAP, c); print('разрез', round(c, 2))
e = np.sqrt(np.maximum(0, f(v ** 2, 6))); duk = 1 - .45 * np.clip(e / .06, 0, 1); L_ = v + mu * .9 * duk + fx * .62 * (1 - .3 * np.clip(e / .06, 0, 1)); d = int(.011 * SR); R_ = L_.copy(); m2 = mu * .25; R_[d:] += m2[:-d]; L_ -= m2; x = np.tanh(np.stack([L_, R_], 1) * 1.1) / 1.1; sf.write('out/mix2.wav', x * np.clip((D - t) / .3, 0, 1)[:, None] * .9, SR); print('звук', round(float(np.abs(x).max()), 2))
