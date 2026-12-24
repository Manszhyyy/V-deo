"""Мультяшные герои: Волк (слева, проигрывает) и Красная Шапочка (справа, побеждает). Лепка из гладких тел (SDF → сетка), скелет и движения настоящего боя.
python toons.py PPL_JSON OUT_DIR PYLIB  → toon.json + toon.bin.  Поза покоя: руки вниз-в стороны, лицо по +z, левая сторона +x."""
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
mir = lambda P: P + [tuple([p[0]] + [x * A(-1, 1, 1) if isinstance(x, np.ndarray) and i != 2 or (isinstance(x, np.ndarray) and p[0] == 'c') else (x[:-2] + ('_r' if x.endswith('_l') else x[-2:]) if isinstance(x, str) else (np.diag([-1., 1, 1]) @ x @ np.diag([-1., 1, 1]) if (isinstance(x, np.ndarray) and x.shape == (3, 3)) else x)) for i, x in enumerate(p) if i > 0]) for p in P]
def mirror(P):
    o = []
    for q in P:
        t = isinstance(q[0], tuple); p = prim(q); M = A(-1, 1, 1); b = lambda s: s[:-2] + '_r' if s.endswith('_l') else s
        r = ('e', p[1] * M, p[2], b(p[3]), None if p[4] is None else np.diag(M) @ p[4] @ np.diag(M)) if p[0] == 'e' else ('c', p[1] * M, p[2] * M, p[3], p[4], b(p[5])); o.append((r, q[1]) if t else r)
    return P + o
def fist(w, a, r, b, fwd=A(0, 0, 1)):   # кулак: a — вдоль предплечья, пальцы поперёк
    a = nz(a); s = nz(np.cross(a, fwd)); u = np.cross(s, a); c = w + a * r * .95; P = [('e', c, A(r * 1.02, r * .98, r * .92), b, None)]
    for i in range(4): t = (i - 1.5) * .52 * r; P.append((('c', c + u * t * 1.05 + a * r * .72 - s * r * .12, c + u * t + a * r * .55 - s * r * .72, r * .30, r * .27, b), r * .10))
    P.append((('c', c + u * r * .72 + a * r * .05 - s * r * .30, c + u * r * .55 + a * r * .62 - s * r * .82, r * .30, r * .25, b), r * .12)); return P
MESH = {'wolf': {}, 'girl': {}}; RJ = {}
# ================================================================ ВОЛК
hb = A(.62, -.77, .10); hb = nz(hb); WS = A(.225, 1.27, 0); WE = WS + hb * .33; WW = WE + nz(hb + A(-.10, 0, .10)) * .30; WH, WK, WA = A(.125, .74, 0), A(.150, .41, .03), A(.155, .095, -.02)
RJ['wolf'] = dict(hip=A(0, .74, 0), chest=A(0, 1.27, 0), sh=WS, el=WE, wr=WW, th=WH, kn=WK, an=WA, neck=A(0, 1.36, .02), head=A(0, 1.50, .06), em=A(0, 1.60, .07), jaw=A(0, 1.500, .15), tail=A(0, .80, -.17), tail2=A(0, .62, -.42), rt=.27, ra=.075)
limb = [cap(WS, WE, .112, .090, 'uarm_l'), cap(WE, WW, .092, .078, 'farm_l'), ell(WS - A(.03, .0, 0), (.13, .12, .13), 'clav_l'), cap(WH, WK, .135, .100, 'thigh_l'), cap(WK, WA + A(0, .02, 0), .100, .080, 'calf_l'), ell(WA + A(.0, -.035, .075), (.088, .058, .150), 'foot_l')] + [(ell(WA + A(x, -.045, .200 - abs(x) * .35), (.034, .036, .046), 'foot_l'), .02) for x in (-.052, 0, .052)] + fist(WW, WW - WE, .092, 'hand_l')
trunk = [ell((0, .96, .035), (.265, .30, .235), 'spine'), ell((0, 1.21, .005), (.255, .21, .20), 'chest'), ell((0, .76, -.005), (.215, .165, .19), 'pelvis'), cap((0, 1.30, -.01), (0, 1.47, .05), .165, .150, 'neck'), cap((0, .80, -.15), (0, .62, -.42), .060, .092, 'tail1'), cap((0, .62, -.42), (0, .56, -.70), .092, .022, 'tail2')]
headp = [ell((0, 1.605, .065), (.178, .155, .168), 'head'), (cap((0, 1.555, .17), (0, 1.535, .400), .098, .056, 'head'), .06), (ell((0, 1.560, .405), (.052, .042, .040), 'head'), .03), (ell((0, 1.60, .235), (.050, .038, .08), 'head'), .04)] + mirror([(ell((.135, 1.545, .055), (.075, .105, .075), 'head'), .05), (cap((.145, 1.52, .04), (.205, 1.435, .0), .050, .010, 'head'), .03), (cap((.165, 1.565, .03), (.245, 1.520, -.02), .045, .010, 'head'), .03), (cap((.100, 1.715, .035), (.150, 1.905, .015), .064, .010, 'head'), .025), (ell((.040, 1.548, .345), (.042, .038, .062), 'head'), .025), (cap((.030, 1.700, .175), (.110, 1.716, .145), .024, .020, 'head'), .025)])
jawp = [(cap((0, 1.478, .150), (0, 1.468, .345), .062, .036, 'jaw'), .03), (ell((0, 1.462, .350), (.036, .024, .034), 'jaw'), .02)]
def wcut(D, X):   # ушная раковина и глазницы
    for s in (1, -1): D = smax(D, -sd(('e', A(s * .128, 1.80, .062), A(.030, .078, .030), '', None), X), .012); D = smax(D, -sd(('e', A(s * .066, 1.632, .222), A(.044, .044, .050), '', None), X), .014)
    return D
