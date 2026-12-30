"""Страшный рассказчик для красной стороны: python strah.py (после cut.py и zver.py). v01 = страшное «Кто нападает?» + обычное «Синие: кто тебя спасёт!», v02 целиком страшный."""
import json, re, difflib, numpy as np, soundfile as sf
src = open('zver.py').read(); exec(src[:src.index("D = json.load(open('vo/dur.json'))")])
def strah(x, tempo):
    x = trim(x, .22); x /= np.abs(x).max(); a, b = sh(x, .90, tempo), sh(x, .66, tempo); n = min(len(a), len(b)); a, b = a[:n], b[:n]; e = env(a, .03); e /= e.max(); t = np.arange(n) / SR
    y = 1.2 * a + .42 * lp(np.roll(b, int(.012 * SR)), 900) + .40 * np.sin(2 * np.pi * 48 * t) * e + .14 * bp(np.tanh(5 * a), 90, 3000); y = np.tanh(1.4 * hp(y, 40)); y = y + .5 * bp(y, 1000, 3200); m = int(1.2 * SR); ir = r.standard_normal(m) * np.exp(-np.arange(m) / SR * 4.5); ir = lp(ir, 2600); ir /= np.sqrt((ir ** 2).sum()); y = np.concatenate([y, np.zeros(int(.30 * SR))]); y = y + .17 * fftconvolve(y, ir)[:len(y)]; y[-int(.25 * SR):] *= np.linspace(1, 0, int(.25 * SR)); return y / np.abs(y).max() * .92
wh = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=4); nr = lambda s: {'тефон': 'тифон', '100': 'сто'}.get(re.sub(r'\W', '', s.lower()), re.sub(r'\W', '', s.lower()))
def slova(y, tx):
    sf.write('out/tmp.wav', y, SR); v = [q for z in wh.transcribe('out/tmp.wav', language='ru', word_timestamps=True)[0] for q in z.words]; t = tx.split(); U = [None] * len(t); print('  слышно:', ' '.join(q.word.strip() for q in v))
    for op in difflib.SequenceMatcher(None, [nr(q) for q in t], [nr(q.word) for q in v], autojunk=False).get_matching_blocks():
        for i in range(op.size): U[op.a + i] = float(v[op.b + i].start)
    U[0] = 0.; U.append(len(y) / SR); g = [i for i, u in enumerate(U) if u is not None]
    for a, b in zip(g, g[1:]):
        for i in range(a + 1, b): U[i] = U[a] + (U[b] - U[a]) * (i - a) / (b - a)
    return [[a, round(b, 2)] for a, b in zip(t, U)]
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json')); LP = json.load(open('vo/lips.json')); O = 'out/v01_obych.wav'
import os, shutil
if not os.path.exists(O): shutil.copy('vo/v01.wav', O); json.dump(W['v01'], open('out/v01_obych.json', 'w'), ensure_ascii=False)
o, sr = sf.read(O); w = json.load(open('out/v01_obych.json')); c = w[4][1]; e_ = env(o); k0 = int((c - .16) * sr); k0 += int(np.argmin(e_[k0:int((c + .04) * sr)])); tail = o[k0:]; rms = lambda x: np.sqrt((x[np.abs(x) > .05] ** 2).mean())
s1 = strah(sf.read('vo/raw_s1.wav')[0], 1.10); s2 = strah(sf.read('vo/raw_s2.wav')[0], 1.10); s1 *= min(1.1, rms(tail) / rms(s1)); y = np.concatenate([s1, tail]); off = len(s1) / SR - k0 / sr
W['v01'] = slova(s1, 'Кто нападает?') + [[a, round(b + off, 2)] for a, b in w[4:]]; W['v02'] = slova(s2, 'Нападает… Тифон! У него сто змей.')
for k, x in (('v01', y), ('v02', s2)): sf.write(f'vo/{k}.wav', x, SR); D[k] = round(len(x) / SR, 3); print(k, D[k], W[k])
json.dump(D, open('vo/dur.json', 'w')); json.dump(W, open('vo/words.json', 'w'), ensure_ascii=False)
