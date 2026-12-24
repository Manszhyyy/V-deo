import numpy as np, cv2, sys
from concurrent.futures import ProcessPoolExecutor
Z = np.load('track.npz'); K, H = Z['K'], Z['H']; N = K.shape[1]; V = 'v' in sys.argv[1:]; S, W, Ht = (1.46, 1080, 1920) if V else (1.25, 1280, 720); L = np.array([-.45, -.7, .55]); L /= np.linalg.norm(L)
def cam(i): h = H[i]; z = np.hypot(h[0, 0], h[1, 0]); c = h @ [512, 288, 1]; return np.array([[z, 0, c[0] - z * 512], [0, z, c[1] - z * 288], [0, 0, 1]])
CAM = np.array([np.diag([S, S, 1]) @ cam(i) for i in range(N)]); PT = K[..., :2] * S; OUT = 'mv' if V else 'mn'
if V:   # вертикаль: мировые координаты, стойка без действия вырезана плавным переходом, камера держит обоих
    T = np.array([cam(i) for i in range(N)]); w3 = (K[..., :2] - T[None, :, None, :2, 2]) / T[None, :, None, 0, 0, None]; A, B, Q = [int(v) for v in sys.argv[2:5]]; e = np.linspace(0, 1, Q + 2)[1:-1]; e = (e * e * (3 - 2 * e))[None, :, None, None]
    w3 = np.concatenate([w3[:, :A], w3[:, A:A + Q] * (1 - e) + w3[:, B:B + Q] * e, w3[:, B + Q:242], np.repeat(w3[:, 241:242], 14, 1)], 1); K = w3; N = K.shape[1]
    cx = (w3[..., 0].min((0, 2)) + w3[..., 0].max((0, 2))) / 2; pad = 30; ker = np.hanning(2 * pad + 1); ker /= ker.sum(); cx = np.convolve(np.pad(cx, pad, mode='edge'), ker, 'valid'); spread = (w3[..., 0].max((0, 2)) - cx).max(), (cx - w3[..., 0].min((0, 2))).max(); S = 1080 / (2 * max(spread) + 70); print('кадров', N, 'масштаб', round(S, 2))
    CAM = np.array([[[S, 0, 540 - S * c], [0, S, 1330 - S * 540], [0, 0, 1]] for c in cx]); PT = w3 * S + CAM[None, :, None, :2, 2]
COL = [(205, 120, 45), (60, 60, 215)]   # BGR: синий, красный
yy, xx = np.mgrid[0:Ht, 0:W].astype(np.float32)
def cap(img, a, b, ra, rb, col):   # объёмная капсула со светом
    a, b = np.array(a, float), np.array(b, float); r = max(ra, rb) + 2; x0, x1 = int(max(0, min(a[0], b[0]) - r)), int(min(W, max(a[0], b[0]) + r)); y0, y1 = int(max(0, min(a[1], b[1]) - r)), int(min(Ht, max(a[1], b[1]) + r))
    if x1 <= x0 or y1 <= y0: return
    X, Y = xx[y0:y1, x0:x1], yy[y0:y1, x0:x1]; d = b - a; l2 = max(d @ d, 1e-6); t = np.clip(((X - a[0]) * d[0] + (Y - a[1]) * d[1]) / l2, 0, 1); R = ra + (rb - ra) * t; nx, ny = (X - a[0] - t * d[0]) / R, (Y - a[1] - t * d[1]) / R; q = nx * nx + ny * ny
    al = np.clip((1 - np.sqrt(q)) * R + .5, 0, 1)[..., None]; nz = np.sqrt(np.clip(1 - q, 0, 1)); s = np.clip(nx * L[0] + ny * L[1] + nz * L[2], 0, 1); sp = np.clip(s, 0, 1) ** 24 * 60
    c = np.array(col, np.float32) * (.38 + .72 * s)[..., None] + sp[..., None]; c *= (.75 + .25 * nz)[..., None]; img[y0:y1, x0:x1] = img[y0:y1, x0:x1] * (1 - al) + np.clip(c, 0, 255) * al
def bg():
    B = np.zeros((1500, 3000, 3), np.float32); hz = 640; B[:hz] = np.linspace(150, 205, hz)[:, None, None]; B[hz:] = np.linspace(165, 215, 1500 - hz)[:, None, None]
    B = B.astype(np.uint8).copy(); vx, vy = 1500, 430
    for k in range(-60, 61): cv2.line(B, (int(vx + k * 60 * (hz - vy) / 170), hz), (int(vx + k * 60 * (1500 - vy) / 170), 1500), (150, 150, 150), 2, cv2.LINE_AA)
    for z in range(1, 40): y = int(vy + (hz - vy) * 12 / (12 - z * .55)) if 12 - z * .55 > .6 else 9999; (y < 1500) and cv2.line(B, (0, y), (3000, y), (150, 150, 150), 2, cv2.LINE_AA)
    return B
