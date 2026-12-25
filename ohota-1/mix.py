"""Звук «Кто на тебя охотится?»: голос + свои эффекты, без музыки. python mix.py ВЫХОД.wav (время берёт из out/tl.json)"""
import json, sys, numpy as np, soundfile as sf; from scipy.signal import butter, sosfilt, resample_poly, fftconvolve
SR = 48000; TL = json.load(open('out/tl.json')); N = int((TL['dur'] + .5) * SR); r = np.random.default_rng(3); S = {s['n']: s for s in TL['shots']}; X = np.zeros((2, N)); D = np.zeros((2, N))
bp = lambda x, a, b, o=2: sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x); lp = lambda x, f, o=2: sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x); hp = lambda x, f, o=2: sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
T = lambda d: np.arange(int(d * SR)) / SR; ns = lambda d: r.standard_normal(int(d * SR)); ex = lambda d, k: np.exp(-T(d) * k)
def add(x, t, g=1., pan=0., b=None):
    b = X if b is None else b; i = int(t * SR); x = x[:max(0, N - i)] if i >= 0 else x[-i:]; i = max(0, i); b[0, i:i + len(x)] += x * g * min(1, 1 - pan); b[1, i:i + len(x)] += x * g * min(1, 1 + pan)
fade = lambda x, a=.02, b=.05: x * np.clip(np.arange(len(x)) / SR / a, 0, 1) * np.clip((len(x) - np.arange(len(x))) / SR / b, 0, 1); nrm = lambda x: x / (np.abs(x).max() + 1e-9)
sweep = lambda f0, f1, d, k=1.: np.sin(2 * np.pi * np.cumsum(f1 + (f0 - f1) * np.exp(-T(d) * k)) / SR)
def boom(d=1.6, f0=130, f1=36): return nrm(np.tanh(1.8 * sweep(f0, f1, d, 14) * ex(d, 3.2)) + .5 * lp(ns(d), 900) * ex(d, 16) + .25 * lp(ns(d), 180) * ex(d, 3))
def tick(): return nrm(bp(ns(.05), 1800, 5200) * ex(.05, 120) + .8 * np.sin(2 * np.pi * 950 * T(.05)) * ex(.05, 90))
def whoosh(d=.5, a=300, b=3500, up=True):
    x = ns(d); u = T(d) / d; e = np.sin(np.pi * u ** (1.7 if up else .6)) ** 2; o = np.zeros(len(x)); fs = np.geomspace(a, b, 7)
    for i, f in enumerate(fs): c = i / 6 if up else 1 - i / 6; o += bp(x, f * .75, f * 1.35) * np.exp(-((u - c) / .22) ** 2)
    return nrm(o * e)
def sting(d=1.6, base=(622, 659, 880, 932)):   # резкий «струнный» аккорд
    t = T(d); o = sum(np.sign(np.sin(2 * np.pi * f * t * (1 + .004 * np.sin(2 * np.pi * 6 * t + i))) ) * .5 + np.sin(2 * np.pi * f * 2 * t) * .3 for i, f in enumerate(base)); return nrm(bp(o, 350, 4200) * np.minimum(1, t / .006) * ex(d, 2.8))
def metal(d=.9, f=2100, k=5): t = T(d); return nrm(sum(np.sin(2 * np.pi * f * m * t + i) * np.exp(-t * k * (1 + i * .5)) / (1 + i * .6) for i, m in enumerate((1, 1.51, 2.27, 2.93, 3.86))) + .6 * hp(ns(d), 4000) * ex(d, 60))
def scrape(d=.55): t = T(d); w = bp(ns(d), 2200, 6500) * (.5 + .5 * np.sin(2 * np.pi * (52 + 30 * t / d) * t)) + .35 * np.sin(2 * np.pi * np.cumsum(2300 + 700 * t / d + 60 * np.sin(2 * np.pi * 31 * t)) / SR); return nrm(w * np.sin(np.pi * np.clip(t / d, 0, 1)) ** .6)
def rip(d=.38): t = T(d); g = (r.random(len(t)) < .012 + .03 * t / d) * r.standard_normal(len(t)); return nrm(bp(fftconvolve(g, ex(.012, 420))[:len(t)], 500, 7000) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** .5 + .4 * bp(ns(d), 900, 5000) * np.sin(np.pi * t / d))
def crack(n=7, d=.7, f=420):
    o = np.zeros(int(d * SR))
    for q in np.sort(r.uniform(0, d * .7, n)): x = nrm(bp(ns(.09), f * r.uniform(.6, 1.3), f * r.uniform(4, 9)) * ex(.09, 70)); i = int(q * SR); x = x[:len(o) - i]; o[i:i + len(x)] += x * r.uniform(.4, 1)
    return nrm(o)
