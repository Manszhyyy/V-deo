"""Свои оружие, карта «Порт» и бой от первого лица: python mir5.py oruzhie|karta|boi → out/*.png"""
import boets as Q; from boets import *; from mathutils import Matrix
def puska(t, k, cv, par=None, loc=(0, 0, 0)):   # оружие смотрит в +x
    g = pus(par, loc); P = lambda n, c, ro=.45, **q: mat(k + n, c, ro, **q); G = P('g', (34, 37, 48)); D = P('d', (66, 72, 90)); A = P('a', cv, .4); W = P('w', (236, 240, 250), .4); L = P('l', (120, 220, 255), .4, e=2.5); b = lambda m, x, z, a, c, w=.12, f=.03, r=0: bl(m, x, 0, z, a, w, c, g, f, (0, r, 0))
    if t == 'iskra': b(G, .1, .12, .62, .13); b(W, .15, .24, .52, .06, .125); b(A, -.25, -.28, .17, .36, .12, .04, .22); b(D, .12, -.08, .22, .05); b(L, .74, .13, .03, .06, .07)
    if t == 'shmel': b(G, 0, .05, .75, .19); b(A, .1, .2, .6, .07, .13); b(D, .95, .05, .25, .07, .07); b(A, .18, -.46, .12, .40, .1, .03, -.08); b(G, -.32, -.34, .12, .26, .1, .03, .25); b(D, -1.0, .08, .32, .05, .06); b(D, -1.3, -.05, .07, .22); b(L, 1.2, .05, .03, .06, .07)
    if t == 'ritm': b(G, 0, 0, 1.0, .20); b(W, .1, .15, .75, .07, .125); b(A, .95, .02, .42, .15, .14); b(D, 1.7, .04, .42, .055, .055); b(A, .12, -.52, .15, .34, .1, .03, .2); b(G, -.42, -.36, .12, .26, .1, .03, .28); b(G, -1.35, -.05, .40, .20); b(A, -1.68, -.08, .07, .26); b(G, .1, .38, .28, .09, .09); b(L, .39, .38, .01, .07, .07); b(L, 2.14, .04, .03, .07, .07)
    if t == 'luch': b(G, -.1, 0, 1.0, .17); b(A, .2, .12, .8, .07, .125); b(D, 1.75, .05, 1.0, .05, .05); b(W, 2.72, .05, .12, .09, .09); b(D, .0, .44, .55, .10, .1); b(A, .58, .44, .08, .14, .13); b(L, .67, .44, .01, .11, .1); b(G, -.1, -.36, .13, .2); b(G, -.55, -.36, .12, .26, .1, .03, .3); b(G, -1.5, -.06, .48, .18); b(A, -1.35, .17, .25, .06); b(D, 1.2, -.3, .04, .32, .04, .01, .3)
    if t == 'grom': b(G, -.1, 0, .8, .18); b(D, 1.15, .08, .75, .075, .075); b(D, 1.05, -.1, .6, .06, .06); b(A, 1.0, -.1, .34, .11, .13); b(W, 0, .14, .5, .05, .125); b(G, -.5, -.32, .12, .24, .1, .03, .35); b(A, -1.2, -.1, .42, .16, .11, .05, -.12); b(L, 1.9, .08, .03, .07, .07)
    return g
CV = dict(iskra=(60, 130, 255), shmel=(60, 130, 255), ritm=(60, 130, 255), luch=(60, 130, 255), grom=(60, 130, 255))
def zap(s, n): s.render.filepath = os.path.abspath(f'out/{n}.png'); bpy.ops.render.render(write_still=True); print(n, flush=True)
def oruzhie():
    for i, t in enumerate(CV): s, c = nachalo(((120, 130, 170), (90, 100, 150)), .7); osn(s, 720, 340); s.render.film_transparent = True; s.render.image_settings.color_mode = 'RGBA'; puska(t, 'p', CV[t]); svet((-3, -6, 6), (0, 0, 0), 420, 2, (1, .95, .9)); svet((4, 3, 4), (0, 0, 0), 300, 1.5, (.6, .8, 1)); x, l = dict(iskra=(.1, 95), shmel=(0, 70), ritm=(.15, 56), luch=(.5, 46), grom=(.25, 62))[t]; kam(c, (x - .9, -9, 1.5), (x, 0, -.05), foc=9, lens=l * .62, f=9); zap(s, 'o_' + t)
