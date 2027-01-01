"""«Победи свою маму»: 3D-кадры. python film.py ШОТ[:сек,сек] … → out/fr/<шот>_%03d.png (12 к/с) + out/an/<шот>.json (где таблички). Без секунд — весь шот."""
import sys, os, math, json, time; sys.path[:0] = [os.path.abspath('../slova-1'), os.path.abspath('../press-5'), os.path.abspath('.')]
import r15 as Q, rb as RB, mir as M; from mir import *; import bpy; from bpy_extras.object_utils import world_to_camera_view as W2C
FPS = 12; _B = Q.R15; sin, cos = math.sin, math.cos
class A(_B):   # тот же R15, но лица переключаются по ходу
    def lico(s, emo, m):
        lv = 2 if m > .5 else 1 if m > .05 else 0; k = (emo, lv); s.__dict__.setdefault('F', {}); H = s.H
        if k not in s.F: p = pus(H); s.H = p; _B.lico(s, emo, (0, .3, .8)[lv]); s.H = H; s.F[k] = list(p.children)
        for q, v in s.F.items(): [setattr(o, 'hide_render', q != k) for o in v]
Q.R15 = A; MAL, MAMA, TIM, BOSS = Q.MAL, Q.MAMA, Q.TIM, Q.BOSS
MM = [dict(k='mm2', koz=(246, 200, 164), kof=(150, 74, 196), tx='mam2', vol='kare', volc=(38, 28, 34), tapki=(240, 90, 90)), dict(k='mm3', koz=(206, 150, 110), kof=(246, 176, 60), tx='mam3', vol='dlin', volc=(28, 22, 26), tapki=(110, 200, 120)), dict(k='mm4', koz=(255, 214, 176), kof=(40, 176, 160), tx='mam4', vol='kare', volc=(232, 180, 84), tapki=(250, 200, 70))]
DD = [dict(k='dd1', koz=(240, 190, 150), kof=(228, 60, 52), tx='det1', vol='ezh', volc=(30, 24, 26)), dict(k='dd2', koz=(156, 106, 80), kof=(240, 190, 50), tx='det2', vol='ezh', volc=(24, 20, 22)), dict(k='dd3', koz=(255, 214, 176), kof=(60, 176, 90), tx='det3', vol='dlin', volc=(226, 140, 60)), dict(k='dd4', koz=(250, 206, 170), kof=(170, 90, 220), tx='det4', vol='kare', volc=(120, 70, 44))]
mama_ = lambda i, emo='zlo', m=0., **k: A(**MM[i], dz='dzhs', sht=(70, 104, 158), emo=emo, m=m, n=90, **k); det_ = lambda i, emo='joy', m=0., **k: A(**DD[i], polos=(246, 246, 250), emo=emo, m=m, n=70, **k)
def shag(c, f, k=1., ar=None): a = .75 * sin(f) * k; kn = lambda d: (.15 + .75 * max(0, cos(f) * d)) * k; c.poza((a * .9, .08, -.5 * k) if ar is None else ar[0], (-a * .9, .08, -.5 * k) if ar is None else ar[1], nL=(-a, kn(-1)), nR=(a, kn(1)), g=(0, 0, .04 * sin(f)), t=(.06 * k, 0, .07 * sin(f) * k)); return .10 * abs(cos(f)) * k
def polet(c, x, y, z, ro): R = Euler(ro).to_matrix(); r = c.root.scale.x; c.root.rotation_euler = ro; c.root.location = V((x, y, z)) - R @ V((0, 0, 2.7 * r))
def tapok(par, k=1., loc=(0, -.12, -.42), rot=(.3, 0, 0)):
    T = pus(par, loc); T.rotation_euler = rot; T.scale = (k,) * 3; M_ = mat('tpk', (110, 184, 250), .8, bump=14); put(sq(.36, .86, .11, .6, .8), M_, (0, -.35, 0), par=T); put(sq(.38, .42, .25, .8, .9), M_, (0, -.78, .13), par=T); put(sq(.14, .14, .14, 1, 1), mat('pmk', (255, 255, 255), .9, bump=20), (0, -1.10, .36), par=T); return T
def myach(par, loc, r=.95):
    p = pus(par, loc); put(sq(r, r, r, 1, 1), mat('mya', (250, 250, 250), .35), par=p); K = mat('mya2', (34, 34, 50), .4)
    for a, b in ((0, 0), (1.05, .3), (-1.05, .3), (.5, -.85), (-.5, -.85), (0, 1.1), (2.1, 0), (-2.1, 0), (3.1, .4)): n = V((sin(a) * cos(b), -cos(a) * cos(b), sin(b))); o = put(sq(.27 * r, .27 * r, .04, 1, .4), K, n * r * .985, par=p); o.rotation_euler = n.to_track_quat('Z', 'Y').to_euler()
    return p
E0 = lambda u, a, b: ss(a, b, u); RT = json.load(open('out/rot.json')); L = lambda t: RT[min(len(RT) - 1, max(0, round(t * 30)))]; TAB = {}
def pl(n, c, dz=6.1): TAB[n] = (c, dz)
S = {}
def shot(a, b):
    def w(f): S[f.__name__] = (a, b, f); return f
    return w
hu = lambda u, f=9., k=.05: k * abs(sin(u * f))
# ---------- прихожая
_h = RB.hall
def hall2(): s, c = _h(); box(mat('potol', (255, 244, 222), .9, e=.35), 0, 0, 10.5, 12, 14, .1, bev=0); return s, c
RB.hall = hall2
@shot(0, 1.95)
def a1():
    s, c = RB.hall(); kam(c, (.9, -12.6, 3.7), (.05, 0, 3.35), lens=33, f=.4); a = MAL('zlo', .0); b = MAMA('hitro'); pl('me', a, 6.2); pl('ma', b, 6.2)
    def k(u, t): h = .35 * abs(sin(u * 7.5)); a.poza((-1.35 - .2 * sin(u * 15), .05, -1.5), (-1.0 + .2 * sin(u * 15), .05, -1.7), t=(.10, 0, 0), g=(0, 0, 0), nL=(-.35, .5), nR=(.30, .3), loc=(-1.95 + .15 * sin(u * 3.7), -.5, h), rz=1.0); b.poza((0, .62, -1.5), (0, .62, -1.5), g=(.05 * sin(u * 4), 0, .10 * sin(u * 3)), nR=(-.12 * max(0, sin(u * 12)), 0), loc=(1.85, .3, 0), rz=-.75)
    return s, c, k
