"""Звук «Тень 1»: голоса, погоня, дождь, сердце и своя музыка. python mix.py ВЫХОД.wav"""
_P1 = open('../otjim-1/mix.py').read().split('\n'); _I = next(i for i, l in enumerate(_P1) if l.startswith('# день')); exec('\n'.join(_P1[1:_I]))
D_ = TL['dur']; BIT = .5
def dojd(a, b, g): bed(lambda d: nrm(bp(ns(d), 900, 7500) * (.8 + .2 * np.sin(2 * np.pi * .3 * T(d)))), a, b, g, .25, .25)
def motor(d, f=70): t = T(d); ph = 2 * np.pi * np.cumsum(f * (1 + .16 * np.sin(2 * np.pi * .55 * t)) * (1 + .12 * t / d)) / SR; return nrm(lp(np.sign(np.sin(ph)) + .6 * np.sin(ph * 2.02) + .5 * ns(d)[:len(t)], 420))
def visg(d=.8): t = T(d); return nrm(bp(np.sin(2 * np.pi * np.cumsum(880 - 260 * t / d + 60 * np.sin(2 * np.pi * 17 * t)) / SR) + .5 * ns(d)[:len(t)], 600, 3000) * np.sin(np.pi * t / d) ** .6)
def steklo(z, g=.5): [add(tone(f, .5, 11, (1, .5, .3)), z + i * .018, g * .22, (-1) ** i * .4) for i, f in enumerate((2600, 3300, 4100, 2900, 5200))]; add(crack(18, .5, 2600), z, g)
def bas(a, b, g=.17, ns_=(55, 55, 65.4, 55, 58.3, 55, 49, 51.9), kik=1):   # напор погони
    for i, z in enumerate(np.arange(a, b - .1, BIT / 2)):
        add(tone(ns_[i % 8], .24, 8, (1, .7, .5, .3)), z, g)
        if kik and i % 4 == 0: add(boom(.35, 125, 44), z, g * 2.4)
        if kik and i % 4 == 2: add(nrm(bp(ns(.08), 1200, 6000) * ex(.08, 42)), z, g * .7)
        if i % 2: add(nrm(hp(ns(.03), 7000) * ex(.03, 100)), z, g * .32)
def piano(z, fs, g=.16): [add(tone(f, 1.8, 2.2, (1, .45, .22, .1)), z + i * .02, g, (-1) ** i * .25) for i, f in enumerate(fs)]
def tema(a, b, g=.13):   # тихая тема монеты
    m = [(0, 330), (.5, 392), (1., 494), (1.75, 440), (2.25, 392), (3., 370)]
    for k in range(int((b - a) / 4) + 1): [add(tone(f, 1.3, 3, (1, .35, .15)), a + k * 4 + d, g, (-1) ** i * .3) for i, (d, f) in enumerate(m) if a + k * 4 + d < b - .3]
