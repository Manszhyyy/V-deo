"""Звук: голоса, зал, шаги, эффекты и своя тихая фоновая мелодия. В кадрах w1 w2 w3 места под песни автора. python mix.py ВЫХОД.wav"""
import os
_P1 = open('../pusto-1/mix.py').read().split('\n'); _I1 = next(i for i, l in enumerate(_P1) if l.startswith("z = wd('n1', 6)")); exec('\n'.join(_P1[:_I1]))
def hlop(d, g=1.): n = int(d * SR); y = np.zeros(n); [y.__setitem__(slice(p, min(n, p + 900)), y[p:min(n, p + 900)] + bp(ns(.03), 900, 5000)[:min(n, p + 900) - p][:900] * np.exp(-np.arange(min(n, p + 900) - p) / 170) * r.uniform(.3, 1)) for p in r.integers(0, max(1, n - 1400), int(d * 70))]; return nrm(y) * g   # аплодисменты
def zal(d): t = T(d); return nrm(crowd(d) * np.minimum(1, t / .5) * np.minimum(1, (d - t) / .4))
def ring(): t = T(.9); return nrm(sum(np.sin(2 * np.pi * f * t) for f in (880, 1108)) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 20 * t))) * np.minimum(1, (.9 - t) / .05))
def kass(): return nrm(np.concatenate([klik(), tone(1568, .5, 6, (1, .4, .2))]))
add(birds(2.6), A('gor') + .1, .07); add(buzz(.35), wd('v1', 7), .28); add(boom(1., 140, 36), wd('v1', 11), .7); add(ding(), wd('v1', 11) + .1, .3)
add(whoosh(.3, 400, 3000), A('prav') - .1, .4); add(klik(), wd('v2', 1) - .1, .7); add(sweep(220, 900, 1.3, .4), wd('v2', 7), .16); add(kass(), wd('v2', 12), .3)
for k in ('1', '2', '3'):
    a, w0, e = A('k' + k), A('w' + k), A('r' + k); hit(a, .7); add(metal(.6, 900, 7), a + .35, .25); add(metal(.6, 1100, 7), a + .70, .25)
    add(boom(1.6, 110, 24), w0, .9); add(hiss(1.6), w0 + .05, .28); add(nrm(lp(ns(.6), 300) * ex(.6, 5)), w0 + .15, .5); add(zal(5.), w0, .13); add(hlop(5.), w0, .09); add(whoosh(.3, 500, 4000), w0 + 3.0, .35); add(boom(1., 150, 40), w0 + 3.1, .6)
    add(kass(), e + .02, .4); add(boom(1., 130, 34), e + .45, .35); add(zal(B('r' + k) - e), e, .11); add(hlop(B('r' + k) - e), e, .11)
[add(klik(), A('w2') + .5 + i * .42, .20, (-1) ** i * .6) for i in range(10)]; add(metal(.3, 2600, 14), V['b1'], .25); [add(ding(), A('r2') + .3 + i * .12, .12) for i in range(5)]; [add(hiss(.7), A('w3') + .2 + i * .9, .20, (-1) ** i * .5) for i in range(5)]; add(stampf(), V['c1'], .5)
a = A('tih'); add(creak(.5, 70), a + .02, .22); [add(shch(.1), a + .15 + i * .45, .26) for i in range(6)]; add(boing(.5), a + 1.15, .22); [add(tone(4200, .05, 60, (1, .3)), a + 1.7 + i * .16, .05) for i in range(6)]
add(kass(), V['p1'], .4); add(sad_ if False else tone(196, .5, 5, (1, .6, .3)), wd('p1', 1), .16)
z = wd('d2', 2) - .05; [add(ring(), z + i * 1.0, .20) for i in range(2)]; [add(nrm(lp(ns(.3), 160)), z + .1 + i * .4, .35) for i in range(4)]
z = V['m1'] - .05; hit(z, 1.1); bed(rumble, z, B('mama'), .5, .05, .2); [add(crack(7, .4, 1700), z + .15 + i * .28, .45, (-1) ** i * .5) for i in range(8)]; [add(metal(.5, 700 + 180 * (i % 4), 9), z + .3 + i * .33, .16, (-1) ** i * .6) for i in range(7)]
[add(pops(1 + .15 * i), A('prod') + .2 + i * .26, .30) for i in range(6)]; [add(knock(1.6), A('prod') + 1.8 + i * .09, .10) for i in range(16)]
z = wd('d3', 7) - .05; hit(z, .8); tada(z, .24); add(zal(TL['dur'] - z), z, .20); add(hlop(TL['dur'] - z), z, .20); add(pops(1.2), end('d3') + .1, .3); add(pops(1.4), end('d3') + .35, .3)
def fon(a, b, g=.17, st=.27, tr=1.):   # своя лёгкая мелодия: щипки, мягкий бас, бочка, щётка; в окнах под песни её нет
    m = [392, 0, 466, 392, 0, 523, 466, 0, 349, 0, 440, 349, 0, 466, 440, 0]; bs = [98, 0, 0, 98, 0, 0, 117, 0, 87, 0, 0, 87, 0, 0, 110, 0]
    for i, z in enumerate(np.arange(a, b - .12, st)):
        k = i % 16
        if m[k]: add(tone(m[k] * tr, .24, 13, (1, .45, .2)), z, g, (-1) ** i * .3)
        if bs[k]: add(tone(bs[k] * tr, .34, 7, (1, .5, .25)), z, g * 1.5)
        if k % 4 == 0: add(boom(.3, 120, 48), z, g * 1.7)
        if k % 4 == 2: add(nrm(hp(ns(.06), 4000) * ex(.06, 60)), z, g * .7)
if not os.environ.get('BEZ_FONA'): fon(A('gor'), A('w1')); fon(A('r1'), A('w2')); fon(A('r2'), A('w3')); fon(A('r3'), B('r3')); fon(A('prod'), B('prod'), .13, .22); fon(wd('d3', 7), TL['dur'] - .2, .20, .24, 1.12)
exec(_s[_s.index("vo = np.zeros(N)"):])
