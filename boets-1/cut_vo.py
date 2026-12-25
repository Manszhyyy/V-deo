"""Нарезка рассказа по тишине: python cut_vo.py → vo/*.wav, dur.json, words.json, out/lips.json (рот по звуку)."""
import soundfile as sf, numpy as np, json, re
SR = 24000; x, _ = sf.read('vo/all_l.wav'); D = {}; W = {}; L = {l['id']: l['text'] for l in json.load(open('vo/lines.json'))}
env = lambda y: np.array([1000 * np.sqrt((y[i:i + 240] ** 2).mean()) for i in range(0, len(y) - 239, 240)]); E = env(x)
CUT = dict(v01=(.27, 4.69), v02=(6.01, 7.69), v03=(8.99, 11.43), v04=(12.78, 16.25), v05=(17.58, 21.45), v06=(22.75, 30.16), v07=(31.41, 33.74), v08=(34.96, 39.37), v09=(40.59, 44.03), v10=(45.25, 49.09), v11=(50.23, 52.27), v12=(53.44, 55.59), v13=(56.77, 60.32)); GAP = .26
def fade(y, a=.012, b=.05): n, m = int(a * SR), int(b * SR); y = y.copy(); y[:n] *= np.linspace(0, 1, n); y[-m:] *= np.linspace(1, 0, m) ** .7; return y
def tidy(y, GAP=GAP):   # края до настоящей тишины, длинные паузы внутри — до GAP
    e = env(y); on = np.nonzero(e > max(1.5, .004 * e.max()))[0]; y = y[max(0, on[0] * 240 - int(.03 * SR)):min(len(y), on[-1] * 240 + int(.06 * SR))]; e = env(y); q = e < max(2.5, .035 * e.max()); out = []; i = 0; last = 0
    while i < len(q):
        if q[i]:
            j = i
            while j < len(q) and q[j]: j += 1
            if (j - i) * .01 > GAP and i > 0 and j < len(q): k = int(GAP / 2 * SR); out += [y[last:i * 240 + k]]; last = j * 240 - k
            i = j
        else: i += 1
    out.append(y[last:]); return np.concatenate([fade(np.concatenate(out)), np.zeros(int(.04 * SR))])
Y = {k: tidy(x[max(0, int(a * 100) - 14) * 240:min(len(E), int(b * 100) + 16) * 240], .95 if k in ('v02', 'v03', 'v04', 'v05') else .26) for k, (a, b) in CUT.items()}
from faster_whisper import WhisperModel
m = WhisperModel('small', compute_type='int8')
for k, y in Y.items():
    y = y / np.abs(y).max() * .9; sf.write(f'vo/{k}.wav', y, SR); D[k] = round(len(y) / SR, 2); s, _ = m.transcribe(f'vo/{k}.wav', language='ru', word_timestamps=True, initial_prompt='Кот, акула, качок, танк, огнемёт, тапок.'); w = [(q.word.strip(), float(q.start)) for z in s for q in z.words if re.search(r'\w', q.word) and not q.word.strip().startswith('-')]; t = [q for q in L[k].split() if re.search(r'\w', q)]; ok = len(w) == len(t); print(k, D[k], '' if ok else '!!', ' '.join(q[0] for q in w), 'хвост', env(y)[-6:].astype(int).tolist())
    if not ok:   # слова по кускам речи и длине
        e = env(y); on = [i for i in range(len(e)) if e[i] > .03 * e.max()]; c = np.cumsum([0] + [len(q) + 1 for q in t]); w = [(q, on[min(len(on) - 1, int(c[i] / c[-1] * len(on)))] * .01) for i, q in enumerate(t)]
    W[k] = [[a, round(w[i][1], 2)] for i, a in enumerate(t)]
json.dump(D, open('vo/dur.json', 'w'), indent=1); json.dump(W, open('vo/words.json', 'w'), ensure_ascii=False); print('всего', round(sum(D.values()), 1)); print(json.dumps(W, ensure_ascii=False))

