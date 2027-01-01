"""Полная версия: голос vo/full.wav + звуки + музыка → out/mixf.wav"""
src = open('zvuk.py').read(); exec(src[:src.index('[ptica(z, p)')].replace('D = 18.3', 'D = 70.0'))
def golos_(z, g=.1): add(shag(), z, g)
# прятки
for z in (.02, .47, .92): add(pop(1 + .15 * (z > .9)), z, .2, -.3)
[add(shag(), .1 + i * .085, .06, (-1) ** i * .5) for i in range(15)]; [ptica(z, p) for z, p in ((.3, -.6), (4.0, .6), (6.6, -.5), (12.3, .5), (14.9, -.5), (17.9, .5), (43.7, .5), (49.2, -.5), (56.2, .5), (66.2, -.5), (67.6, .5))]
add(vzh(.22, 400, 3500), 1.32, .2); add(boing(.3, 320), 2.9, .1); add(vzh(.3, 400, 3000), 3.6, .16, .3); add(boing(.4, 200), 4.0, .2, .2); [add(zv(1400 + 120 * i, .3, 14), 6.0 + i * .12, .05, -.5) for i in range(3)]
for i in range(4): z = 6.46 + i / 2.35; z < 8.0 and (add(boing(.3, 260), z + .02, .16), add(shag(), z, .24))
add(bum(.5, 120, 45), 8.17, .32); add(bum(.9, 90, 32, 4), 9.1, .6); add(vzh(.7, 200, 1500), 9.07, .28); [add(fo(nrm(sw(160 + 300 * T(.12) / .12) * env(.12, 20))), 9.3 + .09 * i, .08, r.uniform(-.6, .6)) for i in range(8)]; add(boing(.4, 180), 9.64, .22, .4)
shlep = nrm(bp(ns(.12), 500, 3500) * env(.12, 40, .001)); add(shlep, 10.78, .38); add(zv(1568, .5, 8), 10.84, .1)
add(bum(.25, 190, 70, 14), 12.72, .6); add(shlep, 12.72, .25); add(vzh(.4, 400, 3000), 12.74, .2, .2); add(bum(.3, 120, 50, 9), 13.15, .3, .4); t = T(1.0); add(nrm(bp(ns(1.0), 500, 2600) * np.sin(pi * t) ** .6), 13.36, .12); [add(zv(f, .5, 7), 13.38 + i * .08, .10) for i, f in enumerate((784, 988, 1175, 1568))]
add(shag(), 14.5, .2); add(vzh(.25, 300, 2000), 14.45, .2); add(bum(.5, 130, 50), 15.28, .32); add(bum(.5, 130, 50), 16.42, .32); [add(nrm(bp(ns(.09), 1500, 6000) * np.sin(pi * np.linspace(0, 1, int(.09 * SR)))), 15.42 + .07 * i, .05, .3 + .05 * i) for i in range(9)]
add(pop(1.2), 18.62, .2, .3); add(bum(.9, 100, 34, 4), 19.82, .7); add(bum(.5, 120, 45), 20.56, .4)
add(pop(1.), 21.1, .2, .2); add(shag(), 22.3, .3); add(bum(.2, 160, 70, 14), 22.34, .3); [add(shag(), 22.95 + i * .285, .13, .2 + .15 * i) for i in range(4)]
t = T(1.4); add(fo(nrm(bp(ns(1.4), 250, 900) * np.sin(pi * t / 1.4) ** 2)), 24.0, .12); add(nrm(bp(ns(.5), 2500, 7000) * np.abs(np.sin(T(.5) * 22)) * env(.5, 3)), 25.05, .06)
[add(shag(), 26.6 + i * .31, .14) for i in range(5)]; add(pop(1.), 27.08, .2, .3); add(bum(.6, 130, 38, 6), 28.95, .8); add(shlep, 28.95, .35); [add(zv(f, .6, 5), 29.74 + i * .2, .09) for i, f in enumerate((330, 311, 294))]
for i, z in enumerate((31.68, 32.02, 32.35)): add(nrm(bp(ns(.05), 2000, 7000) * env(.05, 60, .001)), z, .12, (-.3, .3, -.5)[i]); add(fo(nrm(np.sin(2 * pi * 120 * T(.5)) * np.sin(pi * T(.5) / .5))), z, .05)
def sverchok(a, b): [add(nrm(np.sin(2 * pi * 4300 * T(.16)) * (np.sin(2 * pi * 32 * T(.16)) > 0) * np.sin(pi * T(.16) / .16)), z + .05 * r.random(), .018, (-1) ** i * .5) for i, z in enumerate(np.arange(a, b, .46))]
sverchok(31.4, 33.7); sverchok(38.4, 43.2)
for q in (.55, 2.0, 2.25, 3.3, 3.5, 3.65, 3.8, 3.95): add(vzh(.14, 400, 2500), 33.72 + q, .16); add(pop(.8 + .3 * r.random()), 33.78 + q, .15, r.uniform(-.6, .6))
[add(shag(), 38.5 + i * .29, .12) for i in range(3)]; t = T(2.6); add(fo(nrm(bp(ns(2.6), 200, 700) * np.sin(pi * t / 2.6) ** 2)), 39.3, .10)
t = T(1.8); add(fo(nrm(np.tanh(3 * sw(48 + 22 * t / 1.8)) * np.minimum(1, t * 6) * np.linspace(1, .25, len(t)))), 43.55, .13, .3)
for i in range(7): add(pop(1.9 + .25 * (i % 3)), 45.3 + i * .17, .05, r.uniform(-.5, .5))
for i, z in enumerate((46.9, 47.27, 47.65)): add(boing(.28, 220 + 60 * i), z, .2); add(zv((523, 659, 440)[i], .8, 4), z, .1)
add(bum(1.2, 80, 32, 3), 48.6, .5); add(vzh(.8, 250, 1800), 48.3, .2); [add(shag(), 49.0 + i * .449, .10) for i in range(6)]; t = T(3.); add(fo(nrm(bp(ns(3.), 220, 800) * np.sin(pi * t / 3) ** 2)), 49.0, .08)
for i in range(3): add(zv(1400 + 120 * i, .4, 10), 52.75 + i * .12, .05, -.5)
for z in (53.77, 54.34, 55.16): add(pop(1.1), z, .18, -.3)
for i, q in enumerate((.05, .95, .45, .7, 2.35)): add(vzh(.2, 400, 3000), 55.95 + q, .16, (-.5, .5, -.3, .3, 0)[i]); add(boing(.25, 240 + 30 * i), 56.1 + q, .12)
add(bum(.6, 120, 40), 59.62, .5); [add(shag(), 61.1 + i * .13, .14, -.2) for i in range(7)]; add(boing(.35, 210), 62.5, .2, .3); add(boing(.35, 250), 62.85, .2, .3)
add(zv(1568, 1.4, 3), 64.6, .07); add(vzh(.3, 400, 4000), 65.8, .22); add(pop(.9), 66.05, .24); add(pop(1.3), 67.15, .24); t = T(2.5); add(nrm(bp(ns(2.5), 500, 2400) * np.sin(pi * t / 2.5)), 66.1, .05)
# музыка: укулеле → пусто и грустно → снова вместе
B = 60 / 112; F = lambda n: 440 * 2 ** ((n - 69) / 12)
def uk(f, d=.5): t = T(d); return fo(nrm(sum(a * np.sin(2 * pi * f * m * t) * np.exp(-t * (6 + 3 * m)) for m, a in ((1, 1), (2, .6), (3, .35), (4, .2), (5, .1))) * np.minimum(1, t / .002)))
def pia(f, d=2.2): t = T(d); return fo(nrm(sum(a * np.sin(2 * pi * f * m * t) * np.exp(-t * (1.2 + m * .8)) for m, a in ((1, 1), (2, .4), (3, .18), (4, .08))) * np.minimum(1, t / .008)), .15)
def strun(f, d): t = T(d); return fo(nrm(sum(np.sin(2 * pi * f * m * t * (1 + .0006 * np.sin(2 * pi * 5 * t))) / m ** 1.4 for m in range(1, 7)) * np.sin(pi * np.clip(t / d, 0, 1)) ** .6), .2)
m = lambda x, z, g, p=0.: add(x, z, g, p, MU); hat = nrm(bp(ns(.04), 6000, 12000) * env(.04, 90, .001)); kik = bum(.22, 120, 48, 12); sn = nrm(bp(ns(.14), 900, 6000) * env(.14, 28, .001)); AK = ((60, 64, 67, 72), (55, 62, 67, 71), (57, 64, 69, 72), (53, 60, 69, 72)); ME = (76, 79, 0, 84, 0, 83, 79, 0, 74, 79, 0, 83, 0, 79, 76, 0, 76, 79, 0, 84, 0, 88, 84, 0, 81, 79, 77, 0, 76, 0, 74, 0)
def ves(a, b, g=1., big=0, st=()):
    for i, z in enumerate(np.arange(a, b - .1, B / 2)):
        if any(x < z < y for x, y in st): continue
        q = AK[i // 8 % 4]; up = i % 2; [m(uk(F(n)), z + j * .012, (.085 if up else .12) * g, (j - 1.5) * .25) for j, n in enumerate(q[::-1] if up else q)]; n = ME[i % 32]; n and m(zv(F(n + 12), .6, 6), z, .07 * g, .3 * (-1) ** i); i % 4 == 0 and (m(uk(F(q[0] - 12), .6), z, .25 * g), m(kik, z, .28 * g)); m(hat, z, (.03 if up else .015) * g); big and i % 4 == 2 and m(sn, z, .10 * g); big and i % 8 == 0 and [m(strun(F(n), B * 4.2), z, .05, (j - 1) * .5) for j, n in enumerate(q[1:])]
ves(0, 28.8, st=((15.2, 17.4), (19.7, 21.0), (23.5, 26.3)))
def tih(a, b, AK_, st): [m(pia(F(n)), z + j * .22, .17, (j - 1.5) * .25) for i, z in enumerate(np.arange(a, b - .3, st)) for j, n in enumerate(AK_[i % len(AK_)]) if z + j * .22 < b]
[m(pia(F(n), 1.6), 23.95 + i * .38, .14) for i, n in enumerate((72, 71, 67, 64, 62))]; tih(31.4, 33.6, ((57, 64, 69, 72),), 2.2); tih(38.6, 48.4, ((57, 64, 69, 76), (53, 60, 69, 72), (60, 64, 67, 76), (55, 62, 67, 71)), 2.25); tih(48.9, 53.2, ((53, 60, 65, 69), (55, 62, 67, 71)), 2.1)
for i, z in enumerate((53.77, 54.37, 55.2)): m(kik, z, .3); m(strun(F(55), .5), z, .06)
ves(56.0, 63.3, 1.05, 1, st=((60.9, 61.0),)); tih(63.45, 65.9, ((65, 69, 72, 77), (67, 71, 74, 79)), 1.25); ves(65.95, 69.2, 1.1, 1); [m(pia(F(n), 1.2), 69.0 + j * .04, .12) for j, n in enumerate((48, 60, 64, 67, 72, 76))]
v, sr = sf.read('vo/full.wav'); v = v if v.ndim == 1 else v.mean(1); v = np.interp(np.arange(int(len(v) * SR / sr)) * sr / SR, np.arange(len(v)), v); vo = np.zeros(N); vo[:len(v)] = v[:N]; vo = np.tanh(vo / np.sqrt((v[np.abs(v) > .02] ** 2).mean()) * .19) / 1.05
e = np.sqrt(np.convolve(vo ** 2, np.ones(7200) / 7200, 'same')); rms = lambda x: np.sqrt((x ** 2).mean()); MU *= .050 / rms(MU); M = np.tanh((X * .6 * (1 - .25 * np.clip(e / .09, 0, 1))[:, None] + MU * (1 - .45 * np.clip(e / .09, 0, 1))[:, None] + vo[:, None] * 1.25) * 1.05); f = int(.4 * SR); M[-f:] *= np.linspace(1, 0, f)[:, None]; sf.write('out/mixf.wav', M, SR); print('ok', round(float(np.abs(M).max()), 2), 'голос', round(rms(vo), 3), 'музыка', round(rms(MU), 3), 'звуки', round(rms(X * .6), 3))