def rustle(d): e = np.clip(.4 + .6 * np.interp(T(d), np.linspace(0, d, int(d * 9) + 2), r.random(int(d * 9) + 2)), 0, 1); return nrm(bp(ns(d), 1500, 7500) * e ** 2)
def step(f=1., soft=True): return nrm(lp(ns(.16), 700 * f) * ex(.16, 30) + .35 * bp(ns(.16), 1500, 5000) * ex(.16, 22))
def rumble(d): return nrm(lp(ns(d), 90) * (.7 + .3 * np.sin(2 * np.pi * 7 * T(d))) + .3 * lp(ns(d), 260))
def heart(): return nrm(np.concatenate([sweep(75, 42, .16, 20) * ex(.16, 16), np.zeros(int(.09 * SR)), .75 * sweep(70, 40, .2, 20) * ex(.2, 15)]))
def growl(d=1.2, f=58): t = T(d); return nrm(lp(np.tanh(3 * np.sin(2 * np.pi * np.cumsum(f * (1 + .12 * np.sin(2 * np.pi * 23 * t) + .05 * r.standard_normal(len(t)).cumsum() / len(t) ** .5)) / SR)) * (1 + .6 * np.sin(2 * np.pi * 27 * t)), 900) + .25 * bp(ns(d), 200, 900)) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** .5
def fire(d): c = (r.random(int(d * SR)) < 16 / SR) * r.uniform(.3, 1, int(d * SR)); return .55 * nrm(lp(ns(d), 420) * (1 + .3 * np.sin(2 * np.pi * 1.7 * T(d)))) + nrm(hp(fftconvolve(c, ex(.012, 500) * r.standard_normal(int(.012 * SR)))[:int(d * SR)], 900))
def crickets(d): t = T(d); return nrm(sum(np.sin(2 * np.pi * f * t) * (np.sin(2 * np.pi * p * t + i) > .3) * (np.sin(2 * np.pi * 21 * t) ** 2) for i, (f, p) in enumerate(((4300, .9), (4720, 1.13), (3900, .71)))))
def wind(d): n = int(d * 2.5) + 2; e = np.interp(T(d), np.linspace(0, d, n), r.uniform(.35, 1, n)); return nrm(bp(ns(d), 160, 650) * e + .35 * bp(ns(d), 650, 1300) * e ** 3)
def birds(d):
    o = np.zeros(int(d * SR))
    for q in r.uniform(0, d - .4, int(d * 2.2)): f = r.uniform(2600, 4600); m = r.integers(2, 5); x = np.concatenate([np.sin(2 * np.pi * np.cumsum(f * (1 + .18 * np.sin(np.pi * T(.075) / .075))) / SR) * np.sin(np.pi * T(.075) / .075) for _ in range(m)]); i = int(q * SR); o[i:i + len(x)] += x[:len(o) - i] * r.uniform(.2, 1)
    return nrm(o)
