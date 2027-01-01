"""Голос + тихое пианино. python fon.py ГОЛОС.wav ВЫХОД.wav [секунд]"""
import sys, numpy as np, soundfile as sf
v, SR = sf.read(sys.argv[1]); v = v if v.ndim == 1 else v.mean(1); v = v[:int(float(sys.argv[3]) * SR)] if len(sys.argv) > 3 else v; v = np.concatenate([np.zeros(int(.4 * SR)), v, np.zeros(int(1.4 * SR))]); N = len(v); m = np.zeros(N + SR * 6); r = np.random.default_rng(1)
def nota(f, d=4.2, g=1.): t = np.arange(int(d * SR)) / SR; return g * sum(a * np.sin(2 * np.pi * f * k * (1 + .0004 * k * k) * t) * np.exp(-t * (1. + .75 * k)) for k, a in ((1, 1), (2, .45), (3, .18), (4, .08))) * np.minimum(1, t / .006)
H = lambda n: 440 * 2 ** ((n - 69) / 12); AK = [(45, 60, 64, 69), (41, 57, 60, 65), (48, 60, 64, 67), (43, 59, 62, 67)]; z = 0; i = 0
while z < N / SR:
    a = AK[i % 4]; i += 1
    for k, (n, dt) in enumerate(((a[0], 0), (a[1], .42), (a[2], .84), (a[3], 1.26), (a[2] + 12, 1.68), (a[1] + 12, 2.1))): x = nota(H(n), g=(.9 if k == 0 else .5) * r.uniform(.85, 1)); s = int((z + dt + r.uniform(0, .015)) * SR); e = min(len(m), s + len(x)); m[s:e] += x[:e - s]
    z += 2.8
m = m[:N]; d = m.copy(); [d.__iadd__(np.concatenate([np.zeros(q), m[:-q]]) * g) for q, g in ((int(.09 * SR), .3), (int(.17 * SR), .2), (int(.31 * SR), .12))]; d /= np.abs(d).max(); f = np.ones(N); f[:SR] = np.linspace(0, 1, SR); f[-int(1.2 * SR):] = np.linspace(1, 0, int(1.2 * SR)); sf.write(sys.argv[2], np.tanh(v * 1.0 + d * f * .075), SR)
