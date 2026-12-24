"""Звук мультяшного боя во дворе: птицы, ветер в траве, взмахи, удары, падение волка, звёздочки, замедленный повтор. Всё синтезировано (зал из v2 — в истории git). LIB=... python mix.py OUT.wav"""
import os, sys, numpy as np, soundfile as sf
sys.path.insert(0, os.environ.get('LIB', '/home/user/lemomo-ai/lemo-opuscar')); from core.audio.sfx import SR, bp, lp, hp, noise, norm, whoosh, limit
T1, T2, F = 241 / 30 + .6, 5.6, 30.; D = T1 + T2; n = int(D * SR); t = np.arange(n) / SR; L, R = np.zeros(n), np.zeros(n); rng = np.random.default_rng(7)
def put(x, at, g=1., pan=0.): i = int(at * SR); x = x[:max(0, n - i)]; L[i:i + len(x)] += x * g * np.cos((pan + 1) * np.pi / 4) * 1.41; R[i:i + len(x)] += x * g * np.sin((pan + 1) * np.pi / 4) * 1.41
T = lambda d: np.arange(int(d * SR)) / SR; sm = lambda a, b, x: (lambda u: u * u * (3 - 2 * u))(np.clip((x - a) / (b - a), 0, 1))
def hit(v=1.):   # перчатка: щелчок кожи + глухой удар
    q = T(.34); return norm(bp(noise(.34), 900, 5200) * np.exp(-q / .012) * .9 + bp(noise(.34), 180, 900) * np.exp(-q / .035) * 1.1 + np.sin(2 * np.pi * np.cumsum(62 + 120 * np.exp(-q * 34)) / SR) * np.exp(-q / .075) * 1.25) * v
def fall(): q = T(.7); return norm(np.sin(2 * np.pi * np.cumsum(44 + 70 * np.exp(-q * 20)) / SR) * np.exp(-q / .16) * 1.2 + bp(noise(.7), 90, 700) * np.exp(-q / .09))
def squeak(): q = T(.09); return np.sin(2 * np.pi * np.cumsum(1500 + 900 * q / .09 + 120 * np.sin(q * 400)) / SR) * np.hanning(len(q)) * .5
def voices(d, m, lo, hi, vow, rise=0.):   # толпа голосов на одной гласной
    q = T(d); o = np.zeros((2, len(q)))
    for k in range(m):
        f = rng.uniform(lo, hi); g = f * (1 + rise * q / d + .02 * np.sin(2 * np.pi * rng.uniform(3, 6.5) * q + rng.uniform(0, 6)) + .012 * np.cumsum(rng.standard_normal(len(q))) / np.sqrt(len(q))); p = np.cumsum(g) / SR + rng.uniform(); s = 2 * (p % 1) - 1; s = sum(bp(s, a * .86, a * 1.16) * w for a, w in vow); a0, a1 = rng.uniform(0, .25), rng.uniform(.55, 1); e = sm(a0, a0 + .15, q) * (1 - sm(d * a1 * .8, d * a1, q)); c = rng.uniform(.15, .85); o[0] += s * e * c; o[1] += s * e * (1 - c)
    return o / np.abs(o).max()
AH, OO = [(720, 1.), (1150, .6), (2500, .18)], [(430, 1.), (850, .45), (2300, .06)]
# двор: ветер в листве, птицы
def bell(f, d=.5, v=1.): q = T(d); return (np.sin(2 * np.pi * f * q) + .45 * np.sin(2 * np.pi * f * 2.76 * q) * np.exp(-q * 9) + .2 * np.sin(2 * np.pi * f * 5.4 * q) * np.exp(-q * 18)) * np.exp(-q / (d * .28)) * sm(0, .003, q) * v
def chirp(f0, k):   # птичка: быстрые свисты вверх-вниз
    o = []
    for i in range(k): d = rng.uniform(.045, .085); q = T(d); a = rng.uniform(.12, .35); o += [np.sin(2 * np.pi * np.cumsum(f0 * (1 + a * np.sin(np.pi * q / d * rng.uniform(.7, 1.6)))) / SR) * np.hanning(len(q)), np.zeros(int(rng.uniform(.02, .06) * SR))]
    return np.concatenate(o)
def growl(d, f0=78, up=.5):   # рык/стон волка
    q = T(d); g = f0 * (1 + up * np.sin(np.pi * q / d) + .05 * np.sin(2 * np.pi * 27 * q)); s_ = 2 * ((np.cumsum(g) / SR) % 1) - 1; s_ = s_ * (1 + .5 * np.sin(2 * np.pi * 31 * q)) ; return norm((bp(s_, 260, 620) + .6 * bp(s_, 800, 1300) + .25 * bp(noise(d), 300, 1500)) * np.sin(np.pi * np.clip(q / d, 0, 1)) ** .6)
