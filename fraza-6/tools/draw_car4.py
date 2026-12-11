# a festive retro car with a fir tree tied on the roof: 4 orthographic views (TOP, SIDE nose right, FRONT, BACK), each cell 48x44
from PIL import Image, ImageDraw
K = 2
CW, CH = 48, 44
im = Image.new('RGBA', (CW * 4 * K, CH * K), (0, 0, 0, 0)); _d = ImageDraw.Draw(im)
def _p(v):
    if isinstance(v, (list, tuple)) and v and isinstance(v[0], (list, tuple)): return [(x * K, y * K) for x, y in v]
    return [c * K for c in v]
class _D:
    def rectangle(s, b, fill=None): x0, y0, x1, y1 = b; _d.rectangle([x0 * K, y0 * K, x1 * K + K - 1, y1 * K + K - 1], fill=fill)
    def rounded_rectangle(s, b, r, fill=None): x0, y0, x1, y1 = b; _d.rounded_rectangle([x0 * K, y0 * K, x1 * K + K - 1, y1 * K + K - 1], r * K, fill=fill)
    def ellipse(s, b, fill=None): x0, y0, x1, y1 = b; _d.ellipse([x0 * K, y0 * K, x1 * K + K - 1, y1 * K + K - 1], fill=fill)
    def polygon(s, pts, fill=None): _d.polygon([(x * K + (K - 1) / 2, y * K + (K - 1) / 2) for x, y in pts], fill=fill)
    def line(s, pts, fill=None, width=1): _d.line([(x * K + (K - 1) / 2, y * K + (K - 1) / 2) for x, y in pts], fill=fill, width=width * K)
    def point(s, p, fill=None): x, y = p; _d.ellipse([x * K, y * K, x * K + K - 1, y * K + K - 1], fill=fill)
d = _D()
R1, R2, R3 = (232, 70, 58, 255), (196, 44, 40, 255), (140, 26, 30, 255)          # body: light, mid, shadow
G1, G2, G3 = (88, 178, 98, 255), (46, 132, 72, 255), (26, 88, 52, 255)          # tree
GL, GLH = (150, 214, 245, 255), (232, 248, 255, 255)                           # glass, glint
CR, CRD = (226, 230, 238, 255), (150, 156, 170, 255)                           # chrome
TY, HB = (34, 32, 40, 255), (200, 204, 214, 255)                               # tyre, hub
YL, RL, WH, BR = (255, 222, 110, 255), (255, 72, 72, 255), (250, 250, 250, 255), (120, 78, 46, 255)
ORN = [(255, 60, 70, 255), (255, 210, 70, 255), (90, 170, 255, 255), (255, 255, 255, 255)]
def tree(o, x0, x1, ybase, apex_y):   # three tiers, wider at the bottom, ornaments and a star
    cx = (x0 + x1) / 2; tiers = [(ybase, x0, x1), (ybase - 5, x0 + 2, x1 - 2), (ybase - 9, x0 + 4, x1 - 4)]
    for i, (yb, a, b) in enumerate(tiers):
        top = yb - 7 if i < 2 else apex_y
        d.polygon([(o + a, yb), (o + b, yb), (o + cx + .5, top)], fill=G2); d.polygon([(o + a, yb), (o + cx, top), (o + cx - 1, yb)], fill=G1); d.line([(o + cx + 1, yb - 1), (o + b - 1, yb - 1)], fill=G3)
    for k, (dx, dy) in enumerate([(-4, -2), (3, -3), (-1, -7), (2, -11), (-3, -12), (0, -4)]): d.point((o + cx + dx, ybase + dy), fill=ORN[k % 4])
    d.point((o + cx, apex_y - 1), fill=YL); d.point((o + cx - 1, apex_y), fill=YL); d.point((o + cx + 1, apex_y), fill=YL)
    d.line([(o + x0 + 2, ybase + 1), (o + x1 - 2, ybase + 1)], fill=BR)       # the rope that ties it down
