#!/usr/bin/env python3
"""«Семей» — sound: a low hum, pops, booms on the history plates, an own dombra-like plucked tune; narrator Charon + two Kazakh lines.
Run: LIB=<library> $LIB/.venv/bin/python mix.py   (reads out/events.json)"""
import os, sys, json
import numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ['LIB']; sys.path.insert(0, LIB)
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit, ding

E = json.load(open(os.path.join(HERE, 'out', 'events.json'))); EV = E['ev']
DUR = float(E['dur']); N = int(round(DUR * SR)); tt = np.arange(N) / SR
cue = {e['name']: e['t'] for e in EV if e['type'] == 'cue'}
rng = np.random.default_rng(303)
rms = lambda x: float(np.sqrt(np.mean(np.square(x)) + 1e-12))
def place(buf, x, at, g=1.0, pan=0.0):
    if at * SR < N: add(buf, np.asarray(x, np.float32), max(0.0, at), g, pan)
def nz(d): return rng.standard_normal(int(d * SR))
def U(d): return np.arange(int(d * SR)) / SR
amb = np.zeros((N, 2), np.float32); fol = np.zeros((N, 2), np.float32); mus = np.zeros((N, 2), np.float32)
# a low night-city hum under everything (no hiss)
sw = lp(nz(DUR + 1)[:N], 260) * (0.7 + 0.3 * np.sin(2 * np.pi * .07 * tt) ** 2) * .035
amb += np.stack([sw, np.roll(sw, 900)], 1)
rv = np.zeros(N)
for e in EV:
    if e['type'] == 'rainOn': i0 = int(e['t'] * SR); i1 = min(N, i0 + int(e['d'] * SR)); rv[i0:i1] = np.clip(np.minimum(np.arange(i1 - i0) / SR / .6, (i1 - i0 - np.arange(i1 - i0)) / SR / .6), 0, 1)