@shot(1.95, 3.5)
def a2():
    s, c = RB.hall(); kam(c, (-.9, -9.6, 3.0), (.2, 0, 3.75), lens=33, f=.3, kren=.04); a = MAL('zlo', .8); b = MAMA('hitro'); pl('me', a, 6.1); pl('ma', b, 6.1)
    def k(u, t):
        q = cl(u / .62); w = spr(u - .62, 3, .3) if u > .62 else 0; back = E0(u, .9, 1.4); a.poza((.6, .2, -.6), (lerp(.9, -1.62, E0(u, .40, .60)), .0, lerp(-1.6, 0, E0(u, .4, .6))), t=(.12 + .15 * q, 0, lerp(-.3, .35, E0(u, .35, .6))), nL=(-.9 * sin(q * pi) - .3, .9), nR=(.5, .7), loc=(lerp(-3.4, -1.05, q) - .5 * back, -.2, 1.2 * sin(q * pi) + .0), rz=1.25); b.poza((0, .62, -1.5), (0, .62, -1.5), g=(0, 0, .12 * (u > .62) * math.exp(-(u - .62) * 5) * sin(u * 30)), loc=(1.45 + .05 * w, .2, 0), rz=-.95); b.lico('hitro' if u < 1. else 'ok', 0); a.lico('zlo' if u < 1.05 else 'shok', .8 if u < 1.05 else 0)
    return s, c, k
@shot(3.5, 5.88)
def a3():
    s, c = RB.hall(); kam(c, (.7, -12.4, 3.5), (-.25, 0, 3.2), lens=32, f=.4); a = MAL('shok', .8); b = MAMA('hitro'); pl('me', a, 6.0); pl('ma', b, 6.1)
    def k(u, t):
        h = .42; w = E0(u, h - .14, h); b.poza((0, .62, -1.5), (lerp(-1.1, -1.62, w), 0, lerp(-1.3, 0, w)), g=(.05, 0, 0), loc=(1.75, .2, 0), rz=-1.05); b.lico('hitro' if u < 1.3 else 'joy', 0)
        if u < h: a.poza((-.4, .3, -.4), (-.4, .3, -.4), loc=(-.95, -.2, 0), rz=1.2)
        else:
            q = cl((u - h) / .62); v = u - h - .62; z = 2.7 + 2.0 * sin(q * pi) - 2.15 * q; a.poza((-2.4, .8, -.3), (-2.2, .9, -.2), nL=(-.7 + .4 * sin(u * 20) * (v < 0), .5), nR=(.3, .6)); polet(a, lerp(-.95, -2.75, q), lerp(-.2, .1, q), max(.52, z if v < 0 else .52 + .45 * abs(sin(v * 9)) * math.exp(-v * 6)), (lerp(0, -1.45, q), lerp(0, 6.28, q), lerp(1.2, .55, q))); a.lico('shok' if v < .5 else 'plach', .8 if v < .3 else 0)
    return s, c, k
@shot(5.88, 8.2)
def t1():
    s, c = RB.hall(); kam(c, (-1.9, -10.6, 1.9), (.25, 0, 3.95), lens=30, f=.35, kren=-.04); b = mama_(0, 'zlo', r=1.22); a = TIM('strah'); pl('ma', b, 6.15); pl('me', a, 6.15)
    def k(u, t): b.poza((0, .62, -1.5), (0, .62, -1.5), t=(.05, 0, .05 * sin(u * 2)), g=(.14, 0, 0), loc=(1.35, .8, .25 * max(0, 1 - u * 5)), rz=-.55); d = .03 * sin(u * 55); a.poza((-1.0, -.05, -1.9), (-1.0, -.05, -1.9), g=(-.10, 0, d), nL=(0, .12 + d), nR=(0, .12 - d), loc=(-1.75 + d, -.4, 0), rz=.75)
    return s, c, k
def shapka(par, loc, k=1.):
    p = pus(par, loc); p.scale = (k,) * 3; H = mat('shp', (236, 70, 90), .85, bump=12); W = mat('shp2', (255, 255, 255), .9, bump=16); put(sq(.74, .74, .52, .8, 1), H, par=p); put(sq(.79, .79, .17, .7, 1), W, (0, 0, -.30), par=p); put(sq(.24, .24, .24, 1, 1), W, (0, 0, .62), par=p); return p
@shot(8.2, 9.62)
def t2():
    s, c = RB.hall(); kam(c, (-.55, -6.6, 4.5), (.1, 0, 4.85), lens=33, f=.25, kren=.03); b = mama_(0, 'zlo', r=1.); H = shapka(b.ru[1][2], (0, -.15, -.72), .8); H.rotation_euler = (2.3, 0, 0); pl('ma', b, 6.0)
    def k(u, t): q = spr(u - .45, 2.6, .45); m = L(t) * (t > 8.6); b.lico('zlo', .8 if m > .42 else .3 if m > .1 else 0); b.poza((0, .62, -1.5), (lerp(-.3, -1.75, q), .22, lerp(-.6, -.75, q)), g=(.10 - .12 * m, 0, -.08 * sin(u * 5)), t=(.05 * q, 0, 0), loc=(0, .2, 0), rz=-.12)
    return s, c, k
