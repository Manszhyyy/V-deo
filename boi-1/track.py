import json, glob, cv2, numpy as np
from scipy.signal import savgol_filter
from concurrent.futures import ThreadPoolExecutor
F = sorted(glob.glob('kp/*.json')); N = len(F); D = [[x for x in json.load(open(p)) if x['b'][3] > 100 or x['b'][2] > 250] for p in F]
im = list(ThreadPoolExecutor(4).map(lambda p: cv2.imread('fr/' + p[3:6] + '.jpg'), F))
def green(i, x):   # доля зелёного в шортах
    k = np.array(x['k']); a = (k[11, :2] + k[12, :2]) / 2; kn = (k[13, :2] + k[14, :2]) / 2; c = a + (kn - a) * .3; X, Y = c.astype(int); q = im[i][max(0, Y - 25):Y + 25, max(0, X - 25):X + 25]
    if q.size == 0: return 0
    h = cv2.cvtColor(q, cv2.COLOR_BGR2HSV); return float(((h[..., 0] > 60) & (h[..., 0] < 95) & (h[..., 1] > 110)).mean())
K = np.full((2, N, 17, 3), np.nan); prev = [None, None]; miss = 0
for i, d in enumerate(D):
    d = sorted(d, key=lambda x: -x['c'] * x['b'][2] * x['b'][3])[:4]; d = [x for x in d if x['c'] > .45]
    if i == 0: d = sorted(d[:2], key=lambda x: x['b'][0]); a = d
    else:
        best = None
        for p in range(len(d)):
            for q in range(len(d)):
                if p == q: continue
                c = sum(np.linalg.norm(np.array(d[j]['k'])[[0, 5, 6, 11, 12], :2] - prev[w][[0, 5, 6, 11, 12], :2], axis=1).mean() for w, j in ((0, p), (1, q))) - 60 * (green(i, d[q]) - green(i, d[p]))
                if best is None or c < best[0]: best = (c, p, q)
        if best is None: miss += 1; print('нет пары', F[i]); continue
        a = [d[best[1]], d[best[2]]]
    for w in (0, 1): K[w, i] = np.array(a[w]['k']); prev[w] = K[w, i].copy()
print('пропусков', miss, 'мин. уверенность сустава', np.nanmin(K[..., 2], axis=(1, 2)).round(2))
t = np.arange(N); lowc = []
for w in (0, 1):
    for j in range(17):
        ok = K[w, :, j, 2] > .45; lowc.append((w, j, int((~ok).sum())))
        if ok.sum() < 25: ok = ~np.isnan(K[w, :, j, 0])
        for c in (0, 1): v = np.interp(t, t[ok], K[w, ok, j, c]); K[w, :, j, c] = savgol_filter(v, 5, 2)
print('слабые', [x for x in lowc if x[2] > 25])
# движение камеры по фону
H = [np.eye(3)]
for i in range(1, N):
    g0, g1 = (cv2.cvtColor(im[j], cv2.COLOR_BGR2GRAY) for j in (i - 1, i)); m = np.full(g0.shape, 255, np.uint8)
    for x in D[i - 1]: b = [int(v) for v in x['b']]; cv2.rectangle(m, (b[0] - 25, b[1] - 25), (b[0] + b[2] + 25, b[1] + b[3] + 25), 0, -1)
    m[500:, 900:] = 0
    p0 = cv2.goodFeaturesToTrack(g0, 400, .01, 8, mask=m); p1, st, _ = cv2.calcOpticalFlowPyrLK(g0, g1, p0, None, winSize=(31, 31), maxLevel=4); s = st.ravel() == 1
    A, inl = cv2.estimateAffinePartial2D(p0[s], p1[s], method=cv2.RANSAC, ransacReprojThreshold=2); H.append(np.vstack([A, [0, 0, 1]]) @ H[-1])
H = np.array(H); print('камера сдвиг', H[-1].round(2).tolist()); np.savez('track.npz', K=K, H=H)
