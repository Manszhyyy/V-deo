"""Нарезка рассказа по тишине: python cut_vo.py → vo/*.wav, dur.json, words.json, out/lips.json (рот по звуку)."""
import soundfile as sf, numpy as np, json, re
SR = 24000; x, _ = sf.read('vo/all_l.wav'); D = {}; W = {}; L = {l['id']: l['text'] for l in json.load(open('vo/lines.json'))}; L |= dict(drac='Впусти меня…', mama='Сынок, открой! Я ключи забыла.', boy='Заходи!')
env = lambda y: np.array([1000 * np.sqrt((y[i:i + 240] ** 2).mean()) for i in range(0, len(y) - 239, 240)]); E = env(x)
CUT = dict(v01=(0, 1.4), v02=(2.27, 3.06), v03=(3.83, 7.62), v04=(8.37, 9.6), v05=(10.58, 12.55), v06=(13.16, 17.2), v07=(17.86, 18.68), v08=(19.48, 23.88), v09=(24.73, 29.67), v10=(30.5, 32.22), v11=(32.73, 36.45), v12=(37.07, 41.92), v13=(42.45, 44.9), v14=(45.56, 47.75), v15=(48.29, 51.13), v16=(51.83, 53.72), v17=(54.25, 59.34), v18=(60.12, 66.96), v19=(67.52, 71.58), v20=(72.06, 75.37), v21=(76.03, 76.86)); GAP = .27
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
Y = {k: tidy(x[max(0, int(a * 100) - 14) * 240:min(len(E), int(b * 100) + 16) * 240]) for k, (a, b) in CUT.items()}
import subprocess
for k in CUT: y = Y[k]; y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', '24000', '-ac', '1', '-i', '-', '-af', 'atempo=1.08', '-f', 'f32le', '-'], input=y.astype('f4').tobytes(), capture_output=True).stdout, 'f4').astype(float); Y[k] = fade(y)   # чуть бодрее
for k in ('drac', 'mama', 'boy'): Y[k] = tidy(sf.read(f'vo/raw_{k}.wav')[0])
from faster_whisper import WhisperModel
m = WhisperModel('small', compute_type='int8')
for k, y in Y.items():
    y = y / np.abs(y).max() * .9; sf.write(f'vo/{k}.wav', y, SR); D[k] = round(len(y) / SR, 2); s, _ = m.transcribe(f'vo/{k}.wav', language='ru', word_timestamps=True, initial_prompt='Дракула, Франкенштейн.'); w = [(q.word.strip(), float(q.start)) for z in s for q in z.words if re.search(r'\w', q.word) and not q.word.strip().startswith('-')]; t = [q for q in L[k].split() if re.search(r'\w', q)]; ok = len(w) == len(t); print(k, D[k], '' if ok else '!!', ' '.join(q[0] for q in w), 'хвост', env(y)[-6:].astype(int).tolist())
    if not ok:   # слова по кускам речи и длине
        e = env(y); on = [i for i in range(len(e)) if e[i] > .03 * e.max()]; c = np.cumsum([0] + [len(q) + 1 for q in t]); w = [(q, on[min(len(on) - 1, int(c[i] / c[-1] * len(on)))] * .01) for i, q in enumerate(t)]
    W[k] = [[a, round(w[i][1], 2)] for i, a in enumerate(t)]
json.dump(D, open('vo/dur.json', 'w'), indent=1); json.dump(W, open('vo/words.json', 'w'), ensure_ascii=False); print('всего', round(sum(D.values()), 1)); print(json.dumps(W, ensure_ascii=False))
json.dump({k: [round(float(v), 3) for v in np.clip(np.array([np.sqrt((Y[k][int(i * 800):int(i * 800) + 1200] ** 2).mean()) for i in range(int(len(Y[k]) / 800))]) / (np.sqrt((Y[k] ** 2).mean()) * 1.9), 0, 1)] for k in ('drac', 'mama', 'boy')}, open('vo/lips.json', 'w'))
