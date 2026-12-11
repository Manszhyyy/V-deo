# 4 orthographic views of a chibi pixel guy (blue hoodie, black swept hair): TOP, SIDE, FRONT, BACK, each 24x40
from PIL import Image, ImageDraw
Wd, Hd = 24, 40
SK=(240,196,160,255); HD=(51,82,176,255); HDD=(36,60,140,255); HR=(30,24,36,255); PN=(42,44,54,255); SH=(240,240,236,255); EY=(20,14,18,255); OR=(217,119,87,255)
im=Image.new('RGBA',(Wd*4,Hd),(0,0,0,0)); d=ImageDraw.Draw(im)
def body(o, front=True, back=False):
    d.rectangle([o+8,32,o+11,37],fill=PN); d.rectangle([o+12,32,o+15,37],fill=PN)          # legs
    d.rectangle([o+7,37,o+11,39],fill=SH); d.rectangle([o+12,37,o+16,39],fill=SH)          # shoes
    d.rectangle([o+6,20,o+17,32],fill=HD); d.rectangle([o+4,21,o+5,30],fill=HD); d.rectangle([o+18,21,o+19,30],fill=HD)  # torso + arms
    d.rectangle([o+4,30,o+5,31],fill=SK); d.rectangle([o+18,30,o+19,31],fill=SK)
    d.rectangle([o+5,4,o+18,19],fill=SK)                                                     # head
    if back: d.rectangle([o+5,3,o+18,14],fill=HR); d.rectangle([o+8,22,o+15,29],fill=HDD)
    else:
        d.rectangle([o+5,3,o+18,7],fill=HR); d.rectangle([o+5,7,o+6,10],fill=HR); d.rectangle([o+15,7,o+18,9],fill=HR)
        d.rectangle([o+8,11,o+9,13],fill=EY); d.rectangle([o+14,11,o+15,13],fill=EY); d.rectangle([o+10,16,o+13,16],fill=(120,40,48,255))
        d.rectangle([o+10,24,o+13,26],fill=OR)                                                # little orange logo-less patch
# TOP (looking down: hair circle + shoulders), drawn in a 24x24 area at the top-left of its cell? use full cell: width x depth
o=0; d.rectangle([o+4,14,o+19,25],fill=HD); d.ellipse([o+5,11,o+18,27],fill=HR)
# SIDE (profile, facing right): narrower
o=Wd; d.rectangle([o+9,32,o+13,37],fill=PN); d.rectangle([o+9,37,o+15,39],fill=SH); d.rectangle([o+8,20,o+15,32],fill=HD); d.rectangle([o+10,21,o+12,30],fill=HDD)
d.rectangle([o+7,4,o+16,19],fill=SK); d.rectangle([o+7,3,o+16,8],fill=HR); d.rectangle([o+7,8,o+10,14],fill=HR); d.rectangle([o+14,11,o+14,13],fill=EY)
body(2*Wd); body(3*Wd, back=True)
im.save('guy_views.png')
