"""Реалистичные дед и бабушка (MakeHuman, данные CC0/AGPL — в репозиторий не кладём) + посадка скелета на движения боя.
python people.py MH_DIR TRACK_DIR OUT_DIR    MH_DIR: распакованные anny (PyPI) в a/ и makehuman-data (npm) в nd/;  пишет ppl.json + ppl.bin + текстуры"""
import gzip, json, os, sys, numpy as np
from scipy.signal import savgol_filter
MH, TR, OUT = sys.argv[1:4]; FIST, HEAD, RT = 1., (1.08, 1.08), (.165, .175); B = MH + '/a/anny/data/mpfb2/'; D = MH + '/nd/package/public/data/'; FU = MH + '/a/anny/data/faceunits01/targets/faceunits/'
# ---------- основа
V0, VT, F, FT, G = [], [], [], [], {}; cur = None
for l in open(B + '3dobjs/base.obj'):
    p = l.split()
    if not p: continue
    if p[0] == 'v': V0.append([float(x) for x in p[1:4]])
    elif p[0] == 'vt': VT.append([float(x) for x in p[1:3]])
    elif p[0] == 'g': cur = p[1]
    elif p[0] == 'f':
        q = [x.split('/') for x in p[1:]]; a = [int(x[0]) - 1 for x in q]; G.setdefault(cur, set()).update(a)
        if cur == 'body': F.append(a if len(a) == 4 else a + [a[2]]); u = [int(x[1]) - 1 for x in q]; FT.append(u if len(u) == 4 else u + [u[2]])
V0, VT, F, FT = np.array(V0), np.array(VT), np.array(F), np.array(FT); NV = len(V0)
def target(path):
    d = np.zeros((NV, 3)); o = gzip.open(path, 'rt') if path.endswith('.gz') else open(path)
    for l in o:
        if l[0] == '#' or not l.strip(): continue
        p = l.split(); d[int(p[0])] = [float(x) for x in p[1:4]]
    return d
T = lambda n: target(B + 'targets/' + n + '.target.gz')
RIG = json.load(open(B + 'rigs/standard/rig.game_engine.json')); WG = json.load(open(B + 'rigs/standard/weights.game_engine.json'))['weights']; BN = sorted(RIG); BI = {b: i for i, b in enumerate(BN)}
W = np.zeros((NV, len(BN)));
for b, v in WG.items():
    for i, w in v: W[i, BI[b]] = w
W /= np.maximum(W.sum(1, keepdims=True), 1e-9)
def joint(V, h): return V[list(G[h['cube_name']])].mean(0) if h['strategy'] == 'CUBE' else V[h['vertex_indices']].mean(0)
nz = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-20)
def top4(w): i = np.argsort(-w, 1)[:, :4]; x = np.take_along_axis(w, i, 1); return i, x / np.maximum(x.sum(1, keepdims=True), 1e-9)
def normals(P, tri):   # гладкие, с учётом совпадающих точек
    n = np.zeros_like(P); f = np.cross(P[tri[:, 1]] - P[tri[:, 0]], P[tri[:, 2]] - P[tri[:, 0]]); [np.add.at(n, tri[:, k], f) for k in range(3)]; n = nz(n); n[np.linalg.norm(n, axis=1) < .5] = [0, 1, 0]; return n
BLOB, META = [], {}; off = 0
def put(a, t):
    global off
    a = np.ascontiguousarray(a, t); BLOB.append(a.tobytes()); r = [off, a.size]; off += a.nbytes; pad = (-off) % 4; BLOB.append(b'\0' * pad); off += pad; return r
def quads(q): return np.concatenate([q[:, [0, 1, 2]], q[:, [0, 2, 3]]])
def emit(P, Wt, q, uvq, uvs, morphs, tri=None):   # разворачиваем точки по uv
    key = np.stack([q.ravel(), uvq.ravel()], 1); u, inv = np.unique(key, axis=0, return_inverse=True); inv = inv.reshape(q.shape); vi = u[:, 0]; t0 = quads(q); t0 = t0[(t0[:, 0] != t0[:, 1]) & (t0[:, 1] != t0[:, 2]) & (t0[:, 2] != t0[:, 0])]; N = normals(P, t0); t1 = quads(inv); t1 = t1[(t1[:, 0] != t1[:, 1]) & (t1[:, 1] != t1[:, 2]) & (t1[:, 2] != t1[:, 0])]
    si, sw = top4(Wt[vi]); m = {k: put(d[vi], 'f4') for k, d in morphs.items() if np.abs(d[vi]).max() > 1e-6}
    return dict(n=len(vi), pos=put(P[vi], 'f4'), nor=put(N[vi], 'f4'), uv=put(uvs[u[:, 1]], 'f4'), idx=put(t1, 'u4'), si=put(si, 'u2'), sw=put(sw, 'f4'), morph=m)
