"""Объёмные вещи для фигурок (Blender): python acc.py kamera|sharf|karty|ochki|volosy_lis|volosy_tih → out/acc_*.png. 1 единица = 200 точек (100 на кадре ×2)"""
import sys, os, math; sys.path[:0] = [os.path.abspath('../press-5'), os.path.abspath('../slova-1'), os.path.abspath('../boss-1')]; import figura as F; from figura import *
sin, cos, pi = math.sin, math.cos, math.pi
def rebro(R, r, M, loc, rot, par, sx=1., sy=1., n=46, a=.07, nu=230, nv=26):   # вязаное кольцо с рёбрами
    vs, fa = [], []
    for i in range(nu):
        t = 2 * pi * i / nu; rr = r * (1 + .10 * sin(2 * t + 1) + .05 * sin(5 * t))
        for j in range(nv): p = 2 * pi * j / nv; q = rr * (1 + a * abs(sin(n * t / 2 + 1.1 * sin(p)))); vs.append((sx * (R + q * cos(p)) * cos(t), sy * (R + q * cos(p)) * sin(t), q * sin(p) * 1.05 + .05 * sin(3 * t)))
    fa = [(i * nv + j, ((i + 1) % nu) * nv + j, ((i + 1) % nu) * nv + (j + 1) % nv, i * nv + (j + 1) % nv) for i in range(nu) for j in range(nv)]; me = bpy.data.meshes.new('r'); me.from_pydata(vs, [], fa); me.update(); return put(me, M, loc, rot, par=par)
def trub(pts, r, M, par, rebr=0, pl=1., nv=20, sub=14):   # мягкая труба по кривой: хвост шарфа, ремень
    P = [V(p) for p in pts]; C_ = []
    for i in range(len(P) - 1):
        q = [P[max(0, i - 1)], P[i], P[i + 1], P[min(len(P) - 1, i + 2)]]
        for k in range(sub): t = k / sub; C_.append(.5 * ((2 * q[1]) + (q[2] - q[0]) * t + (2 * q[0] - 5 * q[1] + 4 * q[2] - q[3]) * t * t + (3 * q[1] - q[0] - 3 * q[2] + q[3]) * t ** 3))
    C_.append(P[-1]); vs, fa, n = [], [], len(C_)
    for i, c in enumerate(C_):
        d = (C_[min(n - 1, i + 1)] - C_[max(0, i - 1)]).normalized(); x = d.cross(V((0, -1, 0))).normalized(); y = d.cross(x); u = i / (n - 1); R_ = r(u) if callable(r) else r; R_ *= 1 + (.06 * abs(sin(i * rebr)) if rebr else 0)
        for j in range(nv): a = 2 * pi * j / nv; f = lambda w: math.copysign(abs(w) ** .7, w); vs.append(c + x * f(cos(a)) * R_ + y * f(sin(a)) * R_ * pl)
    fa = [(i * nv + j, i * nv + (j + 1) % nv, (i + 1) * nv + (j + 1) % nv, (i + 1) * nv + j) for i in range(n - 1) for j in range(nv)] + [tuple(range(nv))[::-1], tuple(range((n - 1) * nv, n * nv))]; me = bpy.data.meshes.new('t'); me.from_pydata(vs, [], fa); me.update(); return put(me, M, par=par)
def cil(R, h, M, loc, par, fas=.03, n=96):   # цилиндр вдоль взгляда с фаской
    pr = [(0, 0), (R - fas, 0), (R, fas), (R, h)]; vs = [(r * cos(2 * pi * i / n), y, r * sin(2 * pi * i / n)) for r, y in pr for i in range(n)]; fa = [(k * n + i, k * n + (i + 1) % n, (k + 1) * n + (i + 1) % n, (k + 1) * n + i) for k in range(3) for i in range(n)]; me = bpy.data.meshes.new('c'); me.from_pydata(vs, [], fa); me.update(); bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); o = put(me, M, loc, par=par); o.modifiers.new('e', 'EDGE_SPLIT').split_angle = .5; return o
def pus(): o = bpy.data.objects.new('p', None); bpy.context.collection.objects.link(o); return o
def kamera():
    s = scena(SM); p = pus(); p.rotation_euler = (.05, 0, 0); KO = mat('koza', (38, 36, 42), .62, bump=46); ME = mat('met', (176, 180, 190), .30, .9); CH = mat('chr', (22, 22, 27), .35); RE = mat('rem', (104, 62, 36), .62, bump=30)
    put(sq(1.28, .40, .62, .22, .30), KO, (0, 0, -.10), par=p); put(sq(1.30, .42, .20, .30, .30), ME, (0, 0, .66), par=p); put(sq(1.29, .41, .07, .3, .3), ME, (0, 0, -.74), par=p); put(sq(.46, .36, .26, .45, .45), ME, (0, -.02, .96), par=p); put(sq(.30, .05, .15, .35, .35), mat('vsp', (255, 246, 214), .15, e=.5), (0, -.39, .98), par=p)
    put(sq(.17, .17, .08, .3, 1), ME, (.86, 0, .92), par=p); put(sq(.11, .11, .06, .4, 1), mat('kno', (206, 52, 50), .35), (.86, 0, 1.02), par=p); put(sq(.21, .21, .09, .25, 1), CH, (-.84, 0, .92), par=p); put(sq(.20, .05, .10, .4, .4), mat('vid', (40, 62, 90), .08, .2), (-.84, -.41, .67), par=p); put(sq(.055, .05, .055, 1, 1), mat('lam', (255, 90, 60), .2, e=2.5), (.88, -.41, .67), par=p)
    for R, h, y, M in ((.70, .30, -.66, ME), (.65, .30, -.92, CH), (.58, .30, -1.16, CH)): cil(R, h, M, (0, y, -.10), p)
    for i in range(40): a = 2 * pi * i / 40; put(sq(.018, .10, .018, .5, .5), ME, (.655 * cos(a), -.78, -.10 + .655 * sin(a)), par=p)
    o = put(sq(.47, .12, .47, 1, 1), mat('stk', (16, 26, 70), .02, .6), (0, -1.14, -.10), par=p); put(sq(.30, .05, .30, 1, 1), mat('stk2', (40, 76, 170), .05, .3, e=.25), (.02, -1.22, -.12), par=p); put(sq(.09, .03, .06, 1, 1), mat('bli', (255, 255, 255), .1, e=3.), (-.17, -1.29, .09), (0, -.5, 0), par=p); put(sq(.04, .03, .03, 1, 1), mat('bli'), (.15, -1.29, -.28), par=p)
    for d in (-1, 1): put(sq(.07, .10, .10, .5, .5), ME, (d * 1.30, -.02, .62), par=p); trub([(d * 1.31, -.02, .66), (d * 1.30, -.02, 1.3), (d * 1.10, .0, 2.1), (d * .80, .06, 2.80), (d * .62, .30, 3.12)], .085, RE, p, pl=.35)
    return s, 1.35, 5.4, 3.6
