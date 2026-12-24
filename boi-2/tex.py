"""Фактуры для «Снеговик против Пряника»: всё из формул (бесшовный шум через FFT). python tex.py OUT_DIR"""
import sys, numpy as np; from PIL import Image, ImageDraw, ImageFilter
OUT = sys.argv[1]; N = 1024; rng = np.random.default_rng(5); ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1)); rgb = lambda h: np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); mix = lambda a, b, t: a + (b - a) * np.asarray(t)[..., None]
fx, fy = np.meshgrid(np.fft.fftfreq(N) * N, np.fft.fftfreq(N) * N)
def noise(lo, hi, b=1., ax=1., ay=1.):   # полоса частот, повторяется без швов; ax, ay — вытянутость
    r = np.hypot(fx * ax, fy * ay); m = ss(lo * .6, lo, r) * (1 - ss(hi, hi * 1.5, r)) / np.maximum(r, 1) ** b; o = np.fft.ifft2(np.fft.fft2(rng.standard_normal((N, N))) * m).real; return o / o.std()
def warp(a, dx, dy): yy, xx = np.mgrid[0:N, 0:N]; return a[(yy + dy).astype(int) % N, (xx + dx).astype(int) % N]
def save(n, c, h=None):   # цвет + высота в альфе
    a = np.clip(c, 0, 1); a = np.dstack([a, np.clip(h, 0, 1)]) if h is not None else a; Image.fromarray((a * 255).round().astype(np.uint8)).save(f'{OUT}/{n}.png')
n01 = lambda h: (h - h.min()) / (h.max() - h.min())
# --- пряник: поры, трещинки, корица, сахар
pit = ss(1.35, 2.3, noise(22, 60, .3)) + .7 * ss(1.7, 2.6, noise(60, 130, .2)); cr = noise(4, 13, .6); cr = warp(cr, noise(20, 60) * 5, noise(20, 60) * 5); crack = ss(.075, .0, np.abs(cr)) * ss(.1, .9, noise(3, 7)); grain = noise(90, 300, .2); big = noise(3, 14, 1.2)
h = .5 + .055 * big + .030 * noise(16, 60, .6) + .020 * grain - .20 * np.clip(pit, 0, 1) - .17 * crack; c = mix(rgb('#c58544'), rgb('#a5622b'), ss(-1.2, 1.4, noise(3, 20, 1.))); c = mix(c, rgb('#dba25e'), .35 * ss(.6, 2., noise(10, 50, .6))); c = c * (1 + .045 * grain)[..., None]; c = mix(c, rgb('#5e2f12'), .62 * np.clip(pit, 0, 1)); c = mix(c, rgb('#5a2c10'), .6 * crack); c = mix(c, rgb('#4a220c'), .7 * ss(2.5, 3.2, noise(80, 200, .1))); c = mix(c, rgb('#f6dfb4'), .6 * ss(2.7, 3.3, noise(110, 260, .1))); save('cookie', c, h)
# --- вязка: петли «косичкой»
K = 10; yy, xx = np.mgrid[0:N, 0:N] / N * K; H = np.zeros((N, N)); R2 = 1.35
for row in (-1, 0, 1, 2):
    for s in (-1, 1):
        cy = (np.floor(yy * R2) + row + .5) / R2; u = (xx % 1) - .5 - s * .235; v = (yy - cy); a = s * .52; p, q = u * np.cos(a) - v * np.sin(a), u * np.sin(a) + v * np.cos(a); d = np.sqrt((p / .235) ** 2 + (q / .66) ** 2); H = np.maximum(H, np.sqrt(np.clip(1 - d ** 2, 0, 1)) * (.86 + .14 * np.cos((p * 34 + q * 16))) - .02 * (row == 2))
fib = noise(120, 330, .1); H = np.clip(H + .035 * fib, 0, 1); save('knit', np.repeat((.42 + .60 * ss(0, .85, H) + .035 * fib)[..., None], 3, 2), H)
# --- снег
sn = .5 + .13 * noise(3, 40, 1.1) + .035 * noise(40, 330, .4); save('snow', np.repeat(np.clip(.93 + .03 * noise(8, 200, .7), 0, 1)[..., None], 3, 2), sn)
# --- кора и доски
rd = 1 - np.abs(noise(5, 40, .8, 1., 5.)); rd = warp(rd, noise(4, 20) * 9, noise(4, 20) * 9); b = np.clip(n01(rd) + .06 * noise(40, 250, .4), 0, 1); save('bark', mix(rgb('#20130c'), rgb('#7d5a40'), ss(.45, .98, b)) * (1 + .08 * noise(60, 300, .3))[..., None], b)
gr = noise(6, 260, .55, .9, 26.); wv = warp(gr, 0 * gr + 7 * noise(2, 6), 0 * gr); kn = np.zeros((N, N)); 
for _ in range(7): cx, cy, r = rng.uniform(0, N), rng.uniform(0, N), rng.uniform(9, 20); Y, X = np.mgrid[0:N, 0:N]; dx, dy = np.abs(X - cx), np.abs(Y - cy); d = np.hypot(np.minimum(dx, N - dx) / r, np.minimum(dy, N - dy) / (r * 1.8)); kn = np.maximum(kn, ss(1.15, .75, d)); wv = wv + 1.2 * np.sin(d * 5) * np.exp(-d * .8)
sp = ss(1.5, 2.3, noise(3, 120, .5, 1., 40.)); save('wood', mix(mix(rgb('#6f5038'), rgb('#a07a56'), ss(-1.6, 1.8, wv)), rgb('#24150c'), np.clip(.8 * sp + .75 * kn, 0, 1)), np.clip(.6 + .13 * wv - .4 * sp - .2 * kn, 0, 1))
# --- еловая лапа (прозрачный фон): стебель влево-вправо, иголки вниз и вверх
W, HH = 1024, 512; im = Image.new('RGBA', (W * 2, HH * 2), (26, 52, 40, 0)); d = ImageDraw.Draw(im); r = np.random.default_rng(3)
def spray(x0, y0, x1, y1, ln, n, k):
    for i in range(n):
        t = i / n; x, y = x0 + (x1 - x0) * t, y0 + (y1 - y0) * t; a0 = np.arctan2(y1 - y0, x1 - x0)
        for s in (-1, 1): a = a0 + s * r.uniform(.55, 1.05); L = ln * r.uniform(.7, 1.1) * (1 - .55 * t ** 3); v = r.uniform(.55, 1.25); col = (int(30 * v), int(64 * v), int(46 * v), 255); d.line([x, y, x + np.cos(a) * L, y + np.sin(a) * L], fill=col, width=k)
    d.line([x0, y0, x1, y1], fill=(66, 44, 30, 255), width=k * 2)
