#!/usr/bin/env python3
"""«Қазағым, елім» edit (reuses the «Тарих» track recipe) — our own ethno-drill track, synthesized here (no samples, no one else's music):
the open: a kobyz-like bowed drone and steppe wind, a riser; the drop: 808 with slides, half-time snare, hats with triplet rolls,
a dombra riff (Karplus-Strong) in D minor; a boom on the big cuts; the end: the beat drops out, drone + one last dombra strum.
Run: LIB=<library> $LIB/.venv/bin/python mix.py   (reads out/events.json)"""
import os, sys, json
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.environ['LIB']; sys.path.insert(0, LIB)
from core.audio.sfx import SR, bp, lp, hp, limit, noise
E = json.load(open(os.path.join(HERE, 'out', 'events.json'))); DUR = float(E['dur']); ev = [e for e in E['ev'] if e['type'] == 'beat'][0]
BPM, DROP, CUTS, END = ev['bpm'], ev['drop'], ev['cuts'], ev['end']; B = 60 / BPM
N = int(DUR * SR) + SR; L = np.zeros(N); R = np.zeros(N); rng = np.random.default_rng(5)
T = lambda d: np.arange(int(round(d * SR))) / SR
def put(x, at, g=1., pan=0.):
    i0 = int(at * SR)
    if i0 >= N or at < 0: return
    j = min(N, i0 + len(x)); L[i0:j] += x[:j - i0] * g * (1 - max(0, pan)); R[i0:j] += x[:j - i0] * g * (1 + min(0, pan))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def bowed(f, d, vib=.006):   # kobyz-ish: a saw with slow vibrato and a breathy top, softly filtered
    t = T(d); ph = np.cumsum(f * (1 + vib * np.sin(2 * np.pi * 5.2 * t) * np.clip(t / .6, 0, 1))) / SR; x = 2 * (ph % 1) - 1
    x = lp(x, 1400); x = x + bp(noise(d), f * 2, f * 6)[:len(x)] * .05; a = np.minimum(1, t / .5) * np.minimum(1, (d - t) / .6); return x * a
def pluck(f, d=.45, bright=.7):
    n = int(d * SR); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p) * bright; out = np.zeros(n)
    for i in range(n): out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * .994
    return out * np.minimum(1, np.arange(n) / SR / .002)
def b808(f, d, slide_to=None):
    t = T(d); ff = f * np.ones_like(t)
    if slide_to: ff = f + (slide_to - f) * np.clip((t - d * .5) / (d * .3), 0, 1)
    x = np.sin(2 * np.pi * np.cumsum(ff) / SR); x = np.tanh(4.0 * x) + .25 * np.tanh(6 * np.sin(4 * np.pi * np.cumsum(ff) / SR)); return x * np.exp(-t / max(.3, d * .8)) * .75   # saturated: audible on phone speakers