BG = bg(); OFF = np.array([[1, 0, -860], [0, 1, -390], [0, 0, 1.]])   # холст -> кадр 1
def unit(w): k = PT[w]; t = np.linalg.norm((k[:, 5] + k[:, 6]) / 2 - (k[:, 11] + k[:, 12]) / 2, axis=1); return np.percentile(t, 80) / 2.2
U = [unit(0), unit(1)]
def body(img, w, i):
    k = PT[w, i]; u = U[w]; c = COL[w]; dk = tuple(v * .8 for v in c); wh = (225, 225, 225); near = 0 if w == 1 else 1   # ближняя к камере сторона
    sh, hp = (k[5] + k[6]) / 2, (k[11] + k[12]) / 2; up = sh - hp; up /= max(np.linalg.norm(up), 1); hd = k[:5].mean(0); hd = sh + (hd - sh) / max(np.linalg.norm(hd - sh), 1) * u * .95; fwd = 1 if w == 0 else -1
    def leg(s):
        h, n, a = k[11 + s], k[13 + s], k[15 + s]; cap(img, h, n, .40 * u, .27 * u, c if s == near else dk); cap(img, n, a, .26 * u, .15 * u, c if s == near else dk)
        sh_ = (a - n) / max(np.linalg.norm(a - n), 1); f = np.array([fwd, .12]); f = f - sh_ * (f @ sh_) * .9; f /= max(np.linalg.norm(f), .3); cap(img, a, a + f * .62 * u + sh_ * .12 * u, .17 * u, .11 * u, wh if s == near else (190, 190, 190))
    def arm(s):
        a, e, r = k[5 + s], k[7 + s], k[9 + s]; q = c if s == near else dk; cap(img, a, e, .23 * u, .17 * u, q); cap(img, e, r, .17 * u, .12 * u, q); d = (r - e) / max(np.linalg.norm(r - e), 1); cap(img, r, r + d * .22 * u, .24 * u, .25 * u, wh if s == near else (190, 190, 190))
    far = 1 - near; arm(far); leg(far); leg(near)
    cap(img, hp - up * .05 * u, hp + up * .5 * u, .46 * u, .46 * u, c); cap(img, k[11], k[12], .34 * u, .34 * u, c); cap(img, hp + up * .5 * u, sh - up * .35 * u, .48 * u, .60 * u, c); cap(img, k[5], k[6], .27 * u, .27 * u, c); cap(img, sh, hd, .19 * u, .19 * u, dk)
    ax = (hd - sh) / max(np.linalg.norm(hd - sh), 1); cap(img, hd - ax * .12 * u, hd + ax * .18 * u, .38 * u, .42 * u, c); arm(near)
def frame(i):
    M = CAM[i] @ OFF; img = cv2.warpAffine(BG, M[:2], (W, Ht), flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    sd = np.zeros((Ht, W), np.float32)
    for w in (0, 1):   # тень
        k = PT[w, i]; y = np.percentile(k[[15, 16], 1], 100) if k[[5, 6], 1].mean() < k[[15, 16], 1].max() - 90 else k[:, 1].max(); y += .15 * U[w]; x0, x1 = k[:, 0].min(), k[:, 0].max(); cv2.ellipse(sd, (int((x0 + x1) / 2), int(y)), (int(max((x1 - x0) * .55, U[w] * 1.2)), int(.38 * U[w])), 0, 0, 360, 1, -1)
    img *= 1 - .38 * cv2.GaussianBlur(sd, (0, 0), 12)[..., None]
    for w in ORD[i]: body(img, w, i)
    cv2.imwrite(f'{OUT}/{i + 1:03d}.jpg', np.clip(img, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 96])
ft = K[:, :, [15, 16], 1].max(2); df = np.convolve(np.pad(ft[1] - ft[0], 7, mode='edge'), np.ones(15) / 15, 'valid'); ORD = [(0, 1) if v > 0 else (1, 0) for v in df]
if __name__ == '__main__':
    import os; os.makedirs(OUT, exist_ok=True)
    with ProcessPoolExecutor(4) as p: list(p.map(frame, range(N)))
