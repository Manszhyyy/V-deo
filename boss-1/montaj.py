"""Кадры 12 к/с + плавная камера, таблички уровней, урон, подписи → 30 к/с. python montaj.py КОН ИЗ → out/c<КОН>.mp4; python montaj.py t 1.2 3.4 → out/t_*.jpg"""
import sys, os, json, math, subprocess, cv2, numpy as np
from PIL import Image, ImageDraw, ImageFont
W, H = 1080, 1920; FPS = 30; D = 59.4; F_ = {}; font = lambda z: F_.setdefault(z, ImageFont.truetype('/tmp/rubik.ttf', z)); cl = lambda x, a=0., b=1.: min(b, max(a, x)); lerp = lambda a, b, t: a + (b - a) * t; ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(cl((x - a) / (b - a))); spr = lambda u, f=3., z=.35: 0 if u <= 0 else 1 - math.exp(-z * 2 * math.pi * f * u) * math.cos(2 * math.pi * f * u)
src = open('film.py').read(); import re
SH = [(m[2], float(m[0]), float(m[1])) for m in re.findall(r'@shot\(([\d.]+), ([\d.]+)\)\ndef (\w+)', src)]; AN = {n: json.load(open(f'out/an/{n}.json')) for n, _, _ in SH if os.path.exists(f'out/an/{n}.json')}
# камера: (зум от, зум до, центр x, y)
Z = dict(a1=(1.0, 1.10, .5, .42), a2=(1.02, 1.12, .55, .42), a3=(1.0, 1.06, .45, .5), t1=(1.0, 1.10, .6, .38), t2=(1.0, 1.10, .5, .52), t3=(1.0, 1.06, .4, .5), o1=(1.0, 1.10, .5, .45), o2=(1.10, 1.0, .5, .4), m1=(1.0, 1.08, .5, .42), m2=(1.0, 1.10, .6, .42), m3=(1.0, 1.06, .5, .5), d1=(1., 1.05, .5, .4), d2=(1.0, 1.08, .5, .42), d3=(1.02, 1.12, .4, .45), d4=(1.0, 1.16, .5, .45), b1=(1.0, 1.08, .5, .5), b2=(1.0, 1.14, .5, .45), b3=(1.0, 1.07, .6, .42), b4=(1.0, 1.10, .5, .5), g1=(1.0, 1.06, .5, .45), g2=(1.0, 1.08, .5, .4), g3=(1.0, 1.04, .5, .4), w1=(1.0, 1.12, .5, .5), w2=(1.0, 1.06, .5, .6), w3=(1.0, 1.08, .5, .42), w4=(1.0, 1.08, .5, .5), u1=(1., 1.04, .5, .5), u2=(1.02, 1.12, .5, .4), u3=(1.0, 1.10, .5, .4), u4=(1.04, 1.0, .5, .4), f1=(1.0, 1.06, .5, .5), v1=(1.0, 1.08, .5, .4), v2=(1.0, 1.08, .5, .5), v3=(1.0, 1.12, .5, .5), v4=(1.0, 1.06, .5, .5), z1=(1.0, 1.08, .5, .4))
TR = [(2.57, 10), (3.92, 26), (4.54, 12), (5.92, 8), (9.66, 26), (10.48, 12), (18.43, 7)] + [(25.575 + .55 * i, 10 + 5 * i) for i in range(4)] + [(27.54, 18), (32.74, 5), (33.18, 5), (33.74, 7), (35.27, 32), (42.36, 9), (42.94, 13), (43.62, 20), (44.62, 26), (46.49, 44), (47.12, 20), (53.2, 14), (53.66, 10)]; VS = [(2.57, .3), (3.92, .7), (9.66, .7), (35.27, .5), (43.62, .45), (44.62, .9), (46.49, 1.), (53.2, .35)]
K_, G_, O_, B_ = (238, 56, 60), (84, 220, 96), (255, 184, 40), (90, 180, 255)
def ur(n, t):   # что написано на табличке: (имя, здоровье, цвет) или None
    s = lambda a, b, x, y: lerp(x, y, ss(a, b, t))
    if n == 'a1': return dict(me=('Я', 1, B_), ma=('МАМА', 1, O_))
    if n == 'a2': return dict(me=('Я', 1, B_), ma=('МАМА', s(2.57, 2.75, 1, .97), O_))
    if n == 'a3': h = s(3.92, 4.3, 1, .15); return dict(me=('Я', h, B_ if h > .4 else K_), ma=('МАМА', .97, O_))
    if n == 't1': return dict(ma=('УР. 80', 1, K_), me=('ТИМУР', 1, G_))
    if n == 't2': return dict(ma=('УР. 80', 1, K_))
    if n == 't3': h = s(9.66, 10.9, 1, .5); return dict(ma=('УР. 80', 1, K_), me=('ТИМУР', h, G_ if h > .6 else O_))
    if n == 'm1': return dict(ma=('УР. 1', 1, G_))
    if n == 'm2': return dict(ma=('УР. 1', s(16.86, 17.1, 1, .9), G_))
    if n == 'm3': return dict(ma=('УР. 1', s(17.6, 18.45, .9, 0), G_))
    if n == 'b2': return dict(bo=('УР. 500', 1, K_))
    if n == 'g2': return {k: v for k, v, z in (('m0', ('УР. 80', 1, O_), 32.74), ('m2', ('УР. 85', 1, O_), 33.18), ('m1', ('УР. 90', 1, K_), 33.74)) if t > z}
    if n == 'w3': return dict(ma=('УР. 1', 1, G_)) if t > 38.46 else {}
    if n == 'u1':
        q = 1 if t < 41.2 else int(lerp(1, 99, cl((t - 41.2) / 1.1) ** 1.6)) if t < 42.36 else int(lerp(100, 980, cl((t - 42.5) / .42) ** 2)) if t < 42.94 else int(lerp(1000, 940000, cl((t - 43.05) / .55) ** 3)) if t < 43.62 else 1000000 + int(7919 * max(0, t - 43.85) * 30) * 7
        return dict(ma=('УР. ' + f'{q:,}'.replace(',', ' '), 1, G_ if q < 100 else O_ if q < 100000 else K_))
    if n == 'u2': return dict(ma=(('УР. ' + ''.join('0123456789#?%&'[int((math.sin(t * 91 + i * 7) * 43758.5) % 14)] for i in range(7))) if t < 44.62 else 'УР. ???', 1, K_ if int(t * 12) % 2 else O_))
    if n == 'v4': return dict(ma=('УР. 999 999+', 1, K_))
    if n == 'z1': return dict(me=('Я', .03, K_))
    return {}
