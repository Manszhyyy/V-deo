import numpy as np, onnxruntime as ort, sys, glob, os
from PIL import Image
sess=ort.InferenceSession(sys.argv[1],providers=['CPUExecutionProvider']); inp=sess.get_inputs()[0].name
for f in sorted(glob.glob(sys.argv[2]+'/*.png')):
    im=Image.open(f).convert('RGB'); w,h=im.size; H=518; Wd=int(round(w*H/h/14))*14
    x=np.asarray(im.resize((Wd,H),Image.BICUBIC),np.float32)/255; x=(x-[.485,.456,.406])/[.229,.224,.225]
    d=sess.run(None,{inp:x.transpose(2,0,1)[None].astype(np.float32)})[0][0]
    d=(d-d.min())/(d.max()-d.min()); out=os.path.join(sys.argv[3],os.path.basename(f).replace('.png','_d.png'))
    Image.fromarray((d*255).astype(np.uint8)).resize((w,h),Image.BICUBIC).save(out); print(out)
