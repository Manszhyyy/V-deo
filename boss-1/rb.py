"""Фигурки в духе Roblox (R6: круглая голова, блоки-руки без локтей, плоское лицо) и сцены «Победи свою маму». python rb.py СЦЕНА… → out/k/<сцена>.png"""
import sys, os, math; sys.path[:0] = [os.path.abspath('../slova-1'), os.path.abspath('../press-5')]
import mir as M; from mir import *; import bpy
def gol_y(x, r=.66): return -math.sqrt(max(0, r * r - x * x))
def nakl(pts_fn, Mt, par, r=.672, n=28):   # плоская деталь лица, обёрнутая вокруг круглой головы
    P = pts_fn(n); k = len(P); cx = sum(a for a, b in P) / k; cz = sum(b for a, b in P) / k; vs = []; fa = []; R = 6
    for q in range(R + 1): vs += [(lambda x, z: (x, gol_y(x, r), z))(cx + (a - cx) * q / R, cz + (b - cz) * q / R) for a, b in P]
    fa = [(q * k + i, q * k + (i + 1) % k, (q + 1) * k + (i + 1) % k, (q + 1) * k + i) for q in range(R) for i in range(k)]; me = bpy.data.meshes.new('n'); me.from_pydata(vs, [], fa); me.update(); return put(me, Mt, par=par)
ell = lambda cx, cz, a, b, ro=0: (lambda n: [(cx + a * math.cos(t) * math.cos(ro) - b * math.sin(t) * math.sin(ro), cz + a * math.cos(t) * math.sin(ro) + b * math.sin(t) * math.cos(ro)) for t in (2 * pi * i / n for i in range(n))])
def duga(x0, x1, z, h, w):   # улыбка или бровь: полоска по дуге
    return lambda n: [(lerp(x0, x1, i / 15), z + h * (1 - (2 * i / 15 - 1) ** 2) + w * .5 * math.sin(pi * i / 15) ** .5) for i in range(16)] + [(lerp(x1, x0, i / 15), z + h * (1 - (2 * i / 15 - 1) ** 2) - w * .5 * math.sin(pi * i / 15) ** .5) for i in range(16)]
