"""Звук «Город памяти»: голос + свои эффекты, без музыки. python mix.py ВЫХОД.wav (синтез из voin-1 и соседних)"""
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
def birds(d): return nrm(sum(np.pad(tone(2600 + 500 * (k % 3), .09, 30, (1, .2)), (int(p * SR), max(0, int(d * SR) - int(p * SR) - int(.09 * SR))))[:int(d * SR)] for k, p in enumerate(np.arange(.1, d - .2, .23)) if k % 5 < 3))
def blip(f, d=.10): return nrm(tone(f, d, 16, (1, .5, .33, .2)))
def stat(d): return nrm(bp(ns(d), 700, 7000) * (r.random(int(d * SR) // 300 + 1).repeat(300)[:int(d * SR)] > .4))   # помехи
def mus(notes, st, q, g, slow=1.):   # своя простая мелодия-шкатулка
    for i, f in enumerate(notes): add(tone(f, .5 * slow, 6 / slow, (1, .35, .15)), q + i * st, g, (-1) ** i * .25)
G = [523, 659, 784, 659, 698, 880, 784, 587, 523, 659, 784, 1047, 880, 784, 659, 587, 523, 659, 784, 659]
def pay(z, g=.3): [add(blip(f, .12), z + i * .07, g) for i, f in enumerate((1047, 784, 587, 392))]; add(glass(.9), z + .02, .20); add(whoosh(.4, 3000, 400), z, .25)   # воспоминание рассыпалось
def show(z): [add(blip(f, .10), z + i * .06, .18) for i, f in enumerate((587, 784, 1047))]
q = 0.; mus(G[:12], .30, q + .05, .09); bed(birds, q, B('velik'), .02, .3, .4); add(boom(1.0, 130, 40), q, .5); add(blip(160, .3), .95, .5); add(blip(130, .34), 1.12, .5); add(metal(.4, 1900, 9), 1.95, .3); z = V['v02'] + .05; show(z); add(whoosh(.8, 400, 2400), z + .1, .3); add(blip(1319, .3), z + 1.0, .3)
q = A('bulka'); show(w('v03', 1)); pay(w('v03', 4)); mus(G[4:10], .34, q + .1, .07)
q = A('velik'); [add(metal(.25, 2400, 14), q + .12 + i * .14, .2) for i in range(2)]; show(w('v04', 1)); pay(w('v04', 4) + .1); mus(G[8:14], .34, q + .3, .07)
q = A('sila'); add(braam(55, 2.2), q, .5); add(boom(1.6, 130, 30), q, .8); bed(tss, q, B('sila'), .06, .1, .2); [add(blip(f, .2), w('v05', 4) + i * .06, .22) for i, f in enumerate((523, 659, 784, 1047, 1319))]
q = A('silach'); add(boom(1.0, 100, 30), q, .8); add(creak(.7, 90), q + .2, .3); add(blip(262, .3), w('v06', 4) + .05, .3); add(blip(208, .4), w('v06', 4) + .25, .3)
q = A('letun'); bed(wind, q, B('letun'), .16, .2, .3); add(whoosh(.8, 300, 2600), q, .5); mus([f * .5 for f in G[:6]], .42, q + 1.5, .08, 1.8)
q = A('zabor'); bed(drone, q, B('zabor'), .14, .3, .3, f=36); bed(crickets, q, w('v08', 4), .05, .2, .1); z = w('v08', 4); add(whoosh(1.4, 200, 3400), z - .2, .5); add(sting(2.4, (220, 233, 311)), z, .28); bed(whisp, z, B('zabor'), .08, .3, .3); [add(tone(f, 2.6, 1.3, (1, .6, .4, .25)), w('v08', 7) + .05, .20) for f in (131, 196, 262)]; add(boom(2.0, 110, 22), z, .9)
q = A('avtomat'); bed(wind, q, q + 1.6, .07, .1, .3); show(q + .2)
q = A('cena'); [add(heart(), q + i * .52, .55) for i in range(4)]; add(blip(196, .5), w('v10', 1), .4); bed(drone, q, w('v11', 3), .12, .2, .05, f=41)
z = w('v11', 3) + .1; add(knock(.5), z, .9); add(boom(1.8, 130, 24), z, 1.0); show(z + .12); pay(z + .57, .42); add(sting(1.6, (208, 220, 294)), z + .57, .25)
q = A('polet'); add(whoosh(.7, 200, 4200, False), q - .15, .8); bed(wind, q, B('polet'), .22, .1, .3); mus([f * 1.0 for f in G[8:16]], .22, q + .1, .12); add(whoosh(.5, 500, 3600), q + 1.2, .4)
q = A('mama'); bed(wind, q, V['m1'], .10, .2, .3); mus([f * .5 for f in (784, 698, 659, 587, 523, 494, 440, 392)], .48, q + .3, .07, 2.2)
q = A('kto'); bed(drone, q, B('kto'), .10, .3, .3, f=39); z = w('v14', 4); add(sting(2.0, (208, 220, 277)), z, .30); add(boom(1.6, 100, 24), z, .8); [add(heart(), q + .1 + i * .7, .4) for i in range(4)]
e = A('end'); bed(drone, e, TL['dur'], .10, .3, .6, f=36); mus([f * .5 for f in (523, 659, 784, 659, 587, 523)], .55, e + .2, .08, 2.4); [add(tick(), e + i * .5, .4) for i in range(5)]; [add(tone(f, 2.4, 1.4, (1, .6, .4, .25)), e + 2.7, .22) for f in (131, 196, 262)]; add(whoosh(1.2, 200, 3000), e + 1.9, .4); add(boom(1.8, 110, 22), e + 2.7, .9)
vo = np.zeros(N)
for v_ in TL['vo']:
    x, sr = sf.read(f"vo/{v_['id']}.wav"); x = nrm(hp(resample_poly(x, SR // sr, 1), 65)); g = 1.
    e_ = np.sqrt((x[np.abs(x) > .05] ** 2).mean()); x = np.tanh(x * (.30 * g / e_)); i = int(v_['a'] * SR); vo[i:i + len(x)] += x[:N - i]
ir = ns(.8) * ex(.8, 6.5); ir = bp(ir, 300, 4200); ir /= np.sqrt((ir ** 2).sum()); wet = fftconvolve(vo, ir)[:N]; env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); env = np.clip(env / .10, 0, 1); duck = 1 - .55 * env
fxr = np.stack([fftconvolve(X[0], ir)[:N], fftconvolve(X[1], np.roll(ir, 331))[:N]]); M_ = (X * .56 + fxr * .11) * duck + D * (1 - .32 * env) + vo * .92 + wet * .05; M_ = np.tanh(M_ * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
