#!/usr/bin/env python3
"""«Пешком до Мекки» · серия 1 — sound: a plucked dombra theme and a frame drum (both synthesised here), pads, steps, coins, laughter, a fire, engines, beads; narration.
Run: LIB=<library> $LIB/.venv/bin/python mix.py   (reads out/events.json)"""
import os, sys, json
import numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ['LIB']; sys.path.insert(0, LIB)
from core.audio.sfx import SR, bp, lp, hp, add, compress, limit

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

def ks(m_, d=2.2, bright=.55, seed=0):   # a plucked string (Karplus–Strong): the dombra
    P = int(round(SR / (440 * 2 ** ((m_ - 69) / 12)))); r = np.random.default_rng(int(m_ * 10) + seed); y = r.uniform(-1, 1, P + 1); y = bright * y + (1 - bright) * np.convolve(y, np.ones(6) / 6, 'same'); out = [y[:P]]; cur = y[:P]
    for _ in range(int(d * SR / P)): cur = .5 * (cur + np.roll(cur, 1)) * .9965; out.append(cur)
    x = np.concatenate(out)[:int(d * SR)]; u = np.arange(len(x)) / SR; return hp(x * np.exp(-u / (d * .45)), 90)
KS = {}
def pluck(m_, t, g_, pan=0.):
    if m_ not in KS: KS[m_] = ks(m_)
    place(mus, KS[m_], t, g_, pan)
def drum(t, g_, lo=62): u = U(.6); place(mus, (np.sin(2 * np.pi * (lo * u + 9 * (1 - np.exp(-u / .03)))) * np.exp(-u / .16) + lp(nz(.6), 900) * np.exp(-u / .03) * .35) * g_, t)
def pad(t0, t1, notes, amp, cut=1300):
    i0, i1 = int(t0 * SR), min(N, int(t1 * SR)); u = np.arange(i1 - i0) / SR; env = np.clip(u / 1.2, 0, 1) * np.clip((t1 - t0 - u) / .9, 0, 1) * amp
    for c, dd in ((0, .003), (1, -.003)):
        x = sum(np.sin(2 * np.pi * 440 * 2 ** ((m - 69) / 12) * (1 + k * dd) * u + k) + .4 * np.sin(4 * np.pi * 440 * 2 ** ((m - 69) / 12) * (1 - k * dd) * u) for m in notes for k in (-1, 1)); mus[i0:i1, c] += lp(x, cut) * env