class Rb:
    def __init__(s, k, koz=(255, 204, 153), kof=(60, 120, 230), sht=(40, 46, 70), obu=(240, 240, 244), vol='vihr', volc=(74, 42, 26), emo='ok', m=0., rukav=.55, r=1.16, tapki=None, plat=None, fart=None, usy=0, gx=0.):
        P = lambda n, c, ro=.38, **q: mat(k + n, c, ro, **q); S = P('s', koz, .36, sss=.06); K = P('k', kof, .5); B = P('b', sht, .55); O = P('o', obu, .35); s.koz = koz; s.root = pus(); s.root.scale = (r,) * 3; s.t = pus(s.root, (0, 0, 2.0)); W = .07
        box(K, 0, 0, 1.0, .98, .49, .98, par=s.t, bev=W)
        if plat: box(P('pl', plat), 0, 0, -.35, 1.08, .60, .60, par=s.t, bev=.10)
        if fart: F1 = P('ft', fart); box(F1, 0, -.53, .62, .74, .05, .98, par=s.t, bev=.04); box(P('fk', tuple(int(v * .82) for v in fart)), 0, -.60, .42, .40, .03, .24, par=s.t, bev=.03); [box(F1, d * .52, -.51, 1.72, .07, .05, .30, par=s.t, bev=.02) for d in (-1, 1)]
        s.ru = []; s.no = []
        for d in (-1, 1):
            p = pus(s.t, (d * 1.50, 0, 1.55)); hk = 2.0 * rukav; box(K, 0, 0, .42 - hk / 2, .48, .49, hk / 2, par=p, bev=W); hb = 2.0 - hk; box(S, 0, 0, .42 - hk - hb / 2 + .03, .455, .465, hb / 2 + .03, par=p, bev=W); s.ru.append(p)
            h = pus(s.root, (d * .50, 0, 2.0)); box(B if not plat else S, 0, 0, -.78, .47, .48, .80, par=h, bev=W); q = .24; box(O if not tapki else S, 0, 0, -1.76, .475, .485, q, par=h, bev=W)
            if tapki: put(sq(.50, .66, .22, .5, .7, lambda x, y, z: (x, y, max(z, -.10))), P('tp', tapki, .8, bump=14), (0, -.14, -1.80), par=h); put(sq(.14, .12, .12, 1, 1), P('pm', (255, 255, 255), .9, bump=20), (0, -.66, -1.62), par=h)
            s.no.append(h)
        s.g = pus(s.t, (0, 0, 2.02)); H = s.H = pus(s.g, (0, 0, .60)); put(sq(.66, .66, .62, .30, 1.0, None, 72, 40), S, par=H); s.lico(emo, m, gx, volc); V_ = mat(k + 'v', volc, .5); D = lambda x, y, z, a, b, c, ro=(0, 0, 0), t=.5: put(sq(a, b, c, .55, .8, lambda X, Y, Z: (X * (1 - t * max(0, Z / c)), Y * (1 - t * max(0, Z / c)), Z)), V_, (x, y, z), ro, par=H)
        if vol == 'vihr':
            put(sq(.735, .74, .36, .5, .9), V_, (0, .05, .48), par=H); put(sq(.72, .44, .50, .5, .8), V_, (0, .33, .18), par=H)
            for i, (x, y, rx, ry) in enumerate(((-.5, -.42, .9, -.5), (-.2, -.56, 1.1, -.2), (.14, -.58, 1.15, .15), (.46, -.46, 1., .5), (-.42, .05, .3, -.6), (0, -.1, .5, .1), (.42, .05, .3, .6), (.1, .4, -.4, .2), (-.3, .4, -.4, -.3))): D(x, y, .74, .27, .25, .36, (rx, ry, i * 1.3), .75)
            for x in (-.42, -.14, .16, .44): D(x, gol_y(x) - .05, .36, .17, .10, .22, (pi * .97, .3 * x, 0), .8)
        elif vol == 'dlin':
            put(sq(.76, .76, .40, .5, .9), V_, (0, .05, .46), par=H); put(sq(.80, .42, 1.02, .4, .7), V_, (0, .40, -.28), par=H)
            for d in (-1, 1): put(sq(.17, .34, .92, .6, .8), V_, (d * .66, .02, -.24), (0, d * .05, 0), par=H)
            for x in (-.46, -.18, .12, .42): D(x, gol_y(x) - .05, .50, .20, .10, .20, (pi * .97, .45 * x - .15, 0), .6)
        elif vol == 'puchok': put(sq(.735, .74, .38, .5, .9), V_, (0, .06, .46), par=H); put(sq(.73, .40, .56, .5, .8), V_, (0, .36, .12), par=H); put(sq(.38, .38, .36, .9, 1), V_, (0, .12, 1.02), par=H); put(sq(.20, .20, .06, 1, 1), mat('rez', (240, 70, 110), .5), (0, .12, .80), par=H); [D(x, gol_y(x) - .05, .42, .20, .10, .18, (pi * .97, .5 * x, 0), .6) for x in (-.42, -.14, .16, .42)]
        elif vol == 'kepka': put(sq(.72, .74, .42, .7, .95, lambda x, y, z: (x, y, max(z, -.05))), V_, (0, .02, .30), par=H); put(sq(.46, .44, .05, .6, .9), V_, (0, -.86, .28), (.10, 0, 0), par=H)
        elif vol == 'boss':
            for i in range(9): a = pi * (i / 8) ; put(sq(.15, .15, .42, 1, 1, lambda X, Y, Z: (X * (1 - .9 * max(0, Z / .42)), Y * (1 - .9 * max(0, Z / .42)), Z)), V_, (.52 * math.cos(a), .10, .36 + .40 * math.sin(a)), (0, pi / 2 - a, 0), par=H)
        if usy: [put(sq(.20, .06, .085, .8, .9, lambda x, y, z, d=d: (x, y, z - .9 * max(0, d * x) ** 2)), V_, (d * .16, -.68, -.16), (0, 0, -d * .22), par=H) for d in (-1, 1)]
    def lico(s, emo, m, gx, bc):
        H = s.H; K = mat('chl', (18, 14, 16), .5); W = mat('bll', (255, 255, 255), .4, e=.25); big = emo in ('strah', 'shok')
        for d in (-1, 1):
            x = d * .235 + gx
            if emo == 'joy': nakl(duga(x - .12, x + .12, .07, .10, .055), K, H)
            elif emo == 'plach': nakl(duga(x - .12, x + .12, .12, -.07, .055), K, H)
            elif big: nakl(ell(x, .11, .135, .175), K, H, .671); nakl(ell(x, .11, .118, .158), W, H, .674); nakl(ell(x + .01, .10, .045, .062), K, H, .677)
            else: nakl(ell(x, .09, .075, .135), K, H); nakl(ell(x - .025, .145, .026, .038), W, H, .675)
            a = {'zlo': -.42, 'boss': -.50, 'strah': .36, 'plach': .34, 'shok': .12, 'hitro': -.10}.get(emo, .04); nakl(ell(x + d * .01, .30 + (.07 if big else -.03 if emo in ('zlo', 'boss') else .02), .135, .034, -d * a), mat('brb' + str(bc), bc, .6), H, .673)
        z = -.25
        if m > .05: a, b = (.20, .15) if m > .6 else (.16, .09); nakl(ell(gx, z, a, b), mat('rtl', (96, 20, 28), .5), H, .672); nakl(ell(gx, z - b * .55, a * .6, b * .38), mat('yzl', (240, 100, 112), .5), H, .675); nakl(lambda n: [(gx - a * .70, z + b * .66), (gx + a * .70, z + b * .66), (gx + a * .82, z + b * .32), (gx - a * .82, z + b * .32)], W, H, .675)
        else: h = {'zlo': .05, 'boss': .05, 'strah': .05, 'plach': .07, 'ok': -.08, 'joy': -.11, 'hitro': -.05, 'shok': 0}.get(emo, -.07); nakl(duga(gx - .16, gx + .16, z + .02, h, .045), K, H)
        if emo == 'joy' and m > .05: pass
    def poza(s, L=(0, 0), R=(0, 0), g=(0, 0, 0), t=(0, 0, 0), nL=0, nR=0, loc=None, rz=None): [setattr(p, 'rotation_euler', (a, -d * b, 0)) for p, d, (a, b) in zip(s.ru, (-1, 1), (L, R))]; s.g.rotation_euler = g; s.t.rotation_euler = t; s.no[0].rotation_euler = (nL, 0, 0); s.no[1].rotation_euler = (nR, 0, 0); loc and setattr(s.root, 'location', loc); rz is not None and setattr(s.root, 'rotation_euler', rz if isinstance(rz, tuple) else (0, 0, rz)); return s
    def urov(s, n, hp=1., z=5.75, c=(70, 214, 96), k=1.):   # табличка: уровень и полоска жизни, всегда лицом к камере
        p = pus(None); bpy.context.view_layer.update(); w = s.root.matrix_world @ V((0, 0, z)); p.location = w; cam = bpy.context.scene.camera; p.rotation_euler = (cam.matrix_world.to_quaternion().to_euler().x - pi / 2, 0, cam.matrix_world.to_quaternion().to_euler().z); p.scale = (k,) * 3; T = mat('tab', (22, 22, 32), .5); box(T, 0, 0, 0, 1.25, .06, .20, par=p, bev=.06); box(mat('pol0', (70, 24, 30), .5), 0, -.05, 0, 1.16, .04, .125, par=p, bev=.03); hp > .02 and box(mat('hp' + str(c), c, .4, e=.9), -1.16 * (1 - hp), -.08, 0, 1.16 * hp, .04, .125, par=p, bev=.03); [setattr(tekst(n, .66, mm, p, (0, yy, .56), ex=.03).data, 'offset', of) for mm, yy, of in ((mat('tch', (20, 18, 30), .6), 0, .045), (mat('tbel', (255, 255, 255), .5, e=.12), -.07, -.012))]; return p
