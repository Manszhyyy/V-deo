"""Звук: свой гул, дыхание лампы, щелчки фотоаппарата, зарядка вспышки, бумага, удар. python zvuk.py → out/mix.wav (48 кГц)"""
import numpy as np, soundfile as sf, subprocess
from scipy.signal import butter, sosfilt
SR = 48000; D = 12.6; N = int(SR * D); t = np.arange(N) / SR; rg = np.random.default_rng(7); mu = np.zeros(N); fx = np.zeros(N); f = lambda x, a, b=None: sosfilt(butter(2, a if b is None else (a, b), 'low' if b is None else 'band', fs=SR, output='sos'), x); sh = lambda n: rg.standard_normal(n)
def put(x, at, g=1., b=None): b = fx if b is None else b; i = int(at * SR); n = min(len(x), N - i); b[i:i + n] += x[:n] * g
env = lambda n, a, d: np.minimum(1, np.arange(n) / SR / a) * np.exp(-np.arange(n) / SR / d)
# гул: две близкие низкие ноты + тихий воздух, к концу растёт
up = np.interp(t, [0, 3.6, 6.2, 9.1, 10.75, 10.8, 12.6], [.55, .7, .6, 1., 1.35, 0, 0]); mu += up * (.10 * np.sin(2 * np.pi * 55 * t) + .09 * np.sin(2 * np.pi * 55.7 * t) + .05 * np.sin(2 * np.pi * 82.4 * t + .6 * np.sin(2 * np.pi * .3 * t)) + .05 * f(sh(N), 300) * 1.5)
# высокая дрожащая нота к зеркалу
q = np.clip((t - 7.6) / 3.1, 0, 1) ** 2 * (t < 10.78); mu += q * .045 * np.sin(2 * np.pi * (620 + 60 * q) * t + 3 * np.sin(2 * np.pi * 5.5 * t)); mu += q * .04 * np.sin(2 * np.pi * (657 + 64 * q) * t)
def serd(at, g): [put(np.sin(2 * np.pi * (52 - 14 * np.arange(9000) / 9000) * np.arange(9000) / SR) * env(9000, .004, .05), at + k, g * a) for k, a in ((0, 1), (.17, .7))]
[serd(a, .34 + .03 * i) for i, a in enumerate((.05, 1.0, 1.95, 2.9, 6.35, 7.25, 8.1, 8.85, 9.5, 10.1))]
def shch(at, g=1.):   # щелчок затвора: два коротких удара + металл
    for k, a in ((0, 1), (.055, .75)): n = 2600; put(f(sh(n), 1500, 7000) * env(n, .0005, .007) * 1.6 + np.sin(2 * np.pi * 210 * np.arange(n) / SR) * env(n, .001, .012) * .5, at + k, .5 * g * a)
def puf(at, g=1.): n = int(.5 * SR); put(f(sh(n), 200, 2600) * env(n, .002, .07), at, .5 * g); put(np.sin(2 * np.pi * (70 - 25 * np.arange(n) / n) * np.arange(n) / SR) * env(n, .002, .12), at, .45 * g); m = int(.55 * SR); w = np.arange(m) / m; put(np.sin(2 * np.pi * np.cumsum(2600 + 5200 * w ** .6) / SR) * np.sin(np.pi * w) * .5, at + .06, .022 * g)
for a in (3.9, 4.66, 5.42): shch(a); puf(a)
def bum(at, L, g): n = int(L * SR); put(f(sh(n), 900, 6000) * np.sin(np.pi * np.arange(n) / n) ** 2 * (.6 + .4 * np.sin(np.arange(n) / SR * 170)), at, g)
bum(0, .3, .20); bum(3.3, .5, .22); bum(6.15, .45, .22)
n = int(1.6 * SR); put(np.sin(2 * np.pi * np.cumsum(95 * np.exp(-np.arange(n) / SR * 3) + 32) / SR) * env(n, .002, .42), 9.62, .75)   # удар на «чужая»
shch(11.0, 1.9); puf(11.0, 1.5)   # чужой щелчок за спиной, в тишине
n = int(1.4 * SR); put(np.sin(2 * np.pi * np.cumsum(70 * np.exp(-np.arange(n) / SR * 3) + 30) / SR) * env(n, .003, .4), 11.02, .6)
subprocess.run('ffmpeg -v error -y -i out/golos-1.mp3 -ar 48000 -ac 1 out/g.wav', shell=True); v, _ = sf.read('out/g.wav'); g = np.zeros(N); g[:len(v)] = v[:N]; e = np.sqrt(np.maximum(0, f(g ** 2, 6))); duk = 1 - .45 * np.clip(e / .06, 0, 1)
L_ = g * 1.0 + mu * .9 * duk + fx * .62 * (1 - .3 * np.clip(e / .06, 0, 1)); d = int(.011 * SR); R_ = L_.copy(); m2 = mu * .25; R_[d:] += m2[:-d]; L_ -= m2; x = np.stack([L_, R_], 1); x = np.tanh(x * 1.1) / 1.1; fo = np.clip((D - t) / .3, 0, 1)[:, None]; sf.write('out/mix.wav', x * fo * .9, SR); print('звук', round(float(np.abs(x).max()), 2))
