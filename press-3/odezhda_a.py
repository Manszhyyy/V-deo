"""Одежда для UFC 298 спереди и сбоку (кадр 113 записи автора) → img/. python odezhda_a.py"""
import sys, cv2, numpy as np; sys.path[:0] = ['../press-1']
import odezhda as O; from odezhda import *
N = dict(
 alex=dict(sk=(1.06, .95, .87), kur=(190, 174, 146), rub=(214, 206, 198), kofta=1, shet=(112, 100, 94, .55)), iliya=dict(sk=(1.0, .88, .79), vol=(26, 20, 20), kur=(34, 42, 78), rub=(248, 248, 252), gal=(26, 30, 52), shet=(24, 18, 18, .80)),
 dzhon=dict(sk=(1.02, .90, .82), kur=(42, 62, 128), maika=1, kletka=1, shet=(60, 46, 40, .6)), robert=dict(sk=(1.0, .88, .80), vol=(34, 26, 24), kur=(40, 41, 48), maika=1, hudi=1, shet=(40, 30, 28, .72)), paulo=dict(sk=(.90, .76, .66), vol=(36, 26, 22), kur=(238, 238, 242), maika=1), ian=dict(sk=(1.10, 1.0, .95), ezh=(206, 176, 110), kur=(36, 36, 42), maika=1), dzheff=dict(sk=(.50, .38, .31), ezh=(18, 14, 14), kur=(44, 46, 54), maika=1, hudi=1, shet=(18, 14, 14, .7)),
 ohr1=dict(sk=(1.05, .94, .87), kur=(32, 32, 37), maika=1), ohr2=dict(sk=(1.07, .97, .90), ezh=(176, 176, 180), kur=(32, 32, 37), maika=1))
def shum(h, w, sd=1): n = np.random.default_rng(sd).normal(0, 1, (h, w)).astype('f4'); n = cv2.GaussianBlur(n, (0, 0), 1.2); return n / n.std()
def shetina(o, a4, c, bok=0):   # короткая борода краской по коже, рот остаётся чистым
    h, w = o.shape[:2]; Y, X = np.mgrid[:h, :w].astype('f4')
    if not bok:
        X += 430; d = np.abs(X - 592); ln = 338 - 104 * np.clip((d - 78) / 50, 0, 1) ** 1.2; a = 1 / (1 + np.exp((ln - Y) / 4)); e = np.sqrt(((X - 586) / 62) ** 2 + ((Y - 322) / 34) ** 2); a = np.maximum(a, np.exp(-((e - 1.05) / .27) ** 4))
    else: ln = np.interp(X, [460, 520, 560, 640, 690, 712], [345, 345, 338, 320, 270, 205]); a = 1 / (1 + np.exp((ln - Y) / 4)) * (Y < 402); e = np.sqrt(((X - 500) / 46) ** 2 + ((Y - 326) / 32) ** 2); a = np.maximum(a, np.exp(-((e - 1.05) / .27) ** 4))
    a = np.clip(a * (c[3] + .06 * shum(h, w, 4)), 0, 1)[..., None]; L = .75 + .5 * o.mean(2, keepdims=True) / 200; return o * (1 - a) + B3(c[:3]) * L * a
def telo_a(c):
    t = O.telo({**c, 'gal': c.get('gal')}); o = t[..., :3].astype('f4'); h, w = o.shape[:2]; Y, X = np.mgrid[:h, :w].astype('f4'); X += OX; Y += OY; sm = lambda p: O.M_((h, w), [p])[..., None]
    if c.get('kofta'):
        b = cv2.imread('img/telo.png', -1).astype('f4'); V = b[..., :3].max(2); k = np.where(np.abs(X - 592) < 76, .86, ten(V)); k = cv2.GaussianBlur(k.astype('f4'), (0, 0), 4); kn = 1 + .055 * np.sin(X * .9 + .8 * np.sin(Y * .8)) + .02 * shum(h, w); J = B3(c['kur']) * (k * kn)[..., None]; ne = sm([(524, 378), (548, 430), (592, 520), (636, 430), (660, 378)]); koz = b[..., :3] * B3(c['sk']); koz = np.where(((b[..., 2] - b[..., 0]) > 22)[..., None] & (Y < 455)[..., None], koz, B3((214, 170, 140)) * .92); o = J
        sh = sm([(512, 392), (672, 392), (664, 560), (612, 735), (572, 735), (520, 560)]); o = o * (1 - sh) + B3(c['rub']) * (1 - .10 * np.clip(np.abs(X - 592) / 60, 0, 1))[..., None] * sh; o = o * (1 - ne) + koz * ne
        for q in (lambda p: p, zer): m = sm(q([(512, 390), (552, 428), (590, 498), (566, 520), (518, 456)])); o = o * (1 - m) + B3(c['rub']) * 1.05 * m; m = sm(q([(500, 398), (518, 398), (530, 560), (590, 735), (592, 905), (570, 905), (566, 742), (506, 566)])); o = o * (1 - m) + B3(c['kur']) * .82 * (1 + .10 * np.sin(Y * .7))[..., None] * m
        for y in (560, 620, 680): m = sm([(592 + 5 * np.cos(a), y + 5 * np.sin(a)) for a in np.linspace(0, 6.28, 14)]); o = o * (1 - m) + 150 * m
        for y in (770, 830): m = sm([(592 + 10 * np.cos(a), y + 10 * np.sin(a)) for a in np.linspace(0, 6.28, 16)]); o = o * (1 - m) + B3((90, 70, 50)) * m
    if c.get('hudi'):
        for q in (lambda p: p, zer): m = sm(q([(498, 392), (540, 408), (592, 474), (592, 520), (540, 490), (486, 432)])); o = o * (1 - m) + B3(c['kur']) * 1.35 * m; m = sm(q([(566, 500), (572, 500), (570, 610), (564, 610)])); o = o * (1 - m) + 225 * m
    if c.get('kletka'): g = ((X % 34 < 2.2) | (Y % 34 < 2.2)).astype('f4')[..., None] * .35 * (Y > 440)[..., None]; o = o * (1 - g) + B3((130, 160, 230)) * g
    return np.dstack([np.clip(o, 0, 255), t[..., 3]]).astype('u1')