@shot(9.62, 11.85)
def t3():
    s, c = RB.hall(); kam(c, (.5, -12.0, 3.2), (.1, 0, 3.5), lens=32, f=.4, kren=.03); b = mama_(0, 'zlo', r=1.18); a = TIM('shok', .8); shapka(a.H, (0, .02, .52), 1.08); pl('ma', b, 6.15); pl('me', a, 6.3)
    def k(u, t):
        q = cl(u / .85); v = u - .85; w = E0(u, 0, .12); b.poza((0, .62, -1.5), (lerp(-2.4, -1.3, w), .1, lerp(-.4, -.1, w)), t=(.12 * (1 - q), 0, .2 * (1 - q)), loc=(1.85, .6, 0), rz=-.8); a.poza((-2.3, .7, -.3), (-2.5, .6, -.3), nL=(-.8 + .5 * sin(u * 19), .6), nR=(.3 - .5 * sin(u * 19), .6)); polet(a, lerp(.2, -2.1, q), lerp(-.4, -.7, q), max(1.85, 2.7 + 2.4 * sin(q * pi) - .85 * q) if v < 0 else 1.85 + .3 * abs(sin(v * 10)) * math.exp(-v * 5), (lerp(0, -1.0, q), lerp(0, -6.28, q), lerp(1.2, .5, q)))
        if v > .0: a.poza((.5, .5, -.2), (.5, .5, -.2), nL=(-1.5, .1), nR=(-1.5, .1), t=(-.1, 0, 0), g=(.2, 0, .12 * sin(u * 8)), loc=(-2.1, -.7, -1.45 + .25 * abs(sin(v * 10)) * math.exp(-v * 5)), rz=.5); a.lico('plach' if v > .35 else 'shok', .8 if v < .35 else 0)
    return s, c, k
# ---------- окно Тимура
def okno():
    s, c = nachalo(((196, 228, 255), (74, 156, 246)), .85); svet((-9, -10, 18), (0, 2, 0), 4.0, .035, (1, .94, .84), 'SUN'); box(mat('fas', (250, 204, 110), .85, bump=4), 0, 3, 4, 12, .5, 9, bev=0); [box(mat('shv', (232, 184, 92), .9), 0, 2.49, -4 + i * 1.3, 12, .01, .03, bev=0) for i in range(14)]
    W = mat('rm', (255, 252, 246), .5); box(mat('tem', (70, 60, 90), .9), 0, 2.6, 3.9, 2.5, .2, 2.4, bev=0); [box(W, x, 2.4, z, a, .16, b) for x, z, a, b in ((0, 6.35, 2.75, .18), (0, 1.5, 2.95, .20), (-2.6, 3.9, .18, 2.5), (2.6, 3.9, .18, 2.5))]; box(mat('sill', (255, 252, 246), .5), 0, 2.0, 1.32, 3.1, .5, .12)
    for x, q in ((-2.2, (240, 90, 130)), (2.25, (255, 200, 70))): put(sq(.24, .22, .26, .6, .8), mat('gor', (220, 110, 70), .8), (x, 1.8, 1.7)); put(sq(.34, .3, .32, 1, 1), mat('tsv' + str(x), q, .7, bump=5), (x, 1.8, 2.15))
    [box(mat('zan', (120, 190, 230), .8), d * 2.05, 2.36, 4.0, .42, .06, 2.3, bev=.05) for d in (-1, 1)]; box(mat('tra', (104, 190, 96), .9, bump=8), 0, -8, -4.9, 30, 11, .1, bev=0); a = TIM('plach'); a.root.location = (-.1, 2.35, -.35); return s, c, a
def mash(a, u, x=0): a.poza((-.1, .05, -.1), (-.25, 2.50 + .0 * x, -.30), g=(.08, 0, .10 * sin(u * 3))); a.ru[1][0].rotation_euler = (-.25, -2.45 + .30 * sin(u * 10), 0)
@shot(11.85, 13.68)
def o1():
    s, c, a = okno(); kam(c, (1.2, -7.6, 3.0), (0, 2, 4.0), lens=36, f=.3); pl('me', a, 6.2)
    def k(u, t): a.poza((-1.2, -.1, -1.2), (-1.2, -.1, -1.2), g=(.12 + .03 * sin(u * 2), .10 * sin(u * 1.6), .25 * sin(u * 1.4)), t=(.1, 0, 0))
    return s, c, k
@shot(13.68, 14.98)
def o2():
    s, c, a = okno(); kam(c, (.3, -14.5, 2.0), (0, 2, 2.6), lens=32, f=.4); b = MAL('ok'); d = det_(2); d.root.location, b.root.location = (1.8, -4.2, -4.0), (-1.7, -4.6, -4.0)
    def k(u, t): mash(a, u); mash(b, u + .1); mash(d, u + .25); b.root.rotation_euler = (0, 0, pi - .25); d.root.rotation_euler = (0, 0, pi + .25); b.root.location.z = -4.0 + hu(u, 7, .25); d.root.location.z = -4.0 + hu(u + .2, 7, .25)
    return s, c, k
# ---------- моя мама
@shot(14.98, 16.42)
def m1():
    s, c = RB.hall(); kam(c, (-.7, -9.4, 3.4), (0, 0, 3.6), lens=33, f=.3); b = MAMA('joy'); pl('ma', b, 6.15)
    def k(u, t): mash(b, u); b.ru[0][0].rotation_euler = (0, .62, 0); b.ru[0][1].rotation_euler = (-1.5, 0, 0); b.root.location = (0, .2, .3 * abs(sin(min(u, .42) * 7.5))); b.root.rotation_euler = (0, 0, -.1); b.lico('joy', .8 if u < .8 else 0)
    return s, c, k
@shot(16.42, 17.48)
def m2():
    s, c = RB.hall(); kam(c, (.2, -9.0, 3.9), (.05, 0, 3.75), lens=33, f=.3); a = MAL('ok'); b = MAMA('ok'); pl('ma', b, 6.1); pl('me', a, 6.1); f = box(mat('mals', (255, 205, 160), .55), 0, 0, -.55, .11, .11, .24, par=a.ru[1][2], bev=.04)
    def k(u, t): q = spr(u - .42, 3, .5) if u > .42 else 0; a.poza((0, .1, -.1), (lerp(-.7, -1.57, cl(q)), 0, lerp(-1.3, 0, cl(q))), t=(.08 * q, 0, .15 * q), loc=(-1.55 + .12 * q, -.2, 0), rz=1.2); b.poza((0, .10, -.1), (0, .10, -.1), g=(-.08 * q, 0, 0), loc=(1.55 + .06 * q, .1, 0), rz=-.95); b.lico('ok' if u < .5 else 'shok', 0)
    return s, c, k