def proxy(path):
    d = json.load(open(D + 'proxies/' + path + '/' + path.split('/')[-1] + '.json')); f = d['faces']; q, uq, i = [], [], 0
    while i < len(f):
        t = f[i]; k = 4 if t & 1 else 3; a = f[i + 1:i + 1 + k]; j = i + 1 + k + (1 if t & 2 else 0); assert t & 8; b = f[j:j + k]; i = j + k; q.append(a if k == 4 else a + [a[2]]); uq.append(b if k == 4 else b + [b[2]])
    dv = np.array([str(x) in ('1', 'True', 'true') for x in d['metadata'].get('deleteVerts', [0] * NV)] or [False] * NV); return dict(r=np.array(d['ref_vIdxs'], int), w=np.array(d['weights'], float), o=np.array(d['offsets'], float), q=np.array(q), uq=np.array(uq), uv=np.array(d['uvs'][0]).reshape(-1, 2), dl=dv, map=d['materials'][0])
def fit(px, V, sc=1.): return (V[px['r']] * px['w'][..., None]).sum(1) + px['o'] * sc
def carry(px, A): return (A[px['r']] * px['w'][..., None]).sum(1)
# ---------- движения боя
Z = np.load(TR + '/track.npz'); K, H = Z['K'][:, :242, :, :2], Z['H'][:242]; N = K.shape[1]; F0, HC, YH = 1100., 2.08, -40.
sg = lambda a, w=15: savgol_filter(a, w, 2, axis=0); ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))
c = sg(np.array([h @ [512, 288, 1] for h in H])[:, :2] - [512, 288], 7); f = F0 * sg(np.hypot(H[:, 0, 0], H[:, 1, 0]), 7); yaw = np.arctan(-c[:, 0] / F0); pit = -np.arctan((288 - YH) / F0) + np.arctan(c[:, 1] / F0)
def rays(P2):   # (N,17,2) → направления в мире
    x, y = (P2[..., 0] - 512) / f[:, None], -(P2[..., 1] - 288) / f[:, None]; z = -np.ones_like(x); cp, sp = np.cos(pit)[:, None], np.sin(pit)[:, None]; y, z = y * cp - z * sp, y * sp + z * cp; cy, sy = np.cos(yaw)[:, None], np.sin(yaw)[:, None]; return np.stack([x * cy - z * sy, y, x * sy + z * cy], -1)
R = np.array([rays(K[w]) for w in (0, 1)]); at = lambda r, d: np.array([0, HC, 0]) + r * (d / -r[..., 2])[..., None]
def lift(L, AH):   # L[w]: длины костей (плечо, предпл, бедро, голень, ширина плеч, таза) — глубина такая, чтобы кости сохраняли длину
    P = np.zeros((2, N, 17, 3)); root = np.zeros((2, N)); Da = [None, None]
    for w in (0, 1):
        an = R[w][:, [15, 16]]; Dg = -an[..., 2] * (HC - AH[w]) / -np.minimum(an[..., 1], -.05); lo = sg(Dg.min(1), 11); Dg = np.minimum(Dg, 12); h = np.stack([at(an[:, k], lo)[:, 1] for k in (0, 1)], 1); q = lo[:, None] + (Dg - lo[:, None]) * (1 - ss(.30, .62, h)); Da[w] = sg(q, 9); root[w] = sg(q.mean(1), 21)
    for w in (0, 1):
        near = 1 if w == 0 else -1; r = R[w]; o = 1 - w; Lu, Lf, Lt, Lc, Ws, Wh = L[w]; pt = lambda j, d: at(r[:, j], d); miss = lambda LL, l: np.sqrt(np.maximum(0, LL * LL - l * l)); flat = lambda a, b: np.linalg.norm((pt(a, root[w]) - pt(b, root[w])), axis=1)
        D = np.repeat(root[w][:, None], 17, 1); hw, sw = sg(miss(Wh, flat(11, 12)) / 2, 11), sg(miss(Ws, flat(5, 6)) / 2, 11)
        for s, (hp, kn, an, sh, el, wr) in enumerate(((11, 13, 15, 5, 7, 9), (12, 14, 16, 6, 8, 10))):
            g = near * (1 if s else -1); D[:, hp] -= g * hw; D[:, sh] -= g * sw; D[:, an] = Da[w][:, s]
            H3, A3 = pt(hp, D[:, hp]), pt(an, D[:, an]); m0 = (D[:, hp] + D[:, an]) / 2; best = None; grid = np.linspace(-.42, .42, 57); C = np.zeros((N, 57))
            for i, e in enumerate(grid): k3 = pt(kn, m0 + e); C[:, i] = (np.linalg.norm(k3 - H3, axis=1) - Lt) ** 2 + (np.linalg.norm(k3 - A3, axis=1) - Lc) ** 2 + .004 * (e + .10 * 1) ** 2   # колено чуть к камере
            D[:, kn] = m0 + sg(grid[C.argmin(1)], 13)
            D[:, el] = D[:, sh] - g * sg(miss(Lu, np.linalg.norm(pt(el, D[:, sh]) - pt(sh, D[:, sh]), axis=1)), 9) * .92
            dx = K[o][:, 0, 0] - K[w][:, sh, 0]; pr = np.clip((K[w][:, wr, 0] - K[w][:, sh, 0]) / np.where(np.abs(dx) < 40, 40 * near, dx), 0, 1); m = sg(miss(Lf, np.linalg.norm(pt(wr, D[:, el]) - pt(el, D[:, el]), axis=1)), 9); a1 = D[:, el] + g * m; e = ss(.5, .95, pr); D[:, wr] = a1 + (np.clip(root[o], D[:, el] - m - .10, D[:, el] + m + .10) - a1) * e
        D = sg(D, 9); hc_, sc_ = (pt(11, D[:, 11]) + pt(12, D[:, 12])) / 2, (pt(5, D[:, 5]) + pt(6, D[:, 6])) / 2; ax_ = nz(sc_ - hc_); ln_ = np.linalg.norm(sc_ - hc_, axis=1); lo_, hi_ = hc_ - ax_ * .12, sc_ + ax_ * .30
        def need(j, rad):   # на сколько подвинуть к камере, чтобы выйти из туловища
            sh = np.zeros(N); done = np.zeros(N, bool)
            for st in np.arange(0, .62, .01):
                q = pt(j, D[:, j] - st); t = np.clip(((q - lo_) * (hi_ - lo_)).sum(1) / ((hi_ - lo_) ** 2).sum(1), 0, 1); dd = np.linalg.norm(q - lo_ - (hi_ - lo_) * t[:, None], axis=1); ok = (dd >= rad) & ~done; sh[ok] = st; done |= ok
            return sh
        KC = Z['K'][w, :242, :, 2]
        for s, (sh, el, wr) in enumerate(((5, 7, 9), (6, 8, 10))):
            g = near * (1 if s else -1); hid = sg((KC[:, wr] < .30).astype(float), 15) > .5
            for j, rad, ref in ((wr, RT[w] + .075, wr), (el, RT[w] + .03, el)):
                sh_ = need(j, rad); sh_[hid] = 0
                if j == el and g < 0: sh_ *= .35
                from scipy.ndimage import maximum_filter1d
                D[:, j] -= np.clip(sg(maximum_filter1d(sh_, 5), 11), 0, None)
        for j in range(17):
            P[w][:, j] = pt(j, D[:, j]); lim = AH[w] if j > 14 else .10 if j > 4 else .15; low = P[w][:, j, 1] < lim; t = (HC - lim) / -np.minimum(r[:, j, 1], -1e-3); P[w][low, j] = (np.array([0, HC, 0]) + r[:, j] * t[:, None])[low]
    return P
