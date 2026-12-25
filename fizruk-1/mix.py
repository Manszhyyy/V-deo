"""Звук «Тайсон против физрука»: голос + свои эффекты, без музыки. python mix.py ВЫХОД.wav (синтез из voin-1 и соседних)"""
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
# рулетки
for i, t in enumerate(TL['ticks']): add(tick(), t, .34, .15 * (-1) ** i)
for n, m, f in (('spinH', 'revH', 43), ('spinP', 'revP', 55)): add(whoosh(1.2, 200, 2500, False), A(n), .30); bed(drone, A(n), B(m), .12, .1, .2, f=f); add(crack(6, .4, 1700), A(m, .04), .25); b = A(m, .42); add(whoosh(.35), b - .34, .4); add(boom(1.9, 165, 32), b, 1.); add(glass(1.4), b, .55, .1)
b = A('revH', .42); [add(punch(1 + .1 * (i % 2)), b + .16 + i * .15, .42, (-1) ** i * .3) for i in range(7)]; add(crowd(1.4), b, .16); b = A('revP', .42); add(whis(.65), b + .22, .30)
bed(drone, A('cardH'), B('cardH'), .11, .2, .3, f=41); add(whoosh(.35), A('cardH'), .3); q = w('v03', 2); add(whoosh(.2, 400, 3000), q - .18, .5); add(punch(.8), q, .95); add(boom(1.3, 130, 34), q, .7); add(metal(.6, 1500, 6), w('v03', 3), .22)
add(whoosh(.35), A('cardP'), .3); [add(bloop(420 + 60 * i, .1), A('cardP', .5 + i * .22), .10) for i in range(4)]; add(sting(.9, (233, 247)), w('v06', 4), .20); [add(heart(), w('v06', 4) + i * .45, .35) for i in range(4)]
v = A('vs'); add(whoosh(.35), v, .5); add(boom(1.7, 160, 34), v + .2, 1.); add(metal(1.3, 1500, 3.6), v + .22, .32); [add(tick(), v + .4 + i * .055, .18) for i in range(int((B('vs') - v - .5) / .055))]
# комментарий
p = A('phone'); bed(crickets, p, p + 3.9, .05, .3, .2); bed(crowd, p, p + 2.2, .03, .2, .3); [add(tick(), p + .3 + i * .064 + r.uniform(0, .02), .26, r.uniform(-.2, .2)) for i in range(30)]; q = p + 2.35; add(whoosh(.25, 700, 4200), q - .05, .32); add(bloop(780, .14), q + .08, .34); [add(bloop(300 + 40 * (i % 3), .05), q + .75 + i * .17, .12) for i in range(5)]; q = p + 3.95; add(boom(1.8, 110, 28), q, 1.); add(sting(1.3, (220, 233, 311)), q, .36); add(tone(1318, .5, 6), q, .2); [add(heart(), q + .35 + i * .4, .5) for i in range(3)]
s0 = A('school'); bed(wind, s0, B('school'), .06, .2, .2); bed(drone, s0, B('school'), .10, .4, .1, f=38); [add(boom(.9, 105, 30), s0 + (i + .02) / 2.2, .62 + .05 * i, (-1) ** i * .15) for i in range(int((B('school') - s0) * 2.2))]; [add(rustle(.2), s0 + (i + .1) / 2.2, .2) for i in range(7)]
d0 = A('door'); add(thud(), d0 + .20, .8); add(knock(.7), d0 + .20, .5); b = d0 + .42; add(boom(.8, 170, 40), b, 1.1); add(crack(8, .38, 500), b, .8); add(whoosh(.4, 200, 2400, False), b, .45, -.4); add(thud(), b + .26, .5, -.6); bed(drone, end('x1'), A('stop'), .12, .3, .05, f=43)
for x in np.arange(A('me', .1), B('swing') - .3, .42): add(heart(), x, .42)
add(squeak(.25), w('b1', 3) - .1, .15, .3); s0 = A('swing'); add(whoosh(1.7, 120, 900), s0 + .1, .55, -.2); add(rope(.4), s0 + .5, .22); add(rope(.4), s0 + 1.0, .24)
q = A('stop'); add(whis(.72), q + .02, .62); add(squeal(), q + .05, .3, -.3); add(boom(.8, 150, 50), q, .5); add(boom(.8, 140, 48), w('f1', 1), .4); q = A('smen'); [add(bloop(900 - 80 * i, .07), q + .1 + i * .13, .22, r.uniform(-.3, .3)) for i in range(6)]; add(boing(.5), q + .12, .25); add(boing(.6), q + .87, .30)
# удар в мяч и отскок
h = A('punch', .15 + .55); add(whoosh(.5, 200, 3500), h - .5, .7, -.3); add(punch(.7), h, 1.1); add(boom(1.6, 170, 30), h, 1.05); add(rope(.2), h + .05, .3); k_ = h + .46; add(boing(.35), h + .22, .40); add(punch(1.2), k_, 1.); add(boom(1.2, 190, 40), k_, .7); add(sweep(900, 160, .8, 2) * np.sin(np.pi * T(.8) / .8), k_ + .05, .22, -.5); add(crack(8, .5, 600), k_ + .75, .5, -.8); add(thud(), k_ + .75, .8, -.8); [add(bounce(1 + .08 * i), k_ + .72 + x, .5 * .7 ** i, .1) for i, x in enumerate((0, .34, .58, .74))]
add(tone(1318, .4, 8), A('ten', .1), .1); q = w('f2', 1); add(boom(.7, 150, 50), q, .4); add(whis(.4), end('f2') - .02, .40)
# круги
g0 = A('run'); w5, w9 = w('v11', 2), w('v11', 3)
for i, x in enumerate(np.arange(g0, w5 - .05, .147)): add(thud(), x, .34, (-1) ** i * .2); (i % 3 == 0) and add(squeal(), x + .03, .14, r.uniform(-.3, .3))
add(whis(.3), w5 - .08, .3); [add(rope(.22), w5 + i * .2, .26, .1) for i in range(3)]; add(whis(.3), w9 - .08, .3); add(whoosh(.7, 200, 2000), w9 + .02, .45); add(crack(9, .5, 520), w9 + .75, .85); add(boom(1., 130, 40), w9 + .75, .7); add(boing(.7), w9 + .8, .35); [add(tss(.35), w9 + 1.15 + i * .42, .14) for i in range(2)]
z = A('tired'); [add(tss(.4), z + .1 + i * .62, .12, (-1) ** i * .1) for i in range(6)]; [add(heart(), x, .3) for x in np.arange(z, end('x3'), .38)]; q = end('x3') + .32; add(sweep(500, 90, .35, 3), q - .33, .25); add(boom(1.6, 140, 28), q, 1.1); add(thud(), q, .8); add(rumble(.8), q, .3)
q = A('ko', .15); add(metal(1.6, 1250, 3), q + .1, .34); add(metal(1.6, 1250, 3), q + .42, .30); add(boom(.8, 160, 50), q + .1, .5); [add(tone(1500 + 160 * (i % 4), .25, 10), q + .5 + i * .2, .06, .4) for i in range(9)]
q = A('win'); [add(tone(f, .6, 5, (1, .3, .1)), q + .05 + i * .09, .16) for i, f in enumerate((523, 659, 784, 1046))]; add(crowd(1.5), q, .10); add(glass(.5), q + .1, .06)
q = A('evil'); add(sweep(700, 60, .7, 2), q + .1, .32); bed(drone, q + .4, B('evil'), .22, .3, .1, f=37); add(creak(.4, 190), q + .35, .3); [add(heart(), x, .55) for x in np.arange(q + .5, B('evil') - .2, .46)]; add(sting(1.5, (233, 247, 330)), q + .9, .34); add(boom(1.4, 90, 28), w('f3', 4), .7)
q = w('v13', 2); bed(drone, A('swap'), B('swap'), .12, .1, .2, f=43); [add(tick(), A('swap', .1 + i * .11), .25) for i in range(8)]; [add(tick(), q + i * .05, .3) for i in range(9)]; add(boom(1.6, 120, 30), q + .43, .9); [add(tone(740 if i % 2 else 587, .3, 5, (1, .4)), q + .5 + i * .33, .16) for i in range(4)]
q = end('x4') - .05; [add(tss(.4), A('run2', .1 + i * .7), .10) for i in range(4)]; add(whis(.9), q + .1, .55); add(whis(.35), q + 1.05, .4); [add(thud(), q + i * .139, .4, (-1) ** i * .25) for i in range(int((B('run2') - q) / .139))]; [add(squeal(), q + .1 + i * .4, .15, r.uniform(-.4, .4)) for i in range(4)]; add(boom(1., 140, 40), q, .6)
e = A('end'); add(whoosh(.4), e, .35); add(boom(1., 140, 44), e + .15, .6); add(boom(1., 120, 40), e + .28, .5); add(punch(), e + 1.2, .35, -.4); add(whis(.35), e + 1.75, .28, .4); add(bloop(420, .12), w('v14', 2), .3)
vo = np.zeros(N)
for v_ in TL['vo']:
    x, sr = sf.read(f"vo/{v_['id']}.wav"); x = nrm(hp(resample_poly(x, SR // sr, 1), 65)); g = 1.
    e_ = np.sqrt((x[np.abs(x) > .05] ** 2).mean()); x = np.tanh(x * (.30 * g / e_)); i = int(v_['a'] * SR); vo[i:i + len(x)] += x[:N - i]
ir = ns(.8) * ex(.8, 6.5); ir = bp(ir, 300, 4200); ir /= np.sqrt((ir ** 2).sum()); wet = fftconvolve(vo, ir)[:N]; env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); env = np.clip(env / .10, 0, 1); duck = 1 - .55 * env
fxr = np.stack([fftconvolve(X[0], ir)[:N], fftconvolve(X[1], np.roll(ir, 331))[:N]]); M_ = (X * .56 + fxr * .11) * duck + D * (1 - .32 * env) + vo * .92 + wet * .05; M_ = np.tanh(M_ * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
