"""vo/dur.json and vo/words.json ([word, start] per line, the text's own words with Whisper's times) for the captions."""
import json, os, re, soundfile as sf
from faster_whisper import WhisperModel
VO = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'vo')
L = json.load(open(f'{VO}/lines.json', encoding='utf-8')); m = WhisperModel('medium', compute_type='int8'); DUR, WD = {}, {}
for l in L:
    p = f"{VO}/{l['id']}.wav"; DUR[l['id']] = round(sf.info(p).duration, 2)
    seg, _ = m.transcribe(p, language='ru', word_timestamps=True); ws = [w for s in seg for w in s.words]
    toks = [t for t in l['text'].split() if re.search(r'[\wа-яё]', t, re.I)]
    WD[l['id']] = [[t, round(ws[min(len(ws) - 1, int(i * len(ws) / len(toks)))].start, 2) if ws else round(i * DUR[l['id']] / len(toks), 2)] for i, t in enumerate(toks)]
    print(l['id'], DUR[l['id']], ' '.join(w.word for w in ws))
json.dump(DUR, open(f'{VO}/dur.json', 'w'), indent=1); json.dump(WD, open(f'{VO}/words.json', 'w'), ensure_ascii=False)
