"""Этикетки для героев «Срока годности» (всё вымышленное, без марок): out/t_*.png"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
F = lambda z: ImageFont.truetype('/tmp/rubik.ttf', z); W, H = 2048, 1024
def l(n, bg, f):
    i = Image.new('RGB', (W, H), bg); d = ImageDraw.Draw(i); f(d, i); i.save(f'out/t_{n}.png')
def shtamp(i, s, x, y, c, z=92, r=-4): t = Image.new('RGBA', (900, 260)); q = ImageDraw.Draw(t); b = q.textbbox((450, 130), s, font=F(z), anchor='mm'); q.rounded_rectangle((b[0] - 26, b[1] - 20, b[2] + 26, b[3] + 20), 20, outline=c, width=9); q.text((450, 130), s, font=F(z), fill=c, anchor='mm'); t = t.rotate(r, resample=3); i.paste(t, (x - 450, y - 130), t)
def yog(d, i): d.rectangle((0, 760, W, H), fill=(255, 120, 150)); [d.ellipse((x, 690, x + 170, 850), fill=(255, 120, 150)) for x in range(-60, W, 150)]; shtamp(i, 'ГОДЕН 3 ДНЯ', W // 2, 900, (255, 255, 255), 74, -2)
def tus(d, i): d.rectangle((0, 0, W, 90), fill=(250, 214, 96)); d.rectangle((0, 934, W, H), fill=(250, 214, 96)); d.text((W // 2, 725), 'ТУШЁНКА', font=F(92), fill=(255, 244, 214), anchor='mm'); shtamp(i, 'ГОДНА 5 ЛЕТ', W // 2, 845, (250, 214, 96), 60, 2)
def ket(d, i): d.ellipse((W // 2 - 210, 560, W // 2 + 210, 900), fill=(255, 240, 220)); d.text((W // 2, 730), 'КЕТЧУП', font=F(88), fill=(206, 30, 30), anchor='mm')
l('yog', (255, 250, 246), yog); l('tus', (38, 110, 104), tus); l('ket', (214, 32, 32), ket)