MAL = lambda emo='ok', m=0., **k: Rb('mal', kof=(52, 120, 240), sht=(44, 50, 78), emo=emo, m=m, r=1.0, **k)
MAMA = lambda emo='ok', m=0., **k: Rb('mama', koz=(255, 210, 166), kof=(250, 120, 150), sht=(250, 120, 150), vol='dlin', volc=(120, 62, 34), emo=emo, m=m, rukav=.40, plat=(250, 120, 150), fart=(255, 246, 226), tapki=(120, 190, 250), **k)
BOSS = lambda emo='boss', m=0., r=2.6: Rb('boss', koz=(206, 60, 54), kof=(34, 30, 44), sht=(52, 44, 66), obu=(20, 18, 26), vol='boss', volc=(26, 20, 34), emo=emo, m=m, rukav=.34, r=r)
MAMY = [dict(k='m1', kof=(120, 90, 210), plat=(120, 90, 210), vol='puchok', volc=(40, 28, 30)), dict(k='m2', koz=(198, 140, 100), kof=(250, 180, 50), plat=(250, 180, 50), vol='dlin', volc=(24, 20, 24)), dict(k='m3', koz=(255, 214, 176), kof=(60, 180, 150), plat=(60, 180, 150), vol='puchok', volc=(226, 170, 80))]
DETI = [dict(k='d1', koz=(240, 190, 150), kof=(236, 84, 84), vol='kepka', volc=(40, 110, 220)), dict(k='d2', koz=(150, 100, 74), kof=(250, 200, 70), vol='vihr', volc=(24, 20, 20)), dict(k='d3', kof=(110, 200, 120), vol='dlin', volc=(226, 150, 70)), dict(k='d4', kof=(180, 110, 230), vol='vihr', volc=(220, 170, 90))]
def dvor():
    s, c = nachalo(((196, 228, 255), (74, 156, 246)), .85); ulica(); svet((-9, -10, 18), (0, 2, 0), 4.2, .035, (1, .94, .84), 'SUN'); R_, Y_, G_ = mat('gr', (236, 72, 72), .4), mat('gy', (250, 200, 60), .4), mat('gb', (60, 140, 240), .4)
    for x in (-5.2, -3.8): box(R_, x, 9, 1.9, .10, .10, 1.9, bev=.04); box(R_, x, 10.6, 1.9, .10, .10, 1.9, bev=.04)
    box(Y_, -4.5, 9.8, 2.6, .9, 1.0, .10); box(G_, -4.5, 6.9, 1.45, .62, 2.3, .07, rot=(.52, 0, 0)); return s, c
