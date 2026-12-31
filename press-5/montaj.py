"""Звук автора (img/face.wav = m4a с UFC 229) → куски, бип с тишиной под ним, рот на словах, русские субтитры. python montaj.py"""
import json, os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfiltfilt
X, SR = sf.read('img/face.wav'); X = X.mean(1) if X.ndim > 1 else X; T = lambda a, b: X[int(a * SR):int(b * SR)].copy()
# (имя кадра, начало и конец в записи, начало в ролике)
KUS = [('dyshi', 46.30, 47.80, 1.55), ('ali', 51.34, 52.36, 3.50), ('kid', 60.86, 63.98, 5.95), ('poza', 73.16, 75.82, 9.10)]; BIP = (4.50, 5.85); DUR = 13.4
KADR = [('f2f', 0.), ('ali', 3.38), ('bip', 4.50), ('kid', 5.88), ('habib', 8.28), ('poza', 9.05), ('fin', 11.75)]
y = np.zeros(int(DUR * SR) + SR); fon = T(28.0, 40.0); fon = np.concatenate([fon, fon[::-1]]); fon = fon[:len(y)] if len(fon) >= len(y) else np.pad(fon, (0, len(y) - len(fon))); g = .06 / (np.sqrt((fon ** 2).mean()) + 1e-9); y += np.clip(fon * g * .55, -.5, .5)
g_ = int(.05 * SR); f = {}; voi = np.zeros_like(y); W = {'dyshi': [(46.38, 46.98), (47.02, 47.50)], 'ali': [(51.42, 52.30)], 'kid': [(60.96, 62.6), (62.80, 63.86)], 'poza': [(73.26, 73.74), (73.76, 74.44), (74.46, 74.92), (74.94, 75.72)]}
for n, a, b, z in KUS:
    x = T(a, b); r = np.sqrt((x ** 2).mean()); m = np.convolve(x ** 2, np.ones(SR // 6) / (SR // 6), 'same') ** .5; x = np.tanh(x / m.max() * .30 * 1.5) / 1.3; x[:g_] *= np.linspace(0, 1, g_); x[-g_:] *= np.linspace(1, 0, g_); i = int(z * SR); k = np.ones(len(y)); k[i:i + len(x)] = .25; y *= np.convolve(k, np.ones(g_) / g_, 'same'); y[i:i + len(x)] += x; voi[i:i + len(x)] += x; f[n] = z - a
# бип: под ним голоса нет совсем
i, j = int(BIP[0] * SR), int(BIP[1] * SR); t = np.arange(j - i) / SR; k = np.minimum(1, np.minimum(t, t[::-1]) / .008); y[i:j] = y[i:j] * (1 - .8 * k) + .15 * np.sin(2 * np.pi * 1000 * t) * k
z = np.abs(sosfiltfilt(butter(2, [250, 3000], 'bandpass', fs=SR, output='sos'), voi)); h = SR // 30; n = int(DUR * 30) + 2; e = np.array([np.sqrt((z[max(0, int((q - .5) * h)):int((q + .7) * h) + 1] ** 2).mean() + 1e-12) for q in range(n)]); rot = np.zeros(n)
for nm, ws in W.items():
    for a, b in ws: p, q = round((a + f[nm]) * 30), round((b + f[nm]) * 30) + 1; v = e[p:q]; lo, hi = np.percentile(v, 12), np.percentile(v, 90); w = .18 + .82 * np.clip((v - lo) / (hi - lo + 1e-9), 0, 1) ** .85; w[-1] *= .4; rot[p:q] = w
p, q = round(BIP[0] * 30), round(BIP[1] * 30); rot[p:q] = [.35 + .6 * abs(np.sin(u * 1.15)) for u in range(q - p)]
s = lambda nm, a, b, x: ['konor', round(a + f[nm], 3), round(b + f[nm], 3), x]
SUB = [s('dyshi', 46.36, 47.0, 'Дыши, пацан.'), s('dyshi', 47.0, 48.12, 'Вдох поглубже.'), s('ali', 51.38, 52.48, 'Рот закрой, Али!'), s('kid', 60.92, 62.7, 'Помолчи, пацан!'), s('kid', 62.75, 63.18, 'Дай мне сфоткаться!'), s('poza', 73.2, 73.75, 'Так, погоди…'), s('poza', 73.75, 74.45, 'Встану в позу.'), s('poza', 74.45, 74.93, 'Мой пояс.'), s('poza', 74.93, 75.80, 'Мой костюм!'), ['habib', 8.42, 9.02, '. . .'], ['habib', 12.35, 13.3, '. . .']]
os.makedirs('out', exist_ok=True); sf.write('out/golos.wav', y[:int(DUR * SR)], SR); json.dump(dict(dur=DUR, shots=[dict(n=a, a=t, b=KADR[i + 1][1] if i + 1 < len(KADR) else DUR) for i, (a, t) in enumerate(KADR)], sub=SUB, rot=[round(float(v), 2) for v in rot], bip=BIP, belt=round(74.6 + f['poza'], 3), suit=round(75.12 + f['poza'], 3), vo=[], w={}, ticks=[]), open('out/tl.json', 'w'), ensure_ascii=False); open('out/lips.json', 'w').write('{}'); print(SUB)
