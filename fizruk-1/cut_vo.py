"""Нарезка рассказа по тишине: python cut_vo.py → vo/*.wav, dur.json, words.json, out/lips.json (рот по звуку)."""
import soundfile as sf, numpy as np, json, re
SR = 24000; x, _ = sf.read('vo/all_l.wav'); D = {}; W = {}; L = {l['id']: l['text'] for l in json.load(open('vo/lines.json'))}; L |= dict(x1='Кто это написал?!', x2='Чего?!', x3='Я… больше… не могу…', x4='Беги, малой! Беги!', f1='Стоять! Где сменка?!', f2='Слабенько. Десять кругов, бегом!', f3='А ты чего стоишь? Где форма?!', b1='Это не я! Это брат!', b2='Мы победили!')
env = lambda y: np.array([1000 * np.sqrt((y[i:i + 240] ** 2).mean()) for i in range(0, len(y) - 239, 240)]); E = env(x)
CUT = dict(v01=(7.03, 7.86), v03=(10.37, 13.58), v04=(14.42, 15.18), v05=(15.92, 16.38), v06=(17.28, 20.38), v07=(21.34, 23.94), v09=(27.65, 29.49), v10=(30.0, 31.84), v11=(32.59, 34.64), v12=(35.58, 37.71), v13=(38.52, 40.6), v14=(41.5, 43.35)); GAP = .24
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
RAW = dict(v02=('t1', 4.75, 6.9), v08=('t2', 4.15, 7.0), x1=('box', 0, 2.85), x2=('box', 4.55, 5.75), x3=('box', 6.1, 11.4), x4=('begi', 0, 9), f1=('fiz', 0, 2.95), f2=('fiz', 4.1, 8.3), f3=('fiz', 9.5, 12.4), b1=('kid2', .15, 1.98), b2=('kid2', 2.33, 3.95))   # реплики из отдельных записей
for k, (f, a, b) in RAW.items(): z, _ = sf.read(f'vo/raw_{f}.wav'); Y[k] = tidy(z[int(a * SR):int(b * SR)])
import subprocess, sys; sys.path.insert(0, '../.claude/skills/neiro-vybor-series/scripts')
def ff(y, af): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', '24000', '-ac', '1', '-i', '-', '-af', af, '-f', 'f32le', '-'], input=y.astype('f4').tobytes(), capture_output=True).stdout, 'f4').astype(float)
for k, q, v in (('x1', .90, 1.05), ('x2', .90, 1.05), ('x3', .92, 1.22), ('x4', .92, 1.), ('v02', 1., 1.08), ('f1', .97, 1.08), ('f2', .97, 1.12), ('f3', .97, 1.08)): Y[k] = fade(ff(Y[k], f'asetrate={int(24000 * q)},aresample=24000,atempo={v / q:.4f}'))   # боксёр ниже; мальчик (raw_kid2) уже обработан: Achird, форманты ×1.2, высота ~298 Гц
from faster_whisper import WhisperModel
m = WhisperModel('small', compute_type='int8')
for k, y in Y.items():
    y = y / np.abs(y).max() * .9; sf.write(f'vo/{k}.wav', y, SR); D[k] = round(len(y) / SR, 2); s, _ = m.transcribe(f'vo/{k}.wav', language='ru', word_timestamps=True, initial_prompt='Тайсон, физрук, сменка, нокаут.'); w = [(q.word.strip(), float(q.start)) for z in s for q in z.words if re.search(r'\w', q.word) and not q.word.strip().startswith('-')]; t = [q for q in L[k].split() if re.search(r'\w', q)]; ok = len(w) == len(t); print(k, D[k], '' if ok else '!!', ' '.join(q[0] for q in w), 'хвост', env(y)[-6:].astype(int).tolist())
    if not ok:   # слова по кускам речи и длине
        e = env(y); on = [i for i in range(len(e)) if e[i] > .03 * e.max()]; c = np.cumsum([0] + [len(q) + 1 for q in t]); w = [(q, on[min(len(on) - 1, int(c[i] / c[-1] * len(on)))] * .01) for i, q in enumerate(t)]
    W[k] = [[a, round(w[i][1], 2)] for i, a in enumerate(t)]
json.dump(D, open('vo/dur.json', 'w'), indent=1); json.dump(W, open('vo/words.json', 'w'), ensure_ascii=False); print('всего', round(sum(D.values()), 1)); print(json.dumps(W, ensure_ascii=False))
json.dump({k: [round(float(v), 3) for v in np.clip(np.array([np.sqrt((Y[k][int(i * 800):int(i * 800) + 1200] ** 2).mean()) for i in range(int(len(Y[k]) / 800))]) / (np.sqrt((Y[k] ** 2).mean()) * 1.9), 0, 1)] for k in ('x1', 'x2', 'x3', 'x4', 'f1', 'f2', 'f3', 'b1', 'b2')}, open('vo/lips.json', 'w'))
