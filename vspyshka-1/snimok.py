"""Дневной кадр + маска → снимок с дыркой: бумажный край, дырка прозрачная. out/snimok.png"""
import cv2, numpy as np
a = cv2.imread('out/den.png').astype(np.float32); m = cv2.imread('out/maska.png', 0); h, w = m.shape; m = (cv2.GaussianBlur((m > 60).astype(np.float32), (0, 0), 3) > .5).astype('u1')
k = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n)); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, k(25))
c, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE); c = max(c, key=cv2.contourArea); c = cv2.approxPolyDP(c, 5, True); m = np.zeros((h, w), 'u1'); cv2.fillPoly(m, [c], 1)   # рубленый край, как ножницами
o = cv2.dilate(m, k(27)); a = np.clip((a - 128) * 1.08 + 134, 0, 255); a[o > 0] = (244, 248, 250); al = (1 - cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1)) * 255
d = 2.2; TH = 18 / 28; TW = TH * 9 / 16; x0, x1 = [int(w * (.5 + s * .60 / (2 * d * TW))) for s in (-1, 1)]; y0, y1 = [int(h * (.5 - (.17 + s * .84) / (2 * d * TH))) for s in (1, -1)]; b = 30; z = np.zeros((h, w), bool); z[y0 + b:y1 - b, x0 + b:x1 - b] = 1; a[~z] = (238, 242, 244); al[~z] = 255; cv2.imwrite('out/snimok.png', np.dstack([a, al]).astype('u1')); cv2.imwrite('out/beloe.png', np.where(al[..., None] > 128, a, 255).astype('u1')); print(x0, x1, y0, y1)
