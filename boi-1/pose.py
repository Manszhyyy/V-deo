import sys, glob, json, cv2, numpy as np, onnxruntime as ort, time
model, out, k, n = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
o = ort.SessionOptions(); o.intra_op_num_threads = 1; s = ort.InferenceSession(model, o, providers=['CPUExecutionProvider'])
def infer(im, x0, y0, w, h):   # вырез -> 640
    c = im[max(0, y0):y0 + h, max(0, x0):x0 + w]; r = 640 / max(c.shape[:2]); a = cv2.resize(c, None, fx=r, fy=r, interpolation=cv2.INTER_CUBIC); b = np.full((640, 640, 3), 114, np.uint8); b[:a.shape[0], :a.shape[1]] = a
    y = s.run(None, {'images': b[:, :, ::-1].transpose(2, 0, 1)[None].astype(np.float32) / 255})[0][0].T; y = y[y[:, 4] > .25]
    if not len(y): return []
    bx = np.stack([y[:, 0] - y[:, 2] / 2, y[:, 1] - y[:, 3] / 2, y[:, 2], y[:, 3]], 1); keep = np.array(cv2.dnn.NMSBoxes(bx.tolist(), y[:, 4].tolist(), .25, .7)).flatten(); res = []
    for i in keep:
        kp = y[i, 5:].reshape(17, 3).copy(); kp[:, :2] = kp[:, :2] / r + [max(0, x0), max(0, y0)]; b4 = bx[i] / r; b4[0] += max(0, x0); b4[1] += max(0, y0); res.append(dict(c=float(y[i, 4]), b=b4.tolist(), k=kp.tolist()))
    return res
crop = json.load(open('crop.json')) if out == 'kp2' else None; t = time.time()
for p in sorted(glob.glob('fr/*.jpg'))[k::n]:
    im = cv2.imread(p); f = p[3:6]; json.dump(infer(im, *(crop[f] if crop else (0, 0, 1024, 576))), open(f'{out}/{f}.json', 'w'))
print(k, round(time.time() - t))
