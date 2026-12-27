"""Звук «Рулетка сломалась»: голос + свои эффекты, без музыки. python mix.py ВЫХОД.wav (синтез из ohota-1 и ohota-2)"""
import os; _d = os.path.dirname(os.path.abspath(__file__)); _s = open(os.path.join(_d, '..', 'ohota-2', 'mix.py')).read(); exec(_s[:_s.index("for i, t in enumerate(TL['ticks'])")])
VS = {v['s']: v['id'] for v in TL['vo']}; w = lambda n, i: V[VS[n]] + TL['w'][VS[n]][i][1]
def glass(d=1.3):
    o = np.zeros(int(d * SR))
    for q in np.concatenate([r.uniform(0, .06, 16), r.exponential(.28, 26)]):
        if q < d - .3: x = metal(.28, r.uniform(2600, 7200), r.uniform(12, 30)); i = int(q * SR); x = x[:len(o) - i]; o[i:i + len(x)] += x * r.uniform(.25, 1) * np.exp(-q * 1.6)
    return nrm(nrm(o) + .8 * hp(ns(d), 3000) * ex(d, 26))
def tone(f, d, k=4, h=(1, .4, .2)): t = T(d); return nrm(sum(a * np.sin(2 * np.pi * f * (i + 1) * t) for i, a in enumerate(h)) * np.minimum(1, t / .004) * ex(d, k))
def bloop(f=300, d=.16): t = T(d); return nrm(np.sin(2 * np.pi * np.cumsum(f * (1 + 1.6 * t / d)) / SR) * np.sin(np.pi * t / d))
def boing(d=.6): t = T(d); return nrm(np.sin(2 * np.pi * np.cumsum(190 + 90 * np.sin(2 * np.pi * 13 * t) * ex(d, 3) + 160 * t) / SR) * ex(d, 5))
def static(d): return nrm(bp(ns(d), 900, 7000) * (.5 + .5 * (np.interp(T(d), np.linspace(0, d, int(d * 24) + 2), r.random(int(d * 24) + 2)) > .4)) + .3 * np.sign(np.sin(2 * np.pi * 100 * T(d))) * .4)
def zap(d=.3): t = T(d); return nrm(bp(ns(d) * (1 + np.sign(np.sin(2 * np.pi * 110 * t))), 900, 9000) * ex(d, 11))
def bell(d): t = T(d); return nrm((np.sin(2 * np.pi * 1180 * t) + .8 * np.sin(2 * np.pi * 1490 * t) + .4 * np.sin(2 * np.pi * 2960 * t)) * (.45 + .55 * np.abs(np.sin(2 * np.pi * 12 * t))) * np.minimum(1, t / .01))
def whistle(fs, step): # свист Сильбона: до-ре-ми-фа-соль-ля-си
    f = np.concatenate([np.full(int(step * SR), q) for q in fs]); f = np.convolve(np.pad(f, 1200, 'edge'), np.ones(2400) / 2400, 'same')[1200:1200 + len(f)]; t = np.arange(len(f)) / SR; f = f * (1 + .008 * np.sin(2 * np.pi * 6 * t)); e = np.concatenate([np.sin(np.pi * np.clip(np.linspace(0, 1, int(step * SR)), .06, .94)) ** .35 for _ in fs]); return nrm((np.sin(2 * np.pi * np.cumsum(f) / SR) + .05 * bp(r.standard_normal(len(f)), 1200, 5000)) * e)