# ---------- персонажи
MAC = 'macrodetails/'
CH = [dict(name='ata', tg={MAC + 'asian-male-old': .55, MAC + 'caucasian-male-old': .45, MAC + 'universal-male-old-averagemuscle-averageweight': .8, MAC + 'universal-male-old-averagemuscle-minweight': .2, 'head/head-age-incr': .5, 'head/head-oval': .4, 'nose/nose-hump-incr': .5, 'nose/nose-scale-vert-incr': .3, 'cheek/l-cheek-bones-incr': .5, 'cheek/r-cheek-bones-incr': .5, 'head/head-fat-decr': .3},
           wear=[('top', 'clothes/male_casualsuit06'), ('shoes', 'clothes/shoes01'), ('hair', 'hair/short04'), ('mus', 'hair/Moustache'), ('brow', 'eyebrows/eyebrow010'), ('hat', 'clothes/fedora')]),
      dict(name='apa', tg={MAC + 'asian-female-old': 1.0, MAC + 'universal-female-old-averagemuscle-averageweight': .62, MAC + 'universal-female-old-averagemuscle-maxweight': .38, 'head/head-age-incr': 1.0, 'head/head-oval': .5, 'cheek/l-cheek-volume-incr': .15, 'cheek/r-cheek-volume-incr': .15, 'cheek/l-cheek-bones-incr': .7, 'cheek/r-cheek-bones-incr': .7, 'nose/nose-scale-vert-decr': .3, 'chin/chin-height-decr': .3, 'chin/chin-width-decr': .7, 'chin/chin-jaw-drop-incr': .3, 'mouth/mouth-scale-horiz-decr': .3, 'mouth/mouth-angles-down': .4},
           wear=[('top', 'clothes/female_elegantsuit01'), ('shoes', 'clothes/shoes03'), ('brow', 'eyebrows/eyebrow010')])]
