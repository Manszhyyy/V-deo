# words_lang.py LANG VODIR : word start times for captions (a copy of the series words2d.py with the language and folder as arguments)
import json, re, sys, soundfile as sf
from faster_whisper import WhisperModel
LANG, VD = sys.argv[1], sys.argv[2]; SPLIT = set()
m = WhisperModel('medium', device='cpu', compute_type='int8', cpu_threads=4)
L = json.load(open(f'{VD}/lines.json')); out = {}; dur = {}
for l in L:
    f = f"{VD}/{l['id']}.wav"; x, sr = sf.read(f); dur[l['id']] = round(len(x) / sr, 3)
    segs, _ = m.transcribe(f, language=LANG, word_timestamps=True)
    ex = []
    for s in segs:
        for w in s.words:
            t = w.word.strip()
            if not re.search(r'\w', t) or (t.startswith('-') and ex): continue
            ex.append((t, round(float(w.start), 2)))
            if re.sub(r'\W', '', t) in SPLIT: ex.append(('_', round((float(w.start) + float(w.end)) / 2, 2)))
    toks = [t for t in l['text'].split() if re.search(r'\w', t)]
    print(l['id'], len(ex), len(toks), '|', ' '.join(w for w, _ in ex))
    out[l['id']] = [[t, ex[i][1] if len(ex) == len(toks) else ex[min(len(ex) - 1, round(i * len(ex) / len(toks)))][1]] for i, t in enumerate(toks)]
json.dump(out, open(f'{VD}/words.json', 'w'), ensure_ascii=False); json.dump(dur, open(f'{VD}/dur.json', 'w'), indent=1); print(dur)
