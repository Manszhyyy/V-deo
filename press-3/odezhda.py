"""Костюмы, рубашки, галстуки, стрижки поверх частей фигурки → img/<кто>_<часть>.png. python odezhda.py"""
import cv2, numpy as np
from multiprocessing import Pool
OX, OY, S = 180, 380, 3
def M_(sh, pts):   # гладкая маска многоугольника в координатах фигурки
    h, w = sh; m = np.zeros((h * S, w * S), 'u1'); cv2.fillPoly(m, [np.round((np.array(p, 'f4') - (OX, OY)) * S).astype(int) for p in pts], 255); return (cv2.resize(m, (w, h), interpolation=cv2.INTER_AREA) / 255.).astype('f4')
zer = lambda p, c=592: [(2 * c - x, y) for x, y in p]
W = dict(
 conor=dict(sk=(1.06, .97, .92), vol=(122, 70, 38), kur=(58, 70, 142), rub=(248, 248, 252), gal=(150, 180, 226), pol=(150, 162, 214), plat=1), eddie=dict(sk=(1.04, .93, .85), ezh=(44, 32, 28), kur=(44, 52, 120), rub=(248, 248, 252), gal=(150, 96, 70)), jeremy=dict(sk=(1.05, .94, .87), vol=(48, 32, 24), kur=(118, 122, 134), rub=(248, 248, 252), gal=(120, 70, 170), plat=1),
 dana=dict(sk=(1.12, .99, .93), kur=(30, 31, 38), maika=1), yoel=dict(sk=(.52, .40, .33), kur=(48, 50, 62), rub=(240, 240, 246), gal=(30, 30, 40)), donald=dict(sk=(1.0, .90, .82), kur=(46, 44, 50), rub=(34, 34, 40), gal=(206, 164, 66)), stephen=dict(sk=(1.05, .96, .90), vol=(176, 128, 74), kur=(66, 70, 84), rub=(248, 248, 252), gal=(60, 100, 180)),
 karol=dict(sk=(1.07, 1.0, .95), kur=(40, 38, 46), rub=(70, 62, 76)), joanna=dict(sk=(1.0, .90, .82), kur=(46, 46, 56), rub=(120, 40, 60)), tyron=dict(sk=(.58, .45, .37), ezh=(20, 16, 16), kur=(96, 100, 112), rub=(248, 248, 252), gal=(150, 40, 50)), chris=dict(sk=(1.02, .90, .82), vol=(44, 30, 24), kur=(104, 100, 112), rub=(248, 248, 252), gal=(226, 60, 110), pol2=1), kelvin=dict(sk=(.90, .77, .68), ezh=(28, 22, 22), kur=(128, 130, 142), rub=(248, 248, 252), gal=(40, 44, 60)))
