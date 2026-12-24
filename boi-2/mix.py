"""Звук «Снеговик против Пряника»: ветер, хруст снега, удары, ведро, музыкальная шкатулка (Jingle Bells, 1857 — общественное достояние). Всё синтезировано. LIB=... python mix.py OUT.wav"""
import os, sys, numpy as np, soundfile as sf
sys.path.insert(0, os.environ.get('LIB', '/home/user/lemomo-ai/lemo-opuscar')); from core.audio.sfx import SR, bp, lp, hp, noise, norm, whoosh, limit
F, HIT, UE, UB, T1, T2 = 30., 222.3, 4.7, 6.5, 241 / 30 + .6, 7.5; D = T1 + T2; n = int(D * SR); t = np.arange(n) / SR; L, R = np.zeros(n), np.zeros(n); rng = np.random.default_rng(7)
def put(x, at, g=1., pan=0.): i = max(0, int(at * SR)); x = x[:max(0, n - i)]; L[i:i + len(x)] += x * g * np.cos((pan + 1) * np.pi / 4) * 1.41; R[i:i + len(x)] += x * g * np.sin((pan + 1) * np.pi / 4) * 1.41
T = lambda d: np.arange(int(d * SR)) / SR; sm = lambda a, b, x: (lambda u: u * u * (3 - 2 * u))(np.clip((x - a) / (b - a), 0, 1))
S = [(0, 213.5), (1.1, HIT - 1.6), (2.5, HIT + 3), (3.5, HIT + 9), (UE, 241)]   # как в main.js: rep(u)
def rp(u):
    i = 0
    while i < len(S) - 2 and u > S[i + 1][0]: i += 1
    (a, x), (b, y) = S[i], S[i + 1]; m = lambda k: (lambda p, q: (q[1] - p[1]) / (q[0] - p[0]))(S[max(0, k - 1)], S[min(len(S) - 1, k + 1)]); h = b - a; q = (u - a) / h; return (2 * q ** 3 - 3 * q * q + 1) * x + (q ** 3 - 2 * q * q + q) * h * m(i) + (-2 * q ** 3 + 3 * q * q) * y + (q ** 3 - q * q) * h * m(i + 1)
us = np.linspace(0, UE, 4701); at = lambda f: T1 + us[np.argmax([rp(u) >= f for u in us])]; RH, RF = at(HIT), at(237.5); print('удар в повторе', round(RH, 2), 'падение', round(RF, 2), 'ведро', round(T1 + UB, 2))
def thud(v=1., lowf=58): q = T(.42); return norm(np.sin(2 * np.pi * np.cumsum(lowf + 130 * np.exp(-q * 32)) / SR) * np.exp(-q / .085) * 1.3 + bp(noise(.42), 160, 900) * np.exp(-q / .040) * 1.0 + bp(noise(.42), 1200, 6500) * np.exp(-q / .055) * .42) * v
def poof(d=.7): q = T(d); return norm(bp(noise(d), 700, 7500) * np.exp(-q / (d * .22)) * sm(0, .012, q) + .4 * lp(noise(d), 500) * np.exp(-q / .12))
def crunch(d=.17): q = T(d); g = np.zeros(len(q)); [g.__setitem__(slice(k, k + 90), g[k:k + 90] + np.hanning(90)[:len(g[k:k + 90])] * rng.uniform(.3, 1)) for k in rng.integers(0, len(q) - 100, 26)]; return norm(bp(noise(d), 1400, 7800) * g * np.hanning(len(q)) ** .5)
def box(f, d=1.1): q = T(d); return (np.sin(2 * np.pi * f * q) + .35 * np.sin(2 * np.pi * f * 3.01 * q) * np.exp(-q * 9) + .14 * np.sin(2 * np.pi * f * 6.2 * q) * np.exp(-q * 22)) * np.exp(-q / (d * .30)) * sm(0, .002, q)
def clang(d=1.6, k=1.): q = T(d); o = sum(a * np.sin(2 * np.pi * f * k * q * (1 + .0004 * np.sin(2 * np.pi * 7 * q)) + p) * np.exp(-q / s) for f, a, s, p in ((296, 1., .42, 0), (311, .7, .40, 1), (742, .85, .30, 2), (1187, .7, .24, .5), (1819, .5, .17, 1.4), (2655, .34, .11, .2), (3890, .22, .07, 2.2))); return norm(o + bp(noise(d), 2500, 9000) * np.exp(-q / .012) * 1.4)
def sleigh(): q = T(.16); return norm(sum(np.sin(2 * np.pi * f * q + f) for f in (5230, 6170, 7420, 8310)) * np.exp(-q / .035) + .5 * hp(noise(.16), 6000) * np.exp(-q / .02))
def voice(f, vow, d): s_ = 2 * ((np.cumsum(f) / SR) % 1) - 1; return sum(bp(s_, a * .86, a * 1.16) * w for a, w in vow)
def oof(d=.42, f0=150): q = T(d); return norm(voice(f0 * (1 + .55 * np.exp(-((q - .06) / .05) ** 2) - .35 * q / d), [(520, 1.), (900, .7), (2300, .12)], d) * sm(0, .02, q) * np.exp(-q / .16))
def giggle(d=.10, f0=520): q = T(d); return norm(voice(f0 * (1 + .25 * np.sin(np.pi * q / d)), [(760, 1.), (1500, .6), (2900, .25)], d) * np.hanning(len(q)))
# ветер и лес
w = bp(noise(D), 180, 900) * .8 + bp(noise(D), 900, 2600) * .18; slow = lp(noise(D), .5); slow = slow / np.abs(slow).max(); rep = sm(T1 - .02, T1 + .15, t) * (1 - sm(T1 + 3.4, T1 + 4.3, t)); amb = norm(w) * (.050 + .035 * slow); amb = amb * (1 - .75 * rep) + norm(lp(w, 260)) * .10 * rep; L += amb; R += np.roll(amb, int(.017 * SR))
# шкатулка: припев ровно до нокаута
Bt = .4545; N_ = dict(C=1046.5, D=1174.7, E=1318.5, F=1396.9, G=1568.); t0 = 7.41 - 16 * Bt
for b, k in ((0, 'E'), (1, 'E'), (2, 'E'), (4, 'E'), (5, 'E'), (6, 'E'), (8, 'E'), (9, 'G'), (10, 'C'), (11.5, 'D'), (12, 'E')): put(box(N_[k]), t0 + b * Bt, .115, .15); put(box(N_[k] / 2, 1.4), t0 + b * Bt, .06, -.2)
for i in range(31): put(sleigh(), t0 + i * Bt / 2, .050 if i % 2 == 0 else .026, .3 * (-1) ** i)
# бой
for fr, k, v, p in [(20, 'w', .5, 0), (22.3, 'h', .62, -.2), (33, 'w', .7, .1), (84, 'w', .6, .1), (88, 'h', .72, -.1), (120, 'w', .25, .1), (170, 'w', .3, .1), (213, 'w', .6, -.2), (220, 'w', .9, .1), (HIT, 'H', 1., -.05), (228, 'w', .7, .2), (237.3, 'f', 1., 0)]:
    a = fr / F
    if k == 'w': put(norm(whoosh(.22)), a - .05, .18 * v, p)
    if k == 'h': put(thud(), a, .60 * v, p); put(poof(.45), a, .20 * v, p)
    if k == 'H': put(thud(1, 48), a, 1.5, p); put(poof(1.), a, .38, p); put(clang(.7, 1.35), a + .01, .13, -.2)
    if k == 'f': put(thud(1, 40), a, .75, p); put(poof(1.1), a, .42, p)