# погоня
dojd(0, A('urok'), .10); add(motor(B('avto')), 0, .20); add(motor(B('nazad') - A('nazad'), 82), A('nazad'), .24); bas(0, wd('v2', 11) - .1, .16); z = wd('v1', 6); add(visg(.9), z - .1, .15); add(horn(.8, 220), z + .25, .22); add(whoosh(.4, 200, 3000), z + .15, .5)
add(whoosh(.3, 400, 4000), A('nazad') - .08, .5); steklo(A('nazad') + .2, .5); z = wd('v2', 7) - .1; add(whoosh(.6, 200, 2000), z, .4); z = wd('v2', 10) - .05; add(boom(1.8, 90, 24), z, .9); z = wd('v2', 12) - .05; add(sting(1.4, (110, 117, 165)), z, .26); add(boom(1.5, 70, 22), z, .9)
# дверь
z = A('dver'); [add(tuk(), z + .1 + i * .115, .8) for i in range(3)]; piano(z + .5, (110, 165, 196, 247)); piano(wd('v3', 5), (98, 147, 196, 233)); z = wd('v3', 7); add(ding(), z, .26); [add(tone(f, .8, 5, (1, .4)), z + .06 + i * .07, .09) for i, f in enumerate((988, 1319, 1661))]; piano(wd('v3', 9), (82, 123, 165, 196)); add(thunder(1.8), wd('v3', 9) + .3, .3)
z = A('ushel'); add(motor(2.0, 60) * np.linspace(1, 0, int(2.0 * SR)) ** 1.6, z, .36); tema(z + .1, B('ushel') + .3, .13); z += .95; add(whoosh(.35, 200, 1200), z, .3); add(boom(1.3, 80, 26), z + .2, .8); add(sting(.9, (104, 110)), z + .25, .14)
# уроки
z = A('urok'); bas(z + .1, A('ten'), .11, (55, 55, 55, 65.4, 73.4, 65.4, 55, 49), 1); z = wd('v5', 5); [add(klik(), z + i * .13, .28) for i in range(5)]; z = wd('v5', 7) + .12; add(kass(), z, .3); add(metal(.4, 1500, 9), z, .3); [add(creak(.3, 70 + 9 * i), wd('v5', 8) + .15 + i * .55, .07) for i in range(2)]; [add(puh(.6), wd('v5', 8) + .1 + i * .3, .10) for i in range(4)]
t3 = wd('v5', 11) - .06; [(add(whoosh(.16, 800, 6000), t3 + q - .15, .35), add(tuk(), t3 + q, .7), add(crack(3, .12, 900), t3 + q, .3)) for q in (.10, .52, .94)]
# тень
z = A('ten'); dojd(z, B('ten'), .10); bas(z, wd('v6', 6) - .2, .15); hit(z, .5); add(whoosh(.6, 150, 1500), wd('v6', 6) - .3, .5); z = wd('v6', 9) - .05; hit(z, 1.); add(boom(2., 70, 20), z, 1.); add(braam(41, 1.3), z, .5)
z = A('zakaz'); bed(drone, z, B('zakaz'), .16, .2, .1); add(whoosh(.45, 300, 2500), z, .4); add(tuk(), z + .32, .5); add(nrm(bp(ns(.3), 1500, 7000) * np.sin(np.pi * T(.3) / .3)), wd('v7', 2) - .05, .22); piano(wd('v7', 0), (73, 110, 147)); piano(wd('v7', 4), (69, 104, 139))
# крыша
z = A('krysha'); dojd(z, wd('v8', 2), .22); dojd(wd('v8', 2), B('golos'), .06); add(wind(3.), z, .14); add(thunder(1.8), z + .1, .5); z = wd('v8', 2) - .1; add(klik(), z, .6); add(whoosh(.25, 600, 5000), z, .3); [add(heart(), q, .5) for q in np.arange(z + .3, wd('v8', 10) - .2, .85)]
z = wd('v8', 10) - .1; add(ding(), z + .15, .3); tema(z, A('otec') + .3, .17); piano(z, (110, 165, 220)); add(sweep(120, 700, 1., .3) * np.linspace(0, 1, int(1. * SR)) ** 2, A('otec') - .75, .10)
z = wd('v9', 0) - .1; hit(z, .8); add(boom(2., 64, 20), z, 1.); piano(z, (82, 123, 165, 196, 247), .2); [add(heart(), q, .8) for q in np.arange(A('otec') + .5, B('golos') - .2, .628)]
z = A('golos'); add(crack(12, .25, 2500), z, .25); add(klik(), z, .4); bed(drone, z, B('golos'), .20, .2, .05); z = V['b2']; add(boom(1.6, 80, 22), z, .9); add(sting(1.2, (110, 117, 175)), z, .2); add(nrm(sweep(200, 1600, 1.1, .3) * np.linspace(0, 1, int(1.1 * SR)) ** 2), B('golos') - 1.1, .13)
# вспышки
for q, g in ((A('kolco'), .6), (wd('v10', 4) - .1, .6), (wd('v10', 6) - .06, .85), (wd('v10', 7) - .06, 1.1), (wd('v10', 8) - .06, 1.)): hit(q, g * .7); add(whoosh(.2, 500, 5000), q - .14, g * .5); add(boom(1., 90, 26), q, g)
add(metal(.9, 2400, 6), wd('v10', 6), .2); add(braam(41, 1.6), wd('v10', 7) - .05, .5); add(motor(B('kolco') - wd('v10', 8), 86), wd('v10', 8), .3); add(horn(.7, 220), wd('v10', 10), .16); add(visg(.7), wd('v10', 9), .10)
# выбор
z = A('vybor'); bas(z, D_ - .3, .11, (55, 55, 55, 55, 65.4, 65.4, 49, 49)); [(add(boom(.8, 110, 34), q, .7), add(ding(), q, .16)) for q in (VO_['v11'], wd('v11', 5) - .05)] if 'VO_' in globals() else [(add(boom(.8, 110, 34), q, .7), add(ding(), q, .16)) for q in (V['v11'], wd('v11', 5) - .05)]; add(ding(), z + 2.6, .25); dojd(z, D_, .07); tema(z + 2.6, D_, .12)
exec(_s[_s.index("vo = np.zeros(N)"):])
