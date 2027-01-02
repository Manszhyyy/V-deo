"""Карта «Двор» (своя, 2 на 2): подробная сборка в Blender. python dvor.py <папка ph> <выход.png> <камера 0..4> [W H SM]"""
import bpy, bmesh, sys, math, random; from math import pi, cos, sin; from mathutils import Vector as V, Matrix as M
PH, OUT, KAM = sys.argv[1], sys.argv[2], int(sys.argv[3]); W_, H_, SM = [int(x) for x in (sys.argv[4:7] or (960, 540, 40))]
bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; rr = random.Random(7); MT = {}; PR = {}
# ---------- материалы: сканы, наложение по мировым метрам, грязь снизу ----------
TX = dict(kam=('sandstone_blocks_05', 3, (1.06, 1., .92)), svk=('white_sandstone_blocks_02', 2.2, (1.05, 1., .92)), sht=('rough_plaster_broken', 3.2, (1.42, 1.50, 1.72)), sh2=('damaged_plaster', 3, (1.25, 1.18, 1.05)), zem=('cobblestone_floor_08', 2.4, (1.25, 1.10, .88)), plit=('stone_pavers', 2.4, (1.9, 1.7, 1.42)), der=('weathered_brown_planks', 1.8, (1., .92, .84)))
def mt(n, cv=(1, 1, 1)):
    k = (n, cv)
    if k in MT: return MT[k]
    f, me, t = TX[n]; m = bpy.data.materials.new(n); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; g = N.new('ShaderNodeNewGeometry'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1 / me,) * 3; L.new(g.outputs['Position'], mp.inputs[0])
    def im(w, cs):
        q = N.new('ShaderNodeTexImage'); q.image = bpy.data.images.load(f'{PH}/t/{f}_{w}.jpg', check_existing=True); q.image.colorspace_settings.name = cs; q.projection = 'BOX'; q.projection_blend = .15; L.new(mp.outputs[0], q.inputs[0]); return q.outputs[0]
    def mix(f_, a, b_, tip='MIX'):
        q = N.new('ShaderNodeMix'); q.data_type = 'RGBA'; q.blend_type = tip
        for i, v in ((0, f_), (6, a), (7, b_)): (L.new(v, q.inputs[i]) if hasattr(v, 'is_linked') else setattr(q.inputs[i], 'default_value', v))
        return q.outputs[2]
    def noi(sc, d=4, v=None): q = N.new('ShaderNodeTexNoise'); q.inputs['Scale'].default_value = sc; q.inputs['Detail'].default_value = d; L.new(v or g.outputs['Position'], q.inputs['Vector']); return q.outputs[0]
    def st(x, a, b_, lo=0., hi=1.): q = N.new('ShaderNodeMapRange'); q.interpolation_type = 'SMOOTHSTEP'; L.new(x, q.inputs[0]); [setattr(q.inputs[i + 1], 'default_value', v) for i, v in enumerate((a, b_, lo, hi))]; return q.outputs[0]
    def ma(o, a, b_): q = N.new('ShaderNodeMath'); q.operation = o; [(L.new(v, q.inputs[i]) if hasattr(v, 'is_linked') else setattr(q.inputs[i], 'default_value', v)) for i, v in enumerate((a, b_))]; q.use_clamp = True; return q.outputs[0]
    c = mix(1., im('Diffuse', 'sRGB'), tuple(a * b_ for a, b_ in zip(t, cv)) + (1,), 'MULTIPLY'); c = mix(st(noi(.35), .35, .65, .0, .35), c, mix(1., c, (.62, .55, .46, 1), 'MULTIPLY'))
    sx = N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Position'], sx.inputs[0]); ao = N.new('ShaderNodeAmbientOcclusion'); ao.samples = 6; ao.inputs['Distance'].default_value = .5
    if n in ('zem', 'plit'): c = mix(ma('MULTIPLY', st(ma('ADD', ma('MULTIPLY', noi(.5), .75), ma('MULTIPLY', noi(3.), .25)), .44, .60), .8), c, (.50, .36, .22, 1))
    else: c = mix(ma('MULTIPLY', st(ma('ADD', ma('MULTIPLY', sx.outputs[2], .5), ma('MULTIPLY', noi(1.6), .5)), .55, .16), .62), c, mix(1., c, (.42, .33, .24, 1), 'MULTIPLY'))
    c = mix(st(ao.outputs[1], .75, .25, 0, .65), c, mix(1., c, (.34, .27, .20, 1), 'MULTIPLY')); L.new(c, b.inputs['Base Color']); L.new(im('Rough', 'Non-Color'), b.inputs['Roughness'])
    bu = N.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = .75; bu.inputs['Distance'].default_value = .045; L.new(im('Displacement', 'Non-Color'), bu.inputs['Height']); L.new(bu.outputs[0], b.inputs['Normal']); MT[k] = m; return m
