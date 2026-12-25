"""Звук «Миллион, НО»: голос + свои эффекты, без музыки. python mix.py ВЫХОД.wav (синтез из ohota-1, ohota-2, kosmar-2)"""
import os; _d = os.path.dirname(os.path.abspath(__file__)); _k = open(os.path.join(_d, '..', 'kosmar-2', 'mix.py')).read(); exec(_k[:_k.index('# рулетки')].replace("VS = {v['s']: v['id'] for v in TL['vo']}; w = lambda n, i: V[VS[n]] + TL['w'][VS[n]][i][1]", "w = lambda k, i: V[k] + TL['w'][k][i][1]"))
def vib(d=.45): t = T(d); return nrm(lp(np.sign(np.sin(2 * np.pi * 155 * t)), 700) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 26 * t))) * np.minimum(1, (d - t) / .03))
def msg(): return np.concatenate([tone(880, .09, 14), tone(1320, .4, 8)])
def coin(): return nrm(np.concatenate([tone(988, .07, 8), tone(1319, .5, 6)]))
def coinrain(d, n):
    o = np.zeros(int(d * SR))
    for q in np.sort(r.uniform(0, d * .85, n)): x = metal(.25, r.uniform(2400, 4600), r.uniform(12, 22)); i = int(q * SR); x = x[:len(o) - i]; o[i:i + len(x)] += x * r.uniform(.2, 1)
    return nrm(o)
def swap(): t = T(1.1); return nrm(np.sin(2 * np.pi * np.cumsum(300 + 1500 * (t / 1.1) ** 2 + 60 * np.sin(2 * np.pi * 11 * t)) / SR) * np.sin(np.pi * t / 1.1) + .5 * bp(ns(1.1), 2500, 9000) * np.sin(np.pi * t / 1.1) ** 2)
def wah(d, f=190):   # «бла-бла» трубой вместо крика
    t = T(d); k = .5 + .5 * np.sin(2 * np.pi * 4.6 * t + np.sin(2 * np.pi * 1.3 * t)); s = np.sign(np.sin(2 * np.pi * np.cumsum(f * (1 + .10 * np.sin(2 * np.pi * 2.3 * t) + .06 * k)) / SR)); return nrm((bp(s, 280, 800) * (1 - k) + bp(s, 700, 1900) * k) * (.35 + .65 * k) * np.minimum(1, t / .02) * np.minimum(1, (d - t) / .05))
def sizzle(d): return nrm(hp(ns(d), 3200) * (.6 + .4 * np.interp(T(d), np.linspace(0, d, int(d * 30) + 2), r.random(int(d * 30) + 2))))
def engine(d): t = T(d); return nrm(lp(np.sign(np.sin(2 * np.pi * np.cumsum(46 + 34 * t / d) / SR)), 320) + .3 * lp(ns(d), 400))
def horn(d=.4): t = T(d); return nrm(lp(np.sign(np.sin(2 * np.pi * 349 * t)) + np.sign(np.sin(2 * np.pi * 440 * t)), 2200) * np.minimum(1, t / .01) * np.minimum(1, (d - t) / .03))
def meow(d=.75): t = T(d); f = 520 + 330 * np.sin(np.pi * np.clip(t / d * 1.15, 0, 1)) - 120 * t / d; s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .4 + np.sin(2 * np.pi * np.cumsum(f) / SR); k = np.sin(np.pi * t / d); return nrm((bp(s, 500, 1100) * (1 - k) + bp(s, 1000, 2600) * k) * np.sin(np.pi * t / d) ** .6)
def purr(d): t = T(d); return nrm(lp(ns(d), 420) * (.5 + .5 * np.sin(2 * np.pi * 25 * t)) * np.sin(np.pi * t / d) ** .5)
def squeak(d=.3): t = T(d); return nrm(np.sin(2 * np.pi * np.cumsum(1500 + 600 * np.sin(np.pi * t / d)) / SR) * np.sin(np.pi * t / d) * (.6 + .4 * np.sin(2 * np.pi * 60 * t)))
def flutter(d): return nrm(bp(ns(d), 500, 2600) * (np.sin(2 * np.pi * 19 * T(d)) > 0) * np.sin(np.pi * T(d) / d))
# та же формула угла рулетки, что в main.js
KEY = [(A('wheel'), -13), (w('v03', 2) - .02, 0), (w('v03', 2) + .22, .12), (w('v03', 3) - .02, 2), (w('v03', 3) + .30, 2.12), (w('v03', 5) - .02, 4), (w('v03', 5) + .32, 4.15), (w('v03', 6), 5.42), (w('v03', 7) - .06, 5.62), (w('v03', 7) + .10, 6)]
def pos(t):
    for i in range(1, len(KEY)):
        if t < KEY[i][0]: u = min(1, max(0, (t - KEY[i - 1][0]) / (KEY[i][0] - KEY[i - 1][0]))); return KEY[i - 1][1] + (KEY[i][1] - KEY[i - 1][1]) * (1 - (1 - u) ** 1.9 if i == 1 else u * u * (3 - 2 * u))
    return 6