@shot(17.48, 19.12)
def m3():
    s, c = RB.hall(); kam(c, (.8, -11.6, 3.3), (.15, 0, 3.0), lens=32, f=.4); a = MAL('joy'); b = MAMA('joy', .8); pl('ma', b, 6.3); pl('me', a, 6.1)
    def k(u, t):
        q = cl(u / .95); q2 = q * q; v = u - .95; m = L(t); b.poza((-2.3, .25, -.9), (-.3, 1.3 + .2 * sin(u * 9), -.2), g=(-.25, 0, .2), nL=(-.5 * q, .3), nR=(.1 - .6 * q, .4)); polet(b, lerp(1.2, 1.65, q), .3, lerp(2.7, .55, q2) if v < 0 else .55 + .25 * abs(sin(v * 9)) * math.exp(-v * 5), (lerp(-.1, -1.42, q2), 0, -.5)); b.lico('joy' if v < .15 else 'hitro', .8 if m > .4 else .3 if m > .1 else 0); a.poza((-2.7, .25, -.2), (-2.7, .25, -.2), loc=(-1.75, -.3, hu(u, 8, .5) * (u > .5)), rz=.75); a.lico('ok' if u < .6 else 'joy', 0 if u < .6 else .8)
    return s, c, k
# ---------- двор
@shot(19.12, 21.12)
def d1():
    s, c = Q.dvor2(); kam(c, (1.5, -9.6, 2.0), (.1, 2, 3.3), foc=10.5, lens=31, f=.4); a = MAL('joy', .8); a.lico('joy', .8)
    def k(u, t):
        y = lerp(8.5, .4, cl(u / 1.5)); j = cl((u - 1.15) / .7)
        if u < 1.15: z = shag(a, u * 11, 1.1); a.root.location = (lerp(-.8, 0, u), y, .14 + z); a.root.rotation_euler = (0, 0, .12)
        else: a.poza((-2.75, .30, -.2), (-2.75, .30, -.2), g=(-.15, 0, 0), nL=(-.8 * sin(j * pi), 1.2 * sin(j * pi)), nR=(.3 * sin(j * pi), 1.3 * sin(j * pi)), loc=(0, y, .14 + 1.5 * sin(j * pi)), rz=.12)
    return s, c, k
def smeh(q, u, i, L_=None): h = abs(sin(u * 11 + i * 1.3)); q.poza((-1.55, .0, 0) if i % 2 else (-.55, -.25, -1.5), (-.55, -.25, -1.5) if i % 2 else (-1.55, .0, 0), g=(-.22 + .16 * h, 0, .12 * sin(u * 5 + i)), t=(-.10 + .14 * h, 0, 0)); q.lico('joy', .8 if h > .25 else .3)
@shot(21.12, 22.45)
def d2():
    s, c = Q.dvor2(); kam(c, (0, -10.6, 3.7), (0, 2.5, 3.5), foc=12.6, lens=31, f=.35); P = [(-3.0, 3.4, .45), (-1.0, 1.9, .15), (1.05, 2.0, -.15), (3.05, 3.5, -.45)]; K = [det_(i) for i in range(4)]
    def k(u, t): [(smeh(q, u, i), setattr(q.root, 'location', (x, y, .14 + .12 * abs(sin(u * 11 + i)))), setattr(q.root, 'rotation_euler', (0, 0, r_))) for i, (q, (x, y, r_)) in enumerate(zip(K, P))]
    return s, c, k
@shot(22.45, 24.12)
def d3():
    s, c = Q.dvor2(); kam(c, (-.5, -5.6, 4.0), (-.05, 2, 4.35), foc=7.4, lens=34, f=.22, kren=.05); q = det_(0); w = det_(3)
    def k(u, t): m = L(t); [smeh(e, u, 1 - i) for i, e in enumerate((q, w))]; q.lico('joy', .8 if m > .4 else .3 if m > .1 else 0); q.root.location = (-.75, 1.6, .14); q.root.rotation_euler = (0, 0, .1); w.root.location = (1.35, 2.9, .14); w.root.rotation_euler = (0, 0, -.25)
    return s, c, k
@shot(24.12, 25.3)
def d4():
    s, c = Q.dvor2(); kam(c, (.5, -6.2, 3.9), (0, 1, 4.0), foc=6.6, lens=33, f=.16); a = MAL('plach'); K = [det_(i) for i in (0, 2, 3)]
    def k(u, t): q = E0(u, 0, .7); a.poza((0, .05, -.1), (0, .05, -.1), g=(.35 * q, 0, .05), t=(.10 * q, 0, 0), loc=(0, .4, .14), rz=.05); [(smeh(e, u, i), setattr(e.root, 'location', (x, 6.5, .14)), setattr(e.root, 'rotation_euler', (0, 0, -x * .1))) for i, (e, x) in enumerate(zip(K, (-2.9, 2.9, .1)))]
    return s, c, k
# ---------- Босс
@shot(25.3, 27.5)
def b1():
    s, c = Q.dvor2(); kam(c, (-1.9, -9.4, 1.0), (.3, 5, 5.9), foc=17, lens=24, f=.5, kren=-.04); b = BOSS('zlo', r=1.75); kid = [det_(1, 'strah'), MAL('strah')]
    def k(u, t): f = u * pi / .55; z = shag(b, f, .8, ((.5 * sin(f), .30, -.35), (-.5 * sin(f), .30, -.35))); b.root.location = (.5, lerp(22, 9.5, cl(u / 2.2)), .14 + z * 2); b.root.rotation_euler = (0, 0, -.05); b.g.rotation_euler = (.14, 0, 0); [(e.poza((-2.7, .25, -.3), (-2.7, .25, -.3), nL=(0, .1), nR=(0, .1)), setattr(e.root, 'location', (x + .03 * sin(u * 50 + x), 1.2, .14 + .25 * abs(cos(f)) ** 8)), setattr(e.root, 'rotation_euler', (0, 0, pi + x * .1))) for e, x in zip(kid, (-2.5, 2.2))]
    return s, c, k
