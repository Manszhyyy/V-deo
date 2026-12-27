"""Звук «Снеговик против Деда Мороза»: голос + свои эффекты, без музыки. python mix.py ВЫХОД.wav (синтез из voin-1 и соседних)"""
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
def frost(d=1.1): return nrm(sum(np.pad(tone(f, d, 5 + i, (1, .2)), (int(i * .03 * SR), 0))[:int(d * SR)] for i, f in enumerate((1760, 2349, 2793, 3520, 4186))) + .5 * hp(ns(d), 4500) * ex(d, 5))
def fan(d): t = T(d); return nrm(bp(ns(d), 500, 3200) + .5 * np.sin(2 * np.pi * 180 * t) + .3 * np.sin(2 * np.pi * 362 * t))
def blink(t): add(whoosh(.14, 300, 1600), t, .30); add(boom(.5, 120, 45), t + .10, .5)
for i, t in enumerate(TL['ticks']): add(tick(), t, .34, .15 * (-1) ** i)
for n, m, f in (('spinH', 'revH', 43), ('spinP', 'revP', 55)): add(whoosh(1.2, 200, 2500, False), A(n), .30); bed(drone, A(n), B(m), .12, .1, .2, f=f); add(crack(6, .4, 1700), A(m, .04), .25); b = A(m, .42); add(whoosh(.35), b - .34, .4); add(boom(1.9, 165, 32), b, 1.); add(glass(1.4), b, .55, .1)
b = A('revH', .42); add(roar(1.2), b + .1, .34); add(frost(.9), b + .1, .14); b = A('revP', .42); add(frost(1.2), b + .15, .26); add(thud(), b + .4, .8)
bed(wind, A('cardH'), B('cardH'), .08, .2, .3); add(whoosh(.35), A('cardH'), .3); q = w('v03', 4); blink(q - .17); add(boom(1.4, 110, 30), q, .9); add(sting(1.0, (220, 233, 311)), q, .26); [add(heart(), A('cardH', .2 + i * .45), .4) for i in range(5)]
add(whoosh(.35), A('cardP'), .3); q = w('v06', 3); add(whoosh(.25), q - .24, .4); add(frost(1.3), q, .45); add(boom(1.3, 140, 34), q, .9); add(crack(9, .5, 1500), q + .05, .35, .3)
v = A('vs'); add(whoosh(.35), v, .5); add(boom(1.7, 160, 34), v + .2, 1.); add(metal(1.3, 1500, 3.6), v + .22, .32); [add(tick(), v + .4 + i * .055, .18) for i in range(int((B('vs') - v - .5) / .055))]
q = A('den'); bed(birds, q, B('den'), .05, .2, .3); [add(squelch(.16), w('v07', 4) + .1 + i * .22, .16, .2 + i * .1) for i in range(6)]; add(bloop(420, .14), q + .3, .2)
q = A('okno1'); bed(wind, q, A('krik'), .10, .4, .1); bed(drone, q, A('krik'), .11, .5, .1, f=38); [add(tick(), q + .1 + i * .5, .20) for i in range(int((A('okno3') - q) / .5))]; add(sting(1.0, (208, 220)), w('v08', 3), .16)
q = V['v09'] + .05; blink(q); add(sting(1.1, (220, 233, 311)), q + .17, .24); [add(heart(), q + .3 + i * .46, .5) for i in range(4)]
q = V['v10'] + .05; blink(q); add(boom(1.9, 130, 27), q + .17, 1.1); add(sting(1.6, (233, 247, 330)), q + .17, .40); add(thud(), q + .17, .8); [add(squeak(.3), q + .8 + i * .9, .12, .2) for i in range(3)]; [add(heart(), q + .5 + i * .40, .55) for i in range(int((A('krik') - q - .5) / .40))]
q = A('krik'); add(whoosh(.3), q, .35); add(boom(.8, 150, 50), q + .1, .5); q = A('ded'); add(sweep(1200, 200, .45, 1), q, .22); add(boom(1.9, 170, 30), q + .45, 1.1); add(rumble(.7), q + .45, .35); add(squelch(.4), q + .5, .3); add(frost(.8), q + .6, .16); add(boom(.8, 140, 48), w('d1', 2), .5); add(sweep(200, 1400, .7, 1) * np.linspace(0, 1, int(.7 * SR)), w('d1', 2) + .2, .16)
h = A('udar', .38); add(whoosh(.4, 200, 4000), h - .36, .6); add(boom(1.8, 170, 28), h, 1.1); add(frost(1.5), h, .55); add(crack(14, .8, 1600), h + .05, .5, -.3); add(metal(1., 1900, 4), h, .2)
g = w('v12', 0); add(crack(12, .6, 1200), g, .7, -.2); add(glass(.8), g, .35, -.2); bed(rumble, g, g + 1.5, .30, .1, .4); add(sweep(60, 240, 1.3, 1), g, .34); [add(boom(.7, 110 - i * 8, 34), g + .15 + i * .3, .6) for i in range(5)]; add(roar(1.6), g + .7, .5, -.2); add(boing(.4), V['d2'], .22, .3)
q = A('fen'); add(bloop(980, .14), q + .05, .34); [add(tone(f, .4, 7, (1, .3)), q + .1 + i * .07, .13) for i, f in enumerate((784, 988, 1318))]; k_ = w('b2', 1); add(boom(1., 150, 44), k_, .6); [add(tone(f, .5, 6, (1, .3, .1)), k_ + i * .07, .13) for i, f in enumerate((523, 659, 784, 1046))]; bed(fan, k_ + .1, B('taet') - .3, .055, .25, .4)
q = A('taet'); bed(lambda d: pad((262, 330, 392, 523), d), q + .4, B('taet'), .06, .6, .5); [add(bloop(300 + 60 * (i % 4), .10), q + .3 + i * .33, .16, r.uniform(-.4, .2)) for i in range(14)]; add(sweep(420, 120, 2.6, 1) * np.sin(np.pi * T(2.6) / 2.6), q + .4, .08)
q = A('opyat'); [add(step(.7), q + .1 + i * .25, .5, .5 - i * .1) for i in range(4)]; add(frost(1.2), q + 1.0, .5, -.2); add(crack(12, .7, 1300), q + 1.02, .55, -.3); add(boom(1.4, 130, 30), q + 1.0, .8); add(sting(.45, (233, 247, 330)), q + 1.42, .22); add(growl(.4, 50), q + 1.45, .26, -.3)
e = A('end'); add(whoosh(.4), e, .35); add(boom(.5, 140, 50), e, .4); add(bloop(420, .12), w('v14', 2), .3); bed(wind, e, TL['dur'], .05, .2, .4)
vo = np.zeros(N)
for v_ in TL['vo']:
    x, sr = sf.read(f"vo/{v_['id']}.wav"); x = nrm(hp(resample_poly(x, SR // sr, 1), 65)); g = 1.
    e_ = np.sqrt((x[np.abs(x) > .05] ** 2).mean()); x = np.tanh(x * (.30 * g / e_)); i = int(v_['a'] * SR); vo[i:i + len(x)] += x[:N - i]
ir = ns(.8) * ex(.8, 6.5); ir = bp(ir, 300, 4200); ir /= np.sqrt((ir ** 2).sum()); wet = fftconvolve(vo, ir)[:N]; env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); env = np.clip(env / .10, 0, 1); duck = 1 - .55 * env
fxr = np.stack([fftconvolve(X[0], ir)[:N], fftconvolve(X[1], np.roll(ir, 331))[:N]]); M_ = (X * .56 + fxr * .11) * duck + D * (1 - .32 * env) + vo * .92 + wet * .05; M_ = np.tanh(M_ * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
