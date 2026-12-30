"""Звук: голоса, эффекты и своя мелодия (день: бодрая, ночь: тревожная, мама: разгон). python mix.py ВЫХОД.wav"""
import os
_P1 = open('../pusto-1/mix.py').read().split('\n'); _I1 = next(i for i, l in enumerate(_P1) if l.startswith("z = wd('n1', 6)")); exec('\n'.join(_P1[:_I1]))
def hlop(d, g=1.): n = int(d * SR); y = np.zeros(n); [y.__setitem__(slice(p, min(n, p + 900)), y[p:min(n, p + 900)] + bp(ns(.03), 900, 5000)[:min(n, p + 900) - p][:900] * np.exp(-np.arange(min(n, p + 900) - p) / 170) * r.uniform(.3, 1)) for p in r.integers(0, max(1, n - 1400), int(d * 70))]; return nrm(y) * g   # аплодисменты
def zal(d): t = T(d); return nrm(crowd(d) * np.minimum(1, t / .5) * np.minimum(1, (d - t) / .4))
def ring(): t = T(.9); return nrm(sum(np.sin(2 * np.pi * f * t) for f in (880, 1108)) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 20 * t))) * np.minimum(1, (.9 - t) / .05))
def kass(): return nrm(np.concatenate([klik(), tone(1568, .5, 6, (1, .4, .2))]))
def puh(k=1.): return nrm(bp(ns(.16), 300 * k, 1500 * k) * np.sin(np.pi * T(.16) / .16))   # выдох
def tuk(g=1.): return nrm(boom(.4, 150, 60) + .7 * bp(ns(.4), 200, 1400) * ex(.4, 28))
def fon(a, b, g=.17, st=.24, tr=1.):   # бодрая: щипки, бас, бочка, хлопок
    m = [330, 0, 392, 440, 0, 392, 494, 0, 440, 0, 392, 330, 0, 294, 330, 0]; bs = [82, 0, 0, 82, 0, 82, 0, 0, 110, 0, 0, 98, 0, 98, 0, 0]
    for i, z in enumerate(np.arange(a, b - .12, st)):
        k = i % 16
        if m[k]: add(tone(m[k] * tr, .22, 14, (1, .5, .25)), z, g, (-1) ** i * .3)
        if bs[k]: add(tone(bs[k] * tr, .32, 7, (1, .5, .25)), z, g * 1.6)
        if k % 4 == 0: add(boom(.3, 125, 48), z, g * 1.9)
        if k % 4 == 2: add(nrm(bp(ns(.09), 1200, 6000) * ex(.09, 40)), z, g * .8)
        if k % 2: add(nrm(hp(ns(.04), 6000) * ex(.04, 90)), z, g * .35)