rainL = bp(nz(DUR + 1)[:N], 600, 3200) * .022; rainR = bp(nz(DUR + 1)[:N], 600, 3200) * .022
amb += np.stack([rainL * rv, rainR * rv], 1)
for e in EV:
    t, ty = e['t'], e['type']; d = e.get('d', 1)
    if ty == 'buzz':
        u = U(d); on = ((u % 1.0) < .55).astype(float); x = np.sign(np.sin(2 * np.pi * 160 * u)) * .5 + np.sin(2 * np.pi * 320 * u) * .3
        place(fol, lp(x, 1200) * on * .16, t, 1.0, .2)
    elif ty == 'click': u = U(.08); place(fol, bp(nz(.08), 1500, 6000) * np.exp(-u / .006) * .5, t, 1.0, .2)
    elif ty == 'heart':
        k = 0
        while k * .6 < d:
            for o, gg in ((0, 1), (.15, .6)): u = U(.25); place(mus, np.sin(2 * np.pi * 50 * u) * np.exp(-u / .06) * .6 * gg, t + k * .6 + o, 1.0)
            k += 1
    elif ty == 'thud': u = U(.4); place(fol, (np.sin(2 * np.pi * 75 * u) * np.exp(-u / .07) + bp(nz(.4), 300, 2500) * np.exp(-u / .02)) * .5, t, 1.0, 0)
    elif ty == 'crowd':
        u = U(d); x = bp(nz(d), 300, 3000) * .5 + lp(nz(d), 400)
        if e.get('chant'): x = x * (1 + 1.2 * (.5 + .5 * np.sin(2 * np.pi * .9 * u)) ** 2)   # a smooth swell, no hard gating (it buzzed)
        place(amb, x * .06 * (np.clip(u / .8, 0, 1) * np.clip((d - u) / .6, 0, 1))[:len(x)], t, 1.0, 0)
    elif ty == 'ring':
        u = U(d); place(fol, np.sin(2 * np.pi * 3400 * u) * np.exp(-u / 1.4) * .05, t, 1.0, 0)
    elif ty == 'steps':
        rate = 2.2 if e.get('slow') else 3.6; k = 0
        while k / rate < d:
            u = U(.18); place(fol, (lp(nz(.18), 1200) * np.exp(-u / .025) + np.sin(2 * np.pi * 95 * u) * np.exp(-u / .03) * .6) * .3, t + k / rate + rng.uniform(0, .03), 1.0, rng.uniform(-.2, .2)); k += 1
    elif ty == 'click': u = U(.08); place(fol, bp(nz(.08), 1500, 6000) * np.exp(-u / .006) * .5, t, 1.0, .2)
    elif ty == 'whisper':
        u = U(d); x = bp(nz(d), 1800, 7000) * (np.sin(2 * np.pi * 2.6 * u) > -.2) * np.clip(u / .2, 0, 1) * np.clip((d - u) / .2, 0, 1); place(fol, x * .05, t, 1.0, .3)
    elif ty == 'laugh':
        u = U(d); x = lp(bp(nz(d), 300, 1800) * (np.sin(2 * np.pi * 5.5 * u) > .1) * np.clip((d - u) / .4, 0, 1), 900); place(fol, x * .12, t, 1.0, 0)
    elif ty == 'flicker':   # an old neon sign: a soft low hum (no crackle), a little louder on each rare blink
        u = U(d); hum = (np.sin(2 * np.pi * 100 * u) + .3 * np.sin(2 * np.pi * 200 * u)) * (.8 + .2 * np.sin(2 * np.pi * .4 * u)) * np.clip(u / .8, 0, 1) * np.clip((d - u) / .8, 0, 1)
        place(amb, lp(hum, 600) * .03, t, 1.0, -.2)
    elif ty == 'rattle':
        for k in range(int(d * 9)): u = U(.12); place(fol, sum(np.sin(2 * np.pi * f * u) for f in (1900, 2900, 4300)) * np.exp(-u / .02) * .05, t + k / 9 + rng.uniform(0, .03), 1.0, .2)
    elif ty == 'write':
        u = U(d); x = bp(nz(d), 2500, 8000) * (np.abs(np.sin(2 * np.pi * 7 * u)) > .4) * np.clip((d - u) / .2, 0, 1); place(fol, x * .06, t, 1.0, .2)
    elif ty == 'doorbell':
        for o, f in ((0, 660), (.45, 523)): u = U(1.6); place(fol, (np.sin(2 * np.pi * f * u) + .4 * np.sin(2 * np.pi * f * 2.01 * u)) * np.exp(-u / .5) * .18, t + o, 1.0, -.1)
    elif ty == 'snore':
        k = 0
        while k * 2.2 < d:
            u = U(1.2); x = lp(nz(1.2), 400) * (1 + .8 * np.sin(2 * np.pi * 28 * u)) * np.sin(np.pi * u / 1.2) ** 2; place(fol, x * .16, t + .3 + k * 2.2, 1.0, .35); k += 1
    elif ty == 'sting':
        u = U(3.0); place(mus, np.tanh((np.sin(2 * np.pi * 41 * u) * np.exp(-u / 1.1) * 1.4 + bp(nz(3.0), 100, 6000) * np.exp(-u / .15)
                    + sum(np.sin(2 * np.pi * f * u) for f in (311, 330, 466, 494)) * .07 * np.exp(-u / 1.6)) * 1.3) * .8, t, 1.0)
    elif ty == 'creak':
        u = U(d); f = 300 + 120 * np.sin(2 * np.pi * .8 * u); x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (np.sin(2 * np.pi * 9 * u) > 0)
        place(fol, bp(x, 400, 2500) * np.sin(np.pi * u / d) * .07, t, 1.0, .3)
    elif ty == 'hit': u = U(2.0); place(mus, np.tanh(np.sin(2 * np.pi * 36 * u) * np.exp(-u / .9) * 1.6 + lp(nz(2.0), 200) * np.exp(-u / .3)) * .75, t, 1.0)
    elif ty == 'beat':   # a training-montage groove: kick on every beat, snare on 2 and 4, eighth-note hats, a pulsing low bass
        spb = 60 / e.get('bpm', 124); k = 0
        while k * spb < d:
            at = t + k * spb; env = min(1.0, (k + 1) / 4, max(0.0, (d - k * spb) / 1.5))
            u = U(.35); f = 48 + 110 * np.exp(-u / .025); place(mus, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-u / .13) * .85 * env, at, 1.0)
            if k % 2: u = U(.25); place(mus, (bp(nz(.25), 1500, 6000) * np.exp(-u / .06) * .45 + np.sin(2 * np.pi * 185 * u) * np.exp(-u / .04) * .3) * env, at, 1.0, .1)
            for o in (0, spb / 2):
                u = U(.06); place(mus, bp(nz(.06), 6000, 11000) * np.exp(-u / .012) * .16 * env, at + o, 1.0, -.25)
                u = U(spb / 2); place(mus, lp(np.sign(np.sin(2 * np.pi * 55 * u)), 300) * np.exp(-u / .12) * .22 * env, at + o, 1.0)
            k += 1
    elif ty == 'wind':   # hot desert wind: low noise that swells and dies
        u = U(d); x = lp(nz(d), 500) * (0.6 + 0.4 * np.sin(2 * np.pi * .3 * u + 1)) * np.clip(u / 1.0, 0, 1) * np.clip((d - u) / 1.0, 0, 1); place(amb, x * .5, t, 1.0, 0)
    elif ty == 'splash':   # a soft bloop with a little low wash, no hiss
        u = U(.9); f = 160 + 420 * np.exp(-u / .05); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-u / .12) * .35 + lp(nz(.9), 700) * np.exp(-u / .25) * .5
        place(fol, x, t, 1.0, -.2)
    elif ty == 'carve':   # knife notches: small dry wooden knocks
        k = 0
        while k / 3.2 < d:
            u = U(.12); place(fol, (np.sin(2 * np.pi * 420 * u) * .6 + np.sin(2 * np.pi * 760 * u) * .3) * np.exp(-u / .018) * .35, t + k / 3.2, 1.0, .15); k += 1
    elif ty == 'horn':   # a distant ship horn: two low tones, slow attack
        u = U(2.2); env = np.clip(u / .25, 0, 1) * np.clip((2.2 - u) / .5, 0, 1); x = sum(np.sin(2 * np.pi * f * u) + .5 * np.sin(4 * np.pi * f * u) + .25 * np.sin(6 * np.pi * f * u) for f in (98, 123.5))
        place(amb, lp(x, 700) * env * .07, t, 1.0, .25)
    elif ty == 'wood':   # the deck plank cracking: a low hollow knock
        u = U(.5); place(fol, (np.sin(2 * np.pi * 140 * u) + .6 * np.sin(2 * np.pi * 230 * u)) * np.exp(-u / .08) * .45, t, 1.0, 0)
    elif ty == 'whoosh':   # a soft air swish on each cut (band-passed noise sweeping up then down, no hiss tail)
        d = .42; u = U(d); x = nz(d); env = np.sin(np.pi * np.clip(u / d, 0, 1)) ** 2
        lo = bp(x, 300, 1400); hi = bp(x, 1400, 4200); k = np.clip(u / d, 0, 1)
        place(fol, (lo * (1 - k) + hi * k * .6) * env * .22, t, 1.0, rng.uniform(-.3, .3))
    elif ty == 'pop': u = U(.25); place(fol, np.sin(2 * np.pi * (520 + 900 * np.exp(-u / .03)) * u) * np.exp(-u / .06) * .35, t, .7, 0)