v, n, f, W = sculpt(trunk + mirror(limb) + headp, .0115, .075, wcut, .030); x, y, z = v.T
g1, g2, lt, dk = rgb('#7d7c86'), rgb('#62616e'), rgb('#ece3d2'), rgb('#3d3c48'); hd = W[:, BI['head']] > .5; col = mixc(np.repeat(g1[None], len(v), 0), g2, ss(.05, -.16, z) * ss(.7, 1.0, y)); belly = ss(.10, .19, z - .06 * np.abs(x) * 0) * ss(.205, .13, np.abs(x)) * ss(.70, .80, y) * ss(1.44, 1.36, y) * (~hd); col = mixc(col, lt, belly * ((W[:, BI['spine']] + W[:, BI['chest']] + W[:, BI['neck']] + W[:, BI['pelvis']]) > .5)); muz = hd * np.clip(ss(.17, .26, z) * ss(1.625, 1.575, y) + ss(1.535, 1.485, y) * ss(-.02, .06, z) + .9 * ss(.115, .15, np.abs(x)) * ss(1.60, 1.55, y) * ss(-.02, .05, z), 0, 1); col = mixc(col, lt, muz)
browm = hd * np.exp(-(((np.abs(x) - .070) / .055) ** 2 + ((y - 1.713) / .020) ** 2)) * ss(.08, .13, z); col = mixc(col, dk, np.clip(browm * 1.3, 0, 1)); ear = hd * ss(1.72, 1.80, y); col = mixc(col, dk, ear * .75 * ss(1.80, 1.88, y)); inn = hd * np.exp(-(((np.abs(x) - .128) / .026) ** 2 + ((z - .040) / .022) ** 2)) * ss(1.73, 1.76, y); col = mixc(col, rgb('#c79a94'), np.clip(inn * 1.2, 0, 1)); tl = W[:, BI['tail2']]; col = mixc(col, dk, tl * ss(-.55, -.68, z)); pw = W[:, BI['hand_l']] + W[:, BI['hand_r']] + W[:, BI['foot_l']] + W[:, BI['foot_r']]; col = mixc(col, rgb('#4b4c57'), pw * .7)
fl = np.full(len(v), .046); fl = np.where(hd, .024, fl); fl *= 1 - .72 * hd * ss(.19, .30, z) * ss(1.64, 1.58, y); fl *= 1 - .75 * np.clip(pw, 0, 1); fl *= 1 - .8 * np.clip(inn, 0, 1); sock = hd * np.exp(-(((np.abs(x) - .066) / .040) ** 2 + ((y - 1.632) / .040) ** 2) ** 2) * ss(.16, .20, z); fl *= 1 - .92 * sock; col = mixc(col, dk, sock * .55); fl = fl * (1 + .35 * np.clip(W[:, BI['tail1']] + tl, 0, 1) * 1.6 + .6 * hd * ss(.13, .17, np.abs(x)) * ss(1.60, 1.55, y)) + .010 * W[:, BI['neck']]
PANTS = [ell((0, .95, .035), (.300, .30, .270), 'spine'), ell((0, .775, -.005), (.250, .185, .225), 'pelvis')] + mirror([(cap(WH + A(.012, -.02, 0), WK + A(.012, 0, 0), .152, .130, 'thigh_l'), .045), (cap(WK + A(.012, 0, 0), WK + A(.018, -.20, -.03), .130, .142, 'calf_l'), .03)])
und = ss(.022, .008, field(PANTS, v, .06)) * ss(.300, .325, y) * ss(.915 + .05 * z, .885 + .05 * z, y); fl = fl * (1 - und); v = v - n * (und * .030)[:, None]
comb = np.repeat(A(0, -1, -.15)[None], len(v), 0); comb[hd] = nz(np.stack([.35 * np.sign(x[hd]), -.25 + 0 * x[hd], -np.ones(hd.sum())], 1)); arm = W[:, BI['uarm_l']] + W[:, BI['farm_l']]; comb = comb + hb * arm[:, None] * 1.4 + hb * A(-1, 1, 1) * (W[:, BI['uarm_r']] + W[:, BI['farm_r']])[:, None] * 1.4; comb = nz(comb - n * (comb * n).sum(1, keepdims=True)); MESH['wolf']['fur'] = emit(v, n, f, W, col, fl=fl, comb=comb); print('волк', len(v), len(f))
v, n, f, W = sculpt(jawp, .008, .03); MESH['wolf']['jaw'] = emit(v, n, f, W, mixc(np.repeat(lt[None], len(v), 0), rgb('#3b1d1f'), ss(1.482, 1.496, v[:, 1])), fl=np.full(len(v), .006) * ss(1.49, 1.475, v[:, 1]), comb=nz(np.repeat(A(0, -.4, -1)[None], len(v), 0)))
# штаны на лямке
ZZ = 0
def pcut(D, X): return smax(smax(D, .285 + .006 * np.sin(np.arctan2(X[..., 2], np.abs(X[..., 0]) - .15) * 5) - X[..., 1], .012), X[..., 1] - (.900 + .05 * X[..., 2]), .012)
pants = PANTS
v, n, f, W = sculpt(pants, .0115, .06, pcut); MESH['wolf']['pants'] = emit(v, n, f, W)
v, n, f, W = sculpt(pants[:2], .0095, .06, lambda D, X: smax(np.abs(D - .004) - .010, np.abs(X[..., 1] - (.885 + .05 * X[..., 2])) - .024, .006)); MESH['wolf']['belt'] = emit(v, n, f, W)
v, n, f, W = sculpt([ell((0, 1.578, .452), (.040, .031, .030), 'head')], .005); MESH['wolf']['nose'] = emit(v, n, f, W)
T = [('c', A(s * (.050 - .012 * i), 1.512 + .003 * i, .245 + .042 * i), A(s * (.050 - .012 * i), 1.512 - (.034 if i == 2 else .020), .250 + .042 * i), .0085 if i == 2 else .007, .001, 'head') for s in (1, -1) for i in range(4)] + [('c', A(s * .029, 1.484, .308 - .042 * i), A(s * .031, 1.504, .308 - .042 * i), .006, .001, 'jaw') for s in (1, -1) for i in range(3)]; v, n, f, W = sculpt([(t, .0005) for t in T], .003, .0005, None, .004); hj = (W[:, BI['jaw']] > W[:, BI['head']]); W[:] = 0; W[hj, BI['jaw']] = 1; W[~hj, BI['head']] = 1; MESH['wolf']['teeth'] = emit(v, n, f, W)
v, n, f, W = sculpt([ell((0, 1.497, .27), (.034, .010, .10), 'jaw')], .005); MESH['wolf']['tongue'] = emit(v, n, f, W)
cl = [('c', WA + A(x, -.050, .232 - abs(x) * .35), WA + A(x, -.066, .264 - abs(x) * .35), .011, .002, 'foot_l') for x in (-.052, 0, .052)]; v, n, f, W = sculpt([(t, .001) for t in mirror(cl)], .004, .001, None, .004); MESH['wolf']['claws'] = emit(v, n, f, W)
MESH['wolf']['eye'] = dict(c=[.066, 1.632, .186], r=[.045, .046, .042])
# ================================================================ КРАСНАЯ ШАПОЧКА
gb = nz(A(.66, -.74, .10)); GS = A(.098, .665, 0); GE = GS + gb * .190; GW = GE + nz(gb + A(-.08, 0, .1)) * .178; GH, GK, GA = A(.060, .400, 0), A(.066, .225, .010), A(.068, .062, -.008)
RJ['girl'] = dict(hip=A(0, .40, 0), chest=A(0, .665, 0), sh=GS, el=GE, wr=GW, th=GH, kn=GK, an=GA, neck=A(0, .71, 0), head=A(0, .765, .005), em=A(0, .93, .0), jaw=A(0, .85, .05), tail=A(0, .4, -.1), tail2=A(0, .3, -.1), rt=.13, ra=.045)
sk, blush = rgb('#f3c3a2'), rgb('#ee8d80')
face = [ell((0, .985, -.010), (.186, .180, .178), 'head'), (ell((0, .915, .018), (.172, .135, .158), 'head'), .06), (ell((0, .838, .080), (.062, .046, .062), 'head'), .06), (ell((0, .916, .176), (.021, .018, .023), 'head'), .018), (cap((0, .70, -.005), (0, .82, .0), .050, .058, 'neck'), .03)] + mirror([(ell((.086, .882, .098), (.060, .052, .058), 'head'), .05)])
v, n, f, W = sculpt(face, .0058, .05, None, .02); x, y, z = v.T; col = mixc(np.repeat(sk[None], len(v), 0), blush, .55 * np.exp(-(((np.abs(x) - .100) / .036) ** 2 + ((y - .885) / .028) ** 2)) * ss(.08, .12, z)); col = mixc(col, blush, .42 * np.exp(-((x / .020) ** 2 + ((y - .914) / .018) ** 2 + ((z - .195) / .02) ** 2))); MESH['girl']['face'] = emit(v, n, f, W, col); print('лицо', len(v))
def onface(x, y, lift):   # точка на поверхности лица спереди
    z = np.full(x.shape, .26); 
    for _ in range(40): z = z - np.clip(field(face, np.stack([x, y, z], -1), .05), -.02, .03) * .8
    return np.stack([x, y, z + lift], -1)