@shot(27.5, 28.62)
def b2():
    s, c = Q.dvor2(); kam(c, (-.8, -5.2, 5.4), (.2, 5, 8.3), foc=10.2, lens=33, f=.3, kren=-.06); b = BOSS('zlo', .3, r=1.75); pl('bo', b, 6.95)
    def k(u, t): b.poza((0, .30, -.35), (0, .30, -.35), g=(.16, 0, .05 * sin(u * 3)), t=(.06, 0, 0), loc=(.2, 5.5, .14)); b.lico('zlo', 0 if u < .55 else .3)
    return s, c, k
@shot(28.62, 29.98)
def b3():
    s, c = Q.dvor2(); kam(c, (-1.0, -9.8, 2.0), (.2, 4, 5.0), foc=13, lens=27, f=.45); b = BOSS('zlo', r=1.55); m = myach(b.ru[0][2], (0, -.25, -.78), .68); a = MAL('strah'); d = det_(3, 'strah')
    def k(u, t):
        q = spr(u - .15, 2.2, .5) if u > .15 else 0; b.poza((lerp(-.3, -1.15, q), lerp(.3, .95, q), lerp(-.3, -.5, q)), (0, .62, -1.5), g=(.12, 0, -.10), loc=(.9, 5.5, .14), rz=-.08)
        for e, x, i in ((a, -2.5, 0), (d, 2.75, 1)): e.poza((-2.3 - .2 * sin(u * 14 + i), .1, -.1), (-2.3 + .2 * sin(u * 14 + i), .1, -.1), loc=(x, .6, .14 + hu(u + i * .2, 9, .45)), rz=pi - .25 * (x < 0) * -1 - .2)
    return s, c, k
@shot(29.98, 31.62)
def b4():
    s, c = Q.dvor2(); kam(c, (.7, -4.6, 6.2), (.1, 5, 8.25), foc=9.6, lens=33, f=.3, kren=.05); b = BOSS('zlo', r=1.75)
    def k(u, t): m = L(t); b.poza((0, .35, -.4), (-1.5 - .15 * sin(u * 8), .15, -.3), g=(.14 - .22 * m, 0, .10 * sin(u * 4)), t=(.06, 0, .05 * sin(u * 4)), loc=(.1, 5.5, .14)); b.lico('zlo', .8 if m > .40 else .3 if m > .1 else 0)
    return s, c, k
MP = ((-1.95, 1.2, .2), (.05, 3.4, 0), (2.05, 1.2, -.2))
@shot(31.62, 32.72)
def g1():
    s, c = Q.dvor2(); kam(c, (-1.6, -9.0, 1.7), (.1, 4, 3.5), foc=14, lens=28, f=.5, kren=-.04); K = [mama_(i, 'zlo', .8) for i in (0, 1, 2)]
    def k(u, t): [(setattr(q.root, 'location', (x * 1.05, y + lerp(13, 0, cl(u / 1.15)), .14 + shag(q, u * 12 + i * 1.1, 1.1))), setattr(q.root, 'rotation_euler', (0, 0, 0))) for i, (q, (x, y, r_)) in enumerate(zip(K, MP))]
    return s, c, k
@shot(32.72, 34.55)
def g2():
    s, c = Q.dvor2(); kam(c, (-.9, -9.6, 1.8), (.05, 2, 3.75), foc=11, lens=29, f=.4); K = [mama_(i, 'zlo', r=(1., 1.28, 1.)[i]) for i in (0, 1, 2)]; [pl(f'm{i}', q, 6.1) for i, q in enumerate(K)]
    def k(u, t):
        for i, (q, (x, y, r_)) in enumerate(zip(K, MP)): v = u - (.0, 1.0, .45)[i]; j = sin(cl(v / .3) * pi) * .5; q.poza((0, .25, -.9), (0, .25, -.9), g=(.06, 0, .04 * sin(u * 3 + i)), nL=(-.12, 0), nR=(.12, 0), loc=(x, y, .14 + j), rz=r_)
    return s, c, k
@shot(34.55, 36.02)
def g3():
    s, c = Q.dvor2(); kam(c, (1.5, -11.4, 2.5), (.2, 3, 4.5), foc=14, lens=26, f=.45, kren=.04); b = BOSS('zlo', r=1.6); K = [mama_(i, 'zlo') for i in (0, 1, 2)]; O_ = mat('pyl', (246, 250, 255), .9, e=.25); D = [put(sq(.55, .5, .5, 1, 1), O_, (0, 0, -9)) for i in range(10)]; H = .72
    def k(u, t):
        v = u - H; w = E0(u, .1, .6) * (v < 0); z = math.exp(-max(0, v) * 2.5) * (v >= 0); b.poza((0, .5, -.5), (0, .5, -.5), g=(-.45 * w + .45 * z, 0, 0), t=(-.20 * w + .30 * z, 0, 0), loc=(2.1, 9.5, .14), rz=-.2); b.lico('plach' if w > .3 else 'zlo', .3 if w > .2 else .8 if 0 <= v < .5 else 0)
        for i, (q, (x, y, r_)) in enumerate(zip(K, MP)):
            if v < 0: q.poza((-1.2, .1, -1.6), (-1.2, .1, -1.6), loc=(x, y, .14), rz=pi * .85)
            else: q.lico('shok', .8); q.poza((-2.4 + .5 * sin(u * 20 + i), .7, -.2), (-2. - .5 * sin(u * 20 + i), .9, -.2), nL=(-.6, .5), nR=(.4, .6)); dx, dz = ((-2.0, 2.4), (.3, 4.6), (2.2, 1.6))[i]; polet(q, x + dx * v, y - 3.0 * v, 2.9 + 4.0 * dz * v * .9 - 3.2 * v * v, (v * (5 + i), v * (3 - 2 * i), r_ + v * 2))
        for i, o in enumerate(D): q = cl(v * 2.2 - i * .05); o.location = (lerp(2.0, -3 + 6 * rnd(i * 5), q), lerp(7.5, -1 + 2 * rnd(i), q), lerp(7.6, 1 + 6 * rnd(i * 7), q)) if 0 < q < 1 else (0, 0, -9); o.scale = (.4 + 1.3 * q,) * 3
    return s, c, k
