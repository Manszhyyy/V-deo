#!/usr/bin/env python3
"""«В этом городе…» №1 — sound: the narrator (Charon), chiptune versions of three old public-domain tunes
(Mozart's Rondo alla Turca, Grieg's In the Hall of the Mountain King, the folk song Korobeiniki) plus our own disco riff, synthesized here;
a till 'ding', an error buzzer, a sad trombone, a fanfare and a 'dun-dun' sting. Music is ducked under the voice.
Run: LIB=<library> $LIB/.venv/bin/python mix.py   (reads out/events.json written by core/render/events.mjs)"""
import os, sys, json
import numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.environ['LIB']; sys.path.insert(0, LIB)
from core.audio.sfx import SR, bp, lp, hp, add, limit, ding, noise
E = json.load(open(os.path.join(HERE, 'out', 'events.json'))); EV = E['ev']; DUR = float(E['dur']); N = int(round(DUR * SR)) + SR
vo = np.zeros((N, 2), np.float32); mus = np.zeros((N, 2), np.float32); fx = np.zeros((N, 2), np.float32)
T = lambda d: np.arange(int(d * SR)) / SR
def env(d, a=.005, r=.08, s=.7):
    t = T(d); e = np.minimum(1, t / a) * (s + (1 - s) * np.exp(-t / .06)); rel = int(min(r, d / 2) * SR); e[-rel:] *= np.linspace(1, 0, rel); return e
def sq(f, d, duty=.25, vib=0.):
    t = T(d); ph = np.cumsum(f * (1 + vib * np.sin(2 * np.pi * 5.5 * t) * np.clip(t / .15, 0, 1))) / SR; return np.where((ph % 1) < duty, 1., -1.)
def tri(f, d): t = T(d); ph = (f * t) % 1; return 4 * np.abs(ph - .5) - 1
def kick(): t = T(.25); return np.sin(2 * np.pi * np.cumsum(50 + 120 * np.exp(-t * 30)) / SR) * np.exp(-t / .09)
def snare(): t = T(.18); return hp(noise(.18), 1500) * np.exp(-t / .05) * .6
def hat(): t = T(.05); return hp(noise(.05), 7000) * np.exp(-t / .012) * .4
NOTE = {n: i for i, n in enumerate(['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'])}
def hz(n): name, octv = n[:-1], int(n[-1]); return 440 * 2 ** ((NOTE[name] + 12 * (octv + 1) - 69) / 12)
def P(s):
    out = []
    for tok in s.split():
        n, d = tok.split(':'); out.append((None if n == 'r' else n, float(d)))
    return out
# --- melodies (beats = quarter notes)
KOROB = P('E5:1 B4:.5 C5:.5 D5:1 C5:.5 B4:.5 A4:1 A4:.5 C5:.5 E5:1 D5:.5 C5:.5 B4:1.5 C5:.5 D5:1 E5:1 C5:1 A4:1 A4:2 '
          'r:.5 D5:1 F5:.5 A5:1 G5:.5 F5:.5 E5:1.5 C5:.5 E5:1 D5:.5 C5:.5 B4:1 B4:.5 C5:.5 D5:1 E5:1 C5:1 A4:1 A4:2')
KOROB_B = 'E2 A2 E2 A2 D2 A2 E2 A2'.split()
TURCA = P('B4:.25 A4:.25 G#4:.25 A4:.25 C5:.5 r:.5 D5:.25 C5:.25 B4:.25 C5:.25 E5:.5 r:.5 F5:.25 E5:.25 D#5:.25 E5:.25 B5:.25 A5:.25 G#5:.25 A5:.25 '
          'B5:.25 A5:.25 G#5:.25 A5:.25 C6:1 A5:.5 C6:.5 B5:.5 A5:.5 G5:.5 A5:.5 B5:.5 A5:.5 G5:.5 A5:.5 B5:.5 A5:.5 G5:.5 F#5:.5 E5:1')
