# a chibi pixel guy in a Santa hat: 4 orthographic views (TOP, SIDE facing right, FRONT, BACK), each cell 32x62
from PIL import Image, ImageDraw
CW, CH = 32, 62
im = Image.new('RGBA', (CW * 4, CH), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
SK, SKS = (246, 204, 170, 255), (222, 172, 140, 255); HR, HRL = (34, 26, 40, 255), (70, 56, 84, 255)
HD1, HD2, HD3 = (78, 116, 222, 255), (52, 86, 190, 255), (34, 58, 140, 255); JN, JND = (52, 64, 96, 255), (36, 44, 70, 255)
SH, SHD = (248, 248, 246, 255), (190, 196, 206, 255); RH, RHD, WT = (222, 44, 52, 255), (164, 24, 36, 255), (252, 252, 252, 255)
EY, BL, MO = (24, 18, 26, 255), (246, 150, 150, 255), (150, 50, 60, 255)
def legs(o, cx, w):
    d.rectangle([o + cx - w, 47, o + cx - 1, 56], fill=JN); d.rectangle([o + cx + 1, 47, o + cx + w, 56], fill=JND)
    d.rounded_rectangle([o + cx - w - 1, 56, o + cx - 1, 60], 1, fill=SH); d.rounded_rectangle([o + cx + 1, 56, o + cx + w + 1, 60], 1, fill=SH); d.line([(o + cx - w - 1, 60), (o + cx + w + 1, 60)], fill=SHD)
def hat(o, x0, x1, back=False):
    d.polygon([(o + x0 + 1, 9), (o + x1 - 1, 9), (o + x1 - 3, 3), (o + x1 + 2, 1)], fill=RH); d.polygon([(o + x0 + 1, 9), (o + (x0 + x1) // 2, 3), (o + x1 - 3, 3)], fill=RH); d.line([(o + x1 - 3, 4), (o + x1 - 1, 9)], fill=RHD)
    d.ellipse([o + x1, 0, o + x1 + 4, 4], fill=WT); d.rounded_rectangle([o + x0, 8, o + x1, 11], 1, fill=WT)
# FRONT (cell 2): head 8..23 x 8..23, body 24..47
o = 2 * CW; cx = 16
legs(o, cx, 5)
d.rounded_rectangle([o + 8, 25, o + 23, 47], 3, fill=HD2); d.rectangle([o + 9, 26, o + 22, 27], fill=HD1); d.rectangle([o + 8, 44, o + 23, 47], fill=HD3)
d.rounded_rectangle([o + 11, 37, o + 20, 42], 1, fill=HD3); d.line([(o + 14, 27), (o + 14, 32)], fill=WT); d.line([(o + 17, 27), (o + 17, 32)], fill=WT)
d.rounded_rectangle([o + 4, 26, o + 7, 41], 2, fill=HD2); d.rounded_rectangle([o + 24, 26, o + 27, 41], 2, fill=HD2); d.rectangle([o + 4, 42, o + 7, 44], fill=SK); d.rectangle([o + 24, 42, o + 27, 44], fill=SK)
d.rounded_rectangle([o + 7, 9, o + 24, 25], 5, fill=SK); d.rectangle([o + 7, 22, o + 24, 25], fill=SKS); d.rectangle([o + 7, 11, o + 24, 14], fill=HR); d.rectangle([o + 7, 14, o + 9, 18], fill=HR); d.rectangle([o + 22, 14, o + 24, 17], fill=HR); d.line([(o + 12, 14), (o + 16, 14)], fill=HRL)
d.rectangle([o + 11, 16, o + 12, 19], fill=EY); d.rectangle([o + 19, 16, o + 20, 19], fill=EY); d.point((o + 11, 16), fill=WT); d.point((o + 19, 16), fill=WT)
d.rectangle([o + 9, 20, o + 10, 21], fill=BL); d.rectangle([o + 21, 20, o + 22, 21], fill=BL); d.line([(o + 14, 22), (o + 17, 22)], fill=MO); d.point((o + 13, 21), fill=MO); d.point((o + 18, 21), fill=MO)
hat(o, 6, 25)
# BACK (cell 3)
o = 3 * CW
legs(o, cx, 5)
d.rounded_rectangle([o + 8, 25, o + 23, 47], 3, fill=HD2); d.rectangle([o + 8, 44, o + 23, 47], fill=HD3); d.rounded_rectangle([o + 10, 25, o + 21, 33], 3, fill=HD3)
d.rounded_rectangle([o + 4, 26, o + 7, 41], 2, fill=HD2); d.rounded_rectangle([o + 24, 26, o + 27, 41], 2, fill=HD2); d.rectangle([o + 4, 42, o + 7, 44], fill=SK); d.rectangle([o + 24, 42, o + 27, 44], fill=SK)
d.rounded_rectangle([o + 7, 9, o + 24, 25], 5, fill=HR); d.rectangle([o + 9, 22, o + 22, 25], fill=SKS); d.line([(o + 10, 15), (o + 20, 15)], fill=HRL)
hat(o, 6, 25, True)
# SIDE (cell 1): narrower, facing right
o = CW; cx = 15
d.rectangle([o + 12, 47, o + 17, 56], fill=JN); d.rounded_rectangle([o + 11, 56, o + 20, 60], 1, fill=SH); d.line([(o + 11, 60), (o + 20, 60)], fill=SHD)
d.rounded_rectangle([o + 10, 25, o + 20, 47], 3, fill=HD2); d.rectangle([o + 10, 44, o + 20, 47], fill=HD3); d.rounded_rectangle([o + 13, 27, o + 17, 42], 2, fill=HD3); d.rectangle([o + 13, 42, o + 16, 44], fill=SK)
d.rounded_rectangle([o + 8, 9, o + 22, 25], 5, fill=SK); d.rectangle([o + 8, 11, o + 15, 20], fill=HR); d.rectangle([o + 8, 11, o + 22, 14], fill=HR); d.rectangle([o + 19, 16, o + 20, 19], fill=EY); d.point((o + 19, 16), fill=WT); d.rectangle([o + 20, 20, o + 21, 21], fill=BL); d.point((o + 21, 22), fill=MO)
d.rectangle([o + 12, 15, o + 13, 18], fill=SKS)
hat(o, 7, 23)
# TOP (cell 0): looking down — the hat circle, shoulders, the bobble
o = 0
d.rounded_rectangle([o + 4, 22, o + 27, 40], 5, fill=HD2); d.ellipse([o + 7, 20, o + 24, 41], fill=WT); d.ellipse([o + 9, 22, o + 22, 39], fill=RH); d.ellipse([o + 13, 27, o + 18, 33], fill=RHD); d.ellipse([o + 20, 26, o + 25, 31], fill=WT)
im.save('../img/guy2_views.png'); print('ok')
