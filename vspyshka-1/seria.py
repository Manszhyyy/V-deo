"""Серия 1 целиком: начало из montaj.py + вторая часть из больших картинок. python seria.py → vspyshka1.mp4; python seria.py t 12 20 → out/list.jpg"""
import sys, json, math, subprocess, cv2, numpy as np; import montaj as M; from montaj import W, H, FPS, cl, lerp, ss, spr, zoom, nad, kl, B_, Z_, K_; from PIL import Image, ImageDraw
D = 62.5; O2, O3, O4, O5 = 11.2, 25.35, 35.8, 46.5; GAP = 1.1; CA = {}; LK = [*range(H)]; cv2.setNumThreads(1)
def im(p, sh=.4):
    if p not in CA: a = cv2.resize(cv2.imread(f'out/{p}'), (W, H), interpolation=cv2.INTER_CUBIC).astype(np.float32); CA[p] = np.clip(a + sh * (a - cv2.GaussianBlur(a, (0, 0), 2)), 0, 255)
    return CA[p]
def mut(p, r, k=1.):
    q = (p, r, k)
    if q not in CA: CA[q] = cv2.GaussianBlur(im(p), (0, 0), r) * k
    return CA[q]
YY, XX = np.mgrid[:H:4, :W:4].astype(np.float32)
def fon(a, x, y, r=330, lo=.10, hi=1.15):   # луч фонаря
    m = np.exp(-(((XX - x) / r) ** 2 + ((YY - y) / (r * 1.06)) ** 2) ** 1.6); m = cv2.resize(m, (W, H))[..., None]; return a * (lo * np.float32((1.5, 1.05, .8)) + (hi - lo) * m)
def sl(p):   # слой с руками: цвет умножен на прозрачность
    if p not in CA: a = cv2.imread(f'out/{p}', -1).astype(np.float32); a[..., :3] *= a[..., 3:] / 255; CA[p] = a
    return CA[p]
def lay(b, a, k=1., dx=0., dy=0., ro=0., kx=1., cx=W / 2, cy=830, br=1.):
    c, s = math.cos(ro), math.sin(ro); A = np.float32([[k * kx * c, -k * s, 0], [k * kx * s, k * c, 0]]); A[:, 2] = np.float32((W / 2 + dx, 830 + dy)) - A[:, :2] @ np.float32((cx, cy)); q = cv2.warpAffine(a, A, (W, H), flags=cv2.INTER_LINEAR); return b * (1 - q[..., 3:] / 255) + q[..., :3] * br
def ekr(t):   # что на экране фотоаппарата
    u = t - O4; n = 900; z = np.zeros((n, n, 3), np.float32)
    if 'ya' not in CA:
        a = cv2.resize(cv2.imread('out/ya.jpg'), (n, n)).astype(np.float32); m = cv2.imread('out/yam.png', 0); m = cv2.resize(m, (n, n)); m = (cv2.GaussianBlur((m > 60).astype(np.float32), (0, 0), 3) > .5).astype('u1'); k = lambda q: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (q, q)); c, _ = cv2.findContours(cv2.morphologyEx(m, cv2.MORPH_CLOSE, k(21)), 0, 2); h = np.zeros((n, n), 'u1'); cv2.fillPoly(h, [cv2.approxPolyDP(max(c, key=cv2.contourArea), 4, True)], 1); CA['ya'] = a * 1.25; b = a * 1.25; b[cv2.dilate(h, k(9)) > 0] = (250, 252, 252); CA['yd'] = b
    if u < 1.5: r = (30, 30, 220) if int(u * 5) % 2 == 0 else (20, 14, 30); z[:] = (26, 18, 16); cv2.circle(z, (450, 400), 90, r, -1, cv2.LINE_AA); w = nad('НОВЫЙ СНИМОК', 74, B_); kn(z, w, 450, 620); return z
    if u < 3.95: g = CA['ya'] * .5; q = 46 * (1 - ss(2.6, 3.95, u)) + 1; z = cv2.GaussianBlur(g, (0, 0), q); return z + np.random.default_rng(int(t * 15)).normal(0, 26 * (1 - ss(1.5, 2.3, u)) + 3, (n, n, 1)).astype(np.float32)
    a = (CA['yd'] if u > 6.24 else CA['ya']).copy(); cv2.rectangle(a, (0, 790), (900, 900), (18, 14, 16), -1); u > 7.4 and kn(a, nad('59 МИН НАЗАД', 80, Z_), 450, 842); return a
