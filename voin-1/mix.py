"""Звук «Рулетка воинов»: голос + свои эффекты. python mix.py ВЫХОД.wav (синтез из ohota-1, ohota-2, kosmar-2, million-1)"""
import os; _d = os.path.dirname(os.path.abspath(__file__)); __file__ = os.path.join(_d, '..', 'million-1', 'mix.py'); _m = open(__file__).read(); exec(_m[:_m.index('# та же формула угла')])
def pluck(f, d=1.6, k=.996):   # струна домбры
    n = int(SR / f); b = r.uniform(-1, 1, n); b = np.convolve(b, np.ones(5) / 5, 'same'); o = np.zeros(int(d * SR))
    for i in range(len(o)): o[i] = b[i % n]; b[i % n] = k * .5 * (b[i % n] + b[(i + 1) % n])
    return nrm(bp(o, 90, 5000) + .3 * wood(600)[:1].sum())
D3, G3, A3, C4, D4 = (pluck(f) for f in (147, 196, 220, 262, 294))
def strum(t, notes, g=.3, up=False): [add(x, t + i * .018 * (1 if not up else -1), g, -.2 + .1 * i) for i, x in enumerate(notes)]
def neigh(d=1.1): t = T(d); f = 900 - 420 * t / d + 130 * np.sin(2 * np.pi * 11 * t) * np.exp(-t * .6); s = np.sin(2 * np.pi * np.cumsum(f) / SR) + .6 * np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)); return nrm(bp(s, 600, 3400) * np.minimum(1, t / .04) * np.minimum(1, (d - t) / .3) * (.7 + .3 * np.sin(2 * np.pi * 11 * t)) + .15 * bp(ns(d), 1500, 5000) * ex(d, 3))
def screech(d=.9): t = T(d); f = 2900 - 900 * (t / d) ** .7 + 80 * np.sin(2 * np.pi * 38 * t); return nrm((np.sin(2 * np.pi * np.cumsum(f) / SR) + .4 * np.sin(4 * np.pi * np.cumsum(f) / SR) + .25 * bp(ns(d), 2200, 6000)) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .25))
def roar(d=1.7): t = T(d); f = 78 + 34 * np.sin(np.pi * t / d); x = np.tanh(3 * np.sin(2 * np.pi * np.cumsum(f * (1 + .08 * np.sin(2 * np.pi * 31 * t))) / SR)) * (1 + .7 * np.sin(2 * np.pi * 24 * t)); return nrm((bp(x, 90, 900) + .8 * bp(ns(d), 250, 1500) * (1 + .6 * np.sin(2 * np.pi * 24 * t))) * np.minimum(1, t / .12) * np.minimum(1, (d - t) / .5))
def hoof(k=1.): return nrm(lp(ns(.13), 500 * k) * ex(.13, 40) + .6 * sweep(150, 70, .13, 30) * ex(.13, 26) + .25 * bp(ns(.13), 900, 2600) * ex(.13, 60))
def gallop(a, b, g=.4, p=.40):
    t = a
    while t < b: [add(hoof(r.uniform(.85, 1.15)), t + q, g * m, r.uniform(-.2, .2)) for q, m in ((0, 1), (.10, .7), (.19, .85)) if t + q < b]; t += p
def drum(f=90): return nrm(sweep(f * 1.7, f, .5, 20) * ex(.5, 7) + .25 * bp(ns(.5), 300, 1200) * ex(.5, 40))
def squelch(d=.6): t = T(d); return nrm(lp(ns(d), 700) * (.5 + .5 * np.sin(2 * np.pi * (9 + 6 * t) * t)) * np.sin(np.pi * t / d) ** .5 + .5 * sum(np.sin(2 * np.pi * np.cumsum(q * (1 - .4 * t / d)) / SR) * np.exp(-((t - o) / .05) ** 2) for q, o in zip(r.uniform(140, 330, 6), r.uniform(.05, d - .1, 6))))
def swirl(d, f0=2.3): t = T(d); return nrm(bp(ns(d), 400, 2600) * np.clip(np.sin(2 * np.pi * f0 * t), 0, 1) ** 2)
def sand(d): t = T(d); return nrm(hp(ns(d), 2600) * np.sin(np.pi * t / d) ** .7 * (.7 + .3 * np.interp(t, np.linspace(0, d, int(d * 20) + 2), r.random(int(d * 20) + 2))))
def pad(fs, d): t = T(d); return nrm(sum(np.sin(2 * np.pi * f * t + i) + .4 * np.sin(2 * np.pi * f * 1.004 * t) for i, f in enumerate(fs)) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** .8)
SPIN = dict(sp1=w('v04', 5), sp2=w('v05', 3), sp3=w('v06', 5), sp4=w('v07', 3))
def clicksof(n):
    a, b = A(n), SPIN[n]; TT = b - a - .03; v = min(6, 13 / TT); p = None; k = 0
    for i in range(int(TT * 1000)):
        x = int(np.floor(100.5 - v * TT * (1 - i / 1000 / TT) ** 2.2))
        if p is not None and x != p: add(tick(), a + i / 1000, .38, .12 * (-1) ** k); k += 1
        p = x
