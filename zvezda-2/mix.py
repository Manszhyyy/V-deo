"""Звук мультика: голоса + своя музыка и эффекты. python mix.py ВЫХОД.wav (синтез из apa-1/mix.py)"""
import os; _s = open('../apa-1/mix.py').read().replace("os.path.dirname(os.path.abspath(__file__))", "os.path.abspath('../apa-1')"); exec(_s[:_s.index("ruletka(0, A('slom'))")])
def zap(d=.5): t = T(d); return nrm(bp(ns(d), 1500, 9000) * (r.random(int(d * SR) // 240 + 1).repeat(240)[:int(d * SR)] > .45) * np.exp(-t * 4) + .7 * np.sign(np.sin(2 * np.pi * np.cumsum(900 * np.exp(-t * 7) + 90) / SR)) * np.exp(-t * 6))
def thunder(d=1.8): return nrm(lp(ns(d), 260) * ex(d, 2.2) + .7 * bp(ns(d), 400, 4000) * ex(d, 12))
def gulp(k=1.): return nrm(sweep(520 * k, 120 * k, .22, 1.) * ex(.22, 9) + .3 * squelch(.22)[:int(.22 * SR)])
def suck(d=.45): t = T(d); return nrm(bp(ns(d), 300, 2600) * (t / d) ** 2 + .5 * np.sin(2 * np.pi * np.cumsum(180 + 900 * (t / d) ** 2) / SR) * (t / d))
def glot(z, g=.5): add(suck(), z - .30, g * .8); add(gulp(), z + .14, g)
wd = lambda k, i: V[k] + TL['w'][k][i][1]
for n in ('kol1', 'kol2'):
    a, d = A(n), B(n) - A(n) - .45; last = 0
    for z in np.arange(0, d, .002):
        k = int((1 - (1 - z / d) ** 2.6) * 24)
        if k != last: last = k; add(tick(), a + z, .38); add(bp(ns(.03), 900, 4000) * ex(.03, 90), a + z, .2)
    add(boom(1., 130, 30), a + d, .9); tada(a + d, .13)
happy(0, A('kartaS'), .10, .125); happy(A('kartaS'), B('doma'), .10, .15); hit(A('kartaS'), .55); add(suck(.6), wd('v02', 2) + .35, .4); add(gulp(), wd('v02', 2) + .92, .5); [add(gulp(1 + .15 * k), wd('v02', 6) + .15 + k * .22, .32) for k in range(6)]
add(whoosh(.25, 300, 3500), A('kartaG') - .05, .5); add(boom(1.4, 130, 26), A('kartaG') + .2, 1.); [add(zap(.35), wd('v03', 2) + k * .3, .32) for k in range(3)]; [add(tone(2600 + 400 * (k % 2), .07, 30, (1, .2)), wd('v03', 4) + .15 + k * .16, .16) for k in range(6)]
zhut(A('nebo'), B('okno'), .30); trev(A('nebo'), B('okno'), .13, .15); add(boom(1.6, 120, 26), A('nebo') + .3, .8)
[add(tone(1300 + 160 * k, .12, 18, (1, .4)), wd('v05', 2) + k * .07, .15, (-1) ** k * .4) for k in range(8)]; glot(wd('v05', 2) + .5, .4); glot(wd('v05', 4) + .32, .6); [add(gulp(1.1 - .1 * k), wd('v05', 6) + .22 + k * .20, .5) for k in range(5)]; add(sweep(500, 60, .8, 1.), wd('v05', 6) + 1.0, .25)
add(boom(1.2, 110, 26), A('okno') + .1, .6); glot(wd('v06', 4) + .25, .6); glot(wd('v06', 6) + .40, .8); add(metal(.5, 900, 9), wd('v06', 6) + .5, .3); [add(crack(4, .2, 1400), A('okno') + 2.95 + k * .16, .3) for k in range(6)]; add(ding(), wd('v06', 7), .25)
zhut(A('tel'), B('dai'), .34); [add(heart(), A('tel') + .2 + k * .62, .5) for k in range(int((B('tel') - A('tel')) / .62))]; [add(blip(880), wd('v07', 1) + k * .3, .16) for k in range(5)]; add(sting(1., (220, 233, 311)), wd('v07', 6), .18); add(boom(1.6, 100, 24), A('dai'), .8); bed(rumble, A('dai'), B('dai'), .35, .1, .1)
z = wd('v08', 5) - .06; bed(rumble, A('krysha'), z, .28, .3, .05); hit(z + .12, 1.); add(crack(26, 1.0, 900), z + .1, .8); add(thunder(), z + .15, .7); tada(z + .4, .13)
trev(A('boi'), B('esh'), .20, .125); q = A('boi'); [add(zap(.5), wd('v09', 0) + k * .28, .42) for k in range(3)]; glot(wd('v09', 4) + .1, .7); add(sweep(110, 330, .4, 1.), wd('v09', 7), .4); [add(zap(.4), wd('v09', 9) + k * .22, .42) for k in range(4)]; add(sweep(130, 420, .5, 1.), wd('v09', 11), .45); add(boom(1.2, 110, 26), wd('v09', 11), .7); add(boom(1.8, 100, 22), A('esh'), .9); bed(rumble, A('esh'), B('esh'), .25, .1, .2); [add(gulp(.7), A('esh') + 1.2 + k * 1.1, .4) for k in range(3)]
happy(A('udl'), wd('v10', 5), .10, .15); add(pops(), wd('v10', 3), .5); add(ding(), wd('v10', 3) + .05, .25); add(whoosh(.45, 300, 3500), wd('v10', 5), .6); add(thunder(), wd('v10', 5) + .45, 1.); [add(zap(.5), wd('v10', 5) + .5 + k * .3, .35) for k in range(4)]; bed(rumble, A('kush'), B('kush'), .16, .2, .2)
q = A('zar'); add(sweep(80, 1400, 1.5, 1.), q, .34); [add(zap(.3), q + k * .14, .25 + .02 * k) for k in range(10)]; bed(rumble, q, q + 1.5, .5, .8, .02); hit(q + 1.5, 1.25); add(thunder(2.2), q + 1.5, .8)
happy(A('bum') + .4, A('konec'), .13, .125); [add(tone(1200 + 190 * (k % 7), .3, 9, (1, .4)), A('bum') + .4 + k * .11, .10, (-1) ** k * .5) for k in range(14)]; add(ding(), wd('v11', 3), .3); add(boom(1., 120, 30), wd('v11', 6) + .27, .9); add(metal(.6, 700, 8), wd('v11', 6) + .27, .3); tada(wd('v11', 10), .2); add(crowd(1.0), wd('v11', 10), .16)
happy(A('konec'), V['g2'] - .1, .09, .17); add(pops(.7), wd('v12', 8), .5); [add(pops(1 + .2 * k), wd('v12', 8) + .1 * k, .3) for k in range(3)]; add(crack(3, .2, 2500), A('schet') + .05, .3); z = end('g2') + .15; sad(end('g2') - .75, .001); tada(z - .05, .16); hit(z, .6); happy(z + .3, TL['dur'] - .1, .14, .125)
exec(_s[_s.index("vo = np.zeros(N)"):])