def yelp(d=.42): q = T(d); f = 330 + 520 * np.exp(-((q - .07) / .06) ** 2) - 260 * q / d; s_ = 2 * ((np.cumsum(f) / SR) % 1) - 1; return norm((bp(s_, 500, 1100) + .7 * bp(s_, 1300, 2400)) * sm(0, .015, q) * np.exp(-q / .17))
base = bp(noise(D), 300, 2400) * .5 + hp(noise(D), 3000) * .22; slow = lp(noise(D), .7); slow = slow / np.abs(slow).max(); rep = sm(T1 - .02, T1 + .12, t); d2 = int(.013 * SR); amb = base * .030 * (1 + .8 * slow) * (1 - .8 * rep) + lp(base, 420) * .10 * rep; L += amb; R += np.roll(amb, d2)
for a, f, k, g, p in [(.25, 3600, 3, .055, -.6), (1.5, 4300, 5, .045, .7), (2.35, 3300, 2, .05, -.4), (3.7, 4700, 6, .04, .5), (4.6, 3500, 4, .05, -.7), (5.7, 4100, 3, .05, .3), (6.5, 3700, 4, .04, -.5)]: put(chirp(f, k), a, g, p)
def vput(v, at, g): i = int(at * SR); m = min(v.shape[1], n - i); L[i:i + m] += v[0, :m] * g; R[i:i + m] += v[1, :m] * g
# бой: (кадр, что, сила, сторона)
for fr, k, v, p in [(20, 'w', .5, 0), (22.5, 'h', .55, -.2), (33, 'w', .8, .1), (84, 'w', .6, .1), (88, 'h', .7, -.1), (120, 'w', .25, .1), (170, 'w', .3, .1), (213, 'w', .6, -.2), (218, 'h', .45, 0), (220, 'w', .9, .1), (222.3, 'H', 1., -.05), (226, 'h', .6, .15), (237.5, 'f', .9, 0)]:
    a = fr / F
    if k == 'w': put(norm(whoosh(.22)), a - .05, .20 * v, p)
    if k == 'h': put(hit(), a, .55 * v, p)
    if k == 'H': put(hit(), a, .95, p); put(fall(), a, .45, p)
    if k == 'f': put(fall(), a, .6, p); put(norm(bp(noise(.5), 1200, 6000) * np.exp(-T(.5) / .10)), a + .02, .16, p)   # рухнул в траву
for fr in (6, 28, 41, 52, 63, 104, 131, 152, 188, 207): put(norm(bp(noise(.13), 1500, 7000) * np.hanning(int(.13 * SR))), fr / F, .05, rng.uniform(-.3, .3))   # шаги по траве
put(growl(.55), .12, .16, -.3); put(yelp(), 22.5 / F + .03, .20, -.2); put(growl(.5, 88, .3), 2.05, .13, -.3); put(yelp(.3), 88 / F + .03, .16, -.2); put(growl(.6, 84, .7), 6.75, .22, -.2); put(yelp(.6), 222.3 / F + .05, .30, -.05)
for i, f in enumerate((1568, 1976, 2349, 1976, 2637, 2349)): put(bell(f, .45), 237.5 / F + .10 + i * .085, .055, (-1) ** i * .5)   # звёздочки
# повтор: провал в тишину, медленный удар, «ооо»
def rp(u): S = [(0, 213.5), (1.1, 220.7), (2.4, 224.9), (3.8, 231.3), (5.6, 241)]; return np.interp(u, *zip(*S))
us = np.linspace(0, 5.6, 5601); u_hit = us[np.argmax([rp(u) >= 222.3 for u in us])]; print('удар в повторе на', round(T1 + u_hit, 2), 'с')
q = T(1.0); put(np.sin(2 * np.pi * np.cumsum(95 - 60 * q) / SR) * np.exp(-q / .5) * sm(0, .02, q), T1, .34)
q = T(u_hit); put(bp(noise(u_hit), 120, 700) * (q / u_hit) ** 3 * .5 + np.sin(2 * np.pi * np.cumsum(40 + 60 * (q / u_hit) ** 2) / SR) * (q / u_hit) ** 3 * .5, T1, .32)
for a in np.arange(.35, u_hit - .25, .62): q = T(.3); b = np.sin(2 * np.pi * 48 * q) * np.exp(-q / .06); put(b, T1 + a, .5); put(b, T1 + a + .17, .32)
q = T(2.6); boom = np.sin(2 * np.pi * np.cumsum(34 + 60 * np.exp(-q * 7)) / SR) * np.exp(-q / .75) + lp(noise(2.6), 500) * np.exp(-q / .28) * .9 + bp(noise(2.6), 700, 2600) * np.exp(-q / .05) * .6; put(norm(boom), T1 + u_hit, .95)
gr = growl(1.7, 46, .25) * np.linspace(1, .3, int(1.7 * SR)); put(gr, T1 + u_hit + .10, .17, -.1)
for i, f in enumerate((1318, 1568, 1976, 1568, 2349, 1976, 2637, 3136)): put(bell(f, .7), T1 + 3.35 + i * .12, .06, (-1) ** i * .55)
for i, f in enumerate((523.3, 659.3, 784, 1046.5)): put(bell(f, 1.3) + .5 * bell(f * 2, 1.3), T1 + 4.45 + i * .11 + (.06 if i == 3 else 0), .13, (i - 1.5) * .25)   # победная звонилка
for a, f, k in ((3.9, 3900, 4), (4.9, 4400, 5)): put(chirp(f, k), T1 + a, .05, .6)
g = sm(T1 + 3.0, T1 + 4.2, t) * .026; L += base * g; R += np.roll(base, d2) * g
x = np.stack([L, R], 1); x *= (1 - sm(D - .35, D, t))[:, None]; x = np.stack([limit(x[:, k] / np.abs(x).max() * 1.25, .92) for k in (0, 1)], 1); sf.write(sys.argv[1], x, SR); print('длина', round(len(x) / SR, 2))
