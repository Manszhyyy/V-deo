"""Вырезает персонажа из записи экрана автора: out/f/*.png → out/p/*.png с прозрачным фоном. python vyrez.py [номера]"""
import sys, glob, os, numpy as np; sys.path.append('out/lib'); import cv2; from multiprocessing import Pool
FS = sorted(glob.glob('out/f/*.png'))
def one(p):
    im = cv2.imread(p); h, w = im.shape[:2]; hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV).astype(int); S, V = hsv[..., 1], hsv[..., 2]
    sure = ((V < 105) | (S > 70)).astype('u1'); sure[int(h * .84):] = 0; sure = cv2.morphologyEx(sure, cv2.MORPH_OPEN, np.ones((3, 3), 'u1')); n, lb, st, _ = cv2.connectedComponentsWithStats(sure); keep = np.zeros_like(sure)   # точно персонаж: тёмное или цветное
    for i in range(1, n):
        if st[i, 4] > 350: keep[lb == i] = 1
    hull = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (25, 25))); near = cv2.dilate(hull, np.ones((23, 23), 'u1')); m = np.full((h, w), cv2.GC_BGD, 'u1'); m[near > 0] = cv2.GC_PR_BGD; m[hull > 0] = cv2.GC_PR_FGD; m[cv2.erode(keep, np.ones((3, 3), 'u1')) > 0] = cv2.GC_FGD
    ys = np.nonzero(keep.any(1))[0]; low = ys.max(); a, b = np.zeros((1, 65)), np.zeros((1, 65)); cv2.grabCut(im, m, None, a, b, 4, cv2.GC_INIT_WITH_MASK); M = ((m == 1) | (m == 3)).astype('u1')
    n, lb, st, _ = cv2.connectedComponentsWithStats(M); k = 1 + int(np.argmax(st[1:, 4])); M = np.isin(lb, [i for i in range(1, n) if st[i, 4] > max(300, .01 * st[k, 4])]).astype('u1'); al = cv2.GaussianBlur(cv2.erode(M, np.ones((3, 3), 'u1')).astype('f4') * 255, (0, 0), 1.1); o = np.dstack([im, al.astype('u1')]); cv2.imwrite(p.replace('/f/', '/p/'), o); return p, int(M.sum())
if __name__ == '__main__':
    L = [FS[int(i)] for i in sys.argv[1:]] or FS
    with Pool(4) as q: R = q.map(one, L)
    print(len(R), 'кадров, площадь', min(r[1] for r in R), max(r[1] for r in R))
