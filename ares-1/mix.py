"""Звук «Арес против Афины»: голос + свои эффекты, без музыки. python mix.py ВЫХОД.wav (синтез из voin-1 и соседних)"""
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
for n, m, f in (('spinH', 'revH', 39), ('spinP', 'revP', 49)): bed(drone, A(n), B(m), .16, .1, .2, f=f); b = A(m, .40); add(metal(.9, 420, 6), A(n, 1.5), .4); add(braam(39 if m == 'revH' else 58, 2.2), b, .95 if m == 'revH' else .5); add(boom(1.8, 150, 28), b, .9); [add(crack(3, .3, 1500), b + .03 + i * .07, .2) for i in range(4)]
def sword(d=1.1, f=1900): return nrm(sum(tone(f * k, d, 5 + 2 * k, (1, .3)) / k for k in (1, 1.48, 2.13, 2.9)) + .5 * bp(ns(d), 3000, 8000) * ex(d, 14))   # звон клинка
def uh(k=1.): return nrm(np.concatenate([lp(np.sin(2 * np.pi * np.cumsum(np.linspace(350, 390, int(.16 * SR)) * k) / SR) * np.hanning(int(.16 * SR)), 900), np.zeros(int(.09 * SR)), lp(np.sin(2 * np.pi * np.cumsum(np.linspace(400, 320, int(.42 * SR)) * k) / SR) * np.hanning(int(.42 * SR)), 900)]))   # уханье совы
# сердце в такт пульсу на экране
P = TL['puls']; q = P[0][0]; ph = 0.
while q < A('mif0'):
    v = float(np.interp(q, [a for a, _ in P], [b for _, b in P])); ph += v / 60 * .005
    if ph >= 1: ph -= 1; add(heart(), q, .30 + .34 * np.clip((v - 80) / 100, 0, 1) if q < A('kop') else .24)
    q += .005
