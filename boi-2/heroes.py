"""Снеговик и Пряник: лепка (SDF → сетка) и скелет. Движения боя — отдельно, в fight.py.
python heroes.py OUT_DIR PYLIB  → mesh.json + mesh.bin.  Поза покоя: руки вниз-в стороны, лицо по +z, левая сторона +x."""
import json, sys, numpy as np
OUT, LIB = sys.argv[1:3]; sys.path.append(LIB); from skimage.measure import marching_cubes
nz = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-20); A = lambda *v: np.array(v, float); ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))
BLOB, off = [], 0
def put(a, t):
    global off
    a = np.ascontiguousarray(a, t); BLOB.append(a.tobytes()); r = [off, a.size]; off += a.nbytes; p = (-off) % 4; BLOB.append(b'\0' * p); off += p; return r
# ---------------- тела: каждое возвращает расстояние; b — кость
def ell(c, r, b, R=None): c, r = A(*c), A(*r); return ('e', c, r, b, R)
def cap(a, c, ra, rc, b): return ('c', A(*a), A(*c), ra, rc, b)
def sd(p, X):
    if p[0] == 'e':
        q = X - p[1]; q = q @ p[4] if p[4] is not None else q; k0 = np.linalg.norm(q / p[2], axis=-1); k1 = np.linalg.norm(q / (p[2] * p[2]), axis=-1); return k0 * (k0 - 1) / np.maximum(k1, 1e-6)
    a, c, ra, rc = p[1:5]; d = c - a; h = np.clip(((X - a) @ d) / (d @ d), 0, 1); return np.linalg.norm(X - a - h[..., None] * d, axis=-1) - (ra + (rc - ra) * h)
bone = lambda p: p[3] if p[0] == 'e' else p[5]
def smin(d, e, k): h = np.clip(.5 + .5 * (e - d) / k, 0, 1); return e + (d - e) * h - k * h * (1 - h)
def smax(d, e, k): return -smin(-d, -e, k)
def field(P, X, k):
    d = None
    for q in P: kk = k; q, kk = (q[0], q[1]) if isinstance(q[0], tuple) else (q, k); e = sd(q, X); d = e if d is None else smin(d, e, kk)
    return d
prim = lambda q: q[0] if isinstance(q[0], tuple) else q
def sculpt(P, vox, k=.05, cut=None, sig=.028, extra=None):
    Q = [prim(q) for q in P]; lo = np.min([np.minimum(q[1] - (q[2].max() if q[0] == 'e' else q[3]), q[1] - q[2].max() if q[0] == 'e' else q[2] - q[4]) for q in Q], 0) - .06; hi = np.max([np.maximum(q[1] + (q[2].max() if q[0] == 'e' else q[3]), q[1] + q[2].max() if q[0] == 'e' else q[2] + q[4]) for q in Q], 0) + .06; ax = [np.arange(a, b, vox, dtype=np.float32) for a, b in zip(lo, hi)]; X = np.stack(np.meshgrid(*ax, indexing='ij'), -1); D = field(P, X, k)
    if cut: D = cut(D, X)
    if extra: D = extra(D, X)
    v, f, n, _ = marching_cubes(D.astype(np.float32), 0, spacing=(vox,) * 3); v = v + np.array([a[0] for a in ax]); f = f[:, ::-1] if False else f
    c = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); m = np.zeros_like(v); [np.add.at(m, f[:, i], c) for i in range(3)]; m = nz(m); 
    if (np.einsum('ij,ij->i', m, n).mean()) < 0: pass
    g = np.stack([field(P, v + e, k) - field(P, v - e, k) for e in np.eye(3) * .004], -1) if not cut and not extra else None
    if g is not None and (np.einsum('ij,ij->i', nz(g), m).mean() < 0): f = f[:, ::-1]; m = -m
    if g is None:   # направление: наружу от поля
        e = v + m * vox * .6; s = field(P, e, k); s = cut(s, e) if cut else s; s = extra(s, e) if extra else s
        if (s < 0).mean() > .5: f = f[:, ::-1]; m = -m
    W = np.zeros((len(v), NB)); dm = np.stack([sd(q, v) for q in Q], 1); w = np.exp(-(dm - dm.min(1, keepdims=True)) / sig)
    for i, q in enumerate(Q): W[:, BI[bone(q)]] += w[:, i]
    return v, m, f, W / W.sum(1, keepdims=True)
