"""Звук «Однажды ты просыпаешься»: голос, полёт, колокол, толпа, будильник, своя музыка. python mix.py ВЫХОД.wav"""
_P1 = open('../otjim-1/mix.py').read().split('\n'); _I = next(i for i, l in enumerate(_P1) if l.startswith('# день')); exec('\n'.join(_P1[1:_I]))
D_ = TL['dur']
def iskra(z, g=.10, up=1): [add(tone(f, .6, 6, (1, .35, .12)), z + i * .055, g, (-1) ** i * .5) for i, f in enumerate((1047, 1319, 1568, 2093, 2637)[::up])]
def mel(a, b, g=.14, st=.25, bg=.17, kik=1, tr=1.):   # волшебный марш: челеста, бас, малый барабан
    m = [392, 0, 494, 587, 0, 494, 740, 0, 659, 0, 587, 494, 0, 440, 494, 0, 440, 0, 523, 659, 0, 523, 784, 0, 740, 0, 659, 587, 0, 494, 440, 0]; bs = [98, 0, 0, 98, 0, 0, 147, 0, 82, 0, 0, 82, 0, 0, 123, 0, 110, 0, 0, 110, 0, 0, 131, 0, 73, 0, 0, 73, 0, 0, 98, 0]
    for i, z in enumerate(np.arange(a, b - .1, st)):
        k = i % 32
        if m[k]: add(tone(m[k] * 2 * tr, .5, 7, (1, .28, .10)), z, g * .62, (-1) ** i * .35); add(tone(m[k] * tr, .3, 10, (1, .5, .25)), z, g * .7)
        if bs[k]: add(tone(bs[k] * tr, .36, 6, (1, .55, .3)), z, bg)
        if kik and i % 4 == 0: add(boom(.3, 120, 46), z, bg * 1.7)
        if kik and i % 4 == 2: add(nrm(bp(ns(.08), 1300, 6500) * ex(.08, 40)), z, bg * .55)
        if kik and i % 2: add(nrm(hp(ns(.03), 6500) * ex(.03, 95)), z, bg * .28)