def pr(n, c, ro=.6, me=0., em=0):
    if n in MT: return MT[n]
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = ro; b.inputs['Metallic'].default_value = me
    if em: b.inputs['Emission Color'].default_value = (*c, 1); b.inputs['Emission Strength'].default_value = em
    MT[n] = m; return m
def zhel(): return pr('zhel', (.035, .032, .030), .5, .6)
def obj(me, m, X=M()): o = bpy.data.objects.new('o', me); s.collection.objects.link(o); me.materials.append(m); me.transform(X); return o   # сразу в мировых метрах, чтобы камень не тянулся
# ---------- кирпичики ----------
def box(X, a, b, c, m, bev=.02, kol=0.):   # коробка со снятыми гранями; kol — неровность камня
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=2); [setattr(v, 'co', V((v.co.x * a + rr.uniform(-kol, kol), v.co.y * b + rr.uniform(-kol, kol), v.co.z * c + rr.uniform(-kol, kol)))) for v in bm.verts]
    if bev: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(bev, a * .6, b * .6, c * .6), segments=2, affect='EDGES', profile=.6)
    me = bpy.data.meshes.new('b'); bm.to_mesh(me); bm.free(); return obj(me, m, X)
T = lambda x, y, z, a=0.: M.Translation((x, y, z)) @ M.Rotation(a, 4, 'Z')
def cyl(X, r, h, m, n=20, r2=None):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=n, radius1=r, radius2=r if r2 is None else r2, depth=h); [setattr(f, 'smooth', len(f.verts) == 4) for f in bm.faces]; me = bpy.data.meshes.new('c'); bm.to_mesh(me); bm.free(); return obj(me, m, X)
def prut(p, q, r, m): d = V(q) - V(p); return cyl(M.Translation((V(p) + V(q)) / 2) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4(), r, d.length, m, 8)
def arkP(u, v0, w, h, n=14): r = w / 2; return [(u - r, v0)] + [(u - r * cos(pi * i / n), v0 + h - r + r * sin(pi * i / n)) for i in range(n + 1)] + [(u + r, v0)]
def rekP(u, v0, w, h): return [(u - w / 2, v0), (u - w / 2, v0 + h), (u + w / 2, v0 + h), (u + w / 2, v0)]
def list_(X, kont, th, m, bev=.022):   # плоский контур с дырами → толстая стена со скруглёнными краями
    cu = bpy.data.curves.new('k', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'; cu.extrude = th / 2 - bev; cu.bevel_depth = bev; cu.bevel_resolution = 1; cu.offset = -bev
    for P in kont:
        sp = cu.splines.new('POLY'); sp.points.add(len(P) - 1); sp.use_cyclic_u = True
        for p, q in zip(sp.points, P): p.co = (*q, 0, 1)
    o = bpy.data.objects.new('k', cu); s.collection.objects.link(o); bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); bpy.data.curves.remove(cu); me.materials.clear(); return obj(me, m, X)
def predm(n, X, sc=1.):   # модель Poly Haven
    if n not in PR:
        a = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f'{PH}/m/{n}/{n}.gltf'); O = [o for o in set(bpy.data.objects) - a if o.type == 'MESH']; bpy.context.view_layer.update()
        if n == 'exterior_aircon_unit': O = sorted(O, key=lambda o: o.name)[:1]
        P = [o.matrix_world @ V(c) for o in O for c in o.bound_box]; lo = [min(p[i] for p in P) for i in range(3)]; hi = [max(p[i] for p in P) for i in range(3)]; C = M.Translation((-(lo[0] + hi[0]) / 2, -(lo[1] + hi[1]) / 2, -lo[2])); PR[n] = [(o.data, C @ o.matrix_world) for o in O]
        for o in set(bpy.data.objects) - a: bpy.data.objects.remove(o)
    S = M.Diagonal((*(sc if isinstance(sc, tuple) else (sc,) * 3), 1))
    for me, K in PR[n]: o = bpy.data.objects.new(n, me); s.collection.objects.link(o); o.matrix_world = X @ S @ K
