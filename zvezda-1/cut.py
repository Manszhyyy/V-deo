"""Нарезка голосов по проверенным границам: vo/raw_*.wav → vo/<id>.wav, dur.json, words.json, lips.json"""
import json, re, difflib, subprocess, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
_y, _r = sf.read('vo/raw_n.wav'); _q = [np.abs(_y[int(t * _r):int((t + .06) * _r)]).mean() for t in np.arange(33.2, 33.85, .01)]; VAL = 33.23 + .01 * int(np.argmin(_q)); print('стык', VAL)
F = dict(v01=('n', 7.95, 12.40, 'Красная рулетка выбирает того, кто нападает. Синяя — того, кто тебя спасёт.'), v02=('n', 12.95, 15.10, 'Нападает… Звездоед!'), v03=('n', 15.60, 17.98, 'А защищает… Громобой!'), v04=('n', 18.45, 22.02, 'Звездоед ест звёзды. Сегодня он пришёл за нашим солнцем.'), v05=('n', 22.38, 25.14, 'Свет погас. У Земли осталась одна минута.'), v06=('n', 25.30, 26.94, 'Громобой бьёт первым!'), v07=('n', 27.28, 30.48, 'Он ест молнии! Чем сильнее удар, тем он больше!'), v08=('n', 30.98, VAL, 'И тогда Громобой опускает руки.'), v09=('n', VAL, 37.82, 'Сто тысяч молний сразу! Звездоед лопнул от жадности.'), v10=('n', 38.20, 42.25, 'Солнце вернулось. А Громобой отдал всё и стал камнем.'), v11=('n', 42.58, 44.45, 'Но ночью камень моргнул.'),
         z1=('z', .20, 7.80, 'Какое маленькое солнце. На один укус.'), z2=('z', 12.85, 20.0, 'Вкусно! Ещё! Дай ещё!'), g1=('g', .05, 6.0, 'Голодный? Тогда ешь. Ешь всё.'))
AF = lambda k: 'asetrate=24000*1.05,aresample=24000,atempo=1.07,highpass=f=70' if k[0] == 'v' else 'asetrate=24000*.88,aresample=24000,atempo=1.42,highpass=f=45' if k[0] == 'z' else 'asetrate=24000*.94,aresample=24000,atempo=1.15,highpass=f=50'
m = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=4); nr = lambda s: re.sub(r'\W', '', s.lower().replace('ё', 'е')); D = {}; O = {}; LP = {}; RAW = {}
for k, (f, a, b, tx) in F.items():
    if f not in RAW: RAW[f] = sf.read(f'vo/raw_{f}.wav')
    x, sr = RAW[f]; y = x[int(a * sr):int(b * sr)]; n = sr // 100; e = np.array([np.sqrt((y[i:i + n] ** 2).mean()) for i in range(0, len(y) - n, n)]); on = np.nonzero(e > .02 * e.max())[0]; o = []; p = on[0]; keep = 24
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
