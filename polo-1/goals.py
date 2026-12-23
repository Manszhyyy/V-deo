"""Голы: подъём → мяч в сетке. Обычная скорость, кадр не двигается, простые склейки, без эффектов и звука.  python goals.py UPLOADS WORK OUT"""
import glob, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
U, WK, OUT = sys.argv[1:4]
# (файл, начало, центр x, центр y, приближение[, длина]) — попадание проверено по кадрам у ворот; 85390b96 — штанга, обрезан на подлёте мяча в угол. d97bc44c пришло в 720p — кадр целиком.
P = .5   # фото
T = [('65b2f786', 0, .45, .53, 1.4, 2.0), ('c4ccfb33', .85, .43, .56, 1.45, 2.5), ('dc0ce432', .70, .55, .62, 1.27, 2.5), ('9594222b', 0, .62, .60, 1.12, P), ('ded27999', 0, .60, .60, 1.12, P), ('d97bc44c', 5.62, .5, .5, 1, 2.5), ('4294bf69', .62, .47, .48, 1.45, 2.5),
     ('85390b96', 2.55, .5, .47, 1.17, 3.0), ('ae40b657', 0, .62, .57, 1.12, P), ('796bc498', 0, .60, .57, 1.12, P), ('4797f66c', 2.2, .5, .56, 1.42, 2.5), ('d97bc44c', 25.05, .5, .5, 1, 2.5), ('c215db98', 0, .60, .58, 1.12, P), ('a2b6cfcd', 0, .52, .66, 1.12, P), ('29139d37', 1.85, .46, .51, 1.5, 2.5)]
def cut(a):
    i, (f, t, x, y, z, d) = a; ph = d == P; lo = f == 'd97bc44c'; h = 1 / z; w = h * (.75 if ph else 1); x0, y0 = [min(max(c - v / 2, 0), 1 - v) for c, v in ((x, w), (y, h))]; hdr = not ph and not lo
    vf = f"fps=24,crop=iw*{w:.4f}:ih*{h:.4f}:iw*{x0:.4f}:ih*{y0:.4f},{'hqdn3d=2:1.5:3:3,' if lo else ''}scale=1080:1920:flags=lanczos{',cas=0.55' if lo else ''},setsar=1" + (",zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv" if hdr else "") + ",format=yuv420p,eq=contrast=1.05" + (":saturation=.95" if hdr else ":saturation=.88:gamma=1.04" if lo else ":gamma=.94:saturation=1.02")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *(['-loop', '1', '-framerate', '24'] if ph else ['-ss', str(t)]), '-i', glob.glob(f'{U}/{f}*')[0], '-an', '-vf', vf, '-frames:v', str(round(d * 24)), '-c:v', 'libx264', '-crf', '19', '-maxrate', '20M', '-bufsize', '20M', '-preset', 'veryfast', '-r', '24', '-video_track_timescale', '12288', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', f'{WK}/goal{i}.mp4'], check=True)
with ThreadPoolExecutor(3) as p: list(p.map(cut, enumerate(T)))
open(f'{WK}/g.txt', 'w').write(''.join(f"file '{WK}/goal{i}.mp4'\n" for i in range(len(T)))); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{WK}/g.txt', '-c', 'copy', '-movflags', '+faststart', OUT], check=True)
