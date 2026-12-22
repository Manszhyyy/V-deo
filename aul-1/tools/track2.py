import cv2,numpy as np,json
f0=cv2.imread('f/001.png',0); T0=f0[750:768,442:500].astype(np.float32)  # plate with 2px margin
B=[442,750,58,18]; res=[B]; S=1.0; vx=vy=0
for i in range(1,76):
    cur=cv2.imread('f/%03d.png'%(i+1),0).astype(np.float32)
    x,y,w,h=res[-1]; best=None
    for s in np.arange(S*0.98,S*1.045,0.004):
        t=cv2.resize(T0,None,fx=s,fy=s,interpolation=cv2.INTER_AREA)
        px,py=x+vx,y+vy
        X0=max(0,int(px-25)); Y0=max(0,int(py-20)); X1=min(cur.shape[1],int(px+t.shape[1]+25)); Y1=min(cur.shape[0],int(py+t.shape[0]+20))
        win=cur[Y0:Y1,X0:X1]
        if win.shape[0]<t.shape[0] or win.shape[1]<t.shape[1]: continue
        r=cv2.matchTemplate(win,t,cv2.TM_CCOEFF_NORMED); _,mv,_,ml=cv2.minMaxLoc(r)
        if best is None or mv>best[0]: best=(mv,s,X0+ml[0],Y0+ml[1],t.shape)
    mv,S,tx,ty,sh=best
    nvx,nvy=tx-x,ty-y; vx,vy=.5*vx+.5*nvx,.5*vy+.5*nvy
    res.append([tx,ty,sh[1],sh[0]])
    if i%6==0: print(i,round(mv,3),res[-1],round(S,3))
json.dump([[float(v) for v in r] for r in res],open('track.json','w'))
