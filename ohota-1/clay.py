"""Лепка: гладкие тела (SDF) → сетка с весами костей. Общая часть, взята из boi-2/heroes.py. Лицо по +z, левая сторона +x."""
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
MESH = {}; RJ = {}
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
def faceat(F, o, x, y, lift): x, y = np.asarray(x, float), np.asarray(y, float); O = np.stack([x, y, np.full(x.shape, o)], -1); p, s = onsurf(F, O, np.broadcast_to(A(0, 0, 1.), O.shape)); return p + A(0, 0, lift)
def mouth(F, o, xc, yc, shapes, nu=45, nv=17, lift=.002):   # рот-накладка: набор форм (полуширина, высота, изгиб, верх)
    uu, vv = np.meshgrid(np.linspace(-1, 1, nu), np.linspace(0, 1, nv)); R = []
    for w_, h_, c_, r_ in shapes: e = np.sqrt(np.maximum(0, 1 - np.abs(uu) ** 2.3)); R.append(faceat(F, o, xc + uu * w_, yc + c_ * uu ** 2 + h_ * r_ * e - vv * h_ * e, lift).reshape(-1, 3))
    ii = np.arange(nu * nv).reshape(nv, nu); a, b, c, d = ii[:-1, :-1].ravel(), ii[:-1, 1:].ravel(), ii[1:, :-1].ravel(), ii[1:, 1:].ravel(); rim = np.concatenate([ii[0], ii[-1][::-1]]); return dict(sh=[put(r, 'f4') for r in R], idx=put(np.concatenate([np.stack([a, c, b], 1), np.stack([b, c, d], 1)]), 'u4'), rim=rim.tolist(), v=put(vv.ravel(), 'f4'), u=put(uu.ravel(), 'f4'))
