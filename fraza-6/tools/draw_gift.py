# a gift box with a ribbon and a big bow: 4 views (TOP, SIDE, FRONT, BACK), each cell 64x64, drawn at 2x detail
from PIL import Image, ImageDraw
C = 64
im = Image.new('RGBA', (C * 4, C), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
B1, B2, B3 = (64, 150, 230, 255), (40, 112, 200, 255), (26, 78, 150, 255)     # box blue: light, mid, shade
R1, R2 = (255, 214, 90, 255), (214, 160, 40, 255)                             # gold ribbon
DOT = (255, 255, 255, 255)
def front(o):
    d.rectangle([o + 10, 22, o + 53, 61], fill=B2); d.rectangle([o + 10, 22, o + 53, 25], fill=B1); d.rectangle([o + 10, 57, o + 53, 61], fill=B3)
    for y in range(29, 57, 8):
        for x in range(14, 52, 8): d.ellipse([o + x + (4 if (y // 8) % 2 else 0), y, o + x + 2 + (4 if (y // 8) % 2 else 0), y + 2], fill=DOT)
    d.rectangle([o + 7, 15, o + 56, 24], fill=B1); d.rectangle([o + 7, 22, o + 56, 24], fill=B3)          # lid
    d.rectangle([o + 28, 15, o + 35, 61], fill=R2); d.rectangle([o + 29, 15, o + 31, 61], fill=R1)        # ribbon down
    d.ellipse([o + 14, 3, o + 31, 16], fill=R2); d.ellipse([o + 32, 3, o + 49, 16], fill=R2); d.ellipse([o + 17, 6, o + 28, 13], fill=B3); d.ellipse([o + 35, 6, o + 46, 13], fill=B3)
    d.ellipse([o + 27, 9, o + 36, 17], fill=R1)                                                            # knot
front(2 * C); front(3 * C); front(C)
# TOP: the lid with a ribbon cross and the bow from above
o = 0; d.rectangle([o + 7, 7, o + 56, 56], fill=B1); d.rectangle([o + 7, 53, o + 56, 56], fill=B3)
d.rectangle([o + 28, 7, o + 35, 56], fill=R2); d.rectangle([o + 7, 28, o + 56, 35], fill=R2); d.rectangle([o + 29, 7, o + 31, 56], fill=R1)
d.ellipse([o + 14, 22, o + 31, 41], fill=R2); d.ellipse([o + 32, 22, o + 49, 41], fill=R2); d.ellipse([o + 27, 27, o + 36, 36], fill=R1)
im.save('../img/gift_views.png'); print('ok')
