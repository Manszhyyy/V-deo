from PIL import Image, ImageDraw, ImageFilter, ImageChops
import numpy as np
B='brand/'; BG=(20,26,51); W,H=2560,1440
cv=Image.new('RGB',(W,H),(7,7,12)); L=Image.new('RGB',(W,H),(0,0,0)); d=ImageDraw.Draw(L)
for x in (640,1280,1920): d.polygon([(x-60,0),(x+60,0),(x+420,1440),(x-420,1440)],fill=(34,32,30))
L=L.filter(ImageFilter.GaussianBlur(40)); cv=ImageChops.add(cv,L)
G=Image.new('RGB',(W,H),(0,0,0)); ImageDraw.Draw(G).ellipse((500,350,2060,1200),fill=(48,14,18)); cv=ImageChops.add(cv,G.filter(ImageFilter.GaussianBlur(260)))
F=Image.new('RGB',(W,H),(0,0,0)); ImageDraw.Draw(F).rectangle((0,1180,W,H),fill=(16,16,22)); cv=ImageChops.lighter(cv,F)
def mask(im, fade=0):
    a=np.asarray(im).astype(int); m=np.clip((np.abs(a-np.array(BG)).sum(2)-18)*12,0,255).astype('uint8')
    if fade: h=m.shape[0]; m[h-fade:]=(m[h-fade:]*np.linspace(1,0,fade)[:,None]).astype('uint8')
    return Image.fromarray(m).filter(ImageFilter.GaussianBlur(1))
def put(src,box,hh,cx,by=None,cy=None,fade=0):
    im=Image.open(B+src).convert('RGB').crop(box); w=round(im.width*hh/im.height); f=round(fade*hh/im.height); im=im.resize((w,hh),Image.LANCZOS)
    y=by-hh if by is not None else cy-hh//2; cv.paste(im,(cx-w//2,y),mask(im,f))
import random
random.seed(7); N=Image.new('RGB',(W,H),(0,0,0)); nd=ImageDraw.Draw(N)
for side in (0,1):
    pts=[((random.uniform(80,560) if side==0 else random.uniform(2010,2480)), random.uniform(380,1080)) for _ in range(22)]
    for i,a in enumerate(pts):
        for b in pts[i+1:]:
            if ((a[0]-b[0])**2+(a[1]-b[1])**2)**.5<230: nd.line([a,b],fill=(70,90,170),width=3)
    for (x,y) in pts: nd.ellipse((x-9,y-9,x+9,y+9),fill=(150,220,255))
glow=N.filter(ImageFilter.GaussianBlur(10)); cv=ImageChops.add(cv,glow); cv=ImageChops.add(cv,N.point(lambda v:int(v*.7)))
put('t_11.7.jpg',(0,580,1080,1200),500,1280,cy=715)
d=ImageDraw.Draw(cv); c=60
for x,y,dx,dy in [(560,540,1,1),(2000,540,-1,1),(560,900,1,-1),(2000,900,-1,-1)]: d.line([(x,y+dy*c),(x,y),(x+dx*c,y)],fill=(255,200,58),width=6)
cv.save('/home/user/V-deo/branding/banner_youtube_2d.png'); sv=cv.resize((1280,720)); ImageDraw.Draw(sv).rectangle((253,254,1026,465),outline=(0,255,0),width=2); sv.save(B+'ban_safe.jpg')
for i,t in ((2,'10.7'),): Image.open(B+f't_{t}.jpg').crop((0,420,1080,1500)).resize((1024,1024),Image.LANCZOS).save(f'/home/user/V-deo/branding/avatar_{"boec" if i==1 else "nazvanie"}.png')
print('ok')
