"""Звук «Пустая банка»: голоса + своя тревожная музыка и эффекты. python mix.py ВЫХОД.wav (синтез из mif-3, mif-2, zvezda-2)"""
_ISH = open('../mif-2/mix.py').read().split('\n'); _IDX = {k: next(i for i, l in enumerate(_ISH) if l.startswith(k)) for k in ('for n, k in',)}; exec('\n'.join(_ISH[:_IDX['for n, k in']]))
def klik(): return nrm(np.concatenate([bp(ns(.03), 1500, 7000) * ex(.03, 90), np.zeros(int(.04 * SR)), .6 * bp(ns(.05), 900, 5000) * ex(.05, 60)]))
def lampoff(z): add(klik(), z, .7); add(crack(10, .5, 2400), z + .02, .5); add(sweep(900, 60, .7, 3) * ex(.7, 5), z, .35); add(boom(1.2, 80, 24), z, .8)
def shag(z, g=.6): add(lp(ns(.22), 700) * ex(.22, 18), z, g); add(squelch(.2)[:int(.2 * SR)], z + .03, g * .5)
def skrip(d=1.2): t = T(d); return nrm(bp(np.sign(np.sin(2 * np.pi * np.cumsum(620 + 260 * np.sin(2 * np.pi * 1.3 * t) + 90 * np.sin(2 * np.pi * 9 * t)) / SR)), 900, 5000) * np.sin(np.pi * t / d) ** .5 * (.5 + .5 * np.sin(2 * np.pi * 21 * t)))
def dyh(d=1.6): t = T(d); return nrm(bp(ns(d), 250, 1600) * np.sin(np.pi * t / d) ** 2 * (.8 + .2 * np.sin(2 * np.pi * 24 * t)))
sm = lambda u: (lambda x: x * x * (3 - 2 * x))(np.clip(u, 0, 1))
def shch(v):   # деревянный щелчок колеса: удар по колышку, тело ниже, звонкость выше на скорости
    n = int(.075 * SR); t = np.arange(n) / SR; return 1.1 * np.sin(2 * np.pi * (165 + 45 * v) * t) * np.exp(-t * 48) + .42 * np.sin(2 * np.pi * (610 + 120 * v) * t) * np.exp(-t * 120) + .10 * np.sin(2 * np.pi * 2350 * t) * np.exp(-t * 70) + .45 * bp(r.standard_normal(n), 1800, 6500) * np.exp(-t * 210)
def koleso(pos, a, b, g=.34, pegs=6):   # pos(t) в банках; щелчок на каждом колышке, гул от скорости
    T_ = np.arange(a, b, .001); p = np.array([pos(t) for t in T_]) * pegs; v = np.gradient(p, .001); last = -9; k = np.floor(p + .001)
    for q in range(1, len(T_)):
        if k[q] != k[q - 1] and T_[q] - last > .022: last = T_[q]; add(shch(min(1, v[q] / 60)), T_[q], g * (.75 + .25 * r.random()), (-1) ** int(k[q]) * .18)
    n = int((b - a) * SR); e = np.interp(np.arange(n) / SR + a, T_, np.clip(np.abs(v) / 55, 0, 1)); add(lp(ns((b - a) + .01)[:n], 420) * e, a, .50); add(bp(ns((b - a) + .01)[:n], 700, 2600) * e ** 2, a, .10)
def stop_(z, g=1.): add(boom(1.6, 105, 24), z, 1.15 * g); add(bong(.8), z, .55 * g); add(crack(4, .25, 700), z, .35 * g)
z = wd('n1', 6) - .05; a = A('sin'); koleso(lambda t: 14 * (1 - (1 - min(1, (t - a) / (z - a))) ** 2.4), a, z); stop_(z); tada(z + .02, .17); add(zap(.4), z + .1, .25)
P_ = [wd('s1', 4), wd('s1', 6), wd('s1', 7), B('kras')]; ka = A('kras')
def koff(t):
    if t < P_[0] - .06: return 11 * (1 - (1 - np.clip((t - ka) / (P_[0] - .06 - ka), 0, 1)) ** 1.9)
    for i in range(3):
        if t < P_[i + 1] - (.06 if i < 2 else 0): return 11 + i + (sm((t - P_[i + 1] + .30) / (.24 if i < 2 else .30)) if t > P_[i + 1] - .30 else 0)
    return 14