def sharf():
    s = scena(SM); p = pus(); p.rotation_euler = (.10, 0, math.radians(20)); M = mat('wool', (36, 142, 110), .95, bump=60, sheen=.5); rebro(.64, .25, M, (0, 0, -.02), (.12, .05, 0), p, 1.08, .92, 96, .05); rebro(.60, .22, M, (.02, -.03, .25), (-.05, -.10, .8), p, 1.06, .92, 96, .05)
    trub([(-.10, -.70, .10), (-.20, -.95, -.15), (-.26, -.92, -.75), (-.22, -.84, -1.4), (-.26, -.82, -1.95)], lambda u: .20 + .13 * min(1, u * 2.2), M, p, rebr=1.6, pl=.34); put(sq(.28, .20, .25, .75, .75), M, (-.14, -.88, .02), (0, .3, 0), par=p)
    for i in range(9): x = -.535 + i * .068; trub([(x, -.82, -1.90), (x + .012 * sin(i * 2), -.83, -2.06), (x + .03 * sin(i * 3), -.82, -2.22)], .026, M, p)
    return s, -.75, 3.4, 2.6
def vorot():
    s = scena(SM); p = pus(); M = mat('wl2', (168, 174, 186), .95, bump=60, sheen=.4); rebro(.60, .20, M, (0, 0, 0), (.10, 0, 0), p, 1.0, .85, 84, .07); rebro(.57, .17, M, (0, -.02, .22), (.06, 0, .5), p, 1.0, .85, 84, .07); return s, 0, 2, 1.4
def karty():
    s = scena(SM); p = pus(); p.rotation_euler = (.10, 0, math.radians(16))
    for i, a in enumerate((-46, -24, -2, 20, 42)):
        q = pus(); q.parent = p; q.location = (0, -.05 * i, 0); q.rotation_euler = (0, math.radians(a), 0); kr = i % 2 == 0; put(sq(.52, .022, .76, .10, .16), mat('kar', (250, 248, 242), .35), (0, 0, 1.45), par=q); MM = mat('kra', (202, 36, 48), .4) if kr else mat('che', (26, 26, 34), .4); D = lambda x, z, k: [put(sq(.17 * k, .010, .23 * k, 1.9, 2), MM, (x, -.024, z), par=q)] if kr else [put(sq(.085 * k, .010, .085 * k, 1, 1), MM, (x + u * k, -.024, z + v * k), par=q) for u, v in ((-.09, -.02), (.09, -.02), (0, .12))] + [put(sq(.03 * k, .010, .13 * k, .8, 1), MM, (x, -.024, z - .10 * k), par=q)]
        D(0, 1.45, 1.5); D(-.35, 1.98, .55); D(.35, .92, .55)
    return s, 1.05, 4.2, 3.4
def ochki():
    s = scena(SM); p = pus(); M = mat('opr', (34, 30, 38), .22)
    for d in (-1, 1): bpy.ops.mesh.primitive_torus_add(major_radius=.36, minor_radius=.05, major_segments=64, minor_segments=14); o = bpy.context.object; [setattr(f, 'use_smooth', True) for f in o.data.polygons]; o.data.materials.append(M); o.location = (d * .46, 0, 0); o.rotation_euler = (pi / 2, 0, 0); o.parent = p; trub([(d * .81, .0, .06), (d * 1.15, .25, .09), (d * 1.40, .6, .08)], .042, M, p)
    trub([(-.12, 0, .05), (0, -.05, .12), (.12, 0, .05)], .045, M, p); return s, 0, 3.2, 1.2
if __name__ == '__main__':
    SM = int(os.environ.get('SM', 32)); n = sys.argv[1]; s, cz, w, h = globals()[n](); H_ = {'kamera': 4.9, 'sharf': 3.6, 'karty': 3.0, 'ochki': 1.2, 'vorot': 1.4}[n]; W_ = {'kamera': 3.2, 'sharf': 2.4, 'karty': 4.4, 'ochki': 3.2, 'vorot': 2.0}[n]; F.EL = math.radians(3); kadr(s, W_, H_, 0, cz, 200); s.render.filepath = os.path.abspath(f'out/acc_{n}.png'); bpy.ops.render.render(write_still=True); print(n, 'ok')
