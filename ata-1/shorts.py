"""Вертикальная версия 1080×1920: своя обрезка для каждого кадра, на общих планах сверху продолжено небо. Звук тот же.  python shorts.py ata-original-konec.mp4 OUT"""
import cv2, numpy as np, subprocess, sys, os
from PIL import Image, ImageDraw, ImageFont
SRC, OUT = sys.argv[1:3]; W, H, FPS = 1080, 1920, 24; only = [int(v) for v in os.environ.get('FR', '').split(',') if v]
# конец кадра (№), x обрезки, ширина. Крупные планы (430) — на весь экран; общие планы стоят внизу экрана, сверху продолжено только туманное небо. Снизу ничего не добавлено.
S = [(60, 325, 630), (158, 205, 430), (240, 598, 430), (323, 410, 430), (386, 140, 930), (479, 580, 430), (554, 385, 430), (623, 575, 430), (654, 375, 430), (671, 735, 430), (721, 300, 640)]
fm = lambda s, w: ImageFont.truetype(subprocess.run(['fc-match', '-f', '%{file}', f'Inter:style={w}'], capture_output=True, text=True).stdout, s)
t = Image.new('L', (W, H)); d = ImageDraw.Draw(t); d.text((540, 830), 'Позвони им', font=fm(104, 'SemiBold'), fill=255, anchor='mm'); d.text((540, 955), 'сегодня.', font=fm(104, 'SemiBold'), fill=255, anchor='mm'); d.text((540, 1085), 'Пока есть кому ответить.', font=fm(50, 'Light'), fill=205, anchor='mm'); title = np.repeat(np.asarray(t)[:, :, None], 3, 2).astype(np.float32)
def frame(im, i):
    e, x, w = next(s for s in S if i < s[0]); full = w == 430; h = H if full else round(720 * W / w); p = cv2.resize(im[:, x:x + w], (W, h), interpolation=cv2.INTER_LANCZOS4); p = np.clip(cv2.addWeighted(p, 1.25, cv2.GaussianBlur(p, (0, 0), 1.6), -.25, 0), 0, 255).astype(np.float32)
    if not full:
        top = H - h; a = cv2.GaussianBlur(p[:40].mean(0, keepdims=True), (0, 0), 30, sigmaY=.01); c = np.empty((H, W, 3), np.float32); c[:top] = a * np.linspace(.95, 1, top)[:, None, None]; m = np.linspace(0, 1, 110)[:, None, None]; p[:110] = a * (1 - m) + p[:110] * m; c[top:] = p; p = c
        return p + np.random.default_rng(i).normal(0, 1.6, (H, W, 1)).astype(np.float32)
    return p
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
