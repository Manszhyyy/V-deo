"""Исходное видео автора без изменений (кадр, звук, цвет) + чёрный экран: два гудка и надпись.  python add_end.py VIDEO OUT"""
import subprocess, sys
from PIL import Image, ImageDraw, ImageFont
V, OUT = sys.argv[1:3]; fm = lambda s, w: ImageFont.truetype(subprocess.run(['fc-match', '-f', '%{file}', f'Inter:style={w}'], capture_output=True, text=True).stdout, s)
im = Image.new('RGBA', (1280, 720)); d = ImageDraw.Draw(im); d.text((640, 335), 'Позвони им сегодня.', font=fm(58, 'Medium'), fill=(255, 255, 255, 255), anchor='mm'); d.text((640, 408), 'Пока есть кому ответить.', font=fm(32, 'Light'), fill=(255, 255, 255, 195), anchor='mm'); im.save('out/title169.png')
E = 5.2; tone = lambda a: f"between(t,{a},{a}+1)*min(1,min((t-{a})/0.02,({a}+1-t)/0.02))"
f = (f"[0:v]setsar=1,format=yuv420p[v0];color=black:s=1280x720:r=24:d={E},setsar=1,format=yuv420p[k];[1:v]format=rgba,fade=t=in:d=0.35:alpha=1,fade=t=out:st=3.6:d=0.6:alpha=1,setpts=PTS+0.8/TB[t];[k][t]overlay=eof_action=pass[k1];"
     f"aevalsrc='0.09*sin(2*PI*425*t)*({tone(.15)}+{tone(2.0)})':s=48000:d={E},aformat=channel_layouts=stereo[a1];[0:a]aresample=48000,aformat=channel_layouts=stereo[a0];[v0][a0][k1][a1]concat=n=2:v=1:a=1[v][a]")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', V, '-loop', '1', '-framerate', '24', '-t', '4.2', '-i', 'out/title169.png', '-filter_complex', f, '-map', '[v]', '-map', '[a]', '-r', '24', '-c:v', 'libx264', '-crf', '14', '-preset', 'medium', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', OUT], check=True)
