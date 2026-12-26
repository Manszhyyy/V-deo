"""Звук: реплики и шум из клипов + свои удары (музыки нет, её автор ставит в TikTok). python zvuk.py ВЫХОД.wav"""
import os, subprocess; _s = open('../krut-1/mix.py').read(); _d = os.path.dirname(os.path.abspath(__file__)); __file__ = os.path.join(_d, '..', 'krut-1', 'mix.py'); _h = _s[:_s.index("S_ = TL['shots']")]; exec(_h)
I0 = 7.6; TT_, D0, B_ = [t + I0 for t in TL['T']], TL['D0'] + I0, TL['B']; DUR = TL['dur']   # I0 — длина начала
N = int((DUR + I0 + .5) * SR); X = np.zeros((2, N)); D = np.zeros((2, N)); cl = np.zeros((2, N)); DUR += I0
for i, (c_, a, d, v, *_) in enumerate(TL['S']):
    if c_ is None or TT_[i] >= D0 - .01: continue
    r_ = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(a), '-t', str(d), '-i', c_ + '.mp4', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout; x = np.frombuffer(r_, 'f4').reshape(-1, 2).T.astype(float).copy(); f = min(int(.04 * SR), x.shape[1] // 3); x[:, :f] *= np.linspace(0, 1, f); x[:, -f:] *= np.linspace(1, 0, f); p = int(TT_[i] * SR); m = min(x.shape[1], N - p); cl[:, p:p + m] += x[:, :m]
e_ = np.sqrt((cl[:, int(I0 * SR):int(D0 * SR)] ** 2).mean()) + 1e-9; cl *= .085 / e_; JK = 1.15   # клипы ровняем до голоса Джейсона
def kick808(): t = T(.46); return nrm(np.tanh(2.4 * np.sin(2 * np.pi * np.cumsum(48 + 130 * np.exp(-t * 34)) / SR)) * np.exp(-t * 5.5) + .25 * hp(ns(.46), 2500) * np.exp(-t * 90))
def clap(): return nrm(bp(ns(.22), 900, 5200) * ex(.22, 22) + .5 * np.roll(bp(ns(.22), 900, 5200) * ex(.22, 30), int(.012 * SR)))
# начало: фото троих
JS = sf.read('jason.wav')
for t, a, b in ((.35, 6.98, 8.08), (3.2, 8.62, 9.55), (4.4, 10.05, 11.15), (5.8, 11.5, 12.43)): x = JS[0][int(a * JS[1]):int(b * JS[1])]; x = resample_poly(x, SR // JS[1], 1); x = np.tanh(x / np.sqrt((x[np.abs(x) > .03] ** 2).mean()) * .16) * np.minimum(1, np.minimum(np.arange(len(x)), np.arange(len(x))[::-1]) / 400); p = int(t * SR); cl[:, p:p + len(x)] += x * JK
bed(drone, 0, TT_[2], .08, .3, .3, f=39); bed(wind, 0, TT_[2], .05, .3, .3); add(boom(1.6, 130, 28), .02, .8); add(rustle(.4), .05, .5); add(whoosh(.3), 1.7, .35); add(boom(1.1, 110, 32), 1.9, .7)
for t in (3.1, 4.3): add(boom(1.2, 150, 34), t, .95); add(metal(.7, 900, 7), t, .2); add(whoosh(.25), t - .2, .3)
add(boom(1.8, 100, 26), 5.6, 1.05); add(sting(2.0, (208, 220, 294)), 5.65, .24); [add(heart(), 6.4 + i * .5, .42) for i in range(9)]; add(sting(1.3, (220, 233, 311)), TT_[0] + .05, .14)
q = TT_[2]; add(boom(1.9, 120, 27), q + .10, .95); bed(crickets, q + .2, TT_[4], .05, .3, .4); bed(drone, q, D0 - .35, .10, .5, .1, f=37); add(sting(1.5, (208, 220, 294)), TT_[4], .18); [add(heart(), TT_[4] + .2 + i * .48, .42) for i in range(6)]
add(whoosh(.95, 200, 5200, False), D0 - .95, .6); add(sweep(120, 1400, .9, 1) * np.linspace(0, 1, int(.9 * SR)) ** 2, D0 - .9, .16)
add(boom(2.4, 180, 24), D0, 1.2); add(crack(10, .6, 700), D0, .5); add(metal(1.4, 700, 3), D0, .22)
n_ = int(round((TT_[-2] - D0) / B_))
for i in range(n_ + 6):
    t = D0 + i * B_
    if t > DUR - .3: break
    add(kick808(), t, 1.0 if i <= n_ else .85); (i % 2 == 1) and add(clap(), t, .42); add(tick(), t + B_ / 2, .16, .3); add(tick(), t + B_ * .75, .10, -.3); (i <= n_) and add(whoosh(.16, 700, 5200), t - .10, .26, (-1) ** i * .4)
add(boom(2.6, 150, 24), TT_[-2], 1.15); add(sting(2.2, (175, 208, 262)), TT_[-2], .24); bed(wind, TT_[-2], DUR, .10, .1, .6); add(growl(1.4, 44), TT_[-2] + .3, .32)
env = np.convolve(np.abs(cl).mean(0), np.ones(4800) / 4800, 'same'); duck = 1 - .45 * np.clip(env / .10, 0, 1); M_ = np.tanh((cl + (X * .62 + D) * duck) * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'пик', round(float(np.abs(M_).max()), 2))
