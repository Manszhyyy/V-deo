"""Звук «Суперсила, когда врёшь»: голос + свои эффекты, без музыки. python mix.py ВЫХОД.wav (синтез из voin-1 и соседних)"""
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
def boing(k=1.): t = T(.45); return nrm(np.sin(2 * np.pi * np.cumsum((190 + 260 * np.exp(-t * 5) + 46 * np.sin(2 * np.pi * 13 * t) * np.exp(-t * 4)) * k) / SR) * np.exp(-t * 5))
def pops(k=1.): return nrm(sweep(320 * k, 1100 * k, .11, 1.) * ex(.11, 14))
def ding(): return nrm(tone(1568, .8, 5, (1, .4)) + .7 * tone(2093, .8, 5, (1, .3)))
def buzz(d=.42): t = T(d); return nrm(lp(np.sign(np.sin(2 * np.pi * 118 * t)) + .6 * np.sign(np.sin(2 * np.pi * 122 * t)), 1500) * np.minimum(1, (d - t) / .04))
def stampf(): return nrm(thud() [:int(.3 * SR)] + .5 * crack(3, .3, 900)[:int(.3 * SR)])
def tada(z, g=.16): [add(tone(f, .30 if i < 3 else 1.1, 5 if i < 3 else 2.4, (1, .5, .3, .2)), z + i * .11, g, (-1) ** i * .2) for i, f in enumerate((523, 659, 784, 1047))]
def happy(q0, q1, g=.15, st=.19):   # своя прыгучая мелодия: ксилофон, бас, щелчки, хлопок
    N1 = (523, 0, 659, 784, 0, 784, 880, 784, 587, 0, 698, 880, 0, 784, 659, 587); C1 = ((131, 262, 330, 392), (131, 262, 330, 392), (175, 262, 349, 440), (196, 247, 294, 392)); i = 0; z = q0
    while z < q1 - .15:
        f = N1[i % 16]; ch = C1[(i // 4) % 4]
        if f: add(tone(f * (2 if (i // 16) % 2 else 1), .24, 14, (1, .1, .5)), z, g, (-1) ** i * .3)
        if i % 4 == 0: add(tone(ch[0], .30, 7, (1, .5, .2)), z, g * 1.9)
        if i % 4 == 2: [add(tone(x, .16, 14, (1, .3)), z, g * .55, .2) for x in ch[1:]]; add(bp(ns(.07), 1200, 5200) * ex(.07, 38), z, g * 1.3)
        add(bp(ns(.03), 6000, 11000) * ex(.03, 90), z, g * (.5 if i % 2 else .8)); i += 1; z += st
def trev(q0, q1, g=.20, st=.17):   # тревога: низкий пульс
    i = 0; z = q0
    while z < q1 - .1: add(tone((82, 82, 98, 82, 87, 82, 104, 98)[i % 8], .15, 12, (1, .8, .6, .4)), z, g * (1.4 if i % 4 == 0 else 1)); add(bp(ns(.03), 5000, 10000) * ex(.03, 80), z, g * .4); i += 1; z += st
happy(0, A('meteor')); q = 0.; add(whoosh(.3, 300, 3000), q, .3); z = w('v01', 9); add(stampf(), z, .6); tada(z, .13); add(pops(), z + .1, .3)
q = A('bus'); add(whoosh(.2, 600, 3000), q, .3); add(stampf(), w('s1', 2), .7); z = end('s1'); add(creak(.5, 90), z, .4); add(boom(.9, 110, 36), z + .4, .6); tada(z + .1); add(boing(.7), z + .5, .3)
q = A('ischez'); add(whoosh(.2, 600, 3000), q, .3); add(stampf(), w('s2', 2), .7); z = end('s2'); add(pops(1.4), z, .5); add(ding(), z + .1, .22); add(whoosh(.5, 3000, 500), z, .3); add(boing(1.3), z + 1.0, .2)
q = A('dir'); add(whoosh(.2, 600, 3000), q, .3); add(stampf(), w('s3', 4), .7); z = end('s3') + .05; add(sweep(1400, 260, .5, 1.) * .9, z, .28); add(pops(.8), z + .3, .6); add(boing(1.5), z + .5, .35); [add(tone(900 + 160 * np.sin(k), .16, 6, (1, .4)), z + 1.2 + k * .2, .07) for k in range(6)]
q = A('klass'); add(whoosh(.2, 600, 3000), q, .3); z = end('t1'); add(stampf(), z, .6); add(buzz(), z + .02, .22); [add(crowd(.5), z + .05, .20)]
q = A('meteor'); add(braam(45, 2.4), q, .8); add(boom(1.8, 120, 24), q, 1.); bed(rumble, q, A('lozh'), .16, .1, .6); trev(q + .3, A('lozh')); add(sweep(1500, 300, 2.2, 1.) * np.linspace(.3, 1, int(2.2 * SR)), q + .1, .12); 0
q = A('vse'); [(add(pops(), V[k], .22), add(stampf(), V[k] + .25, .5), add(buzz(.22), end(k), .16)) for k in ('k1', 'k2')]; add(boom(1.2, 120, 28), V['v08'] - .1, .8); add(buzz(.4), w('v08', 2) + .1, .18)
q = A('zvonok'); [add(tone(f, .09, 9, (1, .4)), q + .1 + k * .55 + j * .1, .20) for k in range(3) for j, f in enumerate((1047, 1319, 1047, 1319))]; add(sting(.9, (220, 233, 311)), V['m1'] - .02, .22)
q = V['t2']; e2 = end('t2'); add(sweep(180, 1500, e2 - q, 1.) * np.linspace(.2, 1, int((e2 - q) * SR))[:len(sweep(180, 1500, e2 - q, 1.))], q, .16); [add(pops(.8 + .08 * i), q + i * (e2 - q) / 12, .16) for i in range(12)]; add(stampf(), e2, .8); add(ding(), e2 + .02, .35); add(boom(1.6, 130, 26), e2, 1.)
q = A('sila'); add(whoosh(.7, 200, 3200, False), q - .1, .42); happy(q, A('udar'), .17, .15); bed(wind, q, B('sila'), .16, .1, .1); bed(rumble, q, B('sila'), .18, .3, .05)
b = A('udar', .28); add(whoosh(.3, 400, 5000, False), b - .28, .7); add(punch(.5), b, 1.3); add(boom(3.0, 200, 20), b, 1.35); add(boom(3.2, 90, 26), b + .03, 1.0); bed(rumble, b, b + 1.4, .32, .02, 1.1); add(crack(24, 1.3, 320), b, .9); tada(b + .35, .2); add(crowd(1.6), b + .5, .22)
q = A('tv'); add(blip(988, .1), q, .3); happy(q, B('tv'), .11); add(boing(.9), w('m2', 3), .2); add(buzz(.3), end('m2') + .02, .16)
e = A('end'); happy(e, TL['dur'] - .2, .15); tada(e, .08); [add(crowd(1.2), end('v11') + .1, .16)]; add(ding(), w('v11', 6), .2)
vo = np.zeros(N)
for v_ in TL['vo']:
    x, sr = sf.read(f"vo/{v_['id']}.wav"); x = nrm(hp(resample_poly(x, SR // sr, 1), 65)); g = 1.22 if v_['id'] == 't1' else 1.
    e_ = np.sqrt((x[np.abs(x) > .05] ** 2).mean()); x = np.tanh(x * (.30 * g / e_)); i = int(v_['a'] * SR); vo[i:i + len(x)] += x[:N - i]
ir = ns(.8) * ex(.8, 6.5); ir = bp(ir, 300, 4200); ir /= np.sqrt((ir ** 2).sum()); wet = fftconvolve(vo, ir)[:N]; env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); env = np.clip(env / .10, 0, 1); duck = 1 - .55 * env
fxr = np.stack([fftconvolve(X[0], ir)[:N], fftconvolve(X[1], np.roll(ir, 331))[:N]]); M_ = (X * .56 + fxr * .11) * duck + D * (1 - .32 * env) + vo * .92 + wet * .05; M_ = np.tanh(M_ * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