TURCA_B = 'A2 A2 A2 E2 A2 A2 E2 E2'.split()
CANCAN = P('B3:.5 C#4:.5 D4:.5 E4:.5 F#4:.5 D4:.5 F#4:1 F4:.5 C#4:.5 F4:1 E4:.5 C4:.5 E4:1 B3:.5 C#4:.5 D4:.5 E4:.5 F#4:.5 D4:.5 F#4:.5 B4:.5 A4:.5 F#4:.5 D4:.5 F#4:.5 A4:2 '
           'F#4:.5 G#4:.5 A#4:.5 B4:.5 C#5:.5 A#4:.5 C#5:1 D5:.5 A#4:.5 D5:1 C#5:.5 A#4:.5 C#5:1 F#4:.5 G#4:.5 A#4:.5 B4:.5 C#5:.5 A#4:.5 C#5:.5 F#5:.5 E5:.5 C#5:.5 A#4:.5 C#5:.5 E5:2')   # Grieg, In the Hall of the Mountain King (1875)
CANCAN_B = 'B2 B2 B2 B2 F#2 F#2 F#2 F#2'.split()
DISCO = P('A4:.5 r:.25 A4:.25 C5:.5 A4:.5 G4:.5 A4:.5 E5:.5 D5:.5 A4:.5 r:.25 A4:.25 C5:.5 E5:.5 G5:.5 E5:.5 D5:.5 C5:.5')
DISCO_B = 'A2 A2 F2 G2'.split()
TUNES = {'disco': (DISCO, DISCO_B, .25, 'four'), 'turca': (TURCA, TURCA_B, .5, 'oompah'), 'cancan': (CANCAN, CANCAN_B, .25, 'gallop'),
         'korob': (KOROB, KOROB_B, .25, 'chip'), 'night': (KOROB, KOROB_B, .125, 'four'), 'sad': (KOROB, KOROB_B, .5, 'none'), 'lull': (KOROB, KOROB_B, .5, 'soft')}
def tune(name, d, bpm):
    mel, bass, duty, groove = TUNES[name]; sb = 60 / bpm; n = int(d * SR); out = np.zeros(n); dr = np.zeros(n)
    t, i = 0., 0; total = sum(x[1] for x in mel)
    while t * sb < d:   # melody, looped
        nn, bl = mel[i % len(mel)]
        if nn:
            dd = bl * sb * .92; f = hz(nn) * (.5 if name == 'sad' else 1)
            x = (tri(f, dd) * .9 if name in ('sad', 'lull') else sq(f, dd, duty, .006) * .5 + sq(f * 2.003, dd, .5) * .08) * env(dd, .004, .04, .65)
            i0 = int(t * sb * SR); j = min(n, i0 + len(x)); out[i0:j] += x[:j - i0]
        t += bl; i += 1
    nb = int(d / sb / 4) + 1   # bass: one root per bar, played on the groove
    for b in range(nb):
        root = hz(bass[b % len(bass)]) * (.5 if name in ('sad', 'lull') else 1)
        steps = {'oompah': [(0, root), (1, root * 1.5), (2, root), (3, root * 1.5)], 'gallop': [(k * .5, root if k % 2 == 0 else root * 2) for k in range(8)],
                 'chip': [(k * .5, root * (2 if k % 2 else 1)) for k in range(8)], 'four': [(k * .5, root * (2 if k % 2 else 1)) for k in range(8)],
                 'none': [(0, root)], 'soft': [(0, root), (2, root * 1.5)]}[groove]
        for st, f in steps:
            at = (b * 4 + st) * sb
            if at >= d: continue
            dd = (.45 if groove in ('gallop', 'chip', 'four') else 1.0 if groove == 'none' else .9) * sb; x = tri(f, dd) * env(dd, .003, .03, .8) * .7
            i0 = int(at * SR); j = min(n, i0 + len(x)); out[i0:j] += x[:j - i0]
        if groove in ('chip', 'four', 'gallop', 'oompah'):   # drums
            for k in range(4):
                at = (b * 4 + k) * sb
                for x, ok in ((kick(), groove == 'four' or k % 2 == 0), (snare(), k % 2 == 1 and groove != 'oompah'), (hat() * .8, True)):
                    if ok and at < d: i0 = int(at * SR); j = min(n, i0 + len(x)); dr[i0:j] += x[:j - i0]
                if groove in ('chip', 'four') and at + sb / 2 < d: x = hat() * .5; i0 = int((at + sb / 2) * SR); j = min(n, i0 + len(x)); dr[i0:j] += x[:j - i0]
    y = lp(out, 7000) * .35 + dr * .5
    f = int(.08 * SR); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f); return y
