"""Пробный кадр: тёмная комната, свет сквозь жалюзи, Лис и Тихий → out/kadr.jpg"""
import cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
W, H = 1080, 1920; r = np.random.default_rng(3); F = lambda z: ImageFont.truetype('/tmp/rubik.ttf', z); Y, X = np.mgrid[:H, :W].astype('f4'); P = 1500; BL = lambda a, *s: cv2.GaussianBlur(a, (0, 0), *s)
st = np.zeros((H, W, 3), 'f4') + np.float32([44, 40, 40]); st *= (1 + .10 * BL(r.normal(0, 1, (H, W)).astype('f4'), 26) * 26)[..., None]; st *= (1 - .10 * (np.abs(X % 270 - 135) > 131))[..., None]
m = (Y > P - 150)[..., None]; st = np.where(m, np.float32([30, 30, 36]) * (1.25 - .5 * (Y - P + 150) / 570)[..., None] * (1 - .25 * (np.abs(((X - 540) / (1 + np.maximum(0, Y - P + 150) / 500)) % 120 - 60) > 57))[..., None], st); st *= (1 - .6 * np.exp(-((Y - P + 150) / 7) ** 2))[..., None]
def zhal(dx, dy, ug=.16, sh=74): q = (Y + dy) + (X + dx) * ug; return BL((np.abs(q % sh - sh / 2) < sh * .27).astype('f4'), 2.2)
okno = BL(((X + .20 * Y > 260) & (X + .20 * Y < 1130) & (Y > 420) & (Y < P - 190)).astype('f4'), 9); luch = zhal(0, 0) * okno; a = st * (.62 + 2.1 * luch[..., None] * np.float32([1.10, 1.0, .90])); pl = BL((np.abs((X - 1.2 * (Y - P)) % 150 - 75) < 34).astype('f4'), 5) * (Y > P - 145) * np.exp(-((X - 560) / 420) ** 2); a += pl[..., None] * np.float32([62, 54, 48])
# дверь со стеклом слева сзади, лампа
cv2.rectangle(a, (822, 560), (1180, P - 150), (20, 19, 22), 12); g = np.zeros_like(a); cv2.rectangle(g, (850, 600), (1180, 980), (120, 132, 140), -1); a += .30 * BL(g, 10)
L = np.zeros((H, W), 'f4'); cv2.fillPoly(L, [np.int32([(470, 150), (610, 150), (1010, H), (70, H)])], 1); a += .12 * BL(L, 60)[..., None] * np.float32([150, 190, 220]); cv2.line(a, (540, 0), (540, 92), (16, 16, 18), 7); cv2.fillPoly(a, [np.int32([(470, 150), (512, 92), (568, 92), (610, 150)])], (24, 24, 28)); cv2.ellipse(a, (540, 150), (66, 13), 0, 0, 360, (190, 232, 250), -1); g = np.zeros_like(a); cv2.circle(g, (540, 158), 60, (110, 180, 220), -1); a += .8 * BL(g, 46)
def spr(k, cx, h, yb, dx):
    im = cv2.imread(f'out/{k}.png', -1).astype('f4'); ys, xs = np.nonzero(im[..., 3] > 20); im = im[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; z = h / im.shape[0]; im[..., :3] *= im[..., 3:] / 255; im = cv2.resize(im, None, fx=z, fy=z, interpolation=cv2.INTER_AREA); hh, ww = im.shape[:2]; x, y = int(cx - ww / 2), yb - hh; T = np.zeros((H, W, 4), 'f4'); x0, x1 = max(0, x), min(W, x + ww); T[y:yb, x0:x1] = im[:, x0 - x:x1 - x]; return T
def polozh(T, yb, dx, cx):
    global a
    A = T[..., 3:] / 255; c = T[..., :3]; gr = c.mean(2, keepdims=True); c = gr + (c - gr) * .80; lu = zhal(dx, 30, .22, 82) * (Y > 300); ob = (.84 + .46 * lu) * (1.14 - .36 * ((Y - yb + 1000) / 1000).clip(0, 1)); c = c * ob[..., None] * np.float32([1.04, 1.0, .97]); e = (A[..., 0] - np.roll(BL(A[..., 0], 5), 7, 1)).clip(0, 1); c = c + (e * 120)[..., None] * np.float32([1.15, 1, .85]) * A
    s = np.zeros((H, W), 'f4'); cv2.ellipse(s, (cx, yb - 8), (230, 36), 0, 0, 360, 1, -1); a *= (1 - .62 * BL(s, 15))[..., None]; t = np.roll(np.roll(BL(A[..., 0], 20), 46, 1), 14, 0); a *= (1 - .34 * t * (Y < P - 150))[..., None]; a = a * (1 - A) + c
polozh(spr('tih', 822, 940, P + 14, 0), P + 14, 40, 822); polozh(spr('lis', 318, 980, P + 50, 0), P + 50, 0, 262)
dy = BL((r.random((H, W)) > .9994).astype('f4'), 1.6) * 2.6; a += (dy * (.15 + luch))[..., None] * np.float32([170, 190, 205]); a *= (1 - .68 * np.clip(((X / W - .5) / .76) ** 2 + ((Y / H - .5) / .72) ** 2, 0, 1) ** 1.35)[..., None]; a += r.normal(0, 3.2, (H, W, 1)); im = Image.fromarray(np.clip(a, 0, 255).astype('u1')[..., ::-1]); d = ImageDraw.Draw(im)
def tab(cx, y, s): w = 470; d.rounded_rectangle((cx - w / 2, y, cx + w / 2, y + 108), 9, fill=(240, 240, 242)); d.rectangle((cx - w / 2 + 4, y + 93, cx + w / 2 - 4, y + 106), fill=(190, 30, 42)); d.text((cx, y + 46), s, font=F(66), fill=(18, 18, 24), anchor='mm')
tab(265, 1572, 'МЕНТАЛИСТ'); tab(815, 1572, 'ФОТОГРАФ')
for y, s, c in ((300, 'ОН ЧИТАЕТ ВСЕХ', (244, 244, 246)), (402, 'КРОМЕ ОДНОГО', (226, 48, 56))): d.text((540, y), s, font=F(92), fill=c, stroke_width=10, stroke_fill=(8, 7, 10), anchor='mm')
im.save('out/kadr.jpg', quality=93)
