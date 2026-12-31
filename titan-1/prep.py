"""Режем картинку героя (Gemini) на части: голова без лица, туловище без рук, правая рука. python prep.py"""
import cv2, numpy as np
from scipy import ndimage as nd
K = 3; im = cv2.imread('img/geroi.jpg'); im = cv2.bilateralFilter(im, 5, 14, 3)
big = cv2.resize(im, None, fx=K, fy=K, interpolation=cv2.INTER_LANCZOS4); big = np.clip(big + .7 * (big.astype(float) - cv2.GaussianBlur(big, (0, 0), 3)), 0, 255)
H, W = big.shape[:2]; mn = big.min(2)
def P(*p):
    m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [np.array(np.array(p) * K, np.int32)], 255); return m > 0
# фон: белое, связанное с краем + просветы между рукой и телом, пальцами
lab, _ = nd.label(mn > 236); ids = {lab[5, 5]} | {lab[y * K, x * K] for x, y in ((322, 725), (540, 725), (300, 760), (563, 760), (432, 900))}; ids.discard(0)
bg = np.isin(lab, list(ids)); near = nd.binary_dilation(bg, iterations=7)
al = np.ones((H, W)); al[near] = np.clip((250 - mn[near]) / 200, 0, 1); al[bg] = 0
col = big.copy(); a3 = np.maximum(al, .02)[..., None]; col[near] = np.clip((big - 255 * (1 - a3)) / a3, 0, 255)[near]
def save(n, m, box, c=col):
    x0, y0, x1, y1 = [v * K for v in box]; a = cv2.GaussianBlur((m * 255).astype(np.uint8), (0, 0), .8) / 255. * al
    cv2.imwrite(f'img/{n}.png', np.dstack([c, a * 255])[y0:y1, x0:x1].astype(np.uint8))
jaw = [(359.5, 304), (362, 311), (368.6, 319.5), (378, 330), (388, 338.4), (400, 346.2), (411, 352.2), (421, 356), (432, 357), (443, 356), (453, 352.2), (464, 346.2), (477, 338.4), (486.5, 330), (495.5, 319.5), (502, 311), (504.5, 304)]
head = P((285, 85), (285, 240), (318, 250), (318, 312), *jaw, (546, 312), (546, 250), (570, 240), (570, 85))
# стираем глаза, брови, рот: кожу дотягиваем с краёв
f = np.zeros((H, W), np.uint8); E = lambda c, r, a=0: cv2.ellipse(f, (int(c[0] * K), int(c[1] * K)), (int(r[0] * K), int(r[1] * K)), a, 0, 360, 255, -1)
E((394, 254), (25, 25)); E((468, 254), (25, 25)); E((392, 224), (30, 10), -10); E((474, 215), (28, 10), 10); E((449, 213), (6, 9)); E((474, 222), (26, 9), 14); E((420, 246), (6, 16), -12); E((434, 311), (39, 13), -5); E((433, 324), (11, 6)); E((390, 233), (16, 8)); E((466, 232), (16, 7)); E((404, 276), (9, 5)); E((458, 276), (8, 6))
f = (f > 0) & (big.sum(2) > -1); hair = nd.binary_opening((big.max(2) < 95), iterations=5); lb, _ = nd.label(hair); hid = lb[140 * K, 432 * K]; hair = nd.binary_dilation(lb == hid, iterations=5); f &= ~hair; f &= P((362, 190), (502, 190), (502, 335), (362, 335))
s = .25; sm = cv2.resize(col, None, fx=s, fy=s, interpolation=cv2.INTER_AREA); fm = cv2.resize((nd.binary_dilation(f, iterations=2) | nd.binary_dilation(hair, iterations=4)).astype(np.uint8), (sm.shape[1], sm.shape[0]), interpolation=cv2.INTER_NEAREST) > 0
u = sm.copy(); u[fm] = (168, 201, 250)
for _ in range(2500): b = cv2.blur(u, (3, 3)); u[fm] = b[fm]
u = cv2.resize(u, (W, H), interpolation=cv2.INTER_CUBIC); w = cv2.GaussianBlur(f.astype(np.float32), (0, 0), 2)[..., None]; w[f] = 1; w[hair] = 0; face = col * (1 - w) + u * w
save('head', head, (285, 85, 570, 365), face)
body = P((432, 300), (330, 300), (318, 380), (300, 400), (285, 440), (296, 452), (327.5, 497), (326, 540), (324.5, 570), (321, 600), (315, 626), (311.5, 645), (312, 664), (317, 681), (324, 692), (322, 700), (322, 800), (540, 800), (540, 700), (539, 692), (547, 681), (552, 664), (552.5, 645), (548, 626), (541, 600), (537, 570), (535.5, 540), (533.5, 497), (566, 452), (580, 440), (565, 400), (548, 380), (532, 300))
neck = head & ~P((285, 356), (570, 356), (570, 357), (285, 357)); save('body', body & ~nd.binary_erosion(neck, iterations=2), (285, 330, 580, 800))
save('armr', P((566, 440), (640, 560), (640, 800), (545, 800), (545, 694), (546, 684), (552, 672), (551, 645), (546, 626), (539, 600), (535, 570), (533, 540), (531.5, 497)), (525, 430, 640, 800))
# в полный рост: туловище без штанов, ноги по отдельности, левая рука — зеркало правой
save('tors', body & P((250, 300), (250, 700), (321, 700), (322.5, 716), (336, 722), (360, 726.5), (396, 730), (432, 731), (468, 730), (504, 726.5), (528, 722), (541.5, 716), (543, 700), (620, 700), (620, 300)), (285, 330, 580, 740))
save('nogal', P((325, 712), (437, 712), (437, 762), (431, 764), (418, 800), (412, 960), (414, 1085), (262, 1085), (262, 985), (318, 985)), (260, 710, 440, 1085))
save('nogar', P((540, 712), (431, 712), (431, 764), (445, 800), (452, 960), (450, 1085), (600, 1085), (600, 985), (546, 985)), (425, 710, 605, 1085))