MORPH = dict(blink=['eyeBlinkLeft', 'eyeBlinkRight'], jaw=['jawOpen'], frown=['browDownLeft', 'browDownRight', 'mouthPressLeft', 'mouthPressRight', 'eyeSquintLeft', 'eyeSquintRight'], shock=['browInnerUp', 'browOuterUpLeft', 'browOuterUpRight', 'eyeWideLeft', 'eyeWideRight', 'mouthFunnel'], smirk=['mouthSmileRight', 'mouthDimpleRight', 'cheekSquintRight'], side=['mouthLeft', 'jawLeft', 'mouthStretchLeft'], pain=['noseSneerLeft', 'noseSneerRight', 'cheekSquintLeft', 'cheekSquintRight', 'mouthStretchLeft', 'mouthStretchRight'])
MD = {k: sum(target(FU + n + '.target') for n in v) for k, v in MORPH.items()}; REST = []
for ci, C in enumerate(CH):
    V = V0.copy()
    for n, k in C['tg'].items(): V += T(n) * k
    V *= .1; J = {b: joint(V, RIG[b]['head']) for b in BN}; Jt = {b: joint(V, RIG[b]['tail']) for b in BN}; dl = np.zeros(NV, bool); M = {}; mo = {k: d * .1 for k, d in MD.items()}
    if ci == 0: # вмятина на щеке от удара (кулак прилетает в левую щёку деда — она ближе к камере после разворота)
        ck = V[T('cheek/l-cheek-volume-incr').__abs__().sum(1).argmax()]; q = np.exp(-((V - ck) ** 2).sum(1) / .034 ** 2); mo['dent'] = q[:, None] * np.array([-.020, -.002, -.010]); ck2 = ck * [-1, 1, 1]; q2 = np.exp(-((V - ck2) ** 2).sum(1) / .036 ** 2); mo['dentR'] = q2[:, None] * np.array([.020, -.002, -.010])
    for tag, p in C['wear']:
        px = proxy(p); P = fit(px, V, .1); dl |= px['dl'];
        if tag == 'hat': c0 = P.mean(0); a = np.radians(-9); P = (P - c0) @ np.array([[1, 0, 0], [0, np.cos(a), np.sin(a)], [0, -np.sin(a), np.cos(a)]]) + c0 + [0, .012, -.006] 
        if ci == 1 and tag == 'top': C['chest'] = [[float(y), float(P[(np.abs(P[:, 0]) < .055) & (np.abs(P[:, 1] - y) < .02)][:, 2].max())] for y in (J['neck_01'][1] - .035, J['neck_01'][1] - .075, J['neck_01'][1] - .125)]; uu = px['uv'][px['uq']]; k = ~((uu[..., 0] < .775) & (uu[..., 1] > .455)).any(1); px['q'], px['uq'] = px['q'][k], px['uq'][k]; P = P + normals(P, quads(px['q'])) * .0055
        M[tag] = dict(emit(P, carry(px, W), px['q'], px['uq'], px['uv'], {k: carry(px, d) for k, d in mo.items()} if tag in ('mus', 'brow', 'hair') else {}), tex=p + '/' + str(px['map'].get('mapDiffuse')), nrm=p + '/' + str(px['map'].get('mapNormal')))
    for tag, p in (('eyes', 'eyes/HighPolyEyes'), ('lash', 'eyelashes/Eyelashes01'), ('teeth', 'teeth/Teeth_Base')): px = proxy(p); M[tag] = dict(emit(fit(px, V, .1), carry(px, W), px['q'], px['uq'], px['uv'], {k: carry(px, d) for k, d in mo.items()} if tag != 'eyes' else {}), tex=p + '/' + str(px['map'].get('mapDiffuse')))
    dl |= (ci == 1) & (W[:, BI['thigh_l']] + W[:, BI['thigh_r']] + W[:, BI['pelvis']] > .35); dl &= ~((V[:, 1] > J['neck_01'][1] - .025) & (np.abs(V[:, 0]) < .066)); keep = ~dl[F].all(1); hw = W[:, [BI[b] for b in BN if b.startswith(('hand', 'index', 'middle', 'ring', 'pinky', 'thumb'))]].sum(1)
    Vs = V - normals(V, quads(F)) * (.009 * ss(J['neck_01'][1] + .045, J['neck_01'][1] - .005, V[:, 1]) * (W[:, BI['head']] < .3))[:, None]; M['skin'] = emit(Vs, W, F[keep], FT[keep], VT, mo)
    # перчатки: те же кисти, чуть толще; пальцы от средней фаланги открыты
    tip = W[:, [BI[b] for b in BN if b[:-2].endswith('_03')]].sum(1) + W[:, [BI[b] for b in BN if b[:-2].endswith('_02')]].sum(1); wr = {s: J['hand_' + s] for s in 'lr'}; gl = np.zeros(NV, bool)
    for s in 'lr': ax = nz(J['middle_01_' + s] - wr[s]); al = (V - wr[s]) @ ax; near_ = np.linalg.norm(V - wr[s], axis=1) < .24; gl |= near_ & (al > -.075) & (tip < .45) & ((V[:, 0] > 0) == (s == 'l'))
    gf = F[gl[F].all(1)]; gu = FT[gl[F].all(1)]; Nb = normals(V, quads(F)); th = np.zeros(NV); used = np.unique(gf); pad = sum(np.exp(-((V - (J['middle_01_' + s] + J['ring_01_' + s]) / 2) ** 2).sum(1) / .045 ** 2) for s in 'lr'); th[used] = .0045 + .010 * pad[used]; M['glove'] = emit(V + Nb * th[:, None], W, gf, gu, VT, {})
    if ci == 1:   # платок: облегает голову, лицо открыто, концы завязаны под подбородком
        hb = W[:, BI['head']] + W[:, BI['neck_01']] > .5; tri = quads(F); tri = tri[hb[tri].all(1)]; ey = V[list(G['helper-l-eye'] | G['helper-r-eye'])].mean(0); ctr = np.array([0, ey[1] - .012, ey[2] - .088]); nb, na = 96, 34; bt = np.linspace(0, 2 * np.pi, nb, endpoint=False); up, dn, sd = np.radians([35, 64, 60]); a0 = np.where(np.sin(bt) > 0, sd + (up - sd) * np.sin(bt) ** 2, sd + (dn - sd) * np.sin(bt) ** 2); tt = np.linspace(0, 1, na); al = a0[:, None] + (np.pi * .985 - a0[:, None]) * tt[None] ** .9; dr = np.stack([np.sin(al) * np.cos(bt)[:, None], np.sin(al) * np.sin(bt)[:, None], np.cos(al)], -1).reshape(-1, 3); A, E1, E2 = V[tri[:, 0]] - ctr, V[tri[:, 1]] - V[tri[:, 0]], V[tri[:, 2]] - V[tri[:, 0]]; rad = np.zeros(len(dr))
        for i in range(0, len(dr), 256):
            d = dr[i:i + 256]; pv = np.cross(d[:, None], E2[None]); det = (E1[None] * pv).sum(-1); inv = 1 / np.where(np.abs(det) < 1e-12, 1e-12, det); u = (-A[None] * pv).sum(-1) * inv; qv = np.cross(-A, E1); v = (d[:, None] * qv[None]).sum(-1) * inv; t = (E2 * qv).sum(-1)[None] * inv; ok = (u >= 0) & (v >= 0) & (u + v <= 1) & (t > 0); rad[i:i + 256] = np.where(ok, t, 0).max(1)
        rad = rad.reshape(nb, na); rad = np.where(rad == 0, np.median(rad[rad > 0]), rad); rad = np.minimum(rad, .150)
        from scipy.ndimage import gaussian_filter, maximum_filter
        rs = maximum_filter(rad, (5, 5), mode=('wrap', 'nearest')); rs = gaussian_filter(rs, (2.6, 1.8), mode=('wrap', 'nearest')); bg, tg = np.meshgrid(bt, tt, indexing='ij'); rs = np.maximum(rs, rad + .003) + .0045; k0 = ss(0, .10, tg); rs = (rad + .0045) * (1 - k0) + rs * k0; rs += .0016 * np.sin(bg * 7 + tg * 5) * tg * (1 - tg) * 3 + .0010 * np.sin(bg * 15 - tg * 9) * ss(.05, .2, tg) * (tg < .6) ; P = ctr + dr * rs.ravel()[:, None]; edge = ctr + dr.reshape(nb, na, 3)[:, 0] * (rs[:, 0] - .009)[:, None]; P = np.concatenate([P, edge]); ii = lambda b, a: (b % nb) * na + a; q = [[ii(b, a), ii(b, a + 1), ii(b + 1, a + 1), ii(b + 1, a)] for b in range(nb) for a in range(na - 1)] + [[nb * na + b, ii(b, 0), ii(b + 1, 0), nb * na + (b + 1) % nb] for b in range(nb)]
        uv = np.concatenate([np.stack([.5 + tg.ravel() * np.cos(bg.ravel()) * .5, .5 + tg.ravel() * np.sin(bg.ravel()) * .5], 1), np.tile([.5, .5], (nb, 1))]); wt = np.zeros((len(P), len(BN))); nk = ss(ctr[1] - .10, ctr[1] - .19, P[:, 1]) if False else 1 - ss(ctr[1] - .19, ctr[1] - .09, P[:, 1]); wt[:, BI['head']] = 1 - nk * .6; wt[:, BI['neck_01']] = nk * .6; q = np.array(q); M['scarf'] = emit(P, wt, q, q, uv, {}); 
        bh = np.linspace(np.radians(12), np.radians(168), 60); th_ = np.linspace(0, 1, 10); a1 = np.interp(bh, bt, a0); drop = np.radians(9.5) * np.sin((bh - bh[0]) / (bh[-1] - bh[0]) * np.pi) ** .6 * (1 - .32 * np.exp(-((bh - np.pi / 2) / .10) ** 2)); ah = (a1 - drop)[:, None] + (drop + np.radians(6))[:, None] * th_[None]; dh = np.stack([np.sin(ah) * np.cos(bh)[:, None], np.sin(ah) * np.sin(bh)[:, None], np.cos(ah)], -1).reshape(-1, 3); rh = np.zeros(len(dh))
        for i in range(0, len(dh), 256): d = dh[i:i + 256]; pv = np.cross(d[:, None], E2[None]); det = (E1[None] * pv).sum(-1); inv = 1 / np.where(np.abs(det) < 1e-12, 1e-12, det); u = (-A[None] * pv).sum(-1) * inv; qv = np.cross(-A, E1); v = (d[:, None] * qv[None]).sum(-1) * inv; t = (E2 * qv).sum(-1)[None] * inv; ok = (u >= 0) & (v >= 0) & (u + v <= 1) & (t > 0); rh[i:i + 256] = np.where(ok, t, 0).max(1)
        rh = gaussian_filter(rh.reshape(60, 10), (1.5, 1)) + .0012 + .0048 * np.sin(np.pi * np.minimum(1, th_ * 1.1 + .02))[None]; PH = ctr + dh * rh.ravel()[:, None]; qh = np.array([[b * 10 + a, b * 10 + a + 1, (b + 1) * 10 + a + 1, (b + 1) * 10 + a] for b in range(59) for a in range(9)]); uh = np.stack([np.repeat(np.linspace(0, 1, 60), 10), np.tile(th_, 60)], 1); wh = np.zeros((600, len(BN))); wh[:, BI['head']] = 1; M['fringe'] = emit(PH, wh, qh, qh, uh, {}); C['chin'] = (ctr + dr.reshape(nb, na, 3)[72, 1] * rs[72, 1]).tolist()
    ear = (V[W[:, BI['head']] > .5][:, 0]).max(); sh_min = min((fit(proxy([p for t, p in C['wear'] if t == 'shoes'][0]), V, .1))[:, 1]); em0 = np.array([0, J['head'][1] + .065, J['head'][2] + .012]); eyy = V[list(G['helper-l-eye'] | G['helper-r-eye'])].mean(0); em0[1] = eyy[1] - .018; em0[2] = eyy[2] - .088
    REST.append(dict(J=J, Jt=Jt, sole=sh_min, em=em0, height=V[:13378, 1].max() - sh_min)); META[C['name']] = dict(mesh=M, chin=C.get('chin'), chest=C.get('chest'), eye=eyy.tolist()); print(C['name'], 'рост', round(REST[-1]['height'], 3), {t: m['n'] for t, m in M.items()})