# ---------- выход мамы
def lezhat(): return [(q := mama_(i, 'plach'), setattr(q.root, 'location', (x, y, .62)), setattr(q.root, 'rotation_euler', (-1.5, 0, r_)), q.poza((-.2, 1.2, 0), (-.3, 1.4, 0), nL=(-.3, .4), nR=(.0, .3))) for i, (x, y, r_) in zip((0, 1, 2), ((-3.2, 2.6, 2.4), (3.3, 2.0, -2.2), (-3.5, 8.5, 1.9)))]
@shot(36.02, 37.42)
def w1():
    s, c = Q.dvor2(); kam(c, (-.9, -8.2, 1.3), (.1, 4, 3.1), foc=14, lens=30, f=.4); b = MAMA('ok'); lezhat()
    def k(u, t): z = shag(b, u * 7.5, .7); b.root.location = (.1, lerp(11, 5.2, u / 1.4), .14 + z); b.root.rotation_euler = (0, 0, -.03)
    return s, c, k
@shot(37.42, 38.35)
def w2():
    s, c = Q.dvor2(); kam(c, (-.9, -2.9, .55), (0, 1, .95), foc=4.0, lens=33, f=.14); b = MAMA('ok')
    def k(u, t): z = shag(b, .4 + u * 7.5, .7); b.root.location = (0, lerp(3.2, .6, u / .93), .14 + z * .6)
    return s, c, k
@shot(38.35, 39.38)
def w3():
    s, c = Q.dvor2(); kam(c, (-.7, -8.6, 2.5), (0, 1, 3.55), foc=9.6, lens=32, f=.3); b = MAMA('ok'); lezhat(); pl('ma', b, 6.15)
    def k(u, t): b.poza((0, .08, -.1), (0, .08, -.1), g=(0, 0, .06 * sin(u * 4)), loc=(0, .8, .14), rz=-.05)
    return s, c, k
@shot(39.38, 40.32)
def w4():
    s, c = Q.dvor2(); kam(c, (.9, -5.0, 6.4), (.1, 5, 8.5), foc=10, lens=32, f=.3, kren=.06); b = BOSS('joy', .8, r=1.75)
    def k(u, t): h = abs(sin(u * 12)); b.poza((-.5, -.2, -1.4), (-.5, -.2, -1.4), g=(-.35 + .22 * h, 0, .06 * sin(u * 6)), t=(-.12 + .12 * h, 0, 0), loc=(.1, 5.5, .14 + .12 * h)); b.lico('joy', .8 if h > .25 else .3)
    return s, c, k
def zak(sky, k_, e1, c1, e2): s, c = nachalo(sky, k_); ulica(); svet((-4, 12, 9), (0, 1, 4), e1, 5, c1); svet((-3, -8, 7), (0, 1, 4), e2, 4, (1, .93, .86)); return s, c
@shot(40.32, 44.25)
def u1():
    s, c = zak(((150, 90, 150), (90, 110, 210)), .7, 2600, (1, .65, .4), 950); b = MAMA('ok'); pl('ma', b, 5.85)
    def k(u, t): q = E0(u, 0, 3.8); z = E0(u, 2.0, 3.6); kam(c, (lerp(.9, -.5, q), lerp(-6.4, -4.9, q), lerp(4.4, 4.0, q)), (0, 1.5, lerp(5.15, 5.25, q)), foc=lerp(7.4, 5.9, q), lens=35, f=.2, kren=.05 * q); d = .02 * sin(u * 60) * z; b.poza((0, .2 + .2 * z, -.3 * z), (0, .2 + .2 * z, -.3 * z), g=(lerp(-.05, .20, z), 0, d), t=(0, 0, 0), loc=(d, 1.6, .14), rz=.03); b.lico('ok' if u < 1.95 else 'hitro' if u < 2.6 else 'zlo', 0)
    return s, c, k
@shot(44.25, 45.45)
def u2():
    s, c = zak(((60, 20, 90), (250, 120, 60)), .55, 5200, (1, .55, .2), 620); kam(c, (1.5, -9.0, 2.0), (0, 1.4, 4.0), foc=10.2, lens=31, f=.3, kren=.05); b = MAMA('zlo'); pl('ma', b, 6.1); Z = mat('zar', (255, 214, 90), .4, e=6.); K = mat('kam', (120, 110, 130), .8); I = [put(sq(.07, .07, .22, 1, 1), Z) for i in range(26)]; J = [box(K, 0, 0, 0, .24, .22, .2, bev=.05) for i in range(10)]; R_ = [put(sq(1.9 + .6 * i, 1.9 + .6 * i, .035, .4, 1), mat('kol', (255, 180, 60), .4, e=3.)) for i in range(2)]
    def k(u, t):
        b.poza((0, .45, -.2), (0, .45, -.2), g=(.16, 0, .02 * sin(u * 50)), loc=(0, 1.6, .3 + .9 * E0(u, 0, .9)), rz=.12, nL=(0, .25), nR=(0, .35)); [setattr(o, 'location', (0, 1.6, .25 + (.5 * i + u * 2.2) % 5)) for i, o in enumerate(R_)]
        for i, o in enumerate(I): an = rnd(i) * 6.28 + u * 2; ra = 2. + 2.4 * rnd(i * 3); o.location = (ra * cos(an), 1.8 + ra * sin(an) * .6, (.4 + 7 * rnd(i * 11) + u * 5) % 8)
        for i, o in enumerate(J): an = i * .7 + u * .8; o.location = (3. * cos(an), 1.8 + 2. * sin(an), .3 + (1 + 2.4 * rnd(i * 13)) * E0(u, 0, .9)); o.rotation_euler = (u * 2 + i, u * 1.5 + i * 2, 0)
    return s, c, k
