"""Голы: подъём → мяч в сетке. Обычная скорость, кадр не двигается, простые склейки, без эффектов и звука.  python goals.py UPLOADS WORK OUT"""
import glob, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
U, WK, OUT = sys.argv[1:4]; D = 1.5
# (файл, начало, центр x, центр y, приближение[, длина]) — попадание проверено по кадрам у ворот; 85390b96 — штанга, обрезан на подлёте мяча в угол. Только 4K-видео и фото.
T = [('65b2f786', .50, .43, .53, 1.45), ('dc0ce432', 1.62, .50, .63, 1.42), ('4294bf69', 1.60, .44, .48, 1.65), ('9594222b', 0, .62, .60, 1.12, .5), ('ded27999', 0, .60, .60, 1.12, .5), ('85390b96', 4.05, .41, .42, 1.4), ('4797f66c', 3.25, .49, .56, 1.55), ('29139d37', 2.85, .46, .51, 1.6), ('ae40b657', 0, .62, .57, 1.12, .5), ('796bc498', 0, .60, .57, 1.12, .5), ('c4ccfb33', 1.85, .43, .56, 1.45)]
def cut(a):
    i, (f, t, x, y, z, *q) = a; ph = bool(q); d = q[0] if q else D; h = 1 / z; w = h * (.75 if ph else 1); x0, y0 = [min(max(c - v / 2, 0), 1 - v) for c, v in ((x, w), (y, h))]; hdr = not ph
    vf = f"fps=24,crop=iw*{w:.4f}:ih*{h:.4f}:iw*{x0:.4f}:ih*{y0:.4f},scale=1080:1920:flags=lanczos,setsar=1" + (",zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv" if hdr else "") + ",format=yuv420p,eq=contrast=1.05" + (":saturation=.95" if hdr else ":gamma=.94:saturation=1.02")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *(['-loop', '1', '-framerate', '24'] if ph else ['-ss', str(t)]), '-i', glob.glob(f'{U}/{f}*')[0], '-an', '-vf', vf, '-frames:v', str(round(d * 24)), '-c:v', 'libx264', '-crf', '17', '-preset', 'veryfast', '-r', '24', '-video_track_timescale', '12288', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', f'{WK}/goal{i}.mp4'], check=True)
with ThreadPoolExecutor(3) as p: list(p.map(cut, enumerate(T)))
open(f'{WK}/g.txt', 'w').write(''.join(f"file '{WK}/goal{i}.mp4'\n" for i in range(len(T)))); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{WK}/g.txt', '-c', 'copy', '-movflags', '+faststart', OUT], check=True)
