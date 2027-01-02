"""python tekstury.py <папка zap> → igra/oru/*.webp + *.json"""
import cv2, glob, os, sys, shutil
os.makedirs('igra/oru', exist_ok=True); T = sys.argv[1]; b = 0
for f in sorted(glob.glob(T + '/*.png')):
    a = cv2.imread(f); t = f[-5]; n = os.path.basename(f)[:-4]
    a = cv2.fastNlMeansDenoisingColored(a, None, 2.2, 2.2, 3, 9) if t == 'c' else cv2.bilateralFilter(a, 5, 16 if t == 'o' else 9, 2); cv2.imwrite(f'igra/oru/{n}.webp', a, [cv2.IMWRITE_WEBP_QUALITY, {'c': 84, 'o': 78, 'n': 88}[t]]); b += os.path.getsize(f'igra/oru/{n}.webp')
import json, base64
D = lambda n: 'data:image/webp;base64,' + base64.b64encode(open(f'igra/oru/{n}.webp', 'rb').read()).decode(); G = {os.path.basename(f)[:-5]: json.load(open(f)) for f in glob.glob(T + '/*.json')}; b = 0
for f in sorted(glob.glob('igra/oru/*_c.webp')):   # одна пушка или один скин — один файл
    n = os.path.basename(f)[:-7]; o = dict(G[n], h=D(n + '_n')) if n in G else {}; json.dump(dict(o, c=D(n + '_c'), o=D(n + '_o')), open(f'igra/oru/{n}.json', 'w'), separators=(',', ':')); b += os.path.getsize(f'igra/oru/{n}.json')
[os.remove(f) for f in glob.glob('igra/oru/*.webp')]; print(len(os.listdir('igra/oru')), 'файлов', b // 1024, 'КБ')
def temnyi():   # рукав спецназа — тёмно-синий, перчатки чуть светлее
    import numpy as np; p = 'igra/oru/ruki_S.json'; o = json.load(open(p)); f = cv2.imdecode(np.frombuffer(base64.b64decode(o['c'].split(',', 1)[1]), np.uint8), 1).astype(np.float32); B, R = f[..., 0], f[..., 2]; m = np.clip((B - R) / np.maximum(B, 1) * 2.2, 0, 1)[..., None]; l = f.mean(2, keepdims=True); f = l * np.array([1.18, .98, .84]) * .92 * m + (f * 1.18 + 4) * (1 - m); o['c'] = 'data:image/webp;base64,' + base64.b64encode(cv2.imencode('.webp', np.clip(f, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 88])[1]).decode(); json.dump(o, open(p, 'w'), separators=(',', ':'))
if 'ruki_S' in G: temnyi()