MU, MV = 41, 17; uu, vv = np.meshgrid(np.linspace(-1, 1, MU), np.linspace(0, 1, MV)); MOU = []
for w_, h_, c_ in ((.033, .0042, .010), (.036, .046, .006)):   # закрыт (улыбка) → открыт (крик)
    edge = np.sqrt(np.maximum(0, 1 - np.abs(uu) ** 2.4)); xx = uu * w_ + .003; yt = .866 + c_ * uu ** 2 * 1.1; MOU.append(onface(xx, yt - vv * h_ * edge - (1 - vv) * .0, .0022))
mc = mixc(np.repeat(np.repeat(rgb('#5e0f1b')[None], MU, 0)[None], MV, 0), rgb('#fffaf2'), ss(.30, .25, vv) * ss(1.0, .90, np.abs(uu))); mc = mixc(mc, rgb('#e8697a'), ss(.60, .72, vv + .10 * uu ** 2)); ii = np.arange(MU * MV).reshape(MV, MU); q0, q1, q2, q3 = ii[:-1, :-1].ravel(), ii[:-1, 1:].ravel(), ii[1:, :-1].ravel(), ii[1:, 1:].ravel(); BROW = [onface(np.linspace(.030, .114, 9), 1.030 + .021 * np.sin(np.linspace(.25, 2.75, 9)), .0035)]; MOUTH = dict(brow=BROW[0].round(4).tolist(), a=put(MOU[0].reshape(-1, 3), 'f4'), b=put(MOU[1].reshape(-1, 3), 'f4'), col=put(np.clip(mc.reshape(-1, 3), 0, 1) ** 2.2, 'f4'), idx=put(np.concatenate([np.stack([q0, q2, q1], 1), np.stack([q1, q2, q3], 1)]), 'u4'))
hp = mirror(fist(GW, GW - GE, .043, 'hand_l')) + mirror([cap(GE + (GW - GE) * .7, GW + (GW - GE) * .1, .026, .030, 'hand_l')]); v, n, f, W = sculpt(hp, .0042, .018, None, .01); MESH['girl']['hands'] = emit(v, n, f, W, np.repeat(sk[None], len(v), 0))
sl = [ell((0, .60, 0), (.105, .13, .088), 'chest')] + mirror([(ell(GS + A(.012, .004, 0), (.062, .060, .062), 'clav_l'), .03), (cap(GS, GE, .058, .050, 'uarm_l'), .03), (cap(GE, GE + (GW - GE) * .72, .050, .056, 'farm_l'), .03), (ell(GE + (GW - GE) * .80, (.043, .043, .043), 'farm_l'), .010)]); v, n, f, W = sculpt(sl, .0062, .03, None, .02); MESH['girl']['blouse'] = emit(v, n, f, W)
cu = mirror([('c', GE + (GW - GE) * .80, GE + (GW - GE) * .90, .0405, .0405, 'farm_l')]); v, n, f, W = sculpt([(t, .002) for t in cu], .0045, .002, None, .01); MESH['girl']['cuffs'] = emit(v, n, f, W)
lg = mirror([cap(GH, GK, .052, .040, 'thigh_l'), cap(GK, GA + A(0, -.01, 0), .041, .035, 'calf_l')]); v, n, f, W = sculpt(lg, .0062, .03, None, .02); MESH['girl']['legs'] = emit(v, n, f, W)
so = mirror([(ell(GA + A(0, -.018, .036), (.043, .040, .078), 'foot_l'), .02), (ell(GA + A(0, -.012, .085), (.040, .034, .040), 'foot_l'), .02)])
def scut(D, X): return smax(D, .006 - X[..., 1], .008)
v, n, f, W = sculpt(so, .0045, .02, scut, .02); MESH['girl']['shoes'] = emit(v, n, f, W, mixc(np.repeat(rgb('#c22530')[None], len(v), 0), rgb('#f2e7d2'), ss(.022, .018, v[:, 1])))
# волосы: пробор и две гладкие волны, косы на грудь
def hphi(X): return np.arctan2(X[..., 0] - .028, 1.185 - X[..., 1])
def hairf(D, X):
    x, y, z = X[..., 0], X[..., 1], X[..., 2]; ph = hphi(X); a = np.abs(x - .028); low = 1.096 - .150 * (a / .165) ** 1.25 + .004 * np.abs(np.sin(ph * 6.5)); F = field(face, X, .05); D = F - .0125 + .0032 * np.cos(ph * 13) - .007 * ss(.0, .05, a) * ss(.17, .09, a) + .010 * ss(.030, .0, y - low); D = smax(D, -.004 - F, .004); return smax(smax(D, low - y, .008), -.02 - z, .01)
