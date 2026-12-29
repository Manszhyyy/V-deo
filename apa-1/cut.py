"""Нарезка голосов по проверенным границам: vo/raw_*.wav → vo/<id>.wav, dur.json, words.json, lips.json"""
import json, re, difflib, subprocess, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
F = dict(v01=('n', 9.70, 13.5, 'Красная рулетка выбирает твой кошмар. Синяя — твоего спасителя.'), v02=('n', 13.85, 16.95, 'Стоп. Рулетка сломалась! Выпали сразу пятеро!'), v03=('n', 17.14, 21.25, 'Дракула. Медуза. Кощей. Вий. И Жезтырнак.'), v04=('n', 21.65, 24.75, 'А спаситель один. И это… апа?!'), v05=('n', 25.2, 28.82, 'Новогодняя ночь. Ты дома. Шанс выжить — один процент.'), v06=('n', 29.12, 30.4, 'Первым влетает Дракула.'), v07=('n', 30.6, 34.25, 'Дракула съел три тарелки. И забыл, зачем пришёл. Минус один.'), v08=('n', 34.6, 37.2, 'Медуза. Один её взгляд — и ты камень.'), v09=('n', 37.58, 40.4, 'Платок надела. Змеи уснули. Минус два.'), v10=('n', 40.86, 43.12, 'Кощей Бессмертный. Кожа да кости.'), v11=('n', 43.48, 46.12, 'Через час он не мог встать из-за стола. Минус три.'), v12=('n', 46.46, 49.05, 'Вий! Только бы никто не поднял ему веки!'), v13=('n', 49.46, 51.3, 'И Вий уснул. Минус четыре.'), v14=('n', 51.54, 55.3, 'И последняя. Жезтырнак. Медные когти режут даже камень!'), v15=('n', 55.74, 58.82, 'Щёлк. Щёлк. Щёлк. Минус пять.'), v16=('n', 59.18, 62.82, 'Бьют куранты. Все за столом. Никто никого не ест.'), v17=('n', 63.18, 65.9, 'И тут апа медленно поворачивается к тебе.'), v18=('n', 66.36, 67.5, 'Вот теперь беги.'),
         a1=('p', .25, 2.75, 'Так! Обувь снимаем!'), a2=('p', 3.46, 8.5, 'Ойбай, какой бледный! На, бешбармак кушай!'), a3=('p', 9.26, 12.55, 'Это что у тебя на голове? А ну, платок надень!'), a4=('p', 13.26, 18.0, 'Худой какой! Тебя дома не кормят? Кушай, кушай!'), a5=('p', 19.2, 24.9, 'Не надо поднимать! Ребёнок устал. Спи, айналайын.'), a6=('p', 26.1, 30.25, 'Ойбай! Это что за ногти? А ну, дай руку!'), a7=('p', 31.28, 33.75, 'А ты почему не кушаешь?'), d1=('d', .25, 3.85, 'Я выпью твою кровь!'))
AF = lambda k: 'asetrate=24000*1.05,aresample=24000,atempo=1.07,highpass=f=70' if k[0] == 'v' else 'atempo=1.08,highpass=f=80'
m = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=4); nr = lambda s: re.sub(r'\W', '', s.lower().replace('ё', 'е')); D = {}; O = {}; LP = {}; RAW = {}
for k, (f, a, b, tx) in F.items():
    if f not in RAW: RAW[f] = sf.read(f'vo/raw_{f}.wav')
    x, sr = RAW[f]; y = x[int(a * sr):int(b * sr)]; n = sr // 100; e = np.array([np.sqrt((y[i:i + n] ** 2).mean()) for i in range(0, len(y) - n, n)]); on = np.nonzero(e > .02 * e.max())[0]; o = []; p = on[0]; keep = 24 if k[0] != 'p' else 34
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