# степь ночью
e0 = A('sp1'); bed(wind, 0, e0, .13, .6, .3); bed(crickets, 0, e0, .045, .6, .3); bed(drone, 0, e0, .09, 1., .3, f=41)
for i in range(5): add(rustle(.22), .15 + i * .46, .16, -.1)
q = w('v01', 7) - .12; add(ding() if 'ding' in globals() else tone(1319, .9, 4), q, .22, .2); add(metal(1.6, 2600, 3), q, .20, .2); add(pad((294, 440, 587), 2.6), q, .10); q = w('v01', 10) - .1; add(boom(1.6, 70, 28), q, .5)
for q in (w('v02', 3), w('v02', 3) + .5): add(metal(1.4, 1900, 4), q, .16)
q = w('v02', 9) - .05; add(boom(1.8, 90, 28), q, .8); add(sting(1.4, (220, 233, 311)), q, .20); add(growl(1.4, 44), q + .15, .35); q = w('v03', 1) - .05; add(metal(1.8, 1300, 2.6), q, .40); add(swap(), q, .26); add(boom(1.2, 120, 36), q, .7); add(whoosh(.8, 200, 2600), w('v03', 3) - .35, .45)
for i in range(9): add(tick(), w('v03', 3) - .05 + i * .09, .30)
# рулетка
for n in SPIN:
    clicksof(n); b = SPIN[n]; z = b + .42; add(whoosh(min(.9, b - A(n)), 200, 2400, False), A(n), .26); bed(drone, A(n), B(n), .11, .1, .1, f=55 if n in ('sp1', 'sp2') else 43); add(tone(784 if n in ('sp1', 'sp2') else 392, .8, 4), b, .24); add(crack(6, .4, 1700), b + .05, .25); add(glass(), z, .5, .1); add(boom(1.7, 160, 34), z, .95); add(whoosh(.35), z - .34, .4)
