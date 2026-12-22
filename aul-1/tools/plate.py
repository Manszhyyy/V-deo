from PIL import Image,ImageDraw,ImageFont
W,H=1040,224
im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
d.rounded_rectangle([0,0,W-1,H-1],radius=18,fill=(250,250,246,255),outline=(15,15,15,255),width=8)
# флаг + KZ слева
d.rectangle([22,22,152,108],fill=(0,175,202,255))
d.ellipse([67,36,107,76],fill=(254,197,0,255))
d.arc([62,70,112,100],200,340,fill=(254,197,0,255),width=6)
f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',78)
d.text((87,162),'KZ',font=f,fill=(10,10,10,255),anchor='mm')
# номер (сжатый по ширине шрифт)
def txt(s,cx,size,wscale):
    F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',size)
    b=F.getbbox(s); t=Image.new('RGBA',(b[2]+10,b[3]+10),(0,0,0,0)); ImageDraw.Draw(t).text((5,0),s,font=F,fill=(10,10,10,255))
    t=t.resize((int(t.width*wscale),t.height)); im.alpha_composite(t,(int(cx-t.width/2),int(H/2-t.height/2-6)))
txt('777 BAI',500,170,0.78)
d.line([(842,26),(842,H-26)],fill=(15,15,15,255),width=6)
txt('01',940,170,0.78)
im.save('plate.png')
