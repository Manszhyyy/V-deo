"""Свой скин героя канала: толстовка и джинсы по шаблону классической одежды 585×559 + примерка на картинке автора.
python skin.py [картинка]  → tolstovka.png, dzhinsy.png, primerka.jpg"""
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
K = 4; O, OD, OL = (255, 132, 32), (214, 92, 14), (255, 170, 84); NV, NL, ND = (34, 52, 104), (58, 84, 150), (22, 34, 72); WH, GR = (250, 250, 252), (206, 210, 222); YE = (255, 214, 64)
FT = '/home/user/V-deo/kosmar-1/fonts'
def font(z):
    for f in ('/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'):
        try: return ImageFont.truetype(f, z)
        except OSError: pass
    return ImageFont.load_default()
def part(w, h, base, f=None):
    """кусок ткани w×h: мягкая тень к краям и рисунок"""
    im = Image.new('RGBA', (w * K, h * K), base + (255,)); a = np.asarray(im).astype(float); y, x = np.mgrid[0:h * K, 0:w * K]; s = 1 - .16 * np.abs(x / (w * K) - .5) * 2 - .10 * (y / (h * K)); a[..., :3] = np.clip(a[..., :3] * s[..., None] * 1.05, 0, 255); im = Image.fromarray(a.astype('uint8'), 'RGBA')
    if f: f(ImageDraw.Draw(im), lambda *v: [q * K for q in v], im)
    return im
def rr(d, b, r, fill, out=None, w=0): d.rounded_rectangle([q * K for q in b], r * K, fill=fill, outline=out, width=w * K)
# ---------- толстовка
def front(d, k, im):
    d.rectangle(k(0, 46, 128, 62), fill=WH); d.rectangle(k(0, 62, 128, 65), fill=NV); d.rectangle(k(0, 43, 128, 46), fill=NV)          # полоса
    d.polygon(k(30, 0, 98, 0, 82, 20, 64, 27, 46, 20), fill=OD); d.polygon(k(42, 0, 86, 0, 76, 13, 64, 18, 52, 13), fill=NV)          # ворот капюшона
    d.rectangle(k(62, 18, 66, 128), fill=NV); [d.rectangle(k(62.6, y, 65.4, y + 1.4), fill=GR) for y in range(20, 128, 3)]; rr(d, (60.5, 66, 67.5, 78), 2, YE)   # молния
    for x in (49, 76): d.line(k(x, 18, x - 1, 40), fill=WH, width=3 * K); d.ellipse(k(x - 4, 38, x + 2, 45), fill=YE)
    d.polygon(k(22, 92, 58, 92, 58, 120, 14, 120, 14, 108), fill=OD); d.polygon(k(106, 92, 70, 92, 70, 120, 114, 120, 114, 108), fill=OD); d.line(k(22, 92, 14, 108), fill=OL, width=2 * K); d.line(k(106, 92, 114, 108), fill=OL, width=2 * K)
    for x in (12, 104): d.rectangle(k(x, 0, x + 12, 88), fill=NV); d.rectangle(k(x + 2, 0, x + 3.4, 88), fill=NL); rr(d, (x - 1, 66, x + 13, 74), 2, GR)   # лямки рюкзака
    rr(d, (72, 70, 100, 88), 5, NV, YE, 2); d.text((86 * K, 79 * K), 'BY', font=font(13 * K), fill=YE, anchor='mm'); d.rectangle(k(0, 121, 128, 128), fill=OD); [d.line(k(x, 121, x, 128), fill=O, width=K) for x in range(3, 128, 5)]
def back(d, k, im):
    d.rectangle(k(0, 46, 128, 62), fill=WH); d.rectangle(k(0, 62, 128, 65), fill=NV); d.rectangle(k(0, 43, 128, 46), fill=NV); rr(d, (22, 14, 106, 112), 14, NV, ND, 3); rr(d, (32, 62, 96, 104), 9, NL, ND, 3); d.line(k(38, 72, 90, 72), fill=YE, width=3 * K); rr(d, (52, 6, 76, 20), 5, ND)
    d.text((64 * K, 41 * K), 'BY', font=font(28 * K), fill=YE, anchor='mm'); d.rectangle(k(0, 121, 128, 128), fill=OD)
def bok(d, k, im): d.rectangle(k(0, 46, 64, 62), fill=WH); d.rectangle(k(0, 62, 64, 65), fill=NV); d.rectangle(k(0, 43, 64, 46), fill=NV); d.rectangle(k(0, 121, 64, 128), fill=OD)
def ruk(d, k, im):
    d.rectangle(k(0, 30, 64, 40), fill=WH); d.rectangle(k(0, 40, 64, 43), fill=NV); d.rectangle(k(0, 27, 64, 30), fill=NV); d.rectangle(k(0, 92, 64, 102), fill=OD); [d.line(k(x, 92, x, 102), fill=O, width=K) for x in range(3, 64, 5)]
    for y in (58, 72): d.arc(k(6, y - 6, 44, y + 6), 20, 150, fill=OD, width=int(1.4 * K))
    im.paste((0, 0, 0, 0), [0, 102 * K, 64 * K, 128 * K])   # кисть: видна кожа персонажа
