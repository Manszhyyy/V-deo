"""Монтаж начала 1-й серии: python montaj.py → vspyshka1-nachalo.mp4; python montaj.py t 1.2 4.0 → out/list.jpg"""
import sys, os, json, math, subprocess, cv2, numpy as np; from PIL import Image, ImageDraw, ImageFont
W, H, FPS, D = 1080, 1920, 30, 12.6; cl = lambda x, a=0., b=1.: min(b, max(a, x)); lerp = lambda a, b, t: a + (b - a) * t; ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(cl((x - a) / (b - a))); spr = lambda u, f=4., z=.42: 0 if u <= 0 else 1 - math.exp(-z * 2 * math.pi * f * u) * math.cos(2 * math.pi * f * u); F_ = {}; font = lambda z: F_.setdefault(z, ImageFont.truetype('/tmp/rubik.ttf', z)); CA = {}
def img(p):
    if p not in CA: a = cv2.imread(f'out/{p}'); a = np.zeros((H, W, 3), 'u1') if a is None else a; a = cv2.resize(a, (W, H), interpolation=cv2.INTER_CUBIC).astype(np.float32); CA[p] = a + .5 * (a - cv2.GaussianBlur(a, (0, 0), 2))
    return CA[p]
def pro(x, y, z):   # точка комнаты → пиксель снимка
    c = np.array((0, -9, 4.7)); f = np.array((0, 2, 4.)) - c; f /= np.linalg.norm(f); r = np.cross(f, (0, 0, 1)); r /= np.linalg.norm(r); u = np.cross(r, f); v = np.array((x, y, z)) - c; k = 28 / 18 / v.dot(f); return W / 2 + v.dot(r) * k * H / 2, H / 2 - v.dot(u) * k * H / 2
UG = np.float32([pro(1.95 + a * .94, 3.83, 6.5 + b * 1.34) for a, b in ((-1, 1), (1, 1), (1, -1), (-1, -1))])
def zoom(im, k, px, py, tx=W / 2, ty=H / 2, ro=0.): c, s = k * math.cos(ro), k * math.sin(ro); A = np.float32([[c, -s, tx - c * px + s * py], [s, c, ty - s * px - c * py]]); return cv2.warpAffine(im, A, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT), A
def snim():   # последний кадр с руками + чёткий снимок поверх
    if 'sn' not in CA:
        b = img('fr/c011.jpg').copy(); s = cv2.imread('out/snimok.png', -1).astype(np.float32); m = np.zeros((H, W), np.float32); m[280:1180, 142:938] = 1; m[1120:] = 0; m = cv2.GaussianBlur(m, (0, 0), 8) * s[..., 3] / 255; CA['sn'] = b * (1 - m[..., None]) + s[..., :3] * .95 * m[..., None]; CA['ot'] = np.clip(cv2.imread('out/otr.png').astype(np.float32) * 1.45, 0, 255)
    return CA['sn'], CA['ot']