@shot(45.45, 46.32)
def u3():
    s, c = zak(((60, 20, 90), (250, 120, 60)), .55, 5200, (1, .55, .2), 620); kam(c, (-1.6, -7.4, 2.0), (.3, 1, 4.6), foc=8.6, lens=28, f=.35, kren=-.06); b = MAMA('zlo', .3); T = tapok(b.ru[1][2], 1.3, (0, 0, -.45), (pi / 2, 0, 0))
    def k(u, t): q = spr(u - .05, 2.2, .5); b.poza((0, .45, -.3), (lerp(0, -2.75, q), .25, lerp(-1.2, -.25, q)), g=(.10, 0, 0), t=(-.10 * q, 0, -.22 * q), loc=(-.3, 1.4, .14), rz=.25, nL=(-.25, .1), nR=(.3, .1)); b.lico('zlo', .8 if u > .5 else 0)
    return s, c, k
@shot(46.32, 46.9)
def u4():
    s, c = Q.dvor2(); kam(c, (-1.0, -8.0, 3.0), (.3, 5, 6.6), foc=13, lens=28, f=.4, kren=.06); b = BOSS('strah', r=1.6); T = tapok(None, 2.2, (0, 0, 0)); H = .17
    def k(u, t):
        v = u - H; q = cl(u / H); T.location = V((lerp(-1.5, .3, q), lerp(-4, 4.0, q), lerp(3.2, 7.4, q))) if v < 0 else V((.3 - v * 5, 4 - 6 * v, 7.4 + 4 * v)); T.rotation_euler = (u * 22, 0, pi + u * 4)
        if v < 0: b.poza((-1.5, .3, -1.), (-1.5, .3, -1.), loc=(.4, 6, .14)); b.lico('strah', 0)
        else: b.lico('shok', .8); b.poza((-2.4, .8, -.2), (-2.2, .9, -.2), nL=(-.7, .5), nR=(.3, .6)); polet(b, .4 + 5 * v, 6 + 34 * v, 4.5 + 26 * v, (-2.5 * v * 2, 6 * v, 0))
    return s, c, k
@shot(46.9, 48.48)
def f1():
    s, c = nachalo(((176, 220, 255), (40, 140, 226)), .80); ulica(); svet((-8, -11, 17), (0, 2, 0), 4.6, .012, (1, .95, .86), 'SUN'); kam(c, (1.4, -11.5, 4.2), (0, 2, 3.7), foc=13.5, lens=31, f=.4); K_ = mat('kmn', (206, 200, 196), .7, bump=6); put(sq(3.1, 3.1, .62, .25, 1), K_, (0, 2.6, .6)); put(sq(2.75, 2.75, .10, .3, 1), mat('voda', (70, 180, 240), .05, .1), (0, 2.6, 1.20)); b = BOSS('shok', r=1.25); D = [put(sq(.11, .11, .2, 1, 1), mat('kap', (150, 215, 250), .05)) for i in range(16)]
    box(mat('stlb', (120, 120, 130), .5), -2.35, .2, 1.5, .09, .09, 1.5); box(mat('znk', (40, 120, 220), .5), -1.75, .05, 3.3, 1.75, .07, .72); [tekst(a, .46, mat('tb2', (255, 255, 255), .5, e=.3), None, (-1.75, -.05, z), ex=.01) for a, z in (('СОСЕДНИЙ', 3.58), ('ГОРОД', 3.02))]
    def k(u, t):
        q = cl(u / .22); v = u - .22; b.poza((0, .9, 0), (0, .9, 0), nL=(-.3 + .55 * sin(u * 9), .5 + .4 * sin(u * 9)), nR=(-.3 - .55 * sin(u * 9), .5 - .4 * sin(u * 9)), loc=(.9, 2.6, lerp(15, 6.1, q * q) + .15 * abs(sin(max(0, v) * 9)) * math.exp(-max(0, v) * 3)), rz=(pi, 0, .3))
        for i, o in enumerate(D): a = i * .39; w = max(0, v) * (1 if v < .8 else 1); r_ = 1.2 + 2.6 * w * (.6 + .6 * rnd(i)); z = 1.3 + (5 + 3 * rnd(i * 3)) * w - 7 * w * w; o.location = (r_ * cos(a), 2.6 + r_ * sin(a), z) if z > .9 and v > 0 else (0, 0, -9)
    return s, c, k
# ---------- вечер
def vecher(): s, c = nachalo(((255, 214, 170), (255, 150, 110)), .6); ulica(); svet((7, 14, 7), (0, 1, 3), 3.0, .06, (1, .66, .38), 'SUN'); svet((-4, -8, 6), (0, 1, 3), 760, 5, (1, .88, .8)); return s, c
@shot(48.48, 51.0)
def v1():
    s, c = vecher(); kam(c, (1.0, -8.8, 3.9), (-.1, 1, 3.75), foc=9.6, lens=33, f=.22); a = MAL('ok'); b = MAMA('joy')
    def k(u, t): m = L(t); a.poza((-.35 * m, .12, -.5), (-.9 - .25 * m, .1, -.9), g=(-.14, 0, .05 * sin(u * 3)), loc=(-1.45, 1.0, .14), rz=.80); a.lico('ok', .8 if m > .42 else .3 if m > .1 else 0); b.poza((0, .12, -.1), (0, .12, -.1), g=(.16, 0, .03 * sin(u * 2)), loc=(1.5, 1.3, .14), rz=-.95); b.lico('ok', 0)
    return s, c, k
@shot(51.0, 52.22)
def v2():
    s, c = vecher(); kam(c, (-1.0, -5.0, 4.3), (.05, 1, 4.5), foc=6.0, lens=33, f=.18); b = MAMA('joy')
    def k(u, t): m = L(t); b.poza((0, .12, -.1), (-.9, .15, -1.0 - .2 * m), g=(.06, 0, .10 * sin(u * 3)), loc=(0, 1., .14), rz=-.22); b.lico('joy', .8 if m > .42 else .3 if m > .1 else 0)
    return s, c, k
