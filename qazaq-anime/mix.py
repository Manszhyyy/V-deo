#!/usr/bin/env python3
"""«QAZAQ» anime edit — our own drift-phonk, synthesized here (no samples): a cowbell riff, a distorted 808 with glides, a hard kick,
clap, hats; the open is muffled (low-pass), a first hit, a build with a riser, the drop on beat 16, a boom on the final title.
Run: LIB=<library> $LIB/.venv/bin/python mix.py   (reads out/events.json)"""
import os, sys, json
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.environ['LIB']; sys.path.insert(0, LIB)
from core.audio.sfx import SR, bp, lp, hp, limit, noise
E = json.load(open(os.path.join(HERE, 'out', 'events.json'))); DUR = float(E['dur']); ev = [e for e in E['ev'] if e['type'] == 'beat'][0]
BPM, DROP, CUTS, FIN = ev['bpm'], ev['drop'], ev['cuts'], ev['final']; B = 60 / BPM
N = int(DUR * SR) + SR; rng = np.random.default_rng(9)
T = lambda d: np.arange(int(round(d * SR))) / SR
def buf(): return np.zeros(N)
def put(b, x, at, gain=1.):
    i0 = int(round(at * SR))
    if i0 >= N or at < 0: return
    j = min(N, i0 + len(x)); b[i0:j] += x[:j - i0] * gain
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def cowbell(f, d=.16):
    t = T(d); x = sum(np.sign(np.sin(2 * np.pi * f * m * t)) * g for m, g in ((1, .6), (1.48, .45))); return bp(x, 600, 5000) * np.exp(-t / .07) * np.minimum(1, t / .001) * .5
def b808(f, d, to=None):
    t = T(d); ff = f + ((to - f) * np.clip((t - d * .55) / (d * .25), 0, 1) if to else 0); ph = np.cumsum(ff) / SR
    x = np.sin(2 * np.pi * ph); x = np.tanh(5 * x) + .3 * np.tanh(8 * np.sin(4 * np.pi * ph)); return x * np.exp(-t / max(.25, d * .9)) * .55
def kick(): t = T(.28); return np.tanh(2.5 * np.sin(2 * np.pi * np.cumsum(45 + 160 * np.exp(-t * 40)) / SR)) * np.exp(-t / .1)
def clap(): t = T(.22); return bp(noise(.22), 1000, 6000) * (np.exp(-t / .035) + .6 * np.exp(-np.maximum(0, t - .015) / .05)) * .7
def hat(o=False): d = .12 if o else .035; t = T(d); return hp(noise(d), 8000) * np.exp(-t / (.04 if o else .009)) * .3
def boom(): t = T(2.2); return np.tanh(2 * np.sin(2 * np.pi * np.cumsum(35 + 60 * np.exp(-t * 5)) / SR)) * np.exp(-t / .9) + lp(noise(2.2), 400) * np.exp(-t / .25) * .5
RIFF = [66, 66, 69, 66, 73, 71, 69, 66, 66, 66, 69, 71, 73, 76, 73, 71]   # F# minor, 16ths… played in 8ths
ROOT = [30, 30, 26, 28]   # F#, F#, D, E
drums, bass, bell = buf(), buf(), buf()
nbeats = int(FIN / B) + 1
for k in range(nbeats):
    at = k * B; bar = k // 4; q = k % 4
    put(drums, kick(), at, 1. if (q in (0, 2) or k >= 16) else 0.)
    if q in (1, 3): put(drums, clap(), at, .9)
    put(drums, hat(), at); put(drums, hat(), at + B / 2, .7)
    if k >= 16 and q == 3: [put(drums, hat(), at + B / 2 + i * B / 6, .6) for i in range(3)]   # rolls after the drop
    if q == 0: r = ROOT[bar % 4]; put(bass, b808(hz(r), 4 * B * .95, hz(r + (5 if bar % 2 else -2))), at)
    for s in range(2): put(bell, cowbell(hz(RIFF[(k * 2 + s) % 16])), at + s * B / 2, .9)
# the muffled open (first 3 beats), the build gets brighter, then the drop
cut1 = 3 * B; i1, i2 = int(cut1 * SR), int(DROP * SR)
mix = drums * .8 + bass * .9 + bell * .55
muff = lp(mix, 500); env = np.ones(N); env[:i1] = 0; ramp = np.clip((np.arange(N) - i1) / max(1, i2 - i1), 0, 1); env[i1:i2] = .55 + .45 * ramp[i1:i2]
out = muff * (1 - env) + mix * env
out[i1:i2] = out[i1:i2] * 1 - bass[i1:i2] * .9 * (1 - ramp[i1:i2]) * .6   # less 808 in the build
rs = hp(noise(4 * B), 1500) * (T(4 * B) / (4 * B)) ** 2.5 * .45; put(out, rs, DROP - 4 * B)
put(out, boom(), DROP, .9); put(out, hp(noise(1.2), 3000) * np.exp(-T(1.2) / .35) * .35, DROP)   # crash
put(out, boom(), cut1, .4)
for c in CUTS[1:]: put(out, lp(noise(.15), 3000) * np.exp(-T(.15) / .03) * .25, c)   # a whoosh-tick on every cut
# the final title: the beat stops, a boom and one last cowbell ring
fi = int(FIN * SR) + int(.05 * SR); tail = out[fi:].copy(); out[fi:] = lp(tail, 300) * np.exp(-np.arange(len(tail)) / SR / .3)
put(out, boom(), FIN + .35, 1.1); put(out, cowbell(hz(66), .9) * 1.2, FIN + .35)
out = out[:int(DUR * SR)]; f = int(.5 * SR); out[-f:] *= np.linspace(1, 0, f)
st = np.stack([out, np.roll(out, 240) * .97], 1); st = limit(np.tanh(st * 1.15) * .9, .9)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), st, SR); print('mix.wav', round(len(st) / SR, 2), 's')