v, n, f, W = sculpt([ell((0, .985, -.010), (.225, .222, .222), 'head')], .0042, .01, hairf, .02); v, n_ = smooth(v, f, 8); n = n_ * np.sign((n_ * n).sum(1).mean()); ph = hphi(v); st = lambda t: mixc(np.repeat(rgb('#a3622a')[None], len(t), 0), rgb('#e9ae5c'), np.clip(t, 0, 1)); MESH['girl']['hair'] = emit(v, n, f, W, st(.52 - .34 * np.cos(ph * 13) + .16 * np.sin(ph * 71) + .10 * np.sin(ph * 113)))
br = []; K_ = [A(.128, .842, .098), A(.132, .795, .118), A(.128, .745, .134), A(.122, .695, .150), A(.116, .645, .166), A(.110, .595, .184), A(.106, .548, .200)]
for i, c in enumerate(K_[:-1]):
    r_ = .0265 - .0012 * i; bn = 'head' if i == 0 else 'neck' if i == 1 else 'chest'; d = nz(K_[i + 1] - c)
    for sg_ in (1, -1): ax_ = nz(d * .95 + A(sg_ * .75, 0, .10)); o_ = c + A(-sg_ * .0125, .012 * sg_, .003 * sg_); br.append((('c', o_ - ax_ * .013, o_ + ax_ * .013, r_ * .78, r_ * .72, bn), .003))
