"""2.5D 'living photo': depth-based camera move + small procedural effects. Usage: anim.py IMG DEPTH OUT.mp4 DUR PRESET FX"""
import sys, subprocess, numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates, gaussian_filter
img_p, dep_p, out, dur, preset, fx = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]), sys.argv[5], float(sys.argv[6])
W, H, FPS = 1080, 810, 24
im = np.asarray(Image.open(img_p).convert('RGB'), np.float32); ih, iw = im.shape[:2]
D = np.asarray(Image.open(dep_p).convert('L'), np.float32) / 255; D = gaussian_filter(D, 4)
sh = min(ih, iw * H / W); sw = sh * W / H; sx0 = (iw - sw) * fx; sy0 = (ih - sh) * .5
Y, X = np.mgrid[0:H, 0:W].astype(np.float32); NX, NY = X / W, Y / H
# camera presets: zoom a (all), near-extra b, pan (px, py) scaled by depth, focus point
P = dict(
  dolly=dict(a=.05, b=.07, px=0, py=0, f=(.5, .5)),
  dollyR=dict(a=.04, b=.06, px=.035, py=0, f=(.55, .5)),
  dollyL=dict(a=.04, b=.06, px=-.035, py=0, f=(.45, .5)),
  money=dict(a=.05, b=.08, px=0, py=0, f=(.66, .6)),
  truck=dict(a=.03, b=.02, px=.06, py=0, f=(.5, .5)),
  rush=dict(a=.07, b=.1, px=0, py=0, f=(.5, .55)),
  pull=dict(a=.04, b=.08, px=-.03, py=.0, f=(.5, .5)),
)[preset]
N = int(round(dur * FPS)); rng = np.random.default_rng(1)
def mask_box(x0, y0, x1, y1):   # box in source pixels → soft mask in source space
  m = np.zeros((ih, iw), np.float32); m[int(y0):int(y1), int(x0):int(x1)] = 1; return gaussian_filter(m, 3)
FX = {}
name = img_p.split('/')[-1][:2]
if name == '02':   # keyboard RGB cycle + monitor flicker
  hsvk = mask_box(360, 600, 700, 770); mx, mn = im.max(2), im.min(2); sat = (mx - mn) / (mx + 1)
  r, g_, b = im[..., 0], im[..., 1], im[..., 2]; skin = (r > g_) & (g_ > b) & (r - b > 25)   # orange-ish = skin/wood: keep
  FX['kb'] = hsvk * gaussian_filter(((sat > .4) & (mx > 90) & ~skin).astype(np.float32), 1)
  FX['scr'] = mask_box(205, 270, 355, 570)
if name == '04': FX['bills'] = mask_box(800, 415, 990, 490)
if name == '09': FX['shine'] = (im.mean(2) > 120).astype(np.float32) * mask_box(360, 290, 840, 720)
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                      '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
def hue_rot(c, ang):   # rotate RGB around grey axis
  cosA, sinA = np.cos(ang), np.sin(ang); k = 1 / 3; sq = np.sqrt(k)
  M = np.array([[cosA + (1 - cosA) * k, k * (1 - cosA) - sq * sinA, k * (1 - cosA) + sq * sinA],
                [k * (1 - cosA) + sq * sinA, cosA + k * (1 - cosA), k * (1 - cosA) - sq * sinA],
                [k * (1 - cosA) - sq * sinA, k * (1 - cosA) + sq * sinA, cosA + k * (1 - cosA)]], np.float32)
  return np.clip(c @ M.T, 0, 255)
shake = preset in ('rush', 'truck') and name in ('07', '08')
for i in range(N):
  t = i / FPS; q = i / max(1, N - 1); e = q * q * (3 - 2 * q) * .35 + q * .65   # gentle ease
  src = im
  if FX:
    src = im.copy()
    if 'kb' in FX: m = FX['kb'][..., None]; src = src * (1 - m) + hue_rot(im, t * 2.2) * m
    if 'scr' in FX: m = FX['scr'][..., None]; src = src * (1 - m * .25 * (.5 + .5 * np.sin(t * 17) * np.sin(t * 7.3)))
    if 'bills' in FX: m = FX['bills'][..., None]; sh_ = np.roll(im, (2 if (i // 2) % 2 else -2), axis=0); src = src * (1 - m) + sh_ * m
    if 'shine' in FX:
      yy, xx = np.mgrid[0:ih, 0:iw]; band = np.exp(-(((xx + yy * .6) - (200 + 1100 * ((t * .55) % 1.4))) / 45) ** 2).astype(np.float32)
      src = np.clip(src + (FX['shine'] * band)[..., None] * 110, 0, 255)
  fxc, fyc = P['f']
  def mapc(d):
    s = 1 + P['a'] * e + P['b'] * e * d
    nx = fxc + (NX - fxc) / s - P['px'] * (e - .5) * d * 2; ny = fyc + (NY - fyc) / s - P['py'] * (e - .5) * d * 2
    return sx0 + nx * sw, sy0 + ny * sh
  bx, by = sx0 + NX * sw, sy0 + NY * sh
  d = map_coordinates(D, [by, bx], order=1, mode='nearest')
  for _ in range(2): cx, cy = mapc(d); d = map_coordinates(D, [cy, cx], order=1, mode='nearest')
  cx, cy = mapc(d)
  if shake: cx = cx + (np.sin(t * 23) * 2.2 + np.sin(t * 37) * 1.3); cy = cy + (np.sin(t * 29) * 1.8 + np.cos(t * 41) * 1.1)
  cx = np.clip(cx, 0, iw - 1); cy = np.clip(cy, 0, ih - 1)
  fr = np.stack([map_coordinates(src[..., c], [cy, cx], order=1, mode='nearest') for c in range(3)], -1)
  p.stdin.write(np.clip(fr, 0, 255).astype(np.uint8).tobytes())
p.stdin.close(); p.wait(); print('ok', out, N)