def hall():
    s, c = nachalo(((250, 232, 206), (255, 246, 230)), .55); W = mat('ob', (255, 222, 160), .9); box(mat('plh', (176, 116, 72), .45), 0, 3, -.1, 12, 12, .1, bev=0); [box(mat('psh', (150, 96, 58), .5), -6 + i * 1.1, 3, .005, .02, 12, .006, bev=0) for i in range(12)]; box(W, 0, 6.2, 5, 12, .2, 5.2, bev=0); [box(W, d * 7, 0, 5, .2, 8, 5.2, bev=0) for d in (-1, 1)]; [box(mat('pls', (255, 206, 130), .9), -6 + i * 1.2, 5.99, 5, .28, .01, 5.2, bev=0) for i in range(11)]; box(mat('pln', (255, 250, 240), .5), 0, 5.95, .22, 12, .08, .24)
    box(mat('dv', (110, 70, 50), .5), 0, 5.9, 3.1, 1.75, .12, 3.1); box(mat('dr', (240, 232, 220), .5), 0, 5.95, 3.25, 2.05, .08, 3.3); [box(mat('dv2', (132, 86, 62), .5), 0, 5.76, z, 1.25, .05, h) for z, h in ((1.7, 1.1), (4.5, 1.2))]; put(sq(.13, .13, .13, 1, 1), mat('ruch', (240, 190, 80), .2, 1.), (1.35, 5.62, 3.0)); box(mat('vsh', (150, 104, 74), .6), -4.3, 5.8, 5.2, 1.5, .10, .16)
    for i, q in enumerate(((236, 84, 84), (70, 140, 230), (250, 200, 80))): put(sq(.40, .26, .95, .5, .6, lambda x, y, z: (x * (1.15 - .35 * z), y, z)), mat(f'kurt{i}', q, .7), (-5.2 + i * .95, 5.45, 4.1))
    box(mat('kov', (210, 80, 90), .9, bump=10), 0, 1.2, .03, 3.2, 2.6, .04); svet((-3, -6, 9), (0, 1, 3), 620, 4, (1, .93, .82)); svet((5, -3, 7), (0, 1, 3), 260, 4, (.85, .92, 1)); return s, c
