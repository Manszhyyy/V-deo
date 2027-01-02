"""Свечение, звёзды, цвет для лобби: out/lb_*.png → igra/img/lb_*.webp"""
import cv2, numpy as np, sys
for n in sys.argv[1:] or ('S_w', 'T_w', 'S_t', 'T_t'):
    a = cv2.imread(f'out/lb_{n}.png').astype(np.float32); H, W = a.shape[:2]; Y, X = np.mgrid[:H, :W].astype(np.float32); g = np.random.default_rng(7); q = W / 1700 if n[-1] == 'w' else H / 1500
    b_, g_, r_ = cv2.split(a); nebo = ((b_ > r_ * 2.1) & (b_ < 150) & (b_ > g_ * 1.5) & (Y < H * .36) & (cv2.Laplacian(cv2.GaussianBlur(a, (0, 0), 2), cv2.CV_32F).max(2).__abs__() < 2)).astype(np.float32); nebo = cv2.erode(nebo, np.ones((9, 9)))
    z = np.zeros((H, W), np.float32); [cv2.circle(z, (int(x), int(y)), 1 if v < .8 else 2, float(v), -1, cv2.LINE_AA) for x, y, v in zip(g.uniform(0, W, 260), g.uniform(0, H * .36, 260), g.uniform(.2, 1, 260) ** 2)]; a += (z * nebo)[..., None] * np.float32((255, 240, 225))
    b = np.clip(a - 185, 0, None) * 1.7 * np.clip(1.25 - (Y / H)[..., None] * 1.3, .08, 1); gl = sum(cv2.GaussianBlur(b, (0, 0), s * q) * k for s, k in ((5, .5), (20, .6), (60, .8), (130, .6))); hz = np.exp(-((Y / H - .52) / .13) ** 2)[..., None] * np.float32((170, 120, 84)) * .20; a = 255 - (255 - a) * (1 - np.clip(hz, 0, 255) / 255) * (1 - np.clip(gl, 0, 250) / 255)
    a = (a - 128) * 1.07 + 132; cv2.imwrite(f'igra/img/lb_{n}.webp', np.clip(a, 0, 255).astype('u1'), [cv2.IMWRITE_WEBP_QUALITY, 84])
