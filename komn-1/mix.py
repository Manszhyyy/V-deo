"""Звук «Комната под школой»: рассказчика нет, три реплики, эффекты и своя музыка. python mix.py ВЫХОД.wav"""
_P1 = open('../otjim-1/mix.py').read().split('\n'); _I = next(i for i, l in enumerate(_P1) if l.startswith('# день')); exec('\n'.join(_P1[1:_I]))
D_ = TL['dur']
def pizz(a, b, m, bs, st=.2, g=.15, kik=0):   # пиццикато: шпионская походка
    for i, z in enumerate(np.arange(a, b - .08, st)):
        k = i % len(m)
        if m[k]: add(tone(m[k], .26, 13, (1, .55, .25, .1)), z, g, (-1) ** i * .3)
        if bs[k % len(bs)]: add(tone(bs[k % len(bs)], .3, 8, (1, .6, .3)), z, g * 1.25)
        if kik and k % 4 == 0: add(boom(.25, 120, 48), z, g * 1.6)
        if kik and k % 4 == 2: add(nrm(bp(ns(.06), 1500, 7000) * ex(.06, 45)), z, g * .55)
        if k % 2: add(nrm(hp(ns(.025), 7000) * ex(.025, 110)), z, g * .25)
SP = [220, 0, 262, 0, 330, 311, 330, 0, 220, 0, 262, 0, 294, 0, 247, 0]; SB = [110, 0, 0, 0, 82, 0, 0, 0]; BO = [330, 392, 440, 0, 494, 440, 392, 0, 440, 494, 587, 0, 494, 0, 440, 392]; BB = [110, 0, 110, 0, 98, 0, 98, 0]
def pop_(z, k=1., g=.45): add(pops(k), z, g)
def scr(d=.14, f=1.): return nrm(bp(ns(d), 900 * f, 4200 * f) * np.sin(np.pi * T(d) / d))
# ручка катится, падает, летит в щель
pizz(.05, 2.0, SP, SB, .2, .13); add(nrm(bp(ns(.55), 1200, 5000) * (np.sin(2 * np.pi * 17 * T(.55)) > 0)), .45, .20); [add(klik(), z, g) for z, g in ((1.30, .5), (1.62, .35))]; add(sweep(1500, 420, .62, 1.6), 1.66, .16); [add(klik(), z, .22) for z in (1.78, 1.92, 2.02)]
add(tuk(), 2.31, .9); add(boing(.6), 2.36, .28); add(klik(), 2.98, .35); add(tone(196, .3, 8, (1, .5)), 3.07, .2); add(tone(262, .4, 6, (1, .5)), 3.22, .2)
# перемотка
n = int(1.0 * SR); tt = np.arange(n) / SR; add(nrm(np.sin(2 * np.pi * np.cumsum(500 + 1700 * np.abs(np.sin(2 * np.pi * 7 * tt)) + 900 * tt) / SR) * .6 + bp(ns(1.0)[:n], 1500, 6000) * .5) * np.minimum(1, (1 - tt) / .1), 3.9, .22); hit(3.93, .6)
# тридцать дней стройки
pizz(4.9, 13.2, BO, BB, .2, .15, 1); [(hit(z, .4), add(ding(), z + .05, .16)) for z in (4.95, 6.65, 8.25, 9.85, 11.45)]; [add(scr(.13, 1.1), z, .30, (-1) ** i * .3) for i, z in enumerate(np.arange(5.05, 6.5, .242))]
pop_(7.0, 1.2); pop_(7.25, .8); [add(tss(.3), z, .10) for z in (7.05,)]; [add(tuk(), z, .5) for z in np.arange(8.32, 9.7, .37)]; pop_(8.45, 1.3, .35); pop_(8.85, .9, .35); pop_(9.1, 1.5, .3); pop_(9.9, .8); pop_(10.05, .6); pop_(10.3, 1.); add(sweep(900, 200, .25, 2), 10.36, .16); add(boing(.7), 10.6, .3); pop_(11.5, 1.6); [add(tone(f, .5, 6, (1, .3)), 11.55 + i * .07, .11) for i, f in enumerate((784, 988, 1175, 1568, 1976))]; pop_(11.9, 1.1); tada(12.35, .24)
# пицца
pizz(13.2, 15.85, SP, SB, .2, .14); [add(nrm(bp(ns(.12), 1800, 6000) * ex(.12, 26)), 13.35 + i * .35, .16) for i in range(3)]; [add(nrm(bp(ns(.22), 700, 3500) * np.linspace(0, 1, int(.22 * SR))[:len(ns(.22))] ** 2), z, .34) for z in (14.5, 14.78)]; add(tone(311, .5, 5, (1, .5, .3)), 14.95, .2); add(tone(294, .6, 5, (1, .5, .3)), 15.15, .2)
# дискотека, наверху всё трясётся
for i, z in enumerate(np.arange(15.9, 18.85, .24)):
    add(boom(.3, 135, 46), z, .62); add(tone((55, 55, 65.4, 73.4)[i // 2 % 4], .2, 9, (1, .8, .6, .4)), z + .12, .34); add(tone((440, 523, 659, 523, 587, 494)[i % 6], .16, 12, (1, .6, .4, .2)), z, .17, .3); add(nrm(hp(ns(.04), 6000) * ex(.04, 80)), z + .12, .2)
[add(metal(.12, 2300 + 90 * (i % 4), 22), 16.75 + i * .075, .13, .2) for i in range(16)]
# тишина, ухо к полу
z = 18.9; add(sweep(500, 60, .35, 3), z, .3); add(tuk(), z + .3, .4); [add(klik(), z + .6 + i * .5, .30 - .1 * (i % 2)) for i in range(6)]; [add(heart(), z + .7 + i * .82, .5) for i in range(3)]; add(nrm(bp(ns(.3), 900, 3000) * np.sin(np.pi * T(.3) / .3)), z + 2.4, .12)
# люк
z = 22.4; add(creak(.7, 60), z, .4); add(sting(1.5, (147, 156, 220, 233)), z + .25, .28); add(boom(1.4, 80, 24), z + .25, .7); [add(klik(), 23.5 + i * .5, .25) for i in range(3)]; add(squeak(.2), 24.02, .12); add(tone(262, .2, 9, (1, .5)), 24.4, .16); add(tone(330, .3, 8, (1, .5)), 24.6, .16)
[add(tuk(), z, .6) for z in (25.42, 25.6)]; bed(drone, 25.4, 26.1, .16, .1, .1); [add(tuk(), z, .4) for z in (26.95, 27.12)]; add(whoosh(.25, 300, 2500), 26.8, .2)
# играют вдвоём, снизу стучат
pizz(27.6, 29.65, BO, BB, .17, .17, 1); [add(blip(700 + 160 * (i % 3)), 27.75 + i * .27, .12, (-1) ** i * .4) for i in range(7)]; pop_(28.6, 1.2, .4); add(ding(), 28.65, .18)
[(add(tuk(), z, 1.), add(boom(.5, 95, 36), z, .8)) for z in (29.7, 30.0, 30.3)]; add(sweep(420, 90, .8, 1.5), 30.6, .14); add(whoosh(.7, 200, 1800), 30.55, .3)
[add(pops(1.4 + .5 * r.random()), z, .10, r.uniform(-.5, .5)) for z in np.arange(31.2, D_ - .2, .19)]; add(squeak(.18), 31.5, .16); add(sting(.8, (196, 208, 294)), 31.55, .16); pizz(33.85, D_ - .2, SP, SB, .2, .16, 1); tada(34.02, .16); add(ding(), 34.05, .2)
exec(_s[_s.index("vo = np.zeros(N)"):])
