"""Нарезка: рассказывает сам герой, молодой голос; сжатие и чёткость, паузы убраны. python cut.py"""
import json, re, difflib, subprocess, numpy as np, soundfile as sf
_s = open('../mif-3/strah.py').read().replace("open('zver.py')", "open('../mif-3/zver.py')"); exec(_s[:_s.index("wh = WhisperModel")])
L = {'g': [('v1', 'Прикинь, в моём городе вообще нет денег! Тут платят отжиманиями.'), ('v2', 'Чипсы стоят десять. Кроссовки пятьсот. А телефон десять тысяч!'), ('v3', 'Поэтому все богатые тут качки. Вот самый богатый. Он в дверь не пролезает!'), ('v4', 'А я могу только три.'), ('v5', 'И тут смотрю: телефон в кредит! Сейчас ноль, потом отожмёшься!'), ('v6', 'Ну я и взял.'), ('v7', 'А ночью стук в дверь.'), ('v8', 'Раз! Два! Три! Всё, я умер.'), ('v9', 'И тут с кухни выходит мама.'), ('v10', 'И она отжалась за меня! На одном пальце!')],
     'k': [('k1', 'Должок! Десять тысяч. Ложись.'), ('k2', 'Осталось девять тысяч девятьсот девяносто семь.'), ('k3', 'А можно автограф?')], 'm': [('m1', 'Кто тут обижает моего сына?'), ('m2', 'А теперь ты должен мне. Десять тысяч тарелок!')]}
wh = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=4); nr = lambda s: {'1': 'один', 'зев': 'зевс', 'виндига': 'вендиго', 'виндиго': 'вендиго', 'лайарана': 'йорона', 'лайорана': 'йорона', 'минатавр': 'минотавр', '1000': 'тысяча'}.get(re.sub(r'\W', '', s.lower().replace('ё', 'е')), re.sub(r'\W', '', s.lower().replace('ё', 'е'))); D = {}; W = {}; LP = {}
for f, ls in L.items():
    x, sr = sf.read(f'vo/raw_{f}.wav'); w = [q for z in wh.transcribe(f'vo/raw_{f}.wav', language='ru', word_timestamps=True)[0] for q in z.words if nr(q.word)]; T = [(i, t) for i, (_, tx) in enumerate(ls) for t in tx.split()]; A_ = [None] * len(T); B_ = [None] * len(T)
    for op in difflib.SequenceMatcher(None, [nr(t) for _, t in T], [nr(q.word) for q in w], autojunk=False).get_matching_blocks():
        for k in range(op.size): A_[op.a + k] = float(w[op.b + k].start); B_[op.a + k] = float(w[op.b + k].end)
    print(f, sum(a is not None for a in A_), 'из', len(A_)); n = sr // 100; e = np.array([np.sqrt((x[i:i + n] ** 2).mean()) for i in range(0, len(x) - n, n)]); sm = np.convolve(e, np.ones(12) / 12, 'same')
    F = [min(a for (i, _), a in zip(T, A_) if i == j and a is not None) for j in range(len(ls))]; G = [max(b for (i, _), b in zip(T, B_) if i == j and b is not None) for j in range(len(ls))]
    ed = [max(0, int((F[0] - .25) * 100))] + [(lambda a, b: a + int(np.argmin(sm[a:b])))(int((max(G[j], F[j + 1] - 1.2) - .05) * 100), int((F[j + 1] + .12) * 100)) for j in range(len(ls) - 1)] + [len(e)]
    for j, (k, tx) in enumerate(ls):
        y = x[ed[j] * n:ed[j + 1] * n]
        y = trim(y, .13); y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', (({'g': 'atempo=1.18,', 'k': 'asetrate=24000*.88,aresample=24000,atempo=1.22,', 'm': 'atempo=1.12,'}[f]) + 'highpass=f=85,equalizer=f=250:t=q:w=1:g=-1.5,equalizer=f=3500:t=q:w=1:g=3,equalizer=f=9000:t=q:w=1:g=2,acompressor=threshold=0.10:ratio=3:attack=6:release=110:makeup=1.8'), '-ar', str(sr), '-f', 'f32le', '-'], input=y.astype('f4').tobytes(), capture_output=True).stdout, 'f4').astype(float).copy(); y[-900:] *= np.linspace(1, 0, 900); y /= np.abs(y).max() / .9
        sf.write(f'vo/{k}.wav', y, sr); D[k] = round(len(y) / sr, 3); v = [q for z in wh.transcribe(f'vo/{k}.wav', language='ru', word_timestamps=True)[0] for q in z.words]; t = tx.split(); U = [None] * len(t)
        for op in difflib.SequenceMatcher(None, [nr(q) for q in t], [nr(q.word) for q in v], autojunk=False).get_matching_blocks():
            for i in range(op.size): U[op.a + i] = float(v[op.b + i].start)
        U[0] = 0.; U.append(D[k]); g = [i for i, u in enumerate(U) if u is not None]
        for a, b in zip(g, g[1:]):
            for i in range(a + 1, b): U[i] = U[a] + (U[b] - U[a]) * (i - a) / (b - a)
        W[k] = [[a, round(b, 2)] for a, b in zip(t, U)]; r_ = sr // 30; q_ = np.array([np.sqrt((y[i * r_:i * r_ + int(r_ * 1.5)] ** 2).mean()) for i in range(len(y) // r_)]); LP[k] = [round(float(c), 2) for c in np.clip(q_ / (np.sqrt((y ** 2).mean()) * 1.9), 0, 1)]; print(k, D[k], ' '.join(q.word.strip() for q in v), [b for _, b in W[k]])
json.dump(D, open('vo/dur.json', 'w')); json.dump(W, open('vo/words.json', 'w'), ensure_ascii=False); json.dump(LP, open('vo/lips.json', 'w')); print('всего', round(sum(D.values()), 1))
