"""Три куска голоса: ужать паузы, выровнять громкость, чуть ускорить → vo/full.wav, out/rotf.json"""
import soundfile as sf, numpy as np, subprocess, json
A = []
for f, mx, tm, tail in (('q1a', 15, 1.15, .28), ('q2b', 24, 1.13, .55), ('q3b', 26, 1.10, .3)):
    x, sr = sf.read(f'vo/{f}.wav'); x = x if x.ndim == 1 else x.mean(1); h = sr // 100; e = np.array([np.sqrt((x[i:i + h] ** 2).mean()) for i in range(0, len(x) - h, h)]); q = e < .012; o = []; i = 0
    while i < len(q):
        j = i
        while j < len(q) and q[j] == q[i]: j += 1
        s = x[i * h:j * h]
        if q[i] and (j - i > mx or i == 0 or j == len(q)): k = (4 if i == 0 or j == len(q) else mx) // 2; a, b = s[:k * h], s[-k * h:]; s = np.concatenate([a * np.linspace(1, .3, len(a)), b * np.linspace(.3, 1, len(b))])
        o.append(s); i = j
    y = np.concatenate(o); y *= .11 / np.sqrt((y[np.abs(y) > .02] ** 2).mean()); sf.write('out/k.wav', np.clip(y, -1, 1), sr); subprocess.run(f'ffmpeg -v error -y -i out/k.wav -af atempo={tm} out/k2.wav', shell=True); z, sr = sf.read('out/k2.wav'); A += [z, np.zeros(int(tail * sr))]; print(f, round(len(z) / sr, 2))
x = np.concatenate(A); sf.write('vo/full.wav', x, sr); h = sr // 30; e = np.array([np.sqrt((x[max(0, i * h - h // 2):i * h + h] ** 2).mean() + 1e-12) for i in range(len(x) // h)]); json.dump([round(float(v), 3) for v in np.clip(e / np.percentile(e, 92), 0, 1) ** .8], open('out/rotf.json', 'w')); print('всего', round(len(x) / sr, 2))
