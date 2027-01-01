# sh list.sh t1 t2 … → out/l.jpg (8 в ряд)
rm -f out/t_*.jpg; echo "$@" | tr ' ' '\n' | FULL=1 xargs -P4 -n$(( ($#+3)/4 )) node render.cjs t
/home/user/lemomo-ai/lemo-opuscar/.venv/bin/python - "$@" <<'P'
import cv2,sys,numpy as np
a=[cv2.resize(cv2.imread(f'out/t_{x}.jpg'),(270,480),interpolation=cv2.INTER_AREA) for x in sys.argv[1:]]; [cv2.putText(i,x,(5,20),0,.55,(0,0,255),2) for i,x in zip(a,sys.argv[1:])]; a+=[np.zeros_like(a[0])]*(-len(a)%8); cv2.imwrite('out/l.jpg',np.vstack([np.hstack(a[i:i+8]) for i in range(0,len(a),8)]))
P
