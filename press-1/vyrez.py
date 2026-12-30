"""Фигурка автора из записи экрана (out/f/NNN.png) → img/*.png: лицо спереди по частям, вид со спины, лежачая. python vyrez.py"""
import cv2, numpy as np
from multiprocessing import Pool
def maska(n):
    im = cv2.imread(f'out/f/{n:03d}.png'); h, w = im.shape[:2]; b, g, r = [im[..., i].astype(int) for i in range(3)]; V = im.max(2).astype(int)
    sure = ((V < 110) | (r - b > 24) | (b - r > 60)).astype('u1'); sure = cv2.morphologyEx(sure, cv2.MORPH_OPEN, np.ones((3, 3), 'u1')); k, lb, st, _ = cv2.connectedComponentsWithStats(sure); keep = np.isin(lb, [i for i in range(1, k) if st[i, 4] > 1500 and st[i, 1] < 1150]).astype('u1')
    keep = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((5, 5), 'u1')); m = np.full((h, w), cv2.GC_BGD, 'u1'); m[cv2.dilate(keep, np.ones((13, 13), 'u1')) > 0] = cv2.GC_PR_BGD; m[keep > 0] = cv2.GC_PR_FGD; m[cv2.erode(keep, np.ones((7, 7), 'u1')) > 0] = cv2.GC_FGD
    a, c = np.zeros((1, 65)), np.zeros((1, 65)); cv2.grabCut(im, m, None, a, c, 3, cv2.GC_INIT_WITH_MASK); M = ((m == 1) | (m == 3)).astype('u1'); return im, M
def bot(M, n):   # белые кеды у вида спереди: обводка руками
    if n == 161:
        for p in ([(385, 1172), (425, 1168), (468, 1174), (515, 1215), (536, 1215), (534, 1262), (520, 1282), (440, 1300), (345, 1300), (333, 1285), (338, 1235), (360, 1200)], [(698, 1172), (745, 1168), (785, 1174), (812, 1212), (842, 1215), (850, 1240), (848, 1285), (840, 1296), (670, 1300), (656, 1280), (660, 1232), (680, 1200)]): cv2.fillPoly(M, [np.array(p)], 1)
    return M
def zap(im, M, name, box=None):   # цвет у края тянем изнутри, чтобы не было серой каймы
    er = cv2.erode(M, np.ones((5, 5), 'u1')); out = im.copy(); ring = ((M > 0) & (er == 0)); d, lab = cv2.distanceTransformWithLabels(1 - er, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); ys, xs = np.nonzero(er); lut = np.zeros((lab.max() + 1, 2), int); lut[lab[ys, xs]] = np.c_[ys, xs]; idx = lut[lab]; grow = cv2.dilate(M, np.ones((5, 5), 'u1')) > 0; z = ring | (grow & (M == 0)); out[z] = im[idx[..., 0], idx[..., 1]][z]
    al = cv2.GaussianBlur(cv2.erode(M, np.ones((3, 3), 'u1')).astype('f4') * 255, (0, 0), 1.0); o = np.dstack([out, al.astype('u1')]); x0, y0, x1, y1 = box or (0, 0, im.shape[1], im.shape[0]); cv2.imwrite(f'img/{name}.png', o[y0:y1, x0:x1])
def odin(a):
    n, name = a; im, M = maska(n); M = bot(M, n)
    if name != 'pered': zap(im, M, name); return name
    zap(im, M, 'ves'); h, w = M.shape; Y, X = np.mgrid[:h, :w]
    face = im.copy(); hole = np.zeros((h, w), 'u1')
    for x, y, rx, ry in ((556, 179, 17, 28), (608, 179, 17, 28), (583, 314, 54, 15)): hole[((X - x) / rx) ** 2 + ((Y - y) / ry) ** 2 <= 1.25] = 1
    face = cv2.inpaint(face, hole, 9, cv2.INPAINT_TELEA); bl = cv2.GaussianBlur(face, (0, 0), 7); hh = cv2.GaussianBlur(hole.astype('f4'), (0, 0), 5)[..., None]; face = (face * (1 - hh) + bl * hh).astype('u1')
    head = M.copy(); head[Y > 397] = 0; kozha = ((face[..., 2].astype(int) - face[..., 0]) > 24) & (face.max(2) > 135); vol = head.copy(); vol[(Y > 245) | kozha] = 0; vol = cv2.morphologyEx(vol, cv2.MORPH_OPEN, np.ones((3, 3), 'u1')); k, lb, st, _ = cv2.connectedComponentsWithStats(vol); vol = (lb == 1 + np.argmax(st[1:, 4])).astype('u1')
    zap(face, vol, 'volosy', (430, 0, 780, 420))
    # лысая голова: форма коробки, цвет строк лица, верх чуть светлее
    sk = np.zeros((h, w), 'u1'); cv2.rectangle(sk, (466, 175), (735, 330), 1, -1); cv2.ellipse(sk, (600, 176), (134, 84), 0, 180, 360, 1, -1); low = head.copy(); low[Y < 300] = 0; sk = sk | low; sk[(Y < 397) & (Y >= 330)] = low[(Y < 397) & (Y >= 330)]
    src = face.astype('f4'); prof = src[262:275].mean(0); prof[:478] = prof[478]; prof[724:] = prof[723]; prof = cv2.GaussianBlur(prof[None], (0, 0), 6)[0]; base = np.repeat(prof[None], h, 0) * (1 + .13 * np.clip((270 - Y) / 170., 0, 1))[..., None]; k_ = np.clip((285 - Y) / 45., 0, 1)[..., None]; skin = src * (1 - k_) + base * k_
    edge = np.clip(cv2.distanceTransform(sk, cv2.DIST_L2, 5) / 46., 0, 1)[..., None]; skin = np.where(Y[..., None] < 330, skin * (.78 + .22 * np.sin(edge * np.pi / 2)), skin); g_ = np.exp(-(((X - 548) / 46.) ** 2 + ((Y - 138) / 17.) ** 2))[..., None]; skin = skin + 70 * g_; zap(np.clip(skin, 0, 255).astype('u1'), sk, 'golova', (430, 0, 780, 420))
    # тело без рук и головы; рука (левая на экране) из двух частей
    body = M.copy(); body[Y < 388] = 0; body[Y > 900] = 0; arm = M.copy(); arm[(X > 402) | (Y < 418)] = 0; arm[Y > 965] = 0; armR = (M.copy()); armR[(X < 804) | (Y < 415) | (Y > 965)] = 0; tb = body.copy(); tb[(X < 372) | (X > 832)] = 0; tb[(Y > 585) & ((X < 398) | (X > 806))] = 0; zap(im, tb, 'telo', (180, 380, 1030, 900))
    up = arm.copy(); el = arm.copy(); K = (r_ := im[..., 2].astype(int) - im[..., 0]) > 24; el[~K] = 0; el[Y < 600] = 0; el = cv2.morphologyEx(el, cv2.MORPH_OPEN, np.ones((5, 5), 'u1')); up[K & (Y > 600)] = 0; up[Y > 670] = 0; up = cv2.morphologyEx(up, cv2.MORPH_OPEN, np.ones((5, 5), 'u1'))
    zap(im, up, 'rukav', (180, 380, 420, 700)); zap(im, el, 'kist', (180, 560, 420, 980)); return name
if __name__ == '__main__':
    with Pool(4) as p: print(p.map(odin, [(161, 'pered'), (85, 'spina'), (113, 'levo'), (57, 'pravo'), (97, 'bok'), (73, 'bok2')]))
