import json,numpy as np
from PIL import Image,ImageFilter
R=np.array(json.load(open('track.json')))[:67]
# сглаживание дрожания
K=np.array([1,2,3,2,1],float);K/=K.sum()
Rs=R.copy()
for c in range(4):
    p=np.pad(R[:,c],2,mode='edge'); Rs[:,c]=np.convolve(p,K,'valid')
# выход из кадра вправо (по кадрам 66..72, вручную)
man={66:[500,928,142,40],68:[540,950,152,40],70:[592,980,158,42],72:[700,1015,160,42]}
B={i:Rs[i].tolist() for i in range(0,64)}
ks=sorted(man)
for i in range(64,73):
    if i<66: a,b,ia,ib=Rs[63].tolist(),man[66],63,66
    else:
        ia=max(k for k in ks if k<=i); ib=min([k for k in ks if k>=i] or [72]); a,b=man[ia],man[ib]
    t=0 if ib==ia else (i-ia)/(ib-ia); B[i]=[a[j]+(b[j]-a[j])*t for j in range(4)]
P=Image.open('plate.png')
tint=np.array([0.80,0.78,0.70,1.0])
for i in range(134):
    f=Image.open('f/%03d.png'%(i+1)).convert('RGBA')
    if i in B:
        x,y,w,h=B[i]; m=2*w/58; x+=m; y+=m*0.9; w-=2*m; h-=1.8*m
        p=P.resize((max(2,round(w)),max(2,round(h))),Image.LANCZOS)
        a=np.array(p).astype(float)*tint; p=Image.fromarray(a.clip(0,255).astype('uint8'))
        p=p.filter(ImageFilter.GaussianBlur(0.5 if w<80 else 0.8))
        f.alpha_composite(p,(round(x),round(y))) if round(x)+p.width<=720 else f.alpha_composite(p.crop((0,0,720-round(x),p.height)),(round(x),round(y))) if round(x)<720 else None
    f.convert('RGB').save('o%03d.png'%(i+1))
