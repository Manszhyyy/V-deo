"""Зрители: 8 упрощённых фигур с цветом в вершинах → crowd.json/bin.  python crowd.py MH_DIR OUT_DIR [PYLIB]"""
import json, sys, runpy, io, contextlib, numpy as np, cv2
MH, OUT = sys.argv[1:3]; sys.path.append(sys.argv[3]); import fast_simplification as fs
src = open(__file__.replace('crowd.py', 'people.py')).read().split('# ---------- движения боя')[0]; sys.argv = ['people.py', MH, '', OUT]; exec(src)
def tri_colors(px, tex): im = cv2.imread(D + 'proxies/' + tex); h, w = im.shape[:2]; return im, h, w
def build(tg, suit, hair, skin, arms, tint):
    V = V0.copy()
    for n, k in tg.items(): V += T(n) * k
    V *= .1; J = {b: joint(V, RIG[b]['head']) for b in BN}; parts = []; dl = np.zeros(NV, bool)
    def add(P, Wt, q, uq, uv, im, mul=(1, 1, 1)):
        h, w = im.shape[:2]; c = np.zeros((len(P), 3)); cnt = np.zeros(len(P)); u = uv[uq.ravel()] % 1; col = im[np.clip(((1 - u[:, 1]) * h).astype(int), 0, h - 1), np.clip((u[:, 0] * w).astype(int), 0, w - 1), :3][:, ::-1] / 255.; np.add.at(c, q.ravel(), col); np.add.at(cnt, q.ravel(), 1); parts.append((P, Wt, quads(q), c / np.maximum(cnt, 1)[:, None] * np.array(mul)))
    for p, mul in ((suit, tint), (hair, (1, 1, 1)), ('clothes/shoes03', (1, 1, 1))):
        px = proxy(p); dl |= px['dl']; add(fit(px, V, .1), carry(px, W), px['q'], px['uq'], px['uv'], cv2.imread(D + 'proxies/' + p + '/' + px['map']['mapDiffuse']), mul)
    keep = ~dl[F].all(1); add(V, W, F[keep], FT[keep], VT, cv2.GaussianBlur(cv2.imread(D + 'skins/' + skin), (0, 0), 3))
    P = np.concatenate([p[0] for p in parts]); Wt = np.concatenate([p[1] for p in parts]); C = np.concatenate([p[3] for p in parts]); o = np.cumsum([0] + [len(p[0]) for p in parts]); I = np.concatenate([p[2] + o[i] for i, p in enumerate(parts)]); used, inv = np.unique(I, return_inverse=True); P, Wt, C, I = P[used], Wt[used], C[used], inv.reshape(-1, 3)
    M = {b: np.eye(4) for b in BN}; par = {b: RIG[b]['parent'] for b in BN}
    def rx(ax, deg, p): a = np.radians(deg); ax = np.array(ax, float); ax /= np.linalg.norm(ax); x, y, z = ax; KK = np.array([[0, -z, y], [z, 0, -x], [-y, x, 0]]); R = np.eye(4); R[:3, :3] = np.eye(3) + np.sin(a) * KK + (1 - np.cos(a)) * KK @ KK; R[:3, 3] = p - R[:3, :3] @ p; return R
    loc = {b: np.eye(4) for b in BN}
    for s, g in (('l', 1), ('r', -1)):
        up, bend = arms; loc['upperarm_' + s] = rx((0, 0, 1), g * up, J['upperarm_' + s]) @ rx((1, 0, 0), -bend * .45, J['upperarm_' + s]); u = J['hand_' + s] - J['lowerarm_' + s]; loc['lowerarm_' + s] = rx(np.cross(u, [0, 0, 1]), bend, J['lowerarm_' + s])
    def glob(b): return loc[b] if not par.get(b) or par[b] not in loc else glob(par[b]) @ loc[b]
    A = np.stack([glob(b) for b in BN]); X = np.einsum('vb,bij,vj->vi', Wt, A, np.concatenate([P, np.ones((len(P), 1))], 1))[:, :3]; X[:, 1] -= X[:, 1].min()
    pts, tris = fs.simplify(X.astype(np.float32), I.astype(np.int32), target_count=1500); from scipy.spatial import cKDTree; ix = cKDTree(X).query(pts)[1]; col = C[ix]; n = normals(pts.astype(float), tris); return pts, n, col ** 2.2, tris
m, fm = 'macrodetails/asian-male-young', 'macrodetails/asian-female-young'; ms, fsn = 'young_caucasian_male/textures/', 'young_caucasian_female/textures/'; import glob as gl, os
sm = [x[len(D + 'skins/'):] for x in gl.glob(D + 'skins/young_caucasian_male/textures/*.png')][0]; sf = [x[len(D + 'skins/'):] for x in gl.glob(D + 'skins/young_caucasian_female/textures/*.png')][0]; um, uf = 'macrodetails/universal-male-young-averagemuscle-averageweight', 'macrodetails/universal-female-young-averagemuscle-averageweight'
L = [({m: 1, um: 1}, 'clothes/male_casualsuit05', 'hair/short04', sm, (-42, 25), (1, 1, 1)), ({m: 1, um: 1}, 'clothes/male_casualsuit02', 'hair/short02', sm, (-40, 62), (1, 1, 1)), ({fm: 1, uf: 1}, 'clothes/female_casualsuit01', 'hair/long01', sf, (-40, 70), (1.6, .8, .8)), ({m: 1, um: 1}, 'clothes/male_elegantsuit01', 'hair/short01', sm, (-44, 12), (1, 1, 1)),
     ({m: 1, um: 1}, 'clothes/male_casualsuit03', 'hair/short04', sm, (88, 30), (1, 1, 1)), ({fm: 1, uf: 1}, 'clothes/female_elegantsuit01', 'hair/bob01', sf, (80, 45), (1, 1, 1)), ({m: 1, um: 1}, 'clothes/male_casualsuit06', 'hair/short02', sm, (95, 12), (.9, .9, .9)), ({fm: 1, uf: 1}, 'clothes/female_casualsuit01', 'hair/ponytail01', sf, (70, 70), (.8, 1.2, 1.6))]
R = []
for a in L: p, n, c, t = build(*a); R.append(dict(n=len(p), pos=put(p, 'f4'), nor=put(n, 'f4'), col=put(c, 'f4'), idx=put(t, 'u4'))); print(a[1], len(p), len(t), 'рост', round(float(p[:, 1].max()), 2))
json.dump(R, open(OUT + '/crowd.json', 'w')); open(OUT + '/crowd.bin', 'wb').write(b''.join(BLOB))
