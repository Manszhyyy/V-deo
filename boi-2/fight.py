"""Постановка боя «Снеговик против Пряника»: стойка, удары с замахом и доводкой, уклоны, отдача, полёт. Всё считается на 60 кадров/с.
python fight.py OUT_DIR  (нужен mesh.json от heroes.py) → move.json + move.bin.  Снеговик (S) слева лицом к +x, Пряник (C) справа лицом к -x."""
import json, sys, numpy as np
OUT = sys.argv[1]; MJ = json.load(open(OUT + '/mesh.json')); BN = MJ['bones']; NB = len(BN); BI = {b: i for i, b in enumerate(BN)}; RJ = {w: {k: (np.array(v) if isinstance(v, list) else v) for k, v in r.items()} for w, r in MJ['rj'].items()}
A = lambda *v: np.array(v, float); nz = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9); ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))
FR, DUR = 60, 7.5; N = int(DUR * FR) + 1; t = np.arange(N) / FR; Y = A(0, 1, 0); rep = lambda v: np.repeat(np.asarray(v, float)[None], N, 0); ix = lambda T: int(round(T * FR)); PI = np.pi
bump = lambda a, b, c, d: ss(a, b, t) * (1 - ss(c, d, t)); eo = lambda a, d: 1 - (1 - np.clip((t - a) / d, 0, 1)) ** 3   # ease-out
def spring(T, tau=.16, f=1.5, r=.018): q = np.maximum(0, t - T); return (t >= T) * (1 - np.exp(-q / r)) * np.exp(-q / tau) * np.cos(2 * PI * f * q)
def Rz(a): c, s, o, i = np.cos(a), np.sin(a), 0 * a, 0 * a + 1; return np.stack([np.stack([c, -s, o], -1), np.stack([s, c, o], -1), np.stack([o, o, i], -1)], -2)
def Rx(a): c, s, o, i = np.cos(a), np.sin(a), 0 * a, 0 * a + 1; return np.stack([np.stack([i, o, o], -1), np.stack([o, c, -s], -1), np.stack([o, s, c], -1)], -2)
def Ry(a): c, s, o, i = np.cos(a), np.sin(a), 0 * a, 0 * a + 1; return np.stack([np.stack([c, o, s], -1), np.stack([o, i, o], -1), np.stack([-s, o, c], -1)], -2)
frame = lambda a, b: (lambda a, b: np.stack([a, b, np.cross(a, b)], -1))(nz(a), nz(b - (b * nz(a)).sum(-1, keepdims=True) * nz(a)))
mv = lambda M, v: (M @ np.asarray(v, float)[..., None])[..., 0]
SC = dict(snow=1.17, cook=1.60); LK = dict(snow=1., cook=1.42); AK = dict(snow=1.06, cook=1.20)   # длина ног и рук относительно лепки
Z0 = -4.2; KO = 5.80
# ---------------------------------------------------------------- постановка: (время, кто, рука 0 левая/1 правая, вид, куда, сила)
HITS = [(.45, 'cook', 1, 'jab', 'head', .55), (.68, 'cook', 0, 'cross', 'head', .85), (1.42, 'cook', 0, 'body', 'belly', .75), (1.68, 'cook', 1, 'upper', 'chin', .95), (2.30, 'snow', 0, 'jab', 'head', .75), (2.56, 'snow', 1, 'hook', 'head', 1.0), (3.76, 'cook', 0, 'kick', 'belly', 1.1)] + [(4.34 + .125 * k, 'cook', (k + 1) % 2, 'fast', ('chest', 'head')[k % 2], .5) for k in range(7)] + [(KO, 'cook', 0, 'super', 'chin', 1.6)]
MISS = [(1.17, 'snow', 1, 'hook', None, 0)]; SMASH = 3.24
OPP = dict(snow='cook', cook='snow'); FS = dict(snow=1., cook=-1.)
def path(x0, mv_): x = np.full(N, x0); [x.__iadd__(d * eo(a, w)) for a, d, w in mv_]; return x
fl = [q[0] for q in HITS if q[3] == 'fast']
X = dict(cook=path(.66, [(.16, -.16, .26), (.60, -.05, .1), (.85, .06, .25), (1.28, -.08, .15), (1.95, .12, .3), (2.30, .10, .2), (2.56, .26, .35), (2.98, .44, .26), (3.44, -.56, .26), (4.02, -.42, .24)] + [(a - .04, -.035, .08) for a in fl] + [(5.18, .10, .3), (5.62, -.16, .16), (5.95, .16, .5)]),
         snow=path(-.56, [(.18, .06, .25), (.45, -.04, .15), (.68, -.07, .2), (1.02, .10, .14), (1.42, -.05, .15), (1.68, -.14, .25), (2.10, .20, .2), (2.42, .16, .12), (2.90, .26, .3), (3.76, -.46, .4)] + [(a, -.040, .1) for a in fl]))