def kick(): t = T(.3); return np.sin(2 * np.pi * np.cumsum(50 + 130 * np.exp(-t * 35)) / SR) * np.exp(-t / .12)
def snare(): t = T(.3); return (bp(noise(.3), 900, 6000) * np.exp(-t / .07) * .7 + np.sin(2 * np.pi * 185 * t) * np.exp(-t / .05) * .4)
def hat(): t = T(.04); return hp(noise(.04), 7500) * np.exp(-t / .01) * .25
def boom(): t = T(2.0); return np.tanh(np.sin(2 * np.pi * np.cumsum(38 + 40 * np.exp(-t * 6)) / SR) * 1.8) * np.exp(-t / .8) * .9 + lp(noise(2.0), 300) * np.exp(-t / .3) * .4
D3, A3 = hz(50), hz(57)
# ---- the open: wind + drone + a riser into the drop
w = lp(noise(DROP + .5), 700) * .05 * np.minimum(1, T(DROP + .5) / 1.0); put(w, 0, 1, -.3); put(np.roll(w, 4000), 0, 1, .3)
put(bowed(D3, DROP + 1.2) * .22, 0, 1, -.15); put(bowed(A3, DROP + 1.2, .004) * .14, .4, 1, .15)
rs = hp(noise(1.6), 2000) * (T(1.6) / 1.6) ** 3 * .35; put(rs, DROP - 1.6, 1, 0)
put(boom(), DROP, 1.1, 0)
sw = T(.7); sword = sum(np.sin(2 * np.pi * f * sw * (1 + .25 * sw)) for f in (2300, 3170, 4410, 5900)) * np.exp(-sw / .22) * .07 + hp(noise(.7), 4000) * np.exp(-sw / .06) * .15
put(sword, DROP - .05, 1, .1)   # the blade is drawn on the drop
# ---- the drop: drill, half-time, D minor; dombra riff in 16ths
RIFF = [62, 65, 69, 65, 67, 65, 62, 60, 62, 65, 69, 72, 70, 69, 67, 65]   # D F A F G F D C | D F A C Bb A G F
ROOT = [38, 38, 34, 36]   # D, D, Bb, C (808 roots, one per bar)
bar = 4 * B; nb = int((END - DROP) / bar) + 1
for b in range(nb):
    t0 = DROP + b * bar; r = ROOT[b % 4]
    put(b808(hz(r), bar * .55, hz(r + (3 if b % 2 else -2))), t0, .9); put(b808(hz(r), bar * .3), t0 + 2.5 * B, .8)
    for k in (0, 2.75): put(kick(), t0 + k * B, .9)
    put(snare(), t0 + 2 * B, .8)   # half-time snare on 3
    for s in range(8):
        at = t0 + s * B / 2
        if b % 2 == 1 and s in (6, 7): [put(hat(), at + k * B / 6, .9, .2) for k in range(3)]   # triplet roll
        else: put(hat(), at, .9 if s % 2 == 0 else .6, .2)
    for s, m in enumerate(RIFF):
        if t0 + s * B / 4 < END: put(pluck(hz(m), .35), t0 + s * B / 4, .32 if s % 4 == 0 else .22, -.25)
    put(bowed(hz(r + 24), bar, .005) * .07, t0, 1, .2)
for c in CUTS[1:]:
    if c < END and abs(c - DROP) > .1: put(lp(noise(.25), 2500) * np.exp(-T(.25) / .05) * .25, c, 1, 0)   # a short impact on every cut
for name_t in (CUTS[2], CUTS[4], CUTS[7]): put(boom() * .6, name_t, 1, 0)   # bigger hits: the raised hand, the esports clips, the portraits
# ---- the end: drone + one strum, fade
put(bowed(D3, DUR - END + .4) * .2, END, 1, 0); put(bowed(A3, DUR - END + .4, .004) * .12, END + .2, 1, 0)
for k, m in enumerate([50, 57, 62, 65, 69]): put(pluck(hz(m), 2.5, .6), END + .05 + k * .03, .3, (k - 2) * .1)
if os.environ.get('NOMUSIC') == '1': L[:] = 0; R[:] = 0
vo, vsr = sf.read(os.path.join(HERE, 'vo', 'v1.wav')); vo = vo if vo.ndim == 1 else vo.mean(1)
if vsr != SR: vo = np.interp(np.arange(int(len(vo) * SR / vsr)) / SR, np.arange(len(vo)) / vsr, vo)
vo = vo + lp(vo, 200) * .5; tail = np.zeros(int(1.2 * SR)); vv = np.concatenate([vo, tail]); ir = noise(1.2) * np.exp(-T(1.2) / .25); ir = lp(ir, 3000); ir /= np.sqrt((ir ** 2).sum()); vv = vv + np.convolve(vv, ir)[:len(vv)] * .35
put(np.tanh(vv * 1.4) * .9, ev['vo'], 1.1, 0)
out = np.stack([L, R], 1)[:int(DUR * SR)]; f = int(.6 * SR); out[-f:] *= np.linspace(1, 0, f)[:, None]
out = limit(np.tanh(out * 1.1) * .9, .9)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), out, SR); print('mix.wav', round(len(out) / SR, 2), 's')
