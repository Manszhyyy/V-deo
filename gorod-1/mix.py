"""Звук «Город подписчиков»: голос + свои эффекты, без музыки. python mix.py ВЫХОД.wav (синтез из voin-1 и соседних)"""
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
bed(birds, 0, TL['dur'], .06, .4, .6); bed(wind, 0, TL['dur'], .035, .5, .6)
def arp(t, fs=(523, 659, 784, 1046), g=.15): [add(tone(f, .55, 5, (1, .3, .1)), t + i * .08, g, (-1) ** i * .15) for i, f in enumerate(fs)]
def ham(t, g=.4, p=0): add(tone(1900, .07, 60, (1, .5)), t, g * .5, p); add(thud(), t, g, p)
add(whoosh(1.6, 150, 1800, False), 0, .45); arp(.30, (392, 523, 659, 784), .11); add(bloop(620, .12), .28, .28)
k = A('komment'); add(whoosh(.9, 200, 2200), k, .32); add(bloop(700, .14), k + .5, .34); [add(tick(), k + .95 + i * .062 + r.uniform(0, .02), .26, r.uniform(-.2, .2)) for i in range(24)]; add(bloop(900, .12), k + 2.5, .24)
for i, p in enumerate((.3, -.4, 0)): q = w('v2', i); add(bloop(480 + 120 * i, .16), q, .36, p); add(thud(), q + .06, .5, p); add(sand(.3), q + .05, .12, p)
q = w('v2', 1); add(roar(.8), q + .12, .22, -.4); add(flap(5), q + .2, .2, -.4); q = w('v2', 2) + .55; add(rumble(1.1), q - .1, .5); add(whoosh(1.0, 200, 3200, False), q, .5)
q = A('imya'); add(whoosh(.35), q, .25); add(creak(.3, 230), q + .2, .22); ham(q + .25, .55); ham(q + .5, .4)
q = A('net'); add(sweep(1500, 240, .55, 1.2) * np.sin(np.pi * np.minimum(T(.55) / .2, 1) / 2), q, .24); add(boom(1.6, 150, 30), q + .55, 1.1); add(crack(6, .4, 600), q + .55, .5); add(sand(.8), q + .6, .3); x = w('v4', 5); add(punch(.8), x, .8); add(thud(), x, .7); add(boing(.7), x + .30, .42); add(whoosh(.9, 300, 2800, False), x + .32, .45, .4); add(sweep(400, 1400, .8, 1) * np.sin(np.pi * T(.8) / .8), x + .35, .14, .5)
q = A('dom') + .25; [ham(q + i * .115, .30 + .1 * (i % 2), r.uniform(-.3, .3)) for i in range(12)]; [add(bloop(420 + 45 * i, .08), q + i * .125, .16) for i in range(11)]; ham(q + 1.5, .5); arp(q + 1.48); add(crowd(1.2), q + 1.5, .08); add(bloop(760, .14), A('dom') + 2.0, .3); add(tone(1318, .5, 6), A('dom') + 2.1, .14)
q = A('ostalos'); add(whoosh(1.5, 1800, 200, True), q, .35); [add(tick(), w('v6', 1) + i * .06, .18) for i in range(10)]
q = A('final'); arp(q, (523, 659, 784, 1046, 1318), .15); add(bloop(620, .14), q + .5, .32); add(whoosh(.4), q, .3); add(bloop(880, .12), w('v7', 3), .3); arp(q + 2.3, (784, 1046, 1318), .09)
vo = np.zeros(N)
for v_ in TL['vo']:
    x, sr = sf.read(f"vo/{v_['id']}.wav"); x = nrm(hp(resample_poly(x, SR // sr, 1), 65)); g = 1.
    e_ = np.sqrt((x[np.abs(x) > .05] ** 2).mean()); x = np.tanh(x * (.30 * g / e_)); i = int(v_['a'] * SR); vo[i:i + len(x)] += x[:N - i]
ir = ns(.8) * ex(.8, 6.5); ir = bp(ir, 300, 4200); ir /= np.sqrt((ir ** 2).sum()); wet = fftconvolve(vo, ir)[:N]; env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); env = np.clip(env / .10, 0, 1); duck = 1 - .55 * env
fxr = np.stack([fftconvolve(X[0], ir)[:N], fftconvolve(X[1], np.roll(ir, 331))[:N]]); M_ = (X * .56 + fxr * .11) * duck + D * (1 - .32 * env) + vo * .92 + wet * .05; M_ = np.tanh(M_ * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