br += [(('c', K_[-1] + A(0, -.016, .003), K_[-1] + A(-.002, -.040, .010), .016, .024, 'chest'), .004), (('c', K_[-1] + A(-.002, -.040, .010), K_[-1] + A(-.004, -.085, .016), .024, .004, 'chest'), .008)]
v, n, f, W = sculpt(mirror(br), .0042, .003, None, .03); ln = v[:, 0] * 260 + v[:, 1] * 330; MESH['girl']['braid'] = emit(v, n, f, W, st(.55 + .09 * np.sin(ln) + .06 * np.sin(ln * 2.3 + 1) + .25 * ss(.0, .5, n[:, 2]) - .15))
v, n, f, W = sculpt(mirror([(('c', K_[-1] + A(.0, .006, -.001), K_[-1] + A(0, -.014, .003), .0205, .0205, 'chest'), .002)]), .004, .002, None, .03); MESH['girl']['bands'] = emit(v, n, f, W)
# капюшон: оболочка с вырезом, острый кончик сзади
ho = [ell((0, .990, -.026), (.228, .226, .218), 'head'), (cap((0, 1.09, -.12), (0, 1.165, -.330), .110, .012, 'head'), .09), (ell((0, .800, -.050), (.170, .115, .140), 'head'), .07)]
def hcut(D, X):
    inner = sd(('e', A(0, .982, -.018), A(.2045, .203, .199), '', None), X); inner = np.minimum(inner, sd(('c', A(0, .70, -.02), A(0, .85, -.01), .105, .150, ''), X)); D = smax(D, -inner, .010); op = sd(('e', A(0, .935, .235), A(.190, .222, .200), '', None), X); D = smax(D, -op, .018); return smax(D, .735 - X[..., 1], .012)