def sc1(): s, c = hall(); kam(c, (1.0, -14.2, 4.3), (.1, 0, 3.2), lens=34, f=.3); a = MAL('zlo', .3).poza((-1.45, .1), (-1.15, .1), (0, 0, 0), (.06, 0, 0), .35, -.35, (-1.75, -.6, 0), 1.05); b = MAMA('hitro').poza((0, .75), (0, .75), (0, 0, 0), loc=(1.75, .2, 0), rz=-.95); b.urov('УР. 1', 1., z=5.55); a.urov('Я', .8, z=6.0, c=(90, 190, 255), k=.8); return s
def sc2():
    s, c = hall(); kam(c, (-.6, -14.6, 3.6), (-.3, 0, 3.4), lens=33, f=.3, kren=-.05); a = Rb('tim', koz=(246, 200, 160), kof=(110, 200, 120), vol='kepka', volc=(240, 120, 50), emo='shok', m=1., r=1.0).poza((-2.3, .5), (-2.5, .4), (-.3, 0, 0), loc=(-1.7, .2, 1.9), rz=(-.5, -.75, .7)); a.poza((-2.3, .5), (-2.5, .4), (-.3, 0, 0), nL=-.8, nR=-.3, loc=(-1.6, .2, 1.7), rz=(-.3, -.8, .5)); a.urov('-50%', .5, z=5.5, c=(240, 60, 60), k=.85); q = MAMY[0]; b = Rb(q['k'], koz=(255, 210, 170), kof=q['kof'], sht=q['kof'], vol=q['vol'], volc=q['volc'], emo='zlo', m=1., rukav=.4, plat=q['plat'], fart=(255, 246, 226), tapki=(240, 90, 90)).poza((-1.5, .05), (0, .75), (0, 0, 0), (.08, 0, 0), loc=(2.0, .3, 0), rz=-1.0); b.urov('УР. 80', 1.)
    H = mat('shp', (236, 70, 90), .85, bump=12); p = pus(None, (.15, -1.2, 4.7)); p.rotation_euler = (.2, -.4, 0); put(sq(.52, .52, .46, .9, 1), H, par=p); put(sq(.56, .56, .15, .7, 1), mat('shp2', (255, 255, 255), .9, bump=16), (0, 0, -.30), par=p); put(sq(.20, .20, .20, 1, 1), mat('shp2'), (0, 0, .52), par=p); return s
def sc3(): s, c = hall(); kam(c, (.9, -13.8, 3.4), (.3, 0, 3.0), lens=33, f=.3); a = MAL('joy', .5).poza((0, .1), (-1.57, 0), loc=(-1.8, 0, 0), rz=1.25); b = MAMA('joy', .5).poza((-2.6, .5), (-.5, 1.0), (-.25, 0, .2), loc=(1.35, .3, .35), rz=(-.55, .0, -.9)); b.urov('УР. 1', .02, z=6.2); return s
def sc4():
    s, c = dvor(); kam(c, (0, -7.6, 4.9), (0, 3, 2.7), foc=9.5, lens=33, f=.25); a = MAL('plach').poza((0, .05), (0, .05), (.32, 0, 0), (.10, 0, 0), loc=(0, .6, .14), rz=0)
    for q, x, y, r_, e in zip(DETI, (-3.1, -1.5, 1.6, 3.2), (2.9, 4.2, 4.1, 2.8), (.75, .35, -.35, -.75), (0, 1, 2, 3)): Rb(q['k'], koz=q.get('koz', (255, 204, 153)), kof=q['kof'], vol=q['vol'], volc=q['volc'], emo='joy', m=1., r=1.0).poza((-1.5, .0) if e % 2 else (-.4, .5), (-.4, .6) if e % 2 else (-1.5, .0), (-.18, 0, .1 * (-1) ** e), loc=(x, y, .14), rz=r_)
    return s
def sc5():
    s, c = dvor(); kam(c, (-2.2, -9.6, 1.5), (.9, 5, 6.2), foc=15, lens=23, f=.3); b = BOSS('boss', 1.).poza((0, .30), (-1.25, .25), (.15, 0, 0), loc=(.9, 7.5, .14), rz=-.10); b.urov('УР. 500', 1., z=5.9, c=(240, 50, 50), k=2.1); put(sq(.9, .9, .9, 1, 1), mat('myach', (250, 250, 250), .4), (4.85, 3.9, 6.9)); [put(sq(.30, .30, .30, 1, 1), mat('mch2', (40, 40, 60), .4), (4.85 + .68 * x, 3.9 - .58, 6.9 + .68 * z)) for x, z in ((0, 0), (.9, .5), (-.9, .4), (.3, -.95), (-.5, -.8))]
    for q, x, r_ in zip(DETI[:2], (-2.6, 3.0), (2.7, -2.8)): Rb(q['k'], koz=q.get('koz'), kof=q['kof'], vol=q['vol'], volc=q['volc'], emo='strah', r=1.0).poza((-2.7, .3), (-2.7, .3), loc=(x, .6, .14), rz=r_)
    MAL('strah').poza((-2.6, .3), (-2.6, .3), loc=(0, .2, .14), rz=3.0); return s
