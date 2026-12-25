"""Звук «Кто кого»: голос + свои эффекты, без музыки. python mix.py ВЫХОД.wav (синтез из voin-1 и соседних)"""
import os, subprocess; _d = os.path.dirname(os.path.abspath(__file__)); __file__ = os.path.join(_d, '..', 'voin-1', 'mix.py'); _v = open(__file__).read(); exec(_v[:_v.index('SPIN = dict(')])
def knock(k=1.): return nrm(tone(260 * k, .16, 30, (1, .6, .4, .2)) + .7 * lp(ns(.16), 900) * ex(.16, 45))
def fingers(d): return nrm(sum(np.pad(squeak(.22), (int(q * SR), 0))[:int(d * SR)] if len(squeak(.22)) + int(q * SR) >= int(d * SR) else np.pad(squeak(.22), (int(q * SR), int(d * SR) - int(q * SR) - int(.22 * SR))) for q in (0, d * .3)))
def flap(n=5): return nrm(np.concatenate([np.concatenate([whoosh(.10, 300, 1500), np.zeros(int(.05 * SR))]) for _ in range(n)]))
def bones(): return nrm(crack(7, .45, 650) + .5 * crack(5, .45, 1500))
def bite(): return nrm(crack(5, .25, 900) + .8 * bp(ns(.25), 400, 2600) * ex(.25, 18))
def yuck(d=.6): t = T(d); return nrm(bp(np.sign(np.sin(2 * np.pi * np.cumsum(170 - 60 * t / d + 14 * np.sin(2 * np.pi * 13 * t)) / SR)), 250, 1400) * np.sin(np.pi * t / d) ** .5 * (.6 + .4 * np.sin(2 * np.pi * 26 * t)))
def whis(d=.7, f=2850): t = T(d); return nrm((np.sin(2 * np.pi * f * t + 5 * np.sin(2 * np.pi * 34 * t)) + .5 * np.sin(2 * np.pi * f * 1.02 * t) + .25 * bp(ns(d), 2300, 4200)) * (.55 + .45 * np.sign(np.sin(2 * np.pi * 34 * t))) * np.minimum(1, t / .015) * np.minimum(1, (d - t) / .06))   # свисток с горошиной
def punch(k=1.): return nrm(sweep(190 * k, 45, .32, 16) * ex(.32, 11) + .8 * bp(ns(.32), 300, 2400) * ex(.32, 34) + .4 * crack(3, .32, 900))
def squeal(): return nrm(squeak(.16) + .4 * bp(ns(.16), 1800, 5200) * ex(.16, 18))   # подошва о пол
def bounce(k=1.): return nrm(sweep(230 * k, 90, .28, 14) * ex(.28, 13) + .35 * bp(ns(.28), 500, 1800) * ex(.28, 40))
def crowd(d): t = T(d); return nrm(sum(bp(ns(d), f, f * 1.5) * (.6 + .4 * np.sin(2 * np.pi * (2 + i) * t + i)) for i, f in enumerate((400, 700, 1100, 1700))) * np.minimum(1, t / .15) * np.minimum(1, (d - t) / .5))
def end(k): return [x['b'] for x in TL['vo'] if x['id'] == k][0]
def tss(d=.5): return nrm(bp(ns(d), 900, 4200) * np.sin(np.pi * T(d) / d) ** .6)
S_ = TL['shots']
bed(drone, 0, TL['dur'], .07, .1, .3, f=43)
for i, t in enumerate(TL['ticks']): add(tick(), t, .30, .2 * (-1) ** i)
for n, s in enumerate(S_):
    a, D_, q, r_ = s['a'], s['sp'], s['q'], s['r']; add(whoosh(D_, 200, 2600, False), a, .32)
    for x, p in ((a + D_ - .3, -.4), (a + D_, .4)): add(metal(.5, 900, 9), x, .3, p); add(thud(), x, .7, p)
    add(boom(1.4, 160, 34), a + D_, .9); add(sting(.7, (220, 233)), a + D_ + .02, .16); add(bloop(620, .12), q, .25)
    m = int((r_ - q) / .19)
    for i in range(m): add(tick(), q + i * .19, .26 + .22 * i / m, .1 * (-1) ** i)
    [add(heart(), x, .5) for x in np.arange(q + .1, r_ - .15, .46)]; add(sweep(180, 900, .5, 1) * np.linspace(0, 1, int(.5 * SR)) ** 2, r_ - .5, .22)
r_ = S_[0]['r']; add(boom(2., 180, 26), r_, 1.15); add(crack(16, .9, 1400), r_, .9, .2); add(hp(ns(.5), 2500) * ex(.5, 9), r_, .4, .2); add(rumble(1.2), r_ + .1, .5); add(glass(1.1), r_ + .02, .5, .4); add(sand(1.1), r_ + .2, .4, .4)
r_ = S_[1]['r']; add(whoosh(.3, 300, 3600), r_ - .24, .6, -.3); add(punch(.65), r_, 1.15); add(boom(1.8, 170, 28), r_, 1.1); add(glass(1.1), r_ + .02, .5, .4); add(sweep(900, 200, .8, 2) * np.sin(np.pi * T(.8) / .8), r_ + .1, .22, .5); add(roar(1.1), r_ + .25, .40, -.3)
r_ = S_[2]['r']; add(tone(740, .8, 3, (1, .6, .4)), r_, .22, .3); add(tone(784, .8, 3, (1, .6, .4)), r_, .22, .3); add(rumble(.7), r_ + .1, .35, -.4); add(crack(7, .4, 700), r_ + .4, .4, -.4); add(boom(1.2, 150, 34), r_ + .75, .95, -.2); add(crack(16, .7, 480), r_ + .75, .9, -.4); [add(thud(), r_ + .95 + i * .09, .28, -.5) for i in range(4)]
for k in (0, 1, 2): x = S_[k]['r'] + (.45 if k < 2 else .55); [add(tone(f, .5, 6, (1, .3, .1)), x + i * .08, .13) for i, f in enumerate((523, 659, 784, 1046))]; add(crowd(1.1), x, .09)
r_ = S_[3]['r']; add(boom(1.6, 130, 30), r_, .9); add(sting(1.4, (233, 247, 330)), r_, .28); [add(heart(), r_ + .4 + i * .46, .5) for i in range(4)]; add(bloop(420, .12), r_ + .9, .3)
vo = np.zeros(N)
for v_ in TL['vo']:
    x, sr = sf.read(f"vo/{v_['id']}.wav"); x = nrm(hp(resample_poly(x, SR // sr, 1), 65)); g = 1.
    e_ = np.sqrt((x[np.abs(x) > .05] ** 2).mean()); x = np.tanh(x * (.30 * g / e_)); i = int(v_['a'] * SR); vo[i:i + len(x)] += x[:N - i]
ir = ns(.8) * ex(.8, 6.5); ir = bp(ir, 300, 4200); ir /= np.sqrt((ir ** 2).sum()); wet = fftconvolve(vo, ir)[:N]; env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); env = np.clip(env / .10, 0, 1); duck = 1 - .55 * env
fxr = np.stack([fftconvolve(X[0], ir)[:N], fftconvolve(X[1], np.roll(ir, 331))[:N]]); M_ = (X * .56 + fxr * .11) * duck + D * (1 - .32 * env) + vo * .92 + wet * .05; M_ = np.tanh(M_ * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
