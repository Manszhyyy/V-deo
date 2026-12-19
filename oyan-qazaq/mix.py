#!/usr/bin/env python3
"""«Оян, қазақ!» edit — our own track (synthesized here, no samples, no one else's music) + the voices.
Intro: room tone, phone typing clicks, a low uneasy drone, the comment voice (phone-ish); a glass crack and a riser.
Drop: boom + blade, dark ethno-drill in D minor at 140 (808 with slides, half-time snare, hats with rolls, dombra riff, kobyz drone);
the male voice on top with a hall, the music ducks under it. End: the beat falls out, drone + one dombra strum.
Run: LIB=<library> $LIB/.venv/bin/python mix.py   (reads out/events.json)"""
import os, sys, json
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.environ['LIB']; sys.path.insert(0, LIB)
from core.audio.sfx import SR, bp, lp, hp, limit, noise
E = json.load(open(os.path.join(HERE, 'out', 'events.json'))); DUR = float(E['dur']); ev = [e for e in E['ev'] if e['type'] == 'beat'][0]
BPM, DROP, CUTS, END, VAT, CRACK = ev['bpm'], ev['drop'], ev['cuts'], ev['end'], ev['vo'], ev['crack']; B = 60 / BPM
NOMUSIC = os.environ.get('NOMUSIC') == '1'
N = int(DUR * SR) + SR; L = np.zeros(N); R = np.zeros(N); VL = np.zeros(N); rng = np.random.default_rng(7)
T = lambda d: np.arange(int(round(d * SR))) / SR
def put(x, at, g=1., pan=0., bus=None):
    i0 = int(round(at * SR))
    if i0 >= N or at < 0: return
    j = min(N, i0 + len(x)); x = x[:j - i0] * g
    if bus is not None: bus[i0:j] += x; return
    L[i0:j] += x * (1 - max(0, pan)); R[i0:j] += x * (1 + min(0, pan))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def bowed(f, d, vib=.006):
    t = T(d); ph = np.cumsum(f * (1 + vib * np.sin(2 * np.pi * 5.2 * t) * np.clip(t / .6, 0, 1))) / SR; x = 2 * (ph % 1) - 1
    x = lp(x, 1400); x = x + bp(noise(d), f * 2, f * 6)[:len(x)] * .05; a = np.minimum(1, t / .5) * np.minimum(1, (d - t) / .6); return x * a
def pluck(f, d=.45, bright=.7):
    n = int(d * SR); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p) * bright; out = np.zeros(n)
    for i in range(n): out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * .994
    return out * np.minimum(1, np.arange(n) / SR / .002)
def b808(f, d, slide_to=None):
    t = T(d); ff = f * np.ones_like(t)
    if slide_to: ff = f + (slide_to - f) * np.clip((t - d * .5) / (d * .3), 0, 1)
    x = np.sin(2 * np.pi * np.cumsum(ff) / SR); x = np.tanh(4.0 * x) + .25 * np.tanh(6 * np.sin(4 * np.pi * np.cumsum(ff) / SR)); return x * np.exp(-t / max(.3, d * .8)) * .75
def kick(): t = T(.3); return np.sin(2 * np.pi * np.cumsum(50 + 130 * np.exp(-t * 35)) / SR) * np.exp(-t / .12)
def snare(): t = T(.3); return (bp(noise(.3), 900, 6000) * np.exp(-t / .07) * .7 + np.sin(2 * np.pi * 185 * t) * np.exp(-t / .05) * .4)
def hat(): t = T(.04); return hp(noise(.04), 7500) * np.exp(-t / .01) * .25
def boom(): t = T(2.2); return np.tanh(np.sin(2 * np.pi * np.cumsum(36 + 44 * np.exp(-t * 6)) / SR) * 1.8) * np.exp(-t / .9) * .9 + lp(noise(2.2), 300) * np.exp(-t / .3) * .4
def click(): t = T(.03); return bp(noise(.03), 1800, 6000) * np.exp(-t / .004) * .5 + np.sin(2 * np.pi * 320 * t) * np.exp(-t / .006) * .2
def crack():
    t = T(.9); x = hp(noise(.9), 2500) * np.exp(-t / .12); x[:int(.02 * SR)] *= 2.5
    return x * .6 + sum(np.sin(2 * np.pi * f * t) * np.exp(-t / .25) for f in (3100, 4700, 6900)) * .05
def load(name):
    x, sr = sf.read(os.path.join(HERE, 'vo', name + '.wav')); x = x if x.ndim == 1 else x.mean(1)
    assert sr == SR, sr; return x
