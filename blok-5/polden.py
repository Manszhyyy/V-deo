"""Карта «Полдень»: дома по плану plan_solnce.py. python polden.py <папка ph> <выход.png> <камера> [W H SM]"""
from stroy import *; import plan_solnce as PL
G, CW, CH = PL.G, PL.W, PL.H; KL = 2; wx = lambda c: (c - CW / 2) * KL; wy = lambda r: (CH / 2 - r) * KL; VN = -3.0
KM = [((20.6, 22.6, 1.65), (18.3, 14, 2.7), 82), ((26.0, 24.2, VN + 1.65), (26.0, 12, VN + 2.2), 80), ((22.2, 16.6, 1.65), (33, 16.0, 1.5), 80), ((11.5, 12.6, 1.65), (4.4, 7.2, 1.2), 82), ((4.9, 22.4, 1.65), (3.2, 12, .9), 80), ((9.9, 25.3, 1.65), (9.9, 16, 1.5), 80), ((31.4, 14.6, 1.65), (34.6, 7.0, 1.2), 82), ((20, 41, 92), (20, 17.3, 0), 40), ((20.0, 7.6, 1.62), (19.6, 18, 1.3), 74)]
import time; T0 = time.time(); KP, KQ, KF = KM[KAM]; RAD = 999 if KAM == 7 else {0: 17, 5: 9, 4: 15}.get(KAM, 13)
bl = lambda c, r: math.dist((c, r), KP[:2]) < RAD or math.dist((c, r), ((KP[0] + KQ[0]) / 2, (KP[1] + KQ[1]) / 2)) < RAD
at = lambda c, r: G[r][c] if 0 <= r < CH and 0 <= c < CW else '#'
STN = '#aw'; stena = lambda c, r: at(c, r) in STN; h01 = lambda *a: random.Random(hash(a) & 0xffffffff).random()
und = lambda c, r: 25 <= c <= 26 and 13 <= r <= 26; yama = lambda c, r: 2 <= c <= 4 and 15 <= r <= 18; lest = lambda c, r: 22 <= c <= 24 and 21 <= r <= 22
CHIST = 1   # чистый вид: ровные стены, у каждого места свой цвет
import os; PUST = int(os.environ.get('PUST', 1))   # пустыня: песок, жёлтый камень, пальмы
if PUST: import stroy; TX['zem'] = ('sand_01', 2.6, (1.5, 1.25, .92))
def zona(c, r, i, n):   # цвет стены и полосы внизу
    if PUST:
        if i: return ((.90, .76, .56), (.50, .24, .13)) if c < 13 else ((.92, .84, .68), (.40, .44, .40))
        if n: return (.84, .70, .50), (.56, .42, .27)
        if c >= 26 and r <= 17: return (.95, .82, .60), (.44, .47, .42)
        if c <= 13 and r <= 13: return (.95, .78, .53), (.68, .43, .24)
        return (.96, .80, .56), (.74, .52, .32)
    if i: return ((.88, .66, .54), (.46, .13, .10)) if c < 13 else ((.92, .92, .90), (.26, .52, .66))
    if n: return (.84, .82, .75), (.36, .48, .39)
    if r <= 4 and 8 <= c <= 31: return (.93, .90, .83), (.40, .48, .54)
    if c <= 13 and r <= 13: return (.94, .84, .68), (.66, .44, .28)
    if c >= 26 and r <= 17: return (.95, .93, .88), (.34, .57, .66)
    if r >= 28: return (.92, .78, .58), (.62, .40, .26)
    if c <= 7: return (.93, .85, .71), (.42, .52, .40)
    return (.95, .88, .76), (.62, .38, .26)
# ---------- стороны стен ----------
RUN = []
for v, (dc, dr), a in ((0, (0, 1), 0), (0, (0, -1), 180), (1, (1, 0), 90), (1, (-1, 0), -90)):
    for p in range(CH if not v else CW):
        q, N = 0, CW if not v else CH
        while q < N:
            f = lambda t: (t, p) if not v else (p, t); k = lambda t: t < N and stena(*f(t)) and 0 <= f(t)[1] + dr < CH and 0 <= f(t)[0] + dc < CW and not stena(f(t)[0] + dc, f(t)[1] + dr) and (at(f(t)[0] + dc, f(t)[1] + dr) == 'i', und(f(t)[0] + dc, f(t)[1] + dr) or lest(f(t)[0] + dc, f(t)[1] + dr))
            k0 = k(q)
            if not k0: q += 1; continue
            e = q
            while e < N and k(e) == k0: e += 1
            RUN.append(dict(v=v, d=(dc, dr), a=a, p=p, q0=q, q1=e, i=k0[0], n=k0[1])); q = e