def thud(): return nrm(boom(.6, 110, 44) + .5 * lp(ns(.6), 700) * ex(.6, 22))
def wood(f=700): return nrm(tone(f * r.uniform(.9, 1.1), .12, 40, (1, .5, .3)) + .5 * bp(ns(.12), 500, 3000) * ex(.12, 50))
def rope(d=.4): t = T(d); return nrm(np.sin(2 * np.pi * np.cumsum(420 + 900 * t / d + 80 * np.sin(2 * np.pi * 34 * t)) / SR) * np.sin(np.pi * t / d) + .3 * bp(ns(d), 1200, 4000) * np.sin(np.pi * t / d))
# рулетки
for i, t in enumerate(TL['ticks']): add(tick(), t, .30, .15 * (-1) ** i)
for n, m in (('spinB', 'revB'), ('spinR', 'broke')): add(whoosh(1.1, 200, 2500, False), A(n), .30); bed(drone, A(n), B(m), .13, f=55 if n == 'spinB' else 43)
b1, b2 = A('revB', .30), w('podr', 4) - .1
for q in (b1, b2): add(whoosh(.4), q - .38, .45); add(boom(1.8), q, .85); add(glass(), q, .50, .1)
add(whistle((523, 587, 659), .13), A('revB', .72), .16); add(tick(), A('podr', .42), .4); add(boing(.5), A('podr', .42), .22); add(growl(1.1, 74), b2 + .12, .34); add(bloop(260, .22), b2 + .3, .25)
for q in np.arange(A('broke', .05), w('broke', 2) - .1, .085): add(tick(), q + r.uniform(0, .03), .34, r.uniform(-.4, .4))
for q in (A('broke', .3), A('broke', .62), A('broke', .85)): add(zap(.35), q, .42, r.uniform(-.3, .3))
add(nrm(sum(np.sin(2 * np.pi * f * T(.9)) for f in (440, 622)) * (np.sin(2 * np.pi * 3.5 * T(.9)) > 0)), A('broke', .3), .10); g0 = w('broke', 2) - .04
for i in range(10): add(thud(), g0 + i * .075, .30, (i % 4 - 1.5) * .25); add(tone(300 + 45 * i, .2, 16), g0 + i * .075, .12)
al = w('broke', 4); add(whoosh(.4), al - .38, .5); add(boom(2.0, 170, 32), al, 1.); add(glass(1.5), al, .60); add(glass(1.3), al + .05, .45, -.3); add(growl(1.4, 48), al + .1, .5); add(sting(1.2), al, .24)
# спальня
bed(crickets, A('bed'), A('hush', .9), .035, .5, .3); bed(wind, A('bed'), A('hush', .9), .05, .5, .3); bed(drone, A('bed'), A('hush', .9), .08, .8, .3, f=41)
for q in np.arange(A('bed', .1), w('bed', 9) - .3, .5): add(wood(1500), q, .13, .2)
for i in range(7): add(bloop(170 + 20 * i, .14), A('bed', 1.7 + i * .1), .16, (-1) ** i * .4)
rv = w('bed', 9) - .05; add(thunder(2.4), rv, .85); add(sting(1.4, (466, 494, 698)), rv, .30); add(growl(1.3, 50), rv + .1, .35)
# телевизор
p = w('tv', 3); bed(static, A('tv', .05), p, .10, .1, .02); add(creak(.5, 260), A('tv', .4), .16)
for q in (A('tv', .2), A('tv', .5), A('tv', .8), A('tv', 1.1)): add(step(.8), q, .30, -.3)
add(whoosh(.3, 400, 3000), p - .2, .45); add(zap(.4), p, .65, .3); add(sweep(1900, 60, .5, 9) * ex(.5, 5), p + .03, .24, -.2); add(thud(), p + .22, .6, -.2)
# лифт
add(tone(1318, 1.2, 3.4), A('lift', .42), .34, .1); add(tone(1046, 1.4, 3.), A('lift', .72), .30, .1); add(rumble(.6), A('lift', .5), .30); add(growl(1.2, 47), A('lift', .8), .30, .15); add(thud(), A('lift', 1.25), .5, -.3)
for i in (7, 9): q = w('lift', i); add(whoosh(.35, 300, 2600), q - .05, .5, .1); add(boing(.45), q + .02, .22); add(thud(), q + .30, .6, .15)
c = w('lift', 12); add(metal(.7, 900, 6), c + .18, .40, .1); add(thud(), c + .20, .7, .1); add(bloop(700, .08), c + .02, .2)
for i, q in enumerate((.22, .40, .55)): add(tone(880 - 130 * i, .16, 14), c + q, .20)
d = w('lift', 14) + .04; add(sweep(900, 90, .9, 3) * np.sin(np.pi * T(.9) / .9), d, .26); add(whoosh(.8, 200, 2600, False), d, .6); add(boom(1.8, 100, 28), d + .72, .8)
# манекен
for i, q in enumerate((.52, 1.02, 1.5)): add(lp(ns(.1), 900) * ex(.1, 40) * .3, A('mann', q) - .05, .5); add(wood(520), A('mann', q) + .05, .5, .2); add(wood(430), A('mann', q) + .15, .42, -.2); add(sting(.5, (310 + 60 * i, 329 + 60 * i)), A('mann', q) + .06, .10 + .06 * i)
e8 = w('mann', 8) - .06; add(boom(1.1, 120, 40), e8, .5)
for i in range(8): add(bloop(300 + 60 * i, .12), e8 + .1 + i * .09, .24, (-1) ** i * .25)
nb = w('mann', 10) - .05; bed(lambda d: nrm(tone(1, d, 0) * 0 + np.sin(2 * np.pi * (300 + 260 * (T(d) / d) ** 2) * T(d)) * (.5 + .5 * np.sin(2 * np.pi * 17 * T(d)))), nb, nb + .82, .07, .1, .02)
for i in range(9): add(wood(r.uniform(380, 800)), nb + .87 + i * .055 + r.uniform(0, .03), .55, r.uniform(-.1, .4))
add(tone(330, .5, 7), nb + .9, .2); add(tone(247, .7, 5), nb + 1.06, .2)
# телефон
bg = w('phone', 8)
for q in (A('phone', .02), A('phone', 1.35), A('phone', 2.35)): d = min(.95, bg - q); (add(fade(bell(d), .005, .03), q, .20) if d > .1 else None)
add(sting(.7, (392, 415)), w('phone', 5), .16); add(whoosh(.35, 300, 2400), bg - .12, .55); add(thud(), bg + .20, .8); add(rustle(.5), bg + .1, .30); add(lp(bell(.8), 500), bg + .42, .22)
# бантик, зеркало
k = w('dlin', 2); add(rope(.35), w('dlin', 1) - .02, .28, -.2); add(rope(.35), w('dlin', 1) + .2, .28, .2); add(boing(.6), k, .34); add(bloop(500, .12), k + .02, .3); add(tone(1568, .6, 6), k + .08, .16); add(tone(2093, .7, 6), k + .18, .14)
s = w('mirror', 1) + .2; k = w('mirror', 4); add(step(.7), A('mirror', .15), .5, -.3); add(step(.7), A('mirror', .4), .5, -.2); add(growl(.7, 80), A('mirror', .5), .30, -.2); add(nrm(np.sin(2 * np.pi * np.cumsum(900 + 500 * T(.8) + 60 * np.sin(2 * np.pi * 9 * T(.8))) / SR) * np.sin(np.pi * T(.8) / .8)), s + .1, .12, .3); add(crack(9, .5, 1500), k, .55, .2); add(glass(1.0), k + .02, .32, .2); add(glass(1.5), k + .75, .62, .15)
# тишина: всё гаснет, потом свист
m = w('hush', 3); add(boom(1.6, 70, 28), m - .1, .5); add(nrm(bp(ns(1.9), 200, 1400) * (T(1.9) / 1.9) ** 2), m, .30); q0 = V['v13'] + TL['vo'][[v['id'] for v in TL['vo']].index('v13')]['b'] - V['v13'] + .12; q1 = w('whis', 2) - .02
ws = w('whis', 2) + .02; sc = (1046, 1175, 1319, 1397, 1568, 1760, 1976); pb = A('whis', 1.66); add(whistle(sc, (pb - .05 - ws) / 7), ws, .42); add(boom(1.4, 200, 40), pb, .85); add(bloop(240, .25), pb, .5); add(nrm(sum(tone(f, .9, 4) for f in (523, 659, 784, 1046))), pb + .03, .22)
# луна
mn = A('moon'); bed(crickets, mn, A('morn'), .03, .4, .4); bed(drone, mn, w('blank', 9), .17, .6, .5, f=36); z = w('moon', 2) - .05; add(boom(2.2, 90, 26), z, 1.); add(sting(1.8, (277, 294, 415)), z, .26); add(nrm(sum(np.sin(2 * np.pi * f * T(2.6) + 3 * np.sin(2 * np.pi * .7 * T(2.6))) for f in (196, 198.5, 294))) * np.sin(np.pi * T(2.6) / 2.6), z + .2, .10)
for q in np.arange(w('moon', 5), w('blank', 9) - .3, .476): add(heart(), q, .42)
add(boom(1.6, 120, 32), w('moon', 8), .7)
h = A('fall', .30); add(zap(.5), h, .5); add(whoosh(.5, 250, 2400, False), h + .05, .5); add(thud(), h + .52, 1.); add(crack(6, .4, 700), h + .54, .45); add(rumble(.8), h + .5, .3)
add(step(.6), A('blank', .2), .5, .3); add(step(.6), A('blank', .5), .5, .25); k = w('blank', 9); add(whoosh(.6, 200, 1400), k - .05, .40); add(rustle(.8), k, .36)
for i, f in enumerate((523, 659, 784, 1046)): add(tone(f, 1.6, 2.4, (1, .2, .1)), k + .45 + i * .16, .16, (-1) ** i * .2)
bed(lambda d: nrm(lp(ns(d), 300)), A('rule'), w('rule', 5), .03); add(bloop(420, .1), A('rule', .3), .15); o = w('rule', 5) - .06; add(tone(392, .3, 9), o + .12, .22); add(tone(554, .5, 7), o + .28, .22); add(sweep(700, 200, 1.1, 2) * np.sin(np.pi * T(1.1) / 1.1), o + .7, .16)
for i, f in enumerate((587, 740, 880, 1175)): add(tone(f, 1.4, 2.8, (1, .3, .1)), o + 1.35 + i * .10, .17)
# утро и конец
bed(birds, A('rule') + 2.6, B('morn'), .09, .5, .5); add(rustle(.5), A('morn', .2), .25, .2); add(step(1.), A('morn', .5), .3); pp = w('morn', 5) - .05; add(rustle(.45), pp, .45); add(whoosh(.3, 500, 3000), pp - .1, .25)
for i, f in enumerate((659, 784, 988, 1319)): add(tone(f, 1.6, 2.2, (1, .15, .05)), pp + .5 + i * .22, .13)
e = A('end'); add(boom(1.8, 70, 28), e, .8); bed(drone, e, B('end'), .16, .3, .2, f=39)
for i in range(8): add(bloop(210 + 35 * i, .13), e + .15 + i * .12, .30, (-1) ** i * .3)
add(growl(1.4, 70), e + 1.15, .45); add(heart(), e + 1.9, .5); add(heart(), e + 2.4, .5)
vo = np.zeros(N)
for v in TL['vo']: x, sr = sf.read(f"vo/{v['id']}.wav"); x = nrm(hp(resample_poly(x, SR // sr, 1), 70)); x = np.tanh(1.5 * x) / np.tanh(1.5); i = int(v['a'] * SR); vo[i:i + len(x)] += x[:N - i] * (1.08 if v['id'] in ('v02', 'v05') else 1)
ir = ns(.7) * ex(.7, 7.5); ir = bp(ir, 300, 4500); ir /= np.sqrt((ir ** 2).sum()); wet = fftconvolve(vo, ir)[:N]; env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); env = np.clip(env / .10, 0, 1); duck = 1 - .50 * env
fxr = np.stack([fftconvolve(X[0], ir)[:N], fftconvolve(X[1], np.roll(ir, 331))[:N]]); tt = np.arange(N) / SR; gate = 1 - np.clip((tt - q0) / .25, 0, 1) * (tt < q1)   # полная тишина в кадре с Тишиной
M_ = ((X * .60 + fxr * .10) * duck + D * (1 - .32 * env) + wet * .06) * gate + vo * .95; M_ = np.tanh(M_ * 1.05); sf.write(sys.argv[1], M_.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M_).max()), 2), 'тишина', round(q0 + .25, 2), '-', round(q1, 2))
