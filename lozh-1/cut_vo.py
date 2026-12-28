"""Нарезка рассказа: vo/raw.wav + vo/lines.json → vo/<id>.wav, dur.json, words.json. python cut_vo.py [темп]"""
import soundfile as sf, numpy as np, json, re, sys, subprocess, difflib
from faster_whisper import WhisperModel
K = float(sys.argv[1]) if len(sys.argv) > 1 else 1.0
if K != 1: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'vo/raw.wav', '-af', f'atempo={K}', '-ar', '24000', 'vo/raw_k.wav'], check=True)
x, sr = sf.read('vo/raw_k.wav' if K != 1 else 'vo/raw.wav'); n = sr // 100; e = np.array([np.sqrt((x[i:i+n]**2).mean()) for i in range(0, len(x) - n, n)]); on = e > .02 * e.max(); L = json.load(open('vo/lines.json'))
W = [(re.sub(r'\W', '', w.word.lower()), w.start) for s in WhisperModel('medium', device='cpu', compute_type='int8', cpu_threads=4).transcribe(x if sr == 16000 else 'vo/raw_k.wav' if K != 1 else 'vo/raw.wav', language='ru', word_timestamps=True)[0] for w in s.words]; W = [w for w in W if w[0]]
tok = lambda s: [q for q in s.split() if re.search(r'\w', q)]; p = 0; st = []
for l in L:
    q2 = [re.sub(r'\W', '', z.lower()) for z in tok(l['text'])[:2]]; a = q2[0]; i = max(range(p, min(p + (40 if not st else 12), len(W))), key=lambda j: sum(difflib.SequenceMatcher(None, u, W[min(j + n_, len(W) - 1)][0]).ratio() for n_, u in enumerate(q2)) / len(q2) - (0 if not st else .02) * (j - p)); st.append(i); p = i + 1
cut = lambda t: next((j for j in range(int((t + .12) * 100), max(0, int((t - .5) * 100)), -1) if j < len(on) and not on[max(0, j - 3):j + 1].any()), max(0, int(t * 100))) / 100
C = [cut(W[st[0]][1])] + [cut(W[i][1]) for i in st[1:]] + [len(x) / sr]; C = [.02, 4.90, 7.50, 9.68, 11.91, 14.19, 17.64, 21.23, 22.62, 25.13, 28.62, len(x) / sr] if K == 1.0 else C; D = {}; O = {}   # границы по тишине, проверены
for k, l in enumerate(L):
    y = x[int(C[k] * sr):int(C[k + 1] * sr)]; z = np.nonzero(np.abs(y) > .012)[0]; o = max(0, z[0] - 480); y = y[o:z[-1] + 1500].copy(); y[:200] *= np.linspace(0, 1, 200); y[-800:] *= np.linspace(1, 0, 800); y /= np.abs(y).max() / .9; sf.write(f"vo/{l['id']}.wav", y, sr); D[l['id']] = round(len(y) / sr, 3)
    t = tok(l['text']); w = W[st[k]:st[k + 1] if k + 1 < len(L) else None]; off = C[k] + o / sr
    if len(w) == len(t): O[l['id']] = [[a, round(max(0, b[1] - off), 2)] for a, b in zip(t, w)]
    else:
        q = np.array([np.sqrt((y[i:i+n]**2).mean()) for i in range(0, len(y) - n, n)]); v = np.nonzero(q > .05 * q.max())[0]; c = np.cumsum([0] + [len(a) + 1 for a in t]); O[l['id']] = [[a, round(float(v[int(c[i] / c[-1] * (len(v) - 1))]) / 100, 2)] for i, a in enumerate(t)]; print('по длине:', l['id'])
    O[l['id']][0][1] = min(O[l['id']][0][1], .05)
# реплики героев: файл, от, до, обработка
KID = 'asetrate=28800,aresample=24000,atempo=0.8667,rubberband=pitch=0.875:formant=preserved,highpass=f=90'; MON = 'asetrate=18240,aresample=24000,atempo=1.12,aecho=0.8:0.7:70|160|290:0.4|0.28|0.18'
HR = dict(s1=('bor', 0, 1.95, 'highpass=f=80', 'Я очень сильный!'), k2=('bor', 1.95, 9, 'highpass=f=80', 'Я стена!'), s2=('zoy', 0, 1.95, 'highpass=f=80', 'Меня здесь нет!'), k1=('zoy', 2.9, 9, 'highpass=f=80', 'Я ракета!'), s3=('dir', 0, 9, 'highpass=f=80', 'А мне… всего двадцать лет!'), t1=('tim', 0, 2.95, 'highpass=f=80', 'Эх… Я уроки не сделал.'), t2=('tim', 2.95, 9, 'highpass=f=80', 'Э-э… Мам! Я дома! Уроки делаю!'), m1=('mam', 0, 4.2, 'highpass=f=80', 'Тим! А ты где?!'), m2=('mam', 4.2, 12, 'highpass=f=80', 'А почему… тебя показывают по телевизору?!')); LP = {}; mm = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=4)
for k, (f, a, b, af, tx) in HR.items():
    y, sr = sf.read(f'vo/raw_{f}.wav'); y = y[int(a * sr):int(b * sr)]; y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', '24000', '-ac', '1', '-i', '-', '-af', af, '-ar', '24000', '-f', 'f32le', '-'], input=y.astype('f4').tobytes(), capture_output=True).stdout, 'f4').astype(float); e = np.array([np.sqrt((y[i:i+240]**2).mean()) for i in range(0, len(y) - 240, 240)]); on = np.nonzero(e > .03 * e.max())[0]; o = []; p = on[0]
    for i, j in zip(on, list(on[1:]) + [None]):   # паузы длиннее 0,28 с сжимаем
        if j is None or j - i > 45: o.append(y[max(0, p * 240 - 480):i * 240 + 2600]); p = j
    y = np.concatenate(o); y = np.concatenate([y, np.zeros(480)]); y[:200] *= np.linspace(0, 1, 200); y[-1200:] *= np.linspace(1, 0, 1200); y /= np.abs(y).max() / .9; sf.write(f'vo/{k}.wav', y, 24000); D[k] = round(len(y) / 24000, 3); g = mm.transcribe(f'vo/{k}.wav', language='ru', word_timestamps=True)[0]; w = [q for z in g for q in z.words]; t = tok(tx); print(k, D[k], ' '.join(q.word.strip() for q in w))
    if len(w) == len(t): O[k] = [[q, round(float(v.start), 2)] for q, v in zip(t, w)]
    else: e = np.array([np.sqrt((y[i:i+240]**2).mean()) for i in range(0, len(y) - 240, 240)]); v = np.nonzero(e > .05 * e.max())[0]; c = np.cumsum([0] + [len(q) + 1 for q in t]); O[k] = [[q, round(float(v[int(c[i] / c[-1] * (len(v) - 1))]) / 100, 2)] for i, q in enumerate(t)]
    LP[k] = [round(float(v), 3) for v in np.clip(np.array([np.sqrt((y[i*800:i*800+1200]**2).mean()) for i in range(len(y) // 800)]) / (np.sqrt((y**2).mean()) * 1.9), 0, 1)]
json.dump(LP, open('vo/lips.json', 'w'))
json.dump(D, open('vo/dur.json', 'w')); json.dump(O, open('vo/words.json', 'w'), ensure_ascii=False); print(D); print(json.dumps(O, ensure_ascii=False))
