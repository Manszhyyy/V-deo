"""Звук для режима real («как в образце»): общий план, медленный крупный план, концовка. LIB=... python mixreal.py OUT.wav"""
import os, sys, numpy as np, soundfile as sf
sys.path.insert(0, os.environ.get('LIB', '/home/user/lemomo-ai/lemo-opuscar')); from core.audio.sfx import SR, bp, lp, hp, noise, norm, whoosh, limit
_n = noise; noise = lambda d: _n(d + .01)[:int(d * SR)]
T1, T2 = 482 / 60, 13.75; D = T1 + T2; n = int(D * SR); n = len(noise(D)); t = np.arange(n) / SR; L, R = np.zeros(n), np.zeros(n); rng = np.random.default_rng(7); at = lambda u: T1 + (u / 1.17 if u < 9.65 * 1.17 else 9.65 + u - 9.65 * 1.17)   # как Ub(x) в main.js
MUS = os.environ.get('MUSIC', '1') == '1'   # MUSIC=1 — Jingle Bells, 0 — только удары, phonk — свой фонк
def put(x, at, g=1., pan=0.): i = max(0, int(at * SR)); x = x[:max(0, n - i)]; L[i:i + len(x)] += x * g * np.cos((pan + 1) * np.pi / 4) * 1.41; R[i:i + len(x)] += x * g * np.sin((pan + 1) * np.pi / 4) * 1.41
T = lambda d: np.arange(int(d * SR)) / SR; sm = lambda a, b, x: (lambda u: u * u * (3 - 2 * u))(np.clip((x - a) / (b - a), 0, 1))
def thud(v=1., lowf=58): q = T(.42); return norm(np.sin(2 * np.pi * np.cumsum(lowf + 130 * np.exp(-q * 32)) / SR) * np.exp(-q / .085) * 1.3 + bp(noise(.42), 160, 900) * np.exp(-q / .040) * 1.0 + bp(noise(.42), 1200, 6500) * np.exp(-q / .055) * .42) * v
def poof(d=.7): q = T(d); return norm(bp(noise(d), 700, 7500) * np.exp(-q / (d * .22)) * sm(0, .012, q) + .4 * lp(noise(d), 500) * np.exp(-q / .12))
def crunch(d=.17): q = T(d); g = np.zeros(len(q)); [g.__setitem__(slice(k, k + 90), g[k:k + 90] + np.hanning(90)[:len(g[k:k + 90])] * rng.uniform(.3, 1)) for k in rng.integers(0, len(q) - 100, 26)]; return norm(bp(noise(d), 1400, 7800) * g * np.hanning(len(q)) ** .5)
def box(f, d=1.1): q = T(d); return (np.sin(2 * np.pi * f * q) + .35 * np.sin(2 * np.pi * f * 3.01 * q) * np.exp(-q * 9) + .14 * np.sin(2 * np.pi * f * 6.2 * q) * np.exp(-q * 22)) * np.exp(-q / (d * .30)) * sm(0, .002, q)
def clang(d=1.6, k=1.): q = T(d); o = sum(a * np.sin(2 * np.pi * f * k * q * (1 + .0004 * np.sin(2 * np.pi * 7 * q)) + p) * np.exp(-q / s) for f, a, s, p in ((296, 1., .42, 0), (311, .7, .40, 1), (742, .85, .30, 2), (1187, .7, .24, .5), (1819, .5, .17, 1.4), (2655, .34, .11, .2), (3890, .22, .07, 2.2))); return norm(o + bp(noise(d), 2500, 9000) * np.exp(-q / .012) * 1.4)
def sleigh(): q = T(.16); return norm(sum(np.sin(2 * np.pi * f * q + f) for f in (5230, 6170, 7420, 8310)) * np.exp(-q / .035) + .5 * hp(noise(.16), 6000) * np.exp(-q / .02))
def voice(f, vow, d): s_ = 2 * ((np.cumsum(f) / SR) % 1) - 1; return sum(bp(s_, a * .86, a * 1.16) * w for a, w in vow)
def oof(d=.42, f0=150): q = T(d); return norm(voice(f0 * (1 + .55 * np.exp(-((q - .06) / .05) ** 2) - .35 * q / d), [(520, 1.), (900, .7), (2300, .12)], d) * sm(0, .02, q) * np.exp(-q / .16))
def giggle(d=.10, f0=520): q = T(d); return norm(voice(f0 * (1 + .25 * np.sin(np.pi * q / d)), [(760, 1.), (1500, .6), (2900, .25)], d) * np.hanning(len(q)))
def tock(): q = T(.12); return norm(np.sin(2 * np.pi * 640 * q) * np.exp(-q / .016) + .6 * np.sin(2 * np.pi * 1130 * q) * np.exp(-q / .010) + bp(noise(.12), 1500, 6000) * np.exp(-q / .012) * .8)
def smack(): q = T(.20); return norm(bp(noise(.20), 900, 5200) * np.exp(-q / .013) + bp(noise(.20), 200, 900) * np.exp(-q / .035) * .7)
KO, UH, UK, UF, UBK = 222.3 / 30, at(2.30), at(4.25), at(10.25), at(14.3); print('нокаут', round(KO, 2), 'крупный план с', round(T1, 2), 'удар', round(UH, 2), 'ответ', round(UK, 2), 'упал', round(UF, 2), 'ведро', round(UBK, 2), 'всего', round(D, 2))
slow = sm(T1 - .02, T1 + .15, t) * (1 - sm(at(11.0), at(11.8), t)); w = bp(noise(D), 180, 900) * .8 + bp(noise(D), 900, 2600) * .18; g = lp(noise(D), .5); g = g / np.abs(g).max(); amb = norm(w) * (.050 + .035 * g) * (1 - .8 * slow) + norm(lp(w, 260)) * .10 * slow; L += amb; R += np.roll(amb, int(.017 * SR))
Bt = .4545; N_ = dict(C=1046.5, D=1174.7, E=1318.5, F=1396.9, G=1568.); t0 = KO - 16 * Bt
if MUS:
    for b, k in ((0, 'E'), (1, 'E'), (2, 'E'), (4, 'E'), (5, 'E'), (6, 'E'), (8, 'E'), (9, 'G'), (10, 'C'), (11.5, 'D'), (12, 'E')): put(box(N_[k]), t0 + b * Bt, .115, .15); put(box(N_[k] / 2, 1.4), t0 + b * Bt, .06, -.2)