def drone(d, f=43): t = T(d); return nrm(sum(np.sin(2 * np.pi * f * m * t * (1 + .002 * i) + i) / (1 + i) for i, m in enumerate((1, 1.006, 1.5, 2.01, 2.99))) * (.8 + .2 * np.sin(2 * np.pi * .23 * t)) + .4 * lp(ns(d), 130))
def bed(fn, a, b, g, fi=.15, fo=.2, **k): add(fade(fn(b - a, **k), fi, fo), a, g, b=D)
A = lambda n, q=0.: S[n]['a'] + q; B = lambda n: S[n]['b']; V = {v['id']: v['a'] for v in TL['vo']}
cap = lambda n, w: [c['a'] for c in TL['cap'] if A(n) <= c['a'] < B(n) and c['w'][0][0].startswith(w)][0]
# рулетка
for i, t in enumerate(TL['ticks']): add(tick(), t, .30, .15 * (-1) ** i)
for n, m in (('spinH', 'revH'), ('spinP', 'revP')): add(whoosh(1.1, 200, 2500, False), A(n), .30); bed(drone, A(n), B(m), .16, f=43 if n == 'spinH' else 55); add(boom(1.9), A(m), .95); add(whoosh(.45), A(m, -.42), .45)
add(sting(1.3), A('revH', .01), .30); add(metal(1.1, 1900, 4), A('revH', .05), .30, .3); add(growl(1.3, 62), A('revP', .25), .42); add(crack(6, .9, 300), A('revP', .05), .45); add(nrm(sum(np.sin(2 * np.pi * f * T(1.4)) for f in (110, 165, 220))) * ex(1.4, 2.2), A('revP', .01), .28)
add(whoosh(.35), A('vs', -.12), .5); add(boom(1.8, 160, 34), A('vs', .12), 1.); add(metal(1.4, 1500, 3.4), A('vs', .14), .35)
# лес
bed(crickets, A('camp'), A('scrape', .6), .050, .5, .6); bed(crickets, A('scrape', .6), A('hush', .25), .028, .5, .15); bed(fire, A('camp'), A('rule'), .12, .4, .2); bed(fire, A('rule'), B('slash'), .035); bed(fire, A('stare'), B('grab'), .06); bed(wind, A('camp'), A('morning', -.2), .085, .8, .1); bed(drone, A('scrape'), A('hush', .1), .15, 1., .1, f=41); bed(drone, A('step'), A('silence', .1), .16, .2, .1, f=36)
for i in range(4): add(step(), A('brother', .12 + i * .42), .26 - .04 * i, -.2)
for i in range(6): add(scrape(.40 + .1 * r.random()), A('scrape', .30 + i * .55), .20, .3); add(metal(.6, 2600 + 300 * r.random(), 8), A('scrape', .45 + i * .55), .13, .35)
bed(rustle, A('shadow', .1), B('shadow'), .055); add(rumble(2.6), A('shadow', .2), .18)
for q in np.arange(A('shadow', .3), A('stare'), .82): add(heart(), q, .34)
for i in range(4): add(metal(.35, 3000, 16), A('voice', .6 + i * .23), .10, .3)
for i, w in enumerate(('Раз', 'Два', 'Три')): t = cap('slash', w) + .02; add(rip(.42), t, .62, .25); add(whoosh(.28, 500, 5000), t - .16, .35, .3); add(boom(.8, 100, 45), t + .02, .35 + .12 * i); add(metal(.4, 2400, 12), t, .15, .3)
add(sting(2.2, (587, 622, 831, 880, 1245)), A('stare', .0), .52); add(boom(1.8, 150, 32), A('stare'), .85); add(growl(1.4, 95), A('stare', .55), .16)
st = A('step', .62); add(rumble(1.2), A('step', .1), .30); add(boom(1.7, 95, 30), st, 1.1); add(crack(12, 1.0, 240), A('step', .15), .50); add(crack(6, .6, 380), st, .45); bed(rustle, A('step', .1), B('step'), .14)
add(growl(1.5, 48), A('grab', .1), .42); add(crack(14, 1.3, 300), A('grab', .15), .60); add(whoosh(.5, 200, 1800), A('grab', .1), .5); add(boom(1.4, 120, 38), A('grab', .28), .75); bed(rustle, A('grab'), B('spark'), .10)
sc = lambda d=1.1, f=1250: nrm(bp(sum(np.sin(2 * np.pi * np.cumsum(f * m * (1 + .22 * np.sin(np.pi * T(d) / d) + .03 * np.sin(2 * np.pi * 11 * T(d)))) / SR) / m for m in (1, 2, 3)) + .5 * ns(d), 700, 5500) * np.sin(np.pi * T(d) / d) ** .4); add(sc(), A('grab', .45), .17, -.3)
hit = A('spark') + (B('spark') - A('spark')) * .36
for i in range(5): add(metal(.7, 2300 + 250 * i, 7), hit - .32 - i * .33 + .06, .24, -.1); add(scrape(.2), hit - .36 - i * .33 + .06, .22, -.1)
add(nrm(lp(ns(.9), 1400) * np.minimum(1, T(.9) / .08) * ex(.9, 3.5)), hit, .75); add(whoosh(.6, 150, 1600), hit - .1, .5); bed(fire, hit, A('sink', .55), .38, .15, .35); add(growl(1.6, 72), hit + .5, .50)
for i in range(6): add(step(), A('bucket', .06 + i * .19), .30, .2 - .05 * i)
bt = A('bucket') + (B('bucket') - A('bucket')) * .70; add(whoosh(.4, 300, 2600), bt - .1, .5); add(nrm(bp(ns(1.), 500, 6000) * np.minimum(1, T(1.) / .03) * ex(1., 5)), bt + .25, .60, .2); add(nrm(hp(ns(2.6), 3200) * ex(2.6, 1.7)), bt + .35, .32, .2)
sk = A('sink') + (B('sink') - A('sink')) * .36; add(rumble(2.6), sk, .55); add(crack(16, 1.9, 260), sk, .50); add(sc(1.5, 1050), sk + .15, .17, -.2); add(boom(1.8, 110, 30), A('sink') + (B('sink') - A('sink')) * .85, .95); add(lp(rustle(1.4), 2500), sk + .4, .35)
for i in range(5): add(metal(.3, 2700 + 90 * i, 18), A('silence', .10 + i * .09), .08)
add(nrm(lp(ns(.8), 500)) * np.sin(np.pi * T(.8) / .8), A('silence', .55), .16)
# утро
bed(birds, A('morning'), A('loop', .5), .075, .3, .4); bed(birds, A('loop', .5), A('again', .8), .035, .3, .5); bed(wind, A('morning'), B('end'), .07, .3, .1); 
for a, b, dt in ((A('morning'), B('morning'), .45), (A('loop'), B('loop'), .48), (A('again'), A('again', .75), .5)):
    for i, q in enumerate(np.arange(a + .1, b - .05, dt / 2)): add(step(), q, .15, .15 * (-1) ** i)