def kn(z, a, x, y): h, w = a.shape[:2]; x0, y0 = int(x - w / 2), int(y - h / 2); y1 = min(z.shape[0], y0 + h); R = z[y0:y1, x0:x0 + w]; m = a[:y1 - y0, :, 3:] / 255; R[:] = R * (1 - m) + a[:y1 - y0, :, 2::-1] * m
def apparat(t):
    a = sl('l_ekran.png').copy(); g = (a[..., 1] > 150) & (a[..., 0] < 90) & (a[..., 2] < 90)
    if 'eb' not in CA: y, x = np.nonzero(g); CA['eb'] = (x.min(), x.max() + 1, y.min(), y.max() + 1)
    x0, x1, y0, y1 = CA['eb']; e = cv2.resize(np.clip(ekr(t), 0, 255), (x1 - x0, y1 - y0), interpolation=cv2.INTER_AREA); m = cv2.dilate(g[y0:y1, x0:x1].astype('u1'), np.ones((5, 5)))[..., None]; a[y0:y1, x0:x1, :3] = a[y0:y1, x0:x1, :3] * (1 - m) + e * m; w = np.maximum(a[..., 0], a[..., 2]) + 14; q = np.ones(w.shape, bool); q[y0 + 3:y1 - 3, x0 + 3:x1 - 3] = 0; a[..., 1] = np.where(q & (a[..., 1] > w), w, a[..., 1]); return a
def kart(t):   # выбор А/Б
    b = mut('noch.jpg', 14, .5).copy(); q = t - O5 - GAP
    for i, (p, s, a0, cx, cy, z, br) in enumerate((('ten.jpg', 'ОБЕРНУТЬСЯ', 6.55, 540, 880, .80, 1.9), ('noch.jpg', 'СПРЯТАТЬСЯ', 7.66, 560, 900, .9, 1.0))):
        v = q - a0
        if v < 0: continue
        y = 300 + i * 600; k = spr(v + .05, 3, .5); w, h = 860, 560; r = zoom(im(p), (1.0 + .03 * math.sin(t * .9 + i)) * z, cx, cy, 540, 280)[0][:h, 110:110 + w] * br
        if i: r = r * (.62 + .1 * math.sin(t * 2))
        m = Image.new('L', (w, h)); ImageDraw.Draw(m).rounded_rectangle((0, 0, w - 1, h - 1), 46, fill=255); m = np.asarray(m).astype(np.float32)[..., None]; c = np.dstack([r[..., ::-1], m]); g = 1.; f = cv2.resize(c, None, fx=.6 + .4 * k, fy=.6 + .4 * k, interpolation=cv2.INTER_AREA) if k < .995 else c; kl(b, np.clip(f, 0, 255), 510, y + h / 2); col = (255, 84, 74) if i == 0 else (90, 170, 255)
        o = Image.new('RGBA', (w + 20, h + 20)); dr = ImageDraw.Draw(o); dr.rounded_rectangle((8, 8, w + 11, h + 11), 50, outline=col, width=9); dr.ellipse((34, 34, 184, 184), fill=col); dr.text((109, 109), 'АБ'[i], font=M.font(104), fill=(255, 255, 255), anchor='mm'); k > .9 and kl(b, np.asarray(o).astype(np.float32), 510, y + h / 2); kl(b, nad(s, 92, B_), 510, y + h - 84)
    if q > 9.75: kl(b, nad('ПИШИ А ИЛИ Б', 82, Z_), 470, 1560, (.7 + .3 * spr(q - 9.75, 3, .4)) * (1 + .03 * math.sin(t * 6)))
    return b
def schema(t):   # что было раньше: вырезали → видели → пропал
    b = mut('dver.jpg', 16, .33).copy(); u = t - O2
    for a, y, s, c, n in ((8.5, 560, '21:00', (190, 130, 255), 'ЕГО ВЫРЕЗАЛИ'), (10.0, 850, '22:00', (110, 230, 140), 'ОН ЕЩЁ ЖИВ'), (12.7, 1140, 'ПОТОМ', K_, 'ОН ПРОПАЛ')):
        v = u - a
        if v > 0: k = spr(v + .03, 3.2, .45); w = 1 + .07 * (a == 8.5 and 11.38 < u < 12.5); kl(b, nad(s, 150, c), 500, y, (.6 + .4 * k) * w); kl(b, nad(n, 62, B_), 500, y + 112, 1, cl(v * 6))
        if v > .1 and a < 12: cv2.line(b, (500, y + 158), (500, int(y + 158 + 42 * cl((v - .1) * 4))), (200, 200, 210), 8, cv2.LINE_AA)
    return b