def noch(a, b, g=.16, st=.30):   # тревожная: низкий бас и сердце
    for i, z in enumerate(np.arange(a, b - .2, st)): add(tone([62, 62, 65, 62][i // 2 % 4], .34, 6, (1, .6, .4)), z, g * 1.5); (i % 4 == 0) and add(heart(), z, g * 2.2)
# день
fon(A('gor'), A('kredit')); fon(A('kredit'), B('vzyal') - .7, .17, .22, 1.12)
add(birds(2.6), A('gor') + .1, .05); add(buzz(.3), wd('v1', 6), .26); z = wd('v1', 9) - .05; add(boom(1., 140, 36), z, .7); add(ding(), z + .05, .22); [add(puh(), z + .2 + i * .24, .22) for i in range(4)]
for i, k in enumerate((0, 3, 5)): add(whoosh(.24, 400, 4000), max(0, wd('v2', k) - .16), .34)
for i, k in enumerate((2, 4, 7)): add(kass(), wd('v2', k) - .03, .24 + .05 * i); add(boom(.7, 130, 44), wd('v2', k), .3 + .15 * i)
[add(pops(1 + .2 * i), V['v3'] + i * .18, .24) for i in range(3)]; z = wd('v3', 5) - .08; add(whoosh(.3, 300, 3000), z - .1, .3); hit(z, .35); [add(creak(.45, 60 + 8 * i), z + .4 + i * .5, .20) for i in range(5)]; add(crack(9, .5, 1200), wd('v3', 10), .4)
z = A('ya'); [(add(puh(.8), z + t_, .45), add(pops(.8 + .2 * i), z + t_ + .28, .4)) for i, t_ in enumerate((1.15, 1.75, 2.45))]; add(creak(.6, 90), z + 2.5, .25); add(tuk(), z + 3.17, .8); add(boing(.6), z + 3.2, .25)
add(ding(), wd('v5', 3), .28); [add(tone(f, .5, 5, (1, .4)), wd('v5', 3) + .1 + i * .08, .10) for i, f in enumerate((784, 988, 1175, 1568))]; add(boom(.8, 130, 40), wd('v5', 4), .5); add(kass(), wd('v5', 6), .3); add(whoosh(.35, 300, 2500), wd('v5', 8) - .1, .4); add(sting(1.0, (196, 208, 294)), wd('v5', 8), .14)
z = A('vzyal'); tada(z, .20); [add(pops(1 + .1 * i), z + .2 + i * .1, .16) for i in range(4)]; add(tuk(), z + .75, .8); add(sting(1.2, (147, 156, 220)), z + .8, .16)
# ночь
noch(A('noch'), A('mam')); add(wind(3.), A('noch'), .10)
for z in (wd('v7', 2), wd('v7', 2) + .22, wd('v7', 4), wd('v7', 4) + .22, end('v7') + .05, end('v7') + .25): add(tuk(), z, .75)
z = A('dver'); hit(z, 1.); add(crack(16, .8, 1000), z, .8); add(boom(1.6, 110, 26), z, .9); [add(boom(.6, 90, 34), z + .5 + i * .4, .3) for i in range(2)]; add(kass(), wd('k1', 1), .25)
[(add(puh(.8), wd('v8', i) - .06, .35), add(boom(.5, 120, 44), wd('v8', i), .4)) for i in range(3)]; add(tuk(), wd('v8', 3) + .03, .9)
[add(klik(), A('dolg') + .4 + i * .16, .4) for i in range(3)]; add(buzz(.4), A('dolg') + .95, .22)
z = A('kuh'); [add(boom(.7, 100, 34), z + .15 + i * .449, .6) for i in range(4)]; add(horn(2., 65), z + .1, .25); z = wd('v9', 5) - .06; hit(z, 1.); add(ding(), z + .05, .2)
z = A('mam'); bed(rumble, z, B('mam'), .45, .05, .1); add(metal(.9, 2600, 6), z + .32, .22); add(whoosh(.3, 500, 5000), z - .1, .4)
# мама отжимается: каждый толчок слышен, всё быстрее
z = A('pal'); d = B('pal') - z; s = np.arange(0, d - .72, .004); u = np.clip(s / 2.6, 0, 1); u = u * u * (3 - 2 * u); p = 5 * s + 25 * s * u; last = -1
for i in range(1, len(s)):
    if int(p[i] / (2 * np.pi)) != int(p[i - 1] / (2 * np.pi)) and s[i] - last > .055: last = s[i]; add(boom(.22, 150, 60), z + s[i], .42); add(puh(1.2), z + s[i], .16); add(klik(), z + s[i], .12)
fon(z, z + d - .75, .15, .19, 1.12); add(sweep(200, 1500, d - 1.2, .4), z + .45, .10); z = z + d - .7; hit(z, .7); tada(z, .28); add(zal(1.6), z, .16); add(hlop(1.6), z, .16)
z = A('avt'); fon(z, B('avt'), .15, .22, 1.26); [add(tone(f, .5, 5, (1, .3)), z + i * .09, .12) for i, f in enumerate((1047, 1319, 1568, 2093))]
fon(A('tar'), wd('m2', 5) - .15, .13, .24); z = wd('m2', 5) - .05; add(sting(1., (196, 208, 294)), z, .14); z = wd('m2', 7) - .05; [add(metal(.25, 1900 + 90 * (i % 7), 16), z + i * .035 + .1, .22, (-1) ** i * .4) for i in range(26)]; add(tuk(), z + .1, .8)
z = A('fin'); fon(z, TL['dur'] - .15, .36, .24); [add(squeak(.14), z + .2 + i * .285, .10, (-1) ** i * .3) for i in range(11)]; add(pops(1.2), z + .15, .3); add(pops(1.4), z + .4, .3); add(pops(1.6), z + .9, .3); add(tone(196, .4, 6, (1, .6, .3)), z + .02, .15)
exec(_s[_s.index("vo = np.zeros(N)"):])
