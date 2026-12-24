"""track.npz (2D-суставы и камера боя) → motion.json: 3D-суставы, которые на экране стоят ровно там же, где в видео.  python lift.py РАБОЧАЯ_ПАПКА
Камера боя: высота 2.08 м, горизонт на y=-40 (кадр 1024x576), f=1100. Глубина: ступни на полу, конечности по длине костей."""
import json, os, sys, numpy as np
from scipy.signal import savgol_filter
HERE = os.path.dirname(os.path.abspath(__file__)); Z = np.load(os.path.join(sys.argv[1], 'track.npz')); K, H = Z['K'][:, :, :, :2][:, :242], Z['H'][:242]; N = K.shape[1]; F0, HC, YH = 1100., 2.08, -40.
sg = lambda a, w=15: savgol_filter(a, w, 2, axis=0); ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
c = np.array([h @ [512, 288, 1] for h in H])[:, :2] - [512, 288]; c = sg(c, 7); f = F0 * sg(np.hypot(H[:, 0, 0], H[:, 1, 0]), 7)
yaw = np.arctan(-c[:, 0] / F0); pit = -np.arctan((288 - YH) / F0) + np.arctan(c[:, 1] / F0)   # поворот вправо; наклон вниз
def ray(i, p):   # направление луча в мире (x вправо, y вверх, -z вперёд)
    x, y, z = (p[..., 0] - 512) / f[i], -(p[..., 1] - 288) / f[i], -np.ones(p.shape[:-1]); cp, sp = np.cos(pit[i]), np.sin(pit[i]); y, z = y * cp - z * sp, y * sp + z * cp; cy, sy = np.cos(yaw[i]), np.sin(yaw[i]); return np.stack([x * cy - z * sy, y, x * sy + z * cy], -1)
def proj(i, P):
    d = P - [0, HC, 0]; cy, sy = np.cos(yaw[i]), np.sin(yaw[i]); x, z = d[..., 0] * cy + d[..., 2] * sy, -d[..., 0] * sy + d[..., 2] * cy; y = d[..., 1]; cp, sp = np.cos(pit[i]), np.sin(pit[i]); y, z = y * cp + z * sp, -y * sp + z * cp; return np.stack([512 + f[i] * x / -z, 288 - f[i] * y / -z], -1)
AH = .10; R = np.array([[ray(i, K[w, i]) for i in range(N)] for w in (0, 1)])   # w,i,j,3
fwd = np.stack([np.sin(0 * yaw), 0 * yaw, -np.ones(N)], -1)   # глубина меряется вдоль -z мира
def at(r, D): return np.array([0, HC, 0]) + r * (D / -r[..., 2])[..., None]
P = np.zeros((2, N, 17, 3)); root = np.zeros((2, N))
for w in (0, 1):
    an = R[w][:, [15, 16]]; Dg = -an[..., 2] * (HC - AH) / -np.minimum(an[..., 1], -.05); lo = Dg.min(1); lo = sg(lo, 11); Dg = np.minimum(Dg, 12)
    h = np.stack([at(an[:, k], lo)[:, 1] for k in (0, 1)], 1); wt = ss(.62, .30, h) if False else 1 - ss(.30, .62, h); Da = lo[:, None] + (Dg - lo[:, None]) * wt; Da = sg(Da, 9); root[w] = sg(Da.mean(1), 21); P[w][:, 15], P[w][:, 16] = at(an[:, 0], Da[:, 0]), at(an[:, 1], Da[:, 1])
for w in (0, 1):
    near = 1 if w == 0 else -1; r = R[w]; D0 = root[w]; o = 1 - w; m = 1 / 262.
    ln = lambda a, b: np.linalg.norm(K[w][:, a] - K[w][:, b], axis=1) * m * (D0 / 4.2)
    miss = lambda L, l: np.sqrt(np.maximum(0, L * L - l * l))
    hw, sw = miss(.24, ln(11, 12)) / 2, miss(.36, ln(5, 6)) / 2
    lie = ss(.75, .45, 0) if False else None
    D = np.repeat(D0[:, None], 17, 1)
    for s, (hp, kn, an, sh, el, wr) in enumerate(((11, 13, 15, 5, 7, 9), (12, 14, 16, 6, 8, 10))):   # 0 левая, 1 правая сторона
        sg_ = near * (1 if s == 1 else -1)   # +1 — ближе к камере
        D[:, hp] -= sg_ * hw; D[:, sh] -= sg_ * sw; Dan = -P[w][:, an, 2]; D[:, an] = Dan; D[:, kn] = (D[:, hp] + Dan) / 2
        D[:, el] = D[:, sh] - sg_ * .75 * miss(.27, ln(sh, el))
        prog = np.clip((K[w][:, wr, 0] - K[w][:, sh, 0]) / np.where(np.abs(K[o][:, 0, 0] - K[w][:, sh, 0]) < 40, 40 * near, K[o][:, 0, 0] - K[w][:, sh, 0]), 0, 1); D[:, wr] = D[:, el] + sg_ * .55 * miss(.25, ln(el, wr)); D[:, wr] += (root[o] - D[:, wr]) * ss(.45, .95, prog); D[:, el] += (D[:, wr] - D[:, el]) * .35 * ss(.45, .95, prog)
    D = sg(D, 9)
    for j in range(17): P[w][:, j] = at(r[:, j], D[:, j])
    for j in range(17):   # ничего не проваливается под пол
        lim = .10 if j > 4 else .16; low = P[w][:, j, 1] < lim; t = (HC - lim) / -np.minimum(r[:, j, 1], -1e-3); P[w][low, j] = (np.array([0, HC, 0]) + r[:, j] * t[:, None])[low]
err = max(np.abs(proj(i, P[w, i]) - K[w, i]).max() for w in (0, 1) for i in range(N)); print('кадров', N, 'макс. сдвиг сустава на экране, px:', round(float(err), 6))
print('глубина', root[:, ::40].round(2)); print('рост (нос)', P[:, ::40, 0, 1].round(2)); print('голеностоп y', P[:, ::30, 15:17, 1].round(2).tolist())
for n, a, b in (('плечо', 5, 7), ('предпл', 7, 9), ('бедро', 11, 13), ('голень', 13, 15)): print(n, np.linalg.norm(P[:, :, a] - P[:, :, b], axis=-1)[:, ::40].round(2).tolist())
json.dump(dict(fps=30, n=N, f=f.round(2).tolist(), yaw=yaw.round(5).tolist(), pit=pit.round(5).tolist(), hc=HC, P=P.round(4).tolist()), open(os.path.join(HERE, 'motion.json'), 'w'))
