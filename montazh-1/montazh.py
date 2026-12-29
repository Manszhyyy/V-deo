"""Рулетка из двух картинок автора: лента карточек, приближения, вспышки, надписи, своя музыка. python montazh.py КАРТ1 КАРТ2 ВЫХОД.mp4 [кадры для проверки]"""
import sys, os, subprocess, numpy as np; sys.path.append('out/lib')
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from fontTools.ttLib import TTFont
W, H, FPS, DUR = 1080, 1920, 30, 12.0
F = 'out/r.ttf'
for k, o in (('cyrillic', F), ('latin', 'out/l.ttf')):
    if not os.path.exists(o): f = TTFont(f'../ohota-2/fonts/rubik-{k}-900-normal.woff2'); f.flavor = None; f.save(o)
IM = [Image.open(p).convert('RGB') for p in sys.argv[1:3]]; fonts = {}
def view(im, cx, cy, z, w=W, h=H):   # окно w×h с центром (доли) и увеличением z
    s = max(w / im.width, h / im.height) * z; ww, hh = w / s, h / s; x = min(max(cx * im.width - ww / 2, 0), im.width - ww); y = min(max(cy * im.height - hh / 2, 0), im.height - hh); return im.resize((w, h), Image.BICUBIC, box=(x, y, x + ww, y + hh))
