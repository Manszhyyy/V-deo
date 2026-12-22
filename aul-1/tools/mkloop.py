import numpy as np,soundfile as sf,sys
x,sr=sf.read(sys.argv[1]); P=5.143; A=12.51; out=sys.argv[2]
seg=x[int(A*sr):int((A+2*P)*sr)].copy()
# заменить посторонний звук ~18.4-19.6 с тем же местом на 2 такта раньше
a,b=18.35,19.7; xf=int(.02*sr)
i0,i1=int((a-A)*sr),int((b-A)*sr); src=x[int((a-P)*sr):int((a-P)*sr)+(i1-i0)]
w=np.ones(i1-i0); w[:xf]=np.linspace(0,1,xf); w[-xf:]=np.linspace(1,0,xf)
seg[i0:i1]=seg[i0:i1]*(1-w[:,None])+src*w[:,None]
# 4 круга с короткой связкой на стыке
n=len(seg); f=int(.006*sr); seg[:f]*=np.linspace(0,1,f)[:,None]; seg[-f:]*=np.linspace(1,0,f)[:,None]
sf.write(out,np.tile(seg,(4,1)),sr)
