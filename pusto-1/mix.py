"""Звук «Пустая банка»: голоса + своя тревожная музыка и эффекты. python mix.py ВЫХОД.wav (синтез из mif-3, mif-2, zvezda-2)"""
_ISH = open('../mif-2/mix.py').read().split('\n'); _IDX = {k: next(i for i, l in enumerate(_ISH) if l.startswith(k)) for k in ('for n, k in',)}; exec('\n'.join(_ISH[:_IDX['for n, k in']]))
def klik(): return nrm(np.concatenate([bp(ns(.03), 1500, 7000) * ex(.03, 90), np.zeros(int(.04 * SR)), .6 * bp(ns(.05), 900, 5000) * ex(.05, 60)]))
def lampoff(z): add(klik(), z, .7); add(crack(10, .5, 2400), z + .02, .5); add(sweep(900, 60, .7, 3) * ex(.7, 5), z, .35); add(boom(1.2, 80, 24), z, .8)
def shag(z, g=.6): add(lp(ns(.22), 700) * ex(.22, 18), z, g); add(squelch(.2)[:int(.2 * SR)], z + .03, g * .5)
def skrip(d=1.2): t = T(d); return nrm(bp(np.sign(np.sin(2 * np.pi * np.cumsum(620 + 260 * np.sin(2 * np.pi * 1.3 * t) + 90 * np.sin(2 * np.pi * 9 * t)) / SR)), 900, 5000) * np.sin(np.pi * t / d) ** .5 * (.5 + .5 * np.sin(2 * np.pi * 21 * t)))
def dyh(d=1.6): t = T(d); return nrm(bp(ns(d), 250, 1600) * np.sin(np.pi * t / d) ** 2 * (.8 + .2 * np.sin(2 * np.pi * 24 * t)))
def rol(n, end, k):
    a = A(n); d = end - a; last = 0
    for z in np.arange(0, d, .002):
        u = int(14 * (1 - (1 - z / d) ** 2.4) + .5)
        if u != last: last = u; add(knock(.8 * k), a + z, .42); add(whoosh(.10, 500, 2500), a + z, .2)
z = wd('n1', 6) - .05; rol('sin', z, 1.2); domb(0, z, .15, .13); tada(z, .20); add(boom(1., 130, 30), z, .8); add(zap(.4), z + .1, .25)
rol('kras', B('kras') - .9, .8); trev(A('kras'), B('kras') - .9, .13, .25); add(sweep(400, 50, .9, 1.), B('kras') - .9, .35); add(boom(2.0, 80, 22), B('kras') - .9, .9)
a = A('pust'); zhut(a, B('zev'), .50); add(tss(1.4), a, .35); hit(wd('s2', 1) - .05, .8); [add(tone(1700, .09, 30, (1, .3)), a + .4 + k * .7, .14, (-1) ** k * .5) for k in range(4)]
[shag(A('sled') + .15 + k * .33, .55) for k in range(9)]; add(sting(1.4, (196, 208, 294, 311)), wd('s3', 3), .22)
[add(bp(ns(.05), 2000, 8000) * ex(.05, 50), A('gas') + .1 + k * .13, .25) for k in range(5)]; [lampoff(wd('n2', k)) for k in (2, 3, 4)]
[(add(whoosh(.22, 200, 2600), wd('n3', k), .9), add(boom(1.0, 90, 26), wd('n3', k) + .08, .9), add(metal(.6, 600 + 200 * k, 8), wd('n3', k) + .3, .18)) for k in (1, 3, 5)]
z = wd('n4', 2) - .1; add(thunder(2.0), z, 1.); [add(zap(.4), z + k * .2, .5) for k in range(4)]; add(sting(.9, (233, 247, 330)), z + .15, .28)
add(boom(1.8, 70, 20), A('zev'), 1.); add(metal(1.2, 900, 4), A('zev') + .1, .3); [add(zap(.12), A('zev') + .5 + k * .55, .12) for k in range(4)]
bed(wind, A('odna'), B('fon'), .22, .3, .2); add(buzz(1.8), A('odna') + .1, .06); [add(heart(), A('odna') + .3 + k * .75, .6) for k in range(int((B('neob') - A('odna')) / .75))]; add(dyh(1.8), A('neob') + .7, .55); add(sting(1.6, (185, 196, 277)), A('neob') + 1.0, .22)
[add(skrip(.42), wd('n6', 4) - .1 + k * .45, .16, (-1) ** k * .4) for k in range(4)]; bed(drone, A('nadp'), B('za') - .1, .40, .3, .05); add(klik(), wd('n7', 1) + .1, .7); [add(blip(740), wd('n7', 3) + .1 + k * .32, .22) for k in range(4)]; [add(heart(), A('fon') + k * .45, .75) for k in range(int((B('za') - .4 - A('fon')) / .45))]
z = wd('s6', 2) - .05; add(klik(), z - .05, .8); add(sting(.55, (233, 247, 349, 370)), z, .55); add(braam(41, 1.0)[:int(.55 * SR)], z, .9); add(boom(1.0, 120, 30)[:int(.55 * SR)], z, 1.)
add(tone(1700, .09, 30, (1, .3)), A('fin') + .55, .2); add(boom(1.6, 60, 20), A('fin') + .8, .7); add(dyh(1.3), A('fin') + 1.7, .5); add(klik(), A('fin') + 2.85, .5)
exec(_s[_s.index("vo = np.zeros(N)"):].replace("i = int(v_['a'] * SR); vo[i:i + len(x)] += x[:N - i]", "i = int(v_['a'] * SR); x = x[:int((v_['b'] - v_['a']) * SR)]; x[-300:] *= np.linspace(1, 0, 300); vo[i:i + len(x)] += x[:N - i]"))
