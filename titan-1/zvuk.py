"""Голос (Puck) по местам + своя музыка и эффекты → out/mix.wav; слова для подписей → tl.json"""
import json, os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
os.makedirs('out', exist_ok=True); SR = 48000; D = 13.0; N = int(D * SR); r = np.random.default_rng(4); fx = np.zeros((N, 2)); mu = np.zeros((N, 2)); vo = np.zeros(N)
T = lambda d: np.arange(int(d * SR)) / SR
def add(b, x, z, g, pan=0.):
    i = int(z * SR); j = 0
    if i < 0: j = -i; i = 0
    x = x[j:j + N - i]; b[i:i + len(x), 0] += x * g * min(1, 1 - pan); b[i:i + len(x), 1] += x * g * min(1, 1 + pan)
def flt(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
nz = lambda d: r.standard_normal(int(d * SR)); nrm = lambda x: x / (np.abs(x).max() + 1e-9); ex = lambda d, k: np.exp(-T(d) * k)
def ton(f, d, k, h=(1, .5, .25)): t = T(d); return nrm(sum(a * np.sin(2 * np.pi * f * (i + 1) * t) for i, a in enumerate(h)) * np.exp(-t * k) * np.minimum(1, t / .004))
def bum(d=.9, a=130, b=38): t = T(d); return nrm(np.sin(2 * np.pi * np.cumsum(b + (a - b) * np.exp(-t * 18)) / SR) * np.exp(-t * 4.5))
def vzh(d, a, b): n = nz(d); t = np.linspace(0, 1, len(n)); return nrm(flt(n, a, b) * np.sin(np.pi * t) ** 2)
def struny(f, d, at=.05): t = T(d); return nrm(sum(np.sin(2 * np.pi * f * k * t * (1 + .0025 * j) + 3 * j) / k for k in range(1, 9) for j in (-1, 0, 1)) * np.minimum(1, t / at) * np.minimum(1, (d - t) / .12))
def tik(): return nrm(flt(nz(.03), 2500, 8000) * ex(.03, 160))
def dzin(f=1568): return nrm(ton(f, 1.0, 5, (1, .35, .2)) + .6 * ton(f * 1.5, 1.0, 6, (1, .2)))
# голос
v, s0 = sf.read('vo/puck.flac'); v = resample_poly(v, SR, s0); OFF = 9.76; seg = [(0, 1.62, .15), (1.76, 2.36, 2.22), (2.36, 3.20, 3.02), (3.26, 11.5, 4.15)]
for a, b, z in seg: x = v[int((a + OFF) * SR):int((b + OFF) * SR)].copy(); k = int(.012 * SR); x[:k] *= np.linspace(0, 1, k); x[-k:] *= np.linspace(1, 0, k); i = int(z * SR); x = x[:N - i]; vo[i:i + len(x)] += x
mp = lambda t: next(z + t - a for a, b, z in seg if a - .02 <= t <= b + .05)
W = '14 13.08 13.40|АПРЕЛЯ 13.40 13.82|1912 13.82 14.82|ГОДА 14.82 15.16|ДО 15.40 15.48|АЙСБЕРГА 15.48 15.88|6 15.88 16.04|ЧАСОВ 16.04 16.30|НА 16.52 16.62|КОРАБЛЕ 16.62 16.94|2000 16.94 17.68|ЧЕЛОВЕК 17.68 17.88|И 17.88 18.14|НИКТО 18.14 18.42|НИЧЕГО 18.42 18.70|НЕ 18.70 18.90|ЗНАЕТ 18.90 19.14|КРОМЕ 19.40 19.74|ТЕБЯ 19.74 19.94|БЕГИ 20.28 20.48|К 20.48 20.54|КАПИТАНУ 20.54 20.98'
w = [(a, round(mp(float(b) - OFF), 3), round(mp(float(c) - OFF), 3)) for a, b, c in (x.split() for x in W.split('|'))]; gr = [2, 2, 2, 2, 2, 2, 2, 3, 2, 3]; S = []; i = 0
for g in gr: S.append(w[i:i + g]); i += g
assert i == len(w); json.dump({'dur': D, 'subs': S}, open('tl.json', 'w'), ensure_ascii=False)
# барабаны: щелчки замедляются, остановка с ударом (те же формулы, что в main.js)
import math
def reel(t, T1, n): u = min(1, max(0, t / T1)); return n * (1 - (1 - u) ** 2.4)
for T1, n, p in ((2.2, 17, -.2), (3.1, 23, .2)):
    last = 0
    for t in np.arange(0, T1, .002):
        k = int(reel(t, T1, n) + .5)
        if k != last: last = k; add(fx, tik(), t, .16, p)
    add(fx, bum(.7, 170, 55), T1, .75); add(fx, dzin(1319 if p < 0 else 1760), T1, .22, p); add(fx, nrm(flt(nz(.05), 900, 5000) * ex(.05, 60)), T1, .4)
add(fx, vzh(.3, 200, 1800), .0, .25); add(fx, nrm(flt(nz(.08), 300, 2500) * ex(.08, 50)), .05, .5)
# смена кадров
for z in (4.10, 5.42, 6.47, 7.60, 11.33): add(fx, vzh(.26, 500, 5000), z - .13, .28)
def gudok(d): t = T(d); return nrm(sum(np.sin(2 * np.pi * f * t + 2 * np.sin(2 * np.pi * 5 * t) * .1) / k + .5 * np.sin(4 * np.pi * f * t) / k for f, k in ((98, 1), (123, 1.2), (147, 1.4))) * np.minimum(1, t / .08) * np.minimum(1, (d - t) / .4))
add(fx, gudok(1.25), 4.15, .24); add(fx, nrm(flt(nz(2.3), 150, 900) * (.6 + .4 * np.sin(2 * np.pi * .8 * T(2.3)))), 4.1, .05)
add(fx, dzin(1175), 5.55, .2); add(fx, bum(.6, 200, 70), 5.55, .4)
add(fx, bum(1.6, 90, 28), 6.5, .9); add(fx, nrm(sum(struny(f, 1.1, .02) for f in (110, 117, 165))), 6.5, .10); add(fx, nrm(flt(nz(.5), 2500, 9000) * ex(.5, 9)), 6.55, .12)
# вальс из-за иллюминаторов, обрывается на «кроме тебя»
q = .19
for i, z in enumerate(np.arange(7.62, 10.36, q)):
    if i % 3 == 0: add(fx, ton((131, 98, 123, 98, 131)[i // 3 % 5], .4, 6), z, .20)
    else: add(fx, ton((330, 294, 349, 294, 330)[i // 3 % 5], .16, 16), z, .08); add(fx, ton((392, 349, 392, 349, 392)[i // 3 % 5], .16, 16), z, .08)
    m = (659, 0, 784, 880, 0, 784, 740, 0, 587, 698, 784, 698, 659, 0, 0)[i % 15]
    if m: add(fx, struny(m, .24, .02), z, .085, .2)
add(fx, nrm(flt(nz(2.7), 300, 1600) * (.7 + .3 * np.sin(2 * np.pi * 3 * T(2.7)))), 7.6, .035)
add(fx, vzh(.4, 300, 4000), 10.28, .4); add(fx, bum(1.1, 110, 30), 10.55, .9); add(fx, nrm(sum(struny(f, .8, .01) for f in (220, 233, 311))), 10.55, .13)
for i, z in enumerate(np.arange(11.38, 12.9, .165)): add(fx, bum(.16, 190, 80), z, .42, (-1) ** i * .2); add(fx, nrm(flt(nz(.05), 700, 4000) * ex(.05, 70)), z, .16)
add(fx, bum(1.0, 120, 30), 12.78, .9)
# музыка: тиканье-пульс, басы, нарастание
bt = .33
for i, z in enumerate(np.arange(0, 4.05, bt / 2)): add(mu, ton((220, 262, 330, 262, 247, 294, 349, 294)[i % 8], .14, 18), z, .10, (-1) ** i * .3); (i % 2 == 0) and add(mu, ton((55, 55, 62, 62)[i // 4 % 4], .3, 7), z, .24)
for i, z in enumerate(np.arange(4.12, 12.75, bt)):
    if 7.6 < z < 10.4: continue
    add(mu, ton((55, 55, 55, 65)[i // 4 % 4], .32, 6, (1, .8, .6, .3)), z, .30); add(mu, bum(.25, 130, 48), z, .32); add(mu, nrm(flt(nz(.03), 5000, 12000) * ex(.03, 90)), z + bt / 2, .10)
    if z > 11.3: add(mu, ton((440, 523, 494, 587)[i % 4], .15, 14), z, .10); add(mu, ton((440, 523, 494, 587)[i % 4], .15, 14), z + bt / 2, .08)
env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); duck = 1 - .42 * np.clip(env / .05, 0, 1); vo = sosfilt(butter(2, 85, 'high', fs=SR, output='sos'), vo); vo = vo / np.sqrt((vo[np.abs(vo) > .02] ** 2).mean()) * .15
m = vo[:, None] + (fx * .62 + mu * .62) * duck[:, None]; m[-int(.04 * SR):] *= np.linspace(1, 0, int(.04 * SR))[:, None]; m = np.tanh(m * 1.25); sf.write('out/mix.wav', m / np.abs(m).max() * .9, SR); print('ok', [x[0][0] + ' %.2f' % x[0][1] for x in S])
