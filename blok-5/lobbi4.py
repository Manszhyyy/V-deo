"""Лобби 4: наш порт солнечным зимним днём, слои отдельно. python lobbi4.py S|T w|t → out/l4_S_w_{fon,boec,chaika}.png (фон уже с тенями)"""
import sys, os, bpy; import port as P, boitsy6 as B6
from math import pi
import importlib; L3 = open('lobbi3.py').read()
kom, vid = sys.argv[1], sys.argv[2]; SL = sys.argv[3:] or ['fon', 'boec', 'chaika']; W_, H_ = (1920, 1080) if vid == 'w' else (900, 1600); pr = float(os.environ.get('PR', 1)); S_ = kom == 'S'
kam0, svet0, zap, osn, nach, box, mat, kont0 = P.kam, P.svet, P.zap, P.osn, P.nachalo, P.box, P.mat, P.kont
P.osn = lambda s, w, h: osn(s, int(W_ * pr), int(H_ * pr)); P.nachalo = lambda a, k: nach(((206, 222, 240), (84, 140, 214)), .42)
i0 = L3.index('def sneg'); i1 = L3.index('def svet'); exec(L3[i0:i1])   # снег и снежные шапки из lobbi3
P.svet = lambda p, t, e, r, c: None   # днём фонари не светят
GR = {}
def nov(f):   # какие объекты создал кусок
    a = set(bpy.data.objects); f(); return [o for o in bpy.data.objects if o not in a]
def chaika():   # питомец: чайка в полосатом шарфе
    r = P.pus(None, (3.5, -1.2, 0) if vid == 'w' else (-1.15, -3.6, 0)); r.rotation_euler = (0, 0, -.55 if vid == 'w' else .30); r.scale = (.92,) * 3; B = mat('ch_b', (244, 244, 240), .7); G = mat('ch_g', (128, 142, 160), .7); O = mat('ch_o', (250, 150, 30), .5); K = mat('ch_k', (26, 26, 30), .4); R = mat('ch_r', (224, 62, 48), .8); Y = mat('ch_y', (250, 240, 226), .8)
    b = lambda M, x, y, z, a, c, d, rot=(0, 0, 0), bev=.06: box(M, x, y, z, a, c, d, par=r, bev=bev, rot=rot)
    b(B, 0, .10, .86, .36, .56, .34, (-.16, 0, 0), .14); [b(G, s * .40, .20, .92, .07, .54, .24, (-.24, 0, s * .05)) for s in (-1, 1)]; b(K, 0, .86, .92, .20, .22, .07, (-.1, 0, 0), .03); b(B, 0, -.34, 1.34, .24, .24, .30, (0, 0, 0), .10); b(B, 0, -.38, 1.68, .30, .31, .27, (0, 0, 0), .11)
    b(O, 0, -.80, 1.63, .11, .20, .065, (.10, 0, 0), .03); b(mat('ch_o2', (214, 84, 24), .5), 0, -.84, 1.55, .09, .13, .035, (.05, 0, 0), .02); [b(K, s * .17, -.685, 1.76, .05, .02, .065, bev=.015) for s in (-1, 1)]; [b(mat('ch_bl', (255, 255, 255), .2, e=.6), s * .17 + .018, -.708, 1.785, .016, .006, .018, bev=0) for s in (-1, 1)]; [b(G, s * .17, -.69, 1.86, .085, .02, .022, (0, s * .22, 0), .008) for s in (-1, 1)]
    [b(R if i % 2 else Y, 0, -.34, 1.34 + (i - 1) * .075, .29, .29, .04, bev=.02) for i in range(3)]; [b(R if i % 2 else Y, .17, -.66, 1.24 - i * .10, .085, .035, .052, (0, .08, 0), .015) for i in range(4)]
    for s in (-1, 1): b(O, s * .17, .06, .30, .035, .035, .28, bev=.01); b(O, s * .17, -.06, .03, .12, .19, .03, bev=.015)
def boec(*a):
    box(SH(), 25, 26, 18.7, 10.5, 12.5, .25, bev=.2)
    for x, y, z, a_ in ((8.6, 9, 1.9, .3), (10.8, 10.6, 1.9, -.2), (9.4, 9.9, 3.72, .6)): box(SH(), x, y, z, .97, .97, .10, bev=.08, rot=(0, 0, a_))
    GR['boec'] = nov(lambda: B6.boets6('ko' if S_ else 'ja', (0, 0, 0), .16 if S_ else -.16, S_)); GR['chaika'] = nov(chaika)
    for n, e, c, ug, rot in (('soln', 6.5, (1, .86, .66), .03, (1.0, 0, -1.0)), ('nebo', .8, (.60, .78, 1), 1.2, (.9, 0, 2.3))):
        l = bpy.data.lights.new(n, 'SUN'); l.energy = e; l.color = c; l.angle = ug; o = bpy.data.objects.new(n, l); bpy.context.scene.collection.objects.link(o); o.rotation_euler = rot
    svet0((-3, -9, 4), (0, 0, 3), 260, 2.5, (.86, .93, 1))
P.agent = boec
def kam(c, *a, **k):
    if vid == 'w': kam0(c, (-.2, -15.5, 2.0), (.15, 0, 2.95), foc=15.5, lens=64, f=2.0)
    else: kam0(c, (0, -14, 2.1), (0, 0, 3.0), foc=14, lens=47, f=2.4); c.data.shift_y = -.13
P.kam = kam
def snyat(s, n):
    s.render.film_transparent = True; s.render.image_settings.color_mode = 'RGBA'; lud = set(GR['boec']) | set(GR['chaika'])
    for sl in SL:
        for o in bpy.data.objects:
            if o.type in ('MESH', 'CURVE', 'FONT'): o.visible_camera = (o not in lud) if sl == 'fon' else o in GR[sl]
        zap(s, f'l4_{kom}_{vid}_{sl}')
P.zap = snyat; P.main()