bash = lambda R_: any(16 <= c <= 19 and 15 <= r <= 18 for c, r in [((R_['q0'], R_['p']) if not R_['v'] else (R_['p'], R_['q0']))]) and R_['q1'] - R_['q0'] == 2
# высота: стороны, что встречаются на внешнем углу, одной высоты
par = list(range(len(RUN)))
def nai(i):
    while par[i] != i: i = par[i]
    return i
ug = {}
for n, R_ in enumerate(RUN):
    for e in (0, 1):
        t = R_['q0'] if not e else R_['q1'] - 1; c, r = (t, R_['p']) if not R_['v'] else (R_['p'], t); s_ = 1 if e else -1; nb = (c + s_, r) if not R_['v'] else (c, r + s_); R_['u%d' % e] = not stena(*nb)
        if R_['u%d' % e]: k = (c, r, (nb[0] - c + R_['d'][0], nb[1] - r + R_['d'][1])); ug.setdefault(k, []).append(n)
for L_ in ug.values(): [par.__setitem__(nai(a), nai(L_[0])) for a in L_]
HH = {}; CV = {}
for n in range(len(RUN)): k = nai(n); HH[n] = [5.4, 6.0, 6.6, 7.2, 6.2][int(h01(k, 1) * 5)]; CV[n] = int(h01(k, 2) * 5)
BL, SR, TR, ZL = (.35, .62, .66), (.55, .45, .36), (.62, .36, .26), (.42, .54, .38)
ST = [mt('sht'), mt('kam'), mt('sh2'), mt('sht', (1., .93, .84)), mt('kam')]; vys = {}
for n, R_ in enumerate(RUN):
    c0, c1 = R_['q0'], R_['q1']; p = R_['p']; a = R_['a']; L = (c1 - c0) * KL; T_ = bash(R_)
    H = 9.6 if T_ else HH[n]
    for t in range(c0, c1): vys.setdefault((t, p) if not R_['v'] else (p, t), H)
    mc = ((c0 + c1) / 2, p) if not R_['v'] else (p, (c0 + c1) / 2)
    if not any(bl(*((t, p) if not R_['v'] else (p, t))) for t in range(c0, c1)): continue
    x, y = {0: (wx(c0), wy(p + 1)), 180: (wx(c1), wy(p)), 90: (wx(p + 1), wy(c1)), -90: (wx(p), wy(c0))}[a]; u_ = lambda t: ((t - c0) if a in (0, -90) else (c1 - t)) * KL   # клетка → место вдоль стены
    z0 = VN if R_['n'] else 0; w = Sten(x, y, a, L, (3.35 if R_['i'] else H) - z0, mt('sht', (1.05, 1., .95)) if R_['i'] else ST[CV[n]] if not T_ else mt('kam'), .45); w.X = M.Translation((0, 0, z0)) @ w.X; R0 = random.Random(n * 7 + 3); zan = []
    if CHIST and not T_ and (R_['i'] or L > 4 or R0.random() < .6) and not (PUST and not R_['i'] and R0.random() < .30): q = zona(mc[0] + R_['d'][0], mc[1] + R_['d'][1], R_['i'], R_['n']); w.ch = 1; w.m = mt('glad', q[0], q[1], (VN if R_['n'] else 0) + 1.35)
    w.pes = PUST and not R_['i'] and not R_['n']
    for t in range(c0, c1):
        cc = (t, p) if not R_['v'] else (p, t); u = (u_(t) + u_(t + 1)) / 2
        if at(*cc) == 'a': w.proem(u, 1.5, 2.6); zan.append((u - 1.4, u + 1.4))
        if at(*cc) == 'w': w.dy.append(rekP(u, 1.05, 1.5, 1.08)); w.obr(u, 1.05, 1.5, 1.08, 0); w.b(u, .99, .03, .95, .05, .14, mt('svk'), .02); zan.append((u - 1.3, u + 1.3))
    sv = lambda u, q=.95: all(u + q < a_ or u - q > b_ for a_, b_ in zan) and u - q > .25 and u + q < L - .25
    if R_['i']:
        for k in range(int(L / 3.2)):
            u = (k + .5) * L / max(1, int(L / 3.2))
            if sv(u, .8) and not CHIST: w.obr(u, 1.1, .8, 1.1, 1); w.b(u, 1.62, -.02, .36, .48, .03, pr('tma', (.012, .013, .016), .9), 0); zan.append((u - .8, u + .8))
        w.gotovo(cok=1, karn=0, ug=(0, 0), vn=0); continue
    if T_:
        w.okno(2, 3.2 - z0, .7, 1.3, st=0, resh=1); w.okno(2, 5.2, .7, 1.2, st=0); 
        if a == 0: w.dver(2, 1.1, 2.3)
        w.gotovo(poyas=4.75, ug=(1, 1), vn=0); k = mt('svk')
        X = w.t(2, 7.9, .0) @ M.Rotation(pi / 2, 4, 'X'); cyl(X, 1.25, .22, k, 40); cyl(X @ M.Translation((0, 0, .10)), 1.08, .06, pr('cif', (.10, .30, .33), .35), 40); Z = pr('zol', (.75, .52, .20), .35, .8)
        for q in range(12): an = q * pi / 6; box(X @ M.Rotation(an, 4, 'Z') @ M.Translation((0, .90, .145)), .03 if q % 3 else .05, .10, .012, Z, .004)
        box(X @ M.Translation((0, .30, .16)), .035, .36, .012, Z, .004); box(X @ M.Rotation(-pi / 2 * 0 - 2.1, 4, 'Z') @ M.Translation((0, .22, .175)), .045, .27, .012, Z, .004); continue
    if R_['n']: zan.append((-1, 99)) if L < 3 else None
    d0 = 0
    if not R_['n'] and L >= 4 and R0.random() < .55:
        for _ in range(6):
            u = R0.uniform(1.3, L - 1.3)
            if sv(u, 1.05): w.dver(u); zan.append((u - 1.25, u + 1.25)); d0 = 1; break
    step = 2.7; nn = max(1, int(L / step)); cs = (BL, SR, TR, ZL)[int(R0.random() * 4)]
    for k in range(nn):
        u = (k + .5) * L / nn
        if sv(u, .95) and R0.random() < (.28 if w.ch else .8): w.okno(u, 1.15 - z0, .9, 1.3, resh=R0.random() < .6, cv=cs); zan.append((u - 1, u + 1))
    bal = R0.randrange(nn) if R0.random() < .5 and L >= 4 else -1
    for k in range(nn):
        u = (k + .5) * L / nn
        if u > .9 and u < L - .9 and (not w.ch or k == bal or R0.random() < .5): w.okno(u, 3.75 - z0, .9, 1.25, cv=cs, sv=R0.random() < .08, resh=0); (w.balkon(u, 3.5 - z0, 2.3) if k == bal else None)
    if R0.random() < .45 and L > 3: predm('exterior_aircon_unit', w.t(R0.uniform(.8, L - .8), 2.75 - z0, .22), 1.)
    if R_['n'] and L > 5: [prut(w.t(u, 0, .09).translation, w.t(u, H - z0 - .5, .09).translation, .045, zhel()) for u in (L * .33,)]
    w.gotovo(poyas=0 if w.ch else 3.2 - z0, ug=(R_['u0'], R_['u1']) if a in (0, -90) else (R_['u1'], R_['u0']), vn=0)