for c in [c['a'] for c in TL['cap'] if A('loop', .3) < c['a'] < B('loop')]: add(whoosh(.3, 400, 3000), c - .2, .28)
bed(drone, A('again', 1.2), A('end', 2.1), .13, 1.2, .1, f=41); add(boom(1.3, 80, 34), A('again', .8), .35); et = A('end', 1.95); add(crack(8, 1.5, 230), A('end', .7), .30); add(sting(2.2, (554, 587, 784, 831)), et, .42); add(boom(2., 140, 30), et, .95); add(growl(1.9, 46), et + .15, .52); bed(rustle, A('end', 1.6), B('end') - 1.6, .12); add(boom(2.2, 120, 28), B('end') - 1.55, .9); 
for q in (1.15, .55): add(heart(), B('end') - q, .40)
# голос, эхо леса, приглушение фона под голосом
vo = np.zeros(N)
for v in TL['vo']:
    x, sr = sf.read(f"vo/{v['id']}.wav"); x = resample_poly(x, SR // sr, 1); x = nrm(hp(x, 70)) 
    if v['id'] == 'bro': import subprocess; y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f'asetrate={int(SR * .80)},aresample={SR},atempo=1.25', '-f', 'f32le', '-'], input=x.astype('f4').tobytes(), capture_output=True).stdout, 'f4')[:len(x)]; x = .85 * nrm(nrm(x[:len(y)]) + .55 * nrm(y))   # второй голос ниже, но в том же темпе
    x = np.tanh(1.5 * x) / np.tanh(1.5); i = int(v['a'] * SR); vo[i:i + len(x)] += x[:N - i] * (1.12 if v['id'] in ('v02', 'v04', 'v12') else 1)
ir = ns(.9) * ex(.9, 6.5); ir = bp(ir, 300, 4500); ir /= np.sqrt((ir ** 2).sum()); wet = fftconvolve(vo, ir)[:N]; env = np.convolve(np.abs(vo), np.ones(4800) / 4800, 'same'); env = np.clip(env / .10, 0, 1); duck = 1 - .45 * env
fxr = np.stack([fftconvolve(X[0], ir)[:N], fftconvolve(X[1], np.roll(ir, 331))[:N]]); M = (X * .62 + fxr * .10) * duck + D * (1 - .30 * env) + vo * .95 + wet * .07; M = np.tanh(M * 1.05); sf.write(sys.argv[1], M.T, SR); print('звук', round(N / SR, 1), 'с, пик', round(float(np.abs(M).max()), 2))
