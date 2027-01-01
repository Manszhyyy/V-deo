"""Сборка ножа: фон + оружие + надписи + звук → out/FANG_4tryuka.mp4"""
import cv2, numpy as np, glob, subprocess, math, soundfile as sf; from scipy.signal import butter, sosfilt
FPS = 24; SR = 48000; P = ['nozh']; KL = dict(iskra=.80, ritm=.85, nozh=.70); g = np.random.default_rng(3); bg = cv2.resize(cv2.imread('out/L_fon2.png'), (2000, 1125), interpolation=cv2.INTER_AREA).astype(np.float32); FR = [(n, i, f) for n in P for i, f in enumerate(sorted(glob.glob(f'out/os/{n}_[0-9]*.png')))]
T = len(FR) / FPS; A = np.zeros((int((T + .1) * SR), 2), np.float32); f_ = lambda x, a, b: sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def add(t, x, v, pan=0.): i = min(int(t * SR), len(A)); x = x[:len(A) - i]; A[i:i + len(x), 0] += x * v * (1 - max(0, pan)); A[i:i + len(x), 1] += x * v * (1 + min(0, pan))
def svist(d, a=300, b=2200): n = int(d * SR); w = np.sin(np.linspace(0, math.pi, n)) ** 2; x = f_(g.normal(0, 1, n), a, b) * w; return x / np.abs(x).max()
def schelk(fr, d=.09): n = int(d * SR); t = np.arange(n) / SR; x = sum(np.sin(2 * math.pi * q * t) * np.exp(-t * k) for q, k in ((fr, 70), (fr * 1.63, 90), (fr * 2.41, 120))) + f_(g.normal(0, 1, n), 1500, 7000) * np.exp(-t * 160) * 1.5; x[:20] *= np.linspace(0, 1, 20); return x / np.abs(x).max()
def shag(d=.10): n = int(d * SR); t = np.arange(n) / SR; x = np.sin(2 * math.pi * 110 * t) * np.exp(-t * 40) + .5 * f_(g.normal(0, 1, n), 300, 1800) * np.exp(-t * 60); return x / np.abs(x).max()
n = len(A); ve = f_(g.normal(0, 1, n), 90, 500); A += (ve / np.abs(ve).max() * .07 * (1 + .4 * np.sin(np.arange(n) / SR * .9)))[:, None]; t0 = 0; ST = {}
for p in P: ST[p] = t0; t0 += sum(1 for q in FR if q[0] == p) / FPS
s = 0
for a, x, v, *q in ((.02, svist(.24, 900, 5000), .25), (.28, schelk(2600, .22), .35), (.72, svist(.32), .18), (1.44, shag(.07), .3), (2.15, shag(), .5), (2.15, schelk(2300, .18), .35), (2.70, svist(.30, 700, 3800), .30), (3.02, shag(.08), .45), (3.03, schelk(1900, .10), .25), (3.78, svist(.30, 700, 3800), .30), (4.10, shag(.08), .45), (5.74, shag(), .5), (5.75, schelk(2400, .20), .35), (6.00, svist(.24), .16), (6.28, svist(.26, 500, 6000), .55, .4), (6.80, svist(.26, 500, 6000), .55, -.4), (7.16, svist(.3), .15), (7.44, shag(), .3)): add(a, x, v, *(q or (0.,)))
[add(1.46 + .17 * i, svist(.18, 700, 3800), .28, (-1) ** i * .3) for i in range(4)]; [add(4.46 + .213 * i, svist(.21, 800, 4200), .30, (-1) ** i * .35) for i in range(6)]
A = np.tanh(A * 1.3) * .8; A[-2400:] *= np.linspace(1, 0, 2400)[:, None]; sf.write('out/os/zn.wav', A, SR)
H = {(z, k): cv2.imread(f'out/os/hn_{z}_{k}.png', -1).astype(np.float32) for z in range(5) for k in (0, 1)}; trk = lambda t: 1 if .95 < t < 2.4 else 2 if 2.4 <= t < 4.2 else 3 if 4.2 <= t < 5.9 else 4 if 5.9 <= t < 7.3 else 0; kn = lambda t: int(any(a <= t < a + .20 for a in (.72, 2.42, 4.22, 5.92)))
yy, xx = np.mgrid[:1080, :1920].astype(np.float32); vg = (1 - .38 * np.clip(((xx / 1920 - .5) / .7) ** 2 + ((yy / 1080 - .48) / .75) ** 2 - .25, 0, 1))[..., None]
W = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', '1920x1080', '-r', str(FPS), '-i', '-', '-i', 'out/os/zn.wav', '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', '48000', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', 'out/FANG_4tryuka.mp4'], stdin=subprocess.PIPE)
for j, (p, i, f) in enumerate(FR):
    t = j / FPS; dx, dy = 40 + 14 * math.sin(t * .8), 22 + 8 * math.sin(t * 1.3); I = cv2.warpAffine(bg, np.float32([[1, 0, -dx], [0, 1, -dy]]), (1920, 1080)); q = cv2.resize(cv2.imread(f, -1).astype(np.float32), (1920, 1080), interpolation=cv2.INTER_CUBIC); q = np.clip(q, 0, 255); a = q[..., 3:] / 255; I = (I * (1 - a) + q[..., :3] * a) * vg; h = H[trk(t), kn(t)]; a = h[..., 3:] / 255; I = I * (1 - a) + h[..., :3] * a; W.stdin.write(np.clip(I, 0, 255).astype('u1').tobytes())
W.stdin.close(); W.wait(); print('GOTOVO', len(FR), T)