# ---------- тело домов: чтобы за окнами не было пусто, и крыши ----------
from collections import deque
Q = deque(vys); 
while Q:
    c, r = Q.popleft()
    for dc, dr in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        if 0 <= c + dc < CW and 0 <= r + dr < CH and at(c + dc, r + dr) in '#awi' and (c + dc, r + dr) not in vys: vys[c + dc, r + dr] = vys[c, r]; Q.append((c + dc, r + dr))
tm = pr('tma', (.012, .013, .016), .9)
for r in range(CH):
    for c in range(CW):
        ch = at(c, r)
        if not bl(c, r): continue
        X0_, X1_, Y0_, Y1_ = wx(c), wx(c + 1), wy(r + 1), wy(r); q = .47; otk = lambda a, b: not stena(a, b)
        if ch in '#aw':
            x0, x1, y0, y1 = X0_ + q * otk(c - 1, r), X1_ - q * otk(c + 1, r), Y0_ + q * otk(c, r + 1), Y1_ - q * otk(c, r - 1); H = vys.get((c, r), 6)
            z0 = {'#': VN, 'a': 2.62, 'w': 2.15}[ch]; X = M.Translation(((x0 + x1) / 2, (y0 + y1) / 2, (z0 + H - .3) / 2)); box(X, (x1 - x0) / 2, (y1 - y0) / 2, (H - .3 - z0) / 2, tm, 0); box(M.Translation(((x0 + x1) / 2, (y0 + y1) / 2, H - .27)), (x1 - x0) / 2 + .02, (y1 - y0) / 2 + .02, .04, mt('plit'), 0)
            if ch in 'aw':   # откосы прохода и окна
                v = stena(c - 1, r) and stena(c + 1, r); K = mt('kam'); xm, ym = (X0_ + X1_) / 2, (Y0_ + Y1_) / 2; zt = 2.6 if ch == 'a' else 2.13
                for d in (-1, 1): box(M.Translation((xm + d * .87, ym, zt / 2)), .125, .60, zt / 2, K, 0) if v else box(M.Translation((xm, ym + d * .87, zt / 2)), .60, .125, zt / 2, K, 0)
                box(M.Translation((xm, ym, zt + .03)), .8 if v else .6, .6 if v else .8, .03, mt('der', (.7, .6, .5)), 0); box(M.Translation((xm, ym, .5)), .8 if v else .6, .6 if v else .8, .52, K, 0) if ch == 'w' else None
        if ch == 'i': H = vys.get((c, r), 6); box(T((X0_ + X1_) / 2, (Y0_ + Y1_) / 2, 3.42), 1, 1, .05, mt('der', (.8, .7, .6)), 0); box(T((X0_ + X1_) / 2, (Y0_ + Y1_) / 2, (3.5 + H - .27) / 2), 1, 1, (H - 3.77) / 2, mt('plit'), 0); [box(T((X0_ + X1_) / 2, Y0_ + .5 + k_, 3.27), 1, .08, .10, mt('der', (.62, .5, .4)), .01) for k_ in (0, 1)]; box(T((X0_ + X1_) / 2, (Y0_ + Y1_) / 2, .01), 1, 1, .02, mt('plit'), 0)
        if ch != '#' and not (und(c, r) or yama(c, r) or lest(c, r)): box(T((X0_ + X1_) / 2, (Y0_ + Y1_) / 2, -.1), 1, 1, .1, mt('plit' if ch in 'AB' else 'zem'), 0)