def drone(t0, t1, notes, amp, cut=900):
    i0, i1 = int(t0 * SR), min(N, int(t1 * SR)); u = np.arange(i1 - i0) / SR
    x = sum(np.sin(2 * np.pi * 440 * 2 ** ((m - 69) / 12) * (1 + dd) * u) for m in notes for dd in (-.004, .004))
    x = lp(x, cut) * np.clip(u / 1.5, 0, 1) * np.clip((t1 - t0 - u) / .3, 0, 1) * amp
    mus[i0:i1, 0] += x; mus[i0:i1, 1] += np.roll(x, 300)
# our own music: a dombra-like plucked string (minor pentatonic on D) over a low drone; quiet at home,
# a galloping rhythm through the history, a bright lift on 16.12.1991, soft again at the end
m2 = lambda m: 440 * 2 ** ((m - 69) / 12)
def pluck(f, d, a, bright=1.0):
    u = U(d); x = sum((1 / k ** 1.15) * np.sin(2 * np.pi * k * f * (1 + .0007 * k) * u) * np.exp(-u * (2.2 + k * 1.7 / bright)) for k in range(1, 9))
    x = x + bp(nz(d), f * 2, min(f * 10, 9000)) * np.exp(-u / .006) * .1
    return x * a * np.clip(u / .002, 0, 1) * np.clip((d - u) / .05, 0, 1)
