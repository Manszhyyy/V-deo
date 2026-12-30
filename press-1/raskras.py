"""Из одной фигурки автора делает разных бойцов: цвет кожи, волос, куртки и майки → img/<кто>_<часть>.png"""
import cv2, numpy as np
from multiprocessing import Pool
R = dict(kaban=dict(sk=(1.02, .86, .78), vol=(40, 26, 22), kur=(176, 30, 40), may=(240, 236, 230)), buld=dict(sk=(.74, .62, .54), vol=None, kur=(238, 140, 28), may=(34, 34, 44)), boss=dict(sk=(1.13, 1.12, 1.10), vol=None, kur=(34, 44, 96), may=(244, 244, 248)), tuman=dict(sk=(1.0, .92, .86), vol=(244, 240, 226), kur=(236, 236, 244), may=(176, 60, 232)), nov=dict(sk=(1, 1, 1), vol=0, kur=None, may=None),
  d1=dict(sk=(1, 1, 1), vol=(250, 214, 90), kur=(70, 80, 100), may=(250, 120, 160)), d2=dict(sk=(.62, .5, .43), vol=(26, 22, 26), kur=(40, 110, 200), may=(250, 220, 60)), d3=dict(sk=(1.03, .95, .9), vol=(180, 60, 220), kur=(40, 40, 52), may=(60, 220, 160)), d4=dict(sk=(.86, .74, .66), vol=None, kur=(210, 210, 218), may=(210, 40, 50)), d5=dict(sk=(1, .97, .94), vol=(60, 170, 240), kur=(230, 90, 40), may=(250, 250, 250)), d6=dict(sk=(.95, .84, .76), vol=(60, 40, 30), kur=(50, 130, 80), may=(40, 40, 50)), d7=dict(sk=(1.05, 1, .96), vol=(230, 60, 60), kur=(110, 70, 180), may=(255, 200, 60)), d8=dict(sk=(.7, .58, .5), vol=None, kur=(36, 36, 46), may=(240, 240, 240)),
  z1=dict(sk=(.8, .7, .62), vol=(30, 24, 24), kur=(60, 96, 150), may=None), z2=dict(sk=(1, 1, 1), vol=(230, 180, 70), kur=(150, 60, 100), may=None), z3=dict(sk=(.95, .9, .86), vol=0, kur=(80, 110, 80), may=None))
def kr(im, c, part):
    f = im.astype('f4'); b, g, r = f[..., 0], f[..., 1], f[..., 2]; V = f[..., :3].max(2); o = f[..., :3].copy(); H, W = V.shape; Y = np.mgrid[:H, :W][0]
    blu = (b - r > 40) & (part not in ('volosy', 'golova', 'kist')); koz = (r - b > 22) & (V > 100) & (part != 'volosy'); mk = lambda m: cv2.GaussianBlur(m.astype('f4'), (0, 0), 1.2)[..., None]
    volm = (part == 'volosy') | ((part in ('ves', 'spina', 'bok', 'bok2', 'levo', 'pravo')) & (Y < 250) & ~koz & (V < 170)); dark = (V < 105) & ~volm & ~blu & ~koz; niz = (Y > 845) if part in ('ves', 'spina', 'bok', 'bok2', 'levo', 'pravo', 'nogi') else np.zeros_like(dark)
    if c['kur']: k = np.clip((V - 14) / 46., 0, 1); k = cv2.GaussianBlur(k, (0, 0), 1.6); n = np.array(c['kur'][::-1], 'f4') * (.66 + .5 * k)[..., None]; m = mk(dark & ~niz); o = o * (1 - m) + n * m
    if c['may'] is not None: n = np.array(c['may'][::-1], 'f4') * np.clip(V / 185., .15, 1.12)[..., None]; m = mk(blu); o = o * (1 - m) + n * m
    if c['vol']: k = f[..., :3].mean(2) / 52.; n = np.array(c['vol'][::-1], 'f4') * (np.clip(.42 + .5 * k, 0, 1.25) if max(c['vol']) > 100 else np.clip(.4 + 1.1 * k, 0, 2.2))[..., None]; m = mk(volm) if part != 'volosy' else 1.; o = o * (1 - m) + n * m
    m = mk(koz) if part not in ('golova', 'kist') else 1.; o = o * (1 - m) + o * np.array(c['sk'][::-1], 'f4') * m
    return np.dstack([np.clip(o, 0, 255), f[..., 3]]).astype('u1')
def one(a): k, p = a; im = cv2.imread(f'img/{p}.png', -1); cv2.imwrite(f'img/{k}_{p}.png', kr(im, R[k], p)); return 1
if __name__ == '__main__':
    v = cv2.imread('img/ves.png', -1); n = v.copy(); n[:835] = 0; cv2.imwrite('img/nogi.png', n[830:1300, 300:900])
    J = [(k, p) for k in ('kaban', 'buld', 'boss', 'tuman', 'nov', *[f'd{i}' for i in range(1, 9)]) for p in ('golova', 'volosy', 'telo', 'rukav', 'kist', *(['nogi'] if k[0] != 'd' or k[1:].isalpha() else [])) if not (p == 'volosy' and R[k]['vol'] is None)] + [(k, 'spina') for k in ('z1', 'z2', 'z3', 'kaban')] + [(k, p) for k in ('z1', 'z2', 'z3') for p in ('rukav', 'kist')] + [('kaban', 'pravo'), ('kaban', 'bok2')]
    with Pool(3) as q: print(sum(q.map(one, J)))