# ---------- андер, шорт-мост, лестницы, яма ----------
k = mt('svk'); uxc = wx(26); box(T(uxc, wy(20.0), VN - .1), 2, 2 * 7.2, .1, mt('zem'), 0)
def lestn(x, y, a, n, sh, zn):   # ступени вниз: край верхней площадки, направление спуска
    X = T(x, y, 0, a)
    for i in range(n): h = (i + 1) * (-zn) / n; box(X @ T((i + .5) * .32, 0, (-h + zn - .2) / 2), .17, sh, (-h - zn + .2) / 2, k, .022, .005)
lestn(uxc, wy(27.0), pi / 2, 15, 1.98, VN); lestn(uxc, wy(12.9), -pi / 2, 15, 1.98, VN); lestn(wx(22.15), wy(22.0), 0, 15, 1.98, VN); box(T(wx(24.7), wy(22), VN - .112), 1.0, 2.1, .1, mt('zem'), 0)
box(T(uxc, wy(17), -.24), 1.99, 1.97, .22, mt('kam'), .02); box(T(uxc, wy(17), -.005), 2.03, 1.97, .02, mt('plit'), 0); [box(T(uxc, wy(17) + q * 1.3, -.50), 2.0, .14, .10, mt('der', (.62, .5, .4)), .02) for q in (-1, 0, 1)]
for d in (-1, 1):   # стенки моста и подпорные стены по краям андера
    w = Sten(uxc - 2.25, wy(17) + d * 2.02 + .18, 0, 4.5, 1.05, mt('kam'), .36, 1); w.gotovo(cok=0, karn=0, ug=(0, 0), vn=0); box(T(uxc + d * 2.17, wy(17), VN / 2 - .03), .22, 2.1, -VN / 2, mt('kam'), 0)

