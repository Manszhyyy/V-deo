"""Звук: реплики автора с «бипами», тихие щелчки камер, больше ничего. python mix.py ВЫХОД.wav"""
import os
_P1 = open('../pusto-1/mix.py').read().split('\n'); _I1 = next(i for i, l in enumerate(_P1) if l.startswith("z = wd('n1', 6)")); exec('\n'.join(_P1[:_I1]))
def shot(): return nrm(np.concatenate([klik(), .5 * hp(ns(.12), 3000) * ex(.12, 30)]))   # затвор
def tuk(g=1.): return nrm(boom(.4, 150, 60) + .7 * bp(ns(.4), 200, 1400) * ex(.4, 28))
from scipy.signal import resample_poly as rp_
[add(shot(), z, r.uniform(.05, .12), r.uniform(-.8, .8)) for a, b, n in ((A('sadyat'), B('sadyat'), 26), (A('gr'), B('gr'), 14), (A('f2f'), TL['dur'] - .4, 40)) for z in r.uniform(a, b, n)]
add(boom(2.4, 80, 24), .02, 1.0); add(whoosh(1.0, 150, 1800), .1, .25); [add(tone(f, 2.6, 1.6, (1, .5, .3, .2)), .05, .10, (-1) ** k * .4) for k, f in enumerate((55, 82.4, 110, 130.8))]; [add(tone(2093 + 300 * k, .7, 6, (1, .3)), .7 + k * .5, .05, (-1) ** k * .5) for k in range(3)]; add(sweep(90, 700, .8, .5), A('sadyat') - .8, .16)
SH_ = .64; z0 = A('sadyat') + .12   # каждый сел — удар
for k in range(6): z = z0 + k * SH_; add(boom(.9, 120, 34), z + .06, .9); add(tuk(), z + .06, .7); add(nrm(bp(ns(.18), 900, 6000) * ex(.18, 22)), z + .06, .22); add(tone([110, 110, 131, 147, 165, 196][k], .55, 5, (1, .7, .5, .3)), z + .06, .26)
for z in np.arange(z0 + .38, z0 + 6 * SH_, SH_): add(boom(.3, 130, 48), z, .35); add(nrm(hp(ns(.05), 6000) * ex(.05, 70)), z, .10)
add(boom(1.4, 90, 28), A('j1') - .12, .6); add(whoosh(.4, 300, 3500), A('f2f') - .15, .35); add(boom(2.6, 70, 24), A('f2f') + .05, .9); [add(heart(), z, .5) for z in np.arange(A('f2f') + .5, TL['dur'] - .8, .72)]
g, sr = sf.read('out/golos.wav'); g = rp_(g, SR // 100, sr // 100) if sr != SR else g; n_ = min(N, len(g)); vo = np.zeros(N); vo[:n_] = hp(g[:n_], 80)
e = np.sqrt(np.convolve(vo ** 2, np.ones(SR // 5) / (SR // 5), 'same')); vo = vo * np.clip(.16 / (e + .02), .6, 2.4); M_ = np.tanh((X * .5 + vo * 1.7) * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
