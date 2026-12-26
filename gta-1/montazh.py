"""Монтаж «Миссия, которой нет в игре»: клипы из Gemini → gta.mp4. python montazh.py [кадр1 кадр2 …] — только лист кадров. Клипы лежат рядом, в git не попадают."""
import subprocess, sys, json, os, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W, H, FPS = 1080, 1920, 30; F = '/usr/share/fonts/opentype/inter/InterDisplay-Black.otf'
if not os.path.exists(F): F = '/usr/share/fonts/opentype/inter/Inter-Black.otf'
def load(f):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', 'fps=30', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], capture_output=True).stdout; return np.frombuffer(r, 'u1').reshape(-1, 1280, 720, 3)
CL = {k: load(k + '.mp4') for k in ('zapravka', 'trevor')}
# (клип, с какой секунды, длина на экране, скорость, зум от, зум до, центр y, стиль): c — цвет, b — чёрно-белый удар, k — чёрный экран
S = [('zapravka', .35, 2.95, 1, 1.0, 1.05, .5, 'c'), ('zapravka', 3.35, .95, 1, 1.05, 1.16, .42, 'c'), ('zapravka', 6.45, 3.05, 1, 1.0, 1.10, .45, 'c'), (None, 0, 1.25, 1, 1, 1, .5, 'k'),
     ('trevor', .3, 3.7, 1, 1.0, 1.06, .5, 'c'), ('trevor', 4.02, 3.75, 1, 1.0, 1.12, .45, 'c')]
B = .48; DROP = [('trevor', 7.9, 1, 1.25, 1.45, .42), ('trevor', .55, 1, 1.35, 1.5, .55), ('zapravka', 3.5, 1, 1.15, 1.35, .40), ('trevor', 2.5, .6, 1.1, 1.25, .45), ('trevor', 8.6, 1, 1.7, 1.95, .38), ('trevor', 3.0, .7, 1.5, 1.35, .75), ('zapravka', 2.2, .8, 1.3, 1.4, .45), ('trevor', 9.1, .7, 2.3, 2.6, .36)]
S += [(c, a, B, v, z0, z1, y, 'b') for c, a, v, z0, z1, y in DROP] + [('trevor', 2.15, 2.9, .55, 1.0, 1.35, .42, 'b')]
T = [0]; [T.append(round(T[-1] + s[2], 3)) for s in S]; DUR = T[-1]; D0 = T[6]
at = lambda i, src: T[i] + (src - S[i][1]) / S[i][3]   # время слова в готовом ролике
TX = [(at(0, 1.55), at(0, 2.6), 'НАМ НУЖЕН', None), (at(0, 2.6), T[1] + .6, 'ТРЕВОР', (40, 40, 255)), (at(2, 6.9), at(2, 7.78), 'УЕЗЖАЙТЕ', None), (at(2, 7.8), at(2, 8.44), 'ПОКА ОН ВАС', None), (at(2, 8.44), T[3], 'НЕ НАШЁЛ', (40, 40, 255)), (T[3] + .12, T[4] - .08, 'ТОЙ ЖЕ НОЧЬЮ', (255, 150, 60)), (at(5, 6.2), at(5, 6.88), 'КТО МЕНЯ', None), (at(5, 6.88), T[6], 'ИСКАЛ?', (40, 40, 255)), (T[-2] + .25, DUR - .25, 'ТРЕВОР', (40, 40, 255))]
def words(s, col, size=104, mx=960):
    f = ImageFont.truetype(F, size); d = ImageDraw.Draw(Image.new('L', (8, 8)))
    while d.textlength(s, font=f) > mx: size -= 4; f = ImageFont.truetype(F, size)
    a = Image.new('L', (W, 360), 0); ImageDraw.Draw(a).text((W / 2, 180), s, font=f, fill=255, anchor='mm'); g = np.maximum(np.asarray(a.filter(ImageFilter.GaussianBlur(30))).astype('f4') * 1.5, np.asarray(a.filter(ImageFilter.GaussianBlur(9))) * 1.0); return np.asarray(a).astype('f4') / 255, np.clip(g / 255, 0, 1), np.array(col or (0, 0, 0), 'f4')