z = SPIN['sp1'] + .42; strum(z + .05, (D3, A3, D4), .34); strum(z + .30, (D3, A3, D4), .26, True); strum(z + .45, (G3, C4, D4), .32); add(metal(.9, 2300, 6), z + .1, .28); add(screech(.9), SPIN['sp2'] + .50, .34, .1); [add(whoosh(.22, 200, 900), SPIN['sp2'] + .5 + i * .24, .22) for i in range(3)]; z = SPIN['sp3'] + .42; add(drum(70), z + .05, .8); add(drum(70), z + .35, .6); add(metal(1.1, 900, 4), z + .1, .34); add(roar(1.3), SPIN['sp4'] + .45, .55)
v = A('vs'); add(whoosh(.4), v, .5); add(boom(1.6, 150, 32), v + .2, .9); q = w('v08', 2); add(boom(1.5, 90, 28), q, .75)
for x in np.arange(q + .2, B('vs'), .46): add(heart(), x, .42)
# бой ночью
a0 = A('vs'); bed(wind, a0, A('dawn', .4), .12, .4, .6); bed(drone, a0, A('trap'), .13, .4, .4, f=39)
b = A('bear'); [add(boom(.5, 80, 34), b + .12 + i * .45, .55, .3) for i in range(3)]; add(roar(1.8), b + .55, .75, .2); q = w('v09', 3); add(neigh(1.2), q - .02, .45, -.2); add(hoof(), q + .2, .3); add(hoof(), q + .5, .3); q = w('v09', 8) + .05; add(whoosh(.45, 200, 1600, False), q, .35, -.2); add(thud(), q + .50, 1., -.1); add(metal(.5, 1500, 9), q + .52, .28, -.1)
q = w('v10', 1) - .15; add(metal(.8, 1200, 5), q, .30); add(whoosh(.5, 200, 1200), q, .35)
for x in np.arange(A('axe', .3), w('v10', 5) - .4, .5): add(heart(), x, .45)
h = w('v10', 5) + .05; add(screech(.7), h - .62, .55, -.2); add(whoosh(.55, 300, 4000), h - .52, .7); add(metal(1.1, 1700, 5), h, .55); add(boom(1.4, 170, 38), h, .95); [add(whoosh(.2, 250, 900), h + .15 + i * .16, .26, .2) for i in range(4)]; add(growl(.9, 62), h + .15, .3)
j = w('v11', 1); add(whoosh(.5, 250, 1500), j - .05, .4); add(thud(), j + .66, .6); add(neigh(.7), j + .72, .22); g0 = w('v11', 5) - .1; q = w('v11', 7) - .05; gallop(g0, q, .55); add(whoosh(1.0, 200, 1800), g0, .3); add(boom(1., 80, 32), q, .45); [add(heart(), q + .15 + i * .44, .42) for i in range(2)]
q = w('v12', 3) - .10; gallop(A('trap'), q, .5); strum(w('v12', 1), (D3, A3, D4), .34); strum(w('v12', 1) + .26, (D3, A3, D4), .24, True); strum(w('v12', 1) + .40, (G3, C4, D4), .32); add(rustle(.4), q - .05, .35)
for i in range(6): add(drum(84 if i % 3 else 66), q + .05 + i * .24, .34 if i % 3 else .5)
[strum(q + .05 + i * .48, (D3, A3, D4) if i % 2 == 0 else (G3, C4, D4), .24) for i in range(3)]; add(tone(98, .8, 4), q + 1.05, .3)
n = w('v13', 8) - .06; gallop(A('salt'), n, .42, .38); [add(boom(.4, 90, 40), A('salt', .2 + i * .42), .28, -.3) for i in range(int((n - A('salt')) / .42))]; add(crack(12, .6, 500), n, .8); add(boom(1.4, 120, 32), n, .85); add(squelch(.7), n + .08, .60); add(squelch(.6), n + .45, .45, -.2); add(roar(.9), n + .1, .34, -.3); add(tone(1046, .9, 5), w('v13', 6), .13)
l = w('v14', 0); bed(lambda d: swirl(d, 2.3), A('lasso'), l + .30, .35, .05, .05); add(whoosh(.35, 500, 4000), l + .28, .6); add(rope(.25), l + .60, .3); p = w('v14', 2) + .10; add(metal(.6, 1500, 8), p, .4); add(whoosh(.6, 300, 3000), p, .55); [add(whoosh(.16, 400, 1500), p + .12 + i * .14, .3, .3 - i * .15) for i in range(4)]; add(growl(.8, 58), p + .1, .3)
d0 = A('dawn'); add(pad((294, 370, 440, 587), 3.4), d0, .20); bed(birds, d0 + .3, B('hand'), .06, .6, .4); bed(wind, d0, B('hand'), .06, .6, .4); s = w('v15', 2) - .05; add(sand(1.8), s, .42); add(lp(roar(1.2), 500) * np.linspace(1, 0, int(1.2 * SR)), s, .25); q = w('v15', 4) + .35; add(boom(1.2, 70, 28), q, .45); add(step(.7), q, .4, .3); add(step(.7), q + .4, .45, .2)
q = w('v16', 2); add(rustle(.35), q - .05, .30); add(metal(.4, 1400, 10), q, .14); m = w('v16', 6); add(boom(2.2, 100, 26), m, 1.); add(metal(2.0, 700, 2.4), m, .30); strum(m + .06, (D3, A3, D4), .42); strum(m + .5, (D3, G3, C4), .30); add(pad((147, 220, 233), 1.6), m, .14)
e = A('end'); bed(drone, e, B('end'), .12, .3, .3, f=49); add(boom(.8, 130, 46), w('v17', 0), .5); add(tone(784, .6, 6), w('v17', 0), .2); add(boom(.8, 110, 42), w('v17', 4), .5); add(tone(523, .6, 6), w('v17', 4), .2); q = w('v17', 9); add(bloop(420, .12), q, .3); [add(wood(1500), q + .5 + i * .4, .14) for i in range(4)]; strum(B('end') - .85, (D3, A3, D4), .26)
vo = np.zeros(N)
for v_ in TL['vo']: x, sr = sf.read(f"vo/{v_['id']}.wav"); x = nrm(hp(resample_poly(x, SR // sr, 1), 65)); e_ = np.sqrt((x[np.abs(x) > .05] ** 2).mean()); x = np.tanh(x * (.30 / e_)); i = int(v_['a'] * SR); vo[i:i + len(x)] += x[:N - i]
ir = ns(.9) * ex(.9, 6.0); ir = bp(ir, 300, 4200); ir /= np.sqrt((ir ** 2).sum()); wet = fftconvolve(vo, ir)[:N]; env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); env = np.clip(env / .10, 0, 1); duck = 1 - .55 * env
fxr = np.stack([fftconvolve(X[0], ir)[:N], fftconvolve(X[1], np.roll(ir, 331))[:N]]); M_ = (X * .56 + fxr * .12) * duck + D * (1 - .32 * env) + vo * .92 + wet * .05; M_ = np.tanh(M_ * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
