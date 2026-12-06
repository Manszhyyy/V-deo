"""Word timings for captions: Whisper (via Pollinations) with word timestamps -> vo/words.json, vo/dur.json; also prints what it heard."""
import json, re, subprocess, sys, soundfile as sf
L = json.load(open('vo/lines.json')); out = {}; dur = {}
for l in L:
    f = f"vo/{l['id']}.wav"; x, sr = sf.read(f); dur[l['id']] = round(len(x) / sr, 3)
    r = subprocess.run(['curl', '-s', 'https://gen.pollinations.ai/v1/audio/transcriptions', '-F', 'model=whisper-large-v3', '-F', 'language=ru', '-F', 'response_format=verbose_json',
                        '-F', 'timestamp_granularities[]=word', '-F', f'file=@{f}'], capture_output=True, text=True).stdout
    j = json.loads(r); ex = [(w['word'].strip(), round(float(w['start']), 2)) for w in j.get('words', []) if re.search(r'\w', w['word'])]
    toks = [t for t in l['text'].split() if re.search(r'\w', t)]
    if len(ex) > len(toks): ex = ex[:len(toks)]
    print(l['id'], len(ex), len(toks), '|', j.get('text', '').strip())
    if not ex: ex = [(t, round(i * dur[l['id']] / len(toks), 2)) for i, t in enumerate(toks)]
    out[l['id']] = [[t, ex[i][1] if len(ex) == len(toks) else ex[min(len(ex) - 1, round(i * len(ex) / len(toks)))][1]] for i, t in enumerate(toks)]
json.dump(out, open('vo/words.json', 'w'), ensure_ascii=False); json.dump(dur, open('vo/dur.json', 'w'), indent=1); print(dur)