def hero(who, corr=0., tgt=None):   # каналы тела → суставы; tgt: словарь целей ударов
    R, s, fs = RJ[who], SC[who], FS[who]; S_ = who == 'snow'; L = lambda a, b: np.linalg.norm(R[b] - R[a]) * s; mine = [h for h in HITS + MISS if h[1] == who]; got = [h for h in HITS if h[1] != who]
    lean, twist, crouch, side, yaw, limp, hx, hy = [np.zeros(N) for _ in range(8)]; ph = 0 if S_ else 1.1; bob = np.sin(2 * PI * 2.1 * t + ph); act = 1 - ss(KO - .7, KO - .5, t) * (1 if S_ else .0)
    y = .020 * bob * act; lean += .10 + .03 * np.sin(2 * PI * 1.05 * t + ph); twist += .06 * np.sin(2 * PI * 1.05 * t + ph + 1)
    for T, _, h, k, to, a in mine:   # тело вкладывается в удар
        g = 1 if h == 0 else -1; wu, st, en = dict(jab=(.20, .075, .24), cross=(.20, .08, .30), hook=(.30, .10, .34), body=(.22, .08, .26), upper=(.22, .09, .34), fast=(.10, .05, .11), kick=(.28, .10, .32), super=(.65, .13, .60))[k]; w = bump(T - wu, T - st, T - st, T); p = bump(T - st, T, T + .05, T + en); tw = dict(jab=.35, cross=.75, hook=.95, body=.7, upper=.6, fast=.42, kick=-.35, super=.7)[k]
        twist += g * (tw * .55 * w - tw * p); lean += dict(jab=.10, cross=.16, hook=.18, body=.30, upper=-.10, fast=.14, kick=-.50, super=-.12)[k] * p + dict(jab=-.04, cross=-.10, hook=-.12, body=.20, upper=.28, fast=0, kick=-.10, super=.34)[k] * w
        crouch += dict(upper=.17, body=.20, super=.30, hook=.04).get(k, 0) * w - dict(upper=.05).get(k, 0) * p + dict(body=.16).get(k, 0) * p
    hd = np.zeros((N, 3)); hr = np.zeros(N); hyw = np.zeros(N); sq = []; bs = []
    for T, _, h, k, to, a in got:    # отдача
        if k == 'super': continue
        r, r2 = spring(T), spring(T, .26, .9, .03); up_ = to == 'chin'; near = 1 if h == (0 if not S_ else 0) else -1
        if to in ('belly', 'chest'): lean += .55 * a * spring(T, .22, .8, .03); hd += np.outer(.05 * a * r2, A(fs, 0, 0)); bs.append((T, a)); hx -= 0
        else: lean -= (.34 if not up_ else .40) * a * r2; hd += np.outer(.10 * a * r, A(-fs, .55 if up_ else .05, 0)); hr += (.75 if up_ else .42) * a * r; hyw += (.7 if k in ('hook', 'cross') else .25) * a * r * (1 if k == 'hook' else -1); sq.append((T, a, nz(A(-fs, .9 if up_ else 0, -.3 if k == 'hook' else 0))))
        limp += .55 * a * bump(T, T + .05, T + .10, T + .32)
    if S_:
        crouch += .10 * bump(3.02, 3.24, 3.42, 3.66); lean += .62 * bump(3.06, 3.24, 3.42, 3.70) - .28 * bump(2.78, 3.0, 3.02, 3.16)   # удар двумя руками сверху
        dz = bump(5.16, 5.35, KO - .02, KO); lean += dz * (.12 * np.sin(2 * PI * 1.5 * t) - .10); side += dz * .20 * np.cos(2 * PI * 1.5 * t); limp += bump(5.16, 5.35, KO + .10, KO + .16); hr += dz * .25 * np.sin(2 * PI * 1.5 * t + 1); hyw += dz * .5 * np.cos(2 * PI * 1.5 * t); limp += bump(4.3, 4.42, 5.2, 5.4) * .7
    else:
        crouch += .40 * bump(.97, 1.13, 1.24, 1.44); lean += .66 * bump(.97, 1.13, 1.24, 1.42); y += .20 * np.clip(1 - ((t - 3.13) / .13) ** 2, 0, 1); lean -= .2 * bump(2.95, 3.1, 3.2, 3.4); yaw += -.75 * spring(2.56, .30, .55, .05)
    limp = np.clip(limp, 0, 1); y0b = np.deg2rad(53) * fs; tau = np.maximum(0, t - KO); PH = np.zeros(N); fly = t > KO; air = np.zeros(N)
    H0 = R['hip'][1] * s + (LK[who] - 1) * (L('th', 'kn') + L('kn', 'an')) - (.05 if S_ else .06) * s; hipy = H0 + y - crouch; px = X[who] + corr + hx
    if S_:   # полёт: вверх и назад, приземление на спину, подскок
        i0 = ix(KO); vy, tl = 3.7, None; f = hipy[i0] + vy * tau - 4.9 * tau ** 2; low = .33 * s; tl = (vy + np.sqrt(vy ** 2 + 19.6 * (hipy[i0] - low))) / 9.8; b = tau - tl; bo = np.where((b > 0) & (b < .30), 1.5 * b - 5.0 * b ** 2, 0).clip(0); hipy = np.where(fly, np.where(tau < tl, f, low + bo), hipy); px = np.where(fly, px[i0] - .84 * np.minimum(tau, tl) / tl - .16 * (1 - np.exp(-np.maximum(0, b) / .12)), px); PH = 1.62 * ss(0, .80, tau) + .12 * np.sin(np.clip(b / .3, 0, 1) * PI) * (b > 0); air = fly.astype(float); lean *= 1 - ss(0, .12, tau); side *= 1 - air; twist *= 1 - air; limp = np.where(tau > .16, 0, limp); land = KO + tl
    else:    # апперкот в прыжке с оборотом, приземление, победная поза
        tj = np.maximum(0, t - (KO - .07)); vj = 3.75; tl = 2 * vj / 9.8; up_ = np.where(tj < tl, vj * tj - 4.9 * tj ** 2, 0); hipy = hipy + up_; air = ((tj > 0) & (tj < tl)).astype(float); yaw += -2 * PI * ss(KO + .03, KO + .60, t); land = KO - .07 + tl; crouch2 = .20 * bump(land, land + .07, land + .10, land + .34); hipy -= crouch2; lean += .22 * bump(land, land + .07, land + .10, land + .34); vic = ss(land + .22, land + .48, t); yaw += vic * np.deg2rad(80); lean -= vic * .16; bobv = vic * .018 * np.sin(2 * PI * 2.6 * t); hipy += bobv
    tw = np.clip(twist, -1.2, 1.2); ya = y0b + yaw; ro = -fs * lean + PH * 1.0; Rp = Rz(-fs * lean * .35 + PH) @ Ry(ya + tw * .42); Rm = Rz(-fs * lean * .75 + PH + (.18 * bump(KO, KO + .06, KO + .2, KO + .7) if S_ else 0)) @ Rx(side * .6) @ Ry(ya + tw * .7); Rc = Rz(ro + (.40 * bump(KO, KO + .06, KO + .2, KO + .8) if S_ else 0)) @ Rx(side) @ Ry(ya + tw)
    up, upm, upc = Rp[..., 1], Rm[..., 1], Rc[..., 1]; Lh, Ls = Rp[..., 0], Rc[..., 0]; fw, fwc = Rp[..., 2], Rc[..., 2]; J = {}; J['hip'] = np.stack([px, hipy, Z0 - (.95 * ss(0, .86, tau) if S_ else 0) * np.ones(N)], -1); J['chest'] = J['hip'] + upm * L('hip', 'chest'); loc = lambda M, o: mv(M, np.asarray(o) * s)
    for i, m in enumerate((A(1, 1, 1), A(-1, 1, 1))): J[f'sh{i}'] = J['chest'] + loc(Rc, (R['sh'] - R['chest']) * m); J[f'th{i}'] = J['hip'] + loc(Rp, (R['th'] - R['hip']) * m)
    # голова
    vicz = ss(land + .10, land + .40, t) if not S_ else np.zeros(N); lookd = rep(nz(A(fs, 0, .62 if S_ else .86))); lookd = lookd * (1 - vicz[:, None]) + rep(A(.54, .02, .84)) * vicz[:, None]; Zh = mv(Rz(PH - fs * lean * .20 + fs * hr) @ Ry(hyw), lookd); Zh = np.where(fly[:, None] & S_, mv(Rz(PH + .5 * np.exp(-tau / .25)) @ Ry(-.35 * ss(0, .5, tau)), rep(nz(A(1, 0, .75)))), Zh)
    if not S_: sp = ss(KO + .03, KO + .60, t) * 2 * PI; Zh = mv(Ry(np.where((t > KO) & (sp < 2 * PI - 1e-3), -sp, 0)), Zh)
    Uh = nz(upc * .55 + rep(Y) * (.45 * (1 - air) if S_ else np.full(N, .45))[:, None] + np.outer(fs * hr * -.55, A(1, 0, 0))); J['neck'] = J['chest'] + loc(Rc, R['neck'] - R['chest']); J['head'] = J['neck'] + nz(upc * .6 + Uh * .4) * L('neck', 'head') + hd; J['Zh'], J['Uh'] = nz(Zh), Uh
    HB = A(0, 1.487, 0) if S_ else A(0, .935, 0); FzM = frame(J['Zh'], J['Uh']) @ np.swapaxes(frame(rep(A(0, 0, 1)), rep(Y)), 1, 2); hc = J['head'] + mv(FzM, (HB - R['head']) * s); belly = J['hip'] + loc(Rm, A(0, .10 if S_ else .08, 0))
    # руки: защита → замах → удар → доводка → защита
    reach = (L('sh', 'el') + L('el', 'wr')) * AK[who]; HANDS = []
    for i in (0, 1):
        g = 1 if i == 0 else -1; lead = (i == 0) == S_; gd = (A(g * .12, .035, .40) if lead else A(g * .21, .010, .335)) if S_ else (A(g * .10, .125, .255) if lead else A(g * .135, .115, .185)); wob = np.stack([.012 * np.sin(2 * PI * 2.1 * t + ph + i * 2), .018 * np.sin(2 * PI * 2.1 * t + ph + i * 2 + 1), .014 * np.cos(2 * PI * 1.05 * t + i)], -1) * s; P = J['chest'] + loc(Rc, gd) + wob; dang = J[f'sh{i}'] + (-rep(Y) * .80 + Rc[..., 0] * g * .32 + fwc * .28) * reach; P = P * (1 - limp[:, None]) + dang * limp[:, None]
        for T, _, h, k, to, a in sorted(mine):
            if h != i or k == 'kick': continue
            wu, st, fo, en = dict(jab=(.17, .070, .05, .24), cross=(.20, .080, .06, .30), hook=(.30, .105, .10, .36), body=(.22, .080, .06, .26), upper=(.22, .090, .10, .36), fast=(.115, .052, .03, .115), super=(.62, .130, .40, .72))[k]; bk = dict(jab=(.16, .06, .10), cross=(.24, .06, -.02), hook=(.46, .10, .02), body=(.24, -.12, .02), upper=(.18, -.26, .10), fast=(.18, .02, .06), super=(.22, -.24, -.10))[k]; W = J['chest'] + loc(Rc, A(g * bk[0], bk[1], bk[2]))
            if k == 'super': an = np.clip((t - (T - .62)) / .46, 0, 1) * 4 * PI; q = J[f'sh{i}'] + (np.cos(an)[:, None] * -rep(Y) + np.sin(an)[:, None] * -nz(fwc * [1, 0, 1])) * .34 * s; u_ = ss(T - .20, T - .14, t)[:, None]; W = q * (1 - u_) + W * u_
            n = ix(T); D = nz((A(fs, 0, 0) if k in ('jab', 'cross', 'fast') else A(fs * .8, 0, -.65) if k == 'hook' else A(fs, .10, 0) if k == 'body' else A(fs * .35, 1, 0))[None])[0]
            G = tgt[(T, who)] if tgt and (T, who) in tgt else J['chest'][n] + A(fs * reach * .95, .22 * s, .10); cp = (W[n] + G) / 2 + (A(0, .05, .50) if k == 'hook' else A(fs * .16, -.22, .04) if k in ('upper', 'super') else A(0, .02, .05)) * s; u = np.clip((t - (T - st)) / st, 0, 1) ** 1.7; u = u[:, None]; Q = (1 - u) ** 2 * W + 2 * u * (1 - u) * cp + u * u * G; f_ = (1 - np.exp(-np.maximum(0, t - T) / .035))[:, None] * dict(jab=.09, cross=.15, hook=.34, body=.12, upper=.34, fast=.07, super=.0)[k]; Q = Q + f_ * D
            if k == 'super': hi = J[f'sh{i}'] + (rep(Y) * .97 + np.outer(np.full(N, fs), A(.16, 0, 0))) * reach; v = ss(T, T + .09, t)[:, None]; Q = Q * (1 - v) + hi * v
            w = bump(T - wu, T - wu + (wu - st) * .8, T + fo, T + en)[:, None]; P = P * (1 - w) + Q * w
        if S_:
            c, d = ss(2.78, 3.0, t), 1 - ss(3.44, 3.72, t); up2 = J['chest'] + loc(Rc, A(g * .16, .62, .02)); dn = rep(A(px[ix(SMASH)] + .80, .17, Z0 + .12 - g * .13)); k_ = (np.clip((t - 3.09) / (SMASH - 3.09), 0, 1) ** 1.6)[:, None]; ar = up2 * (1 - k_) + dn * k_ + np.sin(PI * k_) * A(.34, .30, 0); w = (c * d)[:, None]; P = P * (1 - w) + ar * w
            fl_ = J['chest'] + loc(Rc, A(g * .52, .20, .22)) + np.outer(np.exp(-tau / .5), A(.30, .10, 0)); gnd = J['chest'] + loc(Rc, A(g * .56, .16, -.02)); q = ss(land - .10, land + .08, t)[:, None]; P = np.where(fly[:, None], P * (1 - ss(0, .14, tau))[:, None] + (fl_ * (1 - q) + gnd * q) * ss(0, .14, tau)[:, None], P); P[:, 1] = np.maximum(P[:, 1], .11)
        else: b = J['chest'] + loc(Rc, A(g * .355, .235, .055)) + np.outer(vic * .012 * np.sin(2 * PI * 2.6 * t + 1), Y); P = P * (1 - vic[:, None]) + b * vic[:, None]
        HANDS.append(P)
    st_ = {}
    def ik(a, c, T, l1, l2, pole, mx): d = T - a; r = np.linalg.norm(d, axis=1); k = np.clip(r / ((l1 + l2) * .985), 1, mx); l1, l2 = l1 * k, l2 * k; r2 = np.clip(r, abs(l1 - l2) + .01, (l1 + l2) * .992); e = nz(d); x = (r2 ** 2 + l1 ** 2 - l2 ** 2) / (2 * r2); h = np.sqrt(np.maximum(0, l1 ** 2 - x ** 2)); pp = nz(pole - (pole * e).sum(1, keepdims=True) * e); return a + e * x[:, None] + pp * h[:, None], a + e * r2[:, None], k
    lo, hi, rb = J['hip'], J['chest'] + upc * .15 * s, (.30 if S_ else .13) * s
    for i, P in enumerate(HANDS):
        g = 1 if i == 0 else -1; k = np.clip(((P - lo) * (hi - lo)).sum(1) / ((hi - lo) ** 2).sum(1), 0, 1); c = lo + (hi - lo) * k[:, None]; d = P - c; r = np.linalg.norm(d, axis=1); need = rb + (.09 if S_ else .06) * s; P = P + nz(d + fwc * .02) * np.maximum(0, need - r)[:, None]; pole = -rep(Y) * 1. + Rc[..., 0] * g * (.75 if S_ else .55) - fwc * .15; pole = pole + rep(Y) * (1.7 * ss(land - .35, land, t) if S_ else np.zeros(N))[:, None]; J[f'el{i}'], J[f'wr{i}'], st_[f'a{i}'] = ik(J[f'sh{i}'], None, P, L('sh', 'el') * AK[who], L('el', 'wr') * AK[who], pole, 1.52)
    # ноги: ступни стоят, переступают; при отдаче скользят; в воздухе — за телом
    ll = (L('th', 'kn') + L('kn', 'an')) * LK[who]; ah = R['an'][1] * s; feet = []
    for i in (0, 1):
        g = 1 if i == 0 else -1; lead = (i == 0) == S_; off = A(fs * (.17 if lead else -.19) * (1 if S_ else 1.15), 0, (-.13 if lead else .15) * (1.1 if S_ else 1.)); F = np.zeros((N, 3)); p = A(px[0], 0, Z0) + off; sw = None; vx = np.gradient(px) * FR
        for n in range(N):
            want = A(px[n] + .05 * vx[n], 0, Z0) + off; e = np.linalg.norm(want - p); slide = -fs * vx[n] > .75
            if sw is None and slide: p = p + (want - p) * .5
            elif sw is None and e > .085 and (not feet or feet[0][1][n] < .5): sw = [n, p.copy()]
            if sw: u = (n - sw[0]) / (.15 * FR); v = min(1, u); v = v * v * (3 - 2 * v); q = sw[1] + (want - sw[1]) * v; F[n] = q + A(0, .075 * np.sin(PI * min(1, u)), 0); p = q
            else: F[n] = p
            if sw and u >= 1: sw = None
            if len(feet) < 2 and i == 0: pass
            F[n, 1] += ah
        mvd = np.r_[0, (np.linalg.norm(np.diff(F[:, [0, 2]], axis=0), axis=1) > .004).astype(float)]
        if not S_:   # пинок и прыжок
            T, h = 3.76, 0
            if i == h: G = tgt[(T, who)] if tgt and (T, who) in tgt else J['hip'][ix(T)] + A(fs * ll * .97, .15, 0); ch = J['hip'] + A(fs * .30, .10, .10) * 1.; u = (np.clip((t - (T - .10)) / .10, 0, 1) ** 1.6)[:, None]; Q = ch * (1 - u) + G * u + (1 - np.exp(-np.maximum(0, t - T) / .04))[:, None] * A(fs * .14, .02, 0); w = bump(T - .30, T - .12, T + .07, T + .34)[:, None]; F = F * (1 - w) + Q * w
            tk = J['hip'] - rep(Y) * ll * (.86 if i == 0 else .62) + np.outer(np.ones(N), A(fs * (-.10 if i == 0 else .22), 0, .08 * g)); w = (bump(KO - .07, KO + .03, land - .10, land) )[:, None]; F = F * (1 - w) + tk * w; vst = A(0, 0, 0); F = np.where((t > land)[:, None], np.stack([np.full(N, px[ix(land)] + .0) + g * .22 * .9 * np.cos(np.deg2rad(20)) * -1 * -1, np.full(N, ah), np.full(N, Z0) + (.05 if g > 0 else -.05)], -1), F); q = ss(land - .10, land, t)[:, None]
        else: fr = J['hip'] - up * ll * .93 + Lh * g * .20 * s + np.outer(np.exp(-tau / .45), A(.24, -.05, 0)) + np.outer(ss(land - .05, land + .1, t), A(0, -.10, 0)); fr[:, 1] = np.maximum(fr[:, 1], .13); w = ss(0, .10, tau)[:, None]; F = F * (1 - w) + fr * w
        J[f'an{i}'] = F; feet.append((F, mvd))
    for i in (0, 1):
        g = 1 if i == 0 else -1; pole = nz(fw * 1. + Lh * g * .55 + (up * 0)); J[f'kn{i}'], J[f'an{i}'], st_[f'l{i}'] = ik(J[f'th{i}'], None, J[f'an{i}'], L('th', 'kn') * LK[who], L('kn', 'an') * LK[who], pole, 1.18); st_[f'l{i}'] = st_[f'l{i}'] * LK[who]
    return J, dict(Rp=Rp, Rm=Rm, Rc=Rc, up=up, fw=fw, fwc=fwc, Lh=Lh, Ls=Ls, st=st_, hc=hc, belly=belly, chc=J['chest'] + 0, sq=sq, bs=bs, s=s, R=R, land=land, air=air, hd=hd, fs=fs)
