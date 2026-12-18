"""Split vo/raw/all.wav (one TTS request, all lines) into vo/<id>.wav by Whisper word times: each line starts at its first word,
found in order; cuts sit in the pauses. Also writes vo/dur.json and vo/words.json (on-screen words with times)."""
import json, os, re, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); VO = os.path.join(HERE, 'vo')
L = json.load(open(os.path.join(VO, 'lines.json'), encoding='utf-8'))
SEP = [l for l in L if os.path.exists(os.path.join(VO, 'raw', l['id'] + '.wav'))]   # lines voiced on their own (the long take skipped them)
L = [l for l in L if l not in SEP]
x, sr = sf.read(os.path.join(VO, 'raw', 'all.wav'), dtype='float32')
m = WhisperModel('medium', compute_type='int8'); seg, _ = m.transcribe(os.path.join(VO, 'raw', 'all.wav'), language='ru', word_timestamps=True)
ws = [w for s in seg for w in s.words]; norm = lambda s: re.sub(r'[^а-яёa-z0-9]', '', s.lower())
print(' '.join(w.word for w in ws))
starts = []; k = 0
for l in L:
    first = norm(l['say'].split()[0])
    while k < len(ws) and not norm(ws[k].word).startswith(first[:4]): k += 1
    starts.append(k); k += 1
DUR, WORDS = {}, {}
for i, l in enumerate(L):
    a = ws[starts[i]].start - .08; nxt = starts[i + 1] if i + 1 < len(L) else len(ws); last = ws[nxt - 1]
    b = last.end + .12 if i + 1 == len(L) else min(last.end + .15, (last.end + ws[nxt].start) / 2)
    y = x[int(max(0, a) * sr): int(b * sr)]; f = int(.01 * sr); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
    sf.write(os.path.join(VO, l['id'] + '.wav'), y, sr); DUR[l['id']] = round(len(y) / sr, 3)
    toks = l['text'].split(); spoken = ws[starts[i]:nxt]
    WORDS[l['id']] = [{'w': t, 's': round(spoken[min(len(spoken) - 1, int(j * len(spoken) / len(toks)))].start - a, 3)} for j, t in enumerate(toks)]
    print(l['id'], DUR[l['id']], ' '.join(w.word for w in spoken))
for l in SEP:
    y, _ = sf.read(os.path.join(VO, 'raw', l['id'] + '.wav'), dtype='float32'); a = np.where(np.abs(y) > .02)[0]; y = y[max(0, a[0] - 600): a[-1] + 2400]
    sf.write(os.path.join(VO, l['id'] + '.wav'), y, sr); DUR[l['id']] = round(len(y) / sr, 3); toks = l['text'].split()
    WORDS[l['id']] = [{'w': t, 's': round(DUR[l['id']] * j / len(toks), 3)} for j, t in enumerate(toks)]
json.dump(DUR, open(os.path.join(VO, 'dur.json'), 'w'), indent=1); json.dump(WORDS, open(os.path.join(VO, 'words.json'), 'w'), ensure_ascii=False, indent=0)
print('total', round(sum(DUR.values()), 1))
