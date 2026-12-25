"""Звук «Рулетка бойцов»: голос + свои эффекты, без музыки. python mix.py ВЫХОД.wav (синтез из ohota-1, ohota-2, kosmar-2, million-1)"""
import os; _d = os.path.dirname(os.path.abspath(__file__)); __file__ = os.path.join(_d, '..', 'million-1', 'mix.py'); _m = open(__file__).read(); exec(_m[:_m.index('# та же формула угла')])
IDX = dict(s1=0, s2=0, s3=0, s4=0, e1=1, e2=1, e3=1, e4=1); SPIN = dict(s1=(A('s1'), w('v02', 1)), s2=(A('s2'), w('v03', 1)), s3=(A('s3'), w('v04', 1)), s4=(A('s4'), w('v05', 1)), e1=(w('v06', 3) - .12, w('v06', 4)), e2=(w('v06', 5) - .10, w('v06', 6)), e3=(w('v06', 7) - .10, w('v06', 9)), e4=(w('v06', 10) - .10, w('v06', 12)))
def crowd(d, k=1.): e = np.interp(T(d), np.linspace(0, d, int(d * 3) + 2), r.uniform(.6, 1, int(d * 3) + 2)); return nrm((bp(ns(d), 350, 900) + .7 * bp(ns(d), 900, 2300) * k) * e)
def cheer(d=1.6): t = T(d); return nrm((bp(ns(d), 500, 1300) + .8 * bp(ns(d), 1300, 3200)) * np.minimum(1, t / .15) * ex(d, 1.2) + .25 * sum(np.sin(2 * np.pi * np.cumsum(f * (1 + .25 * np.sin(np.pi * np.clip(t / .7 - o, 0, 1)))) / SR) * np.exp(-((t - .4 - o * .5) / .25) ** 2) for f, o in zip(r.uniform(900, 1700, 6), r.uniform(0, 1, 6))))
def clap(d): c_ = (r.random(int(d * SR)) < 60 / SR) * r.uniform(.3, 1, int(d * SR)); return nrm(bp(fftconvolve(c_, ex(.02, 260) * r.standard_normal(int(.02 * SR)))[:int(d * SR)], 700, 5000))
def cluck(n=3):   # «ко-ко-ко-КО»
    o = []
    for i in range(n + 1): d = .07 if i < n else .20; t = T(d); f = (470 + 25 * i) * (1 + (.12 if i < n else .55) * np.sin(np.pi * t / d)); s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .5 + np.sin(4 * np.pi * np.cumsum(f) / SR); o += [bp(s, 700, 2600) * np.sin(np.pi * t / d) ** .5 * (.7 if i < n else 1), np.zeros(int(.05 * SR))]
    return nrm(np.concatenate(o))
def flame(d): e = np.interp(T(d), np.linspace(0, d, int(d * 22) + 2), r.uniform(.55, 1, int(d * 22) + 2)); return nrm((lp(ns(d), 700) + .5 * bp(ns(d), 900, 3800)) * e)
def slap(): return nrm(hp(ns(.35), 900) * ex(.35, 34) + 1.2 * bp(ns(.35), 300, 1600) * ex(.35, 22) + .9 * np.concatenate([sweep(210, 60, .3, 16) * ex(.3, 12), np.zeros(int(.05 * SR))]))
def sniff(): t = T(.22); return nrm(bp(ns(.22), 1100, 4200) * np.sin(np.pi * t / .22) ** 2 * (t / .22))
def ding(k=1.): return nrm(tone(1319 * k, .9, 4) + .7 * tone(1976 * k, .9, 5))
def fan(): return nrm(np.concatenate([sum(tone(f, .13, 6, (1, .7, .5, .3)) for f in c_) for c_ in ((392, 494), (392, 494), (392, 494))] + [sum(tone(f, 1.1, 2, (1, .7, .5, .3)) for f in (523, 659, 784))]))
def ticksof(n):
    a, b = SPIN[n]; TT = b - a - .03; p = None; k = 0
    for i in range(int(TT * 1000)):
        u = i / 1000 / TT; x = int(np.floor(50.5 - 6 * TT * (1 - u) ** 2.2))
        if p is not None and x != p: add(tick(), a + i / 1000, .40, .12 * (-1) ** k); k += 1
        p = x
