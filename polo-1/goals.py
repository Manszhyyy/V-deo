"""Только голы: подъём → мяч в сетке. Обычная скорость, кадр не двигается, простые склейки, без эффектов и звука.  python goals.py UPLOADS WORK OUT"""
import glob, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
U, WK, OUT = sys.argv[1:4]; D = 1.5
# (файл, начало, центр x, центр y, приближение) — попадание проверено по кадрам у ворот
T = [('c4ccfb33', 1.85, .43, .56, 1.45), ('dc0ce432', 1.62, .50, .63, 1.42), ('4294bf69', 1.60, .44, .48, 1.65), ('4797f66c', 3.25, .49, .56, 1.55), ('1e8d0596', 6.50, .46, .56, 1.3), ('29139d37', 2.85, .46, .51, 1.6), ('1e8d0596', 25.95, .47, .60, 1.3), ('65b2f786', .50, .43, .53, 1.45)]
def cut(a):
    i, (f, t, x, y, z) = a; w = 1 / z; x0, y0 = [min(max(c - w / 2, 0), 1 - w) for c in (x, y)]; hdr = f != '1e8d0596'
    vf = f"fps=24,crop=iw*{w:.4f}:ih*{w:.4f}:iw*{x0:.4f}:ih*{y0:.4f},scale=1080:1920:flags=lanczos,setsar=1" + (",zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv" if hdr else ",unsharp=5:5:0.5") + ",format=yuv420p,eq=contrast=1.05" + (":saturation=.95" if hdr else ":saturation=.88:gamma=1.04")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', glob.glob(f'{U}/{f}*')[0], '-an', '-vf', vf, '-frames:v', str(round(D * 24)), '-c:v', 'libx264', '-crf', '17', '-preset', 'veryfast', '-r', '24', '-video_track_timescale', '12288', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', f'{WK}/goal{i}.mp4'], check=True)
with ThreadPoolExecutor(3) as p: list(p.map(cut, enumerate(T)))
open(f'{WK}/g.txt', 'w').write(''.join(f"file '{WK}/goal{i}.mp4'\n" for i in range(len(T)))); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{WK}/g.txt', '-c', 'copy', '-movflags', '+faststart', OUT], check=True)
