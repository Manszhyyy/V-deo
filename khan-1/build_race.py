"""«Хан против Дубая»: быстрые склейки 4:3, наезды, единый «плёночный» цвет, живой звук из видео. python build_race.py A.mp4 B.mp4 OUT.mp4"""
import subprocess, sys
A, B, OUT = sys.argv[1:4]
# файл, начало, конец, обрезка w:h:x:y (4:3)
C = [(A, .3, 1.35, '960:720:250:0'), (A, 1.35, 1.95, '560:420:110:20'), (A, 2.05, 3.05, '960:720:210:0'), (A, 3.05, 3.92, '560:420:330:70'), (A, 4.05, 4.75, '960:720:220:0'), (A, 4.75, 5.15, '480:360:250:230'), (A, 5.15, 5.95, '960:720:220:0'),
     (A, 6.3, 7.1, '960:720:170:0'), (A, 7.1, 7.92, '600:450:270:20'), (A, 8.05, 9.96, '960:720:230:0')]
f = ''; n = len(C)
for i, (s, a, b, c) in enumerate(C):
    k = 0 if s == A else 1; a, b = round(a * 24) / 24, round(b * 24) / 24
    f += f"[{k}:v]trim={a}:{b},setpts=PTS-STARTPTS,crop={c},scale=1440:1080:flags=lanczos,setsar=1[v{i}];[{k}:a]atrim={a}:{b},asetpts=PTS-STARTPTS,aresample=48000,afade=t=in:d=0.01,afade=t=out:st={b - a - .015}:d=0.015[a{i}];"
f += ''.join(f'[v{i}][a{i}]' for i in range(n)) + f"concat=n={n}:v=1:a=1[v][a];[v]eq=saturation=.82:contrast=1.13:gamma=1.02,colorbalance=rs=.03:bs=-.02:rm=.03:gm=-.008:bm=-.025,curves=all='0/0.02 0.5/0.52 1/0.98',vignette=PI/9,noise=alls=5:allf=t[o];[a]loudnorm=I=-15:TP=-1.5[s]"
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', A, '-i', B, '-filter_complex', f, '-map', '[o]', '-map', '[s]', '-r', '24', '-c:v', 'libx264', '-crf', '23', '-maxrate', '9M', '-bufsize', '18M', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', OUT], check=True)
