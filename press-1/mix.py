"""Звук: реплики автора (out/golos.wav, уже с «бипами») + тихие эффекты под картинку. python mix.py ВЫХОД.wav"""
import os
_P1 = open('../pusto-1/mix.py').read().split('\n'); _I1 = next(i for i, l in enumerate(_P1) if l.startswith("z = wd('n1', 6)")); exec('\n'.join(_P1[:_I1]))
def hlop(d, g=1.): n = int(d * SR); y = np.zeros(n); [y.__setitem__(slice(p, min(n, p + 900)), y[p:min(n, p + 900)] + bp(ns(.03), 900, 5000)[:min(n, p + 900) - p][:900] * np.exp(-np.arange(min(n, p + 900) - p) / 170) * r.uniform(.3, 1)) for p in r.integers(0, max(1, n - 1400), int(d * 70))]; return nrm(y) * g   # аплодисменты
def zal(d): t = T(d); return nrm(crowd(d) * np.minimum(1, t / .5) * np.minimum(1, (d - t) / .4))
def puh(k=1.): return nrm(bp(ns(.16), 300 * k, 1500 * k) * np.sin(np.pi * T(.16) / .16))   # выдох
def tuk(g=1.): return nrm(boom(.4, 150, 60) + .7 * bp(ns(.4), 200, 1400) * ex(.4, 28))
def shot(): return nrm(np.concatenate([klik(), .5 * hp(ns(.12), 3000) * ex(.12, 30)]))   # затвор
from scipy.signal import resample_poly as rp_
W1 = lambda k, i: wd(k, i) - .04
add(zal(TL['dur']), 0, .035); [add(shot(), z, r.uniform(.05, .12), r.uniform(-.8, .8)) for z in r.uniform(0, TL['dur'], 46)]
add(boom(1.8, 110, 28), .02, .8); add(whoosh(.6, 200, 3000), .02, .45); add(metal(1.2, 520, 3), .02, .22)
for k in ('ochki', 'spasibo', 'dengi', 'poyasa', 'vopros', 'ya', 'kto1', 'kto2', 'znaesh', 'kto3', 'bozhe', 'fin'): add(whoosh(.22, 400, 4000), A(k) - .10, .24)
for i in (0, 2, 4, 5): add(boom(.6, 140, 44), W1('zastav', i), .45)
add(pops(1.6), B('zastav') - .6, .3)
z = W1('dengi', 3); add(ding(), z, .22); [add(shch(.05), z + i * .11, .14, (-1) ** i * .5) for i in range(26)]; [add(tone(1568 + 200 * (i % 3), .3, 9, (1, .4)), z + .1 + i * .38, .07) for i in range(7)]
for i in (4, 8): z = W1('poyasa', i); add(metal(.9, 640 + 60 * i, 6), z, .34); add(tuk(), z, .7); add(whoosh(.2, 300, 2500), z - .16, .3)
z = W1('poyasa', 13); hit(z, .45); add(sting(1.6, (196, 247, 294, 392)), z, .10); add(hlop(2.4), z + .4, .09)
z = A('ya'); add(boom(.8, 130, 40), z + .1, .5); add(creak(.4, 80), z + .1, .14)
for i in (2, 8): z = W1('bju', i); add(tuk(), z, 1.); add(boom(1.2, 130, 30), z, .9); [add(metal(.4, 1400 + 300 * j, 10), z + .05 + j * .06, .15, (-1) ** j * .5) for j in range(6)]
[add(tone(4200, .05, 60, (1, .3)), B('bju') - .42 + i * .1, .06) for i in range(4)]
add(boing(.6), W1('kto1', 1), .10); [add(pops(1 + .2 * i), A('kto2') + 1.3 + i * .15, .25) for i in range(2)]
bed(rumble, A('znaesh'), B('znaesh'), .22, .05, .1); add(hiss(.7), A('znaesh') + .1, .16); add(whoosh(.2, 500, 3000), A('znaesh') + .05, .25)
z = A('bozhe'); add(tone(196, .6, 4, (1, .6, .3)), z + .05, .16); add(tone(147, .9, 3, (1, .6, .3)), z + .75, .16)
z = A('fin'); add(sweep(1200, 300, .45, .6), z + .12, .12); hit(z + .62, .8); add(ding(), z + .66, .25); tada(z + 1.0, .24); add(hlop(TL['dur'] - z - .6), z + .6, .26); add(zal(TL['dur'] - z - .3), z + .3, .22); add(pops(1.4), z + 1.35, .3)
for i, a in enumerate(np.arange(z + 1.0, TL['dur'] - .2, .24)): (i % 2 == 0) and add(boom(.3, 130, 46), a, .30); (i % 4 == 2) and add(nrm(bp(ns(.12), 900, 6000) * ex(.12, 28)), a, .18); add(tone([110, 110, 131, 98][i // 4 % 4], .22, 9, (1, .6, .4)), a, .16)
g, sr = sf.read('out/golos.wav'); g = g if sr == SR else rp_(g, SR // 100, sr // 100); vo = np.zeros(N); n_ = min(N, len(g)); vo[:n_] = np.tanh(hp(g[:n_], 90) * 2.3)
env = np.clip(np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same') / .10, 0, 1); M_ = X * .56 * (1 - .45 * env) + D * (1 - .3 * env) + vo * .95; M_ = np.tanh(M_ * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
