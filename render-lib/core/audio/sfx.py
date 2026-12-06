"""Sound helpers for mix.py: FFT filters, placing, a simple compressor and limiter (numpy only)."""
import numpy as np
SR = 48000
def _fft_filter(x, lo, hi):
    x = np.asarray(x, np.float64); n = len(x)
    if n < 4: return x
    X = np.fft.rfft(x, 2 * n); f = np.fft.rfftfreq(2 * n, 1 / SR); m = np.ones_like(f)
    if lo: m *= 1 / np.sqrt(1 + (lo / np.maximum(f, 1e-6)) ** 4)
    if hi: m *= 1 / np.sqrt(1 + (f / hi) ** 4)
    return np.fft.irfft(X * m)[:n]
def lp(x, f): return _fft_filter(x, None, f)
def hp(x, f): return _fft_filter(x, f, None)
def bp(x, lo, hi): return _fft_filter(x, lo, hi)
def add(buf, x, at, g=1.0, pan=0.0):
    i = int(round(at * SR)); x = np.asarray(x, np.float32)
    if x.ndim == 1:
        l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4); x = np.stack([x * l * 1.414, x * r * 1.414], 1)
    n = min(len(x), len(buf) - i)
    if n > 0: buf[i:i + n] += x[:n] * g
def _env_fast(a, att, rel):
    B = 64; n = len(a); m = (n + B - 1) // B; pk = np.zeros(m * B); pk[:n] = a; pk = pk.reshape(m, B).max(1)
    ka, kr = np.exp(-B / (att * SR)), np.exp(-B / (rel * SR)); v = 0.0; out = np.zeros(m)
    for i in range(m):
        s = pk[i]; k = ka if s > v else kr; v = k * v + (1 - k) * s; out[i] = v
    return np.interp(np.arange(n), np.arange(m) * B + B / 2, out)
def compress(x, thr=.2, ratio=3.0, att=.003, rel=.12):
    x = np.asarray(x, np.float64); e = _env_fast(np.abs(x), att, rel)
    gain = np.where(e > thr, (thr + (e - thr) / ratio) / np.maximum(e, 1e-9), 1.0); return x * gain
def limit(x, ceil=.95):
    x = np.asarray(x, np.float64); e = _env_fast(np.abs(x), .001, .08)
    g = np.minimum(1.0, ceil / np.maximum(e, 1e-9)); y = x * g; return np.clip(y, -ceil, ceil)