def hall(x, wet=.22, dec=1.1):   # a simple convolution hall
    t = T(dec); ir = noise(dec) * np.exp(-t / (dec / 5)); ir = lp(ir, 3500); ir /= np.sqrt((ir ** 2).sum())
    y = np.convolve(x, ir)[:len(x) + int(dec * SR)]; out = np.zeros(len(y)); out[:len(x)] = x; return out + y * wet
D3, A3 = hz(50), hz(57)
if not NOMUSIC:
    # ---- intro: room tone, the drone, typing clicks while the comment is written
    put(lp(noise(DROP), 500) * .02, 0, 1, -.2); put(lp(noise(DROP), 500)[::-1] * .02, 0, 1, .2)
    put(bowed(hz(38), CRACK + .2, .003) * .12, 0, 1, 0); put(bowed(hz(45), CRACK - 2, .003) * .06, 2.0, 1, .2)
    c1 = VAT['c1']; nclk = 52
    for k in range(nclk): put(click(), c1 + k * (5.5 / nclk) + rng.uniform(-.02, .02), .5 + .3 * rng.random(), rng.uniform(-.3, .3))
    put(crack(), CRACK, 1.0, 0); put(boom() * .5, CRACK, 1, 0)
    rs = hp(noise(DROP - CRACK), 1800) * (T(DROP - CRACK) / (DROP - CRACK)) ** 2.5 * .4; put(rs, CRACK, 1, 0)
    # ---- drop
    put(boom(), DROP, 1.15, 0)
    sw = T(.7); sword = sum(np.sin(2 * np.pi * f * sw * (1 + .25 * sw)) for f in (2300, 3170, 4410, 5900)) * np.exp(-sw / .22) * .07 + hp(noise(.7), 4000) * np.exp(-sw / .06) * .15
    put(sword, DROP - .04, 1, .1)
    RIFF = [62, 65, 69, 65, 67, 65, 62, 60, 62, 65, 69, 72, 70, 69, 67, 65]
    ROOT = [38, 38, 34, 36]
    bar = 4 * B; nb = int(round((END - DROP) / bar))
    for b in range(nb):
        t0 = DROP + b * bar; r = ROOT[b % 4]
        put(b808(hz(r), bar * .55, hz(r + (3 if b % 2 else -2))), t0, .9); put(b808(hz(r), bar * .3), t0 + 2.5 * B, .8)
        for k in (0, 2.75): put(kick(), t0 + k * B, .9)
        put(snare(), t0 + 2 * B, .8)
        for s in range(8):
            at = t0 + s * B / 2
            if b % 2 == 1 and s in (6, 7): [put(hat(), at + k * B / 6, .9, .2) for k in range(3)]
            else: put(hat(), at, .9 if s % 2 == 0 else .6, .2)
        for s, m in enumerate(RIFF): put(pluck(hz(m), .35), t0 + s * B / 4, .3 if s % 4 == 0 else .2, -.25)
        put(bowed(hz(r + 24), bar, .005) * .07, t0, 1, .2)
    for c in CUTS[1:]: put(lp(noise(.25), 2500) * np.exp(-T(.25) / .05) * .3, c, 1, 0)
    for c in (CUTS[1], CUTS[5]): put(boom() * .7, c, 1, 0)   # Baitursynuly, "Мен жастарға сенемін"
    # ---- end: the beat falls out
    put(bowed(D3, DUR - END + .4) * .2, END, 1, 0); put(bowed(A3, DUR - END + .4, .004) * .12, END + .2, 1, 0)
    for k, m in enumerate([50, 57, 62, 65, 69]): put(pluck(hz(m), 2.8, .6), END + .05 + k * .03, .32, (k - 2) * .1)
    put(boom() * .6, END, 1, 0)
# ---- voices: the comment as if from a phone; the poems deep, with a hall
c = load('c1'); c = bp(c, 250, 6500) * 1.0; put(c, VAT['c1'], 1.0, bus=VL)
for k in ('v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7'):
    x = load(k); x = x + lp(x, 220) * .6; x = np.tanh(x * 1.6) / 1.2; put(hall(x, .25 if k != 'v7' else .4, 1.4 if k == 'v7' else 1.0), VAT[k], 1.05, bus=VL)
# duck the music under the voice
env = np.convolve(np.abs(VL), np.ones(int(.05 * SR)) / int(.05 * SR), 'same'); env = np.clip(env / (env.max() + 1e-9) * 4, 0, 1)
duck = 1 - .45 * np.convolve(env, np.ones(int(.12 * SR)) / int(.12 * SR), 'same'); L *= duck; R *= duck
L += VL * 1.0; R += VL * 1.0
out = np.stack([L, R], 1)[:int(DUR * SR)]; f = int(.5 * SR); out[-f:] *= np.linspace(1, 0, f)[:, None]
out = limit(np.tanh(out * 1.05) * .9, .9)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), out, SR); print('mix.wav', round(len(out) / SR, 2), 's')
