"""Нарезка озвучки по словам: vo/raw_*.wav → vo/<id>.wav, dur.json, words.json, lips.json. Инструкция, прочитанная вслух, отбрасывается."""
import json, re, difflib, subprocess, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
L = dict(n=[('v01', 'Красные банки: кто нападает! Синие: кто тебя спасёт!'), ('v02', 'Нападает Тифон! У него сто змей.'), ('v03', 'Спасает Кратос! Не из игры, а из древнего мифа. Бог силы.'), ('v04', 'Ты нашёл в песке старый ключ. И сунул в карман.'), ('v05', 'А это ключ от тюрьмы, где сидят братья Тифона!'), ('v06', 'Ночь. Кто-то шипит под кроватью. Шанс выжить: десять процентов.'), ('v07', 'Стену пробивает Кратос! Удар!'), ('v08', 'Тифон даже не моргнул.'), ('v09', 'Десять змей! Тридцать! Сто! Кратос упал.'), ('v10', 'Змеи тянутся к тебе. Шанс выжить: один.'), ('v11', 'И ты сам отдал ему ключ.'), ('v12', 'Тифон обнял братьев и ушёл домой. Шанс выжить: сто!'), ('v13', 'А утром в кармане лежал второй ключ.')],
         t=[('t1', 'Отдай ключ!'), ('t2', 'Спасибо, малыш.')], m=[('m1', 'Тебе просто нужны братья?')])
BND = dict(v06=(2925, 3030))   # граница вручную, сотые доли секунды
AF = dict(n='asetrate=24000*1.05,aresample=24000,atempo=1.10,highpass=f=70', t='asetrate=24000*.86,aresample=24000,atempo=1.25,highpass=f=40', m='asetrate=24000*1.10,aresample=24000,atempo=1.02,highpass=f=90')
m = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=4); FIX = {'тефон': 'тифон', 'тефона': 'тифона', 'кратас': 'кратос', 'кратес': 'кратос', 'кратус': 'кратос', 'синее': 'синие', '100': 'сто', '10': 'десять', '30': 'тридцать', '1': 'один', 'омнил': 'обнял'}; nr = lambda s: (lambda x: FIX.get(x, x))(re.sub(r'\W', '', s.lower().replace('ё', 'е'))); D = {}; O = {}; LP = {}
for f, ls in L.items():
    x, sr = sf.read(f'vo/raw_{f}.wav'); w = [q for z in m.transcribe(f'vo/raw_{f}.wav', language='ru', word_timestamps=True)[0] for q in z.words]; w = [q for q in w if nr(q.word)]
    T = [(i, t) for i, (_, tx) in enumerate(ls) for t in tx.split()]; A = [None] * len(T); B = [None] * len(T)
    for op in difflib.SequenceMatcher(None, [nr(t) for _, t in T], [nr(q.word) for q in w], autojunk=False).get_matching_blocks():
        for k in range(op.size): A[op.a + k] = float(w[op.b + k].start); B[op.a + k] = float(w[op.b + k].end)
    print(' '.join(f'{r.word.strip()}[{r.start:.2f}-{r.end:.2f}]' for r in w)[-1500:]) if f == 'n' else None; print(f, 'найдено слов', sum(a is not None for a in A), 'из', len(A)); n = sr // 100; e = np.array([np.sqrt((x[i:i + n] ** 2).mean()) for i in range(0, len(x) - n, n)]); q = lambda a, b: (a + int(np.argmin(np.convolve(e[a:b], np.ones(8) / 8, 'same')))) if b > a else a
    F = [min((a for (i, _), a in zip(T, A) if i == j and a is not None), default=None) for j in range(len(ls))]; G = [max((b for (i, _), b in zip(T, B) if i == j and b is not None), default=None) for j in range(len(ls))]; ed = [max(0, int((F[0] - .45) * 100))] + [q(int((F[j + 1] - .38) * 100), int((F[j + 1] + .10) * 100)) for j in range(len(ls) - 1)] + [len(e)]
    for j, (k, _) in enumerate(ls):
        if k in BND: ed[j + 1] = q(*BND[k])
    ed[0] = q(ed[0], int((F[0] + .08) * 100))
    for j, (k, tx) in enumerate(ls):
        y = x[ed[j] * n:ed[j + 1] * n]; ee = e[ed[j]:ed[j + 1]]; on = np.nonzero(ee > .025 * ee.max())[0]; o = []; p = on[0]; keep = 20
        for a, b in zip(on, list(on[1:]) + [None]):
            if b is None or b - a > keep: o.append(y[max(0, p * n - n * 4):a * n + n * 9]); p = b
        y = np.concatenate(o); y = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', AF[f], '-ar', str(sr), '-f', 'f32le', '-'], input=y.astype('f4').tobytes(), capture_output=True).stdout, 'f4').astype(float).copy(); y[:200] *= np.linspace(0, 1, 200); y[-900:] *= np.linspace(1, 0, 900); y /= np.abs(y).max() / .9; sf.write(f'vo/{k}.wav', y, sr); D[k] = round(len(y) / sr, 3)
        v = [r for z in m.transcribe(f'vo/{k}.wav', language='ru', word_timestamps=True)[0] for r in z.words]; t = tx.split(); U = [None] * len(t)
        for op in difflib.SequenceMatcher(None, [nr(r) for r in t], [nr(r.word) for r in v], autojunk=False).get_matching_blocks():
            for i in range(op.size): U[op.a + i] = float(v[op.b + i].start)
        U[0] = U[0] or 0.; g = [i for i in range(len(t)) if U[i] is not None] + [len(t)]; U.append(D[k])
        for a, b in zip(g, g[1:]):
            for i in range(a + 1, b): U[i] = U[a] + (U[b] - U[a]) * (i - a) / (b - a)
        O[k] = [[a, round(b, 2)] for a, b in zip(t, U)]; print(k, D[k], ' '.join(r.word.strip() for r in v)); s = sr // 30; r = np.array([np.sqrt((y[i * s:i * s + int(s * 1.5)] ** 2).mean()) for i in range(len(y) // s)]); LP[k] = [round(float(c), 2) for c in np.clip(r / (np.sqrt((y ** 2).mean()) * 1.9), 0, 1)]
json.dump(D, open('vo/dur.json', 'w')); json.dump(O, open('vo/words.json', 'w'), ensure_ascii=False); json.dump(LP, open('vo/lips.json', 'w')); print('всего', round(sum(D.values()), 1))