B3 = lambda c: np.array(c[::-1], 'f4')
def ten(V): return .70 + .52 * cv2.GaussianBlur(np.clip((V - 14) / 46., 0, 1).astype('f4'), (0, 0), 2.2)
def polosy(o, m, c, Xs, step=23): p = np.exp(-(((Xs % step) - step / 2) / 1.5) ** 2)[..., None] * m[..., None] * .75; return o * (1 - p) + B3(c) * p
def telo(c):
    im = cv2.imread('img/telo.png', -1).astype('f4'); f = im[..., :3]; V = f.max(2); h, w = V.shape; sh = (h, w); Y, X = np.mgrid[:h, :w].astype('f4'); X += OX; Y += OY; b, g, r = f[..., 0], f[..., 1], f[..., 2]
    koz = ((r - b > 22) & (V > 100) & (Y < 470)).astype('f4'); koz = cv2.GaussianBlur(koz, (0, 0), 1.0); sred = (np.abs(X - 592) < 76); k = np.where(sred, .80 - .10 * np.abs(X - 592) / 76, ten(V)); k = cv2.GaussianBlur(k, (0, 0), 5) * .5 + k * .5; J = B3(c['kur']); o = J * k[..., None]
    if c.get('pol'): o = polosy(o, np.ones(sh, 'f4'), c['pol'], X + (X - 592) * -.05 * (Y - 420) / 300)
    def kl(p, col, sh_=1.): nonlocal o; m = M_(sh, p if isinstance(p[0], list) else [p])[..., None]; o = o * (1 - m) + (B3(col) * sh_ if np.isscalar(sh_) else B3(col) * sh_[..., None]) * m
    def lin(p, a=.45, t=3): nonlocal o; m = np.zeros((h * S, w * S), 'u1'); cv2.polylines(m, [np.round((np.array(p, 'f4') - (OX, OY)) * S).astype(int)], False, 255, t * S // 2, cv2.LINE_AA); m = cv2.resize(m, (w, h), interpolation=cv2.INTER_AREA)[..., None] / 255. * a; o = o * (1 - m)
    sk = f * B3(c['sk'])
    if c.get('maika'):   # чёрная кофта с воротником
        kl([[(520, 392), (592, 470), (664, 392), (650, 385), (534, 385)]], (0, 0, 0), 0.); ne = M_(sh, [[(530, 380), (552, 430), (592, 462), (632, 430), (654, 380)]])[..., None]; o = o * (1 - ne) + sk * ne
        for q in (lambda p: p, zer): kl(q([(512, 392), (548, 418), (592, 468), (570, 498), (520, 440)]), tuple(int(v * 1.5) for v in c['kur'])); lin(q([(512, 392), (520, 440), (570, 498), (592, 468)]), .6)
        lin([(592, 470), (592, 560)], .55)
    else:
        rs = 1 - .16 * np.clip(np.abs(X - 592) / 60, 0, 1) - .06 * np.clip((Y - 560) / 150, 0, 1); kl([(516, 392), (668, 392), (650, 560), (592, 712), (534, 560)], c['rub'], rs); ne = M_(sh, [[(530, 378), (556, 432), (592, 458), (628, 432), (654, 378)]])[..., None] * koz[..., None]; o = o * (1 - ne) + sk * ne
        if c.get('gal'):
            t = 1 - .22 * np.clip(np.abs(X - 592) / 26, 0, 1); kl([(580, 494), (604, 494), (620, 676), (592, 716), (564, 676)], c['gal'], t)
            if c.get('pol2'):
                for y in range(500, 700, 26): kl([(566, y + 18), (618, y), (618, y + 8), (566, y + 26)], (250, 220, 232), .9)
            kl([(572, 456), (612, 456), (606, 498), (578, 498)], c['gal'], .88); lin([(578, 498), (606, 498)], .4)
        for q in (lambda p: p, zer): kl(q([(518, 390), (556, 434), (590, 460), (566, 498), (526, 452)]), c['rub'], .98 if sum(c['rub']) > 400 else 1.25); lin(q([(590, 460), (566, 498), (526, 452)]), .30); L = [(512, 396), (468, 520), (494, 530), (470, 566), (574, 716), (592, 728), (592, 706), (548, 590), (528, 470)]; kl(q(L), tuple(min(255, int(v * 1.02 + 6)) for v in c['kur'])); lin(q([(512, 396), (468, 520), (494, 530), (470, 566), (574, 716)]), .55); lin(q([(592, 706), (548, 590), (528, 470), (520, 400)]), .45)
        lin([(592, 726), (592, 905)], .5); cv = M_(sh, [[(592 + 9 * np.cos(a), 752 + 9 * np.sin(a)) for a in np.linspace(0, 6.28, 20)]])[..., None]; o = o * (1 - cv) + 26 * cv; lin([(672, 590), (742, 578)], .5)
        if c.get('plat'): kl([(684, 588), (692, 552), (708, 574), (722, 546), (734, 580)], (250, 250, 252), .97)
    return np.dstack([np.clip(o, 0, 255), im[..., 3]]).astype('u1')
def ruka(c, p):
    im = cv2.imread(f'img/{p}.png', -1).astype('f4'); f = im[..., :3]; V = f.max(2); h, w = V.shape; Y, X = np.mgrid[:h, :w].astype('f4'); X += 180; Y += (380 if p == 'rukav' else 560); J = B3(c['kur'])
    if p == 'rukav': o = J * ten(V)[..., None]; o = polosy(o, np.ones((h, w), 'f4'), c['pol'], X + .25 * (Y - 500)) if c.get('pol') else o
    else:
        e = 716 + .06 * (X - 300); s_ = np.clip((V - 120) / 120., 0, 1); s_ = .66 + .40 * cv2.GaussianBlur(s_, (0, 0), 3); sl = J * s_[..., None]; sl = polosy(sl, np.ones((h, w), 'f4'), c['pol'], X + .28 * (Y - 640)) if c.get('pol') else sl; a = np.clip((e - Y) / 2 + .5, 0, 1)[..., None]; cu = np.clip((e + 17 - Y) / 2 + .5, 0, 1)[..., None]; o = f * B3(c['sk']); cf = np.array([246, 244, 244], 'f4') if c.get('rub') and sum(c['rub']) > 400 else J * .9; o = o * (1 - cu) + cf * s_[..., None] * 1.05 * cu; o = o * (1 - a) + sl * a
        al = im[..., 3]; k = cv2.dilate(al, np.ones((13, 13), 'u1')); z = (Y < e) ; al = np.where(z, k, al); d = al > im[..., 3]; o = np.where((d & z)[..., None], J * .72, o); im = np.dstack([o, al])
    return np.dstack([np.clip(o, 0, 255), im[..., 3]]).astype('u1')
def golova(c):
    im = cv2.imread('img/golova.png', -1).astype('f4'); o = im[..., :3] * B3(c['sk']); h, w = o.shape[:2]; Y, X = np.mgrid[:h, :w].astype('f4'); X += 430
    if c.get('ezh'):
        d = np.abs(X - 600); ln = 146 + 6 * np.sin(X * .11) + 74 * np.clip((d - 92) / 34, 0, 1) ** 1.6; a = 1 / (1 + np.exp((Y - ln) / 3.5)); n = np.random.default_rng(3).normal(0, 1, (h, w)).astype('f4'); n = cv2.GaussianBlur(n, (0, 0), 1.1); n /= n.std(); a = np.clip(a * (.86 + .07 * n), 0, 1)[..., None]; L = im[..., :3].mean(2, keepdims=True) / 150.; o = o * (1 - a) + B3(c['ezh']) * (.7 + .8 * np.clip(L - .6, 0, 1)) * a
    return np.dstack([np.clip(o, 0, 255), im[..., 3]]).astype('u1')
def volosy(c): im = cv2.imread('img/volosy.png', -1).astype('f4'); k = im[..., :3].mean(2) / 52.; return np.dstack([np.clip(B3(c['vol']) * np.clip(.42 + .55 * k, 0, 1.5)[..., None], 0, 255), im[..., 3]]).astype('u1')
def one(n):
    c = W[n]; cv2.imwrite(f'img/{n}_telo.png', telo(c)); cv2.imwrite(f'img/{n}_golova.png', golova(c)); [cv2.imwrite(f'img/{n}_{p}.png', ruka(c, p)) for p in ('rukav', 'kist')]; c.get('vol') and cv2.imwrite(f'img/{n}_volosy.png', volosy(c)); return n
if __name__ == '__main__':
    with Pool(4) as p: print(p.map(one, list(W)))
