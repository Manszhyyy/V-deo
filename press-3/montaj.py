"""Звук автора (out/z/full.wav) → 3 длинных куска почти без склеек, «бип», рты только на словах, кадры, русские субтитры. python montaj.py"""
import json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfiltfilt
X, SR = sf.read('out/z/full.wav'); X = X.mean(1) if X.ndim > 1 else X; O = 0.
KUS = [(13.72, 17.75), (18.7, 20.5), (22.65, 27.95), (30.35, 34.65), (36.95, 41.45), (71.25, 80.15), (81.05, 84.45), (85.75, 92.6), (47.6, 63.5), (43.45, 47.1)]
VST, KON = .5, 3.4; XF = .22
G = [('alex', O, [(13.96, 14.5), (14.54, 15.62), (15.66, 16.16), (16.3, 17.5)]), ('alex', O, [(22.85, 23.85), (23.9, 26.14), (26.4, 27.56), (30.55, 30.8), (31.7, 33.04), (33.06, 34.24)]), ('iliya', O, [(37.26, 38.6), (38.8, 41.1)]), ('alex', O, [(71.48, 71.96), (72.82, 74.3), (74.34, 75.4), (76.44, 77.62), (77.82, 78.2), (78.9, 79.9)]), ('iliya', O, [(81.4, 82.3), (82.5, 84.2)]), ('alex', O, [(86.02, 87.28), (88.1, 88.88), (89.42, 90.86), (91.6, 92.36)]),
 ('alex', O, [(47.86, 50.14), (50.2, 51.4), (52.38, 53.86), (54.04, 55.0), (55.1, 56.0), (56.02, 57.26), (57.48, 58.5), (58.9, 60.5), (60.76, 61.62), (61.96, 63.22)]), ('iliya', O, [(43.82, 43.98), (44.28, 45.46), (46.02, 46.3), (46.6, 46.85)])]
BIP = []
SUB = [('alex', 13.9, 16.25, 'У этого деда есть стиль!'), ('alex', 16.27, 17.7, 'Да?'), ('alex', 22.8, 26.2, 'Этот старик проучит молодого.'), ('alex', 26.3, 27.9, 'Как считаете?'), ('alex', 30.5, 34.5, 'Получит по попе, вот что будет!'), ('iliya', 37.2, 41.4, 'В субботу весь зал будет за меня!'), ('alex', 71.45, 75.6, 'Эй! Я на тебя давно смотрю. И ещё посмотрю.'), ('alex', 76.4, 77.75, 'Вижу я, правда, плохо…'), ('alex', 77.8, 80.0, 'но ничего, справлюсь!'), ('iliya', 81.35, 84.4, 'Я тебе башку оторву!'), ('alex', 85.95, 88.95, 'Вы гляньте на этого парня!'), ('alex', 89.4, 92.5, 'Косит под Конора, да?'),
 ('alex', 47.8, 50.16, 'Подержи пояс, пока можешь.'), ('alex', 50.2, 51.9, 'Больше ты его не увидишь.'), ('alex', 52.35, 53.95, 'Сначала я тебя проучу.'), ('alex', 54.0, 56.0, 'Может, потом и станешь чемпионом.'), ('alex', 56.02, 58.6, 'Но сперва получишь и усвоишь урок.'), ('alex', 58.85, 60.65, 'Потом, может, и вернёшься.'), ('alex', 60.72, 63.45, 'А пока убери руки от моего пояса!'), ('iliya', 43.75, 45.8, 'Эй! И что ты сделаешь?'), ('iliya', 45.95, 47.05, 'Ничего!')]
KADR = [('vhod', 13.72), ('obsh', 18.7), ('v1', 22.65), ('d1', 30.35), ('son', 36.95), ('v2', 71.25), ('t1', 81.05), ('d2', 85.75), ('d3', 47.6), ('vz', 60.68), ('f2f', 43.45)]
out = []; L = VST; M = []   # M: (начало в записи, конец, сдвиг)
for a, b in KUS: M.append((a, b, L - a)); L += b - a - XF
L += XF; DUR = L + KON; f = lambda s: next(s + d for a, b, d in M if a - .001 <= s <= b + .3); y = np.zeros(int((DUR + .1) * SR)); g = int(XF * SR); fon = X[int(18.6 * SR):int(21.9 * SR)] * .62
for a, b, d in M: x = X[int(a * SR):int(b * SR)].copy(); x[:g] *= np.sin(np.linspace(0, np.pi / 2, g)); x[-g:] *= np.cos(np.linspace(0, np.pi / 2, g)); i = int((a + d) * SR); y[i:i + len(x)] += x
x = fon[:int((VST + .3) * SR)].copy(); x *= np.interp(np.arange(len(x)) / SR, [0, .5, VST - .1, VST + .3], [0, .8, .8, 0]); y[:len(x)] += x; x = fon[:int((KON + .25) * SR)].copy(); i = int((L - .25) * SR); x = x[:len(y) - i]; x *= np.interp(np.arange(len(x)) / SR, [0, .25, 1.4, KON + .2], [0, 1., .8, 0]); y[i:i + len(x)] += x
bips = []
for p, q in BIP: i, j = int(f(p) * SR), int(f(q) * SR); t = np.arange(j - i) / SR; k = np.minimum(1, np.minimum(t, t[::-1]) / .008); y[i:j] = y[i:j] * (1 - k) + .13 * np.sin(2 * np.pi * 1000 * t) * k; bips.append([round(f(p), 3), round(f(q), 3)])
# рот: громкость речи на 30 кадров в секунду, вне слов закрыт
z = np.abs(sosfiltfilt(butter(2, [250, 3000], 'bandpass', fs=SR, output='sos'), y)); h = SR // 30; n = int(DUR * 30) + 2; e = np.array([np.sqrt((z[max(0, int((i - .5) * h)):int((i + .7) * h) + 1] ** 2).mean() + 1e-12) for i in range(n)]); rot = {k: np.zeros(n) for k in ('alex', 'iliya')}
for k, o, ws in G:
    for a, b in ws:
        i, j = round(f(o + a) * 30), round(f(o + b) * 30) + 1; v = e[i:j]; lo, hi = np.percentile(v, 12), np.percentile(v, 88); w = np.clip((v - lo) / (hi - lo + 1e-9), 0, 1); w = .16 + .84 * w ** .85; w[-1] *= .4; rot[k][i:j] = np.maximum(rot[k][i:j], w)
sf.write('out/golos.wav', y, SR); K = [(n_, f(s)) for n_, s in KADR]; K[0] = ('vhod', 0.)
json.dump(dict(dur=round(DUR, 3), shots=[dict(n=a, a=round(t, 3), b=round(K[i + 1][1] if i + 1 < len(K) else DUR, 3)) for i, (a, t) in enumerate(K)], sub=[[k, round(f(a), 3), round(f(min(b, max(z_[1] for z_ in M if z_[0] - .01 <= a <= z_[1]))), 3), s] for k, a, b, s in SUB], rot={k: [round(float(v), 2) for v in w] for k, w in rot.items()}, bips=bips, vo=[], w={}, ticks=[], src=dict(son=f(37.3), blind=f(76.3), kon=f(86.0), poy=f(47.6), vz=f(60.7), f2f=f(43.45), nich=f(45.95)), smeh=[[f(27.6), f(27.95)], [f(34.1), f(34.6)], [f(77.6), f(80.1)], [f(90.8), f(92.6)]]), open('out/tl.json', 'w'), ensure_ascii=False); open('out/lips.json', 'w').write('{}'); print('длина', round(DUR, 1), [(a, round(t, 1)) for a, t in K])