UD = [(2.57, 'a2', 'ma', '-1', (255, 255, 255), 90), (3.92, 'a3', 'me', '-85', K_, 150), (9.66, 't3', 'me', '-50%', K_, 150), (16.86, 'm2', 'ma', '-1', (255, 255, 255), 90), (18.45, 'm3', 'ma', 'ПОБЕДА!', (255, 220, 60), 96)]
PY = dict(v4=.745, t2=.76)   # где подписи, если лицо низко
TXT = """В этом мире|чтобы пойти|гулять|надо победить|свою маму!|По-настоящему|с уроном|и полоской жизни|У Тимура|мама 80-го|уровня|Она говорит|«А шапка?»|И у него|минус половина|здоровья!|Тимур не был|на улице|три года|Мы машем|ему в окно|А у меня|мама первого|уровня|Я тыкаю|её пальцем|Она говорит|«Ой, всё,|победил!»|И я иду|гулять|каждый день|Во дворе|все ржали|«У него самая|слабая мама|в городе!»|И мне было|стыдно|А в субботу|во двор|пришёл Босс|500-й|уровень!|Он забрал|наш мяч|и сказал|«Теперь это|мой двор»|Выбежали|все мамы|80-й уровень|90-й!|Он сдул их|одним чихом|И тут выходит|моя|В тапочках|Первый|уровень|Босс заржал|А цифра|над ней|вдруг поехала|Сто|Тысяча|Миллион!|И счётчик|сломался|Она сняла|тапок|Босса нашли|в соседнем|городе|«Мам,|говорю,|а почему ты|мне каждый день|проигрывала?»|«Так ты же|гулять хотел»|Потом|посмотрела|на меня|и говорит|«А уроки|сделал?»|И я понял|сегодня|гулять|не пойду"""
def slova():
    o = []
    for a, b, c in json.load(open('out/w.json')):
        a = a.strip()
        if o and (a[0] == '-' or not re.search(r'\w', a)): o[-1][1] = c
        else: o.append([b, c])
    G = TXT.split('|'); n = sum(len(g.split()) for g in G); assert n == len(o), (n, len(o)); k = 0; R = []
    for g in G: q = o[k:k + len(g.split())]; k += len(q); R.append([g.upper().strip(','), max(0, q[0][0] - .03), q[-1][1] + .35])
    for i in range(len(R) - 1): R[i][2] = min(R[i][2], R[i + 1][1])
    R[-1][2] = 57.1; return R