# ---------------------------------------------------------------- цели ударов и дистанция
def target(h, GO, who):   # точка касания и положение запястья/ступни
    T, _, hand, k, to, a = h; n = ix(T); fs = FS[who]; ro = SC[OPP[who]]; back = A(-fs, 0, 0); hr_ = (.215 if who == 'cook' else .165) * ro; c = GO['hc'][n] - GO['hd'][n] * 0
    if to == 'belly': r = (.315 if who == 'cook' else .11) * ro; n_ = nz(A(-fs, .10, .22)); c = GO['belly'][n]; 
    elif to == 'chest': r = .235 * ro; n_ = nz(A(-fs, -.02, .25)); c = GO['chc'][n]
    elif k == 'hook': r = hr_; n_ = nz(A(-fs * .55, -.05, .85))
    elif to == 'chin': r = hr_; n_ = nz(A(-fs * .75, -.80, .10))
    else: r = hr_; n_ = nz(A(-fs, -.12, .22))
    P = c + n_ * r; gap = (.105 if who == 'cook' else .150) * SC[who]; gap = .05 * SC[who] if k == 'kick' else gap; return P, P + n_ * gap * (.75 if to == 'chin' else .9), -n_
corr = dict(snow=np.zeros(N), cook=np.zeros(N)); 
for it in range(4):
    J0 = {w: hero(w, corr[w]) for w in ('snow', 'cook')}; TG = {}; add = dict(snow=np.zeros(N), cook=np.zeros(N)); wsum = dict(snow=np.full(N, 1e-6), cook=np.full(N, 1e-6))
    for h in HITS:
        T, w, hand, k = h[:4]; P, W, D = target(h, J0[OPP[w]][1], w); TG[(T, w)] = W; J, G = J0[w]; n = ix(T); o = J[f'{"th" if k == "kick" else "sh"}{hand}'][n]; R = RJ[w]; l = (np.linalg.norm(R['th'] - R['kn']) + np.linalg.norm(R['kn'] - R['an'])) if k == 'kick' else (np.linalg.norm(R['sh'] - R['el']) + np.linalg.norm(R['el'] - R['wr'])); l *= SC[w] * (LK[w] if k == 'kick' else AK[w]) * dict(jab=1.16, cross=1.20, fast=1.14, hook=1.02, upper=.96, super=.92, body=1.16, kick=1.06)[k]; v = W - o; dx = np.sqrt(max(.01, l * l - v[1] ** 2 - v[2] ** 2)); e = v[0] - FS[w] * dx; g = np.exp(-((t - T) / (.055 if k == 'fast' else .16)) ** 2); add[w] += e * g; wsum[w] += g
        if it == 3: print(f'{T:.2f} {w} {k:6s} сдвиг {e:+.2f} м')
    for w in corr: corr[w] = corr[w] + add[w] / np.maximum(1, wsum[w])