q = A('cardH'); bed(drone, q, B('cardH'), .15, .3, .2, f=37); add(braam(37, 2.4), w('v03', 4) - .05, .5); [add(heart(), w('v03', 3) + i * .55 * .92 ** i, .55) for i in range(6)]; add(sword(1.2, 1500), q + .1, .18); bed(rumble, q, B('cardH'), .16, .2, .2)
q = A('cardP'); add(metal(.8, 300, 5), w('v06', 0), .5); add(sword(1.0, 2100), w('v06', 1), .26); add(uh(), w('v06', 2) + .30, .40); [add(tone(f, 1.4, 2.4, (1, .2)), q + i * .12, .06, (-1) ** i * .3) for i, f in enumerate((523, 659, 784))]
q = A('mech'); bed(crickets, q, q + 2.4, .06, .1, .5); bed(wind, q, B('mech'), .10, .3, .2); [add(thud(), q + .15 + i * .39, .16) for i in range(4)]; z = w('v08', 3); add(sword(1.8, 1350), z, .55); add(boom(2.0, 120, 24), z, 1.); add(braam(37, 2.4), z + .05, .8); bed(rumble, z, B('kto'), .22, .1, .2)
q = A('kto'); add(whoosh(.35, 150, 2400, False), q - .05, .6); add(boom(1.6, 110, 24), q + .22, .9); bed(drone, q, B('kto'), .15, .1, .1, f=33)
q = A('pry'); bed(drone, q, B('pry'), .15, .2, .1, f=35); bed(whisp, q, B('pry'), .05, .4, .1); [add(boom(1.2, 90, 24), q + .3 + .95 * i, .5 + .12 * i) for i in range(4)]
z = V['a1']; add(whoosh(.3, 150, 2400, False), z - .3, .6); add(braam(31, 3.6), z - .08, .75); add(sting(2.2, (220, 233, 311, 330)), z - .08, .30); bed(drone, z, B('ruka'), .15, .2, .2, f=33)
q = A('ruka'); bed(rumble, q, B('ruka'), .26, .2, .05); [add(boom(1.0, 100, 26), q + .8 * i, .7) for i in range(4)]; add(sword(1.6, 1250), q + .5, .34); add(sweep(700, 90, 2.4, 1) * np.linspace(.2, 1, int(2.4 * SR)), q + .3, .10)
b = A('kop', .30); add(whoosh(.30, 6000, 700, False), b - .30, .8); add(boom(2.2, 170, 24), b, 1.3); add(crack(14, .9, 420), b, .8); add(sword(1.8, 1700), b, .55); add(braam(58, 1.8), b, .5); add(glass(1.2), b + .04, .22)
q = A('af'); bed(wind, q, B('af'), .08, .1, .2); add(flap(4), q, .30, -.3); add(uh(), q + .02, .16, -.3); bed(drone, q, B('af'), .07, .2, .2, f=55)
q = A('mad'); add(boom(1.4, 120, 26), q, .9); add(braam(33, 2.4), q, .7); bed(rumble, q, B('mad'), .26, .1, .1); add(roar(1.2), w('a2', 2) + .5, .30); add(sword(1.3, 1100), q + .15, .30)
q = A('um'); bed(crickets, q, B('um'), .05, .2, .2)
q = A('dysh'); bed(crickets, q, B('vyd'), .05, .2, .3); bed(wind, q, B('dysh'), .05, .2, .2)
q = w('v10', 1); add(bp(ns(1.3), 500, 2600) * np.sin(np.pi * T(1.3) / 1.3) ** 1.5, q + .1, .16); [add(tone(f, 1.8, 2.0, (1, .2)), q + .2 + i * .22, .08, (-1) ** i * .3) for i, f in enumerate((392, 494, 587, 784))]
q = A('gde'); add(boom(1.4, 110, 26), q, .8); add(braam(33, 1.8), q, .45); [add(bloop(520 + 90 * i, .09), q + .17 + .15 * i, .22) for i in range(3)]; add(creak(.4, 120), q + 1.1, .2)
q = A('sova'); bed(wind, q, B('sova'), .08, .1, .1); [add(creak(.22, 150 + 14 * i), q + .15 + i * .196, .34) for i in range(6)]; [add(thud(), q + .18 + i * .196, .16) for i in range(6)]; add(uh(1.1), q + .02, .30, -.3); add(sweep(1500, 260, .55, 1.4), q + 1.32, .26, .2)
h = A('udar'); add(roar(.8), h, .55); bed(rumble, h, h + .6, .35, .02, .05); add(whoosh(.55, 300, 5000, False), h + .05, .8); b = h + .62; add(punch(.5), b, 1.3); add(metal(1.6, 260, 3.2), b, 1.0); add(boom(2.0, 180, 24), b, 1.2); add(crack(10, .5, 600), b, .7); [add(tone(f, .25, 14), b + .5 + i * .14, .12, (-1) ** i * .4) for i, f in enumerate((1568, 1760, 1568, 1976, 1568, 1760))]; z = b + 1.5; add(boom(2.4, 130, 20), z, 1.4); add(metal(1.2, 190, 4), z, .8); add(crack(20, 1.0, 300), z, .7); [add(metal(.5, 500 + 160 * i, 9), z + .15 + i * .13, .20, r.uniform(-.5, .5)) for i in range(5)]
q = A('ura'); bed(crickets, q, B('ura'), .06, .2, .2); add(flap(3), q, .30, -.2); add(uh(), q + 1.5, .36, -.3); [add(tone(f, .8, 5, (1, .3)), V['b2'] + i * .09, .10, (-1) ** i * .3) for i, f in enumerate((523, 659, 784, 1047))]
q = A('mif0'); add(boom(.8, 130, 44), q, .5); [add(tone(f, .7, 5, (1, .5, .3, .15)), q + i * .30, .13, (-1) ** i * .25) for i, f in enumerate((294, 349, 440, 392, 349, 330, 294, 294, 349, 440, 392, 349, 330, 294)) if q + i * .3 < A('end') - .5]
z = w('v12', 5); add(whoosh(.25, 600, 4000, False), z - .1, .4); add(sword(.9, 1900), z + .14, .30); add(boom(1.0, 140, 36), z + .2, .8); add(bloop(700, .1), z + .22, .3)
z = w('v13', 3); add(whoosh(.35, 300, 3000, False), z - .3, .4); add(punch(.6), z + .12, .8); add(boom(1.2, 140, 34), z + .15, .9); add(bloop(900, .1), z + .17, .3); add(thud(), z + .5, .4)
e = A('end'); add(sword(1.6, 1400), e, .4); add(boom(1.2, 130, 34), e, .7); add(boom(.8, 110, 40), w('v14', 0), .5); add(tone(1318, .8, 5), w('v14', 2), .18); add(bloop(620, .12), w('v14', 3), .3); bed(drone, e, TL['dur'], .10, .2, .5, f=41)
vo = np.zeros(N)
for v_ in TL['vo']:
    x, sr = sf.read(f"vo/{v_['id']}.wav"); x = nrm(hp(resample_poly(x, SR // sr, 1), 65)); g = 1.15 if v_['id'][0] == 'f' else 1.
    e_ = np.sqrt((x[np.abs(x) > .05] ** 2).mean()); x = np.tanh(x * (.30 * g / e_)); i = int(v_['a'] * SR); vo[i:i + len(x)] += x[:N - i]
ir = ns(.8) * ex(.8, 6.5); ir = bp(ir, 300, 4200); ir /= np.sqrt((ir ** 2).sum()); wet = fftconvolve(vo, ir)[:N]; env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); env = np.clip(env / .10, 0, 1); duck = 1 - .55 * env
fxr = np.stack([fftconvolve(X[0], ir)[:N], fftconvolve(X[1], np.roll(ir, 331))[:N]]); M_ = (X * .56 + fxr * .11) * duck + D * (1 - .32 * env) + vo * .92 + wet * .05; M_ = np.tanh(M_ * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
