"""Режет одну запись vo/raw.wav (Puck, без склеек) на фразы по тишине -> vo/vNN.wav, vo/dur.json, vo/words.json."""
import json, numpy as np, soundfile as sf
L = json.load(open('vo/lines.json')); W = json.load(open('out/raw_words.json'))
x, sr = sf.read('vo/raw.wav'); x = x if x.ndim == 1 else x.mean(1)
ST = [0, 10, 13, 15, 19, 22, 27, 36, 40, 50, 59, 63, 73]      # номер первого слова каждой фразы
env = np.sqrt(np.convolve(x ** 2, np.ones(int(.03 * sr)) / int(.03 * sr), 'same'))
def quiet(a, b):                                            # самая тихая точка между словами
    i, j = int(a * sr), max(int(b * sr), int(a * sr) + 1); return (i + int(np.argmin(env[i:j]))) / sr
cuts = [0] + [quiet(W[k - 1]['b'] - .1, W[k]['a'] + .05) for k in ST[1:]] + [len(x) / sr]
dur, words = {}, {}
for n, l in enumerate(L):
    a, b = cuts[n], cuts[n + 1]; y = x[int(a * sr):int(b * sr)]
    on = np.where(env[int(a * sr):int(b * sr)] > .012)[0]; s0 = max(0, on[0] - int(.04 * sr)); s1 = min(len(y), on[-1] + int(.08 * sr))
    y = y[s0:s1]; f = np.minimum(1, np.arange(len(y)) / (.01 * sr)) * np.minimum(1, (len(y) - np.arange(len(y))) / (.02 * sr)); y = y * f
    sf.write(f"vo/{l['id']}.wav", y, sr); dur[l['id']] = round(len(y) / sr, 3); off = a + s0 / sr
    ww = W[ST[n]:(ST[n + 1] if n + 1 < len(ST) else len(W))]; tx = [w for w in l['text'].split() if any(ch.isalnum() for ch in w)]
    if len(tx) != len(ww): print('!! слова', l['id'], len(tx), len(ww))
    words[l['id']] = [[tx[i], round(max(0, (ww[min(i, len(ww) - 1)]['a'] - off)), 2)] for i in range(len(tx))]
json.dump(dur, open('vo/dur.json', 'w')); json.dump(words, open('vo/words.json', 'w'), ensure_ascii=False); print(dur)
