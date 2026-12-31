"""Одежда как на пресс-конференции UFC 229 (Конор: бордовый в клетку) → img/. python odezhda_a.py"""
import sys, cv2, numpy as np; sys.path[:0] = ['../press-1']
import odezhda as O; from odezhda import *
N = dict(
 konor=dict(sk=(1.07, .96, .90), vol=(118, 70, 40), kur=(116, 38, 64), rub=(248, 246, 246), shet=(158, 84, 40, .86), okno=(206, 150, 182), gust=1), habib=dict(sk=(1.0, .88, .79), ezh=(30, 24, 22), kur=(30, 34, 56), rub=(30, 34, 56), sviter=1, shet=(26, 20, 18, .90), gust=1),
 ali=dict(sk=(.94, .80, .70), ezh=(22, 18, 18), kur=(44, 46, 54), rub=(24, 24, 30), shet=(24, 18, 18, .80), gust=1), dana=dict(sk=(1.14, .98, .92), kur=(30, 31, 36), maika=1, pug=1, kant=1),
 kop=dict(sk=(1.05, .92, .84), kur=(36, 40, 62), maika=1, pug=1, znak=1), oper=dict(sk=(1.0, .9, .82), ezh=(44, 32, 26), kur=(30, 30, 34), rub=(30, 30, 34), sviter=1))
