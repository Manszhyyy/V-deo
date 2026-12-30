"""Звук «Пустая банка 2»: голос + своя музыка и эффекты. python mix.py ВЫХОД.wav (инструменты из pusto-1/mix.py)"""
_P1 = open('../pusto-1/mix.py').read().split('\n'); _I1 = next(i for i, l in enumerate(_P1) if l.startswith("z = wd('n1', 6)")); _I2 = next(i for i, l in enumerate(_P1) if l.startswith('def pulse(')); exec('\n'.join(_P1[:_I1])); exec('\n'.join(_P1[_I2:_I2 + 4]))
def bzz(d=.6): t = T(d); return nrm(bp(np.sign(np.sin(2 * np.pi * np.cumsum(190 + 24 * np.sin(2 * np.pi * 5 * t)) / SR)), 150, 1500) * np.sin(np.pi * t / d) ** .5)
def blesk(z, g=.2): [add(tone(f, .7, 5, (1, .3)), z + k * .045, g, (-1) ** k * .4) for k, f in enumerate((1319, 1568, 1976, 2637))]
def vshl(d=.35): t = T(d); return nrm(np.sin(2 * np.pi * np.cumsum(620 + 220 * np.sin(np.pi * t / d) - 260 * t / d) / SR) * np.sin(np.pi * t / d) ** .6 * (.8 + .2 * np.sin(2 * np.pi * 11 * t)))   # всхлип малыша
def pech2(q0, q1, g=.13): [add(tone((220, 262, 330, 262, 196, 247, 294, 247)[i % 8], 1.3, 3, (1, .3, .1)), z, g, (-1) ** i * .25) for i, z in enumerate(np.arange(q0, q1, .34))]
a = A('fon'); [add(bp(ns(.05), 2000, 8000) * ex(.05, 50), a + k * .11, .22) for k in range(6)]; add(klik(), wd('p1', 1) + .2, .8); add(sweep(700, 60, .6, 3) * ex(.6, 5), wd('p1', 1) + .2, .4); hit(wd('p1', 3), .7); add(dyh(1.1), wd('p1', 3), .5); [add(heart(), a + .1 + k * .42, .6) for k in range(5)]
P_ = [wd('p2', 3), wd('p2', 4), B('kol')]; ka = A('kol')
def kof2(t):
    if t < P_[0] - .06: return 11 * (1 - (1 - np.clip((t - ka) / (P_[0] - .06 - ka), 0, 1)) ** 1.9)
    if t < P_[1] - .06: return 11 + sm((t - P_[1] + .30) / .24)
    return 12 + sm((t - P_[2] + .32) / .32)
koleso(kof2, ka, P_[2] + .01, .40); [stop_(z - .05, .45) for z in P_[:2]]; add(sweep(180, 1100, 1.0, .2) * np.linspace(0, 1, SR) ** 2, P_[2] - 1.0, .16); stop_(P_[2], 1.1); trev(ka, P_[2] - .1, .16, .125)
z = wd('p3', 1); add(boing(.9), z - .05, .30); [add(bzz(.5), z + .1 + k * .6, .09, (-1) ** k * .4) for k in range(2)]
a = A('nol'); add(nrm(np.concatenate([tone(f, .28, 6, (1, .7, .5, .35)) for f in (294, 277, 262)])), a + .55, .20); add(blip(220, .3), wd('p4', 2), .3); bed(drone, A('nol'), A('lam'), .32, .2, .1); [add(bzz(.5), a + k * .8, .07, (-1) ** k * .4) for k in range(7)]
z = wd('p5', 4) - .05; [add(crack(3, .2, 1300), A('ruk') + .1 + k * .22, .35, .5) for k in range(6)]; add(sweep(120, 420, 1.0, 1.), z - 1.0, .22); blesk(z, .26); add(boom(1.0, 160, 40), z, .9); add(hiss(.9), z + .1, .55); add(hiss(1.1), A('isch'), .5); add(nrm(skrip(.7)), z + .05, .30)
pulse(A('boit'), A('vid'), .18); [shag(A('boit') + .1 + k * .28, .5) for k in range(6)]
z = wd('p8', 4) - .1; [add(zap(.14), A('mol') + .1 + k * .3, .16) for k in range(4)]; add(whoosh(.25, 300, 3500), z - .22, .6); add(thunder(1.2), z + .05, .8); [add(zap(.35), z + .05 + k * .16, .42) for k in range(3)]
[(add(klik(), wd('p9', k), .8), add(boom(.8, 140, 40), wd('p9', k), .7), add(tone((523, 659, 784)[k], .6, 5, (1, .5, .3, .2)), wd('p9', k), .22), add(zap(.25), wd('p9', k), .3)) for k in range(3)]; tada(wd('p9', 3), .22); add(boom(1.2, 130, 30), wd('p9', 3), .8)
a = A('vid'); add(boom(1.4, 70, 22), a, .7); add(sweep(120, 1300, 1.0, 1.), a + .45, .20); add(hiss(1.1), a + .45, .4); add(pops(1.4), B('vid') - .12, .5)
pech2(A('mal') - .1, A('cher') - .3, .15); [add(vshl(.34 + .06 * (k % 2)), A('mal') + .15 + k * .62, .16, (-1) ** k * .2) for k in range(3)]
z = wd('p12', 3) - .1; add(whoosh(.35, 300, 2500), z, .5); blesk(z + .15, .22); [add(pops(1 + .15 * k), z + .25 + k * .13, .22, (-1) ** k * .5) for k in range(5)]
a = A('cher'); z = wd('p13', 4) - .05; add(sweep(900, 50, .7, 1.), a - .05, .32); bed(drone, a, TL['dur'], .50, .2, .4); bed(rumble, a, TL['dur'], .30, .3, .5)
for k, dt in enumerate((0, .45, .85)): add(boom(1.4, 100, 22), z + dt, 1.1); add(crack(9 + 4 * k, .5, 2200), z + dt, .7); add(metal(.8, 420 + 40 * k, 6), z + dt, .35); add(knock(.35), z + dt, .8)
[add(metal(.3, 900 + 130 * (k % 4), 12), a + .2 + k * .19, .08, (-1) ** k * .5) for k in range(12)]; hit(A('fin'), 1.); add(dyh(1.8), A('fin') + .3, .6); trev(A('fin') + .7, TL['dur'] - .2, .16, .125); add(pops(1.2), A('fin') + .85, .4); add(ding(), A('fin') + 1.05, .2)
exec(_s[_s.index("vo = np.zeros(N)"):])