def trombone():
    out = []
    for k, (n, d) in enumerate([('A#3', .45), ('A3', .45), ('G#3', .45), ('G3', 1.5)]):
        t = T(d); f = hz(n) * (1 + (.012 * np.sin(2 * np.pi * 6 * t) * np.clip(t / .3, 0, 1) if k == 3 else 0)); ph = np.cumsum(f) / SR
        x = (2 * (ph % 1) - 1); w = .5 + .5 * np.sin(2 * np.pi * (2.2 if k == 3 else 0) * t - np.pi / 2)
        fc = 500 + 1300 * (w if k == 3 else np.minimum(1, t / .1)); al = 1 - np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); z1 = z2 = 0.
        for i in range(len(x)): z1 += al[i] * (x[i] - z1); z2 += al[i] * (z1 - z2); y[i] = z2   # a 2-pole 'wah' that opens and closes
        out.append(y * env(d, .03, .12, .9))
    return np.concatenate(out) * .5
def fanfare():
    seq = [('C4', .16), ('E4', .16), ('G4', .16), ('C5', .9)]; out = []
    for n, d in seq: x = sum(sq(hz(n) * m, d, .5, .004) for m in (1, 1.005)) * .25 * env(d, .01, .1, .85); out.append(x)
    return lp(np.concatenate(out), 5000)
def sting():
    out = np.zeros(int(2.2 * SR))
    for at, n, d in ((0, 'D3', .3), (.4, 'C#3', .3), (.8, 'C3', 1.3)):
        x = sum(tri(hz(n) * m, d) for m in (1, .5)) * env(d, .005, .2, .9) * .6 + lp(noise(d), 300) * np.exp(-T(d) / .15) * .4
        i0 = int(at * SR); out[i0:i0 + len(x)] += x
    return out
def buzz(): t = T(.5); return lp(np.sign(np.sin(2 * np.pi * 110 * t)), 1800) * env(.5, .005, .05, 1) * .25
def roll(d): t = T(d); return (lp(noise(d), 500) * .4 + np.sin(2 * np.pi * (180 + 20 * np.sin(2 * np.pi * 3 * t)) * t) * .08) * np.clip(t / .2, 0, 1) * np.clip((d - t) / .3, 0, 1)
for e in EV:
    t, ty = e['t'], e['type']
    if ty == 'vo':
        x, sr = sf.read(os.path.join(HERE, 'vo', e['id'] + '.wav'), dtype='float32')
        if sr != SR: x = soxr.resample(x, sr, SR)
        add(vo, x * 1.0, t, 1.0, 0)
    elif ty == 'tune': add(mus, tune(e['name'], e['d'], e['bpm']) * (.55 if e['name'] in ('sad', 'lull') else .7), t, 1.0, 0)
    elif ty == 'ding': add(fx, ding(1.0) * .7, t, 1.0, .2)
    elif ty == 'buzz': add(fx, buzz(), t, 1.0, 0)
    elif ty == 'trombone': add(fx, trombone(), t, 1.0, 0)
    elif ty == 'fanfare': add(fx, fanfare() * .8, t, 1.0, 0)
    elif ty == 'sting': add(fx, sting() * .8, t, 1.0, 0)
    elif ty == 'roll': add(fx, roll(e['d']) * .6, t, 1.0, -.2)
# duck the music under the voice (smooth)
lev = np.abs(vo).max(1); k = int(.12 * SR); lev = np.convolve(lev, np.ones(k) / k, 'same'); duck = 1 - .5 * np.clip(lev / .05, 0, 1)
duck = np.convolve(duck, np.ones(k) / k, 'same')
out = vo * 1.0 + mus * duck[:, None] + fx
out = limit(out[:int(round(DUR * SR))], .9)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), out, SR); print('mix.wav', round(len(out) / SR, 2), 's')