v, n, f, W = sculpt(ho, .0058, .06, hcut, .03); MESH['girl']['hood'] = emit(v, n, f, W)
# пелеринка и бант
def ccut(D, X): r = np.hypot(X[..., 0], X[..., 2]); th = np.arctan2(X[..., 0], X[..., 2]); D = D + .008 * np.cos(th * 9) * ss(.73, .56, X[..., 1]); D = np.abs(D + .010) - .008; return smax(smax(D, .575 - X[..., 1] + .010 * np.cos(th * 9), .008), X[..., 1] - .752, .008)
cp = [cap((0, .74, 0), (0, .46, 0), .080, .250, 'chest')]; v, n, f, W = sculpt(cp, .0058, .03, ccut, .03); arm_ = ss(.115, .19, np.abs(v[:, 0])) * .45; W[:, BI['chest']] = 1 - arm_; W[:, BI['clav_l']] = arm_ * (v[:, 0] > 0); W[:, BI['clav_r']] = arm_ * (v[:, 0] < 0); MESH['girl']['cape'] = emit(v, n, f, W)
bw = mirror([(ell((.040, .640, .160), (.026, .026, .026), 'chest'), .004), (cap((.004, .738, .114), (.022, .690, .140), .0055, .0055, 'chest'), .004), (cap((.022, .690, .140), (.040, .655, .158), .0055, .0055, 'chest'), .004)]); v, n, f, W = sculpt(bw, .004, .005, None, .02); MESH['girl']['bow'] = emit(v, n, f, W)
MESH['girl']['eye'] = dict(c=[.069, .958, .1335], r=[.052, .061, .044]); MESH['girl']['mouth'] = MOUTH
# ================================================================ движения
M = json.load(open(PJ)); P = np.array(M['P']); N = P.shape[1]; sg = lambda a, w=9: savgol_filter(a, w, 2, axis=0); Y = A(0, 1, 0)
def frame(a, b): a = nz(a); b = nz(b - (b * a).sum(-1, keepdims=True) * a); return np.stack([a, b, np.cross(a, b)], -1)
rep = lambda v: np.repeat(np.asarray(v, float)[None], N, 0)
SCL = dict(wolf=1.12, girl=1.27); SHIFT = dict(wolf=A(.10, 0, 0), girl=A(-.22, 0, .02)); KO = 222.3; STAND = dict(wolf=.12, girl=.46)
def solve(who, w, add=None, tgt=()):   # add: сдвиг корня по кадрам; tgt: (кость 'wr0'/'an1', цель, окно)
    R = RJ[who]; s = SCL[who]; q = P[w]; fs = 1 if w == 0 else -1; L = lambda a, b: np.linalg.norm(R[b] - R[a]) * s
    Hc, Sc = q[:, 11:13].mean(1), q[:, 5:7].mean(1); em = q[:, 3:5].mean(1); up = nz(sg(nz(Sc - Hc), 7)); Lh, Ls = nz(sg(nz(q[:, 11] - q[:, 12]), 9)), nz(sg(nz(q[:, 5] - q[:, 6]), 9)); nd = nz(em - Sc); bend = ss(.25, 1.1, np.arccos(np.clip((nd * up).sum(1), -1, 1))); up3 = nz(sg(nz(up * (1 - .5 * bend)[:, None] + nd * (.15 + .45 * bend)[:, None]), 7)); Fp, Fc = frame(up, Lh), frame(up3, Ls); F0 = frame(rep(Y), rep(A(1, 0, 0))); J = {}
    H = Hc * [1, 0, 1] + SHIFT[who]; J['hip'] = H.copy(); J['chest'] = H + up * L('hip', 'chest'); rot = lambda F, o: ((F @ np.swapaxes(F0, 1, 2)) @ (o * s))
    for i, m in enumerate((A(1, 1, 1), A(-1, 1, 1))):
        J[f'sh{i}'] = J['chest'] + rot(Fc, (R['sh'] - R['chest']) * m); u, f_ = nz(q[:, 7 + i] - q[:, 5 + i]), nz(q[:, 9 + i] - q[:, 7 + i]); J[f'el{i}'] = J[f'sh{i}'] + u * L('sh', 'el'); J[f'wr{i}'] = J[f'el{i}'] + f_ * L('el', 'wr')
        J[f'th{i}'] = H + rot(Fp, (R['th'] - R['hip']) * m); pl = sg(ss(.42, .16, q[:, 15 + i, 1]) * ss(.45, .75, up[:, 1]), 9)[:, None] * STAND[who]; dt, dc = nz(q[:, 13 + i] - q[:, 11 + i]), nz(q[:, 15 + i] - q[:, 13 + i]); J[f'kn{i}'] = J[f'th{i}'] + nz(dt * (1 - pl) - Y * pl) * L('th', 'kn'); J[f'an{i}'] = J[f'kn{i}'] + nz(dc * (1 - pl) - Y * pl) * L('kn', 'an')
    # на пол: ступни или то, что ниже
    rad = dict(hip=.17 * s if who == 'wolf' else .10, chest=.19 * s if who == 'wolf' else .10); 
    for k in J: rad.setdefault(k, R['an'][1] * s if k[:2] == 'an' else (.09 if who == 'wolf' else .045))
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
    dx = np.clip((q[:, 0, 0] - em[:, 0]) / .1 * fs, .55, 1) * fs; py = np.clip((q[:, 0, 1] - em[:, 1] + .02) / .12, -.7, .6); J['Zh'] = np.stack([dx, py * .7, .55 * np.ones(N)], 1); J['Uh'] = nz(sg(nd * .55 + Y * .5, 9)); J['neck'] = J['chest'] + rot(Fc, R['neck'] - R['chest']); J['head'] = J['neck'] + nz(up3 * .6 + J['Uh'] * .4) * L('neck', 'head'); return J, (up, up3, Fp, Fc, F0, Lh, Ls, fs, s, R)