# вступление
for i in range(26): add(tick(), .02 + i * .064, .30, .15 * (-1) ** i)
add(whoosh(.6, 200, 2600), 0, .4); bed(drone, 0, w('v01', 4), .10, .05, .1, f=55); q = w('v01', 4) - .05; add(boom(1.2, 120, 36), q, .8); add(sting(.9, (233, 247, 330)), q, .20); q = w('v01', 7) - .05
for i in range(2): add(metal(.4, 2400, 9), q + i * .12, .28, (-1) ** i * .2)
add(whoosh(.25, 900, 5000), q - .06, .35)
for i in range(3): add(bloop(320 + 80 * i, .1), q + .1 + i * .12, .24)
# части бойца
for n in SPIN: ticksof(n); a, b = SPIN[n]; add(whoosh(min(.8, b - a), 250, 2400, False), a, .24)
H = {n: SPIN[n][1] for n in SPIN}
for n, k in zip(('s1', 's2', 's3', 's4'), (1, 1.06, 1.12, 1.19)): add(ding(k), H[n], .34); add(boom(.8, 130, 48), H[n], .55)
add(meow(.5), H['s1'] + .28, .22); add(thud(), H['s2'] + .10, .6); add(nrm(lp(np.sign(np.sin(2 * np.pi * 50 * T(1.))), 260) * np.minimum(1, (1. - T(1.)) / .2)), H['s2'] + .3, .20); add(cluck(3), H['s3'] + .52, .30); add(slap(), H['s4'] + .62, .34)
z = w('v05', 3) - .06; add(boom(1.2, 100, 36), z, .6); [add(tone(f, .5, 5, (1, .6, .4)), z + .12 + i * .26, .16) for i, f in enumerate((311, 294, 277, 262))]; add(cluck(1), z + 1.15, .20)
bed(drone, A('enemy'), B('enemy'), .14, .1, .1, f=43)
for n in ('e1', 'e2', 'e3', 'e4'): add(boom(1.0, 150, 38), H[n], .85); add(metal(.5, 900, 8), H[n], .22)
add(growl(.6, 60), H['e1'] + .06, .4); add(rope(.3), H['e2'] + .05, .20); bed(engine, H['e3'], H['e3'] + .5, .22, .03, .1); add(flame(.5) * np.minimum(1, (.5 - T(.5)) / .2), H['e4'] + .02, .4)
z = H['e4'] + .42; add(boom(1.8, 170, 30), z, 1.); add(growl(1., 46), z, .45); add(flame(.6) * np.minimum(1, (.6 - T(.6)) / .2), z + .2, .45)
v = A('vs'); add(whoosh(.35), v, .5); add(boom(1.6, 160, 34), v + .2, 1.); add(metal(1.2, 1500, 4), v + .22, .32); q = w('v07', 2)
for i in range(int((q - v - .4) / .056)): add(tick(), v + .4 + i * .056, .20)
add(boom(1.4, 90, 30), q, .7)
for x in np.arange(q + .15, B('vs'), .455): add(heart(), x, .42)
# бой
bed(crowd, A('f1') - .1, A('f4'), .055, .2, .2); add(bell(.35), A('f1', -.02), .16)
o, ic, br = w('v08', 3) - .02, w('v08', 5), w('v08', 7) + .10; bed(flame, A('f1', .05), ic, .40, .05, .05); add(creak(.25, 300), o, .25, -.3); add(nrm(hp(ns(1.), 2500) * np.sin(np.pi * T(1.)) ** 1.5), o + .05, .34, -.2)
for i in range(7): add(tone(1568 + 220 * i, .5, 7), ic + i * .05, .12, -.2 + i * .06)
add(crack(8, .5, 1700), ic, .4); add(glass(1.2), br, .6); add(boom(.8, 160, 50), br, .5); add(cheer(1.2), br + .1, .16)
g = w('v09', 1); bed(engine, g - .1, g + 3.2, .30, .15, .03); add(whoosh(1.4, 150, 1800), g + 1.4, .45)
for i in range(16): add(wood(260), g + .1 + 2.9 * (i / 16) ** .8, .22, .4 - i * .05)
j = w('v09', 7) - .30; add(boing(.6), j, .45, -.2); add(cluck(2), j + .16, .34, -.2); add(whoosh(.5, 400, 3000), j, .35); hit = g + 3.2; add(boom(1.6, 150, 34), hit, 1.05); add(metal(.9, 500, 6), hit, .45, -.3); add(crack(8, .4, 700), hit, .45, -.3); add(cheer(1.4), hit + .1, .22); add(thud(), j + 1.05, .5, -.1)
sm, fs, dv, sl = w('v10', 2) - .05, w('v10', 4), w('v10', 5), w('v10', 7) - .02
for i in range(3): add(sniff(), sm + i * .22, .36, .3)
add(sum(tone(f, .7, 5) for f in (784, 988, 1175)), fs, .10); add(whoosh(.55, 300, 3000), dv, .55); add(bloop(260, .3), dv + .42, .35); add(boom(1.4, 170, 40), sl, 1.05); add(thud(), sl, .9); add(metal(.4, 700, 10), sl, .3)
for i in range(4): add(thud(), sl + .28 + i * .16, .30 * (1 - i * .2), r.uniform(-.2, .2))
add(cheer(1.4), sl + .15, .2); h = w('v11', 2) + .06; add(sweep(200, 900, .5, 3) * T(.5) * 2, h - .62, .14); add(whoosh(.35, 500, 5000), h - .30, .7); add(slap(), h, 1.1); add(boom(1.8, 190, 34), h, 1.05); add(boing(.7), h + .06, .28); [add(tone(2093 + 300 * i, .3, 9), h + .2 + i * .1, .09, (-1) ** i * .3) for i in range(4)]; add(cheer(1.8), h + .15, .34)
q = A('win'); add(fan(), q, .30); bed(clap, q, B('win') + .2, .12, .1, .5); add(cheer(2.2), q + .05, .34); add(cluck(3), w('v12', 4) + .55, .40)
for i in range(12): add(bloop(330 + 34 * i, .09), A('end', .1 + i * .06), .20, (i % 3 - 1) * .3)
add(ding(), VO_end := V['v13'] + 3.7, .22); [add(wood(1500), VO_end + .3 + i * .45, .12) for i in range(5)]
vo = np.zeros(N)
for v_ in TL['vo']: x, sr = sf.read(f"vo/{v_['id']}.wav"); x = nrm(hp(resample_poly(x, SR // sr, 1), 70)); x = np.tanh(1.5 * x) / np.tanh(1.5); e = np.sqrt((x[np.abs(x) > .05] ** 2).mean()); x = x * (.26 / e); i = int(v_['a'] * SR); vo[i:i + len(x)] += x[:N - i]
ir = ns(.5) * ex(.5, 9); ir = bp(ir, 300, 4500); ir /= np.sqrt((ir ** 2).sum()); wet = fftconvolve(vo, ir)[:N]; env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); env = np.clip(env / .10, 0, 1); duck = 1 - .55 * env
fxr = np.stack([fftconvolve(X[0], ir)[:N], fftconvolve(X[1], np.roll(ir, 331))[:N]]); M_ = (X * .56 + fxr * .08) * duck + D * (1 - .32 * env) + vo * .95 + wet * .04; M_ = np.tanh(M_ * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