def sc6():
    s, c = dvor(); kam(c, (1.6, -11.0, 2.6), (.2, 3, 4.6), foc=12, lens=26, f=.3, kren=.05); BOSS('boss', 1.).poza((0, .5), (0, .5), (.1, 0, 0), (.22, 0, 0), loc=(2.6, 10, .14), rz=-.25).urov('УР. 500', 1., z=5.9, c=(240, 50, 50), k=2.0)
    for q, (x, y, z), ro, L in zip(MAMY, ((-2.7, 2.2, 3.7), (.2, 1.2, 1.2), (-.6, 3.4, 6.3)), ((.9, -.6, .5), (-1.1, .3, .4), (.4, 1.9, .3)), ('УР. 80', 'УР. 90', 'УР. 85')): a = Rb(q['k'], koz=q.get('koz', (255, 210, 170)), kof=q['kof'], sht=q['kof'], vol=q['vol'], volc=q['volc'], emo='shok', m=1., rukav=.4, plat=q['plat'], tapki=(240, 90, 90), r=1.05).poza((-2.4, .7), (-2., .9), loc=(x, y, z), rz=ro, nL=-.6, nR=.4)
    O_ = mat('pyl', (246, 250, 255), .9, e=.25); [put(sq(.5 + .5 * rnd(i), .4, .4 + .3 * rnd(i * 3), 1, 1), O_, (-3.4 + 6 * rnd(i * 5), 5 - 3 * rnd(i * 7), .5 + 6 * rnd(i * 11))) for i in range(9)]; return s
def sc7():
    s, c = dvor(); kam(c, (-1.6, -6.6, 1.9), (.1, 3, 3.6), foc=8.0, lens=30, f=.2); MAMA('ok').poza((0, .08), (0, .08), loc=(0, 1.6, .14), rz=-.12, nL=.25, nR=-.25).urov('УР. 1', 1., z=5.6)
    for q, x, y, r_ in zip(MAMY, (-3.4, 3.1, -2.3), (4.4, 4.2, 7.0), (.3, -.5, .2)): Rb(q['k'], koz=q.get('koz', (255, 210, 170)), kof=q['kof'], sht=q['kof'], vol=q['vol'], volc=q['volc'], emo='plach', rukav=.4, plat=q['plat'], tapki=(240, 90, 90)).poza(loc=(x, y, .5), rz=(-1.45, 0, r_ + 2))
    return s
def sc8():
    s, c = nachalo(((60, 20, 90), (250, 120, 60)), .55); ulica(); svet((-4, 12, 9), (0, 1, 4), 5200, 5, (1, .55, .2)); svet((5, 9, 5), (0, 1, 4), 2600, 4, (1, .3, .5)); svet((-2, -8, 6), (0, 1, 4), 560, 4, (1, .9, .8)); kam(c, (1.5, -8.8, 2.3), (0, 1.4, 4.2), foc=9.8, lens=31, f=.18, kren=.06); a = MAMA('zlo').poza((0, .45), (0, .45), (.16, 0, 0), loc=(0, 1.6, .9), rz=.15); a.urov('999999+', 1., z=5.75, c=(255, 190, 40), k=1.25); Z = mat('zar', (255, 214, 90), .4, e=6.); B = mat('kam', (120, 110, 130), .8)
    for i in range(26): an = rnd(i) * 2 * pi; ra = 2. + 2.6 * rnd(i * 3); put(sq(.05 + .05 * rnd(i * 5), .05, .12 + .2 * rnd(i * 7), 1, 1), Z, (ra * math.cos(an), 1.8 + ra * math.sin(an) * .6, .4 + 7 * rnd(i * 11)))
    for i in range(9): an = i * .7; box(B, 3. * math.cos(an), 1.8 + 2. * math.sin(an), .8 + 2.6 * rnd(i * 13), .22, .2, .18, rot=(rnd(i) * 3, rnd(i * 2) * 3, 0), bev=.05)
    [put(sq(1.9 + .5 * i, 1.9 + .5 * i, .035, .4, 1), mat('kol', (255, 180, 60), .4, e=3.), (0, 1.6, .25 + .5 * i)) for i in range(2)]; return s
