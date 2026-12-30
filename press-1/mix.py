"""Звук пресс-конференции: гул зала, вспышки, удары, смех, темнота. python mix.py ВЫХОД.wav"""
import os
_P1 = open('../pusto-1/mix.py').read().split('\n'); _I1 = next(i for i, l in enumerate(_P1) if l.startswith("z = wd('n1', 6)")); exec('\n'.join(_P1[:_I1]))
def hlop(d, g=1.): n = int(d * SR); y = np.zeros(n); [y.__setitem__(slice(p, min(n, p + 900)), y[p:min(n, p + 900)] + bp(ns(.03), 900, 5000)[:min(n, p + 900) - p][:900] * np.exp(-np.arange(min(n, p + 900) - p) / 170) * r.uniform(.3, 1)) for p in r.integers(0, max(1, n - 1400), int(d * 70))]; return nrm(y) * g   # аплодисменты
def zal(d): t = T(d); return nrm(crowd(d) * np.minimum(1, t / .5) * np.minimum(1, (d - t) / .4))
def ring(): t = T(.9); return nrm(sum(np.sin(2 * np.pi * f * t) for f in (880, 1108)) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 20 * t))) * np.minimum(1, (.9 - t) / .05))
def kass(): return nrm(np.concatenate([klik(), tone(1568, .5, 6, (1, .4, .2))]))
def puh(k=1.): return nrm(bp(ns(.16), 300 * k, 1500 * k) * np.sin(np.pi * T(.16) / .16))   # выдох
def tuk(g=1.): return nrm(boom(.4, 150, 60) + .7 * bp(ns(.4), 200, 1400) * ex(.4, 28))
def shot(): return nrm(np.concatenate([klik(), .5 * hp(ns(.12), 3000) * ex(.12, 30)]))   # затвор
def smeh(d, k=1.):   # смех толпы: много коротких «ха»
    n = int(d * SR); y = np.zeros(n)
    for j in range(16):
        f = r.uniform(130, 330) * k; z = r.uniform(0, .3)
        while z < d - .2:
            L = int(.12 * SR); t = np.arange(L) / SR; s = sum(np.sin(2 * np.pi * f * h * t * (1 - .5 * t)) / h ** .8 for h in range(1, 9)); s = bp(s + .5 * ns(.12)[:L], 500, 2600) * np.sin(np.pi * t / .12) ** .7; i = int(z * SR); y[i:i + L] += s[:n - i] * r.uniform(.4, 1); z += r.uniform(.15, .21)
    return nrm(y) * np.minimum(1, np.arange(n) / SR / .15) * np.minimum(1, (d - np.arange(n) / SR) / .3)
def ooo(d):   # «ооо» зала
    t = T(d); y = sum(np.sin(2 * np.pi * np.cumsum(f * (1 + .10 * np.sin(np.pi * t / d)) * (1 + .006 * np.sin(2 * np.pi * 5 * t + i))) / SR + i * 2.) * (1 + 0 * t) + .6 * np.sin(4 * np.pi * np.cumsum(f * (1 + .10 * np.sin(np.pi * t / d))) / SR + i) + .35 * np.sin(6 * np.pi * np.cumsum(f * (1 + .10 * np.sin(np.pi * t / d))) / SR) for i, f in enumerate(r.uniform(120, 300, 14))); return nrm(lp(y, 1100) + .35 * crowd(d)) * np.minimum(1, t / .15) * np.minimum(1, (d - t) / .4)
def fon(a, b, g=.13, st=.21, tr=1.):   # напор: низкий бас, бочка, хлопок
    bs = [55, 0, 55, 65, 0, 55, 0, 49, 55, 0, 55, 73, 0, 65, 0, 49]
    for i, z in enumerate(np.arange(a, b - .1, st)):
        k = i % 16
        if bs[k]: add(np.tanh(2 * tone(bs[k] * tr, .24, 8, (1, .7, .5, .3))), z, g * 1.2)
        if k % 4 == 0: add(boom(.3, 130, 46), z, g * 2.2)
        if k % 8 == 4: add(nrm(bp(ns(.14), 900, 6000) * ex(.14, 26)), z, g * 1.1)
        if k % 2: add(nrm(hp(ns(.04), 6500) * ex(.04, 90)), z, g * .4)