def smooth(v, f, it=6):   # разгладить лесенку (Таубин)
    e = np.concatenate([f[:, [0, 1]], f[:, [1, 2]], f[:, [2, 0]]]); e = np.concatenate([e, e[:, ::-1]]); d = np.bincount(e[:, 0], minlength=len(v))[:, None].clip(1)
    for i in range(it * 2): a = np.zeros_like(v); [a.__setitem__((slice(None), k), np.bincount(e[:, 0], v[e[:, 1], k], len(v))) for k in range(3)]; v = v + (a / d - v) * (.5 if i % 2 == 0 else -.52)
    c = np.cross(v[f[:, 1]] - v[f[:, 0]], v[f[:, 2]] - v[f[:, 0]]); m = np.zeros_like(v); [np.add.at(m, f[:, i], c) for i in range(3)]; return v, nz(m)
BN = ['pelvis', 'spine', 'chest', 'neck', 'head', 'jaw', 'tail1', 'tail2'] + [b + s for s in ('_l', '_r') for b in ('clav', 'uarm', 'farm', 'hand', 'thigh', 'calf', 'foot')]; NB = len(BN); BI = {b: i for i, b in enumerate(BN)}
def emit(v, n, f, W, col=None, **k):
    i = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, i, 1); w /= w.sum(1, keepdims=True); d = dict(n=len(v), pos=put(v, 'f4'), nor=put(n, 'f4'), idx=put(f, 'u4'), si=put(i, 'u2'), sw=put(w, 'f4'))
    if col is not None: d['col'] = put(np.clip(col, 0, 1) ** 2.2, 'f4')
    for a, b in k.items(): d[a] = put(b, 'f4')
    return d
