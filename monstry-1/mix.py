"""Звук «Тот, кто за небом»: голос + свои эффекты, без музыки. python mix.py ВЫХОД.wav (синтез из voin-1 и соседних)"""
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
def braam(f=43, d=2.6): t = T(d); x = sum(np.tanh(2.2 * np.sin(2 * np.pi * f * k * t + .4 * np.sin(2 * np.pi * 5 * t))) / k for k in (1, 1.5, 2, 3)); return nrm(lp(x, 900 ) * np.minimum(1, t / .06) * np.exp(-t * 1.1) + .3 * lp(ns(d), 300) * np.exp(-t * 1.6))
def siren(d): t = T(d); return nrm(np.sin(2 * np.pi * np.cumsum(420 + 190 * np.sin(2 * np.pi * .26 * t - 1.5)) / SR) + .4 * np.sin(4 * np.pi * np.cumsum(420 + 190 * np.sin(2 * np.pi * .26 * t - 1.5)) / SR))
def whisp(d): t = T(d); return nrm(bp(ns(d), 1800, 6000) * (.5 + .5 * np.sin(2 * np.pi * (3 + 2 * np.sin(t)) * t)) ** 3)
for i, t in enumerate(TL['ticks']): add(tick(), t, .30, .15 * (-1) ** i); add(metal(.12, 700, 40), t, .10, .15 * (-1) ** i)
for n, m, f in (('spinH', 'revH', 39), ('spinP', 'revP', 49)): bed(drone, A(n), B(m), .16, .1, .2, f=f); b = A(m, .40); add(metal(.9, 420, 6), A(n, 1.5), .4); add(braam(39 if m == 'revH' else 55, 2.2), b, .95 if m == 'revH' else .55); add(boom(1.8, 150, 28), b, .9); [add(crack(3, .3, 1500), b + .03 + i * .07, .2) for i in range(4)]; add(siren(1.6), A(n), .035)
q = A('cardH'); bed(drone, q, B('cardH'), .15, .3, .2, f=37); bed(whisp, q, B('cardH'), .05, .6, .4); add(braam(37, 2.4), w('v03', 4) - .05, .55); add(sting(1.8, (208, 220, 294)), w('v03', 5), .24); [add(heart(), q + .3 + i * .8, .45) for i in range(6)]; add(bloop(900, .06), w('v03', 4), .2); add(bloop(900, .06), w('v03', 5), .2)
q = A('cardP'); [add(boom(.5, 130, 50), w('v06', i), .45) for i in range(3)]; add(bloop(700, .07), q + .4, .18); add(tone(1318, .6, 6), w('v06', 2) + .1, .14)
q = A('tresk'); bed(crickets, q, w('v07', 2), .07, .2, .05); bed(wind, q, B('niz'), .10, .5, .2); c0 = w('v07', 2); add(crack(18, 1.3, 260), c0, 1.0); add(boom(2.6, 120, 22), c0, 1.15); add(braam(37, 3.0), c0 + .1, .85); add(glass(1.6), c0 + .05, .35); bed(rumble, c0, B('tresk'), .28, .1, .3); [add(crack(6, .4, 500), c0 + .7 + i * .35, .35, r.uniform(-.4, .4)) for i in range(4)]; bed(siren, c0 + .8, A('verh'), .035, .6, .3)
q = A('niz'); bed(drone, q, B('niz'), .16, .2, .1, f=35); bed(whisp, q, B('niz'), .08, .4, .1); [add(heart(), q + i * .55, .6) for i in range(5)]
q = A('verh'); add(heart(), q + .1, .6); z = w('v09', 1); add(whoosh(.5, 150, 2600, False), z - .1, .7); add(braam(41, 3.2), z + .30, 1.05); add(boom(2.0, 110, 24), z + .30, 1.); add(sting(2.2, (220, 233, 311, 330)), z + .32, .34); bed(rumble, z + .3, B('verh'), .24, .2, .1); bed(drone, z + .3, B('ruka'), .16, .3, .2, f=33); [add(squelch(.3), z + .6 + i * .5, .16, r.uniform(-.3, .3)) for i in range(4)]
q = A('ruka'); add(boom(1.6, 100, 24), VO1 := V['v10'], .9); add(sting(1.6, (208, 220, 294)), VO1, .28); bed(rumble, q, B('ruka'), .28, .2, .05); add(sweep(900, 90, 3.6, 1) * np.linspace(.2, 1, int(3.6 * SR)), q + .4, .10); [add(creak(.5, 90 + 20 * i), q + .6 + i * .6, .28, r.uniform(-.4, .4)) for i in range(6)]; [add(heart(), q + .1 + i * .34, .55) for i in range(12)]
q = A('dver'); add(knock(.5), q + .06, .4); add(creak(.9, 210), q + .52, .62); add(tone(110, 1.2, 2), q + .6, .12); [add(squeal(), q + 1.15 + i * .24, .10) for i in range(2)]; bed(fan_ := (lambda d: nrm(np.sin(2 * np.pi * 100 * T(d)) + .4 * np.sin(2 * np.pi * 200 * T(d)))), q + .5, B('dver'), .02, .2, .2)
q = A('protiv'); add(braam(35, 2.2), q, .9); add(roar(1.9), q + .1, .55); bed(wind, q, B('protiv'), .16, .1, .1); bed(rumble, q, B('protiv'), .30, .1, .1); add(squelch(.22), q + .95, .3); add(bloop(300, .1), q + 1.1, .22)
q = A('tiho'); add(boom(.9, 120, 40), q, .5); bed(drone, q, w('n2', 2), .14, .1, .05, f=45); z = w('n2', 2); add(boom(1.8, 140, 26), z, 1.1); add(braam(55, 1.6), z, .7); add(sweep(120, 1600, .9, 1) * np.linspace(0, 1, int(.9 * SR)) ** 2, A('udar') - .85, .30)
h = A('udar'); add(whoosh(.55, 200, 6000, False), h + .05, .9); H0 = h + .62; add(punch(.6), H0, 1.0); b = h + .96; add(boom(3.0, 200, 20), b, 1.4); add(punch(.45), b, 1.2); add(braam(33, 2.8), b, 1.0); add(crack(26, 1.6, 300), b, 1.0); add(glass(2.2), b + .05, .75, .2); bed(rumble, b, b + 2.0, .40, .02, 1.6); add(whoosh(1.6, 5200, 160, True), b + .1, .7); [add(thud(), b + .5 + r.uniform(0, 1.2), .3 * r.uniform(.5, 1), r.uniform(-.5, .5)) for _ in range(9)]
q = A('zvezdy'); bed(crickets, q - .3, TL['dur'], .07, .6, .4); [add(tone(f, 1.6, 2.2, (1, .2)), q + .1 + i * .22, .07, (-1) ** i * .3) for i, f in enumerate((784, 988, 1175, 1568))]; z = V['n3']; add(squelch(.22), z - .1, .22, .3); [add(squeal(), z + 1.0 + i * .36, .12, .3 + i * .08) for i in range(5)]
e = A('end'); add(braam(49, 2.0), e, .5); add(boom(1.2, 130, 34), e, .7); add(bloop(620, .12), w('v12', 3), .3)
vo = np.zeros(N)
for v_ in TL['vo']:
    x, sr = sf.read(f"vo/{v_['id']}.wav"); x = nrm(hp(resample_poly(x, SR // sr, 1), 65)); g = 1.
    e_ = np.sqrt((x[np.abs(x) > .05] ** 2).mean()); x = np.tanh(x * (.30 * g / e_)); i = int(v_['a'] * SR); vo[i:i + len(x)] += x[:N - i]
ir = ns(.8) * ex(.8, 6.5); ir = bp(ir, 300, 4200); ir /= np.sqrt((ir ** 2).sum()); wet = fftconvolve(vo, ir)[:N]; env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); env = np.clip(env / .10, 0, 1); duck = 1 - .55 * env
fxr = np.stack([fftconvolve(X[0], ir)[:N], fftconvolve(X[1], np.roll(ir, 331))[:N]]); M_ = (X * .56 + fxr * .11) * duck + D * (1 - .32 * env) + vo * .92 + wet * .05; M_ = np.tanh(M_ * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
