"""Нарезка рассказа по тишине: python cut_vo.py → vo/*.wav, dur.json, words.json, out/lips.json (рот по звуку)."""
import soundfile as sf, numpy as np, json, re
SR = 24000; x, _ = sf.read('vo/all_l.wav'); D = {}; W = {}; L = {l['id']: l['text'] for l in json.load(open('vo/lines.json'))}; L |= dict(drac='Впусти меня…', mama='Сынок, открой! Я ключи забыла.', boy='Мама? Заходи!', net='Нет! Уходи!', kto='Мам… а ночью кто был?')
env = lambda y: np.array([1000 * np.sqrt((y[i:i + 240] ** 2).mean()) for i in range(0, len(y) - 239, 240)]); E = env(x)
CUT = dict(v01=(6.82, 7.74), v02=(8.67, 9.3), v03=(10.69, 13.25), v04=(14.45, 15.45), v05=(16.23, 17.18), v06=(18.15, 21.4), v08=(22.6, 24.81), v09=(26.14, 29.3), v11=(30.62, 32.32), v12=(33.49, 35.02), v14=(36.22, 38.04), v15=(39.21, 39.92), v16=(41.09, 41.59), v17=(42.71, 46.89), v18=(48.1, 51.76), v19=(52.84, 55.43), v20=(56.48, 58.89), v21=(59.87, 60.78)); GAP = .24
def fade(y, a=.012, b=.05): n, m = int(a * SR), int(b * SR); y = y.copy(); y[:n] *= np.linspace(0, 1, n); y[-m:] *= np.linspace(1, 0, m) ** .7; return y
def tidy(y):   # края до настоящей тишины, длинные паузы внутри — до GAP
    e = env(y); on = np.nonzero(e > max(1.5, .004 * e.max()))[0]; y = y[max(0, on[0] * 240 - int(.03 * SR)):min(len(y), on[-1] * 240 + int(.06 * SR))]; e = env(y); q = e < max(2.5, .02 * e.max()); out = []; i = 0; last = 0
    while i < len(q):
        if q[i]:
            j = i
            while j < len(q) and q[j]: j += 1
            if (j - i) * .01 > GAP and i > 0 and j < len(q): k = int(GAP / 2 * SR); out += [y[last:i * 240 + k]]; last = j * 240 - k
            i = j
        else: i += 1
    out.append(y[last:]); return np.concatenate([fade(np.concatenate(out)), np.zeros(int(.04 * SR))])
Y = {k: tidy(x[max(0, int(a * 100) - 14) * 240:min(len(E), int(b * 100) + 16) * 240]) for k, (a, b) in CUT.items()}
z, _ = sf.read('vo/raw_fix.wav'); Y |= {k: tidy(z[int(a * SR):int(b * SR)]) for k, (a, b) in dict(v08=(5.7, 7.9), v09=(8.3, 11.5), v19=(11.8, len(z) / SR)).items()}   # три фразы записаны заново: были невнятны
for k in ('drac', 'mama', 'boy', 'net', 'kto'): Y[k] = tidy(sf.read(f'vo/raw_{k}.wav')[0])
import subprocess, sys; sys.path.insert(0, '../.claude/skills/neiro-vybor-series/scripts')
def ff(y, af): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', '24000', '-ac', '1', '-i', '-', '-af', af, '-f', 'f32le', '-'], input=y.astype('f4').tobytes(), capture_output=True).stdout, 'f4').astype(float)
for k in ('boy', 'net', 'kto'): q = 1.08; Y[k] = fade(ff(Y[k], f'asetrate={int(24000 * q)},aresample=24000,atempo={1.05 / q:.4f}'))   # мальчик: голос записан детским, чуть выше и звонче, темп почти тот же
Y['drac'] = fade(ff(Y['drac'], 'atempo=1.14')); Y['mama'] = fade(ff(Y['mama'], 'atempo=1.10'))
from faster_whisper import WhisperModel
m = WhisperModel('small', compute_type='int8')
for k, y in Y.items():
    y = y / np.abs(y).max() * .9; sf.write(f'vo/{k}.wav', y, SR); D[k] = round(len(y) / SR, 2); s, _ = m.transcribe(f'vo/{k}.wav', language='ru', word_timestamps=True, initial_prompt='Дракула, Франкенштейн, спаситель.'); w = [(q.word.strip(), float(q.start)) for z in s for q in z.words if re.search(r'\w', q.word) and not q.word.strip().startswith('-')]; t = [q for q in L[k].split() if re.search(r'\w', q)]; ok = len(w) == len(t); print(k, D[k], '' if ok else '!!', ' '.join(q[0] for q in w), 'хвост', env(y)[-6:].astype(int).tolist())
    if not ok:   # слова по кускам речи и длине
        e = env(y); on = [i for i in range(len(e)) if e[i] > .03 * e.max()]; c = np.cumsum([0] + [len(q) + 1 for q in t]); w = [(q, on[min(len(on) - 1, int(c[i] / c[-1] * len(on)))] * .01) for i, q in enumerate(t)]
    W[k] = [[a, round(w[i][1], 2)] for i, a in enumerate(t)]
json.dump(D, open('vo/dur.json', 'w'), indent=1); json.dump(W, open('vo/words.json', 'w'), ensure_ascii=False); print('всего', round(sum(D.values()), 1)); print(json.dumps(W, ensure_ascii=False))
json.dump({k: [round(float(v), 3) for v in np.clip(np.array([np.sqrt((Y[k][int(i * 800):int(i * 800) + 1200] ** 2).mean()) for i in range(int(len(Y[k]) / 800))]) / (np.sqrt((Y[k] ** 2).mean()) * 1.9), 0, 1)] for k in ('drac', 'mama', 'boy', 'net', 'kto')}, open('vo/lips.json', 'w'))
