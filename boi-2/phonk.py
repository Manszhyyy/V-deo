"""Свой фонк для боёв (мелодия и звуки — свои, всё синтезировано): тихое грустное вступление без баса → дроп ровно на ударе → резкая тишина.
from phonk import phonk;  phonk(длина, дроп, стоп, SR) → (2, n)"""
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
def phonk(D, drop, stop, SR=48000, bpm=115., seed=3):
    n = int(D * SR); rng = np.random.default_rng(seed); T = lambda d: np.arange(int(d * SR)) / SR; f = lambda x, lo, hi, o=2: sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x); lo_ = lambda x, c, o=2: sosfilt(butter(o, c, 'low', fs=SR, output='sos'), x); hi_ = lambda x, c, o=2: sosfilt(butter(o, c, 'high', fs=SR, output='sos'), x); ny = lambda d: rng.standard_normal(int(d * SR)); E8 = 60 / bpm / 2; BAR = 8 * E8; mid = lambda m: 440 * 2 ** ((m - 69) / 12); X = {k: np.zeros((2, n)) for k in ('pad', 'mel', 'bass', 'kick', 'clap', 'hat', 'bell', 'fx')}
    def put(b, x, t, g=1., p=0.):
        i = int(t * SR)
        if i < 0: x = x[-i:]; i = 0
        x = x[:max(0, n - i)]; X[b][0, i:i + len(x)] += x * g * np.cos((p + 1) * np.pi / 4) * 1.41; X[b][1, i:i + len(x)] += x * g * np.sin((p + 1) * np.pi / 4) * 1.41
    # ---------- вступление: струнный пэд (соль-диез минор) и редкие ноты пианино
    CH = [(44, 56, 59, 63), (40, 56, 59, 64), (47, 54, 59, 63), (42, 54, 58, 61)]; nb = int(np.ceil(drop / BAR)) + 1
    for b in range(-nb, 0):
        t0 = drop + b * BAR; ch = CH[b % 4]; d = BAR * 1.35; q = T(d); env = np.clip(q / .55, 0, 1) ** 1.3 * np.clip((d - q) / .75, 0, 1)
        for j, m in enumerate(ch[1:]):
            for det in (-.09, .0, .08): fr = mid(m + det) * (1 + .0022 * np.sin(2 * np.pi * 5.1 * q + j)); ph = np.cumsum(fr) / SR + rng.random(); put('pad', lo_(2 * (ph % 1) - 1, 1500) * env, t0, .050, (j - 1) * .5 + det * 3)
        for s, m, v in (((0, ch[3] + 12, 1.), (3, ch[2] + 12, .7), (4, ch[1] + 12, .8), (6, ch[2] + 12, .6)) if b % 2 == 0 else ((0, ch[2] + 12, .9), (2, ch[3] + 12, .7), (5, ch[3] + 14 if b % 4 == 1 else ch[1] + 12, .75))): q = T(1.9); fr = mid(m); put('mel', (np.sin(2 * np.pi * fr * q) + .42 * np.sin(2 * np.pi * 2.002 * fr * q) * np.exp(-q * 3) + .16 * np.sin(2 * np.pi * 3.01 * fr * q) * np.exp(-q * 6)) * np.exp(-q / .62) * np.clip(q / .004, 0, 1), t0 + s * E8, .13 * v, .25 * (-1) ** s)
    cut = drop - 2 * E8 * .92; t = np.arange(n) / SR   # перед дропом всё замирает
    for k in ('pad', 'mel'): X[k] *= np.clip((cut + .16 - t) / .16, 0, 1)
    q = T(1.6); put('fx', f(ny(1.6), 500, 7000) * (q / 1.6) ** 3.2, drop - 1.6, .16); q = T(.42); put('fx', np.sin(2 * np.pi * np.cumsum(190 * np.exp(-q * 1.2)) / SR) * np.exp(-q / .2), cut, .35)
    # ---------- дроп
    kk = [0, 3, 6, 10]; nt = [32, 32, 35, 30]; step = 0; steps = int((stop - drop) / E8) + 1   # ноты 808
    def kick(): q = T(.30); return np.tanh(2.4 * np.sin(2 * np.pi * np.cumsum(47 + 230 * np.exp(-q * 42)) / SR) * np.exp(-q / .10)) + .35 * hi_(ny(.30), 2500) * np.exp(-q / .004)
    def clap(): q = T(.30); e = sum(np.where(q >= a, np.exp(-(q - a) / .009), 0) for a in (0, .011, .022)) + np.where(q >= .03, np.exp(-(q - .03) / .085), 0); return f(ny(.30), 900, 7200) * e
    def hat(o): q = T(.12); return hi_(ny(.12), 7600) * np.exp(-q / (.035 if o else .013))
    def cow(m, d=.34): q = T(d); a = mid(m); s = np.sign(np.sin(2 * np.pi * a * q)) + np.sign(np.sin(2 * np.pi * a * 1.504 * q)); return np.tanh(1.6 * f(s, 380, 3600)) * (np.exp(-q / .11) + .25 * np.exp(-q / .02))
    hits = [(b * 16 + k, nt[i] + (0 if b % 2 == 0 else (0, 0, -2, 3)[i])) for b in range(steps // 16 + 1) for i, k in enumerate(kk) if b * 16 + k < steps]; b8 = np.zeros(n); g_ = [h[0] for h in hits] + [steps]
    for i, (s, m) in enumerate(hits):
        t0 = drop + s * E8; d = min((g_[i + 1] - s) * E8, stop - t0)
        if d <= .03: continue
        q = T(d); prev = hits[i - 1][1] if i else m + 5; fr = mid(m) + (mid(prev) - mid(m)) * np.exp(-q / .045); y = np.sin(2 * np.pi * np.cumsum(fr) / SR); y = np.tanh(3.4 * y * (.82 + .18 * np.exp(-q / .3))) * .8 + .22 * np.tanh(9 * y); y *= np.clip(q / .004, 0, 1) * np.clip((d - q) / .012, 0, 1); j = int(t0 * SR); y = y[:max(0, n - j)]; b8[j:j + len(y)] += y; put('kick', kick(), t0, .95)
    b8 = lo_(b8, 1500, 1) * .62; X['bass'] += b8
    ML = [68, None, 71, 68, None, 75, 73, None, 71, None, 68, 66, None, 68, None, 63]; ML2 = [68, None, 71, 75, None, 76, 75, None, 73, None, 71, 68, None, 66, 68, None]
    for s in range(steps):
        t0 = drop + s * E8
        if t0 > stop - .05: break
        if s % 8 == 4: put('clap', clap(), t0, .62)
        put('hat', hat(s % 8 == 6), t0, .30 if s % 2 == 0 else .20, .25); 
        if s % 16 in (13, 15): put('hat', hat(0), t0 + E8 / 2, .16, -.25)
        m = (ML if (s // 16) % 2 == 0 else ML2)[s % 16]
        if m: put('bell', cow(m), t0, .30, -.12); put('bell', cow(m + 12, .2), t0, .07, .3)
        if s % 32 in (10, 14, 26): q = T(.34); put('fx', np.sin(2 * np.pi * np.cumsum(720 + 560 * np.sin(np.pi * np.clip(q / .34, 0, 1)) ** 1.4) / SR) * np.sin(np.pi * q / .34) ** .5, t0, .075, .35)
    for b in range(-(-steps // 8)): t0 = drop + b * BAR; q = T(BAR); [put('pad', lo_(2 * ((mid(m + 12 + .06 * w) * q + rng.random()) % 1) - 1, 1900) * np.clip(q / .02, 0, 1) * np.clip((BAR - q) / .05, 0, 1), t0, .030, w * .7) for m in CH[b % 4][1:] for w in (-1, 1)] if t0 < stop - .1 else None
    q = T(1.6); put('fx', f(ny(1.6), 300, 9000) * np.exp(-q / .38), drop, .34); q = T(1.2); put('fx', np.sin(2 * np.pi * np.cumsum(36 + 90 * np.exp(-q * 6)) / SR) * np.exp(-q / .4), drop, .7)
    # ---------- эхо, качание под бочку, плёнка, стоп
    ir = ny(1.7) * np.exp(-T(1.7) / .42); ir = lo_(hi_(ir, 260), 5200); ir2 = lo_(hi_(ny(1.7) * np.exp(-T(1.7) / .42), 260), 5200); ir, ir2 = ir / np.sqrt((ir ** 2).sum()), ir2 / np.sqrt((ir2 ** 2).sum())
    for k, w in (('pad', .55), ('mel', .75), ('bell', .28), ('clap', .20)): X[k] = X[k] + w * np.stack([fftconvolve(X[k][0], ir)[:n], fftconvolve(X[k][1], ir2)[:n]])
    duck = np.ones(n)
    for s, _ in hits: j = int((drop + s * E8) * SR); q = np.arange(min(n - j, int(.30 * SR))) / SR if j < n else np.zeros(0); duck[j:j + len(q)] = np.minimum(duck[j:j + len(q)], .32 + .68 * np.clip(q / .22, 0, 1) ** 1.5)
    for k in ('pad', 'bell', 'bass'): X[k] *= duck if k != 'bass' else .45 + .55 * duck
    y = X['pad'] * 1.25 + X['mel'] + X['bass'] + X['kick'] * .85 + X['clap'] * 1.1 + X['hat'] * 1.15 + X['bell'] * 1.15 + X['fx']; aft = t >= drop; y = np.where(aft, np.tanh(1.25 * y) * .82, y * .50); y += np.where(aft, 0, 1) * lo_(hi_(ny(D + .01)[:n], 700), 5000) * .0035; gate = np.clip((stop - t) / .012, 0, 1); q = np.clip((t - stop + .22) / .22, 0, 1); return y * gate
