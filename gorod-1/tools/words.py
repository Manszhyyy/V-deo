"""Whisper по vo/raw.wav -> out/raw_words.json и печать слов (для проверки и нарезки)."""
import json, numpy as np, soundfile as sf, sys
from faster_whisper import WhisperModel
f = sys.argv[1] if len(sys.argv) > 1 else 'vo/raw.wav'
x, sr = sf.read(f); x = x if x.ndim == 1 else x.mean(1)
t = np.arange(0, len(x) / sr, 1 / 16000); y = np.interp(t, np.arange(len(x)) / sr, x).astype(np.float32)
seg, _ = WhisperModel('small', compute_type='int8').transcribe(y, language='ru', word_timestamps=True)
W = [dict(w=w.word.strip(), a=round(w.start, 2), b=round(w.end, 2)) for s in seg for w in s.words]
json.dump(W, open('out/raw_words.json', 'w'), ensure_ascii=False)
print(' '.join(f"{w['w']}[{w['a']}-{w['b']}]" for w in W))