# ---------- посадка скелета
dist = lambda a, b: float(np.linalg.norm(a - b)); SC, LEN, AH = [], [], []
P0 = lift([(.27, .25, .43, .41, .36, .24)] * 2, (.09, .09))
for w in (0, 1):
    J = REST[w]['J']; l = [dist(J['upperarm_l'], J['lowerarm_l']), dist(J['lowerarm_l'], J['hand_l']), dist(J['thigh_l'], J['calf_l']), dist(J['calf_l'], J['foot_l']), dist(J['upperarm_l'], J['upperarm_r']), dist(J['thigh_l'], J['thigh_r'])]; tor = dist((J['upperarm_l'] + J['upperarm_r']) / 2, (J['thigh_l'] + J['thigh_r']) / 2); q = P0[w]; tr = np.linalg.norm(q[:, [5, 6]].mean(1) - q[:, [11, 12]].mean(1), axis=1); leg = np.linalg.norm(q[:, 11:13] - q[:, 13:15], axis=-1) + np.linalg.norm(q[:, 13:15] - q[:, 15:17], axis=-1)
    s = .5 * np.percentile(tr, 75) / tor + .5 * np.percentile(leg, 60) / (l[2] + l[3]); SC.append(s); LEN.append([x * s for x in l]); AH.append((J['foot_l'][1] - REST[w]['sole']) * s); print(CH[w]['name'], 'масштаб', round(s, 3), 'рост в кадре', round(REST[w]['height'] * s, 2), 'кости', np.round(LEN[-1], 3), 'лодыжка', round(AH[-1], 3))