OUTM = {}; TG = {}
J0 = {w: hero(w, corr[w]) for w in ('snow', 'cook')}; PTS = {}
for h in HITS: P, W, D = target(h, J0[OPP[h[1]]][1], h[1]); TG[(h[0], h[1])] = W; PTS[h[0]] = (P, D)
FIN = {w: hero(w, corr[w], TG) for w in ('snow', 'cook')}
for h in HITS: J = FIN[h[1]][0]; k = ('an' if h[3] == 'kick' else 'wr') + str(h[2]); e = np.linalg.norm(J[k][ix(h[0])] - TG[(h[0], h[1])]); print(f'{h[0]:.2f} {h[1]} {h[3]} промах {e:.3f} м') if e > .04 else None
d = np.abs(FIN['snow'][0]['hip'][:, 0] - FIN['cook'][0]['hip'][:, 0]); print('дистанция', [(round(float(x), 1), round(float(d[ix(x)]), 2)) for x in np.arange(0, 7.5, .5)])
# ---------------------------------------------------------------- кости
BLOB, off = [], 0
def put(a, ty): global off; a = np.ascontiguousarray(a, ty); BLOB.append(a.tobytes()); r = [off, a.size]; off += a.nbytes; return r
def mats(who):
    J, G = FIN[who]; R, s, st = G['R'], G['s'], G['st']; MA = np.zeros((N, NB, 3, 3)); MT = np.zeros((N, NB, 3)); z = rep(A(0, 0, 1)); xx = rep(A(1, 0, 0))
    def m3(F, F_, k=None): F = F if k is None else F * np.stack([k, 1 / np.sqrt(k), 1 / np.sqrt(k)], -1)[:, None, :]; return (F @ np.swapaxes(F_, 1, 2)) * s
    def setb(b, M, p, p0): MA[:, BI[b]] = M; MT[:, BI[b]] = p - M @ p0
    setb('pelvis', G['Rp'] * s, J['hip'], R['hip']); setb('spine', G['Rm'] * s, (J['hip'] + J['chest']) / 2, (R['hip'] + R['chest']) / 2); setb('chest', G['Rc'] * s, J['chest'], R['chest']); H = frame(J['Zh'], J['Uh']) @ np.swapaxes(frame(z, rep(Y)), 1, 2) * s
    def squash(M, p, p0, c0, evs, amp): c = p + mv(M, c0 - p0); S = rep(np.eye(3)).reshape(N, 3, 3); [None for _ in ()]; 
    def squash2(M, evs, amp, tau=.085, f=5.5):
        S = np.repeat(np.eye(3)[None], N, 0)
        for T, a, d in evs: q = np.maximum(0, t - T); k = 1 - (t >= T) * amp * a * np.exp(-q / tau) * np.cos(2 * PI * f * q); k = np.clip(k, .55, 1.4); dd = np.outer(d, d)[None]; S = ((np.eye(3)[None] - dd) * (1 / np.sqrt(k))[:, None, None] + dd * k[:, None, None]) @ S
        return S @ M
    evs = G['sq'] + ([(KO, 1.15, nz(A(-.5, 1, 0))), (G['land'], .5, Y)] if who == 'snow' else []); Hs = squash2(H, evs, .30); c0 = A(0, 1.487, 0) if who == 'snow' else A(0, .935, 0); hc = J['head'] + mv(H, c0 - R['head']); MA[:, BI['head']] = Hs; MT[:, BI['head']] = hc - mv(Hs, rep(c0)); MA[:, BI['jaw']], MT[:, BI['jaw']] = MA[:, BI['head']], MT[:, BI['head']]
    if who == 'snow':
        for b, c0, ev in (('pelvis', A(0, .69, 0), [(T, a, nz(A(1, 0, 0))) for T, a in G['bs']] + [(G['land'], 1.0, Y)]), ('chest', A(0, 1.08, 0), [(T, a * .5, nz(A(1, 0, 0))) for T, a in G['bs']] + [(KO, .7, Y), (G['land'], .7, Y)])): c = mv(MA[:, BI[b]], rep(c0)) + MT[:, BI[b]]; M = squash2(MA[:, BI[b]], ev, .24); MA[:, BI[b]] = M; MT[:, BI[b]] = c - mv(M, rep(c0))
    setb('neck', (MA[:, BI['head']] + MA[:, BI['chest']]) / 2, J['neck'], R['neck']); setb('tail1', G['Rp'] * s, J['hip'], R['hip']); setb('tail2', G['Rp'] * s, J['hip'], R['hip'])
    for i, sd_ in enumerate(('_l', '_r')):
        m = A(1, 1, 1) if i == 0 else A(-1, 1, 1); r = {k: R[k] * m for k in ('sh', 'el', 'wr', 'th', 'kn', 'an')}; a, e, w_ = J[f'sh{i}'], J[f'el{i}'], J[f'wr{i}']; k = st[f'a{i}'] * AK[who]; setb('clav' + sd_, G['Rc'] * s, a, r['sh']); u, f_ = nz(e - a), nz(w_ - e); c = np.cross(u, f_); sn = np.linalg.norm(c, axis=1); ref = np.cross(u, G['fwc'] * .5 + G['Rc'][..., 1] * .6); h = nz(nz(c) * ss(.12, .45, sn)[:, None] + nz(ref) * (1 - ss(.12, .45, sn))[:, None] * .7); u0, f0 = r['el'] - r['sh'], r['wr'] - r['el']; setb('uarm' + sd_, m3(frame(u, h), frame(rep(u0), np.cross(rep(u0), z)), k), a, r['sh']); Mf = m3(frame(f_, h), frame(rep(f0), np.cross(rep(f0), z)), k); setb('farm' + sd_, Mf, e, r['el']); setb('hand' + sd_, m3(frame(f_, h), frame(rep(f0), np.cross(rep(f0), z))), w_, r['wr'])
        a, k_, n_ = J[f'th{i}'], J[f'kn{i}'], J[f'an{i}']; kk = st[f'l{i}']; t_, c_ = nz(k_ - a), nz(n_ - k_); out = G['Lh'] * (1 if i == 0 else -1); hinge = nz(G['Lh'] - G['fw'] * (.35 if i == 0 else -.35)); prj = lambda q: nz(hinge - (hinge * q).sum(1, keepdims=True) * q); h = prj(t_); hc_ = nz(h - (h * c_).sum(1, keepdims=True) * c_); t0_, c0 = r['kn'] - r['th'], r['an'] - r['kn']; setb('thigh' + sd_, m3(frame(t_, h), frame(rep(t0_), np.cross(rep(t0_), -z)), kk), a, r['th']); setb('calf' + sd_, m3(frame(c_, hc_), frame(rep(c0), np.cross(rep(c0), -z)), kk), k_, r['kn'])
        ah = R['an'][1] * s; pl = (1 - ss(ah + .03, ah + .20, n_[:, 1])) * ss(.30, .70, G['up'][:, 1]); ld = nz(G['fw'] * .8 + out * .30 + np.cross(hc_, c_) * .3); flat = nz(ld * [1, 0, 1]); hang = nz(ld - (ld * c_).sum(1)[:, None] * c_ + c_ * .25); d_ = nz(flat * pl[:, None] + hang * (1 - pl)[:, None]); upf = nz(-c_ * (1 - pl)[:, None] + Y * pl[:, None]); setb('foot' + sd_, m3(frame(d_, upf), frame(z, rep(Y))), n_, r['an'])
    MA[:] = np.where(np.isfinite(MA), MA, 0); return dict(mat=put(np.concatenate([MA, MT[..., None]], -1), 'f4'), s=s, J={k: v.round(4).tolist() for k, v in J.items() if k not in ('Zh', 'Uh')}, head=R['head'].tolist(), em=R['em'].tolist())
HOLD = dict(jab=.045, cross=.06, body=.055, upper=.075, hook=.075, kick=.085, fast=.022, super=.24)
M = dict(n=N, fps=FR, dur=DUR, ko=KO, smash=[SMASH, FIN['snow'][0]['wr0'][ix(SMASH)].round(3).tolist()], land=[round(float(FIN['snow'][1]['land']), 3), round(float(FIN['cook'][1]['land']), 3)], hits=[dict(t=round(h[0], 4), by=h[1], hand=h[2], kind=h[3], to=h[4], a=h[5], at=PTS[h[0]][0].round(4).tolist(), dir=PTS[h[0]][1].round(4).tolist(), hold=HOLD[h[3]]) for h in HITS], miss=[m[0] for m in MISS], snow=mats('snow'), cook=mats('cook')); json.dump(M, open(OUT + '/move.json', 'w')); open(OUT + '/move.bin', 'wb').write(b''.join(BLOB)); print('кадров', N, 'байт', off, 'приземление', M['land'])