def headm(J, G, look=None, k=.0):
    Z_ = nz(J['Zh']); 
    if look is not None: Z_ = nz(Z_ * (1 - k) + nz(look - J['head']) * k + .30 * k * A(0, 0, 1))
    Z_ = nz(sg(Z_, 9)); return frame(Z_, J['Uh']), Z_
def hp_(J, G, Fz, p): R, s = G[9], G[8]; F0 = frame(rep(A(0, 0, 1)), rep(Y)); return J['head'] + ((Fz @ np.swapaxes(F0, 1, 2)) @ ((A(*p) - R['head']) * s))
JW, GWf = solve('wolf', 0); JG, GGf = solve('girl', 1); g_ = lambda c, w: np.exp(-((np.arange(N) - c) / w) ** 2)
def looks(JW, JG): FW, _ = headm(JW, GWf, JG['head'], .35); FG, _ = headm(JG, GGf, JW['head'], .45 * (1 - ss(232, 238, np.arange(N)))[:, None]); return FW, FG
FW, FG = looks(JW, JG); jaw = hp_(JW, GWf, FW, (-.06, 1.50, .27)); snout = hp_(JW, GWf, FW, (-.02, 1.56, .44)); snout2 = hp_(JW, GWf, FW, (-.050, 1.52, .47)); knee = JW['kn0'] * .5 + JW['th0'] * .5
ev = []   # удары: рывок корня + рука точно в цель
for fr, k, G, sw, reach in ((22, None, snout, 3.2, .30), (222.3, 'wr0', snout2, 2.4, .30)):
    i = int(round(fr)); k = k or min(('wr0', 'wr1'), key=lambda a: np.linalg.norm(JG[a][i] - G[i])); sh = JG['sh' + k[-1]]; d = G - sh; L_ = (np.linalg.norm(RJ['girl']['el'] - RJ['girl']['sh']) + np.linalg.norm(RJ['girl']['wr'] - RJ['girl']['el'])) * SCL['girl'] * .96 + .055; r = np.linalg.norm(d, axis=1); want = G + nz(A(.90, -.40 if fr > 100 else -.34, .12)) * L_; ev.append((k, G, fr, sw, want - sh)); print('удар', fr, k, 'не достаёт, м', round(float(max(0, r[i] - L_)), 2), 'высота цели', round(float(G[i, 1]), 2))
