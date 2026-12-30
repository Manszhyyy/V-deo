"""Голос чудовища: python zver.py. Сырые записи → vo/t1.wav, vo/t2.wav: основной голос вниз, второй на октаву ниже, рык, шипение, пещера."""
import json, subprocess, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
from faster_whisper import WhisperModel
SR = 24000; r = np.random.default_rng(5)
def bp(x, a, b): return sosfilt(butter(2, [a / (SR / 2), b / (SR / 2)], 'band', output='sos'), x)
def lp(x, a): return sosfilt(butter(2, a / (SR / 2), 'low', output='sos'), x)
def hp(x, a): return sosfilt(butter(2, a / (SR / 2), 'high', output='sos'), x)
def sh(x, k, tempo=1.):   # вниз вместе с тембром: как будто пасть больше
    t = tempo / k; ch = []
    while t > 2: ch.append('atempo=2'); t /= 2
    y = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', ','.join([f'asetrate={SR * k}', f'aresample={SR}'] + ch + [f'atempo={t}']), '-f', 'f32le', '-ar', str(SR), '-'], input=x.astype('f4').tobytes(), capture_output=True).stdout; return np.frombuffer(y, 'f4').astype(float)
def env(x, w=.02): n = int(SR * w); return np.sqrt(np.convolve(x ** 2, np.ones(n) / n, 'same'))
def trim(x, pause=.30):   # края и длинная пауза
    e = env(x); on = np.nonzero(e > .03 * e.max())[0]; o = []; p = on[0]
    for a, b in zip(on, list(on[1:]) + [None]):
        if b is None or b - a > pause * SR: o.append(x[max(0, p - 600):a + 2400]); p = b
    return np.concatenate(o)
def zver(x, tempo, rage):
    x = trim(x); x /= np.abs(x).max(); a, b, c = sh(x, .84, tempo), sh(x, .62, tempo), sh(x, .93, tempo); n = min(map(len, (a, b, c))); a, b, c = a[:n], b[:n], c[:n]; t = np.arange(n) / SR; e = env(a, .03); e /= e.max()
    gr = np.tanh(5 * a) * (.55 + .45 * np.sign(np.sin(2 * np.pi * np.cumsum(27 + 7 * np.sin(2 * np.pi * 2.3 * t) + 3 * r.standard_normal(n).cumsum() / np.sqrt(n)) / SR)))   # хриплый рык
    sub = np.sin(2 * np.pi * np.cumsum(43 + 3 * np.sin(2 * np.pi * 1.7 * t)) / SR) * e
    his = bp(r.standard_normal(n), 2500, 8000) * e ** .7 * (.7 + .3 * np.sin(2 * np.pi * 17 * t))
    y = 1.15 * a + .55 * lp(np.roll(b, int(.012 * SR)), 900) + .15 * np.roll(c, int(.015 * SR)) + rage * .26 * bp(gr, 90, 3000) + .60 * sub + .018 * his + .20 * hp(c, 2200)
    if rage > .3:   # тяжёлый рык на выдохе
        d = .95 if rage > .8 else .6; u = np.arange(int(d * SR)) / SR; f = 46 - 9 * u / d + 2.5 * np.sin(2 * np.pi * 5 * u); p = np.cumsum(f) / SR % 1; g = np.exp(-p * 9) * (.8 + .4 * r.random(len(u))) + .25 * r.standard_normal(len(u)) * np.exp(-p * 5); g = bp(g, 60, 420) + .55 * bp(g, 500, 1300) + .2 * bp(g, 1800, 3000); g *= np.sin(np.pi * np.minimum(1, u / d)) ** .7; g /= np.abs(g).max(); y /= np.abs(y).max(); y = np.concatenate([y, np.zeros(max(0, len(u) - int(.12 * SR)))]); y[-len(u):] += g * (.50 if rage > .8 else .22)
    y = np.tanh(1.5 * hp(y, 38)); y = y + .6 * bp(y, 1000, 3200)   # чтобы было слышно и на телефоне
    m = int(1.5 * SR); ir = r.standard_normal(m) * np.exp(-np.arange(m) / SR * 3.6); ir = lp(ir, 2600); ir[:int(.02 * SR)] = 0; ir /= np.sqrt((ir ** 2).sum()); y = np.concatenate([y, np.zeros(int(.75 * SR))]); w = fftconvolve(y, ir)[:len(y)]; ec = np.zeros(len(y)); k = int(.21 * SR); ec[k:] = lp(y, 1500)[:-k]; y = y + .20 * w + .11 * ec; y[-int(.4 * SR):] *= np.linspace(1, 0, int(.4 * SR)) ** 1.5; return y / np.abs(y).max() * .92
D = json.load(open('vo/dur.json')); W = json.load(open('vo/words.json')); LP = json.load(open('vo/lips.json')); wh = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=4)
for k, f, tempo, rage, tx in (('t1', sys.argv[1] if len(sys.argv) > 1 else 'tc', .98, 1., 'Отдай ключ!'), ('t2', sys.argv[2] if len(sys.argv) > 2 else 'ub', 1.10, .35, 'Спасибо, малыш.')):
    x, sr = sf.read(f'vo/raw_{f}.wav'); y = zver(x, tempo, rage); sf.write(f'vo/{k}.wav', y, SR); D[k] = round(len(y) / SR, 3); v = [q for z in wh.transcribe(f'vo/{k}.wav', language='ru', word_timestamps=True)[0] for q in z.words]; t = tx.split(); W[k] = [[t[0], 0.0], [t[1], round(float(v[1].start), 2) if len(v) == 2 else round(D[k] * .42, 2)]]; s = SR // 30; q = np.array([np.sqrt((y[i * s:i * s + int(s * 1.5)] ** 2).mean()) for i in range(len(y) // s)]); LP[k] = [round(float(c), 2) for c in np.clip(q / (np.sqrt((y ** 2).mean()) * 1.9), 0, 1)]; print(k, D[k], ' '.join(q.word.strip() for q in v), W[k])
json.dump(D, open('vo/dur.json', 'w')); json.dump(W, open('vo/words.json', 'w'), ensure_ascii=False); json.dump(LP, open('vo/lips.json', 'w'))