# ---------- джинсы и кроссовки
def noga(fr):
    def f(d, k, im):
        d.line(k(4, 0, 4, 98), fill=NL, width=int(1.4 * K)); d.line(k(60, 0, 60, 98), fill=NL, width=int(1.4 * K))
        if fr: d.arc(k(8, -16, 40, 20), 20, 150, fill=YE, width=int(1.4 * K)); rr(d, (18, 48, 46, 68), 4, NL); [d.line(k(x, 50, x + 5, 66), fill=GR, width=K) for x in range(21, 42, 5)]
        d.rectangle(k(0, 92, 64, 99), fill=NL); d.rectangle(k(0, 99, 64, 128), fill=WH); d.rectangle(k(0, 119, 64, 128), fill=O); d.rectangle(k(0, 117, 64, 119), fill=GR)
        if fr: [d.line(k(18, y, 46, y), fill=NV, width=2 * K) for y in (102, 107, 112)]
        else: [d.ellipse(k(x, 104, x + 7, 111), fill=c_) for x, c_ in ((16, NV), (28, O), (40, NV))]
    return f
def poyas(d, k, im): d.rectangle(k(0, 114, 128, 128), fill=ND); im.paste((0, 0, 0, 0), [0, 0, im.width, 114 * K])
def sheet(torso, limb):
    S = Image.new('RGBA', (585 * K, 559 * K), (0, 0, 0, 0)); put = lambda p, x, y: S.paste(p, (x * K, y * K))
    for p, x, y in torso: put(p, x, y)
    for p, x, y in limb: put(p, x, y)
    return S.resize((585, 559), Image.LANCZOS)
F, BK, SD, A = part(128, 128, O, front), part(128, 128, O, back), part(64, 128, O, bok), part(64, 128, O, ruk)
limbs = lambda fr, oth, up, dn: [(oth, 19, 355), (oth, 85, 355), (oth, 151, 355), (fr, 217, 355), (up, 217, 289), (fr, 308, 355), (oth, 374, 355), (oth, 440, 355), (oth, 506, 355), (up, 308, 289)] + ([(dn, 217, 485), (dn, 308, 485)] if dn else [])
sheet([(F, 231, 74), (BK, 427, 74), (SD, 165, 74), (SD, 361, 74), (part(128, 64, O), 231, 8), (part(128, 64, OD), 231, 204)], limbs(A, A, part(64, 64, O), None)).save('tolstovka.png')
NF, NO = part(64, 128, NV, noga(1)), part(64, 128, NV, noga(0)); PB, PS = part(128, 128, ND, poyas), part(64, 128, ND, poyas)
sheet([(PB, 231, 74), (PB, 427, 74), (PS, 165, 74), (PS, 361, 74), (part(128, 64, ND), 231, 204)], limbs(NF, NO, part(64, 64, NV), part(64, 64, OD))).save('dzhinsy.png')
# ---------- примерка: одежда накладывается на картинку автора, свет и тени берутся с неё
if len(sys.argv) > 1:
    im = Image.open(sys.argv[1]).convert('RGB'); W, H = im.size; a = np.asarray(im).astype(float); out = a.copy(); lum = np.asarray(im.convert('L').filter(ImageFilter.GaussianBlur(2))).astype(float)
    def warp(p, q, side=1.):
        """p — кусок, q — углы на картинке: левый верх, правый верх, правый низ, левый низ"""
        w, h = p.size; A_, b_ = [], []
        for (X, Y), (x, y) in zip(q, [(0, 0), (w, 0), (w, h), (0, h)]): A_ += [[X, Y, 1, 0, 0, 0, -x * X, -x * Y], [0, 0, 0, X, Y, 1, -y * X, -y * Y]]; b_ += [x, y]
        c = np.linalg.solve(np.array(A_, float), np.array(b_, float)); z = np.asarray(p.transform((W, H), Image.PERSPECTIVE, c, Image.BICUBIC)).astype(float); m = Image.new('L', (W * 2, H * 2), 0); ImageDraw.Draw(m).polygon([(x * 2, y * 2) for x, y in q], fill=255); m = np.asarray(m.resize((W, H), Image.LANCZOS)).astype(float) / 255 * z[..., 3] / 255
        on = m > .9; sh = np.clip(lum / np.median(lum[on]), .55, 1.35)[..., None]; global out; out = out * (1 - m[..., None]) + np.clip(z[..., :3] * sh * side, 0, 255) * m[..., None]
    L = lambda b: part(64, 128, b)
    warp(part(128, 64, O), [(334, 520), (712, 524), (690, 560), (298, 548)], .95); warp(part(64, 64, O), [(192, 516), (338, 521), (298, 556), (110, 541)], 1.05); warp(part(64, 64, O), [(728, 528), (910, 533), (893, 562), (690, 556)], 1.05)
    warp(F, [(297, 547), (690, 559), (686, 944), (299, 921)]); warp(A, [(109, 540), (298, 555), (296, 921), (115, 910)]); warp(A, [(690, 555), (893, 561), (888, 955), (687, 943)]); warp(A, [(893, 561), (911, 538), (906, 902), (888, 955)], .80)
    warp(NF, [(298, 924), (487, 936), (487, 1303), (298, 1286)]); warp(NF, [(490, 936), (679, 946), (668, 1322), (489, 1302)]); warp(NO, [(679, 946), (714, 932), (713, 1248), (668, 1322)], .70)
    # лицо, шея и волосы остаются с картинки автора
    keep = Image.new('L', (W, H), 0); d = ImageDraw.Draw(keep); d.rounded_rectangle([369, 330, 641, 547], 46, fill=255); keep = np.asarray(keep.filter(ImageFilter.GaussianBlur(1))).astype(float)[..., None] / 255; out = out * (1 - keep) + a * keep
    Image.fromarray(out.astype('uint8')).save('primerka.jpg', quality=93)
