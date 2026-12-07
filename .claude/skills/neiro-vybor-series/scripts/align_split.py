# align_split.py DIR : cut DIR/vo/all.wav into its lines by aligning Whisper's words to the whole expected text (difflib), cutting in the gap before each line's first word
import json, re, sys, difflib, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
D = sys.argv[1]; L = json.load(open(f'{D}/vo/lines.json')); x, sr = sf.read(f'{D}/vo/all.wav'); x = x.mean(1) if x.ndim > 1 else x
NUM = {'1':'один','2':'два','3':'три','5':'пять','6':'шесть','9':'девять','10':'десять','12':'двенадцать','15':'пятнадцать','19':'девятнадцать','40':'сорок','200':'двести','1000':'тысяча','3000':'три','50000':'пятьдесят','20':'двадцать','4':'четыре','180':'сто','192':'сто','60':'шестьдесят','2':'два'}
FIX = {'enter': 'enter', 'ентер': 'enter', 'энтер': 'enter', 'комод': 'комод', 'камод': 'комод', 'коммода': 'комода', 'хоген': 'хаген', 'гаген': 'хаген', 'хагин': 'хаген', 'colosseum': 'колизей', 'коллизей': 'колизей', 'колизе': 'колизей', 'centurion': 'центурион'}
def norm(w):
    w = re.sub(r'[^а-яёa-z0-9]', '', w.lower().replace('ё', 'е')).replace('мм', 'м').replace('сс', 'с'); w = NUM.get(w, w); return FIX.get(w, w)
m = WhisperModel('medium', device='cpu', compute_type='int8', cpu_threads=4)
import soxr; segs, _ = m.transcribe(soxr.resample(x, sr, 16000).astype(np.float32), language='ru', word_timestamps=True)
R = [(norm(w.word), w.start, w.end) for s in segs for w in s.words]; R = [r for r in R if r[0]]
E = []; first = []
for li, l in enumerate(L):
    toks = [norm(t) for t in l.get('say', l['text']).split() if norm(t)]; first.append(len(E)); E += [(t, li) for t in toks]
sm = difflib.SequenceMatcher(None, [e[0][:4] for e in E], [r[0][:4] for r in R], autojunk=False); mp = {}
for a, b, n in sm.get_matching_blocks():
    for k in range(n): mp[a + k] = b + k
cuts = [0]
for li in range(1, len(L)):
    i = first[li]; j = None
    for d in range(0, 4):                      # the line's first word, or one of the next ones if it was not matched
        if i + d in mp and E[i + d][1] == li: j = mp[i + d] - d; break
    if j is None: print('!! no anchor for', L[li]['id']); cuts.append(cuts[-1]); continue
    j = max(1, min(j, len(R) - 1)); t = (R[j - 1][2] + R[j][1]) / 2 if R[j][1] - R[j - 1][2] < .6 else R[j][1] - .1
    cuts.append(int(t * sr))
cuts.append(len(x)); dur = {}
for l, a, b in zip(L, cuts, cuts[1:]):
    y = x[a:b]; h = int(.01 * sr); e = np.array([np.sqrt((y[k:k + h] ** 2).mean()) for k in range(0, max(1, len(y) - h), h)]) if len(y) > h else np.array([0])
    on = np.nonzero(e > .012 * (e.max() + 1e-9))[0]
    if len(on): y = y[max(0, on[0] * h - int(.07 * sr)): min(len(y), on[-1] * h + int(.12 * sr))]
    sf.write(f"{D}/vo/{l['id']}.wav", y, sr); dur[l['id']] = round(len(y) / sr, 2)
print(dur)
