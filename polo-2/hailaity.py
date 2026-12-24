"""Хайлайты: 9 голов под звук из видео с Пряником (дроп 9,97 с, хлопки 11,51/13,59/15,68/17,76, финальный удар 20,41). Обычная скорость, без эффектов и звука.
python hailaity.py UPLOADS OUT [SR.onnx]   — без модели быстрый черновик, с моделью края чётче (смесь пополам, чтобы лица не «рисовались»)"""
import glob, subprocess, sys
import numpy as np
from PIL import Image
U, OUT = sys.argv[1:3]; M = sys.argv[3] if len(sys.argv) > 3 else None; FPS = 24; W, H = 1080, 1920
# (файл, момент-ключ в исходнике, когда он должен быть в ролике, начало клипа в ролике, центр x, центр y, приближение)
T = [('f1cf4da5', 27.53, 1.62, 0, .40, .57, 1.5),        # мяч в сетке
     ('ad6b9b48', 85.40, 4.23, 2.67, .62, .57, 1.45),
     ('f1cf4da5', 5.97, 6.32, 4.75, .375, .57, 1.45),
     ('ad6b9b48', 38.30, 8.40, 6.84, .66, .57, 1.5),
     ('41de90bb', 35.40, 9.95, 8.93, .48, .50, 1.25),    # взрыв из воды ровно на дроп
     ('41de90bb', 64.00, 13.59, 12.04, .60, .60, 1.4),
     ('f1cf4da5', 18.33, 15.68, 14.13, .345, .58, 1.45),
     ('ad6b9b48', 214.38, 17.76, 16.21, .44, .58, 1.45),
     ('29d66e41', 4.36, 20.41, 18.30, .47, .53, 1.5)]    # тишина → мяч в сетке на последний удар
END = 22.25
if M:
    import onnxruntime as ort; S = ort.InferenceSession(M); N = S.get_inputs()[0].name
def sharp(a):
    im = Image.fromarray(a); x = np.asarray(im.resize((360, 640), Image.LANCZOS), 'f4').transpose(2, 0, 1)[None] / 255
    y = (S.run(None, {N: x})[0][0].clip(0, 1) * 255).round().astype('u1').transpose(1, 2, 0); y = np.asarray(Image.fromarray(y).resize((W, H), Image.LANCZOS), 'f4')
    return (a * .5 + y * .5).round().astype('u1')
enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-crf', '17', '-maxrate', '30M', '-bufsize', '30M', '-preset', 'medium',
                        '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
for i, (f, key, at, st, cx, cy, z) in enumerate(T):
    n = round((T[i + 1][3] if i + 1 < len(T) else END) * FPS) - round(st * FPS); s = 1 / z; x0, y0 = [min(max(c - s / 2, 0), 1 - s) for c in (cx, cy)]
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', f'{key - (at - round(st * FPS) / FPS):.4f}', '-i', glob.glob(f'{U}/{f}*')[0], '-an', '-vf', f'fps={FPS},crop=iw*{s:.4f}:ih*{s:.4f}:iw*{x0:.4f}:ih*{y0:.4f},scale={W}:{H}:flags=lanczos:in_color_matrix=bt709', '-frames:v', str(n), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    k = 0
    while len(b := p.stdout.read(W * H * 3)) == W * H * 3:
        a = np.frombuffer(b, 'u1').reshape(H, W, 3); k += 1; enc.stdin.write((sharp(a) if M and not f.startswith('29d') else a).tobytes())
    print(i, f, k, 'из', n, flush=True); assert k == n
enc.stdin.close(); enc.wait()
