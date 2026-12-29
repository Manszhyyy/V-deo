"""Звук «5 кошмаров против апы»: голоса + своя весёлая музыка и эффекты. python mix.py ВЫХОД.wav (синтез из voin-1 и соседних)"""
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

def domb(q0, q1, st=.15, g=.20):   # своя весёлая мелодия «домбра»: щипки парами, бас, хлопок
    N1 = (147, 220, 294, 220, 175, 262, 349, 262, 196, 294, 392, 294, 220, 330, 294, 220); i = 0; z = q0
    while z < q1 - .12:
        f = N1[(i // 2) % 16]; add(tone(f * (2 if i % 2 else 1), .22, 13, (1, .75, .5, .35, .2)), z, g * (1. if i % 2 == 0 else .7), (-1) ** i * .22)
        if i % 4 == 0: add(tone(73 if (i // 8) % 2 == 0 else 87, .26, 9, (1, .6, .3)), z, g * 1.6)
        if i % 4 == 2: add(bp(ns(.05), 1300, 5200) * ex(.05, 45), z, g * .9)
        add(bp(ns(.022), 6000, 11000) * ex(.022, 90), z, g * .35); i += 1; z += st
def ruletka(q0, d):   # трещотка рулетки
    z = q0; k = 0
    while z < q0 + d: add(tick(), z, .30, (-1) ** k * .3); add(bp(ns(.03), 900, 4000) * ex(.03, 90), z, .20); z += .062; k += 1
def zhut(a, b, g=.36): bed(drone, a, b, g, .12, .18); bed(wind, a, b, .14, .15, .2)
def minus(z): add(ding(), z, .34); add(tone(1568, .5, 6, (1, .4)), z + .08, .16); add(boom(1.0, 150, 40), z, .8); add(pops(1.3), z, .3)
def ribbit(z, g=.2): add(boing(.8), z, g)
def chew(a, b): [add(squelch(.16), z, .16, .1) for z in np.arange(a, b, .24)]
ruletka(0, A('slom')); trev(0, A('slom'), .17, .125); add(whoosh(.3, 400, 3000), A('spinP') - .1, .35); add(boom(1., 130, 36), A('spinP'), .7)
q = A('slom'); add(buzz(.5), q, .30); add(sweep(1200, 120, .9, 1.), q, .28); [add(stat(.16), q + .1 + k * .33, .22, (-1) ** k * .4) for k in range(7)]; add(siren(1.6)[:int(1.6 * SR)], q + .6, .10); hit(w('v02', 5) + .1, .7)
q = A('pyat'); bed(rumble, q, B('pyat'), .22, .1, .2); [(add(braam(41 + 2 * k, 1.1), w('v03', i) - .05, .75), add(boom(1.4, 140, 26), w('v03', i) - .05, 1.0), add(whoosh(.2, 500, 4000), w('v03', i) - .2, .3)) for k, i in enumerate((0, 1, 2, 3, 5))]
q = A('apaR'); r_ = w('v04', 5) - .08; [add(heart(), q + k * .5, .5) for k in range(int((r_ - q) / .5))]; add(crack(16, .9, 1400), r_, .5); tada(r_ + .05, .17); domb(r_ + .15, A('vs'), .15, .16); add(boing(1.), r_ + .35, .3); hit(A('vs'), 1.)
q = A('dom'); domb(q, w('v05', 4), .16, .13); add(tick(), q + .2, .2); add(sting(.9, (220, 233, 311)), w('v05', 6), .2); bed(wind, q, B('dom'), .10, .3, .2)
# Дракула
q = A('dr1'); zhut(q, B('dr2')); add(crack(26, 1.1, 1900), q + .30, .8); add(metal(.9, 2400, 6), q + .30, .3); add(whoosh(.8, 200, 2400), q + .3, .6); add(boom(1.8, 130, 24), q + .34, 1.); hit(A('dr2'), .8); q = A('dr3'); add(sweep(700, 180, .5, 1.), q - .05, .24); domb(q + .1, B('dr5'), .15, .15); ribbit(w('a1', 2), .25); add(squeal(), end('a1') + .05, .2); add(boing(.7), V['a2'] + .1, .2); add(pops(), w('a2', 3), .3); chew(A('dr5') + .1, w('v07', 8)); [add(metal(.4, 2300, 9), w('v07', k), .2) for k in (1, 2, 3)]; minus(w('v07', 8))
# Медуза
q = A('me1'); zhut(q, B('me1'), .4); [add(bp(ns(.5), 3500, 9000) * np.sin(np.pi * T(.5) / .5), q + .1 + k * .45, .16, (-1) ** k * .4) for k in range(3)]; z = w('v08', 6) - .1; add(crack(20, .8, 500), z, .9); hit(z, .8); q = A('me2'); add(sweep(700, 180, .5, 1.), q - .05, .24); domb(q + .1, B('me3'), .15, .15); add(stampf(), w('a3', 0), .4); add(whoosh(.3, 500, 3500), w('a3', 6), .4); add(boing(1.1), w('a3', 7), .22); minus(w('v09', 4))
# Кощей
q = A('ko1'); zhut(q, B('ko1'), .4); [add(knock(1.4 + .2 * (k % 3)), q + .2 + k * .17, .28, (-1) ** k * .3) for k in range(9)]; hit(q, .7); q = A('ko2'); add(sweep(700, 180, .5, 1.), q - .05, .24); domb(q + .1, B('ko3'), .14, .15); chew(w('a4', 6), B('ko2')); add(sweep(90, 260, .5, 1.), A('ko3'), .3); add(boing(.45), A('ko3') + .2, .4); minus(w('v11', 7))
# Вий
q = A('vi1'); zhut(q, B('vi1'), .46); bed(rumble, q, B('vi1'), .34, .2, .2); hit(q, .9); [add(creak(.7, 60 + 8 * k), q + .5 + k * .6, .34) for k in range(3)]; q = A('vi2'); add(sweep(700, 180, .5, 1.), q - .05, .24); domb(q + .1, w('a5', 3) - .1, .15, .14)
z = w('a5', 3); LUL = (440, 523, 659, 523, 392, 494, 587, 494, 440, 523, 659, 523, 440)
while z < B('vi3') - .2: k = int(round((z - w('a5', 3)) / .30)); add(tone(LUL[k % 13], .9, 4, (1, .3, .1)), z, .16, (-1) ** k * .25); z += .30
[add(lp(ns(.9), 500) * np.sin(np.pi * T(.9) / .9) ** 2, A('vi3') + .1 + k * 1.0, .4) for k in range(2)]; minus(w('v13', 3))
# Жезтырнак
q = A('je1'); zhut(q, B('je1'), .48); [add(metal(.7, 1900 + 300 * k, 7), q + .3 + k * .35, .14, (-1) ** k * .5) for k in range(4)]; z = w('v14', 3) - .1; hit(z, 1.); [add(metal(1.0, 3100 + 250 * k, 5), z + .5 + k * .45, .26, (-1) ** k * .4) for k in range(4)]; q = A('je2'); add(sweep(700, 180, .5, 1.), q - .05, .24); domb(q + .1, A('je3'), .15, .15); add(boing(.7), V['a6'], .22); add(stampf(), w('a6', 7), .5)
[(add(metal(.35, 2700, 14), w('v15', k) + .02, .5), add(crack(4, .3, 2600), w('v15', k) + .06, .6), add(tick(), w('v15', k) + .05, .6)) for k in range(3)]; domb(w('v15', 3), B('je3'), .15, .15); minus(w('v15', 3))
# куранты
q = A('ku'); [add(metal(2.2, 523, 1.8), q + k * .62, .30) for k in range(5)]; domb(q + .1, B('ku') - .1, .145, .17); [add(crowd(1.3), q + .2 + k * 1.2, .13) for k in range(2)]; [add(pops(1 + .2 * k), q + .3 + k * .45, .22, (-1) ** k * .5) for k in range(6)]
q = A('ap1'); add(sweep(900, 60, .7, 1.), q - .1, .30); zhut(q + .3, A('begi') + 1., .5); [add(heart(), q + .5 + k * .62, .55) for k in range(8)]; add(creak(1.2, 48), w('v17', 2), .30); hit(V['a7'] - .15, .9); hit(A('begi') - .02, .7); z = end('v18') + .05; add(squeal(), z, .3); domb(z, TL['dur'] - .1, .115, .20); [add(stampf(), z + k * .13, .34, (-1) ** k * .2) for k in range(16)]; add(whoosh(.5, 400, 3500), z, .4)

vo = np.zeros(N)
for v_ in TL['vo']:
    x, sr = sf.read(f"vo/{v_['id']}.wav"); x = nrm(hp(resample_poly(x, SR // sr, 1), 65)); g = 1.
    e_ = np.sqrt((x[np.abs(x) > .05] ** 2).mean()); x = np.tanh(x * (.30 * g / e_)); i = int(v_['a'] * SR); vo[i:i + len(x)] += x[:N - i]
ir = ns(.8) * ex(.8, 6.5); ir = bp(ir, 300, 4200); ir /= np.sqrt((ir ** 2).sum()); wet = fftconvolve(vo, ir)[:N]; env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); env = np.clip(env / .10, 0, 1); duck = 1 - .55 * env
fxr = np.stack([fftconvolve(X[0], ir)[:N], fftconvolve(X[1], np.roll(ir, 331))[:N]]); M_ = (X * .56 + fxr * .11) * duck + D * (1 - .32 * env) + vo * .92 + wet * .05; M_ = np.tanh(M_ * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