# нижняя тёмка: перекрытие над андером, балки и тусклые лампы
box(T(uxc, wy(21.2), .02), 2.0, 2 * 2.9, .14, mt('plit'), 0); [box(T(uxc, wy(18.5) - i * 1.1, -.24), 2.0, .10, .13, mt('der', (.5, .4, .3)), .015) for i in range(11)]
for e in (18.3, 24.1): box(T(uxc, wy(e), .30), 2.0, .16, .32, mt('kam'), .03)
for r_ in (19.3, 21.2, 23.2):
    if bl(26, r_): l = bpy.data.lights.new('l', 'POINT'); l.energy = 55; l.color = (1, .66, .34); l.shadow_soft_size = .08; o = bpy.data.objects.new('l', l); s.collection.objects.link(o); o.location = (uxc + 1.55, wy(r_), -.75); cyl(T(uxc + 1.7, wy(r_), -.75), .09, .22, pr('lam2', (1, .62, .28), .5, 0, 6), 14)
# ворота с кнопкой в выходе из андера
Z = zhel(); gx = wx(24.45); [prut((gx, wy(21.05) - i * .24, VN + .02), (gx, wy(21.05) - i * .24, VN + 2.75), .016, Z) for i in range(8)]; [prut((gx, wy(21.0), VN + z), (gx, wy(21.95), VN + z), .024, Z) for z in (.15, 1.4, 2.7)]; box(T(gx, wy(22), VN + 2.95), .10, 2.0, .16, mt('der', (.7, .6, .5)), .02); [box(T(gx, wy(21) + .02 - q * 1.95 * 2 + (.0), VN + 1.45), .12, .10, 1.45, mt('kam'), .02) for q in (0, 1)]; cyl(T(gx + .5, wy(22.9), VN + 1.25) @ M.Rotation(pi / 2, 4, 'X'), .09, .08, pr('kn', (.05, .7, .15), .4, 0, 2.5), 20)
# яма
yx, yy = wx(3.5), wy(17); box(T(yx, yy, -1.3), 3.0, 4.0, .1, mt('zem'), 0); [box(T(yx, yy + d * 4.08, -.66), 3.0, .12, .62, mt('kam'), 0) for d in (-1, 1)]; box(T(yx - 3.06, yy, -.68), .12, 4.1, .62, mt('kam'), 0); box(T(yx + 3.05, yy, -.55), .14, 4.1, .66, mt('kam'), .02); box(T(yx + 3.05, yy, .13), .2, 4.15, .05, k, .02)
for d in (-1, 1): [box(T(yx, yy + d * (4.0 - i * .34 - .17), -.2 - i * .2 - .5), 1.5, .18, .5, k, .022, .005) for i in range(5)]
# ---------- предметы ----------
for r in range(CH):
    for c in range(CW):
        ch = at(c, r); x, y = wx(c + .5), wy(r + .5)
        if not bl(c, r): continue
        z = VN if und(c, r) else 0
        if ch == 'c': yasch(x, y, z, rr.choice((0, pi / 2)) + rr.uniform(-.1, .1))
        if ch == 'b': predm('wine_barrel_01', T(x, y, z, rr.uniform(0, 6)), 1.35); (predm('wine_barrel_01', T(x + .75, y + .3, z, 2), 1.2) if rr.random() < .5 and not stena(c + 1, r) else None)
        if ch == 'C' and at(c - 1, r) != 'C' and at(c, r - 1) != 'C': yasch(x + 1.0, y - 1.0, 0, .05); yasch(x + .1, y - 1.1, 0, 1.6) if 0 else None; yasch(x + 1.0, y - 1.0, 1.26, 1.62); yasch(x + 1.0, y + .55, 0, 1.55)
        if ch == 'p': [predm('potted_plant_02', T(x + a_, y + b_, 0, rr.uniform(0, 6)), q) for a_, b_, q in ((0, 0, 1.9), (.9, .3, 1.3), (.2, -.9, 1.2))]
        if ch == 'h' and at(c - 1, r) != 'h': w = Sten(x - 1, y - .2, 0, 4, 1.1, mt('kam'), .45, 1); w.gotovo(cok=0, karn=0, ug=(0, 0), vn=0)