put(oof(.35, 170), 22.3 / F + .03, .20, -.2); put(oof(.3, 160), 88 / F + .03, .18, -.2); put(oof(.6, 140), HIT / F + .06, .34, -.1)
for fr in (6, 14, 28, 41, 52, 63, 75, 104, 118, 131, 152, 170, 188, 207, 214): put(crunch(), fr / F, .085, rng.uniform(-.35, .35))
# повтор
q = T(1.0); put(np.sin(2 * np.pi * np.cumsum(95 - 60 * q) / SR) * np.exp(-q / .5) * sm(0, .02, q), T1, .20); uh = RH - T1; q = T(uh); put(bp(noise(uh), 120, 700) * (q / uh) ** 3 * .5 + np.sin(2 * np.pi * np.cumsum(40 + 60 * (q / uh) ** 2) / SR) * (q / uh) ** 3 * .5, T1, .30)
for a in np.arange(.35, uh - .25, .62): q = T(.3); b = np.sin(2 * np.pi * 48 * q) * np.exp(-q / .06); put(b, T1 + a, .32); put(b, T1 + a + .17, .20)
q = T(2.0); boom = np.sin(2 * np.pi * np.cumsum(34 + 60 * np.exp(-q * 7)) / SR) * np.exp(-q / .55) + lp(noise(2.), 500) * np.exp(-q / .25) * .8; put(norm(boom), RH, .80); put(poof(1.8), RH, .42); put(clang(1.8, .55), RH + .02, .13, -.3); g = oof(1.3, 62) * 1.; put(g, RH + .12, .24, -.1); put(thud(1, 38), RF, .62); put(poof(1.2), RF, .34)
# концовка: шкатулка доигрывает, подмигивание, ведро
for i, k in enumerate('GGFDC'): put(box(N_[k], 1.3), T1 + 4.25 + i * .37, .13, .15); put(box(N_[k] / 2, 1.5), T1 + 4.25 + i * .37, .065, -.2)
for i in range(3): put(giggle(.10, 500 + 40 * (i % 2)), T1 + 4.75 + i * .15, .10, .05)
put(box(3136, .5), T1 + 5.70, .07, .3); q = T(.42); put(np.sin(2 * np.pi * np.cumsum(1500 - 900 * q / .42) / SR) * np.sin(np.pi * q / .42) ** .7, T1 + UB - .44, .085, 0)   # свист падения
put(clang(1.5), T1 + UB, .85); put(thud(.6, 70), T1 + UB, .45); put(poof(.5), T1 + UB, .14)
for d_, v in ((.13, .22), (.26, .13), (.39, .07)): put(clang(.5, 1.06), T1 + UB + d_, v)
x = np.stack([L, R], 1); x *= (1 - sm(D - .25, D, t))[:, None]; x = np.stack([limit(x[:, k] / np.abs(x).max() * 1.3, .92) for k in (0, 1)], 1); sf.write(sys.argv[1], x, SR); print('длина', round(len(x) / SR, 2))
