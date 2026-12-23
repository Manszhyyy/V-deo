"""Чёткость для сжатого 720p-видео (броски сбоку): Real-ESRGAN general-x4v3 в ONNX, кадры → 1080x1920.
python edge_sr.py МОДЕЛЬ.onnx IN_DIR OUT_DIR НОМЕР ВСЕГО   (несколько процессов: НОМЕР 0..ВСЕГО-1; ~2 с на кадр на 4 ядрах)"""
import glob, os, sys
import cv2, numpy as np, onnxruntime as ort
model, src, out, k, n = *sys.argv[1:4], int(sys.argv[4]), int(sys.argv[5])
o = ort.SessionOptions(); o.intra_op_num_threads = 1
m = ort.InferenceSession(model, o, providers=['CPUExecutionProvider'])
for p in sorted(glob.glob(src + '/*.png'))[k::n]:
    im = cv2.imread(p); a = cv2.resize(im, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA)   # уменьшение убирает квадратики сжатия
    y = m.run(None, {'x': np.ascontiguousarray(a[:, :, ::-1].transpose(2, 0, 1)[None], np.float32) / 255})[0][0].clip(0, 1).transpose(1, 2, 0)[:, :, ::-1]
    y = cv2.resize(y, (1080, 1920), interpolation=cv2.INTER_AREA) * 255
    y = y * .85 + cv2.resize(im, (1080, 1920), interpolation=cv2.INTER_CUBIC) * .15
    cv2.imwrite(f'{out}/{os.path.basename(p)}', np.clip(y, 0, 255).astype(np.uint8))