class Sten:   # стена: начало, направление; лицо смотрит вправо от направления. u — вдоль, v — вверх, d — наружу
    def __init__(w, x, y, a, L, H, m, th=.45, obe=0): a = math.radians(a); w.a, w.L, w.H, w.m, w.th = a, L, H, m, th; w.X = M.Translation((x, y, 0)) @ M.Rotation(a, 4, 'Z'); w.pr, w.dy = [], []; w.obe = obe
    def t(w, u, v, d=0., r=0.): return w.X @ M.Translation((u, -d, v)) @ M.Rotation(r, 4, 'Z')
    def b(w, u, v, d, a, c, b, m, bev=.02, kol=0.): return box(w.t(u, v, d), a, b, c, m, bev, kol)   # a вдоль, c вверх, b наружу
    def proem(w, u, W, h, ark=1): w.pr.append((u, W, h, ark)); w.obr(u, 0, W, h, ark)
    def obr(w, u, v0, W, h, ark):   # камни вокруг проёма
        k = mt('svk')
        for sd in ((0,) if not w.obe else (0, w.th)):
            d = .03 if sd == 0 else -w.th - .03
            n = max(2, int((h - (W / 2 if ark else 0)) / .32)); hh = (h - (W / 2 if ark else 0)) / n
            for i in range(n):
                for q in (-1, 1): e = .17 if (i + (q > 0)) % 2 else .11; w.b(u + q * (W / 2 + e), v0 + (i + .5) * hh, d, e, hh * .485, .06, k, .018, .006)
            if ark:
                n = 11
                for i in range(n): a = pi * (i + .5) / n; r = W / 2 + .15; X = w.t(u - r * cos(a), v0 + h - W / 2 + r * sin(a), d) @ M.Rotation(a - pi / 2, 4, 'Y'); box(X, (W / 2 + .15) * pi / n * .48, .075 + (.03 if i == n // 2 else 0), .16 + (.05 if i == n // 2 else 0), k, .018, .005)
            else: w.b(u, v0 + h + .12, d, W / 2 + .30, .12, .075, k, .02, .005)
    def okno(w, u, v, W=.95, h=1.35, ark=1, st=1, cv=(.35, .62, .66), resh=0, sv=0):
        w.dy.append(arkP(u, v, W, h) if ark else rekP(u, v, W, h)); w.obr(u, v, W, h, ark); w.b(u, v - .05, .07, W / 2 + .26, .055, .15, mt('svk'), .02, .004); gl = -w.th + .10; D = mt('der', (.72, .62, .52))
        w.b(u, v + h / 2, gl - .05, W / 2, h / 2, .01, pr('tma', (.012, .013, .016), .9) if not sv else pr('sv', (1., .62, .28), .9, 0, .5), 0); w.b(u, v + h / 2, gl, W / 2, h / 2, .006, pr('steklo', (.10, .13, .16), .06, .0), 0)
        for q in (-1, 1): w.b(u + q * (W / 2 - .03), v + h / 2, gl + .03, .035, h / 2, .03, D, .008)
        for z in (.035, h * .36, h * .70): w.b(u, v + z, gl + .03, W / 2, .024, .028, D, .006)
        w.b(u, v + h / 2, gl + .03, .022, h / 2, .028, D, .006)
        if resh: [prut(w.t(u - W / 2 + (i + .5) * W / 6, v, .02).translation, w.t(u - W / 2 + (i + .5) * W / 6, v + h - .06, .02).translation, .011, zhel()) for i in range(6)]; [prut(w.t(u - W / 2, v + z, .02).translation, w.t(u + W / 2, v + z, .02).translation, .011, zhel()) for z in (.25, h * .6)]
        if st:
            S_ = mt('der', cv)
            for q in (-1, 1):
                X = w.t(u + q * (W / 2 + .02), v, .06) @ M.Rotation(q * -rr.uniform(.08, .5), 4, 'Z') @ M.Translation((q * W * .25, 0, 0)); hs = h - (W * .22 if ark else 0)
                for e in (-1, 1): box(X @ M.Translation((e * W * .225, 0, hs / 2)), .035, .018, hs / 2, S_, .006)
                for z in (.04, hs * .5, hs - .04): box(X @ M.Translation((0, 0, z)), W * .24, .018, .04, S_, .006)
                n = int(hs / .075); [box(X @ M.Translation((0, 0, .06 + i * .075)) @ M.Rotation(.6, 4, 'X'), W * .20, .006, .032, S_, 0) for i in range(n)]
    def dver(w, u, W=1.25, h=2.45, st=1): w.proem(u, W, h); predm('large_castle_door', w.t(u, 0, -.26), (W / 2.03 * 1.02, 1, h / 2.97 * 1.01)); w.b(u, .05, .20, W / 2 + .25, .06, .28, mt('svk'), .03, .006)
    def balkon(w, u, v, L=2.6, g=.95):
        k = mt('svk'); w.b(u, v, g / 2, L / 2, .07, g / 2 + .03, k, .025, .004); w.b(u, v - .10, g / 2 - .03, L / 2 - .05, .04, g / 2 - .03, k, .015)
        for q in (-1, 0, 1): w.b(u + q * (L / 2 - .2), v - .25, .24, .07, .12, .24, k, .03, .005); w.b(u + q * (L / 2 - .2), v - .42, .12, .065, .10, .12, k, .03, .005)
        Z = zhel(); P = lambda a, z, d: w.t(a, v + z, d).translation; A = [(u - L / 2 + .05, .02), (u - L / 2 + .05, g - .05), (u + L / 2 - .05, g - .05), (u + L / 2 - .05, .02)]
        for p, q in zip(A, A[1:]):
            for z, r in ((.95, .020), (.14, .012), (.80, .010)): prut(P(p[0], z, p[1]), P(q[0], z, q[1]), r, Z)
            n = max(2, int(math.dist(p, q) / .12))
            for i in range(n + 1): t = i / n; a, d = p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t; prut(P(a, .07, d), P(a, .95, d), .008, Z)
    def gotovo(w, cok=1, karn=1, poyas=0, ug=(1, 1), vn=1):
        P = [(0, 0)]   # контур с проёмами до земли
        for u, W, h, ark in sorted(w.pr): P += arkP(u, 0, W, h) if ark else rekP(u, 0, W, h)
        P += [(w.L, 0), (w.L, w.H), (0, w.H)]; list_(w.X @ M.Translation((0, w.th / 2, 0)) @ M.Rotation(pi / 2, 4, 'X'), [P] + w.dy, w.th, w.m); k = mt('svk'); obe = (1, -1) if w.obe else (1,)
        otr = lambda: (lambda E: [(a, b) for a, b in zip([0] + [e[1] for e in E], [e[0] for e in E] + [w.L]) if b - a > .15])(sorted((u - W / 2 - .30, u + W / 2 + .30) for u, W, h, _ in w.pr))
        for sd in obe:
            D = (lambda d: d) if sd > 0 else (lambda d: -w.th - d)
            if cok:
                for a, b in otr():
                    n = max(1, int((b - a) / .62)); q = (b - a) / n
                    for i in range(n): w.b(a + (i + .5) * q, .24, D(.02), q * .492, .24, .065, k, .03, .008)
            if poyas: w.b(w.L / 2, poyas, D(.02), w.L / 2, .075, .07, k, .025); w.b(w.L / 2, poyas + .10, D(.02), w.L / 2, .03, .10, k, .012)
            if karn: w.b(w.L / 2, w.H - .22, D(.02), w.L / 2, .06, .09, k, .02); w.b(w.L / 2, w.H - .10, D(.02), w.L / 2 + .05, .06, .17, k, .02); [w.b((i + .5) * .42, w.H - .30, D(.03), .07, .06, .10, k, .015) for i in range(int(w.L / .42))]
        n = int(w.H / .34)
        for e, U in zip(ug, (0, w.L)):
            if not e: continue
            for i in range(n): a = .30 if i % 2 else .18; w.b(U + (a if U == 0 else -a), .48 + (i + .5) * .34, .012 if not w.obe else -w.th / 2, a, .163, .05 if not w.obe else w.th / 2 + .035, k, .022, .006) if .48 + (i + 1) * .34 < w.H - .3 else 0
        w.b(w.L / 2, w.H + .05, -w.th / 2, w.L / 2 + .06, .06, w.th / 2 + .10, k, .025)
        if vn: w.b(w.L / 2, w.H / 2, -w.th - .6, w.L / 2, w.H / 2, .5, pr('tma', (.012, .013, .016), .9), 0); w.b(w.L / 2, w.H - .25, -w.th - 2.5, w.L / 2, .05, 2.5, mt('plit'), 0)
def polotno(P, cv, cv2, n=12, prov=.5):   # растянутая ткань между четырьмя точками
    bm = bmesh.new(); K = 24; A, B, C, D = [V(p) for p in P]; G = [[None] * (K + 1) for _ in range(n + 1)]; uv = bm.loops.layers.uv.new()
    for i in range(n + 1):
        for j in range(K + 1): u, v = i / n, j / K; p = A.lerp(B, u).lerp(D.lerp(C, u), v); p.z -= prov * (sin(pi * u) * .6 + sin(pi * v) * .8) + .03 * sin(v * 40 + u * 5); G[i][j] = bm.verts.new(p)
    for i in range(n):
        for j in range(K): f = bm.faces.new((G[i][j], G[i + 1][j], G[i + 1][j + 1], G[i][j + 1])); f.smooth = True; f.material_index = (i // 2) % 2
    me = bpy.data.meshes.new('t'); bm.to_mesh(me); bm.free(); o = obj(me, tkan(cv)); me.materials.append(tkan(cv2)); return o
def tkan(c):
    k = ('tk', c)
    if k not in MT: m = bpy.data.materials.new('tk'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = .95; t = N.new('ShaderNodeBsdfTranslucent'); t.inputs[0].default_value = (*[min(1, x * 1.3) for x in c], 1); q = N.new('ShaderNodeMixShader'); q.inputs[0].default_value = .45; L.new(b.outputs[0], q.inputs[1]); L.new(t.outputs[0], q.inputs[2]); L.new(q.outputs[0], [x for x in N if x.type == 'OUTPUT_MATERIAL'][0].inputs[0]); MT[k] = m
    return MT[k]
def yasch(x, y, z=0, a=0.):   # два ряда своих дощатых ящиков
    for q in (-1, 1):
        for e in (0, 1):
            h = .62 - e * .06; X = T(x + q * .43 * cos(a), y + q * .43 * sin(a), z + e * .64, a + rr.uniform(-.07, .07)); cv = rr.choice(((.95, .82, .66), (.85, .74, .62), (1., .88, .70))); D = mt('der', cv); K = mt('der', tuple(c * .78 for c in cv))
            box(X @ T(0, 0, h / 2), .37, .74, h / 2 - .02, pr('tma', (.012, .013, .016), .9), 0)
            for i in range(4):
                zz = (i + .5) * h / 4; [box(X @ T(d * .385, 0, zz), .014, .76, h / 8 - .006, D, .006, .002) for d in (-1, 1)]; [box(X @ T(0, d * .755, zz), .385, .014, h / 8 - .006, D, .006, .002) for d in (-1, 1)]
            [box(X @ T(-.385 + (i + .5) * .77 / 5, 0, h), .072, .77, .016, D, .006, .002) for i in range(5)]
            for d in (-1, 1):
                for g in (-1, 1): box(X @ T(d * .405, g * .70, h / 2), .018, .055, h / 2, K, .007); box(X @ T(d * .345, g * .775, h / 2), .055, .018, h / 2, K, .007)
                for zz in (.05, h - .05): box(X @ T(d * .405, 0, zz), .018, .66, .05, K, .007); box(X @ T(0, d * .775, zz), .30, .018, .05, K, .007)
                box(X @ T(d * .404, 0, h / 2) @ M.Rotation(math.atan2(h - .2, 1.25) * d, 4, 'X'), .014, .70, .045, K, .006)
# ---------- карта: 26 × 22 м. Спецназ сверху (y+), террор снизу (y−) ----------
box(T(0, 0, -.1), 30, 30, .1, mt('zem'), 0)
BL, SR, TR = (.35, .62, .66), (.55, .45, .36), (.62, .36, .26)
w = Sten(-13.0, 11, 0, 26, 6.6, mt('sht')); w.dver(4); w.okno(7.6, 1.1, resh=1, cv=SR); w.dver(13.2, 1.6, 2.8); w.okno(18, 1.1, cv=SR, resh=1); w.okno(21.6, 1.1, cv=SR)
for i, u in enumerate((2.2, 5.2, 8.6, 11.2, 15.2, 18.2, 21.6, 24)): w.okno(u, 4.1, .9, 1.3, cv=BL if i % 3 else SR, sv=i == 2)
w.balkon(13.2, 3.85, 3.0); w.gotovo(poyas=3.35)
w = Sten(13, 11, -90, 22, 7.4, mt('sh2')); w.okno(3.2, 1.2, cv=BL, resh=1); w.dver(16.8); w.okno(19.6, 1.2, cv=BL); [w.okno(u, 2.55, .95, 1.5, cv=TR) for u in (7.2, 10.6, 13.6)]; [w.okno(u, 5.1, .9, 1.25, cv=(BL, TR)[i % 2]) for i, u in enumerate((2.2, 5, 7.8, 10.8, 13.8, 16.8, 19.8))]; w.balkon(16.8, 4.85, 2.4); w.gotovo(poyas=4.55)
w = Sten(13, -11, 180, 26, 6.2, mt('sht', (1., .93, .84))); w.dver(5.2); w.okno(8.8, 1.1, cv=TR, resh=1); w.okno(12, 1.1, cv=TR); w.dver(16.4, 1.5, 2.7); w.okno(20.4, 1.1, cv=TR, resh=1); [w.okno(u, 3.9, .9, 1.25, cv=(TR, SR, BL)[i % 3], sv=i == 4) for i, u in enumerate((2, 5.2, 8.4, 11.4, 14, 18.8, 22.4))]; w.balkon(11.4, 3.65, 2.6); w.gotovo(poyas=3.2)
w = Sten(-13, -11, 90, 22, 7.0, mt('kam')); w.okno(2.6, 1.2, cv=SR, resh=1); w.dver(11, 1.4, 2.6); w.okno(7.4, 1.2, .9, 1.2, st=0, resh=1); w.okno(14.6, 1.2, .9, 1.2, st=0, resh=1); w.okno(19.4, 1.2, cv=SR); [w.okno(u, 4.7, .9, 1.3, cv=(SR, BL)[i % 2]) for i, u in enumerate((2.4, 5.6, 8.8, 12, 15.2, 18.6))]; w.gotovo(poyas=4.1)
# ворота центра: сверху с окном снайпера, снизу — со сдвинутой аркой
w = Sten(-5.5, 7.4, 0, 11, 4.1, mt('kam'), .6, 1); w.proem(4.2, 2.1, 3.0); w.dy.append(rekP(8.4, 1.05, 1.7, 1.05)); w.obr(8.4, 1.05, 1.7, 1.05, 0); w.b(8.4, .99, -.3, 1.05, .05, .42, mt('svk'), .02); w.gotovo(vn=0)
w = Sten(6, -7.2, 180, 12, 4.1, mt('kam'), .6, 1); w.proem(8.0, 2.2, 3.0); w.okno(3.4, 1.4, 1., 1.3, st=0, resh=1); w.gotovo(vn=0)
# западная галерея: арки, балки, плоская крыша
w = Sten(-8.3, 6.2, -90, 12.4, 3.9, mt('sht'), .6, 1)
[w.proem(1.75 + i * 2.95, 2.0, 2.95) for i in range(4)]; w.gotovo(vn=0)
box(T(-10.8, 0, 3.72), 2.25, 6.2, .07, mt('der', (.8, .7, .6)), .01); [box(T(-10.8, -5.8 + i * .95, 3.52), 2.25, .09, .12, mt('der', (.62, .5, .4)), .015, .008) for i in range(13)]; box(T(-10.8, 0, 3.90), 2.25, 6.2, .10, mt('plit'), 0); box(T(-10.65, 0, .02), 2.35, 6.2, .03, mt('plit'), .01)
# восточная терраса: 1,2 м, лестницы, каменные перила
box(T(10.5, .5, .6), 2.5, 5.5, .6, mt('kam'), .02); box(T(10.45, .5, 1.2), 2.62, 5.6, .05, mt('plit'), .02)
for i in range(6): h = 1.2 - i * .2; [box(T(11.2, .5 + q * (5.5 + .2 + i * .36), h / 2 - .08), 1.75, .19, h / 2 - .02, mt('svk'), .025, .006) for q in (-1, 1)]; box(T(8.0 - .2 - i * .36, .2, h / 2 - .08), .19, 1.05, h / 2 - .02, mt('svk'), .025, .006)
def perila(x0, y0, x1, y1):
    L = math.dist((x0, y0), (x1, y1)); a = math.atan2(y1 - y0, x1 - x0); X = T(x0, y0, 1.25, a); k = mt('svk'); box(X @ T(L / 2, 0, .06), L / 2, .13, .06, k, .02); box(X @ T(L / 2, 0, .88), L / 2, .15, .06, k, .025); n = int(L / .30)
    for i in range(n + 1):
        Y = X @ T(L * i / n, 0, 0)
        if i in (0, n): box(Y @ T(0, 0, .46), .15, .15, .46, k, .025); box(Y @ T(0, 0, .97), .19, .19, .05, k, .025)
        else: cyl(Y @ T(0, 0, .30), .05, .36, k, 12, .085); cyl(Y @ T(0, 0, .64), .085, .32, k, 12, .045)
perila(8.05, -4.9, 8.05, -.95); perila(8.05, 1.35, 8.05, 5.9); perila(8.05, 5.95, 9.35, 5.95); perila(8.05, -4.95, 9.35, -4.95)
# центр: колодец, низкая стенка, ящики, лавка
k = mt('svk')
for j in range(3):
    for i in range(14): a = (i + j * .5) * 2 * pi / 14; box(T(1.35 * cos(a), 1.35 * sin(a), .15 + j * .29, a), .17, .285, .14, k, .03, .012)
for i in range(14): a = i * 2 * pi / 14; box(T(1.38 * cos(a), 1.38 * sin(a), .91, a), .24, .305, .05, k, .025, .006)
cyl(T(0, 0, .45), 1.2, .02, pr('voda', (.02, .05, .05), .03), 32); [box(T(q * 1.15, 0, 1.75), .075, .075, .85, mt('der', (.7, .6, .5)), .015) for q in (-1, 1)]; prut((-1.3, 0, 2.5), (1.3, 0, 2.5), .07, mt('der', (.7, .6, .5))); prut((.15, 0, 2.5), (.15, 0, 1.45), .012, zhel()); predm('wooden_bucket_01', T(.15, 0, 1.12), 1.)
for q in (-1, 1): box(M.Translation((0, q * .48, 2.78)) @ M.Rotation(q * -.55, 4, 'X'), 1.6, .62, .035, mt('der', (.75, .62, .5)), .01)
w = Sten(-5.4, -2.6, 0, 3.0, 1.15, mt('kam'), .45, 1); w.gotovo(cok=0, karn=0, ug=(0, 0), vn=0)
w = Sten(3.1, 3.4, 0, 2.6, 1.15, mt('kam'), .45, 1); w.gotovo(cok=0, karn=0, ug=(0, 0), vn=0)
yasch(4.6, -3.4, 0, .1); yasch(-5.0, 3.6, 0, 1.5); yasch(-10.4, 3.0, .05, .05); yasch(11.4, 3.2, 1.25, 1.6); yasch(9.4, -2.6, 1.25, .1)
[predm('wine_barrel_01', T(x, y, z, rr.uniform(0, 6)), 1.3) for x, y, z in ((-12.2, -3.4, .05), (-12.1, -2.4, .05), (12.3, -4.3, 1.25), (6.9, 9.9, 0), (-7.2, -9.9, 0), (-6.3, -10.2, 0), (5.7, -3.2, 0))]
# лавка с навесом у северных ворот
for x in (-.9, .9): [prut((x * 1.25 + 7.0 - 9.9, y, 0), (x * 1.25 + 7.0 - 9.9, y, h), .035, mt('der', (.7, .6, .5))) for y, h in ((-5.2, 2.2), (-6.5, 2.7))]
box(T(-2.9, -5.85, .84), 1.1, .5, .04, mt('der', (.9, .78, .62)), .012); [box(T(-2.9 + q * 1.0, -5.85, .4), .05, .45, .4, mt('der', (.7, .6, .5)), .01) for q in (-1, 1)]; box(T(-2.9, -5.40, .42), 1.05, .02, .38, mt('der', (.8, .68, .55)), .008); polotno([(-4.1, -6.6, 2.75), (-1.7, -6.6, 2.75), (-1.7, -5.0, 2.2), (-4.1, -5.0, 2.2)], (.42, .10, .07), (.62, .54, .42), 12, .05)
[predm(n, T(x, -5.85, .88, rr.uniform(0, 6)), q) for n, x, q in (('jug_01', -3.6, 1.2), ('wicker_basket_01', -3.0, 1.2), ('wicker_basket_01', -2.3, 1.1), ('planter_pot_clay', -1.95, .7))]
# ткань над проходами и цветы
polotno([(-7.9, 6.9, 4.0), (-5.6, 7.6, 4.0), (-5.6, 10.9, 4.6), (-8.0, 10.9, 4.6)], (.55, .47, .34), (.55, .47, .34), 12, .35); polotno([(6.2, -7.4, 4.0), (12.8, -6.6, 4.9), (12.8, -9.6, 4.9), (6.4, -10.9, 4.2)], (.10, .26, .28), (.10, .26, .28), 12, .5); polotno([(-8.0, -6.0, 3.9), (-4.6, -7.1, 4.0), (-4.6, -10.9, 4.4), (-9.4, -10.9, 4.4)], (.55, .47, .34), (.48, .16, .10), 12, .45)
[predm('potted_plant_02', T(x, y, z, rr.uniform(0, 6)), q) for x, y, z, q in ((-2.2, 10.4, 0, 1.25), (2.6, 10.4, 0, 1.15), (8.5, 6.6, 0, 1.2), (-12.4, 5.6, .05, 1.2), (12.4, 5.4, 1.25, 1.1), (6.3, -6.6, 0, 1.1), (12.3, -9.9, 0, 1.3))]
[predm('planter_box_01', X, 1.) for X in (T(-.75, 10.2, 3.92), T(1.1, 10.2, 3.92))]; [predm('exterior_aircon_unit', X, 1.) for X in (T(12.78, 7.4, 4.0, -pi / 2), T(-12.78, -4, 4.4, pi / 2))]; predm('utility_box_01', T(5.0, 10.7, 0), 1.1)
# дома вдали
for i in range(26): a = i / 26 * 2 * pi; R_ = 19 + (i * 7) % 6; h = 5 + (i * 5) % 5; X = T(cos(a) * R_ * 1.15, sin(a) * R_, h / 2, rr.uniform(-.1, .1)); box(X, 3, 3, h / 2, mt(('sht', 'kam', 'sh2')[i % 3]), .03); box(X @ T(0, 0, h / 2 + .05), 3.15, 3.15, .08, k, .02); [box(X @ T(u, -3.01 if a < pi else 3.01, 1.0), .38, .03, .6, pr('tma', (.012, .013, .016), .9), 0) for u in (-1.6, 0, 1.6)]
# ---------- свет и камера ----------
wd = bpy.data.worlds.new('w'); s.world = wd; wd.use_nodes = True; N, L = wd.node_tree.nodes, wd.node_tree.links; e = N.new('ShaderNodeTexEnvironment'); e.image = bpy.data.images.load(f'{PH}/nebo.hdr'); mp = N.new('ShaderNodeMapping'); tc = N.new('ShaderNodeTexCoord'); L.new(tc.outputs['Generated'], mp.inputs[0]); mp.inputs['Rotation'].default_value = (0, 0, 2.2); L.new(mp.outputs[0], e.inputs[0]); L.new(e.outputs[0], N['Background'].inputs[0]); N['Background'].inputs[1].default_value = 1.35
sl = bpy.data.lights.new('s', 'SUN'); sl.energy = 6.0; sl.angle = .009; sl.color = (1, .90, .74); so = bpy.data.objects.new('s', sl); s.collection.objects.link(so); so.rotation_euler = (math.radians(42), 0, math.radians(-128))
KM = [((2.6, -6.2, 1.65), (-3.2, 4.5, 1.9), 78), ((-10.9, -5.4, 1.65), (-9.6, 5, 1.5), 78), ((12.2, 5.2, 2.9), (1.5, -3.6, .9), 78), ((-4.6, 10.0, 1.65), (3.0, -2, 1.6), 80), ((4, -24, 27), (.3, -1.2, 0), 46)]
p, q, f = KM[KAM]; c = bpy.data.cameras.new('c'); c.angle = math.radians(f); co = bpy.data.objects.new('c', c); s.collection.objects.link(co); co.location = p; co.rotation_euler = (V(q) - V(p)).to_track_quat('-Z', 'Y').to_euler(); s.camera = co
R = s.render; R.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = SM; s.cycles.use_denoising = True; s.cycles.max_bounces = 5; s.cycles.diffuse_bounces = 3; R.resolution_x, R.resolution_y = W_, H_; R.threads_mode = 'FIXED'; R.threads = 2; s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Medium High Contrast'; s.view_settings.exposure = -.10; R.filepath = OUT; R.image_settings.file_format = 'PNG'
if __name__ == '__main__': print('предметов', len(bpy.data.objects), flush=True); bpy.ops.render.render(write_still=True)
