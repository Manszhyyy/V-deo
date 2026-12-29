"""Нарезка голосов по проверенным границам: vo/raw_*.wav → vo/<id>.wav, dur.json, words.json, lips.json"""
import json, re, difflib, subprocess, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
F = dict(v01=('a', 10.0, 13.6, 'В этом городе нельзя смотреть вверх. Вообще никогда.'), v02=('a', 14.1, 18.35, 'Все ходят и смотрят на свои ботинки. Соседей я знаю только по шнуркам.'), v03=('a', 18.7, 21.85, 'Учительница говорит: небо синее. Наверное.'), v04=('a', 22.3, 25.8, 'Дядя Витя один раз посмотрел. Теперь он живёт под кроватью.'), v05=('a', 26.1, 29.8, 'Мэр сказал: если увидишь, что там наверху, оно увидит тебя.'), v06=('a', 30.0, 31.65, 'А вчера у меня улетел шарик.'), v07=('a', 31.95, 33.2, 'Сто рублей, между прочим.'), v08=('a', 33.5, 34.45, 'Я посмотрел.'), v09=('a', 34.75, 37.6, 'А там лицо. Огромное. На всё небо.'), v10=('a', 37.95, 39.4, 'И оно держит мой шарик.'), v11=('a', 39.8, 43.15, 'У него моя причёска. Моя куртка. И мой прыщ.'), v12=('a', 43.45, 46.0, 'Я поднял руку. И он поднял руку.'), v13=('a', 46.35, 47.8, 'Я шепчу: ты кто?'), g1=('a', 48.15, 50.05, 'Тихо. Не смотри вверх.'), g2=('a', 50.6, 51.95, 'За мной тоже кто-то смотрит.'), v14=('a', 52.3, 54.7, 'А теперь ты. Только не смотри вверх.'))
AF = lambda k: 'asetrate=24000*0.80,aresample=24000,aecho=0.9:0.5:120|260:0.20|0.10' if k[0] == 'g' else 'asetrate=24000*1.12,aresample=24000,atempo=1.05,highpass=f=90'   # рассказчик выше и быстрее, великан — тот же голос вниз
m = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=4); nr = lambda s: re.sub(r'\W', '', s.lower().replace('ё', 'е')); D = {}; O = {}; LP = {}; RAW = {}
for k, (f, a, b, tx) in F.items():
    if f not in RAW: RAW[f] = sf.read(f'vo/raw_{f}.wav')
    x, sr = RAW[f]; y = x[int(a * sr):int(b * sr)]; n = sr // 100; e = np.array([np.sqrt((y[i:i + n] ** 2).mean()) for i in range(0, len(y) - n, n)]); on = np.nonzero(e > .02 * e.max())[0]; o = []; p = on[0]; keep = 20
    for i, j in zip(on, list(on[1:]) + [None]):
        if j is None or j - i > keep: o.append(y[max(0, p * n - n * 4):i * n + n * 10]); p = j
    y = np.concatenate(o); y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', AF(k), '-ar', str(sr), '-f', 'f32le', '-'], input=y.astype('f4').tobytes(), capture_output=True).stdout, 'f4').astype(float).copy(); y[:200] *= np.linspace(0, 1, 200); y[-1000:] *= np.linspace(1, 0, 1000); y /= np.abs(y).max() / .9; sf.write(f'vo/{k}.wav', y, sr); D[k] = round(len(y) / sr, 3)
    w = [q for z in m.transcribe(f'vo/{k}.wav', language='ru', word_timestamps=True)[0] for q in z.words]; t = [q for q in tx.split() if re.search(r'\w', q)]; T = [None] * len(t)
    for op in difflib.SequenceMatcher(None, [nr(q) for q in t], [nr(q.word) for q in w], autojunk=False).get_matching_blocks():
        for i in range(op.size): T[op.a + i] = float(w[op.b + i].start)
    T[0] = T[0] if T[0] is not None else 0.; g = [i for i in range(len(t)) if T[i] is not None] + [len(t)]; TT = T + [D[k]]
    for i, j in zip(g, g[1:]):
        for q in range(i + 1, j): TT[q] = TT[i] + (TT[j] - TT[i]) * (q - i) / (j - i)
    O[k] = [[a_, round(b_, 2)] for a_, b_ in zip(t, TT)]; print(k, D[k], ' '.join(q.word.strip() for q in w), '|', [b_ for _, b_ in O[k]])
    s = sr // 30; q = np.array([np.sqrt((y[i * s:i * s + int(s * 1.5)] ** 2).mean()) for i in range(len(y) // s)]); LP[k] = [round(float(v), 2) for v in np.clip(q / (np.sqrt((y ** 2).mean()) * 1.9), 0, 1)]
json.dump(D, open('vo/dur.json', 'w')); json.dump(O, open('vo/words.json', 'w'), ensure_ascii=False); json.dump(LP, open('vo/lips.json', 'w')); print('всего', round(sum(D.values()), 1))
