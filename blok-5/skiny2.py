"""Новые узоры: Neon, Galaxy, Toxic, Gold, Graffiti. python skiny2.py → out/sk_*.png (Chrome — просто металл, см. lico.py)"""
import numpy as np, cv2, math; from PIL import Image, ImageDraw, ImageFont, ImageFilter
N = 1024; g = np.random.default_rng(21); Y, X = np.mgrid[:N, :N].astype(np.float32); F = lambda z: ImageFont.truetype('/tmp/rubik.ttf', z)
def shum(okt=6, k0=3):   # бесшовный шум
    a = np.zeros((N, N), np.float32)
    for o in range(okt): k = k0 * 2 ** o; q = g.random((k, k)).astype(np.float32); q = np.pad(q, 2, mode='wrap'); z = cv2.resize(q, None, fx=N / k, fy=N / k, interpolation=cv2.INTER_CUBIC); m = int(2 * N / k); a += z[m:m + N, m:m + N] / 2 ** o
    return (a - a.min()) / (a.max() - a.min())
def sv(I, s, k): b = I.filter(ImageFilter.GaussianBlur(s)); return Image.fromarray(np.clip(np.asarray(I).astype(float) + np.asarray(b).astype(float) * k, 0, 255).astype('u1'))
mix = lambda a, b, t: np.float32(a) * (1 - t[..., None]) + np.float32(b) * t[..., None]; st = lambda v, a, b: np.clip((v - a) / (b - a), 0, 1); sohr = lambda a, n: cv2.imwrite(f'out/sk_{n}.png', np.clip(a, 0, 255)[..., ::-1])
# Neon: дорожки платы
I = Image.new('RGB', (N, N), (16, 12, 34)); q = ImageDraw.Draw(I); q2 = [q.rectangle((x, y, x + 62, y + 62), fill=(24, 18, 50)) for x in range(0, N, 128) for y in range(0, N, 128)]
for i in range(46):
    c = ((255, 46, 170), (40, 226, 255), (150, 80, 255))[i % 3]; x, y = (g.integers(0, 32, 2) * 32).tolist(); w = int(g.choice([5, 8, 12]))
    for _ in range(5): d = int(g.integers(0, 4)); l = int(g.integers(1, 5)) * 32; u, v = x + (l, -l, l, 0)[d], y + (0, 0, l, l)[d]; q.line((x, y, u, v), fill=c, width=w); q.ellipse((u - w / 2, v - w / 2, u + w / 2, v + w / 2), fill=c); x, y = u, v
    q.ellipse((x - 13, y - 13, x + 13, y + 13), outline=c, width=5)
