"""Водное поло: быстрый монтаж 1080×1920, 24 к/с, без звука. Кадры из 4K HLG → SDR, приближения, замедление через оптический поток, фото-вспышки. Склейки кратны 0.5 с (120 BPM).
python build.py prep|sheet|render UPLOADS WORK OUT"""
import cv2, glob, numpy as np, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
MODE, U, WK, OUT = sys.argv[1:5]; W, H, F = 1080, 1920, 24; SW, SH = 1620, 2880
ID = dict(a='f41f1002', b='4294bf69', c='29139d37', d='132ab399', e='c4ccfb33', f='dc0ce432', g='4797f66c', h='9e18700d', i='85390b96', j='65b2f786', k='1e8d0596', P1='ae40b657', P2='eac38755', P3='796bc498', P5='9594222b', P4='ded27999', P9='c215db98', P7='a2b6cfcd')
RNG = dict(a=(1.6, 3.2), b=(1.8, 2.8), c=(2.95, 3.9), d=(4.4, 5.4), e=(.2, 3.3), f=(1.5, 3.0), g=(3.3, 4.3), h=(4.0, 5.6), i=(4.1, 5.7), j=(.2, 2.0), k=(1.2, 2.6))
def prep(n):
    a, b = RNG[n]; hdr = '' if n == 'k' else ',zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-t', str(b - a), '-i', glob.glob(f'{U}/{ID[n]}*')[0], '-an', '-vf', f'fps={F},scale={SW}:{SH}:flags=lanczos{hdr},format=yuv420p', '-c:v', 'libx264', '-crf', '13', '-preset', 'ultrafast', f'{WK}/{n}.mp4'], check=True)
if MODE == 'prep':
    with ThreadPoolExecutor(2) as p: list(p.map(prep, RNG)); sys.exit()
CL = {}
def clip(n):
    if n not in CL:
        CL.clear(); v = cv2.VideoCapture(f'{WK}/{n}.mp4'); fr = []
        while True:
            ok, im = v.read()
            if not ok: break
            fr.append(im)
        CL[n] = fr
    return CL[n]
dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); GX, GY = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32))
def view(im, cx, cy, z):   # cx, cy — центр в долях кадра, z — приближение
    h, w = im.shape[:2]; s = H / h * z if w / h >= W / H - .01 else W / w * z; hx, hy = W / 2 / s, H / 2 / s; x = np.clip(cx * w, hx, w - hx); y = np.clip(cy * h, hy, h - hy)
    return cv2.warpAffine(im, np.float32([[s, 0, W / 2 - x * s], [0, s, H / 2 - y * s]]), (W, H), flags=cv2.INTER_AREA if s < .8 else cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
def mid(A, B, u):
    if u < .04: return A
    if u > .96: return B
    a, b = [cv2.cvtColor(cv2.resize(q, (W // 2, H // 2), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY) for q in (A, B)]; f1, f2 = [cv2.GaussianBlur(cv2.resize(dis.calc(*p, None), (W, H)) * 2, (0, 0), 2) for p in ((a, b), (b, a))]
    wa = cv2.remap(A, GX - f1[..., 0] * u, GY - f1[..., 1] * u, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); wb = cv2.remap(B, GX - f2[..., 0] * (1 - u), GY - f2[..., 1] * (1 - u), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); m = cv2.GaussianBlur(cv2.absdiff(wa, wb).max(2).astype(np.float32), (0, 0), 5); k = np.clip((m - 9) / 16, 0, 1)[..., None]; near = A if u < .5 else B   # где кадры не сходятся (мяч, брызги), берём ближайший, чтобы ничего не двоилось
    return ((wa * (1 - u) + wb * u) * (1 - k) + near * k).astype(np.uint8)
X = np.arange(256) / 255; LUT = np.clip((X + .10 * (X - .5) * (1 - (2 * X - 1) ** 2) * 2.2) * 255, 0, 255).astype(np.uint8); XP = np.clip((X - .055) / .945, 0, 1) ** 1.03; LUTP = np.clip((XP + .13 * (XP - .5) * (1 - (2 * XP - 1) ** 2) * 2.2) * 255, 0, 255).astype(np.uint8)
def grade(im, ph):
    im = cv2.LUT(im, LUTP if ph else LUT); hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV).astype(np.float32); hsv[..., 1] *= 1.0 if ph else .95; im = cv2.cvtColor(np.clip(hsv, 0, 255).astype(np.uint8), cv2.COLOR_HSV2BGR)
    return cv2.addWeighted(im, 1.3, cv2.GaussianBlur(im, (0, 0), 1.4), -.3, 0)
V = cv2.GaussianBlur(np.pad(np.ones((H - 240, W - 140), np.float32), ((120, 120), (70, 70))), (0, 0), 190); V = (.86 + .14 * V / V.max())[..., None]
# (источник, начало, конец в секундах, длина в ролике, центр x,y → x,y, приближение → приближение)
T = [('h', 4.36, 4.84, 1.0, .36, .52, .38, .50, 1.35, 1.55), ('h', 4.84, 5.34, .5, .42, .45, .45, .47, 1.55, 1.7), ('P1', 0, 0, .25, .62, .56, .62, .56, 1.12, 1.16), ('P2', 0, 0, .25, .60, .57, .60, .57, 1.16, 1.2), ('P3', 0, 0, .5, .60, .57, .60, .57, 1.2, 1.3),
     ('e', .3, 1.3, 1.0, .45, .55, .48, .60, 1.0, 1.18), ('k', 1.3, 2.3, 1.0, .5, .6, .55, .62, 1.0, 1.15),
     ('e', 1.72, 2.14, .5, .42, .60, .40, .58, 1.5, 1.55), ('e', 2.14, 2.55, 1.0, .38, .54, .40, .50, 1.55, 1.75), ('e', 2.55, 3.05, .5, .5, .54, .53, .56, 1.7, 2.0),
     ('a', 1.72, 2.05, .5, .42, .60, .40, .58, 1.45, 1.5), ('a', 2.05, 2.46, 1.0, .40, .54, .42, .50, 1.5, 1.7), ('a', 2.46, 2.96, .5, .44, .52, .43, .53, 1.7, 2.0),
     ('P5', 0, 0, .25, .63, .60, .63, .60, 1.14, 1.18), ('P4', 0, 0, .75, .60, .60, .60, .59, 1.18, 1.34),
     ('f', 1.55, 1.86, .5, .48, .72, .48, .70, 1.4, 1.45), ('f', 1.86, 2.27, 1.0, .46, .64, .45, .62, 1.45, 1.65), ('f', 2.27, 2.77, .5, .48, .64, .48, .66, 1.65, 1.9),
     ('b', 1.94, 2.44, .5, .42, .46, .42, .45, 1.6, 1.8), ('c', 3.1, 3.6, .5, .42, .48, .42, .47, 1.6, 1.8), ('g', 3.44, 3.94, .5, .48, .62, .48, .58, 1.6, 1.8), ('d', 4.54, 5.04, .5, .38, .56, .40, .50, 1.35, 1.55),
     ('i', 4.2, 4.6, .5, .42, .44, .42, .42, 1.25, 1.35), ('i', 4.6, 5.02, 1.0, .40, .38, .42, .33, 1.35, 1.6), ('i', 5.02, 5.52, .5, .42, .33, .40, .34, 1.6, 1.8),
     ('P9', 0, 0, .25, .62, .58, .62, .58, 1.14, 1.18), ('P7', 0, 0, .75, .52, .66, .52, .65, 1.16, 1.32),
     ('j', .32, .80, .5, .48, .56, .47, .55, 1.4, 1.45), ('j', .80, 1.22, 1.0, .45, .54, .46, .50, 1.45, 1.7), ('j', 1.22, 1.72, .5, .5, .5, .53, .52, 1.7, 1.95), ('P1', 0, 0, 1.75, .62, .55, .62, .54, 1.1, 1.36)]
for i in range(1, len(T)):   # камера не прыгает внутри одного броска
    if T[i][0] == T[i - 1][0] and T[i][1] == T[i - 1][2]: p, q = T[i - 1], list(T[i]); q[4], q[5], q[8] = p[6], p[7], p[9]; T[i] = tuple(q)
def shot(s, only=None):
    n, a, b, d, x0, y0, x1, y1, z0, z1 = s; N = round(d * F); ph = n[0] == 'P'; im = cv2.imread(glob.glob(f'{U}/{ID[n]}*')[0]) if ph else None
    for q in range(N):
        if only is not None and q not in only: continue
        u = q / max(1, N - 1); e = 1 - (1 - u) ** 2.2 if ph else u * u * (3 - 2 * u); c = (x0 + (x1 - x0) * e, y0 + (y1 - y0) * e, z0 + (z1 - z0) * e)
        if ph: o = view(im, *c)
        else:
            fr = clip(n); p = (a - RNG[n][0] + (b - a) * q / N) * F; p = min(p, len(fr) - 1.001); i = int(p); r = p - i; slow = (b - a) / d < .9; o = mid(view(fr[i], *c), view(fr[i + 1], *c), r) if slow else view(fr[int(p + .5)], *c)
        o = grade(o, ph).astype(np.float32) * V
        if ph and q < 3 and d < 1.5: o = o + (255 - o) * (.55, .3, .12)[q]
        yield np.clip(o, 0, 255).astype(np.uint8)
if MODE == 'sheet':
    c = []
    for s in T: N = round(s[3] * F); c += [cv2.resize(o, (225, 400), interpolation=cv2.INTER_AREA) for o in shot(s, [N // 2] if s[3] < .9 else [N // 5, N * 4 // 5])]
    C = 10; R = -(-len(c) // C); sh = np.zeros((R * 400, C * 225, 3), np.uint8)
    for i, o in enumerate(c): sh[i // C * 400:i // C * 400 + 400, i % C * 225:i % C * 225 + 225] = o
    cv2.imwrite(OUT, sh); print(len(c)); sys.exit()
if 'PART' in os.environ: i, k = map(int, os.environ['PART'].split('/')); cut = [0, 7, 13, 22, len(T)]; T = T[cut[i]:cut[i + 1]]; OUT = f'{WK}/part{i}.mp4'; cv2.setNumThreads(1)
P = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(F), '-i', '-', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-maxrate', '20M', '-bufsize', '40M', '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE); n = 0
for s in T:
    for o in shot(s): P.stdin.write(o.tobytes()); n += 1
P.stdin.close(); P.wait(); print('кадров', n, 'секунд', n / F)
