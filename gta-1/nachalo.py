"""Начало истории из картинок: Джейсон → старое фото → лица по очереди. python nachalo.py → out/nachalo.mp4 (+ звук out/nach.wav)"""
import subprocess, sys, numpy as np, cv2, types
src = open('montazh.py').read(); src = src.replace("CL = {k: load(k + '.mp4') for k in ('zapravka', 'trevor')}", "CL = {}"); M_ = types.ModuleType('m'); exec(src[:src.index("def frame(t):")], M_.__dict__); W, H, words, put, VG, NZ = M_.W, M_.H, M_.words, M_.put, M_.VG, M_.NZ
G = cv2.imread('shag2/2-geroi.jpg'); F = cv2.imread('foto.jpg'); PD = 1500; F = np.vstack([np.tile(F[:60], (PD // 60, 1, 1)), F, np.tile(F[-60:], (PD // 60, 1, 1))]); FY = lambda y: (y * 1028 + PD) / (1028 + 2 * PD); RED, GRN, BLU = (40, 40, 255), (70, 220, 60), (255, 150, 60)
def view(im, cx, cy, z, dx=0, dy=0, rot=0):   # точка картинки (доли) в центр кадра, z — ширина картинки в ширинах кадра
    s = W * z / im.shape[1]; A = cv2.getRotationMatrix2D((cx * im.shape[1], cy * im.shape[0]), rot, s); A[0, 2] += W / 2 - cx * im.shape[1] + dx; A[1, 2] += H / 2 - cy * im.shape[0] + dy; return cv2.warpAffine(im, A, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT).astype('f4')
E = lambda x: (lambda q: q * q * (3 - 2 * q))(min(1, max(0, x)))
# (начало, конец, картинка, от (cx, cy, z), до)
K = [(0, 1.9, 'F', (.50, FY(.50), 1.08), (.50, FY(.49), 1.22)), (1.9, 3.1, 'G', (.42, .41, 2.1), (.415, .395, 2.4)), (3.1, 4.3, 'F', (.20, FY(.43), 3.3), (.20, FY(.42), 3.6)), (4.3, 5.6, 'F', (.525, FY(.34), 3.3), (.525, FY(.33), 3.6)), (5.6, 7.6, 'F', (.80, FY(.44), 3.0), (.825, FY(.42), 4.9))]; DUR = K[-1][1]
TX = [(.35, 1.88, 'УЗНАЁШЬ ИХ?', None, 1400), (3.2, 4.25, 'ФРАНКЛИН', GRN, 1480), (4.4, 5.55, 'МАЙКЛ', BLU, 1480), (5.8, 6.12, 'А ГДЕ', None, 1480), (6.12, 7.55, 'ТРЕТИЙ?', RED, 1480)]; TX = [(a, b, *words(s, c, 112), c, y) for a, b, s, c, y in TX]; FN = words('ФАН-ВИДЕО · СДЕЛАНО В ИИ', None, 30); T1 = words('МИССИЯ, КОТОРОЙ', None, 86); T2 = words('НЕТ В ИГРЕ', RED, 112)
def frame(t):
    a, b, n, p, q = next(k for k in K if t < k[1]); u = t - a; e = E(u / (b - a)) if n == 'F' and a > 5 else u / (b - a); k = np.exp(-u * 10) if a > 0 else 0; c = [p[i] + (q[i] - p[i]) * e for i in range(3)]; im = view(G if n == 'G' else F, *c, 6 * np.sin(t * 1.9) + 18 * k * np.sin(u * 90), 6 * np.cos(t * 1.4) + 18 * k * np.cos(u * 80), .7 * np.sin(t * .9))
    if n == 'G': im = (im - 110) * 1.16 + 92; im *= np.array([.70, .90, 1.12], 'f4')   # закатный цвет, как на заправке
    else: im = (im - 118) * 1.12 + 108; x = np.linspace(-1, 1, W, dtype='f4')[None, :, None]; im *= 1 + .16 * np.exp(-((x - (t * .7 % 3 - 1.5)) / .3) ** 2)
    im *= VG; im += cv2.resize(NZ[int(t * 30) % 5], (W, H))[..., None] * 4; im += 90 * k
    for a_, b_, A, g, _c, col, y in TX:
        if a_ <= t < b_: f = min(1, (t - a_) / .12); put(im, y, A, g, np.array(col or (0, 0, 0), 'f4'), col is not None, 1 + .25 * (1 - f) ** 2, min(1, f * 1.5) * min(1, (b_ - t) / .08))
    if t < 3.05: al = min(1, t / .12 + .4) * min(1, (3.05 - t) / .15); put(im, 330, *T1, False, 1, al); put(im, 450, *T2, True, 1, al)
    put(im, 1735, *FN, False, 1, .55); return np.clip(im, 0, 255).astype('u1')
if len(sys.argv) > 1: cv2.imwrite(sys.argv[1], np.hstack([cv2.resize(frame(float(q)), (240, 427), interpolation=cv2.INTER_AREA) for q in sys.argv[2:]])); sys.exit()
P = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'fast', '-crf', '19', '-pix_fmt', 'yuv420p', 'out/nachalo_v.mp4'], stdin=subprocess.PIPE)
for i in range(int(DUR * 30)): P.stdin.write(frame(i / 30).tobytes())
P.stdin.close(); P.wait(); print('готово', DUR)