# башня: верх с колоколом и купол
if bl(18, 17):
    X = T(wx(18), wy(17), 9.7); box(X @ T(0, 0, .1), 2.3, 2.3, .14, k, .03)
    for dx in (-1, 1):
        for dy in (-1, 1): box(X @ T(dx * 1.45, dy * 1.45, 1.35), .28, .28, 1.15, mt('kam'), .03)
    box(X @ T(0, 0, 2.6), 2.0, 2.0, .14, k, .03); bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=40, v_segments=20, radius=1.7); bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0), plane_no=(0, 0, 1), clear_inner=True); [setattr(f, 'smooth', True) for f in bm.faces]; me = bpy.data.meshes.new('kup'); bm.to_mesh(me); bm.free(); obj(me, pr('kupol', (.05, .23, .26), .35), X @ T(0, 0, 2.74)); prut(X @ V((0, 0, 4.4)), X @ V((0, 0, 5.5)), .035, pr('zol', (.75, .52, .20), .35, .8)); bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=24, radius1=.55, radius2=.2, depth=.8); me = bpy.data.meshes.new('kol'); bm.to_mesh(me); bm.free(); obj(me, pr('zol', (.75, .52, .20), .35, .8), X @ T(0, 0, 1.75))
# ткань над улицами: (клетки двух краёв, высота, цвет)
for c0, r0, c1, r1, z, a_, b_ in ((17, 24.3, 22, 26.2, 4.6, (.55, .47, .34), (.48, .16, .10)), (25, 19.0, 27, 21.0, 3.1, *(((.52, .33, .16),) * 2 if PUST else ((.10, .26, .28),) * 2)), (2, 19.6, 7, 21.4, 4.2, (.55, .47, .34), (.55, .47, .34)), (30, 14.4, 36, 16.0, 4.3, (.48, .16, .10), (.60, .52, .40)), (13, 12.1, 17, 13.9, 4.0, (.55, .42, .25), (.42, .16, .08))):
    if bl((c0 + c1) / 2, (r0 + r1) / 2): polotno([(wx(c0) + .1, wy(r0), z), (wx(c1) - .1, wy(r0), z + .3), (wx(c1) - .1, wy(r1), z + .2), (wx(c0) + .1, wy(r1), z - .1)], a_, b_, 12, .45)
# стрелки, провода, мостик, мебель
def znak(c, r, z, a, t, vp):   # надпись на стене: буква и стрелка; a — куда смотрит стена
    X = M.Translation((wx(c), wy(r), z)) @ M.Rotation(math.radians(a), 4, 'Z') @ M.Rotation(pi / 2, 4, 'X') @ M.Translation((0, 0, .012)); K = pr('krasn', (.50, .05, .035), .85); cu = bpy.data.curves.new('t', 'FONT'); cu.body = t; cu.size = 1.0; cu.align_x = cu.align_y = 'CENTER'; cu.font = bpy.data.fonts.load('igra/rubik.ttf', check_existing=True); cu.materials.append(K); o = bpy.data.objects.new('t', cu); s.collection.objects.link(o); o.matrix_world = X @ M.Translation((-vp * .75, 0, 0))
    bm = bmesh.new(); bm.faces.new([bm.verts.new((vp * x + vp * .35, y, 0)) for x, y in ((-.5, .07), (.15, .07), (.15, .24), (.6, 0), (.15, -.24), (.15, -.07), (-.5, -.07))]); me = bpy.data.meshes.new('s'); bm.to_mesh(me); bm.free(); obj(me, K, X)
