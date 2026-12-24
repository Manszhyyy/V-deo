"""Снеговик (слева, проигрывает) и Пряник (справа, побеждает): лепка (SDF → сетка), скелет, движения того же боя, что в boi-1.
python heroes.py PPL_JSON OUT_DIR PYLIB  → hero.json + hero.bin.  Поза покоя: руки вниз-в стороны, лицо по +z, левая сторона +x."""
import json, sys, numpy as np
PJ, OUT, LIB = sys.argv[1:4]; sys.path.append(LIB); from skimage.measure import marching_cubes; from scipy.signal import savgol_filter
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
# ================================================================ движения
M = json.load(open(PJ)); P = np.array(M['P']); N = P.shape[1]; sg = lambda a, w=9: savgol_filter(a, w, 2, axis=0); Y = A(0, 1, 0)
def frame(a, b): a = nz(a); b = nz(b - (b * a).sum(-1, keepdims=True) * a); return np.stack([a, b, np.cross(a, b)], -1)
rep = lambda v: np.repeat(np.asarray(v, float)[None], N, 0)
SCL = dict(snow=1.17, cook=1.32); SHIFT = dict(snow=A(.0, 0, 0), cook=A(-.10, 0, .02)); KO = 222.3; STAND = dict(snow=.35, cook=.40)
def solve(who, w, add=None, tgt=()):   # add: сдвиг корня по кадрам; tgt: (кость 'wr0'/'an1', цель, окно)
    R = RJ[who]; s = SCL[who]; q = P[w]; fs = 1 if w == 0 else -1; L = lambda a, b: np.linalg.norm(R[b] - R[a]) * s
    Hc, Sc = q[:, 11:13].mean(1), q[:, 5:7].mean(1); em = q[:, 3:5].mean(1); up = nz(sg(nz(Sc - Hc), 7)); Lh, Ls = nz(sg(nz(q[:, 11] - q[:, 12]), 9)), nz(sg(nz(q[:, 5] - q[:, 6]), 9)); nd = nz(em - Sc); bend = ss(.25, 1.1, np.arccos(np.clip((nd * up).sum(1), -1, 1))); up3 = nz(sg(nz(up * (1 - .5 * bend)[:, None] + nd * (.15 + .45 * bend)[:, None]), 7)); Fp, Fc = frame(up, Lh), frame(up3, Ls); F0 = frame(rep(Y), rep(A(1, 0, 0))); J = {}
    H = Hc * [1, 0, 1] + SHIFT[who]; J['hip'] = H.copy(); J['chest'] = H + up * L('hip', 'chest'); rot = lambda F, o: ((F @ np.swapaxes(F0, 1, 2)) @ (o * s))
    for i, m in enumerate((A(1, 1, 1), A(-1, 1, 1))):
        J[f'sh{i}'] = J['chest'] + rot(Fc, (R['sh'] - R['chest']) * m); u, f_ = nz(q[:, 7 + i] - q[:, 5 + i]), nz(q[:, 9 + i] - q[:, 7 + i]); J[f'el{i}'] = J[f'sh{i}'] + u * L('sh', 'el'); J[f'wr{i}'] = J[f'el{i}'] + f_ * L('el', 'wr')
        J[f'th{i}'] = H + rot(Fp, (R['th'] - R['hip']) * m); pl = sg(ss(.42, .16, q[:, 15 + i, 1]) * ss(.45, .75, up[:, 1]), 9)[:, None] * STAND[who]; dt, dc = nz(q[:, 13 + i] - q[:, 11 + i]), nz(q[:, 15 + i] - q[:, 13 + i]); J[f'kn{i}'] = J[f'th{i}'] + nz(dt * (1 - pl) - Y * pl) * L('th', 'kn'); J[f'an{i}'] = J[f'kn{i}'] + nz(dc * (1 - pl) - Y * pl) * L('kn', 'an')
    # на пол: ступни или то, что ниже
    rad = dict(hip=.27 * s if who == 'snow' else .10, chest=.22 * s if who == 'snow' else .10); 
    for k in J: rad.setdefault(k, R['an'][1] * s if k[:2] == 'an' else (.09 if who == 'snow' else .045))
    y0 = np.max([rad[k] - J[k][:, 1] for k in J], 0); y0 = sg(y0, 7)
    dy = rep(A(0, 0, 0)); dy[:, 1] = y0
    if add is not None: dy = dy + add
    for k in J: J[k] = J[k] + dy
    def ik(a, b, c, T, l1, l2):   # сустав b так, чтобы c попал в T
        d = T - J[a]; r = np.linalg.norm(d, axis=1); r2 = np.minimum(r, (l1 + l2) * .995); T = J[a] + nz(d) * r2[:, None]; x = (r2 ** 2 + l1 ** 2 - l2 ** 2) / (2 * r2); h = np.sqrt(np.maximum(0, l1 ** 2 - x ** 2)); pole = J[b] - J[a]; e = nz(d); pp = nz(pole - (pole * e).sum(1, keepdims=True) * e); J[b] = J[a] + e * x[:, None] + pp * h[:, None]; J[c] = T
    # руки не проходят сквозь туловище
    lo, hi = J['hip'] - up * .1 * s, J['chest'] + up3 * .10 * s
    for i in (0, 1):
        T = J[f'wr{i}'].copy(); t = np.clip(((T - lo) * (hi - lo)).sum(1) / ((hi - lo) ** 2).sum(1), 0, 1); c = lo + (hi - lo) * t[:, None]; d = T - c; r = np.linalg.norm(d, axis=1); need = (R['rt'] + R['ra'] + .02) * s; out = nz(d * [1, .4, 1] + rep(A(fs * .10, 0, .10))); push = np.maximum(0, need - r); push = sg(push, 9).clip(0); T = T + out * push[:, None]; E = J[f'el{i}']; te = np.clip(((E - lo) * (hi - lo)).sum(1) / ((hi - lo) ** 2).sum(1), 0, 1); ce = lo + (hi - lo) * te[:, None]; de = E - ce; pe = sg(np.maximum(0, (R['rt'] + .03) * s - np.linalg.norm(de, axis=1)), 9).clip(0); J[f'el{i}'] = E + nz(de) * pe[:, None]; ik(f'sh{i}', f'el{i}', f'wr{i}', T, L('sh', 'el'), L('el', 'wr'))
    for k, G, win in tgt:
        i = k[-1]; T = J[k] + (G - J[k]) * win[:, None]; ik(*((f'sh{i}', f'el{i}', k, T, L('sh', 'el'), L('el', 'wr')) if k[:2] == 'wr' else (f'th{i}', f'kn{i}', k, T, L('th', 'kn'), L('kn', 'an'))))
    dx = np.clip((q[:, 0, 0] - em[:, 0]) / .1 * fs, .55, 1) * fs * (1 if who == 'snow' else .85); py = np.clip((q[:, 0, 1] - em[:, 1] + .02) / .12, -.7, .6); J['Zh'] = np.stack([dx, py * .7, (.62 if who == 'snow' else .85) * np.ones(N)], 1); J['Uh'] = nz(sg(nd * .55 + Y * .5, 9)); J['neck'] = J['chest'] + rot(Fc, R['neck'] - R['chest']); J['head'] = J['neck'] + nz(up3 * .6 + J['Uh'] * .4) * L('neck', 'head'); return J, (up, up3, Fp, Fc, F0, Lh, Ls, fs, s, R)
