"""Свои герои «Лис» и «Тихий» в 3D (фигурки из press-5/figura.py). python geroi.py lis|tih → out/<имя>.png"""
import sys, os, math; sys.path.insert(0, os.path.abspath('../press-5')); import figura as F; from figura import *
F.K.update(
 lis=dict(koz=(240, 192, 162), vol=(196, 84, 30), bor=None, gl=(70, 150, 90), od='pidzhak', kur=('lisk', (206, 148, 44), (160, 104, 24), 200), shtany=('lish', (58, 44, 62), None, 0), obuv=(120, 62, 34), verh=.24, bok=.13, pod=.63),
 tih=dict(koz=(226, 190, 172), vol=(176, 182, 194), bor=None, gl=(120, 140, 160), od='sviter', kur=('tihk', (34, 74, 82), None, 0), shtany=('tihh', (40, 44, 56), None, 0), obuv=(30, 30, 36), verh=.10, bok=.05, pod=.63))
def tor(R, r, M, loc, rot, par, sx=1.): bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=48, minor_segments=10); o = bpy.context.object; [setattr(p, 'use_smooth', True) for p in o.data.polygons]; o.data.materials.append(M); o.location = loc; o.rotation_euler = rot; o.scale = (sx, 1, 1); o.parent = par; return o
def kadr_(k):
    s = scena(int(os.environ.get('SM', 24))); par = bpy.data.objects.new('par', None); bpy.context.collection.objects.link(par); d0 = 1 if k == 'lis' else -1; par.rotation_euler = (0, 0, math.radians(30 * d0)); S = mat(k + 'koz', F.K[k]['koz'], .48, sss=.18, bump=34)
    if k == 'lis':
        karty = ((1.70, -.45, 4.05), (1.25, -1.25, 4.75), (-.1, -.35, 1), 1); telo(k, par, vn(-1), karty, S); J = F.C['odlisk']; put(sq(1.20, .70, .95, .45, .5, lambda x, y, z: (x * (1 + .10 * max(0, -z / .95)), y * (1 + .12 * max(0, -z / .95)), z)), J, (0, .03, 2.35), par=par)   # длинное пальто
        put(sq(1.20, .73, .16, .35, .5), mat('pois', (110, 62, 30), .5), (0, .02, 3.18), par=par); put(sq(.22, .06, .20, .35, .35), mat('pr', (222, 180, 80), .25, 1.), (0, -.73, 3.18), par=par); put(sq(.13, .06, .11, .35, .35), mat('pois'), (0, -.76, 3.18), par=par)
        Z = mat('shar', (44, 120, 96), .9, bump=18, sheen=.3); tor(.60, .19, Z, (0, -.02, 5.50), (.12, 0, 0), par); put(sq(.20, .11, .80, .6, .7), Z, (-.30, -.80, 4.70), (.05, .10, 0), par=par)
        for i in range(5):   # веер карт
            a = (i - 2) * .30; c = put(sq(.36, .016, .52, .25, .3), mat('karta', (250, 248, 240), .4), (1.22 + 1.0 * math.sin(a), -1.52 - .035 * i, 5.25 + 1.0 * math.cos(a) * .9), (0, a, 0), par=par); z = put(sq(.11, .012, .11, 1, 1), mat('kr', (206, 40, 46), .4) if i % 2 == 0 else mat('ch', (24, 24, 30), .4), (0, -.022, 0), par=c)
    else:
        P = mat('perch', (62, 120, 190), .35); der = (((-1.62, -.45, 3.95), (-.62, -1.30, 3.95), (.9, -.35, .15), 0), ((1.62, -.45, 3.95), (.62, -1.30, 3.95), (-.9, -.35, .15), 0)); telo(k, par, *der, P)
        KM = mat('kmr', (28, 28, 34), .45); KS = mat('kms', (150, 154, 164), .3, .8); put(sq(.62, .30, .42, .35, .35), KM, (0, -1.38, 4.02), par=par); put(sq(.63, .31, .10, .3, .35), KS, (0, -1.38, 4.36), par=par); put(sq(.20, .22, .12, .4, .5), KM, (0, -1.36, 4.52), par=par)
        for R, y, M in ((.31, -1.74, KM), (.27, -1.92, KM)): o = put(sq(R, .16, R, .25, 1), M, (0, y, 4.0), par=par)
        put(sq(.21, .05, .21, 1, 1), mat('lz', (50, 70, 130), .03, .4), (0, -2.06, 4.0), par=par); tor(.25, .03, KS, (0, -2.05, 4.0), (math.pi / 2, 0, 0), par)
        for d in (-1, 1): lenta([(d * .58, -1.30, 4.25), (d * .66, -.95, 4.9), (d * .62, -.60, 5.45), (d * .45, .10, 5.72)], [(None, (1, 0, 0))] * 4, .07, mat('rem', (60, 40, 30), .6), par)
    put(sq(.40, .42, .5, .4, .8), S, (0, .08, 5.60), par=par); g = bpy.data.objects.new('g', None); bpy.context.collection.objects.link(g); g.parent = par; g.location = (0, 0, HZ); g.rotation_euler = (0, 0, math.radians(8 * d0)); S2 = golova(k, g, 'ok', 0, (.10 * d0, 0), 0.); rot_(k, g, S2, 0, 'smug' if k == 'lis' else 'ok')
    if k == 'tih':
        O_ = mat('och', (34, 30, 34), .3); [tor(.25, .026, O_, (d * .325, -.90, .115), (math.pi / 2, 0, 0), g) for d in (-1, 1)]; put(sq(.08, .02, .022, 1, 1), O_, (0, -.91, .15), par=g); [lenta([(d * .57, -.88, .15), (d * .80, -.55, .15), (d * .84, .05, .12)], [(None, (0, 0, 1))] * 3, .028, O_, g) for d in (-1, 1)]
    kadr(s, 7.2, 8.6, 0, 3.95, int(os.environ.get('PXX', 130))); s.render.filepath = os.path.abspath(f'out/{k}.png'); bpy.ops.render.render(write_still=True)
if __name__ == '__main__': kadr_(sys.argv[1])