K = """##################
#..............KKK
#..............KKK
#....RR....##.....
#....RR....##.....
#..........##..c..
#..aaaaaa.......c.
#..aaaaaa.........
#..aaacca..##..GG.
#..aaaaaa..##..GG.
#c.........##.....
#####..######.....
#####..######..c..
#...........#.....
#...........##..##
#..BB...c.........
#..BB.............
#.......##..##..##
#..c....##..##....
#.......##..##..c.
####..####..##....
####..####..##....
#.................
#....OO....cc.....
#....OO...........
#..............GG.
#...c..........GG.
#..............YYY
#..............YYY
##################""".split('\n'); assert all(len(r) == 18 for r in K); K = [r + r[::-1] for r in K]
def mir(s):   # 1 клетка = 2 м; x вправо, y от Кобальта (верх) к Янтарю
    n, m = len(K), len(K[0]); X = lambda j: (j - m / 2 + .5) * 2; Y = lambda i: (n / 2 - i - .5) * 2; box(mat('asf', (112, 116, 138), .6, bump=3), 0, 0, -.1, 60, 60, .1, bev=0); CC = dict(R=(214, 78, 62), G=(56, 150, 116), B=(44, 122, 190), O=(236, 150, 46)); vid = set()
    for i in range(n):
        for j in range(m):
            q = K[i][j]
            if q == '#' and (i, j) not in vid:
                w = 1
                while j + w < m and K[i][j + w] == '#' and (i, j + w) not in vid: w += 1
                [vid.add((i, j + u)) for u in range(w)]; x = (X(j) + X(j + w - 1)) / 2; box(mat('sten', (196, 186, 178), .85, bump=3), x, Y(i), 2.5, w, 1, 2.5, bev=0); box(mat('verh', (60, 78, 128), .6), x, Y(i), 5.05, w + .06, 1.06, .1, bev=0); box(mat('niz', (74, 88, 130), .7), x, Y(i), .35, w + .03, 1.03, .35, bev=0)
            if q in CC and (i, j) not in vid:
                h = 1
                while i + h < n and K[i + h][j] == q: h += 1
                w = 1
                while j + w < m and K[i][j + w] == q: w += 1
                [vid.add((i + a, j + b)) for a in range(h) for b in range(w)]; x, y = (X(j) + X(j + w - 1)) / 2, (Y(i) + Y(i + h - 1)) / 2; c = CC[q]; box(mat('k' + q, c, .55), x, y, 1.3, w - .06, h - .06, 1.3, bev=.03); d = mat('kk' + q, tuple(int(v * .8) for v in c), .6); [(box(d, x - w + .25 + u * .34, y - s_ * (h - .05), 1.3, .05, .03, 1.15, bev=0), box(d, x - s_ * (w - .05), y - h + .25 + u * .34, 1.3, .03, .05, 1.15, bev=0)) for u in range(int(w * 2 / .34) - 1) for s_ in (-1, 1)]
            if q == 'c': box(mat('yash', (240, 176, 70), .6), X(j), Y(i), .55, .85, .85, .55, bev=.05); box(mat('yash2', (70, 62, 80), .6), X(j), Y(i), .55, .87, .12, .57, bev=.02); box(mat('yash2'), X(j), Y(i), .55, .12, .87, .57, bev=.02)
            if q == 'a': box(mat('zona', (255, 206, 70), .6), X(j), Y(i), .005, .92, .92, .006, bev=0)
def karta(): s, c = nachalo(((255, 220, 200), (200, 210, 240)), .8); osn(s, 864, 720); mir(s); svet((-20, -18, 40), (0, 0, 0), 2.6, .05, (1, .92, .82), 'SUN'); c.data.type = 'ORTHO'; c.data.ortho_scale = 62; kam(c, (0, -6, 60), (0, 0, 0), f=50); c.data.dof.use_dof = False; zap(s, 'karta')
def boi():
    s, c = nachalo(((255, 176, 120), (84, 120, 200)), .75); osn(s, 1560, 720); s.cycles.samples = 14; mir(s); svet((-26, -14, 20), (0, 0, 0), 3.4, .03, (1, .80, .60), 'SUN'); kam(c, (1.2, 12.5, 1.62), (-3.4, -4, 1.35), foc=14, lens=23, f=4); [(boets(f'y{i}', 0, (x, y, 0), rz), setattr(bpy.context.collection.objects[-1], 'name', 'z')) for i, (x, y, rz) in enumerate(())]
    for i, (x, y, rz, kk) in enumerate(((-2.6, 1.4, 2.95, 0), (-.5, -3.5, 3.05, 0), (-5.2, 9.4, .5, 1))): r = boets(f'b{i}', kk, (x, y, 0), rz); r.scale = (.3,) * 3
    v = pus(c, (.30, -.27, -.75)); v.rotation_euler = (math.radians(-90 + 90), 0, 0); v.scale = (.20,) * 3; g = puska('ritm', 'moe', (60, 130, 255), v); g.rotation_mode = 'XYZ'; g.matrix_basis = Matrix.Rotation(pi / 2, 4, 'Y') @ Matrix.Rotation(-pi / 2, 4, 'X') if False else (Matrix.Rotation(math.radians(95), 4, 'Y') @ Matrix.Rotation(math.radians(-90), 4, 'X')); S = mat('per', (34, 40, 70), .7); R_ = mat('ruk', (36, 92, 232), .6)
    bl(S, .02, -.42, .55, .17, .19, .22, v); bl(R_, .22, -.75, 1.15, .22, .24, .55, v, .05, (.45, .15, 0)); bl(S, -.05, -.22, -1.0, .2, .17, .22, v); bl(R_, -.55, -.70, -.25, .22, .22, .72, v, .05, (.45, -.5, 0)); l = svet((0, 0, 0), (0, 0, -1), 3, .5, (1, .9, .8)); l.parent = c; l.location = (-.6, .5, .2); l.rotation_euler = (0, 0, 0); zap(s, 'boi')
if __name__ == '__main__': globals()[sys.argv[1]]()
