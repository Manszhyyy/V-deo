"""Фигурка автора из его записи экрана: кадры → вырезанные out/a_*.png (спокойный вид сбоку и спереди)"""
import cv2, numpy as np, sys
S = sys.argv[1]
def maska(im):
    h, w = im.shape[:2]; b, g, r = [im[..., i].astype(int) for i in range(3)]; V = im.max(2).astype(int); sure = ((V < 112) | (r - b > 24) | (b - r > 60)).astype('u1'); sure = cv2.morphologyEx(sure, cv2.MORPH_OPEN, np.ones((3, 3), 'u1')); k, lb, st, _ = cv2.connectedComponentsWithStats(sure); keep = np.isin(lb, [i for i in range(1, k) if st[i, 4] > 1500 and st[i, 1] < 1350]).astype('u1'); keep = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((5, 5), 'u1'))
    m = np.full((h, w), cv2.GC_BGD, 'u1'); m[cv2.dilate(keep, np.ones((13, 13), 'u1')) > 0] = cv2.GC_PR_BGD; m[keep > 0] = cv2.GC_PR_FGD; m[cv2.erode(keep, np.ones((7, 7), 'u1')) > 0] = cv2.GC_FGD; a, c = np.zeros((1, 65)), np.zeros((1, 65)); cv2.grabCut(im, m, None, a, c, 3, cv2.GC_INIT_WITH_MASK); return ((m == 1) | (m == 3)).astype('u1')
if __name__ == '__main__':
    o = []
    for n in (43, 320):
        im = cv2.imread(f'{S}/f_{n:03d}.jpg'); M = maska(im); cv2.imwrite(f'out/m_{n}.png', M * 255); v = im.copy(); v[M == 0] = (v[M == 0] * .5 + np.array([120, 60, 120]) * .5); o.append(v)
        ys, xs = np.nonzero(M); print(n, xs.min(), xs.max(), ys.min(), ys.max())
    cv2.imwrite('out/l.jpg', np.hstack([np.hstack(o), np.zeros((1500, 10, 3), 'u1')])); z = [cv2.resize(cv2.imread(f'{S}/f_{n:03d}.jpg')[1130:1400, 250:900], None, fx=1.5, fy=1.5) for n in (43, 320)]; cv2.imwrite('out/z.jpg', np.vstack(z))
