"""Голос (выше на 10%), звуки и музыка → out/mix.wav, рот → out/rot.json, слова → out/tl.json"""
import json, os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
os.makedirs('out', exist_ok=True); SR = 48000; D = 9.8; N = int(D * SR); r = np.random.default_rng(2); X = np.zeros((N, 2)); vo = np.zeros(N); K = 1.10
def L(n): x, sr = sf.read(f'vo/{n}.flac'); return np.interp(np.arange(0, len(x) * SR / sr / K) * K * sr / SR, np.arange(len(x)), x)
T = lambda d: np.arange(int(d * SR)) / SR; ex = lambda d, k: np.exp(-T(d) * k); ns = lambda d: r.standard_normal(int(d * SR)); nrm = lambda x: x / (np.abs(x).max() + 1e-9); bp = lambda x, a, b: sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def add(x, z, g, p=0.): i = max(0, int(z * SR)); x = x[:N - i]; X[i:i + len(x), 0] += x * g * min(1, 1 - p); X[i:i + len(x), 1] += x * g * min(1, 1 + p)
def ton(f, d, k, h=(1, .5, .25)): t = T(d); return nrm(sum(a * np.sin(2 * np.pi * f * (i + 1) * t) for i, a in enumerate(h)) * np.exp(-t * k) * np.minimum(1, t / .003))
def bum(d=.6, a=140, b=45): return nrm(np.sin(2 * np.pi * np.cumsum(b + (a - b) * np.exp(-T(d) * 20)) / SR) * ex(d, 6))
def pop(k=1.): t = T(.12); return nrm(np.sin(2 * np.pi * np.cumsum(420 * k + 900 * k * t / .12) / SR) * np.exp(-t * 26))
def vzh(d, a, b): n = ns(d); return nrm(bp(n, a, b) * np.sin(np.pi * np.linspace(0, 1, len(n))) ** 2)
def put(x, z, g): i = int(z * SR); x = x[:N - i]; m = np.sqrt((x[np.abs(x) > .02] ** 2).mean()); vo[i:i + len(x)] += np.tanh(x / m * g)
Z1, Z2 = .10, 6.42; put(L('nar'), Z1, .16); put(L('krik'), Z2, .20)
h = SR // 30; e = np.array([np.sqrt((vo[max(0, i * h - h // 2):i * h + h] ** 2).mean() + 1e-12) for i in range(int(D * 30) + 1)]); q = np.clip((e - .02) / (np.percentile(e[int(Z2 * 30):], 88) - .02), 0, 1) ** .8; json.dump([round(float(v), 3) for v in q], open('out/rot.json', 'w'))
W = [('В ЭТОМ МИРЕ', 0, .68), ('У ТЕБЯ ВСЕГО', .68, 1.32), ('100 СЛОВ', 1.32, 1.94), ('В ДЕНЬ', 1.94, 2.5), ('СКАЗАЛ', 2.96, 3.40), ('ПОСЛЕДНЕЕ', 3.40, 3.92), ('И ДО УТРА', 3.92, 4.76), ('МОЛЧИШЬ', 4.76, 5.4), ('А Я ТРАЧУ ИХ', 5.80, 6.44), ('ВОТ ТАК:', 6.44, 6.90)]; Y = [('ДА КУДА ТЫ', 0, .55), ('БЕЖИШЬ?!', .56, 1.03), ('ЛЕЧИ МЕНЯ!', 1.06, 1.78), ('ЛЕЧИ!', 1.82, 2.6), ('ЛЕЧИ-И-И!', 2.70, 3.6)]
json.dump(dict(dur=D, sub=[[s, round(Z1 + a / K - .03, 3), round(Z1 + b / K, 3), 0] for s, a, b in W] + [[s, round(Z2 + a / K - .03, 3), round(Z2 + b / K, 3), 1] for s, a, b in Y]), open('out/tl.json', 'w'), ensure_ascii=False)
# музыка: лёгкий щипковый мотив, на крике быстрее и громче
for i, z in enumerate(np.arange(0, 6.3, .21)):
    m = (392, 0, 494, 587, 0, 494, 659, 0, 330, 0, 415, 494, 0, 415, 587, 0)[i % 16]
    if m and not 3.6 < z < 4.4: add(ton(m, .22, 13), z, .085, (-1) ** i * .3)
    if i % 4 == 0 and not 3.6 < z < 4.4: add(ton((98, 82)[i // 8 % 2], .35, 7), z, .16); add(bum(.25, 120, 50), z, .16)
    if i % 2 and not 3.6 < z < 4.4: add(nrm(bp(ns(.03), 5000, 12000) * ex(.03, 100)), z, .04)
for i, z in enumerate(np.arange(6.42, 9.6, .15)): add(ton((110, 110, 131, 98)[i // 4 % 4], .16, 12, (1, .8, .6, .4)), z, .13); (i % 2 == 0) and add(bum(.2, 150, 55), z, .22); add(ton((440, 523, 659, 523)[i % 4], .10, 20), z, .05, (-1) ** i * .4)
add(pop(1.), .16, .35); add(pop(1.3), 1.30, .22); [add(nrm(bp(ns(.05), 200, 1500) * ex(.05, 60)), .2 + i * .383, .07, (-1) ** i * .3) for i in range(6)]
for z in (2.95, 3.35): add(ton(880, .12, 26), z, .20)
add(ton(196, .7, 5, (1, .7, .5)), 3.66, .28); add(bum(.8, 160, 36), 3.66, .55); t = T(.35); add(nrm(np.sin(2 * np.pi * np.cumsum(700 * np.exp(-t * 6) + 120) / SR) * np.exp(-t * 7)), 3.72, .20)
for z in (2.6, 5.2): add(vzh(.26, 500, 5000), z - .13, .22)
[add(nrm(bp(ns(.02), 1800, 6000) * ex(.02, 180)), z, .07, r.uniform(-.4, .4)) for z in np.arange(5.25, 9.6, .085) + r.uniform(0, .03, 52)[:len(np.arange(5.25, 9.6, .085))]]
[add(pop(1.6 + .02 * i), 6.45 + i * .1075, .09, (-1) ** i * .3) for i in range(27)]; add(vzh(.2, 300, 3000), 6.32, .25); add(bum(.6, 130, 40), 6.42, .5)
env = np.sqrt(np.convolve(vo ** 2, np.ones(4800) / 4800, 'same')); du = 1 - .35 * np.clip(env / .08, 0, 1); M = np.tanh(X * du[:, None] * .8 + vo[:, None] * 1.5); f = int(.08 * SR); M[-f:] *= np.linspace(1, 0, f)[:, None]; sf.write('out/mix.wav', M, SR); print('ok', round(float(q.max()), 2))