# ---- SIDE (cell 1): length x 4..43, wheels at 12 and 35
o = CW
d.rounded_rectangle([o + 4, 25, o + 43, 36], 3, fill=R2); d.line([(o + 6, 25), (o + 41, 25)], fill=R1); d.line([(o + 5, 26), (o + 42, 26)], fill=R1); d.rectangle([o + 5, 34, o + 42, 36], fill=R3)
d.polygon([(o + 13, 25), (o + 16, 17), (o + 31, 17), (o + 35, 25)], fill=R2); d.line([(o + 16, 17), (o + 31, 17)], fill=R1)
d.polygon([(o + 15, 24), (o + 17, 19), (o + 22, 19), (o + 22, 24)], fill=GL); d.polygon([(o + 24, 24), (o + 24, 19), (o + 30, 19), (o + 33, 24)], fill=GL); d.line([(o + 18, 20), (o + 17, 22)], fill=GLH); d.line([(o + 26, 20), (o + 25, 22)], fill=GLH)
d.line([(o + 23, 25), (o + 23, 33)], fill=R3); d.point((o + 26, 28), fill=CR)                       # door seam, handle
d.rectangle([o + 41, 31, o + 44, 33], fill=CR); d.rectangle([o + 3, 31, o + 6, 33], fill=CR); d.rectangle([o + 42, 27, o + 43, 28], fill=YL); d.rectangle([o + 4, 27, o + 5, 28], fill=RL)
for cx in (12, 35): d.ellipse([o + cx - 5, 31, o + cx + 5, 41], fill=TY); d.ellipse([o + cx - 2, 34, o + cx + 2, 38], fill=HB); d.point((o + cx, 36), fill=CRD)
tree(o, 15, 33, 16, 3)
# ---- TOP (cell 0): length x 4..43, width y 11..32
o = 0
d.rounded_rectangle([o + 4, 11, o + 43, 32], 4, fill=R2); d.line([(o + 6, 12), (o + 41, 12)], fill=R1); d.line([(o + 6, 31), (o + 41, 31)], fill=R3)
d.rectangle([o + 32, 13, o + 35, 30], fill=GL); d.rectangle([o + 12, 13, o + 14, 30], fill=GL); d.line([(o + 33, 14), (o + 33, 18)], fill=GLH)
d.ellipse([o + 15, 12, o + 32, 31], fill=G2); d.ellipse([o + 17, 14, o + 30, 29], fill=G1); d.ellipse([o + 21, 18, o + 26, 25], fill=G2)
for k, (x, y) in enumerate([(18, 17), (28, 15), (22, 27), (29, 25), (24, 21), (17, 24)]): d.point((o + x, y), fill=ORN[k % 4])
d.point((o + 23, 21), fill=YL); d.line([(o + 16, 21), (o + 31, 21)], fill=BR)
d.rectangle([o + 42, 13, o + 43, 15], fill=YL); d.rectangle([o + 42, 28, o + 43, 30], fill=YL)
# ---- FRONT (cell 2): width x 13..34
o = 2 * CW
d.rounded_rectangle([o + 13, 25, o + 34, 36], 3, fill=R2); d.line([(o + 15, 25), (o + 32, 25)], fill=R1); d.rectangle([o + 14, 34, o + 33, 36], fill=R3)
d.polygon([(o + 15, 25), (o + 17, 17), (o + 30, 17), (o + 32, 25)], fill=R2); d.polygon([(o + 17, 24), (o + 18, 19), (o + 29, 19), (o + 30, 24)], fill=GL); d.line([(o + 19, 20), (o + 18, 23)], fill=GLH)
d.ellipse([o + 14, 27, o + 18, 31], fill=YL); d.ellipse([o + 29, 27, o + 33, 31], fill=YL); d.point((o + 15, 28), fill=WH); d.point((o + 30, 28), fill=WH)
d.rectangle([o + 20, 28, o + 27, 31], fill=(60, 60, 70, 255)); [d.line([(o + 20, y), (o + 27, y)], fill=CRD) for y in (29, 31)]
d.rectangle([o + 12, 32, o + 35, 33], fill=CR); d.rectangle([o + 13, 36, o + 16, 41], fill=TY); d.rectangle([o + 31, 36, o + 34, 41], fill=TY)
tree(o, 15, 32, 16, 3)
# ---- BACK (cell 3)
o = 3 * CW
d.rounded_rectangle([o + 13, 25, o + 34, 36], 3, fill=R2); d.line([(o + 15, 25), (o + 32, 25)], fill=R1); d.rectangle([o + 14, 34, o + 33, 36], fill=R3)
d.polygon([(o + 15, 25), (o + 17, 17), (o + 30, 17), (o + 32, 25)], fill=R2); d.polygon([(o + 17, 24), (o + 18, 19), (o + 29, 19), (o + 30, 24)], fill=GL)
d.rectangle([o + 14, 27, o + 16, 30], fill=RL); d.rectangle([o + 31, 27, o + 33, 30], fill=RL); d.rectangle([o + 20, 29, o + 27, 31], fill=WH); d.line([(o + 21, 30), (o + 26, 30)], fill=(40, 40, 60, 255))
d.rectangle([o + 12, 32, o + 35, 33], fill=CR); d.rectangle([o + 13, 36, o + 16, 41], fill=TY); d.rectangle([o + 31, 36, o + 34, 41], fill=TY)
tree(o, 15, 32, 16, 3)
# ---- festive extras: snow on the roof and hood, a garland of coloured lights along the body, a wreath on the grille / boot
SN, SNS = (250, 252, 255, 255), (214, 226, 246, 255)
LC = [(255, 70, 80, 255), (255, 220, 80, 255), (90, 200, 255, 255), (120, 255, 140, 255)]
o = CW   # side
d.line([(o + 5, 24), (o + 13, 24)], fill=SN); d.line([(o + 35, 24), (o + 42, 24)], fill=SN); d.line([(o + 6, 25), (o + 12, 25)], fill=SNS)
for i, x in enumerate(range(6, 43, 3)): d.point((o + x, 30 + (1 if i % 2 else 0)), fill=LC[i % 4])
o = 0    # top: snow on hood and boot
d.rectangle([o + 37, 13, o + 41, 30], fill=SN); d.rectangle([o + 6, 13, o + 10, 30], fill=SN); d.line([(o + 38, 14), (o + 38, 29)], fill=SNS)
for i, y in enumerate(range(13, 31, 3)): d.point((o + 4, y), fill=LC[i % 4]); d.point((o + 43, y), fill=LC[(i + 2) % 4])
for o, back in ((2 * CW, False), (3 * CW, True)):   # front and back
    d.line([(o + 14, 24), (o + 33, 24)], fill=SN)
    for i, x in enumerate(range(14, 34, 3)): d.point((o + x, 26), fill=LC[i % 4])
    d.ellipse([o + 20, 27, o + 27, 34], fill=(46, 132, 72, 255)); d.ellipse([o + 22, 29, o + 25, 32], fill=(0, 0, 0, 0) if False else (30, 90, 52, 255))
    d.point((o + 21, 28), fill=LC[0]); d.point((o + 26, 33), fill=LC[1]); d.point((o + 26, 28), fill=LC[2])
    d.polygon([(o + 22, 33), (o + 25, 33), (o + 26, 36), (o + 21, 36)], fill=(220, 40, 50, 255))
im.save('../img/car4_views.png'); print('ok')
