"""out/i_*.png (ikonki.cjs) и гранаты out/r_*.png → igra/img/*.webp (оружие и скины)"""
import cv2, numpy as np, glob, os
n = 0
for f in sorted([f for f in glob.glob('out/i_*.png')] + [f'out/r_{n}.png' for n in ('boom', 'flash', 'fog', 'fire', 'trick', 'zap5')]):
    a = cv2.imread(f, -1).astype(np.float32); im = os.path.basename(f)[2:-4]; al = a[..., 3] > 6; y = np.where(al.any(1))[0]; x = np.where(al.any(0))[0]; a = a[max(0, y[0] - 2):y[-1] + 3, max(0, x[0] - 2):x[-1] + 3]; c = a[..., :3]; m = c.mean(2, keepdims=True); a[..., :3] = np.clip((m + (c - m) * (1.06 if '_' in im else .90)) * 1.14 + 3, 0, 255); a[..., :3] = 255 * (a[..., :3] / 255) ** .84; k = min(1, 520 / a.shape[1], 320 / a.shape[0]); a = cv2.resize(a.clip(0, 255).astype('u1'), None, fx=k, fy=k, interpolation=cv2.INTER_AREA); cv2.imwrite(f'igra/img/{im}.webp', a, [cv2.IMWRITE_WEBP_QUALITY, 88]); n += 1
print(n, 'картинок')