def headm(J, G, look=None, k=.0):
    Z_ = nz(J['Zh']); 
    if look is not None: Z_ = nz(Z_ * (1 - k) + nz(look - J['head']) * k + .30 * k * A(0, 0, 1))
    Z_ = nz(sg(Z_, 9)); return frame(Z_, J['Uh']), Z_
def hp_(J, G, Fz, p): R, s = G[9], G[8]; F0 = frame(rep(A(0, 0, 1)), rep(Y)); return J['head'] + ((Fz @ np.swapaxes(F0, 1, 2)) @ ((A(*p) - R['head']) * s))
JW, GWf = solve('snow', 0); JG, GGf = solve('cook', 1); g_ = lambda c, w: np.exp(-((np.arange(N) - c) / w) ** 2)
def looks(JW, JG): FW, _ = headm(JW, GWf, JG['head'], .35); FG, _ = headm(JG, GGf, JW['head'], .45 * (1 - ss(232, 238, np.arange(N)))[:, None]); return FW, FG
FW, FG = looks(JW, JG); chk = hp_(JW, GWf, FW, (-.060, 1.47, .205)); chk2 = hp_(JW, GWf, FW, (-.085, 1.455, .195)); knee = JW['kn0'] * .5 + JW['th0'] * .5
ev = []   # удары: рывок корня + рука точно в цель
for fr, k, G, sw, reach in ((22, None, chk, 3.2, .30), (222.3, 'wr0', chk2, 2.4, .30)):
    i = int(round(fr)); k = k or min(('wr0', 'wr1'), key=lambda a: np.linalg.norm(JG[a][i] - G[i])); sh = JG['sh' + k[-1]]; d = G - sh; L_ = (np.linalg.norm(RJ['cook']['el'] - RJ['cook']['sh']) + np.linalg.norm(RJ['cook']['wr'] - RJ['cook']['el'])) * SCL['cook'] * .97 + .11; r = np.linalg.norm(d, axis=1); want = G + nz(A(.90, -.40 if fr > 100 else -.34, .12)) * L_; ev.append((k, G, fr, sw, want - sh)); print('удар', fr, k, 'не достаёт, м', round(float(max(0, r[i] - L_)), 2), 'высота цели', round(float(G[i, 1]), 2))
