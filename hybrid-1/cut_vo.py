"""Нарезка: vo/raw*.wav -> vo/<id>.wav, dur.json, words.json. Отрезки найдены по паузам и проверены whisper'ом (два дубля рассказчика выкинуты)."""
import json, re, subprocess, numpy as np, soundfile as sf
NAR = dict(v01=(0, 1.33), v02=(2.24, 4.0), v03=(7.46, 9.77), v05=(14.35, 15.81), v06=(16.65, 18.04), v07=(21.08, 23.83),
           v08=(24.71, 26.14), v09=(26.97, 28.31), v10=(29.06, 30.43), v11=(31.22, 33.15))
MON = 'asetrate=19200,aresample=24000,atempo=1.35,aecho=0.8:0.7:70|160|290:0.4|0.28|0.18'
HER = dict(m1=('mon', 0.3, 5.35, MON, 'Не считай… мои… глаза…'), d1=('ded', 0.3, 2.82, 'asetrate=22800,aresample=24000', 'А ну, замри!'),
           s1=('sos', 0.34, 3.29, 'asetrate=22400,aresample=24000,atempo=1.08', 'Я сказал: тихо!'), ma1=('mom', 0.36, 2.08, 'anull', 'Ты почему не спишь?!'),
           k1=('kid', 0.27, 1.14, 'anull', 'Помогите!'), k2=('kid', 5.39, 6.24, 'anull', 'Уже сплю!'))
L = {l['id']: l['text'] for l in json.load(open('vo/lines.json'))}; D = {}; WD = {}
def fx(y, sr, af):
    if af == 'anull': return y
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', af, '-ar', str(sr), '-f', 'f32le', '-'], input=y.astype('f4').tobytes(), capture_output=True).stdout, 'f4').astype(float)
def squeeze(y, sr, mx=.3):  # длинные паузы внутри фразы сжать
    h = sr // 100; e = np.array([np.sqrt((y[i:i + h] ** 2).mean()) for i in range(0, len(y) - h, h)]); q = e < .03 * e.max(); o = []; p = 0; i = 0
    while i < len(q):
        if q[i]:
            j = i
            while j < len(q) and q[j]: j += 1
            if 0 < i and j < len(q) and (j - i) / 100 > mx: o.append(y[p:(i + int(mx * 50)) * h]); p = (j - int(mx * 50)) * h
            i = j
        else: i += 1
    return np.concatenate(o + [y[p:]])
def words(id, y, sr, text):
    t = [w for w in text.split() if re.search(r'\w', w)]; h = sr // 100; e = np.array([np.sqrt((y[i:i + h] ** 2).mean()) for i in range(0, len(y) - h, h)]); v = np.nonzero(e > .05 * e.max())[0]
    c = np.cumsum([0] + [len(w) + 1 for w in t]); return [[w, round(float(v[int(c[i] / c[-1] * (len(v) - 1))]) / 100, 2)] for i, w in enumerate(t)]
def save(id, y, sr, text):
    y = y.copy(); f = int(.01 * sr); y[:f] *= np.linspace(0, 1, f); y[-4 * f:] *= np.linspace(1, 0, 4 * f); y /= np.abs(y).max() / .9
    sf.write(f'vo/{id}.wav', y, sr); D[id] = round(len(y) / sr, 3); WD[id] = words(id, y, sr, text)
x, sr = sf.read('vo/raw.wav')
for k, (a, b) in NAR.items(): save(k, x[max(0, int((a - .03) * sr)):int((b + .08) * sr)], sr, L[k])
x, sr = sf.read('vo/raw2.wav')  # новые строки: охотников двое
x3, _ = sf.read('vo/raw3.wav'); save('v12', x3[:int(2.85 * sr)], sr, L['v12'])
x0, _ = sf.read('vo/raw.wav')  # v04 = «Эль Сильбон. И Длинный Рой.» (raw2) + «Теперь это одно.» (raw)
save('v04', np.concatenate([x[int(2.17 * sr):int(5.73 * sr)], np.zeros(int(.2 * sr)), x0[int(11.82 * sr):int(13.55 * sr)]]), sr, L['v04'])
for k, (f, a, b, af, tx) in HER.items():
    y, sr = sf.read(f'vo/raw_{f}.wav'); y = squeeze(y[max(0, int((a - .03) * sr)):int((b + .08) * sr)], sr, .45 if f == 'mon' else .28); save(k, fx(y, sr, af), sr, tx)
json.dump(D, open('vo/dur.json', 'w')); json.dump(WD, open('vo/words.json', 'w'), ensure_ascii=False); print(D)