@shot(52.22, 53.18)
def v3():
    s, c = vecher(); kam(c, (-.6, -4.0, 4.5), (.05, 1, 4.65), foc=5.0, lens=34, f=.18); b = MAMA('ok')
    def k(u, t): q = E0(u, .1, .7); b.poza((0, .12, -.1), (0, .12, -.1), g=(.10 * q, 0, lerp(.9, .0, q)), loc=(0, 1., .14), rz=-.1); b.lico('ok' if u < .55 else 'hitro', 0)
    return s, c, k
@shot(53.18, 54.55)
def v4():
    s, c = zak(((120, 16, 30), (40, 10, 50)), .6, 5200, (1, .25, .15), 640); b = MAMA('zlo'); pl('ma', b, 5.8)
    def k(u, t): m = L(t); q = E0(u, .1, 1.2); kam(c, (.4, lerp(-4.6, -3.4, q), lerp(3.9, 3.7, q)), (0, 1, 4.95), foc=lerp(5.0, 3.9, q), lens=33, f=.2, kren=-.05); b.poza((0, .62, -1.5), (0, .62, -1.5), g=(.16 - .1 * m, 0, 0), loc=(0, 1., .14), rz=.03); b.lico('zlo', .8 if m > .4 else .3 if m > .1 else 0)
    return s, c, k
@shot(54.55, 59.4)
def z1():
    s, c = RB.hall(); kam(c, (.5, -11.2, 4.3), (.05, 0, 3.45), lens=32, f=.35); a = MAL('plach'); b = MAMA('hitro', r=1.3); pl('me', a, 5.95); box(mat('stol', (214, 160, 104), .5), 0, -1.5, 2.45, 2.9, 1.0, .12); [box(mat('stol'), d * 2.5, -1.5, 1.2, .16, .6, 1.2) for d in (-1, 1)]; Cv = ((236, 84, 84), (70, 150, 236), (250, 196, 70), (96, 190, 110), (170, 110, 226))
    for i in range(3): box(mat(f'kng{i % 5}', Cv[i % 5], .6), 1.95 + .12 * rnd(i), -1.5, 2.72 + i * .27, .62, .46, .12, rot=(0, 0, .5 * rnd(i * 3) - .25), bev=.03)
    for i in range(6): box(mat(f'kng{(i + 2) % 5}', Cv[(i + 2) % 5], .6), -1.95, -1.5, 2.72 + i * .27, .62, .46, .12, rot=(0, 0, .5 * rnd(i * 5) - .25), bev=.03)
    box(mat('list', (255, 255, 255), .7), -.05, -1.9, 2.60, .62, .42, .02, bev=0); p = pus(None, (.75, -2.1, 2.63)); p.rotation_euler = (0, pi / 2, .5); box(mat('ruch2', (250, 200, 40), .5), 0, 0, 0, .05, .05, .45, par=p)
    def k(u, t): a.poza((-.95, -.12, -.75 + .05 * sin(u * 24)), (-.95, -.12, -.75), g=(.22 + .10 * sin(u * 1.7), .0, .16 * sin(u * 1.3)), t=(.08, 0, 0), loc=(-.05, -.25, .25), rz=0); a.ru[0][0].rotation_euler.y = .12 + .08 * sin(u * 24); b.poza((0, .62, -1.5), (0, .62, -1.5), g=(.16, 0, .12 * sin(u * 1.5)), loc=(1.65, 1.9, 0), rz=-.3); b.lico('hitro' if u < 2.9 else 'joy', 0)
    return s, c, k
def bystro(s): y = s.cycles; y.max_bounces = int(os.environ.get('BN', 2)); y.diffuse_bounces = y.max_bounces; y.glossy_bounces = 1; y.transmission_bounces = 1; y.caustics_reflective = y.caustics_refractive = False; y.denoising_quality = 'BALANCED'; y.denoising_prefilter = 'FAST'; y.use_light_tree = False; y.adaptive_threshold = .10; y.adaptive_min_samples = 4; s.render.use_persistent_data = True
def kadry(n): a, b, _ = S[n]; return [i for i in range(round(a * FPS), round(b * FPS))]
if __name__ == '__main__':
    os.makedirs('out/fr', exist_ok=True); os.makedirs('out/an', exist_ok=True); pro = os.environ.get('PROBA'); spis = sys.argv[1:] or list(S)
    for z in spis:
        n, _, v = z.partition(':'); a, b, f = S[n]; TAB.clear(); out = 'pr' if v else 'fr'; os.makedirs(f'out/{out}', exist_ok=True); fr = [round((a + float(x)) * FPS) for x in v.split(',')] if v else kadry(n); J = f'out/an/{n}.json'; an = json.load(open(J)) if os.path.exists(J) else {}
        if not v and os.environ.get('DOP'): fr = [i for i in fr if not os.path.exists(f'out/fr/{i:04d}.jpg')]
        if not fr: continue
        t0 = time.time(); s, c, k = f(); bystro(s); t1 = time.time(); c.data.dof.use_dof = not os.environ.get('NODOF')
        for i in fr:
            t = i / FPS; k(t - a, t); bpy.context.view_layer.update(); an[str(i)] = {q: (lambda w: [round(w.x, 4), round(1 - w.y, 4), round(c.data.lens / 36 / max(.1, w.z), 4)])(W2C(s, c, ch.root.matrix_world.translation + V((0, 0, dz * ch.root.scale.x)) if abs(ch.root.rotation_euler.x) < .3 else ch.H.matrix_world.translation + V((0, 0, 1.5 * ch.root.scale.x)))) for q, (ch, dz) in TAB.items()}
            s.render.image_settings.file_format = 'JPEG'; s.render.image_settings.quality = 95; s.render.filepath = os.path.abspath(f'out/{out}/{i:04d}.jpg'); bpy.ops.render.render(write_still=True)
        json.dump(an, open(J, 'w')); print(n, len(fr), 'кадров, сцена', round(t1 - t0, 1), 'с, кадр', round((time.time() - t1) / len(fr), 1), 'с', flush=True)
