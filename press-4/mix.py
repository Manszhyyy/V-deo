"""Звук: реплики автора с «бипами», тихие щелчки камер, больше ничего. python mix.py ВЫХОД.wav"""
import os
_P1 = open('../pusto-1/mix.py').read().split('\n'); _I1 = next(i for i, l in enumerate(_P1) if l.startswith("z = wd('n1', 6)")); exec('\n'.join(_P1[:_I1]))
def shot(): return nrm(np.concatenate([klik(), .5 * hp(ns(.12), 3000) * ex(.12, 30)]))   # затвор
def tuk(g=1.): return nrm(boom(.4, 150, 60) + .7 * bp(ns(.4), 200, 1400) * ex(.4, 28))
def ooo(d):   # «ооо» зала
    t = T(d); y = sum(np.sin(2 * np.pi * np.cumsum(f * (1 + .10 * np.sin(np.pi * t / d)) * (1 + .006 * np.sin(2 * np.pi * 5 * t + i))) / SR + i * 2.) * (1 + 0 * t) + .6 * np.sin(4 * np.pi * np.cumsum(f * (1 + .10 * np.sin(np.pi * t / d))) / SR + i) + .35 * np.sin(6 * np.pi * np.cumsum(f * (1 + .10 * np.sin(np.pi * t / d))) / SR) for i, f in enumerate(r.uniform(120, 300, 14))); return nrm(lp(y, 1100) + .35 * crowd(d)) * np.minimum(1, t / .15) * np.minimum(1, (d - t) / .4)
from scipy.signal import resample_poly as rp_
[add(shot(), z, r.uniform(.05, .12), r.uniform(-.8, .8)) for a, b, n in ((A('sad1'), B('sad2'), 40), (A('gr'), B('gr'), 14), (A('f2f'), TL['dur'] - .4, 40)) for z in r.uniform(a, b, n)]
add(boom(2.4, 80, 24), .02, 1.0); add(whoosh(1.0, 150, 1800), .1, .25); [add(tone(f, 2.6, 1.6, (1, .5, .3, .2)), .05, .10, (-1) ** k * .4) for k, f in enumerate((55, 82.4, 110, 130.8))]; [add(tone(2093 + 300 * k, .7, 6, (1, .3)), .7 + k * .5, .05, (-1) ** k * .5) for k in range(3)]; add(sweep(90, 700, .8, .5), A('sad1') - .8, .16)
def shagi(a, b): [add(lp(ns(.16), 500) * ex(.16, 26), z, .30, (-1) ** k * .3) for k, z in enumerate(np.arange(a, b, .185))]
for n_, T_ in (('sad1', (1.42, 1.92, 2.42)), ('sad2', (1.42, 1.92, 2.42))):   # каждый сел — удар
    shagi(A(n_) + .05, A(n_) + 1.35)
    for k, u in enumerate(T_): z = A(n_) + u - .05; add(boom(1., 115, 32), z, .95); add(tuk(), z, .6); add(nrm(bp(ns(.18), 900, 6000) * ex(.18, 22)), z, .20); add(tone([110, 131, 147, 165, 175, 196][k + (3 if n_ == 'sad2' else 0)], .6, 5, (1, .7, .5, .3)), z, .28); add(creak(.22, 85), z - .22, .12)
for k, z in enumerate(np.arange(A('sad1') + .12, A('j1') - .25, .25)): add(boom(.28, 135, 50), z, .30 if k % 2 == 0 else .0); add(nrm(hp(ns(.045), 6000) * ex(.045, 80)), z, .09); (k % 4 == 2) and add(nrm(bp(ns(.14), 900, 5000) * ex(.14, 26)), z, .20); (k % 2 == 0) and add(np.tanh(2 * tone([55, 55, 65, 49][k // 4 % 4], .3, 7, (1, .7, .5))), z, .22)
z = A('mik'); add(whoosh(.35, 300, 3000), z + .30, .55); add(whoosh(.45, 700, 5000), z + .60, .50, .5); add(tuk(), z + 1.02, 1.2); add(boom(.9, 160, 45), z + 1.02, .9); add(metal(.5, 1300, 9), z + 1.02, .30); t_ = T(1.0); add(np.sin(2 * np.pi * (2550 + 60 * np.sin(2 * np.pi * 7 * t_)) * t_) * np.minimum(1, t_ / .08) * ex(1.0, 2.6), z + 1.06, .12); add(tuk(), z + 1.62, .35); add(ooo(1.5), z + 1.0, .38)
add(boom(1.4, 90, 28), A('j1') - .12, .6); add(whoosh(.4, 300, 3500), A('f2f') - .15, .35); add(boom(2.6, 70, 24), A('f2f') + .05, .9); [add(heart(), z, .5) for z in np.arange(A('f2f') + .5, TL['dur'] - .8, .72)]
g, sr = sf.read('out/golos.wav'); g = rp_(g, SR // 100, sr // 100) if sr != SR else g; n_ = min(N, len(g)); vo = np.zeros(N); vo[:n_] = hp(g[:n_], 80)
e = np.sqrt(np.convolve(vo ** 2, np.ones(SR // 5) / (SR // 5), 'same')); vo = vo * np.clip(.16 / (e + .02), .6, 2.4); M_ = np.tanh((X * .5 + vo * 1.7) * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
