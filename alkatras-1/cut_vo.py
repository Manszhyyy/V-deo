"""Нарезка рассказа по паузам: куски между паузами распознаются и раскладываются по фразам vo/lines.json → vo/<id>.wav, dur.json, words.json"""
import soundfile as sf, numpy as np, json, re, difflib
from faster_whisper import WhisperModel
y, sr = sf.read('vo/raw.wav'); n = sr // 100; e = np.array([np.sqrt((y[i:i+n]**2).mean()) for i in range(0, len(y) - n, n)]); q = e < .02 * e.max(); i = 0; R = []
while i < len(q):
    if q[i]:
        j = i
        while j < len(q) and q[j]: j += 1
        if j - i >= 25: R.append((i / 100, j / 100))
        i = j
    else: i += 1
m = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=4); nrm = lambda s: re.sub(r'\W', '', s.lower().replace('ё', 'е')); W = []
for s in m.transcribe('vo/raw.wav', language='ru', word_timestamps=True)[0]: W += [(nrm(w.word), float(w.start), float(w.end)) for w in s.words]
L = json.load(open('vo/lines.json')); tok = lambda s: [w for w in s.split() if re.search(r'\w', w)]; P = [nrm(w) for l in L for w in tok(l['text'])]; A = {}
for o in difflib.SequenceMatcher(None, P, [w[0] for w in W], autojunk=False).get_matching_blocks():
    for k in range(o.size): A[o.a + k] = o.b + k
D = {}; O = {}; k = 0; mids = [(a + b) / 2 for a, b in R]
B = []
for l in L:
    t = tok(l['text']); f = next(z for z in range(k, k + len(t)) if z in A); est = W[A[f]][1] - .33 * (f - k); B.append(min(mids, key=lambda p: abs(p - est + .25)) if mids else est); k += len(t)
B[0], B[1] = 10.3, 14.97   # проверено на слух распознавания: дальше «Алькатрас»
B.append(len(y) / sr); k = 0
for i, l in enumerate(L):
    t = tok(l['text']); x = y[int(B[i] * sr):int(B[i + 1] * sr)]; z = np.nonzero(np.abs(x) > .012)[0]; o = max(0, z[0] - 480); x = x[o:z[-1] + 1500].copy(); x[:200] *= np.linspace(0, 1, 200); x[-800:] *= np.linspace(1, 0, 800); x /= np.abs(x).max() / .9; sf.write(f"vo/{l['id']}.wav", x, sr); off = B[i] + o / sr; dur = len(x) / sr; T = [None] * len(t)
    for j in range(len(t)):
        if k + j in A: T[j] = W[A[k + j]][1] - off
    T[0] = max(0, T[0] if T[0] is not None else 0) ; g = [j for j in range(len(t)) if T[j] is not None] + [len(t)]; TT = T + [dur]
    for a, b in zip(g, g[1:]):
        for j in range(a + 1, b): TT[j] = TT[a] + (TT[b] - TT[a]) * (j - a) / (b - a)
    O[l['id']] = [[w, round(min(max(0, v), dur), 2)] for w, v in zip(t, TT)]; D[l['id']] = round(dur, 3); k += len(t)
json.dump(D, open('vo/dur.json', 'w')); json.dump(O, open('vo/words.json', 'w'), ensure_ascii=False)
for l in L: print(l['id'], D[l['id']], ' '.join(s.text.strip() for s in m.transcribe(f"vo/{l['id']}.wav", language='ru', beam_size=2)[0]))