def flag(X, Y, x0, w=1.):   # полосы и звёзды банданы
    p = (((Y + .16 * np.abs(X - x0)) / 15.) % 2 < 1)[..., None]; c = np.where(p, B3((206, 34, 48)), B3((244, 242, 244))); bl = (X < x0 - 18)[..., None]; st = ((((X - x0) % 26 - 13) ** 2 + ((Y + 7 * (((X - x0) // 26) % 2)) % 24 - 12) ** 2) < 26)[..., None]; return np.where(bl, np.where(st, B3((250, 250, 252)), B3((34, 62, 150))), c)
def shum(h, w, sd=1): n = np.random.default_rng(sd).normal(0, 1, (h, w)).astype('f4'); n = cv2.GaussianBlur(n, (0, 0), 1.2); return n / n.std()
def shetina(o, a4, c, bok=0, gust=0):   # короткая борода краской по коже, рот остаётся чистым
    h, w = o.shape[:2]; Y, X = np.mgrid[:h, :w].astype('f4')
    if not bok:
        X += 430; d = np.abs(X - 592); ln = 338 - 104 * np.clip((d - 78) / 50, 0, 1) ** 1.2; a = 1 / (1 + np.exp((ln - Y) / 4)); e = np.sqrt(((X - 586) / 62) ** 2 + ((Y - 322) / 34) ** 2); a = np.maximum(a, np.exp(-((e - 1.05) / .27) ** 4))
    else: ln = np.interp(X, [460, 520, 560, 640, 690, 712], [345, 345, 338, 320, 270, 205]); a = 1 / (1 + np.exp((ln - Y) / 4)) * (Y < 402); e = np.sqrt(((X - 500) / 46) ** 2 + ((Y - 326) / 32) ** 2); a = np.maximum(a, np.exp(-((e - 1.05) / .27) ** 4))
    a = np.maximum(a, (((X - 586) / 74) ** 2 + ((Y - 330) / 52) ** 2 < 1) * (Y > 288) * 1. * (((X - 586) / 40) ** 2 + ((Y - 316) / 15) ** 2 > 1)) if gust and not bok else np.maximum(a, (((X - 505) / 60) ** 2 + ((Y - 332) / 50) ** 2 < 1) * (Y > 292) * 1. * (((X - 500) / 28) ** 2 + ((Y - 324) / 15) ** 2 > 1)) if gust else a; a = cv2.GaussianBlur(a.astype('f4'), (0, 0), 1.5) if gust else a; a = np.clip(a * (c[3] + .06 * shum(h, w, 4)), 0, 1)[..., None]; L = .75 + .5 * o.mean(2, keepdims=True) / 200; return o * (1 - a) + B3(c[:3]) * L * a
def telo_a(c):
    t = O.telo({**c, 'gal': c.get('gal')}); o = t[..., :3].astype('f4'); h, w = o.shape[:2]; Y, X = np.mgrid[:h, :w].astype('f4'); X += OX; Y += OY; sm = lambda p: O.M_((h, w), [p])[..., None]
    if c.get('kofta'):
        b = cv2.imread('img/telo.png', -1).astype('f4'); V = b[..., :3].max(2); k = np.where(np.abs(X - 592) < 76, .86, ten(V)); k = cv2.GaussianBlur(k.astype('f4'), (0, 0), 4); kn = 1 + .055 * np.sin(X * .9 + .8 * np.sin(Y * .8)) + .02 * shum(h, w); J = B3(c['kur']) * (k * kn)[..., None]; ne = sm([(524, 378), (548, 430), (592, 520), (636, 430), (660, 378)]); koz = b[..., :3] * B3(c['sk']); koz = np.where(((b[..., 2] - b[..., 0]) > 22)[..., None] & (Y < 455)[..., None], koz, B3((214, 170, 140)) * .92); o = J
        sh = sm([(512, 392), (672, 392), (664, 560), (612, 735), (572, 735), (520, 560)]); o = o * (1 - sh) + B3(c['rub']) * (1 - .10 * np.clip(np.abs(X - 592) / 60, 0, 1))[..., None] * sh; o = o * (1 - ne) + koz * ne
        for q in (lambda p: p, zer): m = sm(q([(512, 390), (552, 428), (590, 498), (566, 520), (518, 456)])); o = o * (1 - m) + B3(c['rub']) * 1.05 * m; m = sm(q([(500, 398), (518, 398), (530, 560), (590, 735), (592, 905), (570, 905), (566, 742), (506, 566)])); o = o * (1 - m) + B3(c['kur']) * .82 * (1 + .10 * np.sin(Y * .7))[..., None] * m
        for y in (560, 620, 680): m = sm([(592 + 5 * np.cos(a), y + 5 * np.sin(a)) for a in np.linspace(0, 6.28, 14)]); o = o * (1 - m) + 150 * m
        for y in (770, 830): m = sm([(592 + 10 * np.cos(a), y + 10 * np.sin(a)) for a in np.linspace(0, 6.28, 16)]); o = o * (1 - m) + B3((90, 70, 50)) * m
    if c.get('balahon'):   # чёрный балахон, грудь открыта
        k = ten(cv2.imread('img/telo.png', -1)[..., :3].max(2).astype('f4')); k = np.where(np.abs(X - 592) < 90, .85, k); fo = 1 + .16 * np.sin(X * .055 + .9 * np.sin(Y * .012)) + .06 * np.sin(X * .17); o = B3(c['kur']) * (k * fo)[..., None] * 1.12; gr = sm([(536, 378), (648, 378), (640, 520), (622, 700), (600, 905), (584, 905), (562, 700), (544, 520)]); tk = B3((214, 170, 142)) * B3(c['sk']) * (1 - .22 * np.clip(np.abs(X - 592) / 48, 0, 1) - .05 * np.sin(Y * .03))[..., None]; o = o * (1 - gr) + tk * gr
        for q in (lambda p: p, zer): m = sm(q([(470, 396), (512, 384), (546, 440), (556, 560), (572, 720), (556, 730), (520, 560), (498, 470)])); o = o * (1 - m) + B3(c['kur']) * 1.7 * m
        for a, b_ in (((592, 470), (592, 640)),): pass
    if c.get('kurtka'):   # куртка с яркими нашивками
        for (x, y, r_, col) in ((452, 470, 30, (255, 90, 170)), (500, 560, 24, (90, 220, 120)), (470, 650, 28, (90, 190, 255)), (730, 480, 32, (120, 230, 90)), (690, 580, 26, (255, 200, 60)), (740, 670, 28, (255, 90, 90)), (420, 560, 18, (255, 220, 90))): e = np.clip((r_ - np.hypot(X - x, Y - y)) / 2, 0, 1)[..., None]; e2 = np.clip((r_ * .55 - np.hypot(X - x, Y - y)) / 2, 0, 1)[..., None]; o = o * (1 - e) + B3(col) * e; o = o * (1 - e2) + 30 * e2
        m = sm([(586, 470), (598, 470), (598, 905), (586, 905)]); o = o * (1 - m) + 170 * m
    if c.get('sviter'):
        k = ten(cv2.imread('img/telo.png', -1)[..., :3].max(2).astype('f4')); k = np.where(np.abs(X - 592) < 90, .86, k); k = cv2.GaussianBlur(k.astype('f4'), (0, 0), 5); o = B3(c['kur']) * (k * (1 + .035 * np.sin(Y * 1.1 + .5 * np.sin(X * .05))))[..., None] * 1.1; ne = sm([(536, 378), (552, 410), (592, 428), (632, 410), (648, 378)]); o = o * (1 - ne) + B3((214, 170, 142)) * B3(c['sk']) * .92 * ne; m = sm([(526, 380), (546, 418), (592, 442), (638, 418), (658, 380), (646, 378), (630, 408), (592, 426), (554, 408), (538, 378)]); o = o * (1 - m) + B3(c['kur']) * 1.5 * m
    if c.get('okno'): g = np.maximum(np.exp(-(((X - 592) % 46 - 23) / 1.5) ** 2), np.exp(-((Y % 46 - 23) / 1.5) ** 2)); ru = (np.abs(o - B3(c['rub'])).sum(2) > 170) & (o.mean(2) > 34) & (o[..., 2] - o[..., 1] > 22) & (o[..., 0] > o[..., 1]); g = (g * ru * .55)[..., None]; o = o * (1 - g) + B3(c['okno']) * g
    if c.get('kant'):
        for q in (lambda p: p, zer): m = sm(q([(512, 392), (520, 440), (570, 498), (574, 494), (526, 438), (517, 392)])); o = o * (1 - m) + 225 * m
    if c.get('znak'): e = np.hypot(X - 700, (Y - 520) * .85); m = np.clip((24 - e) / 2, 0, 1)[..., None]; o = o * (1 - m) + B3((226, 180, 70)) * m; m = np.clip((12 - e) / 2, 0, 1)[..., None]; o = o * (1 - m) + B3((150, 104, 30)) * m
    if c.get('pug'):
        for y in (520, 590, 660, 730): m = sm([(592 + 6 * np.cos(a), y + 6 * np.sin(a)) for a in np.linspace(0, 6.28, 14)]); o = o * (1 - m) + 14 * m
    if c.get('hudi'):
        for q in (lambda p: p, zer): m = sm(q([(498, 392), (540, 408), (592, 474), (592, 520), (540, 490), (486, 432)])); o = o * (1 - m) + B3(c['kur']) * 1.35 * m; m = sm(q([(566, 500), (572, 500), (570, 610), (564, 610)])); o = o * (1 - m) + 225 * m
    if c.get('kletka'): g = ((X % 34 < 2.2) | (Y % 34 < 2.2)).astype('f4')[..., None] * .35 * (Y > 440)[..., None]; o = o * (1 - g) + B3((130, 160, 230)) * g
    return np.dstack([np.clip(o, 0, 255), t[..., 3]]).astype('u1')
def perednie(n):
    c = N[n]; cv2.imwrite(f'img/{n}_telo.png', telo_a(c)); g = O.golova(c); o = g[..., :3].astype('f4'); o = shetina(o, 0, c['shet'], 0, c.get('gust')) if c.get('shet') else o
    if c.get('bandana'): h, w = o.shape[:2]; Y, X = np.mgrid[:h, :w].astype('f4'); X += 430; e = np.clip((150 + 12 * np.cos((X - 600) / 45) * 0 + .0009 * (X - 600) ** 2 - Y) / 2, 0, 1)[..., None]; k = (.72 + .5 * o.mean(2) / 190)[..., None]; o = o * (1 - e) + flag(X, Y, 600) * k * e; e = np.exp(-((Y - 150 - .0009 * (X - 600) ** 2) / 3.) ** 2)[..., None] * .5; o = o * (1 - e)
    cv2.imwrite(f'img/{n}_golova.png', np.dstack([np.clip(o, 0, 255), g[..., 3]]).astype('u1'))
    for p in ('rukav', 'kist'):
        r = O.ruka({**c, 'rub': None} if c.get('kofta') or c.get('balahon') or c.get('kurtka') or c.get('kozha') else c, p)
        if c.get('kofta'): h, w = r.shape[:2]; Y, X = np.mgrid[:h, :w].astype('f4'); z = np.ones((h, w)) if p == 'rukav' else (Y + 560 < 716); r = r.astype('f4'); r[..., :3] *= np.where(z, 1 + .06 * np.sin(X * .9 + .8 * np.sin(Y * .8)), 1)[..., None]; r = np.clip(r, 0, 255).astype('u1')
        if c.get('perch') and p == 'kist': h, w = r.shape[:2]; Y, X = np.mgrid[:h, :w].astype('f4'); X += 180; Y += 560; z = ((Y > 716) & (Y < 872))[..., None]; L = (r[..., :3].astype('f4').mean(2) / 175)[..., None]; r = np.dstack([np.clip(np.where(z, flag(X, Y, 262) * L, r[..., :3]), 0, 255), r[..., 3]]).astype('uint8')
        if c.get('okno'): h, w = r.shape[:2]; Y, X = np.mgrid[:h, :w].astype('f4'); z = r[..., :3].astype('f4'); g = np.maximum(np.exp(-((X % 46 - 23) / 1.5) ** 2), np.exp(-((Y % 46 - 23) / 1.5) ** 2)) * ((z[..., 0] > z[..., 1] + 8) & (z[..., 2] > z[..., 1] + 20)) * .5; r = np.dstack([z * (1 - g[..., None]) + B3(c['okno']) * g[..., None], r[..., 3]]).astype('u1')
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
    if c.get('ezh'):   # короткая стрижка сбоку
        ln = np.interp(X, [460, 560, 640, 676, 700, 744], [140, 140, 150, 205, 262, 285]); e = (np.clip((ln - Y) / 5 + .5, 0, 1) * hd * (.86 + .06 * shum(h, w, 7)))[..., None]; o = o * (1 - e) + B3(c['ezh']) * (.75 + .4 * o.mean(2, keepdims=True) / 200) * e
    if c.get('shet'): o2 = shetina(o, 0, c['shet'], 1, c.get('gust')); o = np.where((hd & (~vol if c.get('vol') else hd))[..., None], o2, o)
    if c.get('bandana'): e = (np.clip((152 - .06 * (X - 600) - Y) / 2, 0, 1) * hd)[..., None]; o = o * (1 - e) + flag(X, Y, 610) * (.75 + .4 * np.sin(np.clip((X - 455) / 295, 0, 1) * 3.14))[..., None] * e
    # одежда
    J = B3(c['kur']); T = Y > 392; blu = np.zeros((h, w), 'u1'); lx = np.interp(Y, [400, 460, 600, 850], [500, 470, 462, 472]); rx = np.interp(Y, [400, 440, 520, 850], [600, 570, 552, 546]); st = T & (X > lx) & (X < rx) & (Y < 850) & (M > 0); bm = ((b - r) > 40); bm = cv2.morphologyEx((bm & T).astype('u1'), cv2.MORPH_CLOSE, np.ones((71, 25), 'u1')) > 0; st = cv2.GaussianBlur((bm & (M > 0)).astype('f4'), (0, 0), sigmaX=2.5, sigmaY=22) > .5; st = st & (M > 0) & (Y > 398); kn = 1 + (.06 * np.sin(X * .9 + .8 * np.sin(Y * .8)) if c.get('kofta') else 0)
    dark = T & (V < 105) & ~st & (Y < 850); o = np.where(dark[..., None], J * (ten(V) * kn)[..., None], o); ruk = T & koz & (Y > 555) & (Y < 722); s_ = .62 + .42 * cv2.GaussianBlur(np.clip((V - 110) / 120, 0, 1), (0, 0), 3); o = np.where(ruk[..., None], J * (s_ * kn)[..., None], o); man = T & koz & (Y >= 722) & (Y < 740); o = np.where(man[..., None], (246 if c.get('gal') else 1) * (np.ones(3) if c.get('gal') else J * .85) * s_[..., None], o)
    if c.get('perch'): pz = (T & koz & (Y >= 736) & (Y < 822) & ~st)[..., None]; o = np.where(pz, flag(X, Y, 640) * s_[..., None], o)
    sts = cv2.GaussianBlur(st.astype('f4'), (0, 0), 1.2)[..., None]; xs = [np.nonzero(st[y])[0] for y in range(h)]; cx = np.array([x.mean() if len(x) else np.nan for x in xs]); wd = np.array([len(x) for x in xs], 'f4'); cx = np.interp(np.arange(h), np.nonzero(~np.isnan(cx))[0], cx[~np.isnan(cx)]); cx = cv2.GaussianBlur(cx.astype('f4')[:, None], (1, 61), 0)[:, 0]; dx = X - cx[:, None]; ru = (B3((214, 170, 142)) * B3(c['sk']) if c.get('balahon') else B3(c.get('rub') or c['kur'])) * (.96 - .10 * np.clip(np.abs(dx) / 45, 0, 1))[..., None]; o = o * (1 - sts) + ru * sts
    if c.get('gal'): tw = np.interp(Y, [440, 470, 478, 700, 860], [13, 13, 8, 19, 20]); tm = cv2.GaussianBlur(((np.abs(dx + 3) < tw) & (Y > 446) & st).astype('f4'), (0, 0), 1.)[..., None]; o = o * (1 - tm) + B3(c['gal']) * (1.15 - .3 * np.clip(np.abs(dx) / 20, 0, 1))[..., None] * tm
    ed = cv2.dilate(st.astype('u1'), np.ones((3, 19 if c.get('kofta') else 23), 'u1')) > 0; la = cv2.GaussianBlur((ed & ~st & dark).astype('f4'), (0, 0), 1.)[..., None] * (.9 if c.get('kofta') else .7); o = o * (1 - la) + J * (.80 if c.get('kofta') else 1.45) * la
    sin_ = cv2.GaussianBlur((cv2.dilate((((b - r) > 14) & T & (V > 70)).astype('u1'), np.ones((5, 5), 'u1')) * (1 - st) * cv2.dilate(st.astype('u1'), np.ones((31, 41), 'u1'))).astype('f4'), (0, 0), 1.)[..., None]; o = o * (1 - sin_) + J * .72 * sin_   # остатки голубой футболки
    if c.get('okno'): g = np.maximum(np.exp(-(((X + .10 * Y) % 40 - 20) / 1.5) ** 2), np.exp(-((Y % 46 - 23) / 1.5) ** 2)) * ((dark & ~st) | ruk) * .5; g = g[..., None]; o = o * (1 - g) + B3(c['okno']) * g
    M = M.astype('u1'); kist_ = ((im[..., 2].astype(int) - im[..., 0]) > 22) & (Y < 1010) & ((X < 400) | (X > 690)); M[(Y > 860) & ~kist_] = 0
    def zapb(m, nm, y0, y1): al = cv2.GaussianBlur(cv2.erode(m, np.ones((3, 3), 'u1')).astype('f4') * 255, (0, 0), 1.); cv2.imwrite(f'img/{n}_{nm}.png', np.dstack([np.clip(o, 0, 255), al])[y0:y1].astype('u1'))
    zapb((M * (Y < 398)).astype('u1'), 'gb', 0, 420); zapb((M * (Y > 384)).astype('u1'), 'tb', 380, 1010); return n + ' сбоку'
def nogi():   # брюки под костюм, тёмные туфли, без кусочков рук
    im = cv2.imread('../press-4/img/nogi.png', -1); f = im[..., :3].astype('f4'); V = f.max(2); h, w = V.shape; Y = np.mgrid[:h, :w][0]; kozh = (f[..., 2] - f[..., 0] > 18) & (V > 80); a = np.where(cv2.dilate(kozh.astype('u1'), np.ones((7, 7), 'u1')) > 0, 0, im[..., 3]); n, lb, st, _ = cv2.connectedComponentsWithStats((a > 60).astype('u1')); a = np.where(np.isin(lb, [k for k in range(1, n) if st[k, 4] > .04 * h * w]), a, 0)
    tuf = cv2.GaussianBlur(((V > 115) & (Y > h * .6)).astype('u1') * 1., (0, 0), 1.5)[..., None]; tuf = np.maximum(tuf, (Y > h * .86)[..., None] * 1.); L = cv2.GaussianBlur(V, (0, 0), 2)[..., None]
    for nm, br, tf in (('konor_nogi', (104, 34, 58), (92, 52, 32)), ('nogi', (40, 42, 54), (30, 30, 36))): o = B3(br) * np.clip(.62 + L / 95, 0, 1.25) * (1 - tuf) + B3(tf) * np.clip(.35 + L / 260, 0, 1.4) * tuf; cv2.imwrite(f'img/{nm}.png', np.dstack([np.clip(o, 0, 255), a]).astype('u1'))
def nogib(n, br, tf):   # ноги сбоку из кадра 113 + свои туфли
    im = cv2.imread('/home/user/V-deo/press-1/out/f/113.png'); f = im.astype('f4'); V = f.max(2); h, w = V.shape; Y, X = np.mgrid[:h, :w].astype('f4'); kozh = f[..., 2] - f[..., 0] > 22
    zo = np.zeros((h, w), 'u1'); cv2.fillPoly(zo, [np.array([(455, 800), (745, 800), (735, 950), (728, 1040), (775, 1150), (790, 1215), (560, 1215), (548, 1060), (520, 1160), (360, 1160), (375, 1000), (430, 850)])], 1); m = ((V < 125) & (zo > 0) & ~kozh).astype('u1'); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((15, 15), 'u1')); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((9, 9), 'u1')); k, lb, st, _ = cv2.connectedComponentsWithStats(m); m = np.isin(lb, [i for i in range(1, k) if st[i, 4] > 9000]).astype('u1')
    L = cv2.GaussianBlur(V, (0, 0), 4)[..., None]; o = B3(br) * np.clip(.50 + L / 75, 0, 1.3); al = m.astype('f4')
    for P, sv in (([(548, 1118), (548, 1190), (300, 1190), (296, 1168), (320, 1140), (390, 1120), (440, 1100)], .82), ([(784, 1168), (790, 1250), (520, 1250), (514, 1226), (540, 1196), (610, 1176), (660, 1150)], 1.)):
        p = np.zeros((h, w), 'u1'); cv2.fillPoly(p, [np.array(P)], 255); p = cv2.GaussianBlur(p, (0, 0), 7); p = np.clip((p.astype('f4') - 110) / 30, 0, 1); y0 = min(y for _, y in P); y1 = max(y for _, y in P); sh = sv * (1.25 - .75 * np.clip((Y - y0) / (y1 - y0), 0, 1)); bl = 60 * np.exp(-(((X - P[4][0] - 40) / 60) ** 2 + ((Y - P[4][1] - 14) / 12) ** 2)); o = o * (1 - p[..., None]) + (B3(tf) * sh[..., None] + bl[..., None]) * p[..., None]; pd = p * (Y > y1 - 14); o = o * (1 - pd[..., None]) + 16 * pd[..., None]; al = np.maximum(al, p)
    if n == 'konor': g = np.maximum(np.exp(-(((X + .25 * Y) % 40 - 20) / 1.4) ** 2), np.exp(-((Y % 46 - 23) / 1.4) ** 2)) * m * (Y < 1110) * .4; o = o * (1 - g[..., None]) + B3((206, 150, 182)) * g[..., None]
    al = cv2.GaussianBlur(al.astype('f4'), (0, 0), 1.) * 255; cv2.imwrite(f'img/{n}_nb.png', np.dstack([np.clip(o, 0, 255), al])[800:1262].astype('u1'))
if __name__ == '__main__': nogi(); nogib('konor', (104, 34, 58), (92, 52, 32)); nogib('habib', (40, 42, 54), (30, 30, 36))
if __name__ == '__main__':
    with Pool(4) as p: a = p.map_async(perednie, list(N)); print(p.map(bok, ['konor', 'habib']), a.get())
