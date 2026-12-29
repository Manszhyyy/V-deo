"""Звук «В этом городе нельзя грустить»: голоса + своя весёлая музыка и эффекты. python mix.py ВЫХОД.wav (синтез из voin-1 и соседних)"""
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
# начало: весело, стоп, корабль вниз
g0 = w('v01', 5) - .06; happy(0, g0, .12, .17); add(whoosh(.3, 300, 3000), 0, .3); add(buzz(.25), w('v01', 3), .13); add(sweep(900, 200, .5, 1.), g0, .22); d0 = w('v01', 7) - .05; add(sweep(700, 90, .8, 1.), d0, .24); add(boom(1.8, 130, 24), d0 + .45, 1.); add(splash(1.8, 380), d0 + .4, .8); bed(sea, d0, B('start'), .4, .1, .2)
q = A('korabl'); bed(sea, q, B('korabl'), .26, .2, .3); happy(q, B('korabl'), .10, .18); add(horn(1.8, 110), q + .2, .15, -.2); crowdlaugh(w('v02', 7), 2.0, .16); [add(pops(.8 + .07 * k), w('v02', 7) + k * .22, .12, (-1) ** k * .4) for k in range(8)]
q = A('veselo'); happy(q, B('veselo'), .13, .15); z = w('v03', 6); add(buzz(.22), w('v03', 5), .14); tada(z, .13); add(pops(1.3), z, .3); crowdlaugh(z, 1.1, .16); z = w('v03', 9); tada(z, .13); add(ding(), w('v03', 7), .2); add(pops(1.5), z, .3); crowdlaugh(z, 1.0, .16)
q = A('klouny'); sad(q + .1, .13); z = w('v04', 7) - .1; add(lp(siren(.95), 2400), z, .20); add(horn2(), z + .1, .22); add(horn2(), z + .55, .22); add(squeal(), z + .72, .3); z = w('v04', 10) - .05; happy(z, B('klouny'), .15, .14); add(boing(), z, .35); add(boing(1.4), z + .2, .3); add(horn2(), z + .35, .2); tada(z, .1)
# мороженое
q = A('moroz'); happy(q, w('v05', 4) - .1, .10, .18); z = w('v05', 4) - .08; add(sweep(1500, 220, w('v05', 5) + .22 - z, 1.), z, .24); z = w('v05', 5) + .22; add(splat(), z, .8); add(boom(.8, 120, 40), z, .6); z = V['h1']; sad(z + .2, .16); [add(tone(1200 - 90 * (k % 5), .06, 30, (1, .3)), z + .6 + k * .13, .06, (-1) ** k * .4) for k in range(15)]
q = A('vniz'); trev(q, A('ryba') - 0., .13, .17); bed(sea, q, B('vniz'), .34, .2, .2); add(sweep(500, 60, 1.0, 1.), q + .5, .26); add(boom(2.2, 130, 22), q + 1.05, 1.1); add(splash(2.0, 360), q + 1.0, .9); add(splash(1.4, 420), w('v06', 4), .6); add(horn(1.6, 87), V['k1'] - .15, .14); add(sting(.8, (220, 233, 311)), V['k1'] - .1, .16)
q = A('smeshat'); bed(sea, q, B('smeshat'), .20, .2, .2); feather(q + .1, w('v07', 3) - q - .2); z = w('v07', 4); add(boing(.8), z, .25); [add(tick(), z + .5 + k * .1, .14) for k in range(3)]; z = w('v07', 5) + .44; add(metal(1.1, 620, 4), z, .5); add(metal(.8, 980, 5), z, .25); add(boing(1.2), z + .1, .2); z = w('v07', 10); add(buzz(.6), z, .24); add(boom(1.2, 110, 30), z, .7)
# рыба
q = A('ryba'); bed(sea, q, B('ryba'), .32, .2, .2); bed(wind, q, w('v08', 5), .14, .2, .2); z = w('v08', 5) - .05; add(splash(1.3, 500), z, .6); add(boing(.6), z + .15, .28); z = w('v08', 6) - .05; add(pops(.6), z, .5); add(squelch(.5), z, .4); h = w('v08', 11) + .30; add(sweep(300, 1500, max(.3, h - z - .2), 1.), z + .1, .12); add(splat(), h, 1.); add(stampf(), h, .7); add(squeak(.2) if squeak.__code__.co_argcount else squeak(), h + .1, .2)
# взлёт
q = V['h2']; happy(q + .3, A('chih'), .15, .145); crowdlaugh(q + .9, 2.4, .14); z = w('v09', 4) + .05; add(sweep(90, 900, 1.6, 1.) * np.linspace(.3, 1, int(1.6 * SR)), z - .5, .20); add(boom(2.6, 150, 22), z, 1.2); add(splash(2.2, 340), z, 1.0); add(whoosh(1.8, 200, 3200, False), z, .5); tada(z + .5, .16); add(horn(1.8, 131), z + .7, .16)
q = A('nebo'); bed(wind, q, B('nebo'), .14, .3, .2); [add(tone(f, .5, 5, (1, .3)), q + .2 + k * .09, .08, -.4 + .16 * k) for k, f in enumerate((784, 988, 1175, 1568, 1976))]; add(sting(.7, (220, 233, 311)), w('v10', 8) - .05, .14); feather(w('v10', 9), 1.2)
# апчхи
q = A('chih'); z = w('h3', 2) + .02; [add(heart(), q + k * .42, .35) for k in range(int((z - q) / .42))] if 'heart' in globals() else None; add(sweep(200, 1300, z - q - .1, 1.) * np.linspace(.1, 1, int((z - q - .1) * SR))[:len(sweep(200, 1300, z - q - .1, 1.))], q, .10); add(boom(2.0, 160, 24), z + .10, 1.2); add(whoosh(.9, 6000, 300), z + .05, .7); add(sweep(1300, 140, 1.7, 1.), z + .5, .22); bed(wind, z + .4, TL['dur'], .4, .1, .2); add(ding(), TL['dur'] - .75, .22)
vo = np.zeros(N)
for v_ in TL['vo']:
    x, sr = sf.read(f"vo/{v_['id']}.wav"); x = nrm(hp(resample_poly(x, SR // sr, 1), 65)); g = 1.
    e_ = np.sqrt((x[np.abs(x) > .05] ** 2).mean()); x = np.tanh(x * (.30 * g / e_)); i = int(v_['a'] * SR); vo[i:i + len(x)] += x[:N - i]
ir = ns(.8) * ex(.8, 6.5); ir = bp(ir, 300, 4200); ir /= np.sqrt((ir ** 2).sum()); wet = fftconvolve(vo, ir)[:N]; env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); env = np.clip(env / .10, 0, 1); duck = 1 - .55 * env
fxr = np.stack([fftconvolve(X[0], ir)[:N], fftconvolve(X[1], np.roll(ir, 331))[:N]]); M_ = (X * .56 + fxr * .11) * duck + D * (1 - .32 * env) + vo * .92 + wet * .05; M_ = np.tanh(M_ * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