add = sum(e[4][int(round(e[2]))][None] * np.exp(-(np.abs((np.arange(N) - e[2])) / (e[3] * (2.6 if True else 1))) ** 2)[:, None] for e in ev) + ss(231, 239, np.arange(N))[:, None] * A(.02, .13, .10); JG, GGf = solve('girl', 1, add); FW, FG = looks(JW, JG)
def aim(k, G): d = nz(G - JG['el' + k[-1]]); return G - d * .055
tg = [(k, aim(k, G), g_(fr, sw)) for k, G, fr, sw, _ in ev]; kk = min(('an0', 'an1'), key=lambda a: np.linalg.norm(JG[a][88] - knee[88])); tg.append((kk, knee + A(.16, .0, .06), g_(88, 5) * .8)); JG, GGf = solve('girl', 1, add, tg); FW, FG = looks(JW, JG)
for k, G, fr, sw, _ in ev: i = int(round(fr)); print('точность удара', fr, k, round(float(np.linalg.norm(JG[k][i] - G[i])), 3))
ov = JG['head'] + A(-.10, .56, .10); JW, GWf = solve('wolf', 0, None, [('wr0', ov + A(0, 0, -.16), np.where(np.arange(N) < 228, g_(228, 3.2), g_(228, 6)) * .9)])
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
OUTJ = dict(bones=BN, n=N, fps=30, hc=M['hc'], f=M['f'], yaw=M['yaw'], pit=M['pit'], wolf=dict(mesh=MESH['wolf'], **mats('wolf', JW, GWf, FW)), girl=dict(mesh=MESH['girl'], **mats('girl', JG, GGf, FG))); json.dump(OUTJ, open(OUT + '/toon.json', 'w')); open(OUT + '/toon.bin', 'wb').write(b''.join(BLOB)); print('байт', off, {w: {k: m.get('n') for k, m in MESH[w].items()} for w in MESH})
