"""Свои узоры скинов: python skiny.py → out/sk_*.png"""
import numpy as np, cv2, math; from PIL import Image, ImageDraw, ImageFont; g = np.random.default_rng(8); N = 1024; Y, X = np.mgrid[:N, :N]
def shum(k, s): a = cv2.resize(np.tile(g.random((k, k)), (1, 1)).astype(np.float32), (N, N), interpolation=3); return cv2.GaussianBlur(a, (0, 0), s)
p = g.random((70, 2)) * N; d = np.sort(np.stack([np.hypot((X - a + N / 2) % N - N / 2, (Y - b + N / 2) % N - N / 2) for a, b in p]), 0)[:2]; e = np.clip((d[1] - d[0]) / 30, 0, 1)[..., None]; L = np.float32((34, 26, 28)) * (.7 + .6 * shum(40, 3)[..., None]) * e + np.float32((255, 120, 26)) * (1 - e) ** 1.3 + np.float32((255, 220, 110)) * np.clip(1 - e * 4, 0, 1); cv2.imwrite('out/sk_lava.png', np.clip(L, 0, 255)[..., ::-1])
I = Image.fromarray(np.clip(np.float32((120, 178, 214)) + (shum(9, 20)[..., None] - .5) * 120, 0, 255).astype('u1')); q = ImageDraw.Draw(I)
def vet(x, y, a, l, w):
    if l < 9: return
    u, v = x + l * math.cos(a), y + l * math.sin(a); q.line((x, y, u, v), fill=(244, 251, 255), width=max(1, int(w))); [vet(x + (u - x) * t, y + (v - y) * t, a + s * 1.0, l * .42, w * .6) for t in (.3, .55, .8) for s in (-1, 1)]
[vet(x, y, a + i * math.pi / 3, l, 5) for x, y, l, a in [(*g.integers(0, N, 2), g.integers(60, 150), g.random()) for _ in range(20)] for i in range(6)]; I.save('out/sk_inei.png')
T = Image.new('RGB', (N, N), (246, 243, 230)); q = ImageDraw.Draw(T); [(q.line((i, 0, i, N), fill=(168, 198, 226), width=2), q.line((0, i, N, i), fill=(168, 198, 226), width=2)) for i in range(0, N, 40)]; q.line((812, 0, 812, N), fill=(226, 84, 84), width=6); R = (38, 62, 168); F = lambda z: ImageFont.truetype('/tmp/rubik.ttf', z)
def ruch(P, c=R, w=6): [q.line((*(np.array(a) + g.normal(0, 1.4, 2)), *(np.array(b) + g.normal(0, 1.4, 2))), fill=c, width=w) for _ in (0, 1) for a, b in zip(P, P[1:])]
kr = lambda x, y, r, n=18, a=0, b=2 * math.pi: [(x + r * math.cos(a + (b - a) * i / n), y + r * math.sin(a + (b - a) * i / n)) for i in range(n + 1)]
for ox, oy in ((90, 110), (560, 600)): ruch(kr(ox + 70, oy + 70, 62)); ruch(kr(ox + 48, oy + 52, 7, 8)); ruch(kr(ox + 92, oy + 52, 7, 8)); ruch(kr(ox + 70, oy + 72, 34, 10, .3, 2.8))
for ox, oy in ((420, 130), (110, 640)): ruch([(ox + 80 + (70 if i % 2 == 0 else 28) * math.sin(i * math.pi / 5), oy + 80 - (70 if i % 2 == 0 else 28) * math.cos(i * math.pi / 5)) for i in range(11)])
for ox, oy in ((330, 420), (640, 250)): ruch([(ox, oy + 60), (ox + 60, oy), (ox + 120, oy + 60), (ox + 120, oy + 130), (ox, oy + 130), (ox, oy + 60), (ox + 120, oy + 60)]); ruch([(ox + 45, oy + 130), (ox + 45, oy + 90), (ox + 75, oy + 90), (ox + 75, oy + 130)])
for s, x, y, c, z in (('5!', 850, 90, (214, 46, 46), 130), ('2+2=5', 120, 420, R, 74), ('БЛОК', 300, 860, R, 96), ('7', 870, 560, R, 110), ('ура', 620, 480, R, 70)): q.text((x, y), s, font=F(z), fill=c)
T.save('out/sk_tetr.png')
B = Image.new('RGB', (N, N), (22, 120, 128)); q = ImageDraw.Draw(B); [q.arc((x, y, x + 128, y + 74), 200, 340, fill=(52, 156, 160), width=8) for y in range(-30, N, 64) for x in range(-64 + (y // 64 % 2) * 64, N, 128)]
for i, (x, y) in enumerate([(a * 256 + (b % 2) * 128 + 60, b * 170 + 80) for b in range(6) for a in range(4)]): c = ((246, 130, 54), (255, 206, 84), (244, 92, 84))[i % 3]; s = 1 if i % 4 else -1; q.polygon([(x - s * 40, y), (x - s * 92, y - 36), (x - s * 92, y + 36)], fill=c); q.ellipse((x - 62, y - 36, x + 62, y + 36), fill=c); q.ellipse((x + s * 30 - 9, y - 15, x + s * 30 + 9, y + 3), fill=(20, 26, 40)); [q.line((x - s * (8 + 18 * u), y - 24, x - s * (8 + 18 * u), y + 24), fill=(255, 240, 214), width=7) for u in range(2)]
B.save('out/sk_ryba.png')
