"""Звук «В этом городе что-то не так»: голос + свои эффекты, без музыки. python mix.py ВЫХОД.wav (синтез из voin-1 и соседних)"""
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
q = 0.; add(braam(35, 2.8), q, .9); add(boom(2.0, 120, 22), q, 1.); bed(drone, q, B('hook'), .15, .05, .1, f=35); bed(whisp, q, B('hook'), .06, .1, .1); add(stat(.16), q, .30); add(stat(.22), B('hook') - .22, .35)
q = A('vhod'); [add(blip(f), q + .05 + i * .09, .22) for i, f in enumerate((523, 659, 784, 1047))]; mus(G[:17], .24, q + .55, .11); bed(birds, q + .5, B('vhod'), .03, .2, .1); [add(thud(), q + .5 + i * .35, .14) for i in range(11)]
q = A('mashut'); add(stat(.12), q, .22); add(boom(1.0, 120, 34), q + .03, .8); mus(G[:6], .30, q + .85, .08, 1.4); [add(whoosh(.18, 500, 2200), q + .9 + i * .42, .12) for i in range(3)]
q = A('glaza'); bed(drone, q, B('glaza'), .12, .3, .1, f=41); [add(heart(), q + .1 + i * .5, .5) for i in range(4)]; z = B('glaza') - .42; add(sting(1.2, (220, 233, 311, 330)), z, .45); add(boom(1.2, 140, 26), z, 1.); add(stat(.14), z, .35)
q = A('pravilo'); bed(wind, q, B('pravilo'), .08, .2, .2); mus([f * .5 for f in G[:7]], .5, q + .1, .08, 1.8); add(knock(.6), w('v05', 3), .5); [add(knock(.7), w('v05', k), .3) for k in (5, 6, 7)]
q = A('chasy'); [add(tick(), q + .1 + i * .5, .5) for i in range(5)]; z = end('v06') + .30; add(blip(330, .3), z, .4); [add(tone(f, 2.4, 1.5, (1, .6, .4, .25)), z + .02, .22) for f in (131, 196, 262)]; add(boom(2.0, 110, 22), z, 1.1); add(braam(37, 2.2), z + .1, .7)
q = A('temno'); [add(knock(.45 + .05 * (i % 3)), q + .15 + i * .15, .42, (-1) ** i * .4) for i in range(9)]; bed(rumble, q, B('temno'), .18, .3, .2); add(boom(1.8, 100, 22), q + 1.4, 1.); add(sting(1.6, (208, 220, 294)), q + 1.35, .25); bed(crickets, q + 1.4, B('temno'), .04, .1, .1)
q = A('okno'); bed(drone, q, B('okno'), .13, .3, .2, f=36); bed(wind, q, B('okno'), .07, .2, .2); [add(squeak(.20) if i % 2 else knock(.9), q + .3 + i * .32, .34, (-1) ** i * .4) for i in range(6)]; z = V['z1']; [add(knock(1.), z + .1 + i * .42, .36, (-1) ** i * .5) for i in range(7)]; mus([f * 1.0 for f in G[:7]], .45, z, .05, 2.)
q = A('chat'); bed(drone, q, B('chat'), .08, .2, .2, f=46); add(blip(880, .12), V['v09'] + .12, .35); add(blip(1175, .14), V['v09'] + .22, .35)
for z, n in ((V['v10'] - .05, 16), (w('v10', 3) - .05, 26)): [add(tick(), z + i / 26 * 1.0, .20) for i in range(n)]
q = A('zerk'); bed(drone, q, w('v12', 3), .14, .4, .02, f=33); [add(creak(.35, 110 + 14 * i), q + .15 + i * .45, .22) for i in range(4)]; [add(thud(), q + i * .35, .28) for i in range(5)]; [add(heart(), q + .1 + i * .48, .55) for i in range(6)]; [add(stat(.05), A('uje') + .1 * i, .12) for i in range(5)]
z = w('v12', 3); add(braam(31, 3.2), z, 1.1); add(sting(2.2, (220, 233, 311, 330, 466)), z, .55); add(boom(2.4, 160, 20), z, 1.3); add(stat(.28), z, .35); bed(whisp, z, B('uje'), .08, .1, .3)
e = A('end'); bed(drone, e, TL['dur'], .10, .2, .6, f=36); add(blip(660, .1), e + .05, .3); add(blip(440, .14), e + 1.75, .35); add(stat(.25), e + 2.0, .30); add(boom(1.4, 120, 26), e + 2.0, .8); mus([f * .5 for f in G[:8]], .5, e + .3, .09, 2.2); [add(knock(1.), e + 2.6 + i * .42, .20, (-1) ** i * .5) for i in range(3)]
vo = np.zeros(N)
for v_ in TL['vo']:
    x, sr = sf.read(f"vo/{v_['id']}.wav"); x = nrm(hp(resample_poly(x, SR // sr, 1), 65)); g = .85 if v_['id'] == 'z1' else 1.
    e_ = np.sqrt((x[np.abs(x) > .05] ** 2).mean()); x = np.tanh(x * (.30 * g / e_)); i = int(v_['a'] * SR); vo[i:i + len(x)] += x[:N - i]
ir = ns(.8) * ex(.8, 6.5); ir = bp(ir, 300, 4200); ir /= np.sqrt((ir ** 2).sum()); wet = fftconvolve(vo, ir)[:N]; env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); env = np.clip(env / .10, 0, 1); duck = 1 - .55 * env
fxr = np.stack([fftconvolve(X[0], ir)[:N], fftconvolve(X[1], np.roll(ir, 331))[:N]]); M_ = (X * .56 + fxr * .11) * duck + D * (1 - .32 * env) + vo * .92 + wet * .05; M_ = np.tanh(M_ * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