if MUS:
    for i in range(31): put(sleigh(), t0 + i * Bt / 2, .050 if i % 2 == 0 else .026, .3 * (-1) ** i)
for a, v, sn in ((22 / 30, .8, 1), (88 / 30, .8, 1)): put(norm(whoosh(.22)), a - .15, .20); put(thud(), a, .72 * v, -.15); put(smack(), a, .36, -.15); put(poof(.45), a, .20, -.2); put(oof(.32, 165), a + .03, .18, -.2)
for a, v in ((1.05, .5), (4.0, .22), (5.7, .28), (7.15, .7)): put(norm(whoosh(.24)), a, .20 * v)
put(thud(1, 44), KO, 1.35, -.05); put(smack(), KO, .5); put(poof(.8), KO, .36); put(clang(.6, 1.35), KO + .01, .14, -.2); put(oof(.5, 135), KO + .05, .28, -.1)
for fr in (6, 14, 28, 41, 52, 63, 75, 104, 118, 131, 152, 170, 188, 207, 214, 232): put(crunch(), fr / 30, .085, rng.uniform(-.35, .35))
# крупный план: гул, сердце, растянутый взмах, тяжёлый удар
q = T(1.0); put(np.sin(2 * np.pi * np.cumsum(95 - 60 * q) / SR) * np.exp(-q / .5) * sm(0, .02, q), T1, .26); d_ = UH - T1; q = T(d_); put(bp(noise(d_), 120, 700) * (q / d_) ** 3 * .5 + np.sin(2 * np.pi * np.cumsum(40 + 60 * (q / d_) ** 2) / SR) * (q / d_) ** 3 * .5, T1, .34)
for a in np.arange(.40, d_ - .25, .70): q = T(.3); b = np.sin(2 * np.pi * 48 * q) * np.exp(-q / .06); put(b, T1 + a, .32); put(b, T1 + a + .19, .20)
q = T(2.4); boom = np.sin(2 * np.pi * np.cumsum(33 + 62 * np.exp(-q * 7)) / SR) * np.exp(-q / .55) + lp(noise(2.4), 500) * np.exp(-q / .28) * .9 + bp(noise(2.4), 700, 2600) * np.exp(-q / .05) * .6; put(norm(boom), UH, .95); put(poof(2.0), UH, .42); put(clang(2.0, .50), UH + .03, .13, .3); put(oof(1.5, 58), UH + .15, .26, .2)
d_ = UK - UH - .7; q = T(d_); put(bp(noise(d_), 100, 520) * np.sin(np.pi * q / d_) ** 2 * (q / d_), UK - d_, .40, .2); q = T(1.6); put(norm(np.sin(2 * np.pi * np.cumsum(40 + 50 * np.exp(-q * 8)) / SR) * np.exp(-q / .38) + lp(noise(1.6), 600) * np.exp(-q / .18) * .8), UK, .62, -.3); put(tock(), UK, .30, -.3); put(oof(1.2, 95), UK + .12, .20, -.3)
put(oof(1.6, 50) * np.linspace(1, .4, int(1.6 * SR)), at(6.6), .15, .1)
for a in np.arange(at(5.4), UF - .4, 1.05): q = T(.3); b = np.sin(2 * np.pi * 46 * q) * np.exp(-q / .06); put(b, a, .24); put(b, a + .24, .14)
put(thud(1, 38), UF, .85, .1); put(poof(1.3), UF, .46, .1); put(crunch(.25), at(9.2), .16, .1); put(crunch(.2), at(11.75), .13, -.2); put(crunch(.2), at(12.3), .13, -.2)
# концовка: шкатулка, подмигивание, ведро
if MUS:
    for i, k in enumerate('GGFDC'): put(box(N_[k], 1.3), at(12.15) + i * .37, .13, .15); put(box(N_[k] / 2, 1.5), at(12.15) + i * .37, .065, -.2)
