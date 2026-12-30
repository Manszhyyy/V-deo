"""Звук «Ключ от Тартара»: голоса + своя музыка и эффекты. python mix.py ВЫХОД.wav (синтез из mif-2, zvezda-2, apa-1)"""
_ISH = open('../mif-2/mix.py').read().split('\n'); _IDX = {k: next(i for i, l in enumerate(_ISH) if l.startswith(k)) for k in ('for n, k in', 'def pech(', 'pech(A(')}
exec('\n'.join(_ISH[:_IDX['for n, k in']])); exec('\n'.join(_ISH[_IDX['def pech(']:_IDX['pech(A(']]))
def klju(z, g=.3): add(ding(), z, g); add(tone(2093, .9, 4, (1, .3)), z + .07, g * .7)
for n, k in (('ban1', 1.), ('ban2', 1.2)):
    a, d = A(n), B(n) - A(n) - .55; last = 0
    for z in np.arange(0, d, .002):
        u = int(14 * (1 - (1 - z / d) ** 2.4) + .5)
        if u != last: last = u; add(knock(.8 * k), a + z, .42); add(whoosh(.10, 500, 2500), a + z, .2)
    hit(a + d, .9); add(crack(26, 1.0, 2400), a + d, .8); add(metal(.8, 2500, 7), a + d, .2)
zhut(0, B('ban1'), .42); trev(0, B('ban1'), .10, .25); domb(A('ban2'), B('ban2'), .15, .14); zhut(A('kartaT'), B('kartaT'), .50); trev(A('kartaT'), B('kartaT'), .13, .25); [add(heart(), A('kartaT') + .5 + k * .8, .5) for k in range(6)]; add(horn(2.0, 55), A('kartaT') + .1, .25); [add(hiss(), A('kartaT') + .4 + k * .7, .2, (-1) ** k * .5) for k in range(3)]; add(boom(1.4, 110, 26), A('kartaT'), .9)
domb(A('kartaK'), B('kartaK'), .15, .15); add(boom(1.2, 130, 30), A('kartaK'), .8); add(buzz(.3), wd('v03', 2), .25); tada(wd('v03', 6), .15)
happy(A('pesok'), B('pesok'), .12, .17); add(birds(2.2), A('pesok') + .1, .08); [add(crack(4, .2, 1800), A('pesok') + .1 + k * .2, .25) for k in range(4)]; klju(wd('v04', 4)); add(pops(.8), wd('v04', 7) + .25, .4)
zhut(A('tartar'), A('otdai') + .5, .36); [add(metal(.5, 420 + 60 * k, 8), A('tartar') + .3 + k * .6, .22) for k in range(4)]; klju(A('tartar') + .1, .25); hit(wd('v05', 7) - .1, .6)
[add(heart(), A('noch') + .3 + k * .62, .5) for k in range(5)]; [add(hiss(.7), wd('v06', 2) + k * .55, .30, (-1) ** k * .6) for k in range(4)]; add(creak(.8, 60), A('noch') + .3, .25); add(sweep(500, 90, .6, 1.), wd('v06', 7), .25)
hit(A('otdai'), .8); bed(rumble, A('otdai'), B('otdai'), .30, .1, .3); [add(heart(), A('otdai') + .7 + k * .8, .5) for k in range(5)]; add(hiss(.9), V['t1'] + 3.3, .3)
z = VO_ = V['v07'] + .15; hit(z, 1.1); add(crack(28, 1.2, 800), z, .9); trev(z, wd('v07', 3) - .1, .22, .125); h_ = wd('v07', 3) - .02; add(whoosh(.35, 300, 4000), h_ - .30, .8); hit(h_, 1.2); add(bong(1.), h_, .9)
add(bong(1.3), A('mig'), .25); add(wind(.8), end('v08'), .15)
trev(A('zmei'), wd('v09', 5), .24, .115); [add(hiss(.4), A('zmei') + .1 + k * .24, .22, (-1) ** k * .6) for k in range(9)]; [(add(boom(.9, 130, 30), wd('v09', k), .9), add(punch(1.), wd('v09', k), .6)) for k in (0, 2, 3)]; add(boom(1.4, 90, 24), wd('v09', 5) + .25, 1.); add(metal(1., 800, 5), wd('v09', 5) + .3, .35)
zhut(A('kteb'), B('kteb'), .44); [add(heart(), A('kteb') + .1 + k * .42, .6) for k in range(6)]; [add(hiss(.6), A('kteb') + k * .4, .28, (-1) ** k * .6) for k in range(6)]; hit(wd('v10', 6) - .05, .6)
pech(A('vopros'), B('spas'), .14); add(boing(.9), end('m1') - .05, .28); klju(wd('v11', 3) + .2, .34)
happy(A('obn'), B('obn'), .15, .15); [add(pops(1 + .15 * k), A('obn') + .3 + k * .3, .22, (-1) ** k * .5) for k in range(7)]; add(metal(.9, 500, 5), A('obn') + .1, .35); tada(wd('v12', 8), .2); add(crowd(1.0), wd('v12', 8), .15)
add(birds(1.6), A('utro'), .08); pech(A('utro'), wd('v13', 4), .10); klju(wd('v13', 4), .3); add(sting(1.1, (220, 233, 311)), wd('v13', 5) + .2, .2); e = end('v13') + .25; [(add(knock(.4), e + k, .95), add(boom(.8, 75, 28), e + k, .9)) for k in (0, .3)]; add(creak(1., 52), e + .7, .4); zhut(e + .4, TL['dur'], .42); hit(e + 1.0, .8); trev(e + 1.0, TL['dur'] - .15, .2, .125)
exec(_s[_s.index("vo = np.zeros(N)"):])