add = sum(e[4][int(round(e[2]))][None] * np.exp(-(np.abs((np.arange(N) - e[2])) / (e[3] * (2.6 if True else 1))) ** 2)[:, None] for e in ev) + ss(225, 234, np.arange(N))[:, None] * A(-.42, .0, .64); JG, GGf = solve('cook', 1, add); FW, FG = looks(JW, JG)
def aim(k, G): d = nz(G - JG['el' + k[-1]]); return G - d * .11
tg = [(k, aim(k, G), g_(fr, sw)) for k, G, fr, sw, _ in ev]; kk = min(('an0', 'an1'), key=lambda a: np.linalg.norm(JG[a][88] - knee[88])); tg.append((kk, knee + A(.16, .0, .06), g_(88, 5) * .8)); JG, GGf = solve('cook', 1, add, tg); FW, FG = looks(JW, JG)
for k, G, fr, sw, _ in ev: i = int(round(fr)); print('точность удара', fr, k, round(float(np.linalg.norm(JG[k][i] - G[i])), 3))
ov = JG['head'] + A(-.10, .56, .10); JW, GWf = solve('snow', 0, None, [('wr0', ov + A(0, 0, -.16), np.where(np.arange(N) < 228, g_(228, 3.2), g_(228, 6)) * .9)])
fr_ = np.arange(N); sn_ = (ss(223, 227.5, fr_) * (1 - ss(231, 240, fr_)))[:, None]; JW['Zh'] = JW['Zh'] + sn_ * A(-.95, .55, .95); JW['Uh'] = nz(JW['Uh'] + sn_ * A(-.35, 0, 0))   # голова волка отлетает от удара
en_ = (ss(233, 239, fr_) * .92)[:, None]; JG['Zh'] = JG['Zh'] * (1 - en_) + A(-.22, -.04, 1.) * en_; JG['Uh'] = nz(JG['Uh'] * (1 - en_) + A(.10, 1, 0) * en_)   # победный взгляд в камеру
FW, FG = looks(JW, JG)
def mats(who, J, G, Fz):
    up, up3, Fp, Fc, F0, Lh, Ls, fs, s, R = G; MA = np.zeros((N, NB, 3, 3)); MT = np.zeros((N, NB, 3)); m3 = lambda F, F_: (F @ np.swapaxes(F_, 1, 2)) * s
    def setb(b, Mx, p, p0): MA[:, BI[b]] = Mx; MT[:, BI[b]] = p - Mx @ p0
    setb('pelvis', m3(Fp, F0), J['hip'], R['hip']); Fm = frame(nz(up + up3), Lh * .5 + Ls * .5); setb('spine', m3(Fm, F0), (J['hip'] + J['chest']) / 2, (R['hip'] + R['chest']) / 2); setb('chest', m3(Fc, F0), J['chest'], R['chest']); H0 = frame(rep(A(0, 0, 1)), rep(Y)); setb('head', m3(Fz, H0), J['head'], R['head']); setb('jaw', m3(Fz, H0), J['head'], R['head']); setb('neck', (MA[:, BI['head']] + MA[:, BI['chest']]) / 2, J['neck'], R['neck'])
    fwd = np.cross(Fc[:, :, 1], Fc[:, :, 0]); fwdp = np.cross(Fp[:, :, 1], Fp[:, :, 0]); z = rep(A(0, 0, 1))
    bk = nz(-fwdp); tl = (MA[:, BI['pelvis']] @ R['tail']) + MT[:, BI['pelvis']]; t0 = R['tail2'] - R['tail']; t = np.arange(N) / 30; ang = .25 * np.sin(t * 5); dr = nz(bk * .75 + A(0, -.55, 0) + Lh * ang[:, None]); setb('tail1', m3(frame(dr, Lh), frame(rep(t0), rep(A(1, 0, 0)))), tl, R['tail']); t2 = (MA[:, BI['tail1']] @ R['tail2']) + MT[:, BI['tail1']]; dr2 = nz(bk * .8 + A(0, .15, 0) + Lh * (.4 * np.sin(t * 5 - .8))[:, None]); setb('tail2', m3(frame(dr2, Lh), frame(rep(A(0, -.06, -.28)), rep(A(1, 0, 0)))), t2, R['tail2'])
    for i, sd_ in enumerate(('_l', '_r')):
        m = A(1, 1, 1) if i == 0 else A(-1, 1, 1); r = {k: R[k] * m for k in ('sh', 'el', 'wr', 'th', 'kn', 'an')}; a, e, w_ = J[f'sh{i}'], J[f'el{i}'], J[f'wr{i}']; setb('clav' + sd_, MA[:, BI['chest']], a, r['sh']); u, f_ = nz(e - a), nz(w_ - e); c = np.cross(u, f_); sn = np.linalg.norm(c, axis=1); ref = np.cross(u, fwd * .5 + up * .6); h = nz(nz(c) * ss(.12, .45, sn)[:, None] + nz(ref) * (1 - ss(.12, .45, sn))[:, None] * .7); h = nz(sg(h, 9)); u0, f0 = r['el'] - r['sh'], r['wr'] - r['el']; setb('uarm' + sd_, m3(frame(u, h), frame(rep(u0), np.cross(rep(u0), z))), a, r['sh']); Mf = m3(frame(f_, h), frame(rep(f0), np.cross(rep(f0), z))); setb('farm' + sd_, Mf, e, r['el']); setb('hand' + sd_, Mf, w_, r['wr'])
        a, k_, n_ = J[f'th{i}'], J[f'kn{i}'], J[f'an{i}']; t_, c_ = nz(k_ - a), nz(n_ - k_); out = Lh * (1 if i == 0 else -1); ref = np.cross(t_, -(fwdp * .8 + out * .45)); c = np.cross(t_, c_); sn = np.linalg.norm(c, axis=1); kk_ = ss(.15, .5, sn) * ((c * ref).sum(1) > 0); h = nz(sg(nz(nz(c) * kk_[:, None] + nz(ref) * (1 - kk_)[:, None]), 13)); t0_, c0 = r['kn'] - r['th'], r['an'] - r['kn']; setb('thigh' + sd_, m3(frame(t_, h), frame(rep(t0_), np.cross(rep(t0_), -z))), a, r['th']); setb('calf' + sd_, m3(frame(c_, h), frame(rep(c0), np.cross(rep(c0), -z))), k_, r['kn'])
        ah = R['an'][1] * s; plant = (1 - ss(ah + .03, ah + .20, n_[:, 1])) * ss(.30, .70, up[:, 1]); ld = nz(fwdp * .75 + out * .35 + np.cross(h, c_) * .5); flat = nz(ld * [1, 0, 1]); hang = nz(ld - (ld * c_).sum(1)[:, None] * c_ + c_ * .45); d_ = nz(sg(flat * plant[:, None] + hang * (1 - plant)[:, None], 9)); upf = nz(-c_ * (1 - plant)[:, None] + Y * plant[:, None]); setb('foot' + sd_, m3(frame(d_, upf), frame(z, rep(Y))), n_, r['an'])
    return dict(mat=put(np.concatenate([MA, MT[..., None]], -1), 'f4'), s=s, J={k: v.round(4).tolist() for k, v in J.items() if k not in ('Zh', 'Uh')}, up=up.round(4).tolist(), lat=(-Lh).round(4).tolist(), head=R['head'].tolist(), em=R['em'].tolist(), jaw=R['jaw'].tolist())
OUTJ = dict(bones=BN, n=N, fps=30, hc=M['hc'], f=M['f'], yaw=M['yaw'], pit=M['pit'], snow=dict(mesh=MESH['snow'], **mats('snow', JW, GWf, FW)), cook=dict(mesh=MESH['cook'], **mats('cook', JG, GGf, FG))); json.dump(OUTJ, open(OUT + '/hero.json', 'w')); open(OUT + '/hero.bin', 'wb').write(b''.join(BLOB)); print('байт', off, {w: {k: m.get('n') for k, m in MESH[w].items() if isinstance(m, dict)} for w in MESH})