def nad(s, z, col):
    k = ('n', s, z, col)
    if k not in CA: f = font(z); o = max(6, z // 8); b = f.getbbox(s, stroke_width=o); im = Image.new('RGBA', (int(b[2] - b[0]) + 30, int(z * 1.5) + 20)); d = ImageDraw.Draw(im); [d.text((im.width / 2, im.height / 2 + dy), s, font=f, fill=c, stroke_width=o, stroke_fill=(0, 0, 0), anchor='mm') for dy, c in ((6, (0, 0, 0)), (0, col))]; CA[k] = np.asarray(im).astype(np.float32)
    return CA[k]
def kl(im, a, x, y, k=1., al=1.):
    if k != 1: a = cv2.resize(a, None, fx=k, fy=k, interpolation=cv2.INTER_AREA if k < 1 else cv2.INTER_LINEAR)
    h, w = a.shape[:2]; x0, y0 = int(x - w / 2), int(y - h / 2); a = a[max(0, -y0):max(0, H - y0), max(0, -x0):max(0, W - x0)]; x0, y0 = max(0, x0), max(0, y0); R = im[y0:y0 + a.shape[0], x0:x0 + a.shape[1]]; m = a[..., 3:] / 255 * al; R[:] = R * (1 - m) + a[..., 2::-1] * m
B_, Z_, K_ = (255, 255, 255), (255, 216, 50), (255, 84, 74)
SL = [('ЭТОГО ЧЕЛОВЕКА', 0, .68, B_), ('ВЫРЕЗАЛИ', .70, 1.32, K_), ('ИЗ ФОТО', 1.34, 2.05, B_), ('А ЧЕРЕЗ ЧАС', 2.18, 2.80, Z_), ('ОН ПРОПАЛ', 2.82, 3.74, K_), ('Я КРИМИНАЛИСТ', 3.82, 4.66, Z_), ('СНИМАЮ ТО', 4.74, 5.24, B_), ('ЧТО ОСТАЛОСЬ', 5.26, 6.1, B_), ('И ВОТ СМОТРЮ', 6.22, 7.04, B_), ('НА СНИМОК', 7.06, 7.8, B_), ('А ТАМ', 7.88, 8.36, B_), ('В ЗЕРКАЛЕ', 8.38, 9.4, Z_), ('ЧУЖАЯ РУКА', 9.66, 10.9, K_)]
VID = None
def vid(im, t, n):   # видоискатель
    global VID
    if VID is None:
        a = Image.new('RGBA', (W, H)); d = ImageDraw.Draw(a); c = (255, 255, 255, 215)
        for x, y, p, q in ((110, 330, 1, 1), (870, 330, -1, 1), (110, 1290, 1, -1), (870, 1290, -1, -1)): d.line((x, y, x + 90 * p, y), fill=c, width=7); d.line((x, y, x, y + 90 * q), fill=c, width=7)
        x, y = 490, 810; d.line((x - 26, y, x + 26, y), fill=c, width=4); d.line((x, y - 26, x, y + 26), fill=c, width=4); VID = np.asarray(a).astype(np.float32)
    kl(im, VID, W / 2, H / 2); kl(im, nad(f'КАДР {n:03d}', 44, B_), 235, 275)
Y, X = np.mgrid[:H, :W]; VG = np.clip(((X / W - .5) / .72) ** 2 + ((Y / H - .47) / .70) ** 2, 0, 1)[..., None].astype(np.float32) ** 1.4; SHUM = [cv2.resize(np.random.default_rng(i).normal(0, 1, (H // 2, W // 2)).astype(np.float32), (W, H))[..., None] for i in range(6)]
def kadr(t):
    vg = .42
    if t < 3.8: im = zoom(img(f'fr/a{min(90, int(t * 24)):03d}.jpg'), 1.02 + .05 * ss(0, 3.3, t) + .10 * max(0, 1 - t / .14) ** 2, 480, 830, 480, 830)[0]
    elif t < 6.2:
        i = min(2, int((t - 3.8) / .76)); a = 3.8 + .76 * i; u = t - a - .10; z = 1.03 + .05 * (t - a) + (.06 * math.exp(-u * 14) if u > 0 else 0)
        if u < 0: im = img(f'u{i + 1}n.jpg') * .9
        else: k = .30 + .70 * math.exp(-max(0, u - .28) * 3.2); im = img(f'u{i + 1}v.jpg') * k * 1.1 + img(f'u{i + 1}n.jpg') * (1 - k) * .5; e = math.exp(-u * 15); im = im * (1 - e) + 255 * e
        im = zoom(im, z, W / 2, 900, W / 2, 900)[0]; vid(im, t, 17 + i)
    elif t < 11.0:
        s, o = snim()
        if t < 6.66: im = zoom(img(f'fr/c{min(11, int((t - 6.2) * 24)):03d}.jpg'), 1.02, 480, 830, 480, 830)[0]
        else:
            q = ss(6.66, 9.3, t); w = ss(9.58, 9.74, t); v = t - 9.66; mx, my = UG.mean(0); k = math.exp(lerp(0, math.log(3.7), q)) * 1.02 * (1 + .75 * w + .05 * cl(v / 1.3) * w); hx, hy = lerp(mx, mx + 13, w), lerp(my, my - 6, w); c = ss(0, .8, q); dr = lambda a: 5 * math.sin(t * a) * (1 + q); tr = 16 * math.exp(-v * 7) * math.sin(v * 80) if v > 0 else 0; im, A = zoom(s, k, lerp(480, hx, c), lerp(830, hy, c), lerp(480, W / 2 - 20, c) + dr(1.9) + tr, lerp(830, 850, c) + dr(2.4), .012 * math.sin(t * 1.1))
            p = (A[:, :2] @ UG.T + A[:, 2:]).T.astype(np.float32); hh, ww = o.shape[:2]; M = cv2.getPerspectiveTransform(np.float32([(0, 0), (ww, 0), (ww, hh), (0, hh)]), p); rz = 9 * (1 - ss(8.9, 9.72, t)) * ss(6.9, 8.0, t); oo = cv2.GaussianBlur(o, (0, 0), rz) if rz > .5 else o; g = cv2.warpPerspective(oo, M, (W, H), flags=cv2.INTER_AREA); m = cv2.warpPerspective(np.ones((hh, ww), np.float32), M, (W, H))[..., None]; im = im * (1 - m) + g * m; vg = lerp(.42, .75, c)
    else:
        u = t - 11.0; im = np.zeros((H, W, 3), np.float32); im[:] = 255 * math.exp(-max(0, u - .05) * 7)
        if u > .42: v = u - .42; kl(im, nad('ВСПЫШКА', 150, B_), W / 2 - 20, 850, .9 + .1 * spr(v, 3, .5), cl(v * 6)); kl(im, nad('КТО СНИМАЛ?', 74, K_), W / 2 - 20, 1010, 1, cl((v - .25) * 6))
        return np.clip(im, 0, 255).astype('u1')
    im = im * (1 - vg * VG) + SHUM[int(t * 15) % 6] * 4.5
    for s, a, b, c in SL:
        if a <= t < b: n = nad(s, 104 if len(s) < 12 else 88, c); kl(im, n, W / 2 - 20, 1470, min(1, 860 / n.shape[1]) * (.75 + .25 * spr(t - a + .02)))
    return np.clip(im, 0, 255).astype('u1')
if __name__ == '__main__':
    if sys.argv[1:2] == ['t']: L = [cv2.resize(kadr(float(x)), (324, 576), interpolation=cv2.INTER_AREA) for x in sys.argv[2:]]; L += [L[0] * 0] * (-len(L) % 6); cv2.imwrite('out/list.jpg', np.vstack([np.hstack(L[i:i + 6]) for i in range(0, len(L), 6)])); sys.exit()
    if sys.argv[1:2] == ['k']:
        k, m = int(sys.argv[2]), int(sys.argv[3]); n = round(D * FPS); cv2.setNumThreads(1); P = subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r {FPS} -i - -c:v libx264 -preset veryfast -crf 17 -threads 1 -pix_fmt yuv420p out/c{k}.mp4'.split(), stdin=subprocess.PIPE); [P.stdin.write(kadr(i / FPS).tobytes()) for i in range(n * k // m, n * (k + 1) // m)]; P.stdin.close(); P.wait(); sys.exit()
    Q = [subprocess.Popen([sys.executable, 'montaj.py', 'k', str(k), '4']) for k in range(4)]; assert not any(q.wait() for q in Q); open('out/c.txt', 'w').write(''.join(f'file c{k}.mp4\n' for k in range(4))); subprocess.run('ffmpeg -v error -y -f concat -safe 0 -i out/c.txt -i out/mix.wav -map 0:v -map 1:a -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart vspyshka1-nachalo.mp4', shell=True, check=True); print('ГОТОВО')