for i in range(3): put(giggle(.10, 500 + 40 * (i % 2)), at(12.7) + i * .15, .10, .05)
put(box(3136, .5), at(13.3), .07, .3); q = T(.42); put(np.sin(2 * np.pi * np.cumsum(1500 - 900 * q / .42) / SR) * np.sin(np.pi * q / .42) ** .7, UBK - .44, .085)
put(clang(1.1), UBK, .85); put(thud(.6, 70), UBK, .45); put(poof(.5), UBK, .14)
for d_, v in ((.13, .22), (.26, .13), (.39, .07)): put(clang(.5, 1.06), UBK + d_, v)
if os.environ.get('MUSIC') == 'phonk':   # свой фонк: дроп на ударе в челюсть, тишина перед подмигиванием
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from phonk import phonk; P = phonk(D + .01, UH, at(13.15), SR)[:, :n]; fx = np.stack([L, R]); fx = fx / np.abs(fx).max(); g = np.where(t < UH - .05, .95, np.where(t < at(13.15), .55, 1.5)); L, R = P * 1.0 + fx * g
x = np.stack([L, R], 1); x *= (1 - sm(D - .25, D, t))[:, None]; x = np.stack([limit(x[:, k] / np.abs(x).max() * 1.3, .92) for k in (0, 1)], 1); sf.write(sys.argv[1], x, SR); print('длина', round(len(x) / SR, 2))