E_ = A('oborot')
for a, b, g in ((0, A('kto'), .075), (A('kto'), A('voda'), .06), (A('voda'), A('smeh'), .02), (A('smeh'), A('chit'), .05), (A('chemp') + .5, TL['dur'], .08)): add(zal(b - a), a, g)
for a, b, n in ((0, A('q1'), 26), (A('q1'), A('voda'), 30), (A('chemp') + .3, TL['dur'], 30)): [add(shot(), z, r.uniform(.08, .20), r.uniform(-.8, .8)) for z in r.uniform(a, b - .2, n)]
fon(.35, A('i3') + .75); fon(A('q1'), A('voda'), .09); fon(A('smeh'), A('skinul'), .10); fon(A('chemp') + .5, TL['dur'] - .2, .15, .21, 1.12)
add(boom(1.8, 110, 28), .05, .8); add(whoosh(.5, 200, 2500), 0, .3); add(nrm(hp(np.sin(2 * np.pi * 2300 * T(.35)) * ex(.35, 3), 500)), .10, .05)
for k in ('i0', 'i1', 'i2'): z = A(k); add(whoosh(.24, 400, 4000), z - .1, .4); hit(z + .08, .55); add(hlop(1.0), z + .25, .10)
z = A('i3'); add(whoosh(.24, 400, 4000), z - .1, .35); add(tone(196, .5, 6, (1, .6)), z + 1.0, .2); [add(tone(4200, .05, 60, (1, .3)), z + 1.35 + i * .13, .07) for i in range(6)]
z = wd('k1', 3); hit(z - .05, .5); z = A('ooo'); add(ooo(1.5), z - .12, .42)
[add(tone(f, 1.1, 2.2, (1, .5, .3)), A('izv') + i * .28, .08) for i, f in enumerate((440, 415, 392, 349, 330))]
for z in (A('niper') + .10, wd('u2', 2)): add(tuk(), z, 1.); add(boom(1.2, 130, 30), z, .9); [add(metal(.4, 1400 + 300 * i, 10), z + .05 + i * .06, .16, (-1) ** i * .5) for i in range(6)]
add(ooo(1.0), A('niper') + 1.0, .25)
z = A('grab'); [add(metal(.6, 900 + 160 * i, 8), z + .1 + i * .22, .20, (-1) ** i * .5) for i in range(7)]; [add(whoosh(.18, 500, 3000), z + i * .3, .22) for i in range(4)]
z = A('polozh'); add(buzz(.4), z, .2); add(boom(.8, 120, 40), z, .5)
z = A('voda'); add(squelch(.2)[:int(.2 * SR)], z + .12, .3); add(boing(.5), z + .18, .08); [add(tone(4200, .05, 60, (1, .3)), end('n1') + .25 + i * .1, .06) for i in range(3)]
add(smeh(1.9), A('smeh') - .15, .50); add(smeh(1.5, 1.3), A('smeh'), .25)
z = A('slysh'); hit(z, .4); z = A('skinul'); add(klik(), z + .52, .6); [add(tone(f, .6, 5, (1, .4)), z + .56 + i * .09, .22) for i, f in enumerate((988, 1319, 1568))]
z = A('chit'); add(buzz(.18), z + .02, .25); [add(tone(f, .6, 5, (1, .4)), z + .05 + i * .09, .22) for i, f in enumerate((988, 1319, 1568))]; z = wd('k3', 2) - .1; hit(z, .9); add(sting(1.6, (196, 208, 294, 311)), z, .2)
bed(rumble, A('chit') + .6, A('tma'), .35, .4, .05); [(add(heart(), z, .5)) for z in np.arange(A('chit') + .3, A('tma') - .2, .46)]; add(sweep(90, 420, 1.2, .3), E_ + .1, .10)
z = A('tma'); add(klik(), z, 1.); add(sweep(900, 60, .7, 3) * ex(.7, 5), z, .4)
for i, a in enumerate((.40, .80, 1.15, 1.45)): add(tuk(), z + a, 1.); add(boom(1., 150, 36), z + a, .9); add(crack(8, .35, 1300), z + a + .02, .5, (-1) ** i * .4); add(metal(.5, 800 + 200 * i, 8), z + a + .05, .2)
add(squelch(.2)[:int(.2 * SR)], z + 1.85, .25); z = A('chemp'); add(klik(), z, .8); [add(metal(.35, 1500 + 200 * i, 12), z + .1 + i * .12, .12) for i in range(4)]; add(ooo(1.2), end('b7') - .1, .30)
z = A('fin'); tada(z, .26); add(hlop(TL['dur'] - z), z, .22); add(zal(TL['dur'] - z), z, .20); [add(pops(1.2 + .2 * i), z + a, .3) for i, a in enumerate((.15, .4, .9))]
exec(_s[_s.index("vo = np.zeros(N)"):])
