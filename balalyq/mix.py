#!/usr/bin/env python3
"""Our own beat, synthesized here (no samples, no one else's music): warm lo-fi hip-hop at 104 bpm,
a dombra-like plucked melody (Karplus-Strong), soft bass, kick/snare/hats, vinyl crackle, and a 'pop' on every new line.
One bar = one line of the video (see scenes.js: BAR)."""
import os, numpy as np, wave
HERE = os.path.dirname(os.path.abspath(__file__)); os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
SR, BPM, BARS = 48000, 104, 12
BEAT = 60 / BPM; BAR = 4 * BEAT; N = int(SR * (BARS * BAR + 1.2)); L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(7)
def add(sig, t, pan=0., g=1.):
  i = int(t * SR); j = min(N, i + len(sig)); s = sig[:j - i] * g
  L[i:j] += s * (1 - max(0, pan)); R[i:j] += s * (1 + min(0, pan))
def env(n, a=.002, d=.3):
  t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)
def kick():
  n = int(.45 * SR); t = np.arange(n) / SR; f = 48 + 90 * np.exp(-t * 28); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .001, .22) * 1.1
def snare():
  n = int(.3 * SR); t = np.arange(n) / SR; nz = rng.standard_normal(n); nz = np.convolve(nz, [1, -.6], 'same')
  return (nz * env(n, .001, .09) * .5 + np.sin(2 * np.pi * 190 * t) * env(n, .001, .06) * .4)
def hat(o=False):
  n = int((.18 if o else .05) * SR); nz = np.diff(rng.standard_normal(n + 1)); return nz * env(n, .0005, .05 if o else .012) * .18
def pluck(f, dur=1.2, bright=.5):   # Karplus-Strong string: dombra-ish
  n = int(dur * SR); p = int(SR / f); buf = rng.uniform(-1, 1, p) * bright; out = np.zeros(n)
  for i in range(n):
    out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * .996
  return out * env(n, .002, .7)
def bass(f, dur):
  n = int(dur * SR); t = np.arange(n) / SR; s = np.sin(2 * np.pi * f * t) + .25 * np.sin(4 * np.pi * f * t); return s * env(n, .01, dur * .8) * .5
def pad(fs, dur):
  n = int(dur * SR); t = np.arange(n) / SR; s = sum(np.sin(2 * np.pi * f * t + i) for i, f in enumerate(fs)) / len(fs)
  a = np.minimum(1, t / .4) * np.minimum(1, (dur - t) / .4); return s * a * .12
def pop():
  n = int(.08 * SR); t = np.arange(n) / SR; return np.sin(2 * np.pi * (900 - 5000 * t) * t) * env(n, .001, .02) * .35
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
CH = [(50, [62, 65, 69]), (46, [58, 62, 65]), (48, [60, 64, 67]), (45, [57, 61, 64])]   # Dm  Bb  C  A
MEL = [[74, None, 72, 69, None, 67, 69, None], [70, None, 69, 67, None, 65, 67, None], [72, None, 69, 67, 64, None, 67, None], [69, None, None, 67, 64, None, 61, None]]
for b in range(BARS):
  t0 = b * BAR; root, notes = CH[b % 4]; intro = b == 0; outro = b >= BARS - 1
  add(pad([hz(m) for m in notes], BAR + .3), t0, 0, 1.)
  if not intro:
    add(bass(hz(root - 12), BEAT * 1.5), t0); add(bass(hz(root - 12), BEAT * 1.2), t0 + BEAT * 2.5)
    for k in (0, 2.5): add(kick(), t0 + k * BEAT)
    if not outro:
      for k in (1, 3): add(snare(), t0 + k * BEAT, .1)
      for k in range(8): add(hat(k == 7), t0 + k * BEAT / 2 + (.025 if k % 2 else 0), -.3, .9 if k % 2 == 0 else .6)
  for k, m in enumerate(MEL[b % 4]):
    if m and not outro: add(pluck(hz(m), 1.1, .6), t0 + k * BEAT / 2, .25, .5)
  if 1 <= b <= BARS - 2: add(pop(), t0, 0, 1.)
add(pluck(hz(62), 2.5, .6), (BARS - 1) * BAR, .2, .6); add(pluck(hz(69), 2.5, .6), (BARS - 1) * BAR + BEAT, -.2, .5)
cr = (rng.random(N) > .9993) * rng.standard_normal(N) * .25 + rng.standard_normal(N) * .004   # vinyl crackle
L += cr; R += cr
k = np.ones(int(SR * .0004)) / int(SR * .0004); L = np.convolve(L, k, 'same'); R = np.convolve(R, k, 'same')   # soften the top a little
st = np.stack([L, R], 1); st *= .8 / np.abs(st).max(); fade = int(.8 * SR); st[-fade:] *= np.linspace(1, 0, fade)[:, None]
with wave.open(os.path.join(HERE, 'out', 'mix.wav'), 'wb') as w:
  w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes())
print('mix.wav', round(N / SR, 2), 's')