def clicks(f, a, b):
    p = None; k = 0
    for i in range(int((b - a) * 1000)):
        x = int(np.floor(f(a + i / 1000) * 1 + .5))
        if p is not None and x != p: add(tick(), a + i / 1000, .42, .12 * (-1) ** k); k += 1
        p = x
# ночь, сообщение
bed(crickets, 0, A('yes'), .03, .3, .3); add(vib(.5), .06, .50); add(vib(.4), .62, .42); m = w('v01', 4) - .10; add(whoosh(.3), m - .15, .3); add(msg(), m, .30); add(coin(), w('v01', 5) - .05, .32); add(sting(.9, (233, 247)), w('v01', 6) - .02, .16); add(tone(147, 1.0, 3), w('v01', 6), .26)
add(bloop(420, .12), w('v02', 3), .38, -.2); add(bloop(300, .12), w('v02', 5), .38, .2); d = w('v02', 9) + .06; add(tick(), d - .02, .6); add(coin(), d, .55); add(coinrain(1.1, 26), d + .02, .40); add(boom(.8, 140, 50), d, .5)
# рулетка
bed(drone, A('wheel'), w('v03', 7), .10, .2, .1, f=55); add(whoosh(1.0, 200, 2500, False), A('wheel'), .32); clicks(pos, A('wheel'), w('v03', 7) + .1); q = w('v03', 6)
for x in np.arange(q, w('v03', 7) - .05, .16): add(tone(110, .12, 18), x, .28)
q = w('v03', 7) + .08; add(boom(1.6), q, .85); add(nrm(sum(tone(f, 1.2, 3) for f in (392, 494, 587, 784))), q, .32); add(coinrain(1.0, 14), q + .2, .20)
# обмен телами
q = w('v04', 3) - .25; add(swap(), q, .38); add(bloop(260, .22), q + 1.0, .45); add(tone(1046, .5, 7), q + 1.05, .16); q = w('v04', 7) - .06; add(boom(1.4, 90, 30), q, .7); add(sting(1.2, (220, 233, 311)), q, .22); q = w('v04', 11); add(whoosh(.25), q - .22, .4); add(thud(), q, 1.); add(boom(1.0, 120, 38), q, .7)
# зеркало
bed(birds, A('mirror'), A('gags'), .035, .3, .3)
for i in range(4): add(squeak(.26), A('mirror', .15 + i * .42), .13, .15 * (-1) ** i)
q = w('v05', 7) - .02; add(tone(1568, .8, 5), q, .16); add(sting(.8, (311, 330)), q, .12); q = w('v05', 8) + .32; add(sting(1.1, (622, 659, 880, 932)), q, .36); add(boom(1.1, 150, 40), q, .7); add(nrm(np.sin(2 * np.pi * np.cumsum(780 + 40 * np.sin(2 * np.pi * 8 * T(.7))) / SR) * np.sin(np.pi * T(.7) / .7) ** .4), q + .02, .16)
# твоё тело ушло
for i in range(3): add(tone(1760 + 260 * i, .4, 8), w('v06', 4) + i * .12, .13, .2); 
add(rustle(.4), w('v06', 3), .30); g = w('v06', 6)
for i in range(6): add(step(1.2), g + i * .25, .40, min(1, -.2 + i * .2))
for i, f in enumerate((784, 880, 988, 784)): add(nrm(np.sin(2 * np.pi * f * T(.16)) * np.sin(np.pi * T(.16) / .16)), g + .05 + i * .19, .10, .3)
for i in range(3): add(bloop(500 + 130 * i, .12), w('v06', 10) - .03 + i * .12, .30)
q = w('v07', 3); add(boing(.6), A('couch', .02), .22); add(rustle(.35), q, .22, -.2); add(crack(5, .35, 1600), q + .35, .22, -.2); add(crack(5, .35, 1500), q + .85, .20, -.2)
# пожар, автобус, начальник
add(thud(), A('gags'), .9); add(sting(.6, (392, 415)), A('gags'), .18)
for i in range(6): add(wood(900), A('gags', .05 + i * .07), .30)
a, b, d = w('v08', 2) - .05, w('v08', 4) - .05, w('v08', 6) - .05; bed(sizzle, a, b, .12, .03, .05); add(nrm(np.sin(2 * np.pi * 2900 * T(.12))), a + .5, .10); add(nrm(np.sin(2 * np.pi * 2900 * T(.12))), a + .72, .10); add(whoosh(.5, 300, 2000), a, .30); bed(engine, b, d, .20, .05, .1); add(horn(.22), b + .05, .22, .3); add(horn(.35), b + .32, .22, .3)
for i in range(4): add(step(1.1), b + .1 + i * .2, .4, -.3)
add(boom(.8, 150, 50), d, .6); add(wah(1.25, 150), d + .05, .30)
# школа
for q in (A('call', .02), A('call', 1.1)): add(fade(bell(min(.8, V['uchit'] - q - .08)), .005, .03), q, .17) if V['uchit'] - q > .3 else None
add(metal(.3, 1500, 16), V['uchit'] - .06, .22); bed(lambda d: nrm(bp(ns(d), 600, 3000)), V['uchit'], B('call'), .012, .02, .05); add(wah(2.6, 240), A('class', .25), .10, -.3)
for q in np.arange(A('class', .2), w('v10', 9) - .2, .42): add(tick(), q, .10, .2)
q = w('v10', 9) - .05; add(boom(1.0, 90, 34), q, .5); add(swap()[::-1], w('v10', 10), .12)
# вечер
bed(crickets, A('even'), B('night') - 4.4, .025, .5, .4); a, b = w('v11', 3) - .05, w('v11', 7) - .02
for q in np.arange(A('even', .1), a, .5): add(wood(1500), q, .12, .3)
add(creak(.6, 150), A('even', .3), .22); add(creak(.45, 230), a, .28); add(flutter(b - a - .1), a + .2, .20, .2); add(rustle(.4), b, .40)
for i, f in enumerate((440, 523, 659, 587)): add(tone(f, 1.8, 1.8, (1, .2, .06)), b + .35 + i * .75, .12, .15 * (-1) ** i)
for q in (w('v11', 10), w('v11', 11), w('v11', 12), w('v11', 13)): add(nrm(bp(ns(.3), 1800, 6000) * (np.sin(2 * np.pi * 13 * T(.3)) > -.3)), q, .11)
add(tone(98, 1.6, 2.4), w('v11', 13), .30); add(bloop(900, .09), w('v11', 13) + .95, .26)
# полночь и миллион
q = A('night', .42); add(tick(), q - .02, .5); add(nrm(sum(np.sin(2 * np.pi * f * T(2.4)) * np.exp(-T(2.4) * k) for f, k in ((196, 1.4), (392, 2.2), (523, 3), (831, 4)))), q, .50); q = w('v12', 1) - .02; add(swap(), q - .45, .34); add(bloop(300, .22), q + .15, .4); q = w('v12', 5); add(coin(), q, .45); add(coinrain(1.8, 44), q + .05, .32); add(nrm(sum(tone(f, 1.3, 2.6) for f in (523, 659, 784, 1046))), q, .26)
# кухня
for i in range(5): add(step(1.3), A('kitch', .02 + i * .13), .5, -.6 + i * .12)
add(squeak(.25), A('kitch', .55), .20, -.3); bed(lambda d: nrm(lp(ns(d), 260)), A('kitch'), B('kitch'), .03); add(rustle(.35), w('mama1', 2) - .06, .34, .2); q = w('mama1', 6); add(tone(1319, .7, 5), q, .26); add(tone(1760, .8, 5), q + .09, .22); add(tick(), q, .4)
q = V['v14']; add(boom(1.8, 110, 32), q, .75); [add(sting(.5, b_), q + i * .28, .20) for i, b_ in enumerate(((311, 330), (294, 311)))]; add(metal(.12, 2600, 40), q + .15, .2); add(metal(.12, 2600, 40), q + .40, .2); add(whoosh(.35), q - .1, .35)
q = w('mama2', 3) - .05; add(rustle(.3), q, .34); add(tone(1175, .5, 7), q + .05, .16); add(boing(.55), q + .5, .30); add(heart(), q + .7, .42); add(heart(), q + 1.15, .42)
# снова
add(vib(.45), A('again', .02), .50); q = w('v15', 4) - .1; add(msg(), q, .30); add(coin(), w('v15', 5) - .05, .32); add(coin(), w('v15', 6) - .05, .32); z = w('v15', 7) - .10; p2 = lambda t: 5 + 3 * (1 - (1 - min(1, max(0, (t - z) / .85))) ** 2.4); add(whoosh(.5, 200, 2500, False), z, .3); clicks(p2, z, z + .9); add(boom(1.2), z + .85, .7); add(meow(.7), z + .92, .30)
add(purr(B('end') - A('end')), A('end'), .14); add(bloop(420, .12), A('end', .7), .36, -.2); add(bloop(300, .12), A('end', .85), .36, .2); add(meow(.55), B('end') - .72, .20)
vo = np.zeros(N)
for v in TL['vo']:
    x, sr = sf.read(f"vo/{v['id']}.wav"); x = nrm(hp(resample_poly(x, SR // sr, 1), 70)); x = np.tanh(1.5 * x) / np.tanh(1.5)
    if v['id'] == 'uchit': x = nrm(np.tanh(2.2 * bp(x, 380, 3200)))   # голос из трубки
    e = np.sqrt((x[np.abs(x) > .05] ** 2).mean()); x = x * (.26 / e); i = int(v['a'] * SR); vo[i:i + len(x)] += x[:N - i]
ir = ns(.5) * ex(.5, 9); ir = bp(ir, 300, 4500); ir /= np.sqrt((ir ** 2).sum()); wet = fftconvolve(vo, ir)[:N]; env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); env = np.clip(env / .10, 0, 1); duck = 1 - .52 * env
fxr = np.stack([fftconvolve(X[0], ir)[:N], fftconvolve(X[1], np.roll(ir, 331))[:N]]); M_ = (X * .58 + fxr * .08) * duck + D * (1 - .32 * env) + vo * .95 + wet * .04; M_ = np.tanh(M_ * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2))
