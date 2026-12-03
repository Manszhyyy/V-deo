# mix.py : the explainer soundtrack — the narrator lines, a soft 100 bpm beat ducked under the voice, whooshes and booms into each step, pops and typing clicks
import json, numpy as np, soundfile as sf, os
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 48000
d = json.load(open(HERE + '/out/events.json')); DUR = d['dur']; EV = d['ev']; N = int(SR * (DUR + .5)); out = np.zeros(N); rng = np.random.default_rng(3)
def place(sig, t, g=1.0):
    i = int(t * SR)
    if i < 0: sig = sig[-i:]; i = 0
    j = min(N, i + len(sig))
    if i < N: out[i:j] += sig[:j - i] * g
U = lambda d: np.arange(int(d * SR)) / SR
def lp(x, k):
    from scipy.signal import lfilter
    return lfilter([k], [1, k - 1], x)
B = 60 / 100; bass = [36, 36, 39, 34]; hz = lambda m: 440 * 2 ** ((m - 69) / 12)
for k in range(int(DUR / B * 2)):
    t = k * B / 2
    if k % 2 == 0:
        u = U(.35); place(np.sin(2 * np.pi * (50 + 110 * np.exp(-u / .03)) * u) * np.exp(-u / .12) * .9, t)
        m = bass[(k // 8) % 4]; u = U(B * .9); place(np.tanh(2.5 * np.sin(2 * np.pi * hz(m) * u)) * np.exp(-u / .35) * .22, t)
    if k % 4 == 2: u = U(.2); place(rng.standard_normal(len(u)) * np.exp(-u / .05) * .25 + np.sin(2 * np.pi * 190 * u) * np.exp(-u / .04) * .3, t)
    u = U(.05); place(np.diff(rng.standard_normal(len(u) + 1)) * np.exp(-u / .012) * .08, t)
# soft pad underneath
u = np.arange(N) / SR; pad = sum(np.sin(2 * np.pi * hz(m) * u + i) for i, m in enumerate([48, 55, 60, 63])) * .025; pad *= np.clip(u / 1.5, 0, 1) * np.clip((DUR + .3 - u) / 1.5, 0, 1); out += pad
vox = np.zeros(N)
for e in EV:
    if e['type'] == 'vo':
        y, sr = sf.read(HERE + '/vo/' + e['id'] + '.wav'); y = y.mean(1) if y.ndim > 1 else y
        y = np.interp(np.arange(int(len(y) * SR / sr)) * sr / SR, np.arange(len(y)), y); i = int(e['t'] * SR); j = min(N, i + len(y)); vox[i:j] += y[:j - i]
env = np.convolve(np.abs(vox), np.ones(4800) / 4800, 'same'); duck = 1 - .6 * np.clip(env / (env.max() * .25 + 1e-9), 0, 1)
out *= duck * .55
pops = 0
for e in EV:
    t, ty = e['t'], e['type']
    if ty == 'pop':
        pops += 1
        u = U(.12); place(np.sin(2 * np.pi * (600 + 900 * np.exp(-u / .02)) * u) * np.exp(-u / .035) * .12, t)
    elif ty == 'click': u = U(.03); place(np.diff(rng.standard_normal(len(u) + 1)) * np.exp(-u / .004) * (.08 + .05 * rng.random()), t)
    elif ty == 'tick': u = U(.06); place(np.sin(2 * np.pi * 2400 * u) * np.exp(-u / .01) * .12, t)
    elif ty == 'whoosh':   # a soft tonal swish (rising sine), not noise — noise sounded like sweeping
        u = U(.42); f = 260 * (3.0 ** (u / .42)); ph = 2 * np.pi * np.cumsum(f) / SR; env = np.sin(np.pi * np.clip(u / .42, 0, 1)) ** 3; place((np.sin(ph) + .3 * np.sin(2 * ph)) * env * .09, t - .2)
    elif ty == 'boom':
        u = U(1.2); place(np.sin(2 * np.pi * (40 + 60 * np.exp(-u / .08)) * u) * np.exp(-u / .45) * .5, t)
    elif ty == 'ding':
        u = U(1.5); place(sum(np.sin(2 * np.pi * f * u) for f in [1318, 1976, 2637]) * np.exp(-u / .5) * .12, t)
out = out + vox * 1.0
out /= max(1e-9, np.abs(out).max()) / .8
sf.write(HERE + '/out/mix.wav', out, SR)
print('mix', round(DUR, 2), 's,', len(EV), 'events')