SL = slova(); ZH = ('МАМУ', 'УРОН', 'ЖИЗНИ', '80', '90', '500', 'ШАПКА', 'МИНУС', 'ПОЛОВИНА', 'ТРИ', 'ПЕРВ', 'ПОБЕДИЛ', 'СЛАБАЯ', 'БОСС', 'МОЙ ДВОР', 'ЧИХОМ', 'МОЯ', 'ТАПОЧ', 'СТО', 'ТЫСЯЧА', 'МИЛЛИОН', 'СЛОМАЛСЯ', 'ТАПОК', 'СОСЕДНЕМ', 'ГОРОДЕ', 'ХОТЕЛ', 'УРОКИ', 'НЕ ПОЙДУ'); CA = {}
def nad(s, z, col, ob=None, st=(0, 0, 0)):   # надпись с обводкой → RGBA
    k = (s, z, col)
    if k not in CA:
        ob = ob or max(6, z // 8); f = font(z); L_ = s.split('\n'); bb = [f.getbbox(q, stroke_width=ob) for q in L_]; w = max(b[2] - b[0] for b in bb) + 20; h = int(len(L_) * z * 1.14 + ob * 2 + 20); im = Image.new('RGBA', (w, h)); d = ImageDraw.Draw(im)
        for dy, c in ((6, (0, 0, 0)), (0, col)): [d.text((w / 2, 10 + ob + z * .55 + i * z * 1.14 + dy), q, font=f, fill=c, stroke_width=ob, stroke_fill=st, anchor='mm') for i, q in enumerate(L_)]
        CA[k] = np.asarray(im).astype(np.float32)
    return CA[k]
def kl(im, a, x, y, k=1., al=1., ro=0.):   # наложить RGBA по центру
    h, w = a.shape[:2]
    if k != 1. or ro: w2, h2 = max(2, int(w * k * 1.0)), max(2, int(h * k)); a = cv2.resize(a, (w2, h2), interpolation=cv2.INTER_AREA if k < 1 else cv2.INTER_LINEAR); w, h = w2, h2
    if ro: q = int(abs(w * math.sin(ro)) / 2) + 4; a = cv2.copyMakeBorder(a, q, q, 4, 4, cv2.BORDER_CONSTANT); h, w = a.shape[:2]; a = cv2.warpAffine(a, cv2.getRotationMatrix2D((w / 2, h / 2), math.degrees(ro), 1), (w, h))
    x0, y0 = int(x - w / 2), int(y - h / 2); a = a[max(0, -y0):max(0, H - y0), max(0, -x0):max(0, W - x0)]; x0, y0 = max(0, x0), max(0, y0)
    if not a.size: return
    R = im[y0:y0 + a.shape[0], x0:x0 + a.shape[1]]; m = a[..., 3:] / 255 * al; R[:] = R * (1 - m) + a[..., 2::-1] * m
def tabl(n, hp, c, w):
    k = ('T', n, round(hp, 2), c, w)
    if k not in CA:
        h = 46; z = min(96, int(w * .29)); f = font(z); tw = int(f.getlength(n)) + 30; WW = max(w, tw) + 20; im = Image.new('RGBA', (WW * 2, (h + z + 30) * 2)); d = ImageDraw.Draw(im); f2 = font(z * 2); d.text((WW, (z * .6 + 6) * 2), n, font=f2, fill=(255, 255, 255), stroke_width=14, stroke_fill=(14, 14, 22), anchor='mm'); x0 = (WW - w) // 2 * 2; y0 = (z + 18) * 2; d.rounded_rectangle((x0, y0, x0 + w * 2, y0 + h * 1.5), 24, fill=(14, 14, 22)); d.rounded_rectangle((x0 + 12, y0 + 12, x0 + w * 2 - 12, y0 + h * 1.5 - 12), 16, fill=(74, 30, 36))
        if hp > .015: xx = x0 + 12 + (w * 2 - 24) * hp; d.rounded_rectangle((x0 + 12, y0 + 12, max(x0 + 40, xx), y0 + h * 1.5 - 12), 16, fill=c); d.rounded_rectangle((x0 + 20, y0 + 18, max(x0 + 34, xx - 8), y0 + 28), 5, fill=tuple(min(255, v + 60) for v in c))
        CA[k] = np.asarray(im.resize((WW, h + z + 30), Image.LANCZOS)).astype(np.float32)
    return CA[k]
VG = None; KE = {}
def osn(i):   # 3D-кадр, увеличенный и подчёркнутый
    if i not in KE:
        KE.clear(); p = f'out/fr/{i:04d}.jpg'; p = p if os.path.exists(p) else f'out/pr/{i:04d}.jpg'; a = cv2.imread(p); a = np.full((1024, 576, 3), 60, 'u1') if a is None else a; a = cv2.resize(a, (1188, 2112), interpolation=cv2.INTER_CUBIC).astype(np.float32); a = a + .75 * (a - cv2.GaussianBlur(a, (0, 0), 2.2)); a = np.clip((a - 128) * 1.06 + 130, 0, 255); g = a.mean(2, keepdims=True); KE[i] = np.clip(g + (a - g) * 1.14, 0, 255)
    return KE[i]
def kadr(t):
    global VG
    n, a, b = next((x for x in reversed(SH) if t >= x[1] - 1e-4), SH[0]); i = min(round(b * 12) - 1, max(round(a * 12), int(t * 12 + 1e-4))); im0 = osn(i); u = (t - a) / (b - a); z0, z1, cx, cy = Z[n]; z = lerp(z0, z1, 1 - (1 - u) ** 1.6); dx = dy = ro = 0
    if n == 'u1': z *= 1 + sum(.05 * spr(t - q, 2.5, .4) for q in (42.36, 42.94, 43.62))
    z *= 1 + .05 * max(0, 1 - (t - a) / .12) ** 2
    for q, s in TR:
        v = t - q
        if 0 <= v < .5: e = s * math.exp(-v * 9); dx += e * math.sin(v * 95 + q); dy += e * math.cos(v * 83 + q * 3); ro += e * .0009 * math.sin(v * 70); z *= 1 + e * .0016
    z = max(z, 1 + 2 * max(abs(dx) / W, abs(dy) / H) + abs(ro) * 1.8); k = z * W / 1188; px, py = cx * W, cy * H; co, si = k * math.cos(ro), k * math.sin(ro); A = np.float32([[co, -si, 0], [si, co, 0]]); q = A[:, :2] @ np.float32([cx * 1188, cy * 2112]); A[0, 2] = px - q[0] + dx; A[1, 2] = py - q[1] + dy; im = cv2.warpAffine(im0, A, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    if VG is None: Y, X = np.mgrid[:H, :W]; VG = (1 - .16 * np.clip((((X / W - .5) / .75) ** 2 + ((Y / H - .48) / .72) ** 2), 0, 1) ** 1.5)[..., None].astype(np.float32)
    im *= VG; an = AN.get(n, {}).get(str(i), {}); pos = lambda q: (A @ np.float32([an[q][0] * 1188, an[q][1] * 2112, 1]), an[q][2] * 1920 * z)
    U = ur(n, t); M_ = []
    for q, (s, hp, c) in U.items():
        if q not in an: continue
        (x, y), sc = pos(q); x -= 190 * (n == 'z1'); w = int(cl(sc * 2.7, 260, 470) * (.66 if n == 'g2' else .8 if n in ('a1', 'a2', 'a3', 't1', 't3') else 1)) // 6 * 6; pp = 1.
        for zz in (a + .08, 15.5, 27.54, 32.74 if q == 'm0' else 33.18 if q == 'm2' else 33.74, 38.46, 42.36, 42.94, 43.62, 53.2): pp += .35 * math.exp(-max(0, t - zz) * 12) * (0 <= t - zz < .5) * (zz < a + .1 or n in ('m1', 'b2', 'g2', 'w3', 'u1', 'v4'))
        T_ = tabl(s, hp, c, w); hw = T_.shape[1] / 2; M_.append([T_, cl(x, hw + 24, W - hw - 24), cl(y - (60 if n != 'b2' else -60), 290, 1200), min(pp, 1.5), q])
    if len(M_) == 2 and abs(M_[0][1] - M_[1][1]) < (M_[0][0].shape[1] + M_[1][0].shape[1]) / 2 and abs(M_[0][2] - M_[1][2]) < 110: l, r_ = sorted(M_, key=lambda e: e[1]); d = (l[0].shape[1] + r_[0].shape[1]) / 2 - (r_[1] - l[1]); l[1] -= d / 2; r_[1] += d / 2; l[1] = max(l[1], l[0].shape[1] / 2 + 12); r_[1] = min(r_[1], W - r_[0].shape[1] / 2 - 12)
    for T_, x, y, pp, q in M_:
        if n == 'u2':
            j = 10 * math.sin(t * 90); kl(im, T_, x + j, y + 6 * math.cos(t * 77), pp * 1.25, 1, .06 * math.sin(t * 50))
            if t > 44.62: v = t - 44.62; [cv2.line(im, (int(x + 30 * math.cos(g)), int(y + 20 * math.sin(g))), (int(x + (60 + 190 * ss(0, .1, v) * (.6 + .5 * math.sin(g * 5))) * math.cos(g)), int(y + (40 + 120 * ss(0, .1, v)) * math.sin(g))), (255, 255, 255), 5, cv2.LINE_AA) for g in np.arange(0, 6.2, .7)]
        else: kl(im, T_, x, y, pp)
    for q, nn, an_, s, c, zz in UD:
        v = t - q
        if nn == n and 0 <= v < 1.0 and an_ in an: (x, y), sc = pos(an_); kl(im, nad(s, zz, c), cl(x + (60 if s != 'ПОБЕДА!' else -40), 220, W - 260), max(330, y - 40 - 120 * (1 - math.exp(-v * 5))) + (250 if nn != 'm3' else -60), .4 + .6 * spr(v, 4, .35), cl((1.0 - v) * 4))
    for q, s in VS:
        v = t - q
        if 0 <= v < .22: e = s * (1 - v / .22) ** 2; im = im * (1 - e) + np.float32((255, 255, 255)) * e
    y = PY.get(n, .715) * H
    for s, p, e in SL:
        if p <= t < e: f = 104 if len(s) <= 11 else 92; c = (255, 222, 50) if any(k in s for k in ZH) else (255, 255, 255); c = (255, 96, 86) if 30.0 < t < 31.6 or 53.2 < t < 54.5 else c; T_ = nad(s, f, c); kl(im, T_, W / 2 - 20, y, min(1., 880 / T_.shape[1]) * (.72 + .28 * spr(t - p, 4.2, .42)))
    if t > 57.15: v = t - 57.15; kl(im, nad('А КАКОЙ УРОВЕНЬ\nУ ТВОЕЙ МАМЫ?', 92, (255, 222, 50)), W / 2 - 20, y - 20, (.5 + .5 * spr(v, 3, .4)) * (1 + .015 * math.sin(v * 7))); v > .7 and kl(im, nad('ПИШИ В КОММЕНТАХ', 54, (255, 255, 255)), W / 2 - 20, y + 130, .5 + .5 * spr(v - .7, 3.5, .4))
    return np.clip(im, 0, 255).astype('u1')
if __name__ == '__main__':
    if sys.argv[1] == 't': [os.path.exists(f'out/fr/{int(float(x) * 12):04d}.jpg') or print('нет', x) for x in sys.argv[2:]]; [cv2.imwrite(f'out/t_{float(x):05.2f}.jpg', cv2.resize(kadr(float(x)), (432, 768), interpolation=cv2.INTER_AREA)) for x in sys.argv[2:]]; sys.exit()
    if sys.argv[1] == 'slova': print(' | '.join(f'{s} {p:.2f}' for s, p, e in SL)); sys.exit()
    k, m = int(sys.argv[1]), int(sys.argv[2]); n = round(D * FPS); a, b = n * k // m, n * (k + 1) // m; P = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-threads', '1', '-pix_fmt', 'yuv420p', f'out/c{k}.mp4'], stdin=subprocess.PIPE); cv2.setNumThreads(1)
    [P.stdin.write(kadr(f / FPS).tobytes()) for f in range(a, b)]; P.stdin.close(); P.wait(); print('кусок', k, b - a)
