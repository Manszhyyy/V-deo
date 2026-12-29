"""Нарезка голосов по проверенным границам: vo/raw_*.wav → vo/<id>.wav, dur.json, words.json, lips.json"""
import json, re, difflib, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
F = dict(v01=('n1', 11.0, 15.9, 'В этом городе нельзя грустить! Загрустил — и город тонет!'), v02=('n1', 16.8, 21.65, 'Потому что наш город стоит на корабле. И держится он только на смехе!'), v03=('n1', 22.36, 28.0, 'Поэтому у нас всё весёлое. Двойка? Ура! Зуб выпал? Праздник!'), v04=('n1', 28.88, 33.3, 'А если кто-то ходит с грустным лицом, к нему едут клоуны!'), v05=('n1', 34.05, 37.95, 'И вот вчера… я уронил мороженое.'), v06=('n1', 38.6, 43.2, 'И корабль ушёл вниз! На целый этаж!'), v07=('n1', 43.85, 50.7, 'Мама меня щекотала. Дед шутил. Директор надел кастрюлю на голову. Ноль!'), v08=('n1', 51.3, 59.95, 'Вода уже по крышу! И тут рыба… выплюнула моё мороженое. Прямо капитану в лицо!'), v09=('n1', 60.62, 64.65, 'И я так засмеялся, что корабль взлетел!'), v10=('n1', 65.42, 70.7, 'Теперь мы живём в небе. Только есть одна проблема. Здесь нельзя чихать!'),
         h1=('h', 12.4, 15.75, 'Моё… мороженое…'), h2=('h', 16.28, 19.98, 'Ха-ха-ха! Ой, не могу!'), h3=('h', 21.78, 26.3, 'А… а… апчхи!'), k1=('k', 5.98, 9.1, 'Рассмешите его! Срочно! Мы же утонем!'))
m = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=4); nr = lambda s: re.sub(r'\W', '', s.lower().replace('ё', 'е')); D = {}; O = {}; LP = {}; RAW = {}
for k, (f, a, b, tx) in F.items():
    if f not in RAW: RAW[f] = sf.read(f'vo/raw_{f}.wav')
    x, sr = RAW[f]; y = x[int(a * sr):int(b * sr)]; n = sr // 100; e = np.array([np.sqrt((y[i:i + n] ** 2).mean()) for i in range(0, len(y) - n, n)]); on = np.nonzero(e > .02 * e.max())[0]; o = []; p = on[0]; keep = 34 if k[0] == 'v' else 60
    for i, j in zip(on, list(on[1:]) + [None]):
        if j is None or j - i > keep: o.append(y[max(0, p * n - n * 6):i * n + n * 12]); p = j
    y = np.concatenate(o); y = y.copy(); y[:200] *= np.linspace(0, 1, 200); y[-1000:] *= np.linspace(1, 0, 1000); y /= np.abs(y).max() / .9; sf.write(f'vo/{k}.wav', y, sr); D[k] = round(len(y) / sr, 3)
    w = [q for z in m.transcribe(f'vo/{k}.wav', language='ru', word_timestamps=True)[0] for q in z.words]; t = [q for q in tx.split() if re.search(r'\w', q)]; T = [None] * len(t)
    for op in difflib.SequenceMatcher(None, [nr(q) for q in t], [nr(q.word) for q in w], autojunk=False).get_matching_blocks():
        for i in range(op.size): T[op.a + i] = float(w[op.b + i].start)
    T[0] = T[0] if T[0] is not None else 0.; g = [i for i in range(len(t)) if T[i] is not None] + [len(t)]; TT = T + [D[k]]
    for i, j in zip(g, g[1:]):
        for q in range(i + 1, j): TT[q] = TT[i] + (TT[j] - TT[i]) * (q - i) / (j - i)
    O[k] = [[a_, round(b_, 2)] for a_, b_ in zip(t, TT)]; print(k, D[k], ' '.join(q.word.strip() for q in w), '|', [b_ for _, b_ in O[k]])
    s = sr // 30; q = np.array([np.sqrt((y[i * s:i * s + int(s * 1.5)] ** 2).mean()) for i in range(len(y) // s)]); LP[k] = [round(float(v), 2) for v in np.clip(q / (np.sqrt((y ** 2).mean()) * 1.9), 0, 1)]
json.dump(D, open('vo/dur.json', 'w')); json.dump(O, open('vo/words.json', 'w'), ensure_ascii=False); json.dump(LP, open('vo/lips.json', 'w')); print('всего', round(sum(D.values()), 1))
