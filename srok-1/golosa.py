"""Голоса героев и раскладка по времени (дубли из proby.py): python golosa.py → out/golos.wav, out/tl.json"""
import json, subprocess, numpy as np, soundfile as sf
L = [('y1', 'Fenrir', .25), ('t1', 'Zephyr', .12), ('y2', 'Fenrir', .15), ('t2', 'Zephyr', .35), ('k1', 'Algieba', .0)]; CEL = dict(y=190, t=None, k=None); TEMP = dict(y=1.06, t=1.05, k=1.08)
def f0(x, sr):
    o = []; n = int(.05 * sr)
    for i in range(0, len(x) - n, n // 2):
        w = x[i:i + n] - x[i:i + n].mean()
        if np.sqrt((w ** 2).mean()) < .03: continue
        a = np.correlate(w, w, 'full')[n - 1:]; lo, hi = int(sr / 400), int(sr / 75); k = lo + int(a[lo:hi].argmax()); a[k] > .45 * a[0] and o.append(sr / k)
    return float(np.median(o)) if o else 0
t = .3; X = []; R = {}
for n, v, pz in L:
    x, sr = sf.read(f'vo2/{n}_{v}.wav'); h = f0(x, sr); k = min(1.22, max(1., CEL[n[0]] / h)) if CEL[n[0]] and h else 1.; print(n, v, 'высота', round(h), '×', round(k, 2))
    subprocess.run(f'ffmpeg -v error -y -i vo2/{n}_{v}.wav -af "asetrate={sr}*{k:.3f},aresample=48000,atempo={TEMP[n[0]] / k:.3f},silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-46dB,areverse,silenceremove=stop_periods=-1:stop_duration=0.24:stop_threshold=-40dB,highpass=f=70,equalizer=f=3500:t=q:w=1:g=2,acompressor=threshold=-20dB:ratio=2.5,loudnorm=I=-15:TP=-1.5" -ar 48000 -ac 1 out/{n}.wav', shell=True, check=True)
    x, sr = sf.read(f'out/{n}.wav'); R[n] = [round(t, 3), round(t + len(x) / sr, 3)]; X.append((t, x)); t += len(x) / sr + pz
D = round(t + 2.5, 2); o = np.zeros(int(D * 48000)); R['D'] = D
for a, x in X: i = int(a * 48000); o[i:i + len(x)] += x[:len(o) - i]
sf.write('out/golos.wav', o, 48000); q = 4000; R['rot'] = [round(float(min(1, np.sqrt((o[i:i + q] ** 2).mean()) / .16)), 2) for i in range(0, len(o), q)]
from faster_whisper import WhisperModel; m = WhisperModel('small', compute_type='int8'); W = {}
for n, *_ in L: s, _ = m.transcribe(f'out/{n}.wav', language='ru', word_timestamps=True); W[n] = [[w.word.strip(), round(float(w.start) + R[n][0], 2), round(float(w.end) + R[n][0], 2)] for q in s for w in q.words]; print(n, R[n], W[n])
R['w'] = W; json.dump(R, open('out/tl.json', 'w'), ensure_ascii=False); print('длина', D)
