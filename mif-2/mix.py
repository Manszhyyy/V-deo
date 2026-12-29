"""Звук боя: голоса + своя музыка и эффекты. python mix.py ВЫХОД.wav (синтез из zvezda-2 и apa-1)"""
_z = open('../zvezda-2/mix.py').read(); exec(_z[:_z.index("for n in ('kol1', 'kol2'):")])
def hiss(d=.5): return nrm(bp(ns(d), 3500, 9000) * np.sin(np.pi * T(d) / d))
def bong(k=1.): return nrm(metal(1.6, 190 * k, 3) + .7 * sweep(150 * k, 60, 1.6, 6) * ex(1.6, 4))
for n, k in (('ban1', 1.), ('ban2', 1.2)):
    a, d = A(n), B(n) - A(n) - .55; last = 0
    for z in np.arange(0, d, .002):
        u = int(14 * (1 - (1 - z / d) ** 2.4) + .5)
        if u != last: last = u; add(knock(.8 * k), a + z, .42); add(whoosh(.10, 500, 2500), a + z, .2)
    hit(a + d, .9); add(crack(26, 1.0, 2600), a + d, .8); add(metal(.8, 2500, 7), a + d, .2)
trev(0, B('ban2'), .15, .125); trev(A('kartaT'), B('kartaT'), .20, .15); [add(hiss(), A('kartaT') + .5 + k * .8, .2, (-1) ** k * .5) for k in range(4)]; add(boom(1.4, 110, 26), A('kartaT'), .9)
domb(A('kartaK'), B('kartaK'), .15, .15); add(boom(1.2, 130, 30), A('kartaK'), .8); add(buzz(.3), wd('v03', 2), .25); tada(wd('v03', 5), .15); add(metal(.9, 1500, 5), wd('v03', 8), .2)
zhut(A('tartar'), wd('v04', 6), .42); [add(metal(.5, 420 + 60 * k, 8), A('tartar') + .3 + k * .55, .22) for k in range(3)]; z = wd('v04', 6) - .1; add(whoosh(.5, 200, 3500), z - .15, .7); [add(boom(.8, 80, 30), z + .45 + k * .4, .8) for k in range(4)]; add(horn(1.8, 82), z + .3, .22)
trev(A('udar'), wd('v05', 4) - .1, .22, .125); h_ = wd('v05', 4) - .02; add(whoosh(.35, 300, 4000), h_ - .30, .8); hit(h_, 1.2); add(bong(1.), h_, .9); add(crack(14, .6, 900), h_, .6)
add(bong(1.3), A('mig'), .25); [add(crack(1, .05, 2400), end('v06') + .1 + k * .25, .2) for k in range(3)]; add(wind(.9), end('v06'), .15)
trev(A('zmei'), B('sto'), .24, .115); [add(hiss(.4), A('zmei') + .1 + k * .24, .22, (-1) ** k * .6) for k in range(int((B('sto') - A('zmei')) / .24))]; [(add(boom(.9, 130, 30), wd('v07', k), .9), add(punch(1.), wd('v07', k), .6)) for k in (6, 7, 8)]; hit(wd('v08', 4) - .05, 1.15); bed(rumble, A('sto'), B('sto'), .45, .1, .1)
q = A('kolen'); sad(q + .1, .13); add(boom(1.4, 90, 24), q + .45, 1.); add(metal(1., 800, 5), q + .65, .35); bed(wind, q, B('pod'), .16, .3, .3)
def pech(q0, q1, g=.13):
    for i, z in enumerate(np.arange(q0, q1, .42)): f = (220, 262, 330, 262, 196, 247, 294, 247)[i % 8]; add(tone(f, 1.3, 3, (1, .3, .1)), z, g, (-1) ** i * .25); i % 4 == 0 and add(tone(f / 2, 1.8, 2, (1, .4)), z, g)
pech(A('brat'), B('pod') - .3); add(boom(1.2, 60, 20), wd('k1', 2) + .3, .5)
for k, dt in enumerate((0, .30, .80, 1.10)): z = wd('v10', 5) + dt; add(knock(.35), z, 1.); add(boom(.9, 75, 28), z, 1.); add(crack(8, .4, 700), z, .4)
bed(rumble, A('stuk'), B('fin'), .4, .8, .6); hit(A('fin'), 1.3); add(crack(30, 1.4, 700), A('fin'), .9); add(horn(2.4, 65), A('fin') + .3, .35); trev(A('fin') + .7, TL['dur'] - .2, .24, .125); [add(boom(1., 110, 30), A('fin') + z, .6) for z in (.8, 1.1, 1.3)]
exec(_s[_s.index("vo = np.zeros(N)"):])