def boom(a=1.0): u = U(.9); return (np.sin(2 * np.pi * (42 + 70 * np.exp(-u / .04)) * u) * np.exp(-u / .28) + lp(nz(.9), 400) * np.exp(-u / .05) * .4) * a
BPM = 104; bt = 60 / BPM
c = lambda n: cue.get(n, DUR)
MEL = [62, 65, 67, 69, 72, 69, 67, 65, 62, 65, 67, 65, 62, 60, 62, 62]
tb, k = 0.0, 0
while tb < DUR:
    if tb < c('rise'): lvl, gal, drum = .3, 0, 0
    elif tb < c('closed'): lvl, gal, drum = .55 + .35 * (tb - c('rise')) / max(1, c('closed') - c('rise')), 1, 1
    elif tb < c('un'): lvl, gal, drum = 1.0, 1, 1
    else: lvl, gal, drum = .35, 0, 0
    n = MEL[k % len(MEL)] + (12 if c('closed') <= tb < c('un') and k % 2 == 0 else 0)
    if gal:
        for off, aa in ((0, 1), (.5, .55), (.75, .6)):
            place(mus, pluck(m2(n), .9, .2 * lvl * aa), tb + off * bt, 1.0, -.15); place(mus, pluck(m2(50 if k % 4 < 2 else 57), .9, .14 * lvl * aa, .7), tb + off * bt + .008, 1.0, .15)
    elif k % 2 == 0: place(mus, pluck(m2(n), 1.6, .2 * lvl), tb, 1.0, -.1); place(mus, pluck(m2(50), 1.6, .12 * lvl, .7), tb + .01, 1.0, .1)
    if drum and k % 2 == 0: place(mus, boom(.35 * lvl), tb, 1.0, 0)
    tb += bt; k += 1
# the drone: D + A under everything, a warm D-major pad on 16.12.1991 and at the end
drone(0, DUR, [38, 45], .05, 500)
drone(0, c('rise') + .5, [26, 33, 37], .06, 260)   # a dark low drone while the bombs go off
drone(c('closed'), c('un') + 1.0, [50, 57, 62, 66, 69], .045, 1400)
drone(c('end') - .5, DUR, [50, 57, 62, 66], .04, 1000)
for e in EV:
    if e['type'] == 'hit': place(fol, boom(.4), e['t'], 1.0, 0)
    elif e['type'] == 'sting': place(fol, boom(.4), e['t'], 1.0, 0)
    elif e['type'] == 'blast':   # a nuclear blast far away: a deep boom and a long rumble
        kk = e.get('k', 1); d = 4.5; u = U(d); r = lp(nz(d), 140) * np.exp(-u / 1.6) * np.clip(u / .08, 0, 1) * 1.6
        b_ = boom(.9); r[:len(b_)] += b_; place(fol, r * kk, e['t'], 1.0, 0)
    elif e['type'] == 'whoosh': u = U(.5); place(fol, bp(nz(.5), 400, 3000) * np.sin(np.pi * u / .5) ** 2 * .1, e['t'] - .25, 1.0, 0)
for e in EV:
    if e['type'] == 'ding': place(fol, ding(.6), e['t'], 1.0, 0)
# narration, compressed; levels set from the speech
vo = np.zeros((N, 2), np.float32); vm = np.zeros(N)
for e in EV:
    if e['type'] != 'vo': continue
    fp = os.path.join(HERE, 'vo', e['id'] + '.wav')
    if not os.path.exists(fp): continue   # no narration yet (preview without the voice)
    x, sr = sf.read(fp)
    if x.ndim > 1: x = x.mean(1)
    x = soxr.resample(x, sr, SR); x = hp(x, 80) / (np.abs(x).max() + 1e-9) * .7
    x = compress(x, thr=.2, ratio=3.0, att=.003, rel=.12)
    fl = int(.012 * SR); x[:fl] *= np.linspace(0, 1, fl); x[-fl:] *= np.linspace(1, 0, fl)   # no clicks where a line starts or stops
    place(vo, x, e['t'], 1.0, 0.0); vm[int(e['t'] * SR):int(e['t'] * SR) + len(x)] = 1
m_ = vm > 0
HASVO = m_.any()
if not HASVO: m_ = np.ones(N, bool)
if HASVO: vo *= 10 ** ((-16.0 - 20 * np.log10(rms(vo[m_]))) / 20)
bed = amb + mus * .9 + fol * .9
bed *= 10 ** ((-24.0 - 20 * np.log10(rms(bed[m_]))) / 20)
K = int(.25 * SR); cs_ = np.cumsum(np.r_[np.zeros(K // 2 + 1), vm, np.zeros(K)])
duck = 1 - .4 * np.clip((cs_[K:K + N] - cs_[:N]) / K * 1.5, 0, 1)
mix = vo + bed * duck[:, None]
mix *= np.clip((DUR - tt) / 1.2, 0, 1)[:, None] ** 1.2
mix = np.stack([limit(mix[:, c], .92) for c in range(2)], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR)
print(f'mix.wav {DUR}s | voice {20*np.log10(rms(vo[m_])):.1f} dB, beds {20*np.log10(rms((bed*duck[:,None])[m_])):.1f} dB while speaking')
