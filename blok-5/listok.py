import cv2,numpy as np,glob   # проверочный лист оружия и скинов
L=[]
for f in sorted(glob.glob('out/p_*.png')+glob.glob('out/f_*.png')):
    a=cv2.imread(f,-1).astype(np.float32); m=a[...,3:]/255; a=a[...,:3]*m+np.float32((88,78,70))*(1-m); h,w=a.shape[:2]; k=min(480/w,268/h); b=np.full((268,480,3),60,np.float32); a=cv2.resize(a,(int(w*k),int(h*k)),interpolation=3); b[:a.shape[0],:a.shape[1]]=a; L.append(b)
L+=[L[0]*0]*(-len(L)%4); cv2.imwrite('out/l.jpg',np.vstack([np.hstack(L[i:i+4]) for i in range(0,len(L),4)]))