sv(I, 10, .9).save('out/sk_neon.png')
# Galaxy: туманность и звёзды
a, b, c = shum(), shum(), shum(5, 4); G = mix((8, 8, 30), (70, 34, 150), st(a, .35, .75)); G = mix(G, (226, 60, 170), st(b, .55, .85) * .9); G = mix(G, (50, 170, 240), st(c, .60, .88) * .8); G += (st(a * b, .36, .62) ** 1.5)[..., None] * np.float32((255, 220, 200)); I = Image.fromarray(np.clip(G, 0, 255).astype('u1')); q = ImageDraw.Draw(I)
for x, y, r in zip(g.integers(0, N, 420), g.integers(0, N, 420), g.exponential(1.5, 420)): q.ellipse((x - r, y - r, x + r, y + r), fill=(255, 255, 255))
for x, y, r in zip(g.integers(40, N - 40, 16), g.integers(40, N - 40, 16), g.integers(14, 34, 16)): q.polygon([(x, y - r), (x + 3, y - 3), (x + r, y), (x + 3, y + 3), (x, y + r), (x - 3, y + 3), (x - r, y), (x - 3, y - 3)], fill=(255, 255, 255))
sv(I, 7, .35).save('out/sk_galaxy.png')
# Toxic: зелёная слизь течёт по тёмному металлу
n = shum(7); T = mix((34, 38, 36), (58, 62, 56), n); d = np.zeros((N, N), np.float32); D = Image.new('L', (N, N)); q = ImageDraw.Draw(D)
for r in range(2):
    y0 = r * 512; q.rectangle((0, y0, N, y0 + 90), fill=255); x = 0
    while x < N: w = int(g.integers(26, 64)); h = int(g.integers(110, 400)); q.rounded_rectangle((x, y0 + 40, x + w, y0 + h), w // 2, fill=255); q.ellipse((x - 5, y0 + h - w - 6, x + w + 5, y0 + h + 6), fill=255); x += w + int(g.integers(14, 50))
d = np.asarray(D.filter(ImageFilter.GaussianBlur(9))).astype(np.float32) / 255; m = st(d, .44, .52); gx = cv2.GaussianBlur(d, (0, 0), 6); bl = st(np.roll(gx, (7, 9), (0, 1)) - gx, .04, .22); S = mix((70, 190, 16), (176, 255, 40), n); S = mix(S, (240, 255, 200), (1 - st(np.abs(d - .74), 0, .07)) * (np.roll(d, 12, 1) < d) * .8); S = mix(S, (24, 96, 10), st(.72 - d, 0, .25) * .8); sohr(mix(T * (1 - .5 * st(d, .1, .44)[..., None]), (0, 0, 0), 0 * d) * (1 - m[..., None]) + S * m[..., None], 'toxic')
# Gold: чеканка завитками
I = Image.new('L', (N, N), 150); q = ImageDraw.Draw(I)
def zav(x, y, r, a0, s, w): P = [(x + r * (1 - t / 46) * math.cos(a0 + s * t * .24), y + r * (1 - t / 46) * math.sin(a0 + s * t * .24)) for t in range(44)]; q.line(P, fill=40, width=w, joint='curve')
for i in range(5):
    for j in range(5):
        x, y = i * 205 + 102, j * 205 + 102; s = 1 if (i + j) % 2 else -1; [zav(x + 46 * math.cos(k * math.pi / 2 + .78), y + 46 * math.sin(k * math.pi / 2 + .78), 44, k * math.pi / 2, s, 8) for k in range(4)]; q.ellipse((x - 13, y - 13, x + 13, y + 13), fill=40); [q.polygon([(x + 92 * math.cos(u), y + 92 * math.sin(u)), (x + 66 * math.cos(u + .17), y + 66 * math.sin(u + .17)), (x + 66 * math.cos(u - .17), y + 66 * math.sin(u - .17))], fill=40) for u in [k * math.pi / 2 for k in range(4)]]
h = cv2.GaussianBlur(np.asarray(I).astype(np.float32), (0, 0), 1.6); e = (h - np.roll(h, (3, 3), (0, 1))) / 110; G = mix((150, 84, 14), (255, 214, 92), st(h, 40, 150)) * (1 + .5 * e[..., None]); sohr(G, 'gold')
# Graffiti: баллончик, брызги, буквы
I = Image.new('RGB', (N, N), (236, 232, 224)); cv = ((255, 62, 108), (255, 190, 30), (34, 190, 230), (120, 70, 230), (60, 210, 120), (24, 24, 30))
for i in range(26): L = Image.new('L', (N, N)); z = ImageDraw.Draw(L); x, y = g.integers(0, N, 2).tolist(); u, v = (x + int(g.integers(-360, 360)), y + int(g.integers(-160, 160))); w = int(g.integers(40, 110)); z.line((x, y, (x + u) / 2, v, u, v), fill=255, width=w, joint='curve'); z.ellipse((x - w / 2, y - w / 2, x + w / 2, y + w / 2), fill=255); [z.line((a, max(y, v), a, max(y, v) + int(g.integers(40, 150))), fill=255, width=7) for a in g.integers(min(x, u), max(x, u) + 9, 3)]; I.paste(Image.new('RGB', (N, N), cv[i % 5]), (0, 0), L.filter(ImageFilter.GaussianBlur(2.5)))
q = ImageDraw.Draw(I)
for s_, x, y, z_, c in (('BLOK', 40, 60, 210, 1), ('5', 760, 30, 300, 0), ('BOOM', 380, 400, 190, 2), ('GO!', 30, 620, 220, 3), ('RUSH', 480, 760, 200, 4)): q.text((x + 9, y + 10), s_, font=F(z_), fill=(20, 20, 26), stroke_width=16, stroke_fill=(20, 20, 26)); q.text((x, y), s_, font=F(z_), fill=cv[c], stroke_width=7, stroke_fill=(255, 255, 255))
for x, y, r, c in zip(g.integers(0, N, 260), g.integers(0, N, 260), g.exponential(5, 260), g.integers(0, 6, 260)): q.ellipse((x - r, y - r, x + r, y + r), fill=cv[c])
I.save('out/sk_graf.png')