P = lift(LEN, AH)
def proj(P):
    d = P - [0, HC, 0]; cy, sy = np.cos(yaw)[None, :, None], np.sin(yaw)[None, :, None]; x, z = d[..., 0] * cy + d[..., 2] * sy, -d[..., 0] * sy + d[..., 2] * cy; y = d[..., 1]; cp, sp = np.cos(pit)[None, :, None], np.sin(pit)[None, :, None]; y, z = y * cp + z * sp, -y * sp + z * cp; return np.stack([512 + f[None, :, None] * x / -z, 288 - f[None, :, None] * y / -z], -1)
print('сдвиг суставов на экране, px: макс', np.abs(proj(P) - K).max().round(4))
def frame(x, y): x = nz(x); y = nz(y - (y * x).sum(-1, keepdims=True) * x); return np.stack([x, y, np.cross(x, y)], -1)   # столбцы: ось, вторая, третья
def aff(Rt, R0, S, p, p0): A = Rt * S @ np.swapaxes(R0, -1, -2); return A, p - (A @ p0[..., None])[..., 0]
def slerp(Ra, Rb, t):
    from scipy.spatial.transform import Rotation as Ro; a = Ro.from_matrix(Ra); return (a * Ro.from_rotvec((a.inv() * Ro.from_matrix(Rb)).as_rotvec() * t)).as_matrix()
