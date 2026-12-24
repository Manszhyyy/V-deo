"""Звук боя: зал, взмахи, удары, падение, замедленный повтор. Всё синтезировано. LIB=... python mix.py OUT.wav"""
import os, sys, numpy as np, soundfile as sf
sys.path.insert(0, os.environ.get('LIB', '/home/user/lemomo-ai/lemo-opuscar')); from core.audio.sfx import SR, bp, lp, hp, noise, norm, whoosh, limit
T1, T2, F = 241 / 30 + .5, 5.6, 30.; D = T1 + T2; n = int(D * SR); t = np.arange(n) / SR; L, R = np.zeros(n), np.zeros(n); rng = np.random.default_rng(7)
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
# зал
base = lp(hp(noise(D), 160), 2600) * .5 + bp(noise(D), 350, 1100) * .9; slow = lp(noise(D), 1.1); slow = slow / np.abs(slow).max(); lvl = .052 * (1 + .6 * slow) * (1 + 1.6 * sm(6.9, 7.6, t) * (1 - sm(T1 - .05, T1 + .1, t))); rep = sm(T1 - .02, T1 + .12, t); room = base * lvl; dull = lp(base, 420) * .16; amb = room * (1 - rep) + dull * rep; d2 = int(.013 * SR); L += amb; R += np.roll(amb, d2)
for a in np.arange(.1, 7., .55): v = voices(1.1, 5, 130, 330, AH if rng.random() > .4 else OO, rng.uniform(-.1, .15)); L[int(a * SR):int(a * SR) + v.shape[1]] += v[0] * .035; R[int(a * SR):int(a * SR) + v.shape[1]] += v[1] * .035
def vput(v, at, g): i = int(at * SR); m = min(v.shape[1], n - i); L[i:i + m] += v[0, :m] * g; R[i:i + m] += v[1, :m] * g
vput(voices(1.0, 34, 120, 300, OO, -.12), 7.42, .30); vput(voices(.62, 40, 140, 380, AH, .15), 7.42, .20)
# бой: (кадр, что, сила, сторона)
for fr, k, v, p in [(20, 'w', .5, 0), (22.5, 'h', .55, -.2), (33, 'w', .8, .1), (84, 'w', .6, .1), (88, 'h', .7, -.1), (120, 'w', .25, .1), (170, 'w', .3, .1), (213, 'w', .6, -.2), (218, 'h', .45, 0), (220, 'w', .9, .1), (222.3, 'H', 1., -.05), (226, 'h', .6, .15), (237.5, 'f', .9, 0)]:
    a = fr / F
    if k == 'w': put(norm(whoosh(.22)), a - .05, .20 * v, p)
    if k == 'h': put(hit(), a, .55 * v, p)
    if k == 'H': put(hit(), a, .95, p); put(fall(), a, .45, p)
    if k == 'f': put(fall(), a, .75, p)
for fr in (6, 28, 41, 52, 63, 104, 131, 152, 188, 207): put(squeak(), fr / F, .035, rng.uniform(-.3, .3))
# повтор: провал в тишину, медленный удар, «ооо»
def rp(u): S = [(0, 213.5), (1.1, 220.4), (2.4, 224.6), (3.8, 231), (5.6, 241)]; return np.interp(u, *zip(*S))
us = np.linspace(0, 5.6, 5601); u_hit = us[np.argmax([rp(u) >= 222.3 for u in us])]; print('удар в повторе на', round(T1 + u_hit, 2), 'с')
q = T(1.0); put(np.sin(2 * np.pi * np.cumsum(95 - 60 * q) / SR) * np.exp(-q / .5) * sm(0, .02, q), T1, .34)
q = T(u_hit); put(bp(noise(u_hit), 120, 700) * (q / u_hit) ** 3 * .5 + np.sin(2 * np.pi * np.cumsum(40 + 60 * (q / u_hit) ** 2) / SR) * (q / u_hit) ** 3 * .5, T1, .32)
for a in np.arange(.35, u_hit - .25, .62): q = T(.3); b = np.sin(2 * np.pi * 48 * q) * np.exp(-q / .06); put(b, T1 + a, .5); put(b, T1 + a + .17, .32)
q = T(2.6); boom = np.sin(2 * np.pi * np.cumsum(34 + 60 * np.exp(-q * 7)) / SR) * np.exp(-q / .75) + lp(noise(2.6), 500) * np.exp(-q / .28) * .9 + bp(noise(2.6), 700, 2600) * np.exp(-q / .05) * .6; put(norm(boom), T1 + u_hit, .95)
low = voices(2.9, 30, 58, 140, OO, -.22); vput(low, T1 + u_hit + .12, .34); vput(voices(2.0, 46, 130, 360, AH, .1), T1 + 3.6, .22); g = sm(T1 + 3.4, T1 + 4.6, t) * .14; L += base * g; R += np.roll(base, d2) * g
x = np.stack([L, R], 1); x *= (1 - sm(D - .35, D, t))[:, None]; x = np.stack([limit(x[:, k] / np.abs(x).max() * 1.25, .92) for k in (0, 1)], 1); sf.write(sys.argv[1], x, SR); print('длина', round(len(x) / SR, 2))
