"""python predm_sbor.py <папка pr> → igra/pr/<имя>.json (сетка + картинки внутри)"""
import cv2, glob, os, sys, json, base64
os.makedirs('igra/pr', exist_ok=True); T = sys.argv[1]; b = 0
for f in sorted(glob.glob(T + '/*.json')):
    n = os.path.basename(f)[:-5]; o = json.load(open(f))
    for t, q in (('c', 84), ('o', 76), ('n', 84)): ok, e = cv2.imencode('.webp', cv2.imread(f'{T}/{n}_{t}.png'), [cv2.IMWRITE_WEBP_QUALITY, q]); o[{'c': 'c', 'o': 'o', 'n': 'h'}[t]] = 'data:image/webp;base64,' + base64.b64encode(e).decode()
    json.dump(o, open(f'igra/pr/{n}.json', 'w'), separators=(',', ':')); b += os.path.getsize(f'igra/pr/{n}.json')
print(len(os.listdir('igra/pr')), 'предметов', b // 1024, 'КБ')
