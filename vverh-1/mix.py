"""Звук «В этом городе нельзя смотреть вверх»: голоса + своя весёлая музыка и эффекты. python mix.py ВЫХОД.wav (синтез из voin-1 и соседних)"""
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
def sea(d, k=1.): n = int(d * .5) + 3; e = np.interp(T(d), np.sort(np.concatenate([[0, d], r.uniform(0, d, n)])), r.uniform(.35, 1, n + 2)); return nrm(lp(ns(d), 480) * e + .35 * bp(ns(d), 700, 3200) * e ** 3 * k)
def horn(d=2.6, f=98): t = T(d); return nrm(lp(sum(np.sin(2 * np.pi * f * k * t) / k for k in (1, 2, 3, 4)) , 700) * np.minimum(1, t / .3) * np.minimum(1, (d - t) / .8))
def heart(): return nrm(np.concatenate([sweep(75, 42, .16, 20) * ex(.16, 16), np.zeros(int(.09 * SR)), .75 * sweep(70, 40, .2, 20) * ex(.2, 15)]))

def tada2(z, g=.14): tada(z, g)
def splat(): return nrm(squelch(.5)[:int(.5 * SR)] + bp(ns(.5), 300, 2600) * ex(.5, 14))
def sad(z, g=.20): [add(tone(f, .9 if k == 3 else .34, 3.5 if k == 3 else 6, (1, .7, .5, .35, .2)), z + k * .30, g) for k, f in enumerate((294, 277, 262, 247))]
def horn2(): return nrm(np.concatenate([tone(370, .16, 5, (1, .9, .8, .6)), np.zeros(int(.05 * SR)), tone(311, .30, 4, (1, .9, .8, .6))]))
def feather(z, d): [add(tone(1400 + 500 * (k % 2) + 160 * np.sin(k), .05, 40, (1, .3)), z + k * .075, .07, (-1) ** k * .3) for k in range(int(d / .075))]
def crowdlaugh(z, d, g=.16): add(crowd(d), z, g)
def drone(d, f=43): t = T(d); return nrm(sum(np.sin(2 * np.pi * f * m * t * (1 + .002 * i) + i) / (1 + i) for i, m in enumerate((1, 1.006, 1.5, 2.01, 2.99))) * (.8 + .2 * np.sin(2 * np.pi * .23 * t)) + .4 * lp(ns(d), 130))
def hit(z, g=1.): add(boom(2.4, 130, 22), z, g); add(braam(41, 2.6), z, .7 * g); add(sting(1.4, (196, 208, 294, 311)), z, .14 * g)
def pizz(q0, q1, g=.17, st=.165):   # своя крадущаяся мелодия: щипки, бас, щелчки
    N1 = (294, 0, 349, 0, 440, 415, 440, 0, 349, 0, 294, 0, 277, 294, 330, 0); BA = (73, 73, 58, 55); i = 0; z = q0
    while z < q1 - .12:
        f = N1[i % 16]
        if f: add(tone(f, .20, 17, (1, .5, .25)), z, g, (-1) ** i * .3)
        if i % 4 == 0: add(tone(BA[(i // 8) % 4] * 2, .28, 9, (1, .6, .3)), z, g * 1.7)
        if i % 4 == 2: add(bp(ns(.06), 1500, 6000) * ex(.06, 45), z, g * .9)
        add(bp(ns(.025), 6000, 11000) * ex(.025, 90), z, g * .4); i += 1; z += st
def shagi(a, b, p=.24, g=.16): [add(nrm(lp(ns(.12), 700) * ex(.12, 40)), a + k * p, g, (-1) ** k * .3) for k in range(int((b - a) / p))]
S0 = A('vzgl', .28); pizz(0, S0); [add(whoosh(.22, 400, 3200), A(n) - .05, .26) for n in ('boty', 'klass', 'krovat', 'mer', 'sharik')]
add(stampf(), 0, .5); add(buzz(.22), w('v01', 6), .13); shagi(.1, A('klass'), .24, .15); [add(pops(1 + .3 * k), w('v02', 7) + .05 + k * .65, .24) for k in range(2)]
add(tick(), w('v03', 4), .3); add(boing(.8), w('v03', 4) + .1, .18); z = w('v04', 4) - .05; add(sting(.6, (220, 233, 311)), z, .22); add(flash_ if 'flash_' in globals() else ding(), z + .12, .15); add(boom(.8, 120, 36), w('v04', 5) - .06, .5); add(pops(.7), w('v04', 5) + .45, .22)
[add(knock(.9), A('mer') + .05 + k * .16, .22) for k in range(3)]; add(boom(1., 110, 34), w('v05', 7) - .05, .6); z = w('v06', 4) - .1; add(squeak() if not squeak.__code__.co_argcount else squeak(.16), z, .22); add(sweep(420, 1500, 1.0, 1.), z, .14); add(ding(), V['v07'] + .05, .28); add(tone(2093, .5, 6, (1, .4)), V['v07'] + .13, .16)
# посмотрел: музыка рвётся, гул
add(sweep(900, 80, .45, 1.), S0 - .05, .28); add(whoosh(.8, 200, 2600, False), S0 + .1, .3); bed(drone, S0 + .2, A('ty', .3), .42, .5, .4); bed(wind, S0, TL['dur'], .20, .5, .5); [add(heart(), S0 + .25 + k * .52, .42) for k in range(2)]
hit(w('v09', 2) - .1, 1.); bed(rumble, w('v09', 2), B('lico'), .26, .1, .3); add(squeal(), w('v10', 4), .25); add(boing(.5), w('v10', 4), .16)
[add(pops(.8 + .15 * k), w('v11', q) - .03, .34) for k, q in enumerate((3, 5, 8))]; add(boing(1.2), w('v11', 8) + .1, .2)
add(whoosh(.4, 300, 2000), w('v12', 1), .25); z = w('v12', 5) - .1; add(whoosh(1.2, 80, 700, False), z, .7); add(boom(2.0, 100, 22), z + .3, 1.); [add(heart(), A('kto') + .1 + k * .55, .45) for k in range(2)]
hit(V['g1'] - .08, .8); bed(rumble, V['g1'], B('tiho'), .22, .1, .6); z = V['g2'] - .1; add(sweep(60, 150, 2.4, 1.) * np.linspace(.2, 1, int(2.4 * SR)), z, .30); hit(end('g2') - .25, 1.1); add(horn(3.0, 58), end('g2') - .1, .22)
[add(heart(), A('ty') + .2 + k * .5, .5) for k in range(5)]; z = end('v14') + .15; add(creak(.7, 70), z, .35); add(whoosh(.6, 100, 1400), z, .5); hit(z + .35, 1.1)

vo = np.zeros(N)
for v_ in TL['vo']:
    x, sr = sf.read(f"vo/{v_['id']}.wav"); x = nrm(hp(resample_poly(x, SR // sr, 1), 65)); g = 1.
    e_ = np.sqrt((x[np.abs(x) > .05] ** 2).mean()); x = np.tanh(x * (.30 * g / e_)); i = int(v_['a'] * SR); vo[i:i + len(x)] += x[:N - i]
ir = ns(.8) * ex(.8, 6.5); ir = bp(ir, 300, 4200); ir /= np.sqrt((ir ** 2).sum()); wet = fftconvolve(vo, ir)[:N]; env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); env = np.clip(env / .10, 0, 1); duck = 1 - .55 * env
fxr = np.stack([fftconvolve(X[0], ir)[:N], fftconvolve(X[1], np.roll(ir, 331))[:N]]); M_ = (X * .56 + fxr * .11) * duck + D * (1 - .32 * env) + vo * .92 + wet * .05; M_ = np.tanh(M_ * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