for c, r, z, a, t, vp in ((17.0, 25.6, 1.9, 90, 'A', -1), (22.0, 25.4, 1.9, -90, 'Б', 1), (13.5, 28.0, 1.9, 0, 'A', -1), (23.3, 28.0, 1.9, 0, 'Б', 1), (22.0, 19.6, 1.9, -90, 'Б', -1), (27.0, 23.0, VN + 1.9, -90, 'Б', -1)):
    if bl(c, r): znak(c, r, z, a, t, vp)
def provod(c0, r0, z0_, c1, r1, z1, pr_=.7, n=12):
    P = [(wx(c0 + (c1 - c0) * i / n), wy(r0 + (r1 - r0) * i / n), z0_ + (z1 - z0_) * i / n - pr_ * sin(pi * i / n)) for i in range(n + 1)]; [prut(a_, b_, .011, zhel()) for a_, b_ in zip(P, P[1:])]
for q in ((17, 24.6, 5.2, 22, 21.4, 5.0), (17, 25, 5.0, 22, 24.2, 5.4), (15, 18, 5.0, 22, 14, 5.2), (18, 15.9, 6.4, 17, 10.5, 5.2), (22, 12, 5.1, 17, 11.2, 4.9), (25, 24, 4.2, 27, 21.5, 4.6), (2, 21, 5.0, 7, 23, 5.3), (24, 28, 5.0, 12, 28, 5.2), (28, 6, 5.0, 38, 9, 5.2)):
    if bl((q[0] + q[3]) / 2, (q[1] + q[4]) / 2): provod(*q)
if bl(19.5, 23.5):   # деревянный мостик между домами (только украшение)
    D = mt('der', (.72, .6, .5)); y0 = wy(23.5); [box(T(wx(18) + .12 + i * .25, y0, 3.9), .115, .75, .03, D, .006) for i in range(24)]; [box(T(wx(19.5), y0 + q * .62, 3.78), 3.0, .07, .10, D, .01) for q in (-1, 1)]
    for q in (-1, 1): [box(T(wx(18) + .1 + i * 1.16, y0 + q * .72, 4.4), .04, .04, .5, D, .008) for i in range(6)]; [box(T(wx(19.5), y0 + q * .72, z), 3.0, .03, .05, D, .008) for z in (4.45, 4.88)]
def kover(x, y, a, L_, W_2, c1, c2, c3):
    X = T(x, y, .035, a); box(X, L_, W_2, .008, pr(('kv', c1), c1, .95), 0)
    for k_, c in ((.90, c2), (.84, c1), (.62, c3), (.56, c1)): box(X @ T(0, 0, .0095 + (1 - k_) * .004), L_ * k_ if k_ > .7 else L_ * k_ * .9, W_2 * (k_ - (.06 if k_ > .7 else .15)), .0006, pr(('kv', c), c, .95), 0)
    [box(X @ T(i * L_ * .28, 0, .0125) @ M.Rotation(pi / 4, 4, 'Z'), .17, .17, .0006, pr(('kv', c2), c2, .95), 0) for i in (-1, 0, 1)]
if bl(10, 20):
    RD, GD, BL_ = (.22, .025, .025), (.55, .38, .16), (.05, .09, .18); kover(wx(10), wy(22.6), pi / 2, 2.4, 1.3, RD, GD, BL_); kover(wx(9.6), wy(18.6), 0, 1.9, 1.2, BL_, GD, RD)
    X0h, X1h = wx(8), wx(12)
    for n_, x, y, a, q in (('Sofa_01', X0h + .62, wy(22.9), pi / 2, 1.15), ('ArmChair_01', X0h + .9, wy(21.6), pi / 2 - .5, 1.1), ('CoffeeTable_01', X0h + 1.9, wy(22.9), pi / 2, 1.0), ('wooden_bookshelf_worn', X1h - .40, wy(19.4), -pi / 2, 1.1), ('Shelf_01', X1h - .35, wy(18.0), -pi / 2, 1.1), ('WoodenTable_02', X0h + 1.0, wy(19.0), pi / 2, 1.1), ('potted_plant_02', X0h + .5, wy(17.2), 0, 1.2), ('ArmChair_01', X1h - 1.6, wy(17.0), 2.6, 1.1)): predm(n_, T(x, y, .03, a), q)
    predm('Television_01', T(X0h + 1.0, wy(19.0), .86, pi / 2 - .2), 1.0)