spray(20, 470, 2000, 520, 92, 330, 6)
for i in range(15): x = 120 + i * 118; L = 420 * (1 - (i / 17)) + 90; s = -1 if i % 2 else 1; spray(x, 470 + x * .025, x + L * .86, 470 + s * L * .62 + x * .02, 74, 130, 6)
im = im.resize((W, HH), Image.LANCZOS); im.save(f'{OUT}/fir.png')
# --- дальний лес: слои ёлок в тумане, луна за облаком
W, HH = 3072, 1536; A = np.zeros((HH, W, 3)); y = np.linspace(0, 1, HH)[:, None]; A[:] = mix(mix(rgb('#0a1530'), rgb('#1b3564'), ss(0, .55, y)), rgb('#4e76a6'), ss(.42, .82, y)); X = np.arange(W)[None] / W; g = np.exp(-(((X - .70) / .17) ** 2 + ((y - .30) / .24) ** 2)); A += g[..., None] * rgb('#5b86bd') * .75
for _ in range(420): i, j = rng.integers(0, int(HH * .5)), rng.integers(0, W); A[i:i + 2, j:j + 2] += rng.uniform(.15, .7)
for L, (n, y0, hh, col, fog) in enumerate([(90, .80, .34, '#3f6592', .55), (64, .84, .46, '#294a74', .40), (44, .90, .62, '#152c4b', .26), (24, .97, .80, '#0a182b', .10)]):
    m = Image.new('L', (W, HH), 0); q = ImageDraw.Draw(m); snw = Image.new('L', (W, HH), 0); qs = ImageDraw.Draw(snw)
    for i in range(n):
        cx = (i + rng.uniform(-.4, .4)) / n * W; h_ = hh * HH * rng.uniform(.62, 1.05); w_ = h_ * rng.uniform(.17, .24); base = y0 * HH + rng.uniform(-10, 14); T = int(h_ / 15) + 6; q.rectangle([cx - w_ * .06, base - h_ * .5, cx + w_ * .06, base + 30], fill=255)
        for t in range(T):
            f = t / T; yy_ = base - h_ + h_ * f * .96; ww = w_ * (f ** .85) * rng.uniform(.82, 1.12) + 3; dp = h_ / T * rng.uniform(1.4, 2.2); pts = [(cx, yy_ - dp * .4)]; k = 7
            for u in range(k + 1): e = u / k * 2 - 1; pts.append((cx + e * ww, yy_ + dp * (.55 + .5 * abs(e)) + rng.uniform(-3, 5)))
            q.polygon(pts, fill=255)
            for s in (-1, 1):
                if rng.random() < .75: e0, e1 = rng.uniform(.15, .5), rng.uniform(.65, 1.); qs.line([cx + s * e0 * ww, yy_ + dp * (.30 + .5 * e0), cx + s * e1 * ww, yy_ + dp * (.42 + .5 * e1)], fill=int(rng.uniform(90, 230)), width=max(2, int(h_ / 170)))
    m = np.asarray(m.filter(ImageFilter.GaussianBlur(1.1 + .5 * (3 - L)))) / 255.; s_ = np.asarray(snw.filter(ImageFilter.GaussianBlur(1.3))) / 255. * m; A = mix(A, 1., 0 * m) * (1 - m[..., None]) + rgb(col) * m[..., None]; A += s_[..., None] * rgb('#8fb4e0') * (.38 - .05 * L); mist = ss(y0 - .34, y0 + .02, y) * fog * (1 + .25 * np.sin(X * 23 + L * 2)); A = mix(A, rgb('#6f97c6') * (1 - .12 * L), np.clip(mist, 0, 1) * np.ones((HH, W)))
A[int(.955 * HH):] = A[int(.955 * HH)]; save('forest', A)
print('готово')