def sc9():
    s, c = dvor(); kam(c, (-2.0, -9.0, 1.6), (.7, 3, 5.6), foc=10, lens=24, f=.35, kren=-.07); a = MAMA('zlo', 1.).poza((0, .4), (-2.5, .25), (-.1, 0, 0), (.15, 0, 0), .5, -.5, loc=(-1.0, 1.2, .14), rz=.5); T = pus(a.ru[1], (0, -.10, -1.95)); put(sq(.34, .78, .15, .6, .8), mat('tpk', (120, 190, 250), .8, bump=14), (0, -.35, 0), par=T); put(sq(.36, .38, .26, .8, .9), mat('tpk'), (0, -.72, .10), par=T); put(sq(.13, .13, .13, 1, 1), mat('pmk', (255, 255, 255), .9, bump=20), (0, -1.0, .34), par=T)
    b = BOSS('shok', 1., r=1.15).poza((-2.4, .8), (-2., .9), loc=(3.2, 12, 11.2), rz=(.7, .9, .4), nL=-.5, nR=.5); [put(sq(.55 - .05 * i, .5, .5 - .05 * i, 1, 1), mat('dym', (255, 255, 255), .9, e=.3), (3.0 - i * .55, 11.2 - i * .9, 10.2 - i * 1.25)) for i in range(7)]; return s
def sc10():
    s, c = hall(); kam(c, (.5, -13.2, 3.7), (.2, 0, 3.2), lens=33, f=.3); b = MAMA('hitro').poza((0, .78), (-1.45, .05), (.18, 0, 0), loc=(1.5, .6, 0), rz=-.75); b.urov('УР. 1', 1., z=5.55); a = MAL('strah').poza((0, .15), (0, .15), (-.10, 0, .1), loc=(-1.5, -.5, 0), rz=.65); a.urov('Я', .04, z=6.0, c=(240, 60, 60), k=.8); return s
def sc11():   # Тимур машет из окна
    s, c = nachalo(((196, 228, 255), (74, 156, 246)), .85); svet((-9, -10, 18), (0, 2, 0), 4.0, .035, (1, .94, .84), 'SUN'); box(mat('fas', (250, 204, 110), .85, bump=4), 0, 3, 4, 12, .5, 9, bev=0); [box(mat('shv', (232, 184, 92), .9), 0, 2.49, -4 + i * 1.3, 12, .01, .03, bev=0) for i in range(14)]
    W = mat('rm', (255, 252, 246), .5); box(mat('tem', (70, 60, 90), .9), 0, 2.6, 3.9, 2.5, .2, 2.4, bev=0); [box(W, x, 2.4, z, a, .16, b) for x, z, a, b in ((0, 6.35, 2.75, .18), (0, 1.5, 2.95, .20), (-2.6, 3.9, .18, 2.5), (2.6, 3.9, .18, 2.5))]; box(mat('sill', (255, 252, 246), .5), 0, 2.0, 1.32, 3.1, .5, .12); [put(sq(.24, .22, .26, .6, .8), mat('gor', (220, 110, 70), .8), (x, 1.8, 1.7)) or put(sq(.34, .3, .32, 1, 1), mat('tsv' + str(x), cv_, .7, bump=5), (x, 1.8, 2.15)) for x, cv_ in ((-2.2, (240, 90, 130)), (2.25, (255, 200, 70)))]; [box(mat('zan', (120, 190, 230), .8), d * 2.05, 2.36, 4.0, .42, .06, 2.3, bev=.05) for d in (-1, 1)]
    kam(c, (1.3, -8.6, 2.2), (0, 2, 3.75), lens=36, f=.3); a = Rb('tim', koz=(246, 200, 160), kof=(110, 200, 120), vol='kepka', volc=(240, 120, 50), emo='plach', r=1.0).poza((-.1, .05), (-.15, 2.55), (.05, 0, .12), loc=(-.15, 2.55, -.35)); return s
def sc12(): s, c = dvor(); kam(c, (1.8, -8.6, 2.2), (.1, 2, 3.0), foc=9.5, lens=30, f=.25); MAL('joy', 1.).poza((-2.7, .25), (-2.5, .35), (-.12, 0, .05), nL=-.7, nR=.6, loc=(0, 1.2, .9), rz=.25); return s
def sc13():
    s, c = dvor(); kam(c, (-.8, -5.5, 6.2), (.6, 7, 11.4), foc=12, lens=34, f=.3, kren=-.04); b = BOSS('boss', 1.).poza((0, .30), (-1.35, .2), (.20, 0, .06), loc=(.6, 7.5, .14), rz=-.05); return s
