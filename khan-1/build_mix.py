"""«Казахи в 2026»: ~31 с, 26 кадров, склейки ровно по долям 93.3 BPM, лёгкие наезды, единый цвет, без звука.  python build_mix.py UPLOADS_DIR OUT.mp4"""
import glob, subprocess, sys
U, OUT = sys.argv[1:3]; SR = {k: glob.glob(f'{U}/{v}*')[0] for k, v in dict(V0='c5859499', V1='e3aee7a1', V2='b29148b0', ST='a8a94a17', TR='fe2dab74', V='e4d0f133', K='6cd7043b', N='27fb3592').items()}
B = 60 / 93.3; FPS = 24; vt = lambda y, w=720, x=0: f'{w}:{w * 3 // 4}:{x}:{y}'
C = [('V0', 20.4, 2, vt(400)), ('V0', 27.3, 2, vt(280)), ('V0', 1.9, 1, vt(480)), ('V0', 3.6, 2, vt(350)), ('V2', 36.2, 1, vt(250)), ('V2', 38.3, 2, vt(520)), ('V1', 33.0, 2, vt(400)), ('V1', 35.0, 1, vt(730, 480, 240)), ('V1', 39.5, 2, vt(190)),
     ('ST', 2.0, 2, vt(330)), ('ST', 7.6, 1, vt(400, 480, 120)), ('TR', 2.6, 1, vt(400)), ('TR', 5.25, 3, "720:540:0:'270+90*min(t/1.6,1)'"),
     ('V', .3, 3, vt(290)), ('V', 2.4, 1, vt(300, 440, 140)), ('V', 5.0, 2, vt(290)), ('V', 7.0, 2, "720:540:0:'340+250*min(max(t-0.35,0)/0.6,1)'"),
     ('K', 3.45, 1, '960:720:200:0'), ('K', 4.33, 1, '960:720:200:0'), ('K', 5.12, 2, '960:720:110:0'),
     ('N', .3, 2, '960:720:250:0'), ('N', 1.32, 1, '560:420:110:20'), ('N', 2.05, 2, '960:720:210:0'), ('N', 3.32, 1, '560:420:330:70'), ('N', 4.05, 1, '960:720:220:0'), ('N', 4.6, 1, '480:360:250:230'), ('N', 5.3, 1, '960:720:220:0'), ('N', 6.25, 1, '960:720:170:0'), ('N', 6.9, 1.5, '600:450:270:20'), ('N', 8.05, 3, '960:720:230:0')]
f, inp, beat, last = '', [], 0, 0
for i, (s, a, n, c) in enumerate(C):
    beat += n; end = round(beat * B * FPS); d = end - last; last = end; a0 = round(a * FPS); inp += ['-ss', str(a0 / FPS), '-t', str(d / FPS + .2), '-i', SR[s]]
    warm = 'eq=saturation=.74:contrast=1.04:gamma=.96,colorbalance=rm=-.03:bm=.03,' if s in ('V0', 'V1', 'V2', 'ST', 'TR') else ''
    warm = warm.replace('gamma=.96', 'gamma=1.12') if s in ('V1', 'ST', 'TR') else warm
    f += f"[{i}:v]fps={FPS},trim=end_frame={d},setpts=PTS-STARTPTS,crop={c},{warm}scale=w='2*trunc(720*(1.005+.045*t))':h='2*trunc(540*(1.005+.045*t))':eval=frame:flags=bicubic,crop=1440:1080,setsar=1,format=yuv420p[v{i}];"
f += ''.join(f'[v{i}]' for i in range(len(C))) + f"concat=n={len(C)}:v=1:a=0,eq=saturation=.8:contrast=1.12:gamma=1.02,colorbalance=rs=.02:bs=-.01:rm=.02:bm=-.02,vignette=PI/9,noise=alls=5:allf=t[o]"
subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex', f, '-map', '[o]', '-c:v', 'libx264', '-crf', '22', '-maxrate', '7M', '-bufsize', '14M', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT], check=True); print(len(C), 'кадров', last / FPS, 'с')