B = 60 / 92; T_ = [62, 65, 67, 69, 67, 65, 62, 60, 62, 65, 69, 72, 70, 69, 67, 65]   # the theme, D minor
def theme(t0, t1, g_, dr=0., step=.5, sh=0):
    k = 0
    while t0 + k * B * step < t1 - .15:
        t = t0 + k * B * step; pluck((50 if (k // 8) % 2 == 0 else 48) + sh, t, g_ * (.75 if k % 2 == 0 else .4), -.25)
        if k % 2 == 0: pluck(T_[(k // 2) % 16] + sh, t, g_, .15); pluck(T_[(k // 2) % 16] + sh - 5, t + .012, g_ * .45, .3)
        if dr and k % 4 == 0: drum(t, dr)
        if dr and k % 8 in (3, 6): drum(t, dr * .5, 95)
        k += 1
c = cue; HOT0, HOT1 = c['day5'], c['fall'] + .7
theme(.3, c['ata'] - .1, .34, .5); pad(0, c['ata'], [38, 50, 57], .05)
theme(c['ata'] + .1, c['vow'], .2, 0, 1); pad(c['ata'], c['friends'], [46, 53, 58, 62], .045); theme(c['vow'] + .1, c['friends'], .2, 0, 1)
theme(c['friends'], c['leave'], .16, .22, .5, 5); pad(c['leave'], c['day5'], [41, 53, 57, 60], .045); theme(c['leave'] + .1, c['day5'], .32, .5)
pad(c['day5'], c['water'], [38, 45, 50], .05, 900); theme(c['day5'], c['water'], .15, .2, 1); pad(c['water'], c['fall'] + .7, [38, 44, 50, 56], .055, 1000)
k = 0
while c['water'] + k * .62 < c['lake']: drum(c['water'] + k * .62, .3, 52); k += 1
k = 0
while c['lake'] + k * .31 < c['mirage']: drum(c['lake'] + k * .31, .3 + .03 * k, 58); k += 1
pad(c['jeep'], c['father'], [31, 38, 43], .07, 700); pad(c['father'], c['choice'], [34, 41, 46, 53], .06, 1100); pluck(57, c['father'] + 2.0, .3); pluck(53, c['father'] + 2.5, .3); pluck(50, c['father'] + 3.0, .3)
theme(c['choice'] + .1, DUR - .4, .3, .45); pad(c['choice'], DUR, [38, 50, 57], .05)
bedw = lp(nz(DUR + 1)[:N], 420) * (.6 + .4 * np.sin(2 * np.pi * .11 * tt)); amb += np.stack([bedw, np.roll(bedw, 700)], 1) * .035
for e in EV:
    t, ty = e['t'], e['type']; d = e.get('d', 1); g0 = e.get('g', 1)
    if ty == 'steps' or ty == 'run':
        rate = 4.1 if ty == 'run' else 2.05; k = 0
        while k / rate < d - .1: u = U(.16); place(fol, (bp(nz(.16), 500, 3800) * np.exp(-u / .03) * .5 + np.sin(2 * np.pi * 85 * u) * np.exp(-u / .03) * .6) * .3, t + .1 + k / rate, 1., .15 * (-1) ** k); k += 1
    elif ty == 'breeze' or ty == 'heat':
        u = U(d); env = np.clip(u / .5, 0, 1) * np.clip((d - u) / .5, 0, 1); x = bp(nz(d), 300, 1400) * (.6 + .4 * np.sin(2 * np.pi * .35 * u)) * .1
        if ty == 'heat': x += np.sin(2 * np.pi * 4300 * u) * (.5 + .5 * np.sin(2 * np.pi * 17 * u)) * (.5 + .5 * np.sin(2 * np.pi * .4 * u)) * .008   # cicadas, very soft
        place(amb, x * env, t)
    elif ty == 'hit': u = U(1.6); place(mus, np.tanh(np.sin(2 * np.pi * (40 * u + 8 * (1 - np.exp(-u / .04)))) * np.exp(-u / .5) * 1.6 + lp(nz(1.6), 300) * np.exp(-u / .12)) * .6, t)
    elif ty == 'whoosh' or ty == 'down': u = U(.9); place(fol, bp(nz(.9), 250, 2200) * np.sin(np.pi * np.clip(u / .9, 0, 1)) ** 2 * .3, max(0, t - .3)); 
    elif ty == 'pop': u = U(.22); place(fol, np.sin(2 * np.pi * (520 * u + 27 * (1 - np.exp(-u / .03)))) * np.exp(-u / .06) * .3, t)
    elif ty == 'bell': u = U(2.5); place(mus, sum(a_ * np.sin(2 * np.pi * f * u) * np.exp(-u / q) for f, a_, q in ((587, .5, .9), (1174, .22, .6), (1762, .1, .35))) * .3, t)
    elif ty == 'coin': u = U(.5); f = rng.uniform(.94, 1.06); place(fol, (np.sin(2 * np.pi * 3100 * f * u) + .6 * np.sin(2 * np.pi * 4700 * f * u)) * np.exp(-u / .08) * .11, t, 1., rng.uniform(-.3, .3))
    elif ty in ('bead', 'snap', 'beads'):
        for q in range(9 if ty == 'beads' else 1): u = U(.07); f = rng.uniform(1300, 2100); place(fol, (np.sin(2 * np.pi * f * u) * np.exp(-u / .012) + bp(nz(.07), 1500, 5000) * np.exp(-u / .005) * .5) * (.55 if ty == 'snap' else .3) * g0, t + q * .045 + rng.uniform(0, .02), 1., rng.uniform(-.5, .5))
        if ty == 'snap': u = U(.12); place(fol, bp(nz(.12), 900, 5000) * np.exp(-u / .012) * .7, t)
    elif ty == 'laughs':
        for v, (f0_, rt) in enumerate(((190, 5.2), (150, 4.6), (225, 5.8))):
            u = U(d); ph = (u * rt + v * .3) % 1; f = f0_ * (1.15 - .25 * ph) * (1 - .1 * (u / d)); src = sum(np.sin(2 * np.pi * h * np.cumsum(f) / SR) / h ** .8 for h in range(1, 12)); x = bp(src, 500, 1300) + .5 * bp(src, 1000, 2600); place(fol, x * np.exp(-ph / .3) * np.clip(ph / .06, 0, 1) * np.clip((d - u) / .5, 0, 1) * .05, t, 1., (-.4, .4, 0)[v])
    elif ty == 'door': u = U(.5); place(fol, bp(nz(.5), 200, 1500) * np.exp(-u / .05) * .5 + np.sin(2 * np.pi * 90 * u) * np.exp(-u / .06) * .4, t)
    elif ty == 'fire': u = U(d); place(amb, lp(nz(d), 500) * .12 * np.clip(u / .2, 0, 1) * np.clip((d - u) / .2, 0, 1), t); [place(fol, bp(nz(.03), 1200, 5000) * np.exp(-U(.03) / .005) * rng.uniform(.1, .3), t + rng.uniform(0, d - .05), 1., .3) for _ in range(int(d * 9))]
    elif ty == 'eagle': u = U(1.1); f = 2100 - 700 * u + 90 * np.sin(2 * np.pi * 11 * u); place(fol, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * u / 1.1) ** .6 * .045, t, 1., -.4)
    elif ty == 'engine': u = U(d); f = (36 if e.get('deep') else 46) * (1.35 - .35 * np.clip(u / d, 0, 1)); x = sum(np.sin(2 * np.pi * h * np.cumsum(f) / SR + h) / h for h in range(1, 9)); place(fol, lp(x + nz(d) * .5, 420) * np.clip(u / .35, 0, 1) * np.clip((d - u) / .6, 0, 1) * .22, t)
    elif ty == 'brake': u = U(.8); place(fol, bp(nz(.8), 1800, 6000) * np.exp(-u / .22) * np.clip(u / .03, 0, 1) * .16, t)
    elif ty == 'motor': u = U(d); place(fol, lp(np.sign(np.sin(2 * np.pi * 118 * u)), 700) * np.clip(u / .05, 0, 1) * np.clip((d - u) / .08, 0, 1) * .05, t)
    elif ty == 'drop': u = U(.3); place(fol, np.sin(2 * np.pi * (900 * u + 30 * (1 - np.exp(-u / .02)))) * np.exp(-u / .05) * .35, t)
    elif ty == 'shine':
        u = U(d); [place(mus, np.sin(2 * np.pi * f * U(1.2)) * np.exp(-U(1.2) / .4) * .05, t + i * .22, 1., rng.uniform(-.5, .5)) for i, f in enumerate(rng.choice([1174, 1396, 1760, 2093, 2349], int(d / .22)))]
    elif ty == 'thud': u = U(.5); place(fol, (np.sin(2 * np.pi * 58 * u) * np.exp(-u / .1) + lp(nz(.5), 700) * np.exp(-u / .06)) * .8, t)
    elif ty == 'heart':
        k = 0
        while k * .85 < d - .4:
            for o, gg in ((0, 1), (.17, .6)): u = U(.25); place(mus, np.sin(2 * np.pi * 50 * u) * np.exp(-u / .06) * .55 * gg, t + k * .85 + o)
            k += 1
# narration, compressed; levels set from the speech
vo = np.zeros((N, 2), np.float32); vm = np.zeros(N)
for e in EV:
    if e['type'] != 'vo': continue
    x, sr = sf.read(os.path.join(HERE, 'vo', e['id'] + '.wav'))
    if x.ndim > 1: x = x.mean(1)
    x = soxr.resample(x, sr, SR); x = hp(x, 80) / (np.abs(x).max() + 1e-9) * .7
    x = compress(x, thr=.2, ratio=3.0, att=.003, rel=.12)
    fl = int(.012 * SR); x[:fl] *= np.linspace(0, 1, fl); x[-fl:] *= np.linspace(1, 0, fl)   # no clicks where a line starts or stops
    place(vo, x, e['t'], 1.0, 0.0); vm[int(e['t'] * SR):int(e['t'] * SR) + len(x)] = 1
m_ = vm > 0
vo *= 10 ** ((-16.0 - 20 * np.log10(rms(vo[m_]))) / 20)
bed = amb + mus * .9 + fol * .9
bed *= 10 ** ((-25.5 - 20 * np.log10(rms(bed[m_]))) / 20)
K = int(.25 * SR); cs_ = np.cumsum(np.r_[np.zeros(K // 2 + 1), vm, np.zeros(K)])
duck = 1 - .4 * np.clip((cs_[K:K + N] - cs_[:N]) / K * 1.5, 0, 1)
mix = vo + bed * duck[:, None]
mix *= np.clip((DUR - tt) / 1.2, 0, 1)[:, None] ** 1.2
mix = np.stack([limit(mix[:, c], .92) for c in range(2)], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR)
print(f'mix.wav {DUR}s | voice {20*np.log10(rms(vo[m_])):.1f} dB, beds {20*np.log10(rms((bed*duck[:,None])[m_])):.1f} dB while speaking')
