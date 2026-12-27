"""Режет vo/all.wav на строки по отрезкам SPANS (секунды, найдены по паузам) -> vo/<id>.wav, vo/dur.json."""
import json, numpy as np, soundfile as sf
SPANS = [(0, 4.17), (5.67, 6.49), (7.68, 8.49), (9.82, 10.47), (11.56, 12.22), (13.18, 13.73), (14.59, 15.61),
         (16.61, 17.04), (17.74, 18.45), (20.42, 21.81), (22.84, 24.87), (25.94, 28.39)]  # 19.45–19.69 — вздох, выкинут
L = json.load(open('vo/lines.json')); x, sr = sf.read('vo/all.wav'); dur = {}
for l, (a, b) in zip(L, SPANS):
    s = x[max(0, int((a - .04) * sr)):int((b + .08) * sr)].copy(); f = int(.01 * sr); s[:f] *= np.linspace(0, 1, f); s[-f:] *= np.linspace(1, 0, f)
    s *= 10 ** (-1.5 / 20) / np.abs(s).max(); sf.write(f"vo/{l['id']}.wav", s, sr); dur[l['id']] = round(len(s) / sr, 3)
json.dump(dur, open('vo/dur.json', 'w')); print(dur)