def veter(a, b, g): bed(lambda d: nrm(bp(ns(d), 250, 1800) * (.7 + .3 * np.sin(2 * np.pi * .9 * T(d)))), a, b, g, .15, .2)
def zvonk(z, g=1.): [add(tone(f, 3.4, q, (1, .3)), z, g * a) for f, q, a in ((196, 1.1, .34), (392, 1.4, .30), (466, 1.8, .20), (588, 2.0, .18), (784, 2.6, .16), (1176, 3.6, .10), (1568, 5, .06))]; add(metal(1.6, 900, 3), z, .22 * g); add(boom(1.6, 100, 30), z, .9 * g)
def ryk(d=.5, f=90): t = T(d); return nrm(lp(np.sign(np.sin(2 * np.pi * np.cumsum(f * (1.5 - t / d) * (1 + .25 * np.sin(2 * np.pi * 31 * t))) / SR)) + .5 * ns(d)[:len(t)], 900) * np.sin(np.pi * t / d) ** .5)
# утро и расписание
iskra(.05, .10); add(birds(2.6), .5, .05); mel(.55, A('tren'), .13, .25, .15, 1); [add(whoosh(.5, 300, 2600), wd('v1', 5) + q, .32) for q in (-.1, .35, .85)]
[add(tuk(), wd('v2', i) - .04, .5) for i in (3, 4)]; hit(wd('v2', 5) - .04, .5); add(sting(.9, (147, 156, 220)), wd('v2', 6), .16)
z = A('dos'); add(whoosh(.35, 300, 3000), z, .35); add(ryk(.5, 150), z + .75, .12); z = wd('v3', 5) - .05; add(ryk(.6, 100), z, .4); add(crack(5, .16, 1300), z, .5); add(tuk(), z, .8); add(boing(.6), z + .22, .22)
# правила
z = wd('v4', 2) - .1; add(whoosh(.7, 300, 4500), z, .45); add(tss(.8), z, .2); z = wd('v4', 5) - .05; add(whoosh(.7, 200, 2600), z, .4); iskra(z + .45, .08); add(tone(784, 1.6, 2.4, (1, .4, .2)), wd('v4', 8), .20)
# тренировка
z = A('tren'); veter(z, wd('v5', 3), .30); add(sweep(1500, 260, .95, 2) * np.linspace(.3, 1, int(.95 * SR)), z + .05, .14); [add(whoosh(.3, 400, 3000), z + q, .3) for q in (.1, .5)]; z = wd('v5', 3); hit(z - .06, .7); veter(z, wd('v5', 4), .32); z = wd('v5', 4) + .02; hit(z, 1.1); add(crack(20, .7, 900), z, .8); [add(tone(f, .5, 6, (1, .3)), z + .2 + i * .14, .10) for i, f in enumerate((1568, 1319, 1568, 1319))]; add(boing(.7), z + .1, .2)
z = wd('v5', 5) - .06; tada(z, .28); mel(z, A('pog'), .15, .22, .19, 1); veter(z, A('pog'), .13); add(whoosh(.6, 200, 3500), z - .1, .5)
z = A('mych'); add(whoosh(1.2, 200, 5000), wd('v6', 6) - 1.05, .5); add(tss(1.), z + .3, .16); add(tuk(), wd('v6', 6) + .1, .9); iskra(wd('v6', 6) + .1, .10)
# погоня
z = A('pog'); add(sting(1., (110, 117, 165)), z, .24); mel(z, wd('v8', 5) - .05, .13, .19, .22, 1, .749); veter(z, B('pog'), .26); [add(ryk(.45, 70), z + .1 + i * .28, .16, (-1) ** i * .5) for i in range(3)]; add(whoosh(.7, 200, 4000), wd('v7', 4) - .1, .7); z = wd('v7', 6) + .5; add(whoosh(.45, 100, 1600), z - .3, .8); add(boom(.8, 90, 30), z, .6); z = wd('v7', 8) + .5; bed(lambda d: nrm(bp(ns(d), 300, 6000)), z - .7, z + .7, .5, .3, .5); add(boom(.9, 80, 26), z, .7)
# бросок и колокол
z = A('bros'); veter(z, wd('v8', 5), .2); [add(heart(), q, .7) for q in np.arange(z + .1, wd('v8', 5) - .1, .42)]; [add(blip(740 + 200 * i), wd('v8', k) - .02, .2) for i, k in enumerate((2, 4))]; z = wd('v8', 5) - .05; add(whoosh(.5, 300, 6000), z, .8); add(sweep(300, 1300, .9, .4) * np.linspace(.2, 1, int(.9 * SR)), z + .04, .10); zvonk(z + .95, 1.); zvonk(z + 1.9, .35)
z = A('ura'); tada(z - .05, .26); mel(z, B('ura') - .1, .16, .22, .20, 1, 1.122); add(zal(2.8), z - .3, .34); add(hlop(2.8), z, .22); zvonk(z + .6, .22)
# дома
z = A('bud'); [add(ring()[:int(.32 * SR)], z + i * .44, .34) for i in range(5)]; add(tuk(), wd('v10', 2) + .75, .5); piano_ = lambda q, fs, g=.12: [add(tone(f, 1.8, 2.2, (1, .45, .22)), q + i * .03, g) for i, f in enumerate(fs)]; piano_(wd('v10', 3), (196, 247, 294)); piano_(wd('v10', 4), (165, 196, 247))
z = A('ode'); [add(nrm(bp(ns(.22), 700, 4000) * np.sin(np.pi * T(.22) / .22)), z + .1 + i * .3, .14, (-1) ** i * .4) for i in range(6)]; [add(tone(f, .22, 12, (1, .5)), z + .2 + i * .3, .13) for i, f in enumerate((147, 156, 147, 156, 165, 175))]; z = VO_b = V['v11'] + D_b if (D_b := json.load(open('vo/dur.json'))['v11'] + .25) else 0; add(whoosh(.25, 300, 4000), z - .1, .5); add(pops(1.), z, .5); add(boing(.6), z + .05, .26); add(ryk(.6, 160), z + .5, .22); iskra(z + .1, .10)
z = A('vybor'); mel(z, D_ - .25, .13, .25, .15, 1); [(add(boom(.8, 110, 34), q, .6), add(ding(), q, .18)) for q in (wd('v12', 4) - .05, wd('v12', 8) - .05)]; add(ding(), z + 2.9, .25)
exec(_s[_s.index("vo = np.zeros(N)"):])
