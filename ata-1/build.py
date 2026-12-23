"""«Ата звонил»: монтаж 4:3 из видео автора, субтитры, замедленный финал, только голоса, гудки, голос отца, титр.  python build.py VIDEO  (out/dad.wav — голос отца)"""
import subprocess, sys, os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
from PIL import Image, ImageDraw, ImageFont, ImageFilter
V = sys.argv[1]; SR = 48000; F = 24; ff = lambda *a: subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], check=True)
S = [(0, 2.5, 160, 1), (2.5, 6.5833, 60, 1), (6.5833, 10, 170, 1), (10, 13.4583, 150, 1), (13.4583, 16.0833, 130, 1), (16.0833, 19.9583, 200, 1), (19.9583, 23.0833, 130, 1), (23.0833, 25.9583, 240, 1), (25.9583, 27.25, 110, .8), (27.25, 27.9583, 290, .42), (27.9583, 29.96, 270, .46)]
SUB = [(2.65, 4.2, 'Ата, прости.'), (4.35, 5.35, 'Я был занят.'), (5.45, 6.5, 'Работа, дела…'), (7.0, 9.4, 'Я звонил тебе семнадцать раз.'), (10.2, 12.15, 'Я хотел перезвонить.'), (12.25, 13.4, 'Завтра.'), (14.3, 16.0, 'А что ты хотел сказать?'), (16.5, 17.7, 'Ничего.'), (17.9, 19.85, 'Просто услышать твой голос.'), (20.1, 21.7, 'Поехали домой, ата.'), (21.95, 23.0, 'Теперь я рядом.'), (23.35, 25.4, 'Поздно, балам.')]
END = sum((b - a) / k for a, b, _, k in S); D0 = END; ANS = D0 + 1.35; TIT = ANS + 2.5; DUR = TIT + 4.2
font = lambda s, w='Medium': ImageFont.truetype(subprocess.run(['fc-match', '-f', '%{file}', f'Inter:style={w}'], capture_output=True, text=True).stdout, s)
def text(lines, name, y):   # [(текст, размер, вес, прозрачность)]
    im = Image.new('RGBA', (1440, 1080)); sh = Image.new('RGBA', im.size); d, e = ImageDraw.Draw(im), ImageDraw.Draw(sh)
    for t, s, w, a in lines: f = font(s, w); d.text((720, y), t, font=f, fill=(255, 255, 255, a), anchor='mm'); e.text((720, y + 3), t, font=f, fill=(0, 0, 0, 230), anchor='mm', stroke_width=3, stroke_fill=(0, 0, 0, 200)); y += s * 1.75
    Image.alpha_composite(sh.filter(ImageFilter.GaussianBlur(7)), im).save(f'out/{name}.png')
for i, s in enumerate(SUB): text([(s[2], 58, 'Medium', 255)], f's{i}', 960)
text([('Позвони им сегодня.', 78, 'Medium', 255), ('Пока есть кому ответить.', 44, 'Light', 190)], 'title', 500)
f = f"color=black:s=1440x1080:r={F}:d={DUR - END}[bk];"
for i, (a, b, x, k) in enumerate(S):
    slow = f",setpts=PTS/{k},minterpolate=fps={F}:mi_mode=mci:mc_mode=aobmc:vsbmc=1" if k < 1 else ''
    f += f"[0:v]trim={a}:{b},setpts=PTS-STARTPTS,crop=960:720:{x}:0{slow},fps={F},scale=1440:1080:flags=lanczos,setsar=1,format=yuv420p[v{i}];"
f += ''.join(f'[v{i}]' for i in range(len(S))) + f"concat=n={len(S)}:v=1:a=0,eq=contrast=1.06:saturation=.95,noise=alls=4:allf=t[m];[m][bk]concat=n=2:v=1:a=0,fade=t=in:d=0.5[b0];"; last = 'b0'
O = [(a, b, f's{i}', .12) for i, (a, b, _) in enumerate(SUB)] + [(TIT, DUR, 'title', .8)]; inp = []
for i, (a, b, n, fd) in enumerate(O):
    inp += ['-loop', '1', '-framerate', str(F), '-t', str(round(b - a, 3)), '-i', f'out/{n}.png']; f += f"[{i + 1}:v]format=rgba,fade=t=in:d={fd}:alpha=1,fade=t=out:st={b - a - fd}:d={fd}:alpha=1,setpts=PTS+{a}/TB[t{i}];[{last}][t{i}]overlay=eof_action=pass[b{i + 1}];"; last = f'b{i + 1}'
if '--audio' not in sys.argv: ff('-i', V, *inp, '-filter_complex', f.rstrip(';'), '-map', f'[{last}]', '-t', str(DUR), '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', 'out/v.mp4')
# ---- звук
N = int(DUR * SR); tt = np.arange(N) / SR; ff('-i', V, '-vn', '-ac', '2', '-ar', str(SR), 'out/src.wav'); x, _ = sf.read('out/src.wav'); T1 = 25.9
flt = lambda s, lo, hi, o=2: sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), s, axis=0); mix = np.zeros((N, 2))
# только голоса: шумоподавление + тишина между фразами (без музыки, ветра и звонка — так попросил автор)
ff('-i', 'out/src.wav', '-af', 'highpass=f=80,afftdn=nr=18:nf=-38:tn=1', '-ar', str(SR), 'out/clean.wav'); c, _ = sf.read('out/clean.wav'); env = np.zeros(len(c)); ct = np.arange(len(c)) / SR
for a, b in ((2.55, 4.15), (4.3, 5.35), (5.4, 6.5), (6.95, 9.3), (10.05, 13.35), (14.25, 15.95), (16.45, 17.7), (17.85, 19.8), (20.05, 21.6), (21.9, 23.0), (23.3, 24.7)): env = np.maximum(env, np.clip((ct - a) / .06, 0, 1) * np.clip((b - ct) / .16, 0, 1))
n1 = min(len(c), int(25.9 * SR)); mix[:n1] = (c * env[:, None])[:n1]; mix *= 10 ** (-19 / 20) / np.sqrt((mix[:n1][env[:n1] > .9] ** 2).mean())
def tone(t, d=1.): u = np.arange(int(d * SR)) / SR; y = np.sin(2 * np.pi * 425 * u) * np.clip(u / .02, 0, 1) * np.clip((d - u) / .02, 0, 1) * .06; i = int(t * SR); mix[i:i + len(y)] += y[:, None]
tone(D0 - 2.3); tone(D0 + .02)
d, r = sf.read('out/dad.wav'); d = d if d.ndim == 1 else d.mean(1); d = flt(np.interp(np.arange(0, len(d) / r, 1 / SR), np.arange(len(d)) / r, d), 320, 3300, 3); on = np.nonzero(np.abs(d) > .02 * np.abs(d).max())[0]; d = d[on[0]:on[-1] + 2000]; d *= .62 / np.abs(d).max(); i = int(ANS * SR); mix[i:i + len(d)] += d[:N - i, None]; print('отец', round(len(d) / SR, 2), 'с')
sf.write('out/mix.wav', np.clip(np.tanh(mix * 1.05), -.89, .89), SR)
ff('-i', 'out/v.mp4', '-i', 'out/mix.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-crf', '21', '-preset', 'medium', '-maxrate', '8M', '-bufsize', '16M', '-pix_fmt', 'yuv420p', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', 'ata-1.mp4'); print('длина', round(DUR, 2), 'чёрный экран с', round(D0, 2))