def rodr(ax, an): x, y, z = ax; KK = np.array([[0, -z, y], [z, 0, -x], [-y, x, 0]]); return np.eye(3) + np.sin(an) * KK + (1 - np.cos(an)) * KK @ KK
def smooth_dir(v, w, k=9): return nz(savgol_filter(v * w[:, None], k, 1, axis=0) + 1e-6 * v)
def headframe(q, w): em = q[:, [3, 4]].mean(1); Sc = q[:, [5, 6]].mean(1); fs = 1 if w == 0 else -1; dx = np.clip((q[:, 0, 0] - em[:, 0]) / .1 * fs, .5, 1) * fs; py = np.clip((q[:, 0, 1] - em[:, 1] + .02) / .12, -.7, .6); Zh = nz(sg(np.stack([dx, py * .9, .42 * np.ones(N)], 1), 7)); U = nz(sg(nz(em - Sc) * .75 + np.array([0, 1., 0]) * .3, 7)); return em, frame(Zh, U)
em_, Rh = headframe(P[0], 0); jaw = em_ + (Rh @ np.array([.03, -.062, .055]))   # столбцы: вперёд, вверх, вбок
jaw = em_ + Rh[:, :, 0] * .055 - Rh[:, :, 1] * .060 + np.array([.02, 0, .045]); fd_ = nz(P[1][:, 9] - P[1][:, 7]); want = jaw - fd_ * .115; kw = np.exp(-((np.arange(N) - 222.4) / 1.9) ** 2)[:, None]; mv = (want - P[1][:, 9]) * kw; print('поправка кулака, м', np.linalg.norm(mv, axis=1).max().round(3)); P[1][:, 9] += mv; P[1][:, 7] += mv * .45
for w in (0, 1):
    q, J, s, fs = P[w], REST[w]['J'], SC[w], (1 if w == 0 else -1); MA, MT = np.zeros((N, len(BN), 3, 3)), np.zeros((N, len(BN), 3)); Y = np.array([0, 1., 0]); one = np.ones(N)
    def setb(b, A, t): MA[:, BI[b]] = A; MT[:, BI[b]] = t
    ap = lambda b, p: (MA[:, BI[b]] @ p) + MT[:, BI[b]]
    Hc, Sc = q[:, [11, 12]].mean(1), q[:, [5, 6]].mean(1); Hc0, Sc0 = (J['thigh_l'] + J['thigh_r']) / 2, (J['upperarm_l'] + J['upperarm_r']) / 2; up = nz(Sc - Hc); rt = np.linalg.norm(Sc - Hc, axis=1) / dist(Hc0, Sc0) / s; rt = np.clip(sg(rt, 9), .8, 1.25); up0 = nz(Sc0 - Hc0); Lh, Ls = smooth_dir(q[:, 11] - q[:, 12], one), smooth_dir(q[:, 5] - q[:, 6], one); Fp, Fc = frame(up, Lh), frame(up, Ls); F00 = frame(up0, np.array([1., 0, 0])); St = np.zeros((N, 1, 3)); St[:, 0] = np.stack([s * rt, s * one, s * one], 1)
    for b, k in (('Root', 0), ('pelvis', 0), ('spine_01', .25), ('spine_02', .6)): setb(b, *aff(slerp(Fp, Fc, k), F00, St, Hc, Hc0))
    em_h = q[:, [3, 4]].mean(1); nd = nz(em_h - Sc); bend = ss(.25, 1.1, np.arccos(np.clip((nd * up).sum(1), -1, 1))); up3 = nz(up * (1 - .62 * bend)[:, None] + nd * (.18 + .62 * bend)[:, None]); up3 = nz(sg(up3, 7)); Fc = frame(up3, Ls); setb('spine_03', *aff(Fc, F00, St, Sc, Sc0)); m2 = nz(up + up3 * .8); a2 = MA[:, BI['spine_02']], MT[:, BI['spine_02']]; mid0 = J['spine_03']; p_ = .5 * ((a2[0] @ mid0) + a2[1]) + .5 * ap('spine_03', mid0); setb('spine_02', *aff(frame(m2, Ls * .5 + Lh * .5), F00, St, p_, mid0))
    fwd = np.cross(Fc[:, :, 1], Fc[:, :, 0]); fwdp = np.cross(Fp[:, :, 1], Fp[:, :, 0]); Zf = np.array([0, 0, 1.])
    def seg(b, a0, b0, h0, a, bb, h, stretch=True, sc=s): r = np.linalg.norm(bb - a, axis=1) / dist(a0, b0) / sc if stretch else one; S = np.zeros((N, 1, 3)); S[:, 0] = np.stack([sc * r, sc * one, sc * one], 1); setb(b, *aff(frame(bb - a, h), frame(b0 - a0, h0), S, a, a0)); return r
    for si, sd in enumerate('lr'):
        sh, el, wr = q[:, 5 + si], q[:, 7 + si], q[:, 9 + si]; a = ap('spine_03', J['upperarm_' + sd]) * .45 + sh * .55; seg('clavicle_' + sd, J['clavicle_' + sd], J['upperarm_' + sd], Y, ap('spine_03', J['clavicle_' + sd]), a, up)
        u, fo = nz(el - a), nz(wr - el); n = np.cross(u, fo); sn = np.linalg.norm(n, axis=1); ref = np.cross(u, fwd * .5 + up * .6); n = nz(nz(n) * ss(.12, .45, sn)[:, None] + nz(ref) * (1 - ss(.12, .45, sn))[:, None] * .7); n = smooth_dir(n, .3 + sn); u0 = J['lowerarm_' + sd] - J['upperarm_' + sd]; f0 = J['hand_' + sd] - J['lowerarm_' + sd]; n0 = np.cross(u0, Zf)
        r1 = seg('upperarm_' + sd, J['upperarm_' + sd], J['lowerarm_' + sd], n0, a, el, n); r2 = seg('lowerarm_' + sd, J['lowerarm_' + sd], J['hand_' + sd], np.cross(f0, Zf), el, wr, n); seg('hand_' + sd, J['hand_' + sd], J['hand_' + sd] + f0, np.cross(f0, Zf), wr, wr + fo, n, False, s * 1.06)
        if w == 0 or 1: print(CH[w]['name'], sd, 'растяжение плеча/предплечья', np.percentile(r1, [2, 50, 98]).round(2), np.percentile(r2, [2, 50, 98]).round(2))
        axF = nz(sum(nz(np.cross(J[f'{g_}_02_{sd}'] - J[f'{g_}_01_{sd}'], REST[w]['Jt'][f'{g_}_03_{sd}'] - J[f'{g_}_02_{sd}'])) for g_ in ('index', 'middle', 'ring', 'pinky')))   # ось сгиба — по естественному изгибу пальцев
        for fg in ('index', 'middle', 'ring', 'pinky'):   # кулак
            ax = axF; Mloc = np.eye(4)
            for k, dg in ((1, 72), (2, 88), (3, 58)):
                b = f'{fg}_0{k}_{sd}'; p = J[b]; rr = np.eye(4); rr[:3, :3] = rodr(ax, np.radians(dg) * FIST); rr[:3, 3] = p - rr[:3, :3] @ p; Mloc = Mloc @ rr; hA, hT = MA[:, BI['hand_' + sd]], MT[:, BI['hand_' + sd]]; setb(b, hA @ Mloc[:3, :3], (hA @ Mloc[:3, 3]) + hT)
        ax = axF; Mloc = np.eye(4); fd = nz(f0); td = nz(J['thumb_02_' + sd] - J['thumb_01_' + sd]); acr = nz(J['ring_01_' + sd] - J['index_01_' + sd]); palmd = np.cross(ax, fd); tx = nz(np.cross(td, nz(acr * .9 + palmd * .55 + fd * .25)))
        for k, dg, a_ in ((1, 30, tx), (2, 38, tx), (3, 42, tx)):
            b = f'thumb_0{k}_{sd}'
            if b not in BI: continue
            p = J[b]; rr = np.eye(4); rr[:3, :3] = rodr(a_, np.radians(dg) * FIST); rr[:3, 3] = p - rr[:3, :3] @ p; Mloc = Mloc @ rr; hA, hT = MA[:, BI['hand_' + sd]], MT[:, BI['hand_' + sd]]; setb(b, hA @ Mloc[:3, :3], (hA @ Mloc[:3, 3]) + hT)
        hp, kn, an = ap('pelvis', J['thigh_' + sd]) * .5 + q[:, 11 + si] * .5, q[:, 13 + si], q[:, 15 + si]; t_, c_ = nz(kn - hp), nz(an - kn); n = np.cross(t_, c_); sn = np.linalg.norm(n, axis=1); out = Lh * (1 if sd == 'l' else -1); ref = np.cross(t_, -(fwdp * .8 + out * .45)); g = (n * ref).sum(1) > 0; k_ = ss(.15, .5, sn) * g; n = smooth_dir(nz(nz(n) * k_[:, None] + nz(ref) * (1 - k_)[:, None]), one, 13); t0 = J['calf_' + sd] - J['thigh_' + sd]; c0 = J['foot_' + sd] - J['calf_' + sd]
        r1 = seg('thigh_' + sd, J['thigh_' + sd], J['calf_' + sd], np.cross(t0, -Zf), hp, kn, n); r2 = seg('calf_' + sd, J['calf_' + sd], J['foot_' + sd], np.cross(c0, -Zf), kn, an, n); print(CH[w]['name'], sd, 'бедро/голень', np.percentile(r1, [2, 50, 98]).round(2), np.percentile(r2, [2, 50, 98]).round(2))
        plant = 1 - ss(AH[w] + .03, AH[w] + .22, an[:, 1]); ld = nz(fwdp * .75 + out * .35 + np.cross(n, c_) * .5); flat = ld * [1, 0, 1]; flat = nz(flat); hang = nz(ld - (ld * c_).sum(1)[:, None] * c_ + c_ * .45); lie = ss(.75, .35, up[:, 1]) if False else 1 - ss(.30, .70, up[:, 1]); d_ = nz(flat * (plant * (1 - lie))[:, None] + hang * (1 - plant * (1 - lie))[:, None]); d_ = smooth_dir(d_, one, 9); upf = nz(-c_ * (1 - plant * (1 - lie))[:, None] + Y * (plant * (1 - lie))[:, None]); d0 = (J['ball_' + sd] - J['foot_' + sd]) * [1, 0, 1]
        S = np.full((N, 1, 3), s); 
        for b in ('foot_', 'ball_'): setb(b + sd, *aff(frame(d_, upf), frame(d0, Y), S, an, J['foot_' + sd]))
    em = q[:, [3, 4]].mean(1); nkd = nz(em - Sc); dx = np.clip((q[:, 0, 0] - em[:, 0]) / .1 * fs, .5, 1) * fs; py = np.clip((q[:, 0, 1] - em[:, 1] + .02) / .12, -.7, .6); Zh = nz(sg(np.stack([dx, py * .9, .42 * one], 1), 7)); U = nz(sg(nkd * .75 + Y * .3, 7)); S = np.full((N, 1, 3), s * HEAD[w]); setb('head', *aff(frame(Zh, U), frame(Zf, Y), S, em, REST[w]['em'])); nb0, hb0 = J['neck_01'], J['head']; seg('neck_01', nb0, hb0, Zf, ap('spine_03', nb0), ap('head', hb0), Zh)
    M34 = np.concatenate([MA, MT[..., None]], -1); META[CH[w]['name']].update(mat=put(M34, 'f4'), s=s, em=REST[w]['em'].tolist())
META.update(bones=BN, n=N, fps=30, f=f.round(2).tolist(), yaw=yaw.round(5).tolist(), pit=pit.round(5).tolist(), hc=HC, P=P.round(4).tolist()); json.dump(META, open(OUT + '/ppl.json', 'w')); open(OUT + '/ppl.bin', 'wb').write(b''.join(BLOB)); print('байт', off)
