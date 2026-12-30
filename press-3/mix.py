"""Звук: реплики автора с «бипами», тихие щелчки камер, больше ничего. python mix.py ВЫХОД.wav"""
import os
_P1 = open('../pusto-1/mix.py').read().split('\n'); _I1 = next(i for i, l in enumerate(_P1) if l.startswith("z = wd('n1', 6)")); exec('\n'.join(_P1[:_I1]))
def shot(): return nrm(np.concatenate([klik(), .5 * hp(ns(.12), 3000) * ex(.12, 30)]))   # затвор
from scipy.signal import resample_poly as rp_
[add(shot(), z, r.uniform(.05, .12), r.uniform(-.8, .8)) for a, b, n in ((A('obsh'), B('obsh'), 14), (A('f2f'), TL['dur'] - .4, 34)) for z in r.uniform(a, b, n)]; add(boom(1.6, 90, 28), A('f2f') + .02, .5)
g, sr = sf.read('out/golos.wav'); g = rp_(g, SR // 100, sr // 100) if sr != SR else g; n_ = min(N, len(g)); vo = np.zeros(N); vo[:n_] = hp(g[:n_], 80)
e = np.sqrt(np.convolve(vo ** 2, np.ones(SR // 5) / (SR // 5), 'same')); vo = vo * np.clip(.16 / (e + .02), .6, 2.4); M_ = np.tanh((X * .5 + vo * 1.7) * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
