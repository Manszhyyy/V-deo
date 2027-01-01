"""Подписи и звук (всё своё): python zvuk.py → out/sub.json, out/mix.wav"""
import json, numpy as np, soundfile as sf; from scipy.signal import butter, sosfilt
R = json.load(open('out/tl.json')); D = R['D']; W = R['w']; SR = 48000; N = int(D * SR); t = np.arange(N) / SR; Y, Z, K, B = '#ffd0dc', '#ffe07a', '#ff5a5a', '#ffffff'
G = dict(y1=[('ТАК...', 1, B), ('ГОДЕН', 1, B), ('ТРИ ДНЯ?!', 2, K)], t1=[('МИЛЫЙ', 1, Z), ('А ЧТО ЭТО У ТЕБЯ', 5, Z), ('ТАМ НАПИСАНО?', 2, Z)], y2=[('НИЧЕГО!', 1, Y), ('ПЯТЬ ЛЕТ!', 2, Y), ('КАК У ТЕБЯ!', 3, Y)], t2=[('ПЯТЬ ЛЕТ?!', 2, Z), ('ЗНАЧИТ, МЫ', 2, Z), ('ВСЕГДА БУДЕМ', 2, Z), ('ВМЕСТЕ!', 1, Z)], k1=[('ПЯТЬ ЛЕТ,', 2, K), ('ГОВОРИШЬ?', 1, K), ('ХЕ-ХЕ-ХЕ', 3, K), ('А Я ВСЁ', 3, K), ('ПРОЧИТАЛ!', 1, K)]); O = []
for n, g in G.items():
    k = 0; assert sum(q[1] for q in g) == len(W[n]), n
    for s, c, cv in g: O.append([s, W[n][k][1] - .03, W[n][k + c - 1][2] + .25, cv]); k += c
for a, b in zip(O, O[1:]): a[2] = min(a[2], b[1])
json.dump(O, open('out/sub.json', 'w'), ensure_ascii=False)
rg = np.random.default_rng(3); fx = np.zeros(N); mu = np.zeros(N); f = lambda x, a, b=None: sosfilt(butter(2, a if b is None else (a, b), 'low' if b is None else 'band', fs=SR, output='sos'), x)
def put(x, at, g=1., b=None): b = fx if b is None else b; i = max(0, int(at * SR)); n = min(len(x), N - i); n > 0 and b.__setitem__(slice(i, i + n), b[i:i + n] + x[:n] * g)
env = lambda n, a, d: np.minimum(1, np.arange(n) / SR / a) * np.exp(-np.arange(n) / SR / d)
def pizz(at, m, g=.11, d=.16): n = int(.7 * SR); h = 440 * 2 ** ((m - 69) / 12); k = np.arange(n) / SR; put((np.sin(2 * np.pi * h * k) + .4 * np.sin(4 * np.pi * h * k) * np.exp(-k * 16) + .15 * np.sin(6 * np.pi * h * k) * np.exp(-k * 30)) * env(n, .003, d), at, g, mu)
def pad(a, b, ms, g=.035): n = int((b - a) * SR); k = np.arange(n) / SR; e = np.clip(np.minimum(k / .25, (b - a - k) / .3), 0, 1); [put(sum(np.sin(2 * np.pi * 440 * 2 ** ((m - 69) / 12) * (1 + d) * k + 2 * np.sin(2 * np.pi * 5 * k) * .15) for d in (-.002, .002)) * e, a, g, mu) for m in ms]
KR = R['k1'][1] + .15; TM = KR + .75; sh = W['y1'][2][1] - .05; t2 = R['t2']; u = .05; i = 0
while u < sh: pizz(u, (60, 67, 64, 67)[i % 4], .10); u += .25; i += 1
u = R['t1'][0] - .1; i = 0
while u < R['y2'][0]: pizz(u, (60, 64, 67, 72, 65, 69, 72, 69)[i % 8]); i % 2 == 0 and pizz(u, 48 if i % 8 < 4 else 53, .12, .22); u += .25; i += 1
i = 0
while u < t2[0] - .05: pizz(u, (61, 64, 67, 70)[i % 4] + 12 * (i % 3 == 0), .09, .08); u += .125; i += 1
a = t2[0] - .05; b = R['k1'][0] - .12; m = (a + b) / 2; pad(a, m, (53, 60, 69, 72)); pad(m, b, (55, 59, 67, 74)); [pizz(a + .22 * j, (77, 81, 84, 89, 84, 81, 79, 83, 86, 91, 86, 83)[j % 12], .05, .45) for j in range(int((b - a) / .22))]
n = int((KR - b) * SR); k = np.arange(n) / SR; e = np.clip(k / .4, 0, 1); put((np.sin(2 * np.pi * 41.2 * k) + .8 * np.sin(2 * np.pi * 43.6 * k) + .4 * np.sin(2 * np.pi * 82.4 * k)) * e, b, .11, mu); [pizz(b + .1 + .62 * j, (40, 41, 40, 46)[j % 4], .2, .35) for j in range(int((KR - b) / .62))]; put(np.sin(2 * np.pi * (500 + 90 * k) * k) * (k / k[-1]) ** 3, b, .05, mu)
def whoosh(at, L=.3, g=.25): n = int(L * SR); put(f(rg.standard_normal(n), 500, 4500) * np.sin(np.pi * np.arange(n) / n) ** 2, at, g)
def udar(at, g=.7): n = int(1.3 * SR); k = np.arange(n) / SR; put(np.sin(2 * np.pi * np.cumsum(100 * np.exp(-k * 7) + 38) / SR) * env(n, .002, .33), at, g); put(f(rg.standard_normal(n), 300, 3000) * env(n, .001, .05), at, g * .5)
def boing(at, h0=300, h1=900, L=.28, g=.2): n = int(L * SR); k = np.arange(n) / n; put(np.sin(2 * np.pi * np.cumsum(h0 + (h1 - h0) * k ** .6 + 60 * np.sin(k * 40)) / SR) * np.sin(np.pi * k) ** .5, at, g)
boing(sh, 260, 1000); udar(sh + .02, .35); whoosh(R['t1'][0] - .12); boing(R['t1'][0] + .12, 700, 380, .16, .12); whoosh(R['y2'][0] - .1, .2, .18); ob = t2[0] + (t2[1] - t2[0]) * .36; whoosh(ob, .3, .2); boing(ob + .12, 500, 300, .18, .12); udar(b + .05, .4); udar(KR, .9); boing(KR, 1200, 300, .5, .16)
n = int(.05 * SR); put(rg.standard_normal(n) * env(n, .0005, .008), TM, .7); put(rg.standard_normal(n) * env(n, .0005, .008), TM + .34, .8); q = np.arange(int(.34 * SR)) / SR; put(np.sign(np.sin(2 * np.pi * 100 * q)) * (np.sin(2 * np.pi * 9 * q) > 0), TM, .05); udar(TM + .78, .8)
v, _ = sf.read('out/golos.wav'); v = np.pad(v, (0, max(0, N - len(v))))[:N]; e = np.sqrt(np.maximum(0, f(v ** 2, 6))); L_ = v + mu * 1.15 * (1 - .5 * np.clip(e / .06, 0, 1)) + fx * .6 + f(rg.standard_normal(N), 140) * .02; d = int(.009 * SR); R_ = L_.copy(); R_[d:] += mu[:-d] * .25; L_ -= mu * .25; sf.write('out/mix.wav', np.tanh(np.stack([L_, R_], 1)) * np.clip((D - t) / .2, 0, 1)[:, None] * .9, SR); print('звук готов', D)