if PUST:
    for c, r, h, a in ((3.2, 5.7, 7.2, .4), (23.6, 30.9, 6.4, 2.6), (36.9, 5.8, 7.0, 2.2), (15.5, 19.9, 6.0, 1.0), (12.2, 30.6, 7.4, .2), (35.6, 17.4, 6.2, 2.8), (24.6, 1.6, 6.6, 3.6)):
        if bl(c, r): palma(wx(c), wy(r), 0, h, a)
    D = mt('der', (.95, .78, .58))
    if bl(5, 27.9): vorota(T(wx(3) + .15, wy(27.95), 0), 3.4, 3.3, 1.25, D); vorota(T(wx(7) - .15, wy(27.95), 0), -3.4, 3.3, -1.35, D); box(T(wx(5), wy(27.95), 3.62), 4.1, .18, .22, mt('der', (.7, .55, .4)), .03)
    if bl(8.1, 3.5): vorota(T(wx(8.02), wy(2.1), 0), 2.6, 3.0, -pi / 2 - .12, D)
# пленты: на Б колодец, на А рынок
if bl(33, 10): kolodec(T(wx(35.2), wy(8.2), 0, .5))
if bl(5, 9):
    for c, r, a, c1, c2 in ((2.9, 8.2, -pi / 2 * -1, (.42, .10, .05), (.62, .52, .36)), (2.9, 10.3, pi / 2, (.50, .33, .12), (.62, .52, .36)), (7.4, 5.7, 0, (.16, .26, .24), (.62, .52, .36)), (10.0, 5.7, 0, (.42, .10, .05), (.62, .52, .36))): prilavok(T(wx(c), wy(r), 0, a), c1, c2)
# знак точки
for t, (c, r) in (('A', (6.5, 9)), ('B', (33.5, 9))):
    if bl(c, r): cu = bpy.data.curves.new('t', 'FONT'); cu.body = {'A': 'A', 'B': 'Б'}[t]; cu.size = 3.2; cu.align_x = cu.align_y = 'CENTER'; cu.font = bpy.data.fonts.load('//' if 0 else __file__.rsplit('/', 1)[0] + '/igra/rubik.ttf') if '/' in __file__ else bpy.data.fonts.load('igra/rubik.ttf'); o = bpy.data.objects.new('t', cu); s.collection.objects.link(o); cu.materials.append(pr('kraska', (.62, .22, .04), .9)); o.location = (wx(c), wy(r + .3), .012)
if KAM == 5 or 1:   # свет внутри дома и комнаты
    for c, r in ((10, 18.5), (10, 23.5), (20, 7.5)):
        if bl(c, r): l = bpy.data.lights.new('l', 'POINT'); l.energy = 420 if c > 12 else 110; l.color = (1, .78, .5); l.shadow_soft_size = .15; o = bpy.data.objects.new('l', l); s.collection.objects.link(o); o.location = (wx(c), wy(r), 2.75); cyl(T(wx(c), wy(r), 2.95), .16, .10, pr('lam', (1, .8, .5), .5, 0, 3), 16); prut((wx(c), wy(r), 3.0), (wx(c), wy(r), 3.35), .01, zhel())
print('сборка', round(time.time() - T0, 1), 'с', flush=True)
snimok((wx(KP[0]), wy(KP[1]), KP[2]), (wx(KQ[0]), wy(KQ[1]), KQ[2]), KF)
if KAM == 7:
    from bpy_extras.object_utils import world_to_camera_view as wc
    for t, c, r, z in (('Старт защиты', 20, 2.5, 0), ('Старт атаки', 20, 29.8, 0), ('Точка А', 6.5, 9, 0), ('Точка Б', 33.5, 9, 0), ('Мид', 19.8, 13.6, 0), ('Башня', 18, 19, 0), ('Окно снайпера', 19.6, 7.4, 6), ('Лонг', 4.6, 24.6, 0), ('Яма', 3.5, 16.8, 0), ('Верхняя тёмка', 10, 20.5, 6), ('Нижняя тёмка', 26, 21.6, 0), ('Шорт', 26.2, 17, 1)): v = wc(s, s.camera, V((wx(c), wy(r), z))); print('ЯРЛЫК', t.replace(' ', '_'), round(v.x, 4), round(1 - v.y, 4))