def par_(b, t, x, y, k=1.):   # пар над чашкой
    for i in range(5): u = (t * .42 + i / 5) % 1; r = (34 + 66 * u) * k; e = math.sin(u * math.pi) * .20; o = np.zeros((H // 4, W // 4), np.float32); cv2.circle(o, (int((x + 34 * k * math.sin(u * 5 + i * 2)) / 4), int((y - 330 * k * u) / 4)), int(r / 4), 1., -1); o = cv2.resize(cv2.GaussianBlur(o, (0, 0), 9), (W, H))[..., None] * e; b = b * (1 - o) + 235 * o
    return b
TR = [(11.25, 9), (O2 + 3.6, 7), (O3 + 1.18, 12), (O3 + 2.58, 12), (O3 + 8.5, 22), (O4 + .2, 10), (O4 + 6.24, 34), (O4 + 7.9, 12), (O5 + 5.3, 44)]
ot = lambda: M.snim()[1]
def scena(t):
    bs = lambda a, k: math.sin(t * a + k) * .6 + math.sin(t * a * 1.9 + k * 2) * .4
    if t < O2 + 1.75: u = t - 11.; r = ot(); k = 1.75 + .75 * ss(0, 1.9, u); return zoom(cv2.copyMakeBorder(r, 300, 300, 200, 200, cv2.BORDER_REPLICATE), k, 200 + lerp(640, 692, ss(0, .8, u)), 300 + 616, W / 2 - 20 + 6 * bs(1.9, 0), 800 + 6 * bs(2.3, 1))[0]
    if t < O2 + 3.4: u = t - O2 - 1.75; return par_(fon(zoom(im('u2v.jpg'), 1.05 + .07 * u, 560, 900, 540, 900)[0], 560 + 40 * bs(1.1, 0), 880, 520, .16), t, 540, 790)
    if t < O2 + 5.35: u = t - O2 - 3.4; r = ot(); k = 1.45 + .55 * ss(0, 1.9, u); a = zoom(cv2.copyMakeBorder(r, 300, 300, 200, 200, cv2.BORDER_REPLICATE), k, 200 + 575, 300 + 440, W / 2, 740)[0]; return fon(a, 540, 760, 640 - 240 * ss(.1, 1.7, u), .05, 1.05)
    if t < O2 + 8.42:
        u = t - O2 - 5.35; b = fon(mut('plat.jpg', 7), 540 + 50 * bs(.9, 0), 700, 420, .08, .5); z = 1 + .55 * ss(1.9, 2.5, u); d = lambda q: dict(dx=6 * bs(1.7, 0), dy=6 * bs(2.1, 1) + 30 * (z - 1), ro=.012 * bs(1.3, 2) + .02)
        if u < .32: return zoom(im('fr/c011.jpg', .6), 1.02, 480, 830, 480, 830)[0]
        q = cl((u - .32) / .42); kx = abs(math.cos(q * math.pi)); a = sl('l_obor.png')
        if q < .5: CA['bf'] = f = cv2.imread('out/snimok.png', -1).astype(np.float32) if 'bf' not in CA else CA['bf']; r = np.zeros((H, W, 4), np.float32); r[274:1414, 132:947] = f[274:1414, 132:947]; r[..., :3] *= r[..., 3:] / 255; return lay(b, r, 1, kx=max(.03, kx), **d(0))
        return lay(b, a, z, kx=max(.03, kx), cy=lerp(830, 690, ss(1.9, 2.5, u)), **d(0))
    if t < O3 - .1: return schema(t)
    if t < O3 + 1.12: u = t - O3; return par_(fon(zoom(im('u2v.jpg'), 1.5 + .12 * u, 490, 850, 520, 860)[0], 540, 860, 560, .14), t, 500, 690, 1.5)
    if t < O3 + 2.5: u = t - O3 - 1.12; return fon(zoom(im('dver.jpg'), 1.12 + .10 * u, 400, 800, 430, 790)[0], lerp(700, 430, ss(0, .45, u)), lerp(1100, 760, ss(0, .45, u)), 360, .12, 1.25)
    if t < O3 + 3.42: u = t - O3 - 2.5; return fon(zoom(im('okno.jpg'), 1.05 + .10 * u, 560, 900, 540, 860)[0], lerp(250, 560, ss(0, .4, u)), lerp(600, 880, ss(0, .4, u)), 360, .14, 1.2)
    if t < O3 + 6.25: u = t - O3 - 3.42; q = ss(.5, 1.5, u); k = 1.02 + 1.25 * ss(1.1, 2.75, u); return fon(zoom(im('pol.jpg'), k, lerp(540, 515, q), lerp(960, 1185, q), 540, lerp(960, 850, q))[0], lerp(600, 540, q) + 20 * bs(2., 0), lerp(480, 850, q), lerp(360, 400, q), .07, 1.2)
    if t < O4 - .05: u = t - O3 - 6.25; q = ss(0, .42, u); z = 1 + .9 * ss(1.95, 2.5, u); b = fon(mut('plat.jpg', 7), 540 + 60 * bs(.9, 0), 760, 430, .08, .5); return lay(b, sl('l_obrez.png'), z, 7 * bs(1.7, 0), 1000 * (1 - q) ** 2 + 7 * bs(2.1, 1) - 60 * (z - 1), .015 * bs(1.3, 2) + .12 * (1 - q), cy=lerp(830, 480, ss(1.95, 2.5, u)))
    if t < O5 - .1:
        u = t - O4; q = ss(0, .38, u); z = 1 + .30 * ss(3.9, 5.6, u) + .25 * ss(6.2, 6.32, u) * (1 - ss(7.1, 7.5, u)) + .28 * ss(7.3, 7.8, u); cy = lerp(lerp(830, 730, ss(3.9, 5.6, u)), 960, ss(7.1, 7.7, u)); b = fon(mut('plat.jpg', 7), 540 + 60 * bs(.9, 0), 760, 430, .08, .42); im_ = lay(b, apparat(t), z, 7 * bs(1.7, 0), 1000 * (1 - q) ** 2 + 7 * bs(2.1, 1), .014 * bs(1.3, 2), cy=cy); v = u - 6.24
        return im_ * (1 - .5 * math.exp(-v * 9)) + 255 * .5 * math.exp(-v * 9) if v > 0 else im_
    u = t - O5
    if u < 1.3: return fon(zoom(im('noch.jpg'), 1.03 + .04 * u, 540, 900, 540, 900)[0] * 1.6, 540 + 190 * math.sin(u * 2.2), 760, 340, .5, 1.5)
    if u < 3.72: v = u - 1.3; f = .75 + .25 * (math.sin(t * 37) * math.sin(t * 23) > -.3); return zoom(im('ten.jpg'), 1.25 + .12 * v, 540, 800, 540, 800)[0] * f * lerp(.10, 1.15, ss(.5, 2.0, v))
    if u < 5.3: v = u - 3.72; j = 1 + v; return fon(zoom(im('noch.jpg'), 1.12 + .05 * v, 540, 900, 540 + 5 * math.sin(t * 31) * j, 900 + 5 * math.cos(t * 27) * j)[0] * 1.5, 540 + 26 * math.sin(t * 17), 800 + 18 * math.sin(t * 21), 330, .4, 1.5 if v < .95 else .4)
    if u < 6.68: v = u - 5.3; e = math.exp(-max(0, v - .06) * 6); a = zoom(im('plat.jpg'), 1.16, 540, 900, 540, 900)[0]; return a * (.16 + 1.1 * math.exp(-v * 3)) * (1 - e) + 255 * e
    return kart(t)
def podp():
    R = [q for q in M.SL]; w = {int(k): v for k, v in json.load(open('out/w2.json')).items()}
    G = {2: 'НА ПАЛЬЦЕ КОЛЬЦО|С ЗЕЛЁНЫМ КАМНЕМ*|ХОЗЯИН КВАРТИРЫ|ЖИЛ ОДИН*|ЗНАЧИТ СНИМАЛ|ТОТ КТО|ЕГО ЗАБРАЛ!|ПЕРЕВОРАЧИВАЮ|ФОТО|НА ОБОРОТЕ ВРЕМЯ|ДЕВЯТЬ ВЕЧЕРА*|НО СОСЕДКА ВИДЕЛА|ЕГО ЖИВЫМ|В ДЕСЯТЬ*|ПОНИМАЕШЬ?|СНАЧАЛА|ЕГО ВЫРЕЗАЛИ!|И ТОЛЬКО ПОТОМ|ОН ПРОПАЛ!', 3: 'КОФЕ ЕЩЁ ТЁПЛЫЙ|ДВЕРЬ ЗАКРЫТА|ИЗНУТРИ*|ОКНО ТОЖЕ|СВЕЧУ ПОД КРЕСЛО|ТАМ|ЧТО -ТО ЛЕЖИТ*|ЭТО ОН!|ТОТ САМЫЙ|ВЫРЕЗАННЫЙ|ЧЕЛОВЕК|ТОЛЬКО ЛИЦО|У НЕГО|ЗАЧЁРКНУТО!', 4: 'И ТУТ МОЙ|ФОТОАППАРАТ|МИГАЕТ*|В НЁМ|НОВЫЙ СНИМОК|Я ЕГО НЕ ДЕЛАЛ!|НА НЁМ|ЭТА КОМНАТА|И Я!|СО СПИНЫ|ВЫРЕЗАННЫЙ!|СМОТРЮ НА ВРЕМЯ|СНЯТО|59 МИНУТ НАЗАД*', 5: 'А Я ЗДЕСЬ|УЖЕ ЧАС*|ЗНАЧИТ|ВСЁ ЭТО ВРЕМЯ|ОН СТОЯЛ РЯДОМ!|И ТУТ У МЕНЯ|ЗА СПИНОЙ|ЩЕЛЧОК!|ЧТО МНЕ ДЕЛАТЬ?'}
    for i, o in ((2, O2), (3, O3), (4, O4), (5, O5)):
        k = 0
        for g in G[i].split('|'):
            n = len(g.split()); q = w[i][k:k + n]; k += n; c = Z_ if g[-1] == '*' else K_ if g[-1] == '!' else B_; a, b = q[0][1] + o, q[-1][2] + o
            if i == 5 and g[0] in 'ЩЧ': a += GAP; b += GAP
            R.append((g.strip('*!').replace(' -', '-'), a - .02 if g[0] != 'Щ' else O5 + 5.9, b + .3, c))
    return [(s, a, min(b, R[j + 1][1]) if j + 1 < len(R) else b, c) for j, (s, a, b, c) in enumerate(R)]
SUB = podp()
def kadr(t):
    if t < 11.: a = M.kadr(t); return a
    a = scena(t); dx = sum(s * math.exp(-(t - q) * 8) * math.sin((t - q) * 88) for q, s in TR if 0 <= t - q < .6); ka = t >= O5 + 6.68
    if abs(dx) > .6: a = zoom(a, 1 + 2 * abs(dx) / W, 540, 960, 540 + dx, 960 + dx * .6)[0]
    a = a * (1 - (.15 if ka else .5) * M.VG) + M.SHUM[int(t * 15) % 6] * 4.5
    if not ka:
        for s, p, e, c in SUB:
            if p <= t < e: n = nad(s, 104 if len(s) < 12 else 84, c); kl(a, n, W / 2 - 20, 1470, min(1, 880 / n.shape[1]) * (.75 + .25 * spr(t - p + .02)))
    if t > D - .35: a = a * cl((D - t) / .3)
    return np.clip(a, 0, 255).astype('u1')
if __name__ == '__main__':
    if sys.argv[1:2] == ['t']: L = [cv2.resize(kadr(float(x)), (270, 480), interpolation=cv2.INTER_AREA) for x in sys.argv[3:]]; L += [L[0] * 0] * (-len(L) % 7); cv2.imwrite(sys.argv[2], np.vstack([np.hstack(L[i:i + 7]) for i in range(0, len(L), 7)])); sys.exit()
    if sys.argv[1:2] == ['k']: k, m = int(sys.argv[2]), int(sys.argv[3]); n = round(D * FPS); P = subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r {FPS} -i - -c:v libx264 -preset veryfast -crf 20 -maxrate 12M -bufsize 20M -threads 1 -pix_fmt yuv420p out/s{k}.mp4'.split(), stdin=subprocess.PIPE); [P.stdin.write(kadr(i / FPS).tobytes()) for i in range(n * k // m, n * (k + 1) // m)]; P.stdin.close(); sys.exit(P.wait())
    N = 8; import concurrent.futures as F
    with F.ThreadPoolExecutor(4) as p: assert not any(p.map(lambda k: subprocess.call([sys.executable, 'seria.py', 'k', str(k), str(N)]), range(N)))
    open('out/s.txt', 'w').write(''.join(f'file s{k}.mp4\n' for k in range(N))); subprocess.run('ffmpeg -v error -y -f concat -safe 0 -i out/s.txt -i out/mix2.wav -map 0:v -map 1:a -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart vspyshka1.mp4', shell=True, check=True); print('ГОТОВО')
