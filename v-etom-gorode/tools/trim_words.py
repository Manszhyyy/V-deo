"""Trim each line (vo/raw_dm, the Dmitry voice) and write word timings for captions (vo/words.json); a leading style prompt, if any, is cut at «начале»."""
import json, os, re, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); VO = os.path.join(HERE, 'vo')
m = WhisperModel('medium', compute_type='int8'); L = json.load(open(os.path.join(VO, 'lines.json'), encoding='utf-8')); WORDS = {}; DUR = {}
for l in L:
    x, sr = sf.read(os.path.join(VO, 'raw_dm', l['id'] + '.wav'), dtype='float32')
    seg, _ = m.transcribe(os.path.join(VO, 'raw_dm', l['id'] + '.wav'), language='ru', word_timestamps=True); ws = [w for s in seg for w in s.words]
    k = max([i for i, w in enumerate(ws) if 'начал' in w.word.lower()] or [-1])
    cut = ws[k].end + .05 if k >= 0 else 0; rest = ws[k + 1:]
    if rest: cut = max(cut, rest[0].start - .12)
    y = x[int(cut * sr):]; a = np.where(np.abs(y) > .02)[0]; y = y[max(0, a[0] - 300): a[-1] + 2400]; lead = max(0, a[0] - 300) / sr
    sf.write(os.path.join(VO, l['id'] + '.wav'), y, sr); DUR[l['id']] = round(len(y) / sr, 3)
    toks = l['text'].split(); off = cut + lead
    if len(rest) == len(toks): WORDS[l['id']] = [{'w': t, 's': round(w.start - off, 3), 'e': round(w.end - off, 3)} for t, w in zip(toks, rest)]
    else:
        d = len(y) / sr; WORDS[l['id']] = [{'w': t, 's': round(d * i / len(toks), 3), 'e': round(d * (i + 1) / len(toks), 3)} for i, t in enumerate(toks)]
    print(l['id'], DUR[l['id']], len(rest), len(toks), ' '.join(w.word for w in rest))
json.dump(DUR, open(os.path.join(VO, 'dur.json'), 'w'), indent=1); json.dump(WORDS, open(os.path.join(VO, 'words.json'), 'w'), ensure_ascii=False, indent=0)
print('total', round(sum(DUR.values()), 1))