koleso(koff, ka, B('kras') + .01, .40); [stop_(P_[i] - .05, .45) for i in range(3)]; add(sweep(180, 1100, 1.2, .2) * np.linspace(0, 1, int(1.2 * SR)) ** 2, B('kras') - 1.2, .16); stop_(B('kras'), 1.2); add(braam(41, 1.8), B('kras'), .6)
trev(0, z, .12, .125); trev(ka, B('kras') - .1, .16, .125)
def pulse(a, b, g=.2, st=.25):   # напор: бочка, бас и щётка без остановок
    for i, q in enumerate(np.arange(a, b - .05, st)):
        if i % 2 == 0: add(sweep(130, 44, .22, 14) * ex(.22, 13), q, g * 2.4)
        add(tone((55, 55, 65.4, 55, 58.3, 55, 49, 51.9)[i % 8], .2, 9, (1, .7, .5, .3)), q, g * 1.1); add(bp(ns(.03), 5000, 10000) * ex(.03, 80), q + st / 2, g * .35)
pulse(A('pust') + .5, A('odna'), .19); bed(drone, A('pust'), B('za') - .1, .20, .3, .05)
add(tss(.8), A('pust') + .2, .35); hit(wd('s2', 2) - .05, .7); [shag(A('sled') + .05 + k * .14, .55) for k in range(9)]; add(sting(1.1, (196, 208, 294, 311)), wd('s3', 2), .22)
[add(bp(ns(.05), 2000, 8000) * ex(.05, 50), A('gas') + .05 + k * .1, .25) for k in range(5)]; [lampoff(wd('n2', k)) for k in (2, 3, 4)]
[(add(whoosh(.20, 200, 2600), wd('n3', k) - .02, .9), add(boom(.9, 90, 26), wd('n3', k) + .06, .9)) for k in (1, 3, 5)]
z = wd('n4', 2) - .1; add(thunder(1.8), z, 1.); [add(zap(.4), z + k * .2, .5) for k in range(4)]; add(boom(1.8, 70, 20), A('zev'), 1.); add(metal(1.0, 900, 4), A('zev') + .1, .3)
[add(heart(), A('odna') + .1 + k * .5, .55) for k in range(int((B('neob') - A('odna')) / .5))]; add(dyh(1.3), A('neob') + .4, .6); add(sting(1.2, (185, 196, 277)), A('neob') + .5, .24)
[add(skrip(.36), wd('n6', 2) + k * .42, .18, (-1) ** k * .4) for k in range(3)]; pulse(A('nadp'), B('fon'), .15); add(klik(), wd('n7', 1) + .1, .7); [add(blip(740), wd('n7', 3) + .1 + k * .25, .22) for k in range(4)]
z = wd('s6', 3) - .05; add(klik(), z - .05, .8); add(sting(.42, (233, 247, 349, 370)), z, .5); add(braam(41, 1.0)[:int(.42 * SR)], z, .9); add(boom(1.0, 120, 30)[:int(.42 * SR)], z, 1.)
add(boom(1.6, 60, 20), A('fin') + .8, .7); add(dyh(1.3), A('fin') + 1.6, .5)
q0, q1 = int((A('odna') - .1) * SR), int((A('neob') + .4) * SR); X[:, q0:q1] *= .55; D[:, q0:q1] *= .45   # одна лампа: почти тишина
exec(_s[_s.index("vo = np.zeros(N)"):].replace("i = int(v_['a'] * SR); vo[i:i + len(x)] += x[:N - i]", "i = int(v_['a'] * SR); x = x[:int((v_['b'] - v_['a']) * SR)]; x[-300:] *= np.linspace(1, 0, 300); vo[i:i + len(x)] += x[:N - i]"))
