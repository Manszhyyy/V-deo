"""Вертикальная версия 1080×1920: своя обрезка для каждого кадра, небо и трава мягко продолжены вверх и вниз. Звук тот же.  python shorts.py ata-original-konec.mp4 OUT"""
import cv2, numpy as np, subprocess, sys, os
from PIL import Image, ImageDraw, ImageFont
SRC, OUT = sys.argv[1:3]; W, H, FPS = 1080, 1920, 24; only = [int(v) for v in os.environ.get('FR', '').split(',') if v]
# конец кадра (№), x обрезки, ширина обрезки, низ картинки по y
S = [(60, 325, 630, 1580), (158, 180, 500, 1555), (240, 585, 500, 1555), (323, 375, 500, 1555), (386, 140, 935, 1420), (479, 570, 500, 1555), (554, 350, 500, 1555), (623, 550, 500, 1555), (654, 340, 500, 1555), (671, 690, 500, 1555), (721, 300, 640, 1560)]
fm = lambda s, w: ImageFont.truetype(subprocess.run(['fc-match', '-f', '%{file}', f'Inter:style={w}'], capture_output=True, text=True).stdout, s)
t = Image.new('L', (W, H)); d = ImageDraw.Draw(t); d.text((540, 830), 'Позвони им', font=fm(104, 'SemiBold'), fill=255, anchor='mm'); d.text((540, 955), 'сегодня.', font=fm(104, 'SemiBold'), fill=255, anchor='mm'); d.text((540, 1085), 'Пока есть кому ответить.', font=fm(50, 'Light'), fill=205, anchor='mm'); title = np.repeat(np.asarray(t)[:, :, None], 3, 2).astype(np.float32)
def frame(im, i):
    e, x, w, bot = next(s for s in S if i < s[0]); h = round(720 * W / w); p = cv2.resize(im[:, x:x + w], (W, h), interpolation=cv2.INTER_LANCZOS4); p = cv2.addWeighted(p, 1.25, cv2.GaussianBlur(p, (0, 0), 1.6), -.25, 0); top = bot - h; c = np.zeros((H, W, 3), np.float32)
    if top < 0: p = p[-top:]; top = 0; h = bot
    if top > 0:   # небо: верхние строки, растянутые и размытые, с тем же ходом яркости
        a = cv2.GaussianBlur(p[:40].mean(0, keepdims=True, dtype=np.float32), (0, 0), 30, sigmaY=.01); g = np.linspace(.93, 1, top)[:, None, None]; c[:top] = a * g
    r = cv2.GaussianBlur(p[-70:].mean(0, keepdims=True, dtype=np.float32), (0, 0), 70, sigmaY=.01); c[bot - 260:H] = r   # низ: последние строки, растянутые вниз и размытые
    m = np.ones((h, 1, 1), np.float32); m[-150:, 0, 0] = np.linspace(1, 0, 150) ** .8
    if top > 0: m[:90, 0, 0] = np.linspace(0, 1, 90)
    base = c[top:bot].copy(); 
    if top > 0: base[:90] = c[top - 1:top]
    c[top:bot] = base * (1 - m) + p * m; y0 = 1300; c[y0:] *= np.linspace(1, .3, H - y0)[:, None, None]
    return c + np.random.default_rng(i).normal(0, 1.6, (H, W, 1)).astype(np.float32)
V = cv2.VideoCapture(SRC); n = int(V.get(7)); END = 721
if not only: P = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', SRC, '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-maxrate', '12M', '-bufsize', '24M', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
for i in range(n):
    ok, im = V.read()
    if not ok: break
    if only and i not in only: continue
    if i < END: o = frame(im, i)
    else: k = (i - END) / FPS; o = title * np.clip((k - .8) / .35, 0, 1) * np.clip((4.9 - k) / .5, 0, 1)
    o = np.clip(o, 0, 255).astype(np.uint8)
    if only: cv2.imwrite(f'out/sh_{i:04d}.jpg', cv2.resize(o, (360, 640), interpolation=cv2.INTER_AREA))
    else: P.stdin.write(o.tobytes())
if not only: P.stdin.close(); P.wait()