rgb = lambda h: A(*[int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); mixc = lambda a, b, t: a + (b - a) * np.asarray(t)[..., None]
def mirror(P):
    o = []
    for q in P:
        t = isinstance(q[0], tuple); p = prim(q); M = A(-1, 1, 1); b = lambda s: s[:-2] + '_r' if s.endswith('_l') else s
        r = ('e', p[1] * M, p[2], b(p[3]), None if p[4] is None else np.diag(M) @ p[4] @ np.diag(M)) if p[0] == 'e' else ('c', p[1] * M, p[2] * M, p[3], p[4], b(p[5])); o.append((r, q[1]) if t else r)
    return P + o
MESH = {'snow': {}, 'cook': {}}; RJ = {}
# бугристость: гладкий объёмный шум
from scipy.ndimage import map_coordinates
_r = np.random.default_rng(4); _f = np.stack(np.meshgrid(*[np.fft.fftfreq(48) * 48] * 3, indexing='ij'), -1); _f = np.linalg.norm(_f, axis=-1)
def _vol(lo, hi): v = np.fft.ifftn(np.fft.fftn(_r.standard_normal((48,) * 3)) * ((_f > lo) & (_f < hi))).real; return v / v.std()
V1, V2 = _vol(1, 4), _vol(5, 13); nse = lambda V, X, s: map_coordinates(V, np.moveaxis(X * s * 48, -1, 0) % 48, order=1, mode='grid-wrap')
lump = lambda a, b, s=1.1: lambda D, X: D + a * nse(V1, X, s) + b * nse(V2, X, s)
def onsurf(F, o, d, r0=.5):   # точка на поверхности F по лучу к o снаружи
    o, d = np.asarray(o, float), nz(np.asarray(d, float)); s = np.full(d.shape[:-1], r0)
    for _ in range(46): s = s - np.clip(F(o + d * s[..., None]), -.03, .06) * .8
    return o + d * s[..., None], s
def tube(pts, r, b, k=.004, taper=0): n = len(pts) - 1; return [(('c', pts[i], pts[i + 1], r * (1 - taper * abs(i / n * 2 - 1) ** 3), r * (1 - taper * abs((i + 1) / n * 2 - 1) ** 3), b), k) for i in range(n)]
# ================================================================ СНЕГОВИК
hb = nz(A(.64, -.76, .08)); WS = A(.225, 1.165, .0); WE = WS + hb * .285; WW = WE + nz(hb + A(-.10, 0, .10)) * .265; WH, WK, WA = A(.135, .52, 0), A(.150, .33, .01), A(.155, .095, -.015)
RJ['snow'] = dict(hip=A(0, .64, 0), chest=A(0, 1.09, 0), sh=WS, el=WE, wr=WW, th=WH, kn=WK, an=WA, neck=A(0, 1.27, 0), head=A(0, 1.33, .0), em=A(0, 1.49, .0), jaw=A(0, 1.42, .1), tail=A(0, .6, -.2), tail2=A(0, .5, -.3), rt=.27, ra=.085)
ball = [(ell((0, .690, .0), (.318, .292, .305), 'pelvis'), .02), (ell((0, 1.080, .0), (.248, .226, .240), 'chest'), .035), (cap((0, 1.20, 0), (0, 1.33, 0), .13, .13, 'neck'), .03)]
legs = mirror([(cap(WH + A(0, .02, 0), WK + A(0, .01, 0), .118, .078, 'thigh_l'), .05)])
v, n, f, W = sculpt(ball + legs, .0088, .03, None, .022, lump(.0065, .0014)); MESH['snow']['body'] = emit(v, n, f, W); print('снег', len(v))
HB = ell((0, 1.487, .0), (.222, .206, .214), 'head'); cheeks = mirror([(ell((.098, 1.430, .120), (.082, .068, .078), 'head'), .06)]); hf = lambda D, X: smax(lump(.0050, .0022, 1.4)(D, X), -.0 - sd(('e', A(0, 0, 0), A(1, 1, 1), '', None), X) * 0 - 1, .01)
HP = [HB] + cheeks; v, n, f, W = sculpt(HP, .0062, .05, None, .02, lump(.0050, .0022, 1.4)); MESH['snow']['head'] = emit(v, n, f, W); SF = lambda X: field(HP, X, .05) + 0
# ветки-руки с сучками
br = mirror([(cap(WS - hb * .10, WE, .036, .029, 'uarm_l'), .01), (cap(WE, WW + (WW - WE) * .1, .029, .023, 'farm_l'), .012), (ell(WE, (.036, .036, .036), 'farm_l'), .012), (cap(WS + hb * .13, WS + hb * .19 + A(.075, .055, -.01), .015, .006, 'uarm_l'), .012), (cap(WE + (WW - WE) * .30, WE + (WW - WE) * .42 + A(-.03, .072, .045), .013, .005, 'farm_l'), .012)]); v, n, f, W = sculpt(br, .0050, .012, None, .018, lump(.0022, .0024, 3.2)); MESH['snow']['twig'] = emit(v, n, f, W)
# варежки: ладонь-кулак, большой палец, резинка
md = nz(WW - WE); ms = nz(np.cross(md, A(0, 0, 1))); mu = np.cross(ms, md); mt = mirror([(ell(WW + md * .085, (.088, .098, .084), 'hand_l'), .02), (ell(WW + md * .125 - ms * .012 + mu * .02, (.076, .078, .076), 'hand_l'), .03), (cap(WW + md * .035 + mu * .070, WW + md * .120 + mu * .098 - ms * .02, .032, .029, 'hand_l'), .012)]); v, n, f, W = sculpt(mt, .0058, .02, None, .02); MESH['snow']['mitt'] = emit(v, n, f, W)
cf = mirror([(('c', WW - md * .040, WW + md * .018, .062, .068, 'hand_l'), .01)]); v, n, f, W = sculpt(cf, .0052, .01, None, .02, lambda D, X: D - .0035 * np.cos(np.arctan2((np.abs(X[..., 0]) * 1 - WW[0]) * ms[0] + (X[..., 1] - WW[1]) * ms[1], X[..., 2] - WW[2]) * 14)); MESH['snow']['cuff'] = emit(v, n, f, W)
# валенки
vb = mirror([(cap(WK + A(.002, .045, -.004), WA + A(0, .02, .0), .118, .092, 'calf_l'), .03), (ell(WA + A(.0, -.022, .075), (.094, .074, .165), 'foot_l'), .05), (ell(WA + A(0, -.02, -.02), (.090, .076, .092), 'foot_l'), .03)])
def bcut(D, X): D = lump(.0035, .0010, 1.8)(D, X); return smax(smax(D, .010 - X[..., 1], .014), X[..., 1] - (WK[1] + .085 + .010 * np.sin(X[..., 2] * 30)), .014)
v, n, f, W = sculpt(vb, .0066, .03, bcut, .03); MESH['snow']['boot'] = emit(v, n, f, W)
so = mirror([(ell(WA + A(.0, -.066, .075), (.102, .030, .172), 'foot_l'), .03), (ell(WA + A(0, -.066, -.02), (.098, .030, .100), 'foot_l'), .03)]); v, n, f, W = sculpt(so, .0058, .03, lambda D, X: smax(D, .004 - X[..., 1], .006), .03); MESH['snow']['sole'] = emit(v, n, f, W)
# угольки: пуговицы и глаза (глаза — отдельно в сцене)
BF = lambda X: field(ball, X, .03); co = []
for y_, bn_ in ((1.17, 'chest'), (1.045, 'chest'), (.80, 'pelvis'), (.665, 'pelvis')): p_, _ = onsurf(BF, A(0, y_, 0), A(.03, .04, 1.)); co.append((('e', p_ - A(0, 0, .004), A(.034, .031, .024), bn_, None), .001))
v, n, f, W = sculpt(co, .0036, .001, None, .004, lump(.0020, .0014, 4.5)); MESH['snow']['coal'] = emit(v, n, f, W)
def faceat(F, o, x, y, lift): x, y = np.asarray(x, float), np.asarray(y, float); O = np.stack([x, y, np.full(x.shape, o)], -1); p, s = onsurf(F, O, np.broadcast_to(A(0, 0, 1.), O.shape)); return p + A(0, 0, lift)
MESH['snow']['eye'] = dict(c=[faceat(SF, 0, [s * .074], [1.530], 0)[0].round(4).tolist() for s in (1, -1)]); MESH['snow']['brow'] = [faceat(SF, 0, s * np.linspace(.030, .135, 7), 1.592 + .016 * np.sin(np.linspace(.1, 2.9, 7)), .007).round(4).tolist() for s in (1, -1)]; MESH['snow']['nose'] = faceat(SF, 0, [0.], [1.492], 0)[0].round(4).tolist()
def mouth(F, o, xc, yc, shapes, nu=45, nv=17, lift=.002):   # рот-накладка: набор форм (полуширина, высота, изгиб, верх)
    uu, vv = np.meshgrid(np.linspace(-1, 1, nu), np.linspace(0, 1, nv)); R = []
    for w_, h_, c_, r_ in shapes: e = np.sqrt(np.maximum(0, 1 - np.abs(uu) ** 2.3)); R.append(faceat(F, o, xc + uu * w_, yc + c_ * uu ** 2 + h_ * r_ * e - vv * h_ * e, lift).reshape(-1, 3))
    ii = np.arange(nu * nv).reshape(nv, nu); a, b, c, d = ii[:-1, :-1].ravel(), ii[:-1, 1:].ravel(), ii[1:, :-1].ravel(), ii[1:, 1:].ravel(); rim = np.concatenate([ii[0], ii[-1][::-1]]); return dict(sh=[put(r, 'f4') for r in R], idx=put(np.concatenate([np.stack([a, c, b], 1), np.stack([b, c, d], 1)]), 'u4'), rim=rim.tolist(), v=put(vv.ravel(), 'f4'), u=put(uu.ravel(), 'f4'))
MESH['snow']['mouth'] = mouth(SF, 0, 0, 1.398, [(.088, .008, .030, .5), (.060, .084, .004, .55), (.070, .030, -.012, .5)])
# ================================================================ ПРЯНИК: плоское печенье, вырезанное формочкой
gb = nz(A(.68, -.735, 0)); GS = A(.118, .640, 0); GE = GS + gb * .175; GW = GE + gb * .150; GH, GK, GA = A(.074, .400, 0), A(.098, .235, 0), A(.114, .080, 0)
RJ['cook'] = dict(hip=A(0, .40, 0), chest=A(0, .640, 0), sh=GS, el=GE, wr=GW, th=GH, kn=GK, an=GA, neck=A(0, .715, 0), head=A(0, .765, 0), em=A(0, .930, 0), jaw=A(0, .85, .05), tail=A(0, .4, -.1), tail2=A(0, .3, -.1), rt=.12, ra=.05)
ck = [ell((0, .935, 0), (.205, .198, .1), 'head'), (cap((0, .70, 0), (0, .78, 0), .108, .112, 'neck'), .07), (cap((0, .610, 0), (0, .600, 0), .150, .150, 'chest'), .05), (cap((0, .50, 0), (0, .455, 0), .138, .146, 'spine'), .05), (cap((0, .43, 0), (0, .41, 0), .142, .140, 'pelvis'), .05)] + mirror([(cap(GS - gb * .03, GE, .082, .072, 'uarm_l'), .045), (cap(GE, GW, .072, .070, 'farm_l'), .02), (ell(GW + gb * .035, (.082, .080, .08), 'hand_l'), .03), (cap(GH, GK, .090, .080, 'thigh_l'), .035), (cap(GK, GA, .080, .078, 'calf_l'), .02), (ell(GA + A(.012, -.004, 0), (.094, .078, .08), 'foot_l'), .03)])
flat = lambda q: (('e', q[1] * A(1, 1, 0), q[2] * A(1, 1, 50), q[3], q[4]) if q[0] == 'e' else q); CK2 = [(flat(prim(q)), q[1]) if isinstance(q[0], tuple) else flat(q) for q in ck]
BITE = [(.160, 1.128, .052), (.212, 1.072, .040), (.104, 1.158, .034)]
def out2(X):   # контур в плоскости, <0 внутри
    Y_ = X * A(1, 1, 0); d = field(CK2, Y_, .045)
    for bx, by, br_ in BITE: d = smax(d, br_ + .004 * np.sin(np.arctan2(X[..., 1] - by, X[..., 0] - bx) * 7) - np.hypot(X[..., 0] - bx, X[..., 1] - by), .006)
    return d
def slab(X, no=1.): d = out2(X); h = .050 + .030 * ss(0, .11, -d); return smax(d, np.abs(X[..., 2]) - h, .062) + .0125 + no * (.0030 * nse(V1, X, 1.7) + .0016 * nse(V2, X, 1.5))
v, n, f, W = sculpt(ck, .0062, .045, None, .030, lambda D, X: slab(X)); x, y, z = v.T; d = out2(v); bd = np.min([np.hypot(x - a, y - b) - r for a, b, r in BITE], 0); edge = ss(-.055, -.002, d); col = mixc(np.repeat(rgb('#ffffff')[None], len(v), 0), rgb('#a8764c'), edge * .95); col = mixc(col, rgb('#ffe2b0') * 1.12, ss(.022, .010, bd)); MESH['cook']['body'] = emit(v, n, f, W, col); print('пряник', len(v)); CF = lambda X: slab(X, 0.)
# глазурь: «причёска», манжеты на руках и ногах, кант
ic = []; a = np.radians(np.linspace(168, 74, 60)); r_ = .160 + .017 * np.sin(np.linspace(0, 6.5 * 2 * np.pi, 60)); ic.append((faceat(CF, 0, r_ * np.cos(a), .935 + r_ * np.sin(a) * .97, .002), 'head', .0125))
def ring(c, ax, amp, k, b, r=.0125, m=72): t = np.linspace(0, 2 * np.pi, m); e1 = nz(np.cross(ax, A(0, 0, 1))); e2 = np.cross(ax, e1); o = c + ax * (amp * np.sin(t * k))[:, None]; p, _ = onsurf(CF, o, e1 * np.cos(t)[:, None] + e2 * np.sin(t)[:, None], .14); ic.append((p, b, r))
for s in (1, -1): m = A(s, 1, 1); sf = '_l' if s > 0 else '_r'; ring((GE + (GW - GE) * .88) * m, gb * m, .012, 6, 'farm' + sf); ring((GE + (GW - GE) * .62) * m, gb * m, .0, 1, 'farm' + sf, .009); ring((GK + (GA - GK) * .62) * m, nz(GA - GK) * m, .012, 6, 'calf' + sf); ring((GK + (GA - GK) * .34) * m, nz(GA - GK) * m, .0, 1, 'calf' + sf, .009)
IC = [q for p, b, r in ic for q in tube(p, r, b)]
def icing(P, vox=.0046, sig=.004): 
    o = []
    for p, b, r in P: q = tube(p, r, b); o.append(sculpt(q, vox, .004, None, .02))
    k = np.cumsum([0] + [len(a[0]) for a in o]); return np.concatenate([a[0] for a in o]), np.concatenate([a[1] for a in o]), np.concatenate([a[2] + k[i] for i, a in enumerate(o)]), np.concatenate([a[3] for a in o])
v, n, f, W = icing(ic)
def skinlike(v, W, sig=.030): Q = [prim(q) for q in ck]; dm = np.stack([sd(q, v) for q in Q], 1); w = np.exp(-(dm - dm.min(1, keepdims=True)) / sig); W = np.zeros((len(v), NB)); [W.__setitem__((slice(None), BI[bone(q)]), W[:, BI[bone(q)]] + w[:, i]) for i, q in enumerate(Q)]; return W / W.sum(1, keepdims=True)
MESH['cook']['icing'] = emit(v, n, f, skinlike(v, W)); print('глазурь', len(v))
# пуговицы-леденцы и бабочка
P0 = [faceat(CF, 0, [0.], [y_], .004)[0] for y_ in (.575, .475)]; cd = [(('e', p, A(.036, .036, .019), b, None), .001) for p, b in zip(P0, ('chest', 'spine'))]; v, n, f, W = sculpt(cd, .0036, .001, None, .02); c0 = np.stack(P0)[np.argmin([np.hypot(v[:, 0] - p[0], v[:, 1] - p[1]) for p in P0], 0)]; q = v - c0; rr = np.hypot(q[:, 0], q[:, 1]); th = np.arctan2(q[:, 1], q[:, 0]) + rr * 46; sw_ = ss(-.12, .12, np.sin(th * 5)); MESH['cook']['candy'] = emit(v, n, f, skinlike(v, W), mixc(np.repeat(rgb('#d3121f')[None], len(v), 0), rgb('#fff8f0'), np.where(rr < .006, 1, sw_)))
bz = faceat(CF, 0, [0.], [.738], 0)[0][2]; bt = [(ell((0, .738, bz + .012), (.024, .027, .022), 'chest'), .004)] + mirror([(('c', A(.022, .738, bz + .008), A(.078, .752, bz + .002), .016, .034, 'chest'), .010), (('c', A(.022, .738, bz + .008), A(.078, .722, bz + .002), .016, .034, 'chest'), .010)])
v, n, f, W = sculpt(bt, .0040, .006, None, .02, lambda D, X: D + .0035 * np.cos(np.arctan2(X[..., 1] - .738, np.abs(X[..., 0]) + 1e-4) * 9) * ss(.02, .05, np.abs(X[..., 0]))); MESH['cook']['bow'] = emit(v, n, f, W)
MESH['cook']['eye'] = dict(c=[faceat(CF, 0, [s * .074], [.975], 0)[0].round(4).tolist() for s in (1, -1)]); MESH['cook']['brow'] = [faceat(CF, 0, s * np.linspace(.034, .112, 7), 1.046 + .014 * np.sin(np.linspace(.2, 2.8, 7)) - .0, .006).round(4).tolist() for s in (1, -1)]
MESH['cook']['mouth'] = mouth(CF, 0, 0, .868, [(.078, .006, .030, .5), (.060, .070, .012, .45), (.082, .040, .026, .30)]); MESH['cook']['cheek'] = [faceat(CF, 0, [s * .128], [.905], 0)[0].round(4).tolist() for s in (1, -1)]
json.dump(dict(bones=BN, mesh=MESH, rj={w: {k: (v.tolist() if isinstance(v, np.ndarray) else v) for k, v in r.items()} for w, r in RJ.items()}), open(OUT + '/mesh.json', 'w')); open(OUT + '/mesh.bin', 'wb').write(b''.join(BLOB)); print('байт', off)
