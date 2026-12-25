"""Нарезка рассказа по тишине: python cut_vo.py → vo/*.wav, dur.json, words.json, out/lips.json (рот по звуку). Время кусков — из vo/all_l.wav."""
import soundfile as sf, numpy as np, json, re
SR = 24000; x, _ = sf.read('vo/all_l.wav'); D = {}; W = {}; L = {l['id']: l['text'] for l in json.load(open('vo/lines.json'))}; L['aid'] = 'Съешь… и я уйду.'; L['papa'] = 'Смотри, сынок, что я в сетях нашёл!'
env = lambda y: np.array([1000 * np.sqrt((y[i:i + 240] ** 2).mean()) for i in range(0, len(y) - 239, 240)]); E = env(x)
CUT = dict(v01=(0, 2.84), v02=(3.91, 4.4), v03=(5.56, 6.75), v04=(7.47, 8.24), v05=(9.11, 11.81), v06=(12.93, 13.58), v07=(14.95, 18.9), v08=(20.16, 21.57), v09=(22.79, 24.74), v10=(25.83, 30.29), v11=(31.21, 35.59), v12=(36.68, 37.99), v13=(38.84, 43.24), v14=(43.91, 48.55), v15=(49.33, 52.95), v16=(53.68, 56.77), v17=(57.48, 60.82), v18=(61.68, 63.81), v19=(64.6, 65.08), v20=(65.99, 69.1), v21=(70.78, 71.41)); GAP = .42
def fade(y, a=.012, b=.05): n, m = int(a * SR), int(b * SR); y = y.copy(); y[:n] *= np.linspace(0, 1, n); y[-m:] *= np.linspace(1, 0, m) ** .7; return y
def tidy(y):   # края до настоящей тишины, длинные паузы внутри — до GAP
    e = env(y); on = np.nonzero(e > max(1.5, .004 * e.max()))[0]; y = y[max(0, on[0] * 240 - int(.03 * SR)):min(len(y), on[-1] * 240 + int(.06 * SR))]; e = env(y); q = e < max(2.5, .012 * e.max()); out = []; i = 0; last = 0
    while i < len(q):
        if q[i]:
            j = i
            while j < len(q) and q[j]: j += 1
            if (j - i) * .01 > GAP and i > 0 and j < len(q): k = int(GAP / 2 * SR); out += [y[last:i * 240 + k]]; last = j * 240 - k
            i = j
        else: i += 1
    out.append(y[last:]); return np.concatenate([fade(np.concatenate(out)), np.zeros(int(.04 * SR))])
Y = {}
for k, (a, b) in CUT.items():
    i0, i1 = int(a * 100), int(b * 100)      # расширяемся в соседнюю тишину, но не дальше середины паузы
    while i0 > 0 and E[i0 - 1] > 1.2 and a * 100 - i0 < 25: i0 -= 1
    while i1 < len(E) - 1 and E[i1 + 1] > 1.2 and i1 - b * 100 < 25: i1 += 1
    Y[k] = tidy(x[max(0, i0 - 3) * 240:(i1 + 4) * 240])
for k in ('aid', 'papa'):
    y, _ = sf.read(f'vo/old/{k}.wav'); e = env(y); j = len(e) - 1
    while j > 0 and not (e[j] > 450): j -= 1
    while j > 0 and (e[max(0, j - 4):j + 1] > 400).any(): j -= 1       # громкий мусор в хвосте (служебные данные WAV)
    Y[k] = tidy(y[:max(0, j - 1) * 240])
from faster_whisper import WhisperModel
m = WhisperModel('small', compute_type='int8')
for k, y in Y.items():
    y = y / np.abs(y).max() * .9; sf.write(f'vo/{k}.wav', y, SR); D[k] = round(len(y) / SR, 2); s, _ = m.transcribe(f'vo/{k}.wav', language='ru', word_timestamps=True, initial_prompt='Аид, Посейдон, гранат, фонарь.'); w = [(q.word.strip(), float(q.start)) for z in s for q in z.words if re.search(r'\w', q.word) and not q.word.strip().startswith('-')]; t = L[k].split(); ok = len(w) == len(t); print(k, D[k], '' if ok else '!!', ' '.join(q[0] for q in w), 'хвост', env(y)[-8:].astype(int).tolist())
    if not ok:   # слова по кускам речи и длине
        e = env(y); on = [i for i in range(len(e)) if e[i] > .03 * e.max()]; c = np.cumsum([0] + [len(q) + 1 for q in t]); w = [(q, on[min(len(on) - 1, int(c[i] / c[-1] * len(on)))] * .01) for i, q in enumerate(t)]
    W[k] = [[a, round(w[i][1], 2)] for i, a in enumerate(t)]
json.dump(D, open('vo/dur.json', 'w'), indent=1); json.dump(W, open('vo/words.json', 'w'), ensure_ascii=False)
json.dump({k: [round(float(v), 3) for v in np.clip(np.array([np.sqrt((Y[k][int(i * 800):int(i * 800) + 1200] ** 2).mean()) for i in range(int(len(Y[k]) / 800))]) / (np.sqrt((Y[k] ** 2).mean()) * 1.9), 0, 1)] for k in ('aid', 'papa')}, open('out/lips.json', 'w'))