def sc14():
    s, c = dvor(); kam(c, (-1.4, -9.4, 1.9), (.1, 3, 3.9), foc=10.5, lens=28, f=.25)
    for q, (x, y, rz), n, e in zip(MAMY, ((-2.5, 2.6, .25), (.1, 1.2, 0), (2.7, 2.6, -.25)), ('УР. 80', 'УР. 90', 'УР. 85'), (0, 1, 2)): a = Rb(q['k'], koz=q.get('koz', (255, 210, 170)), kof=q['kof'], sht=q['kof'], vol=q['vol'], volc=q['volc'], emo='zlo', m=.3 * (e == 1), rukav=.4, plat=q['plat'], fart=(255, 246, 226), tapki=(240, 90, 90), r=1.05).poza((0, .8) if e != 1 else (-1.3, .1), (0, .8), (.06, 0, 0), loc=(x, y, .14), rz=rz, nL=.2, nR=-.2); a.urov(n, 1., z=5.75 if q['vol'] == 'dlin' else 6.2, k=.85)
    return s
def sc15(): s, c = dvor(); kam(c, (.8, -5.2, 6.4), (.5, 7, 11.6), foc=12, lens=34, f=.3, kren=.05); BOSS('joy', 1.).poza((0, .55), (0, .55), (-.30, 0, -.08), loc=(.6, 7.5, .14), rz=.08); return s
def krup(n, hp, c_):
    s, c = nachalo(((150, 90, 150), (90, 110, 210)), .7); ulica(); svet((-4, 12, 9), (0, 1, 4), 2600, 5, (1, .65, .4)); svet((-3, -8, 7), (0, 1, 4), 900, 4, (1, .93, .86)); kam(c, (.7, -6.0, 4.2), (0, 1.5, 5.05), foc=6.9, lens=35, f=.2, kren=.03); a = MAMA('zlo').poza((0, .2), (0, .2), (.10, 0, 0), loc=(0, 1.6, .14), rz=.08); a.urov(n, 1., z=5.75, c=c_, k=1.15); return s
def sc16(): return krup('100', 1., (255, 214, 70))
def sc17(): return krup('1 000', 1., (255, 150, 50))
def sc18(): return krup('1 000 000', 1., (255, 70, 70))
def sc19():   # босс вверх ногами в фонтане соседнего города
    s, c = nachalo(((196, 228, 255), (74, 156, 246)), .85); ulica(); svet((-9, -10, 18), (0, 2, 0), 4.2, .035, (1, .94, .84), 'SUN'); kam(c, (1.4, -11.5, 4.4), (0, 2, 3.5), foc=13.5, lens=31, f=.3); K_ = mat('kmn', (206, 200, 196), .7, bump=6); put(sq(3.1, 3.1, .62, .25, 1), K_, (0, 2.6, .6)); put(sq(2.75, 2.75, .10, .3, 1), mat('voda', (70, 180, 240), .05, .1), (0, 2.6, 1.20)); BOSS('shok', 1., r=1.15).poza((0, .9), (0, .9), loc=(0, 2.6, 7.6), rz=(pi, 0, .3), nL=-.45, nR=.5)
    for i in range(12): a = i * .52; put(sq(.10, .10, .20, 1, 1), mat('kap', (150, 215, 250), .05), (1.9 * math.cos(a), 2.6 + 1.9 * math.sin(a), 1.7 + .9 * rnd(i)))
    box(mat('stlb', (120, 120, 130), .5), -3.2, .6, 1.6, .09, .09, 1.6); box(mat('znk', (40, 120, 220), .5), -3.0, .45, 3.5, 1.45, .07, .62); [tekst(a, .40, mat('tb2', (255, 255, 255), .5, e=.3), None, (-3.0, .36, z), ex=.01) for a, z in (('СОСЕДНИЙ', 3.72), ('ГОРОД', 3.24))]; return s
def sc20():   # мама и сын вечером
    s, c = nachalo(((255, 214, 170), (255, 150, 110)), .6); ulica(); svet((7, 14, 7), (0, 1, 3), 3.0, .06, (1, .66, .38), 'SUN'); svet((-4, -8, 6), (0, 1, 3), 700, 5, (1, .88, .8)); kam(c, (-.4, -9.6, 3.2), (0, 1, 3.2), foc=10.6, lens=33, f=.16); MAL('ok').poza((0, .1), (0, .1), (-.16, 0, 0), loc=(-1.45, 1.0, .14), rz=.85); MAMA('joy').poza((-.95, .15), (0, .15), (.20, 0, 0), (.10, 0, 0), loc=(1.5, 1.2, .14), rz=-.95); return s
if __name__ == '__main__':
    import time; os.makedirs('out/k', exist_ok=True)
    for n in sys.argv[1:]: t0 = time.time(); s = globals()['sc' + n](); s.render.filepath = os.path.abspath(f'out/k/{int(n):02d}.png'); bpy.ops.render.render(write_still=True); print(n, round(time.time() - t0, 1), 'с', flush=True)
