"""Песня автора (out/z/a.wav, в git не лежит) → takt.json: кадры в такт 70 BPM и громкость голоса для рта"""
import soundfile as sf, numpy as np, json
from scipy.signal import butter, sosfiltfilt
x, sr = sf.read('out/z/a.wav'); x = np.pad(x, (0, sr)); D = 29.2; v = np.abs(sosfiltfilt(butter(2, [450, 3000], 'bandpass', fs=sr, output='sos'), x)); n = int(D * 30) + 2
m = np.array([np.sqrt((v[max(0, int((i - .5) * sr / 30)):int((i + .8) * sr / 30) + 1] ** 2).mean()) for i in range(n)]); w = np.array([m[max(0, i - 45):i + 45].max() for i in range(n)]); lo = np.array([np.percentile(m[max(0, i - 45):i + 45], 15) for i in range(n)]); m = np.clip((m - lo) / (w - lo + 1e-6), 0, 1) ** 1.1
K = [('1a', 0), ('1b', 1.65), ('2a', 3.3), ('2b', 5.0), ('3a', 6.72), ('3b', 8.43), ('4a', 10.15), ('4b', 11.86), ('5a', 13.5), ('5b', 15.2), ('6a', 16.95), ('6b', 18.7), ('7a', 20.45), ('7b', 22.15), ('8a', 23.9), ('8b', 25.6), ('9', 27.3)]
json.dump(dict(dur=D, rot=[round(float(z), 2) for z in m], bit=[round(.8 + .857 * k, 3) for k in range(33)], shots=[dict(n=a, a=b, b=K[i + 1][1] if i + 1 < len(K) else D) for i, (a, b) in enumerate(K)]), open('takt.json', 'w')); print('ok')
