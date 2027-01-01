"""Голоса героев и раскладка по времени: python golosa.py → vo/*.wav, out/golos.wav, out/tl.json (12 к/с: громкость рта)"""
import os, sys, json, subprocess, time, numpy as np, soundfile as sf; from concurrent.futures import ThreadPoolExecutor as T
L = [('y1', 'Puck', 'young nervous guy, reads a label on himself, slow confusion and then shocked panic', 'Годен всего... три дня?!', .35),
     ('t1', 'Leda', 'sweet gentle young woman, caring and curious, warm', 'Милый, а что это у тебя написано?', .30),
     ('y2', 'Puck', 'young guy lying badly, nervous, clear articulation, fake cheerful', 'Н-ничего! Пять лет! Прямо как у тебя!', .25),
     ('t2', 'Leda', 'sweet young woman in love, dreamy and very happy', 'Пять лет... Значит, мы всегда будем вместе!', .45),
     ('k1', 'Algenib', 'sly cartoon villain, low and slow, quiet threatening smile', 'Пять лет, говоришь? А я всё прочитал.', .0)]
def g(a):
    i, (n, v, st, tx, _) = a; time.sleep(i * 2.5)
    for m in ('gemini-3.8-flash-tts', 'gemini-3.1-flash-tts-preview', 'gemini-3.8-flash-tts', 'gemini-2.5-flash-preview-tts'):
        if os.path.exists(f'vo/{n}.wav'): break
        r = subprocess.run([sys.executable, '../fizruk-1/tools/ru.py', m, v, f'vo/{n}.wav', '', f'[{st}] {tx}'], env={**os.environ, 'GEMINI_API_KEY': 'dummy'}, capture_output=True, text=True); print(n, (r.stdout + r.stderr)[-70:].strip()); os.path.exists(f'vo/{n}.wav') or time.sleep(15)
    subprocess.run(f'ffmpeg -v error -y -i vo/{n}.wav -af "silenceremove=start_periods=1:start_threshold=-52dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=stop_periods=-1:stop_duration=0.30:stop_threshold=-42dB,{"asetrate=24000*1.05,aresample=48000," if n[0] == "y" else ""}{"atempo=1.2," if n[0] == "k" else ""}highpass=f=70,acompressor=threshold=-20dB:ratio=2.5,loudnorm=I=-15:TP=-1.5" -ar 48000 -ac 1 out/{n}.wav', shell=True, check=True)
with T(5) as p: list(p.map(g, enumerate(L)))
t = .35; X = []; R = {}
for n, *_, pz in L: x, sr = sf.read(f'out/{n}.wav'); R[n] = [round(t, 3), round(t + len(x) / sr, 3)]; X.append((t, x)); t += len(x) / sr + pz
D = round(t + 2.6, 2); o = np.zeros(int(D * 48000)); R['D'] = D
for a, x in X: i = int(a * 48000); o[i:i + len(x)] += x[:len(o) - i]
sf.write('out/golos.wav', o, 48000); q = 4000; e = np.array([np.sqrt((o[i:i + q] ** 2).mean()) for i in range(0, len(o), q)]); R['rot'] = [round(float(min(1, v / .16)), 2) for v in e]; json.dump(R, open('out/tl.json', 'w')); print({k: v for k, v in R.items() if k != 'rot'})
# слова для подписей
from faster_whisper import WhisperModel; m = WhisperModel('small', compute_type='int8', cpu_threads=2); W = {}
for n, *_ in L: s, _ = m.transcribe(f'out/{n}.wav', language='ru', word_timestamps=True); W[n] = [[w.word.strip(), round(float(w.start) + R[n][0], 2), round(float(w.end) + R[n][0], 2)] for q in s for w in q.words]; print(n, W[n])
R['w'] = W; json.dump(R, open('out/tl.json', 'w'), ensure_ascii=False)
