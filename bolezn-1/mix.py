#!/usr/bin/env python3
"""«Какая болезнь сегодня?» №1 — sound: the narrator (Gemini TTS Puck), an own soft lo-fi beat (synthesized here, no samples),
roulette ticks that slow down, a whoosh on every shot, digital glitch bursts on the face effects, a thud for «ДРУГА НЕТ».
Run: LIB=<library> $LIB/.venv/bin/python mix.py   (reads out/events.json)"""
import os, sys, json
import numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.environ['LIB']; sys.path.insert(0, LIB)
from core.audio.sfx import SR, bp, lp, hp, add, limit, ding, noise, whoosh, pop, creak
E = json.load(open(os.path.join(HERE, 'out', 'events.json'))); EV = E['ev']; DUR = float(E['dur']); N = int(round(DUR * SR)) + SR
vo = np.zeros((N, 2), np.float32); mus = np.zeros(N); fx = np.zeros((N, 2), np.float32); rng = np.random.default_rng(11)
T = lambda d: np.arange(int(round(d * SR))) / SR
def put(buf, x, at):
    i0 = int(at * SR)
    if i0 >= len(buf): return
    j = min(len(buf), i0 + len(x)); buf[i0:j] += x[:j - i0]
def env(n, a=.003, d=.3): t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)
def pluck(f, dur=.5, bright=.55):   # Karplus-Strong
    n = int(dur * SR); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p) * bright; out = np.zeros(n)
    for i in range(n): out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * .995
    return out * env(n, .002, .35)
def kick(): t = T(.35); return np.sin(2 * np.pi * np.cumsum(48 + 110 * np.exp(-t * 30)) / SR) * np.exp(-t / .16)
def clap(): t = T(.2); return bp(noise(.2), 900, 5000) * (np.exp(-t / .03) + .5 * np.exp(-np.maximum(0, t - .012) / .04)) * .45
def hat(o=False): d = .16 if o else .05; t = T(d); return hp(noise(d), 7000) * np.exp(-t / (.05 if o else .012)) * .16
def sub(f, d): t = T(d); return np.sin(2 * np.pi * f * t) * np.minimum(1, t / .01) * np.exp(-t / (d * .8)) * .45
def chord(fs, d): t = T(d); x = sum(np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t) for f in fs) / len(fs); return lp(x, 2200) * np.minimum(1, t / .05) * np.exp(-t / (d * .9)) * .14
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
PROG = [(57, [69, 72, 76]), (53, [65, 69, 72]), (60, [67, 72, 76]), (55, [67, 71, 74])]   # Am F C G
MEL = [[76, 79, 76, 74, 72, None, 74, None], [72, 74, 72, 69, None, 67, 69, None], [72, 76, 79, 81, 79, None, 76, None], [74, 76, 74, 71, None, 74, 79, None]]
BPM = 92; B = 60 / BPM; BAR = 4 * B
for b in range(int(DUR / BAR) + 1):
    t0 = b * BAR; root, ch = PROG[b % 4]
    put(mus, chord([hz(m) for m in ch], BAR), t0); put(mus, sub(hz(root - 24), B * 1.6), t0); put(mus, sub(hz(root - 24), B * 1.2), t0 + B * 2.5)
    for k in (0, 1.5, 2.5): put(mus, kick() * .9, t0 + k * B)
    for k in (1, 3): put(mus, clap(), t0 + k * B)
    for k in range(8): put(mus, hat(k == 7) * (1 if k % 2 == 0 else .7), t0 + k * B / 2 + (.02 if k % 2 else 0))
    if b % 2 == 1 or b > 2:
        for k, m in enumerate(MEL[b % 4]):
            if m: put(mus, pluck(hz(m), .45) * .3, t0 + k * B / 2)
mus = np.tanh(mus * 1.2) * .7
gate = np.ones(N)
for e in EV:
    t, ty = e['t'], e['type']
    if ty == 'vo':
        x, sr = sf.read(os.path.join(HERE, 'vo', e['id'] + '.wav'), dtype='float32')
        if sr != SR: x = soxr.resample(x, sr, SR)
        add(vo, x * 1.05, t, 1.0, 0)
    elif ty == 'whoosh': add(fx, whoosh(.3, .5), max(0, t - .12), 1.0, 0)
    elif ty == 'spin':   # roulette ticks, fast then slowing down
        d = e['d']; k = 0.; tt0 = 0.
        while tt0 < d: u = T(.03); add(fx, np.sin(2 * np.pi * 2400 * u) * np.exp(-u / .005) * .14, t + tt0, 1.0, .1); k += 1; tt0 += .045 + .25 * (tt0 / d) ** 2.2
        add(fx, ding(1.0) * .5, t + d, 1.0, 0)
    elif ty == 'stamp': u = T(.5); add(fx, (np.sin(2 * np.pi * 60 * u) * np.exp(-u / .12) + bp(noise(.5), 200, 2000) * np.exp(-u / .04)) * .7, t, 1.0, 0)
    elif ty == 'glitch':   # short digital bursts: bit-crushed noise and sine chirps
        d = e['d']; tt0 = 0.
        while tt0 < d:
            ln = .04 + rng.random() * .09; u = T(ln); x = np.sign(np.sin(2 * np.pi * (300 + rng.random() * 1800) * u)) * .5 + bp(noise(ln), 1500, 6000) * .6
            x = np.round(x * 4) / 4; add(fx, x * np.minimum(1, (ln - u) / .01) * .13, t + tt0, 1.0, rng.uniform(-.4, .4)); tt0 += ln + rng.random() * .25
    elif ty == 'count':
        for k in range(int(e['d'] * 18)): u = T(.03); add(fx, np.sin(2 * np.pi * (1800 + k * 40) * u) * np.exp(-u / .006) * .12, t + k / 18, 1.0, .2)
    elif ty == 'ding': add(fx, ding(1.0) * .55, t, 1.0, .1)
    elif ty == 'pop': add(fx, pop(.9), t, 1.0, 0)
    elif ty == 'creak': add(fx, creak(1.0) * .9, t, 1.0, .3)
    elif ty == 'duck': i0, i1 = int(t * SR), int((t + e['d']) * SR); r = int(.3 * SR); gate[i0:i1] = .12; gate[i0 - r:i0] = np.linspace(1, .12, r); gate[i1:i1 + r] = np.linspace(.12, 1, r)
lev = np.abs(vo).max(1); k = int(.12 * SR); lev = np.convolve(lev, np.ones(k) / k, 'same'); duck = 1 - .55 * np.clip(lev / .05, 0, 1); duck = np.convolve(duck, np.ones(k) / k, 'same')
f = int(.5 * SR); mus[:f] *= np.linspace(0, 1, f); end = int(DUR * SR); mus[end - SR:end] *= np.linspace(1, 0, SR)
m2 = (mus * duck * gate)[:, None] * np.array([[1, 1]])
out = vo + m2 * .42 + fx; out = limit(out[:int(round(DUR * SR))], .9)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), out, SR); print('mix.wav', round(len(out) / SR, 2), 's')