def text(fr, s, y, size, col, k=1., x=W / 2):
    size = max(4, int(size * k)); d = ImageDraw.Draw(fr); G = lambda c: fonts.setdefault((size, 'А' <= c <= 'я'), ImageFont.truetype(F if 'А' <= c <= 'я' else 'out/l.ttf', size)); ws = [d.textlength(c, font=G(c)) for c in s]; w = sum(ws)
    if w > 960: return text(fr, s, y, size * 950 / w, col, 1., x)
    for st in (max(2, size // 11), 0):
        q = x - w / 2
        for c, l in zip(s, ws): d.text((q, y + size * .35), c, font=G(c), anchor='ls', fill=col, stroke_width=st, stroke_fill='#07080c'); q += l
ease = lambda u: 1 - (1 - min(1, max(0, u))) ** 3; pop = lambda u: 1 + .7 * (1 - ease(u / .16))
RED, BLU = '#ff4a50', '#6cc4ff'; NM = {0: ('КАПИТАН', 'АМЕРИКА'), 1: ('ЖЕЛЕЗНЫЙ', 'ЧЕЛОВЕК')}; PAD = 480
CUT = [(0, 'spinR'), (2.75, 'b1'), (3.6, 'b2'), (5.0, 'spinB'), (7.5, 'a1'), (8.35, 'a2'), (9.75, 'vs')]; DUR = 13.5
P = dict(a1=(0, .77, .455, 2.4, 2.8), a2=(0, .5, .5, 1.22, 1.02), b1=(1, .5, .10, 3.0, 3.5), b2=(1, .5, .5, 1.22, 1.02))
def rays(c0, c1):   # фон с лучами
    y, x = np.mgrid[0:H, 0:W]; a = np.arctan2(y - 960, x - 540); r = np.hypot(x - 540, y - 960) / 1100; k = (np.sin(a * 14) > 0) * .5 + .15; A, B = (np.array(Image.new('RGB', (1, 1), c)).reshape(3).astype(float) for c in (c0, c1)); return Image.fromarray(((A + (B - A) * k[..., None]) * np.clip(1.15 - .75 * r, .15, 1)[..., None]).clip(0, 255).astype('u1'))
BG = dict(spinR=rays('#5a0610', '#c81826'), spinB=rays('#061a5a', '#1c56d8'))
def card(im, col, q=None):   # карточка рулетки: картинка автора или «?»
    w, h = 420, 700; c = view(im, .5, .27, 1.55, w, h) if im else Image.new('RGB', (w, h), q); d = ImageDraw.Draw(c)
    if not im: [d.polygon([(210, 350), (210 + 700 * np.cos(i * .524), 350 + 700 * np.sin(i * .524)), (210 + 700 * np.cos(i * .524 + .26), 350 + 700 * np.sin(i * .524 + .26))], fill=tuple(int(v * 1.25) for v in Image.new('RGB', (1, 1), q).getpixel((0, 0)))) for i in range(12)]; text(c, '?', 350, 330, '#ffffff', 1., 210)
    o = Image.new('RGB', (w + 28, h + 28), '#0a0b12'); o.paste(c, (14, 14)); ImageDraw.Draw(o).rounded_rectangle([3, 3, w + 24, h + 24], 26, outline=col, width=12); return o
QC = ['#5a2a7a', '#1f6a4a', '#7a4a16', '#28406a', '#6a1f3a']; N_ = 24; STOP = 20
STR = {}
for n, i, col in (('spinR', 1, '#ff8a80'), ('spinB', 0, '#9ad0ff')):
    s = Image.new('RGB', (PAD * N_, 728), '#08090e'); [s.paste(card(IM[i] if k in (STOP, STOP - 7, STOP - 13) else None, col, QC[k % 5]), (PAD * k + 16, 0)) for k in range(N_)]; STR[n] = s
pos = lambda s: STOP * (1 - (1 - min(1, s / 2.25)) ** 3.2) + (0 if s < 2.25 else 0)   # где лента, в карточках
TIK = [a + s for a in (0, 5.0) for s, q in zip(np.arange(0, 2.3, .004), np.diff(np.floor([pos(v) + .5 for v in np.arange(0, 2.304, .004)]))) if q > 0]
def spin(n, s):
    fr = BG[n].copy(); K = 5; acc = 0
    for j in range(K): x = 1.5 * PAD + pos(max(0, s + (j / K - .5) / 40)) * PAD - 1.5 * PAD + PAD / 2 - W / 2; acc = acc + np.asarray(STR[n].crop((int(x), 0, int(x) + W, 728)), dtype='f4')
    fr.paste(Image.fromarray((acc / K).astype('u1')), (0, 600)); d = ImageDraw.Draw(fr); [d.rectangle([0, y, W, y + 10], fill='#ffd23a') for y in (586, 1332)]; e = s > 2.25; g = '#ffffff' if e and int(s * 14) % 2 else '#ffd23a'
    d.polygon([(480, 560), (600, 560), (540, 650)], fill=g, outline='#07080c', width=6); d.polygon([(480, 1370), (600, 1370), (540, 1280)], fill=g, outline='#07080c', width=6)
    if e: d.rounded_rectangle([540 - 236, 590, 540 + 236, 1340], 34, outline=g, width=16)
    r = n == 'spinR'; text(fr, 'КТО НАПАДАЕТ?' if r else 'КТО ЗАЩИТИТ?', 390, 130, RED if r else BLU, pop(s)); e and text(fr, NM[1 if r else 0][0], 1490, 120, '#ffffff', pop(s - 2.25)); e and text(fr, NM[1 if r else 0][1], 1615, 120, '#ffffff', pop(s - 2.25)); return fr
MSK = Image.new('L', (W, H), 0); ImageDraw.Draw(MSK).polygon([(0, 1040), (W, 880), (W, H), (0, H)], fill=255)
def split(t, z): f, o = Image.new('RGB', (W, H)), Image.new('RGB', (W, H)); f.paste(view(IM[0], .5, .16, z, W, 1040), (0, 880)); o.paste(view(IM[1], .5, .17, z, W, 1040), (0, 0)); fr = Image.composite(f, o, MSK); ImageDraw.Draw(fr).line([(0, 1040), (W, 880)], fill='#ffd23a', width=16); return fr
def frame(t):
    i = max(k for k, (a, _) in enumerate(CUT) if t >= a); a, n = CUT[i]; b = CUT[i + 1][0] if i + 1 < len(CUT) else DUR; s, u = t - a, (t - a) / (b - a)
    if n in P: k, cx, cy, z0, z1 = P[n]; sh = .010 * np.exp(-s * 9); fr = view(IM[k], cx + sh * np.sin(t * 71), cy + sh * np.cos(t * 63), z0 + (z1 - z0) * ease(u))
    elif n == 'vs': fr = split(t, 1 + .10 * u)
    else: fr = spin(n, s)
    if n in P: r = n[0] == 'b'; text(fr, 'НАПАДАЕТ' if r else 'ЗАЩИЩАЕТ', 1440, 150, RED if r else BLU, pop(t - CUT[1 if r else 4][0]))
    if n == 'vs':
        text(fr, 'VS', 960, 210, '#ffd23a', pop(s) * (1 + .03 * np.sin(t * 12.57)))
        if s > .5: text(fr, '1', 700, 200, RED, pop(s - .5), 150)
        if s > 1.0: text(fr, '2', 1190, 200, BLU, pop(s - 1.0), 930)
        if s > 1.5: text(fr, 'КТО ПОБЕДИТ?', 1480, 120, '#ffffff', pop(s - 1.5))
        if s > 2.0: text(fr, 'ПИШИ 1 ИЛИ 2', 1600, 90, '#ffd23a', pop(s - 2.0))
    fl = .8 * max(0, 1 - s / .13) if t > .2 and n not in ('spinB',) else 0
    return Image.blend(fr, Image.new('RGB', (W, H), '#ffffff'), fl) if fl > .01 else fr
def sound():
    SR = 48000; N = int(SR * DUR); x = np.zeros(N); r = np.random.default_rng(3); T = lambda d: np.arange(int(SR * d)) / SR
    def add(y, t, g): i = int(t * SR); y = y[:max(0, N - i)]; x[i:i + len(y)] += y * g
    kick = lambda: np.sin(2 * np.pi * np.cumsum(45 + 130 * np.exp(-T(.32) * 28)) / SR) * np.exp(-T(.32) * 10); hat = lambda: np.diff(r.standard_normal(int(SR * .05) + 1)) * np.exp(-T(.05) * 90); clap = lambda: np.diff(r.standard_normal(int(SR * .18) + 1)) * np.exp(-T(.18) * 26)
    imp = lambda: np.sin(2 * np.pi * np.cumsum(32 + 110 * np.exp(-T(1.2) * 9)) / SR) * np.exp(-T(1.2) * 3.2) + .25 * r.standard_normal(int(SR * 1.2)) * np.exp(-T(1.2) * 14)
    wh = lambda d=.35: np.convolve(r.standard_normal(int(SR * d)), np.ones(12) / 12, 'same') * np.sin(np.pi * T(d) / d) ** 2
    def note(f, d): return sum(np.sin(2 * np.pi * f * k * T(d)) / k for k in (1, 2, 3, 4, 5)) * np.exp(-T(d) * 7) * np.minimum(1, T(d) / .004)
    bass = [55, 55, 65.4, 55, 49, 49, 58.3, 61.7]; mel = [220, 261.6, 329.6, 440, 392, 329.6, 261.6, 329.6]
    for b in np.arange(0, DUR - .3, .25):
        k = int(b * 4)
        if 1: add(note(bass[(k // 2) % 8], .24), b, .20)
        if 1: add(note(mel[k % 8], .22), b, .075); add(hat(), b, .05)
        if k % 2 == 0: add(kick(), b, .55)
        if k % 4 == 2 and b >= 1.5: add(clap(), b, .11)
    for a, n in CUT: add(imp(), a, .75 if n in ('a1', 'b1', 'vs') else .4); a > 0 and add(wh(), a - .25, .9)
    for z in TIK: add(np.sin(2 * np.pi * 1500 * T(.03)) * np.exp(-T(.03) * 160) + .5 * hat()[:int(SR * .03)], z, .34)
    for z in (2.25, 7.25): [add(np.sin(2 * np.pi * f * T(.7)) * np.exp(-T(.7) * 6), z + j * .05, .16) for j, f in enumerate((784, 988, 1319))]
    x *= np.minimum(1, (DUR - np.arange(N) / SR) / .5); return np.tanh(x * 1.1), SR
if len(sys.argv) > 4:
    L = [frame(float(t)).resize((300, 533)) for t in sys.argv[4:]]; o = Image.new('RGB', (300 * len(L), 533)); [o.paste(q, (300 * i, 0)) for i, q in enumerate(L)]; o.save('out/k.jpg'); sys.exit()
import soundfile as sf; from multiprocessing import Pool
x, SR = sound(); sf.write('out/m.wav', x, SR)
def raw(i): return frame(i / FPS).tobytes()
p = subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s {W}x{H} -r {FPS} -i - -i out/m.wav -af loudnorm=I=-14:TP=-1.5:LRA=7 -ar 48000 -c:v libx264 -preset fast -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart {sys.argv[3]}'.split(), stdin=subprocess.PIPE)
with Pool(4) as q: [p.stdin.write(b) for b in q.imap(raw, range(int(DUR * FPS)), chunksize=4)]
p.stdin.close(); p.wait(); print('ГОТОВО')