def perednie(n):
    c = N[n]; cv2.imwrite(f'img/{n}_telo.png', telo_a(c)); g = O.golova(c); o = g[..., :3].astype('f4'); o = shetina(o, 0, c['shet']) if c.get('shet') else o; cv2.imwrite(f'img/{n}_golova.png', np.dstack([np.clip(o, 0, 255), g[..., 3]]).astype('u1'))
    for p in ('rukav', 'kist'):
        r = O.ruka({**c, 'rub': None} if c.get('kofta') else c, p)
        if c.get('kofta'): h, w = r.shape[:2]; Y, X = np.mgrid[:h, :w].astype('f4'); z = np.ones((h, w)) if p == 'rukav' else (Y + 560 < 716); r = r.astype('f4'); r[..., :3] *= np.where(z, 1 + .06 * np.sin(X * .9 + .8 * np.sin(Y * .8)), 1)[..., None]; r = np.clip(r, 0, 255).astype('u1')
        cv2.imwrite(f'img/{n}_{p}.png', r)
    if c.get('vol'): cv2.imwrite(f'img/{n}_volosy.png', O.volosy(c))
    return n
def bok(n):   # вид сбоку для «лоб в лоб»
    import vyrez; c = N[n]; im = cv2.imread('/home/user/V-deo/press-1/out/f/113.png'); import os; d = os.getcwd(); os.chdir('/home/user/V-deo/press-1'); im, M = vyrez.maska(113); os.chdir(d); h, w = M.shape; Y, X = np.mgrid[:h, :w].astype('f4'); f = im.astype('f4'); b, g, r = f[..., 0], f[..., 1], f[..., 2]; V = f.max(2)
    hole = np.zeros((h, w), 'u1')
    for x, y, a, e in ((482, 193, 13, 24), (517, 186, 14, 26), (501, 323, 38, 16)): hole[((X - x) / a) ** 2 + ((Y - y) / e) ** 2 <= 1.3] = 1
    f = cv2.inpaint(im, hole, 7, cv2.INPAINT_TELEA).astype('f4'); b, g, r = f[..., 0], f[..., 1], f[..., 2]; V = f.max(2); koz = (r - b > 22) & (V > 100) & ((g > .66 * r) | (Y > 330)); vol = (Y < 330) & ~koz & (M > 0); vol = cv2.morphologyEx(vol.astype('u1'), cv2.MORPH_OPEN, np.ones((3, 3), 'u1')) > 0; o = f * B3(c['sk'])
    # голова
    hd = (M > 0) & (Y < 396)
    if c.get('vol'): k = f.mean(2) / 52.; o = np.where(vol[..., None], B3(c['vol']) * np.clip(.42 + .55 * k, 0, 1.6)[..., None], o)
    else:
        sk = np.zeros((h, w), 'u1'); cv2.fillPoly(sk, [np.array([(468, 300), (463, 190), (470, 140), (500, 108), (570, 94), (670, 98), (722, 122), (744, 170), (744, 300)])], 1); src = cv2.GaussianBlur(np.where((koz & (Y > 235) & (Y < 262))[..., None], f, 0).sum(0) / np.maximum((koz & (Y > 235) & (Y < 262)).sum(0), 1)[:, None], (1, 41), 0); src[:480] = src[480]; src[700:] = src[700]; fil = np.repeat(src[None], h, 0) * B3(c['sk']) * (1 + .10 * np.clip((250 - Y) / 150, 0, 1))[..., None]; vd = cv2.GaussianBlur(cv2.dilate((vol | (sk > 0) & ~koz).astype('u1'), np.ones((9, 9), 'u1')).astype('f4'), (0, 0), 3)[..., None] * (Y < 300)[..., None]; o = o * (1 - vd) + fil * vd; M = np.where((Y < 300) & (Y >= 0), sk | ((M > 0) & koz & (Y > 150)).astype('u1'), M).astype('u1'); hd = (M > 0) & (Y < 396)
    if c.get('shet'): o2 = shetina(o, 0, c['shet'], 1); o = np.where((hd & (~vol if c.get('vol') else hd))[..., None], o2, o)
    # одежда
    J = B3(c['kur']); T = Y > 392; blu = np.zeros((h, w), 'u1'); lx = np.interp(Y, [400, 460, 600, 850], [500, 470, 462, 472]); rx = np.interp(Y, [400, 440, 520, 850], [600, 570, 552, 546]); st = T & (X > lx) & (X < rx) & (Y < 850) & (M > 0); bm = ((b - r) > 40); bm = cv2.morphologyEx((bm & T).astype('u1'), cv2.MORPH_CLOSE, np.ones((71, 25), 'u1')) > 0; st = cv2.GaussianBlur((bm & (M > 0)).astype('f4'), (0, 0), sigmaX=2.5, sigmaY=22) > .5; st = st & (M > 0) & (Y > 398); kn = 1 + (.06 * np.sin(X * .9 + .8 * np.sin(Y * .8)) if c.get('kofta') else 0)
    dark = T & (V < 105) & ~st & (Y < 850); o = np.where(dark[..., None], J * (ten(V) * kn)[..., None], o); ruk = T & koz & (Y > 555) & (Y < 722); s_ = .62 + .42 * cv2.GaussianBlur(np.clip((V - 110) / 120, 0, 1), (0, 0), 3); o = np.where(ruk[..., None], J * (s_ * kn)[..., None], o); man = T & koz & (Y >= 722) & (Y < 740); o = np.where(man[..., None], (246 if c.get('gal') else 1) * (np.ones(3) if c.get('gal') else J * .85) * s_[..., None], o)
    sts = cv2.GaussianBlur(st.astype('f4'), (0, 0), 1.2)[..., None]; xs = [np.nonzero(st[y])[0] for y in range(h)]; cx = np.array([x.mean() if len(x) else np.nan for x in xs]); wd = np.array([len(x) for x in xs], 'f4'); cx = np.interp(np.arange(h), np.nonzero(~np.isnan(cx))[0], cx[~np.isnan(cx)]); cx = cv2.GaussianBlur(cx.astype('f4')[:, None], (1, 61), 0)[:, 0]; dx = X - cx[:, None]; ru = B3(c['rub']) * (.96 - .10 * np.clip(np.abs(dx) / 45, 0, 1))[..., None]; o = o * (1 - sts) + ru * sts
    if c.get('gal'): tw = np.interp(Y, [440, 470, 478, 700, 860], [13, 13, 8, 19, 20]); tm = cv2.GaussianBlur(((np.abs(dx + 3) < tw) & (Y > 446) & st).astype('f4'), (0, 0), 1.)[..., None]; o = o * (1 - tm) + B3(c['gal']) * (1.15 - .3 * np.clip(np.abs(dx) / 20, 0, 1))[..., None] * tm
    ed = cv2.dilate(st.astype('u1'), np.ones((3, 19 if c.get('kofta') else 23), 'u1')) > 0; la = cv2.GaussianBlur((ed & ~st & dark).astype('f4'), (0, 0), 1.)[..., None] * (.9 if c.get('kofta') else .7); o = o * (1 - la) + J * (.80 if c.get('kofta') else 1.45) * la
    M = M.astype('u1'); M[Y > 860] = 0
    def zapb(m, nm, y0, y1): al = cv2.GaussianBlur(cv2.erode(m, np.ones((3, 3), 'u1')).astype('f4') * 255, (0, 0), 1.); cv2.imwrite(f'img/{n}_{nm}.png', np.dstack([np.clip(o, 0, 255), al])[y0:y1].astype('u1'))
    zapb((M * (Y < 398)).astype('u1'), 'gb', 0, 420); zapb((M * (Y > 384)).astype('u1'), 'tb', 380, 870); return n + ' сбоку'
if __name__ == '__main__':
    with Pool(4) as p: a = p.map_async(perednie, list(N)); print(a.get(), p.map(bok, ['alex', 'iliya']))