TXI = [(a, b, *words(s, c, 190 if a > D0 else 104), c is not None) for a, b, s, c in TX]; TT = [words('МИССИЯ, КОТОРОЙ', None, 86), words('НЕТ В ИГРЕ', (40, 40, 255), 112)]; FN = words('ФАН-ВИДЕО · СДЕЛАНО В ИИ', None, 30)
yy, xx = np.mgrid[0:H, 0:W].astype('f4'); VG = (1 - .55 * np.clip(((xx / W - .5) ** 2 * 1.5 + (yy / H - .5) ** 2) * 2.1, 0, 1))[..., None]; NZ = [np.random.default_rng(i).normal(0, 1, (H // 2, W // 2, 1)).astype('f4') for i in range(5)]
def put(im, y, a, g, col, glow, k=1., al=1.):
    if k != 1: M = cv2.getRotationMatrix2D((W / 2, 180), 0, k); a = cv2.warpAffine(a, M, (W, 360)); g = cv2.warpAffine(g, M, (W, 360))
    r = im[y - 180:y + 180]; r *= 1 - (.55 * g * al)[..., None]
    if glow: r += (g * al)[..., None] * col * .95
    r *= 1 - (a * al)[..., None]; r += (a * al)[..., None] * 255
def frame(t):
    i = min(len(S) - 1, int(np.searchsorted(T, t, 'right') - 1)); c, a, d, v, z0, z1, cy, st = S[i]; u = t - T[i]
    if c is None: im = np.zeros((H, W, 3), 'f4')
    else:
        q = CL[c]; j = (a + u * v) * 30; j0 = min(int(j), len(q) - 1); j1 = min(j0 + 1, len(q) - 1); src = q[j0] if v == 1 else cv2.addWeighted(q[j0], 1 - (j - int(j)), q[j1], j - int(j), 0)
        k = np.exp(-u * 9); z = z0 + (z1 - z0) * u / d + (.16 * k if st == 'b' else 0); dx, dy = (26 * k * np.sin(u * 95), 26 * k * np.cos(u * 83)) if st == 'b' else (3 * np.sin(t * 1.7), 3 * np.cos(t * 1.3)); s = 1.5 * z; M = np.array([[s, 0, W / 2 - 360 * s + dx], [0, s, H * cy - 1280 * cy * s + dy]], 'f4'); im = cv2.warpAffine(src, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT).astype('f4')
        if st == 'b': g = im @ np.array([.114, .587, .299], 'f4'); g = 255 / (1 + np.exp(-(g - 82) / 30)); im = np.repeat(g[..., None], 3, 2) * .98; im += 255 * .8 * max(0, 1 - u / .10)
        else: im = (im - 118) * 1.10 + 114
    im *= VG; im += cv2.resize(NZ[int(t * 30) % 5], (W, H))[..., None] * (7 if st == 'b' else 3)
    for a_, b_, A, G, C, gl in TXI:
        if a_ <= t < b_: e = min(1, (t - a_) / .12); put(im, 960 if S[i][7] in 'kb' else 1330, A, G, C, gl, 1 + .25 * (1 - e) ** 2, min(1, e * 1.5) * min(1, (b_ - t) / .08))
    if t < 2.5: al = min(1, t / .15 + .3) * min(1, (2.5 - t) / .2); put(im, 330, *TT[0], False, 1, al); put(im, 450, *TT[1], True, 1, al)
    put(im, 1735, *FN, False, 1, .55)
    if st == 'c' and i == 3: pass
    if t > DUR - .12: im *= max(0, (DUR - t) / .12)
    if abs(t - D0) < .06: im = im * .3 + 178
    return np.clip(im, 0, 255).astype('u1')
if __name__ == '__main__':
    json.dump(dict(dur=DUR, shots=[], vo=[], w={}, ticks=[], T=T, D0=D0, B=B, S=[list(s) for s in S]), open('out/tl.json', 'w')); print('длина', DUR, 'удар', D0, T)
    if len(sys.argv) > 1:
        fr = [cv2.resize(frame(float(q)), (240, 427), interpolation=cv2.INTER_AREA) for q in sys.argv[2:]]; n = 8; fr += [np.zeros_like(fr[0])] * (-len(fr) % n); cv2.imwrite(sys.argv[1], np.vstack([np.hstack(fr[i:i + n]) for i in range(0, len(fr), n)])); sys.exit()
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'fast', '-crf', '19', '-pix_fmt', 'yuv420p', 'out/v.mp4'], stdin=subprocess.PIPE)
    for i in range(round(DUR * FPS)): p.stdin.write(frame(i / FPS).tobytes())
    p.stdin.close(); p.wait(); print('видео собрано')
