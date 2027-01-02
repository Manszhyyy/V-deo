"""Реалистичное оружие «Блок 5» (формы свои). python real.py [имя[:скин]…] → out/r_*.png. Пушка: x вперёд, z вверх, единица ≈ 0.3 м"""
from mathutils.bvhtree import BVHTree
import sys, os, math, bpy, bmesh; from math import pi, cos, sin; from mathutils import Vector as V, Matrix
GAME = int(os.environ.get('GAME', 0)); LOW = int(os.environ.get('LOW', 0)); SEG = 14 if GAME else 20 if LOW else 48; SKIN = None; G_ = [None]; MT = {}
# ---------- материалы ----------
def lin(c): return tuple((v / 255) ** 2.2 for v in c) + (1,)
class U:   # сборка узлов материала
    def __init__(u, n): u.M = bpy.data.materials.new(n); u.M.use_nodes = True; u.N = u.M.node_tree.nodes; u.L = u.M.node_tree.links; u.b = u.N['Principled BSDF']; u.co = u.N.new('ShaderNodeTexCoord').outputs['Object']
    def s_(u, i, v): (u.L.new(v, i) if hasattr(v, 'is_linked') else setattr(i, 'default_value', v))
    def mp(u, sc, rot=(0, 0, 0)): q = u.N.new('ShaderNodeMapping'); u.L.new(u.co, q.inputs[0]); q.inputs['Scale'].default_value = sc; q.inputs['Rotation'].default_value = rot; return q.outputs[0]
    def noi(u, sc, d=5, di=0., v=None, ro=.6): q = u.N.new('ShaderNodeTexNoise'); q.inputs['Scale'].default_value = sc; q.inputs['Detail'].default_value = d; q.inputs['Distortion'].default_value = di; q.inputs['Roughness'].default_value = ro; u.L.new(v or u.co, q.inputs['Vector']); return q.outputs[0]
    def st(u, x, a, b, lo=0., hi=1.): q = u.N.new('ShaderNodeMapRange'); q.interpolation_type = 'SMOOTHSTEP'; [u.s_(q.inputs[k], v) for k, v in ((0, x), (1, a), (2, b), (3, lo), (4, hi))]; return q.outputs[0]
    def ma(u, op, a, b=0.): q = u.N.new('ShaderNodeMath'); q.operation = op; u.s_(q.inputs[0], a); u.s_(q.inputs[1], b); q.use_clamp = op in ('ADD', 'SUBTRACT'); return q.outputs[0]
    def mix(u, f, a, b, tip='MIX'): q = u.N.new('ShaderNodeMix'); q.data_type = 'RGBA'; q.blend_type = tip; [u.s_(q.inputs[k], v) for k, v in ((0, f), (6, a), (7, b))]; return q.outputs[2]
    def kray(u, r, a=.995, b=.90):   # где острый край
        bv = u.N.new('ShaderNodeBevel'); bv.samples = 4 if LOW else 6; bv.inputs['Radius'].default_value = r; ge = u.N.new('ShaderNodeNewGeometry'); d = u.N.new('ShaderNodeVectorMath'); d.operation = 'DOT_PRODUCT'; u.L.new(bv.outputs[0], d.inputs[0]); u.L.new(ge.outputs['Normal'], d.inputs[1]); ao = u.ao(.035, True); return u.ma('MULTIPLY', u.st(d.outputs['Value'], a, b), u.st(ao, .97, .70))
    def ao(u, dist, ins=False): q = u.N.new('ShaderNodeAmbientOcclusion'); q.samples = 4 if LOW else 8; q.inside = ins; q.only_local = False; q.inputs['Distance'].default_value = dist; return q.outputs[1]
    def nor(u, *H):   # рельеф: [(высота, сила)…]
        p = None
        for h, k in H:
            q = u.N.new('ShaderNodeBump'); q.inputs['Strength'].default_value = k; q.inputs['Distance'].default_value = .004; u.L.new(h, q.inputs['Height'])
            if p: u.L.new(p, q.inputs['Normal'])
            else: bv = u.N.new('ShaderNodeBevel'); bv.samples = 4 if LOW else 6; bv.inputs['Radius'].default_value = .007; u.L.new(bv.outputs[0], q.inputs['Normal'])
            p = q.outputs[0]
        u.L.new(p, u.b.inputs['Normal'])
    def tsar(u, sc=(5, 5, 190), por=.70):   # тонкие царапины в разные стороны, пятнами
        r = None
        for k, rot in enumerate(((.3, .5, 0), (1.1, -.35, .4), (0, 1.25, 1.))): x = u.ma('MULTIPLY', u.st(u.noi(1, 2, 0, u.mp(sc, rot)), por, por + .035), u.st(u.noi(2.6, 2, 0, u.mp((1,) * 3, (k, k, k))), .47, .60)); r = u.ma('MAXIMUM', r, x) if r else x
        return r
def dovod(u, c, ro, me, wear, kind):   # общая отделка: стёртые края, царапины, грязь
    gryaz = u.ma('MULTIPLY', u.st(u.ao(.085), .86, .42), u.st(u.noi(7, 6), .28, .58)); e1 = u.ma('MULTIPLY', u.kray(.016), u.st(u.noi(13, 9, .4), .40, .60)); e2 = u.ma('MULTIPLY', u.kray(.05, .99, .80), u.st(u.noi(5, 8), .38, .66)); ca = u.tsar(); W = u.ma('MULTIPLY', e1, wear); W2 = u.ma('MULTIPLY', e2, .35 * wear)
    gol = {'met': (.40, .40, .405, 1), 'pol': (.15, .15, .15, 1), 'der': (.36, .20, .10, 1)}[kind]; c = u.mix(W2, c, gol); c = u.mix(u.ma('MULTIPLY', ca, .55 * min(1, wear + .2)), c, gol); c = u.mix(W, c, gol); c = u.mix(u.ma('MULTIPLY', gryaz, .78), c, (.018, .014, .011, 1) if kind != 'pol' else (.050, .044, .036, 1)); c = u.mix(u.ma('MULTIPLY', u.st(u.noi(2.2, 7), .56, .74), .16), c, (.11, .095, .075, 1))
    ro = u.ma('ADD', ro, u.ma('MULTIPLY', gryaz, .36)); ro = u.ma('SUBTRACT', ro, u.ma('MULTIPLY', W, .14 if kind == 'met' else .05)); ro = u.ma('ADD', ro, u.ma('MULTIPLY', ca, .10)); u.s_(u.b.inputs['Base Color'], c); u.s_(u.b.inputs['Roughness'], ro)
    if kind == 'met': u.s_(u.b.inputs['Metallic'], u.ma('SUBTRACT', me, u.ma('MULTIPLY', gryaz, .75)))
    else: u.b.inputs['Metallic'].default_value = 0
def mt(n, c, ro=.5, me=0., kind='met', wear=.5, sc=1.):
    """kind: met — сталь, pol — пластик, der — дерево, gl — гладкое без износа"""
    if n in MT: return MT[n]
    if GAME:
        M = bpy.data.materials.new(n); M.use_nodes = True; N = M.node_tree.nodes; b = N['Principled BSDF']; b.inputs['Metallic'].default_value = me; b.inputs['Roughness'].default_value = ro; r = N.new('ShaderNodeValToRGB'); r.color_ramp.elements[1].color = lin(c); M.node_tree.links.new(r.outputs[0], b.inputs['Base Color']); MT[n] = M; return M
    u = U(n); c = lin(c); d = lambda k: tuple(min(1, v * k) for v in c[:3]) + (1,)
    if kind == 'gl': u.b.inputs['Base Color'].default_value = c; u.b.inputs['Roughness'].default_value = ro; u.b.inputs['Metallic'].default_value = me; MT[n] = u.M; return u.M
    if kind == 'met': a = u.noi(3.2, 9); g = u.noi(150, 3); C_ = u.mix(u.st(a, .32, .68), d(.66), d(1.28)); R = u.st(u.noi(9, 7), .3, .7, ro - .10, ro + .13); u.nor((g, .10), (u.noi(34, 5), .06))
    elif kind == 'pol': a = u.noi(4, 7); g = u.noi(210, 1); C_ = u.mix(u.st(a, .3, .7), d(.80), d(1.22)); R = u.st(u.noi(12, 6), .3, .7, ro - .06, ro + .12); u.nor((g, .34), (u.noi(20, 4), .05))
    else:
        v = u.mp((.55, 3.4, 3.4)); w = u.noi(2.6, 7, 1.7, v); k = u.ma('MODULO', u.ma('MULTIPLY', w, 9.), 1.); po = u.st(u.noi(1, 3, 0, u.mp((9, 130, 130))), .56, .68); C_ = u.mix(u.st(u.noi(1.5, 5, .6, v), .30, .70), d(.48), d(1.25)); C_ = u.mix(u.st(k, .0, .9, .55, .0), C_, d(.30)); C_ = u.mix(u.ma('MULTIPLY', po, .62), C_, d(.16)); R = u.st(u.noi(6, 7), .3, .7, ro - .08, ro + .16); u.nor((po, .22), (k, .05)); u.b.inputs['Coat Weight'].default_value = .18; u.b.inputs['Coat Roughness'].default_value = .3
    dovod(u, C_, R, me, wear, kind); MT[n] = u.M; return u.M
def skm(k):   # краска скина
    n = 'skin_' + k
    if n in MT: return MT[n]
    M = bpy.data.materials.new(n); M.use_nodes = True; N = M.node_tree.nodes; L = M.node_tree.links; b = N['Principled BSDF']; co = N.new('ShaderNodeTexCoord'); ms = {'chrome': (.06, 1), 'gold': (.16, 1), 'frost': (.35, .1), 'toxic': (.35, .2), 'lava': (.45, .2), 'neon': (.25, .2), 'graf': (.35, 0), 'galaxy': (.14, .35)}[k]; b.inputs['Roughness'].default_value, b.inputs['Metallic'].default_value = ms; b.inputs['Coat Weight'].default_value = .0 if ms[1] == 1 else .6; b.inputs['Coat Roughness'].default_value = .08
    def noi(s, d=6, di=0., v=None): q = N.new('ShaderNodeTexNoise'); q.inputs['Scale'].default_value = s; q.inputs['Detail'].default_value = d; q.inputs['Distortion'].default_value = di; L.new(v or co.outputs['Object'], q.inputs['Vector']); return q.outputs[0]
    def ramp(x, *st, tip='LINEAR'):
        r = N.new('ShaderNodeValToRGB'); r.color_ramp.interpolation = tip; e = r.color_ramp.elements; e[0].position, e[0].color = st[0][0], lin(st[0][1]); e[1].position, e[1].color = st[-1][0], lin(st[-1][1]); [setattr(e.new(p), 'color', lin(c)) for p, c in st[1:-1]]; L.new(x, r.inputs[0]); return r.outputs[0]
    def em(c, x, s): L.new(c, b.inputs['Emission Color']); L.new(x, b.inputs['Emission Strength']); return s
    W = lambda t, s, dist=0, rot=(0, 0, 0): (lambda w, m: (setattr(w, 'wave_type', 'BANDS'), setattr(m.inputs['Rotation'], 'default_value', rot), L.new(co.outputs['Object'], m.inputs[0]), L.new(m.outputs[0], w.inputs['Vector']), setattr(w.inputs['Scale'], 'default_value', s), setattr(w.inputs['Distortion'], 'default_value', dist), w.outputs[1])[-1])(N.new('ShaderNodeTexWave'), N.new('ShaderNodeMapping'))
    if k == 'chrome': c = ramp(noi(3), (.3, (190, 196, 206)), (.7, (240, 244, 250)))
    elif k == 'gold': c = ramp(noi(4, 8), (.32, (196, 118, 24)), (.62, (255, 196, 84)))
    elif k == 'frost': c = ramp(noi(3.2, 10, 1.6), (.30, (38, 84, 150)), (.46, (120, 190, 240)), (.56, (235, 246, 255)), (.72, (255, 255, 255)))
    elif k == 'toxic': c = ramp(noi(2.6, 5, 1.2), (.44, (22, 30, 20)), (.47, (60, 120, 14)), (.52, (120, 255, 30)), (.66, (200, 255, 90)))
    elif k == 'lava': x = noi(3.4, 7, .8); c = ramp(x, (.40, (22, 14, 14)), (.475, (60, 16, 8)), (.495, (255, 120, 10)), (.505, (255, 214, 90)), (.525, (230, 50, 6)), (.56, (30, 16, 14)), (.7, (20, 13, 13))); em(c, ramp(x, (.47, (0, 0, 0)), (.5, (255, 255, 255)), (.53, (0, 0, 0))), 1)
    elif k == 'neon': c = ramp(W(0, 1.1, 1.2, (0, .9, 0)), (.0, (20, 12, 44)), (.70, (20, 12, 44)), (.72, (255, 20, 140)), (.82, (255, 20, 140)), (.84, (20, 12, 44)), (.92, (20, 12, 44)), (.94, (10, 200, 255)), (1, (10, 200, 255))); L.new(c, b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = .22
    elif k == 'graf':
        vo = N.new('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value = 2.9; nn = N.new('ShaderNodeMix'); nn.data_type = 'VECTOR'; nn.inputs[0].default_value = .16; n3 = N.new('ShaderNodeTexNoise'); n3.inputs['Scale'].default_value = 3; L.new(co.outputs['Object'], n3.inputs['Vector']); L.new(co.outputs['Object'], nn.inputs[4]); L.new(n3.outputs[1], nn.inputs[5]); L.new(nn.outputs[1], vo.inputs['Vector']); se = N.new('ShaderNodeSeparateColor'); L.new(vo.outputs[1], se.inputs[0]); c = ramp(se.outputs[0], (0, (255, 44, 96)), (.18, (18, 178, 240)), (.36, (255, 190, 20)), (.54, (240, 240, 232)), (.70, (28, 22, 56)), (.84, (110, 224, 90)), tip='CONSTANT')
    else: c0 = ramp(noi(1.9, 8, .9), (.34, (10, 8, 34)), (.47, (84, 30, 170)), (.56, (236, 70, 190)), (.66, (60, 150, 255)), (.78, (190, 236, 255))); vo = N.new('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value = 17; L.new(co.outputs['Object'], vo.inputs['Vector']); s = ramp(vo.outputs[0], (.05, (255, 255, 255)), (.10, (0, 0, 0))); ad = N.new('ShaderNodeMix'); ad.data_type = 'RGBA'; ad.blend_type = 'ADD'; ad.inputs[0].default_value = 1; L.new(c0, ad.inputs[6]); L.new(s, ad.inputs[7]); c = ad.outputs[2]
    if GAME: L.new(c, b.inputs['Base Color'])
    else: u = U.__new__(U); u.M, u.N, u.L, u.b, u.co = M, N, L, b, co.outputs['Object']; met = ms[1] == 1; dovod(u, c, u.st(u.noi(9, 7), .3, .7, max(.05, ms[0] - .05), ms[0] + .12), 1., .55, 'met') if met else dovod(u, c, u.st(u.noi(9, 7), .3, .7, ms[0] - .04, ms[0] + .12), 0., .7, 'pol'); u.nor((u.noi(170, 2), .06), (u.noi(30, 4), .05))
    MT[n] = M; return M
CV = dict(st=((46, 48, 52), .40, 1., 'met', 1.), sk=((58, 60, 62), .52, 1., 'met', .9), st2=((84, 86, 90), .38, 1., 'met', 1.), se=((168, 168, 170), .28, 1., 'met', .5), po=((34, 35, 37), .60, 0., 'pol', .55), te=((9, 9, 10), .75, 0., 'gl', 0), tan=((140, 116, 82), .60, 0., 'pol', .8), ol=((68, 74, 50), .60, 0., 'pol', .8), de=((118, 68, 36), .40, 0., 'der', .8), de2=((78, 42, 26), .42, 0., 'der', .7), lat=((190, 138, 62), .28, 1., 'met', .3), kr=((140, 30, 24), .6, 0., 'pol', .4), ste=((16, 30, 58), .05, .4, 'gl', 0), bir=((60, 220, 120), .4, 0., 'gl', 0), bel=((170, 172, 174), .6, 0., 'gl', 0))
if GAME: CV.update(de=((112, 62, 32), .42, 0., 'der', .3), de2=((84, 42, 24), .40, 0., 'der', .3))
SKC = set()   # какие материалы красит скин
def m_(n):
    if SKIN and n in SKC: return skm(SKIN)
    c, ro, me, k, w = CV[n]; return mt('r_' + n, c, ro, me, k, w)
# ---------- детали ----------
def dob(o, m, bev=0, seg=3, ug=35):
    o.data.materials.append(m_(m)); o.parent = G_[0]
    for p in o.data.polygons: p.use_smooth = True
    if bev: b = o.modifiers.new('b', 'BEVEL'); b.width = bev * (1 if bev < .018 else .72); b.segments = 1 if GAME or LOW and (bev < .010 or len(o.data.polygons) < 7 and bev < .016) else min(seg, 2) if LOW else seg; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(ug); b.harden_normals = True
    try: o.data.set_sharp_from_angle(angle=math.radians(38))
    except Exception: pass
    return o
def obm(bm): me = bpy.data.meshes.new('d'); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('d', me); bpy.context.scene.collection.objects.link(o); return o
def okr(P, n=None):   # скруглить углы, у которых указан радиус
    n = n or (2 if GAME else 4 if LOW else 6); R = []
    for i, p in enumerate(P):
        if len(p) < 3 or not p[2]: R.append(V(p[:2])); continue
        a, c, b = V(P[i - 1][:2]), V(p[:2]), V(P[(i + 1) % len(P)][:2]); u, w = (a - c), (b - c); r = min(p[2], u.length * .48, w.length * .48); s, e = c + u.normalized() * r, c + w.normalized() * r; R += [(1 - t) ** 2 * s + 2 * t * (1 - t) * c + t * t * e for t in (j / n for j in range(n + 1))]
    return R
KR = []   # уже готовые круглые корпуса: прорези, винты и насечки ложатся по их изгибу
def sdvig(x, z, w, d):
    b = max([h.y * d for h in (t.ray_cast(V((x, d * 2, z)), V((0, -d, 0)))[0] for t in KR) if h] or [0]); return b - w if w - .05 < b < w else 0
def prilozh(bm, w, d):
    if not KR: return
    R0 = [sdvig(v.co.x, v.co.z, w, d) for v in bm.verts]; kr = min(R0)
    if kr == 0: return
    def sdv(v): q = sdvig(v.co.x, v.co.z, w, d); return q or (0 if any(t.ray_cast(V((v.co.x, d * 2, v.co.z)), V((0, -d, 0)))[0] and t.ray_cast(V((v.co.x, d * 2, v.co.z)), V((0, -d, 0)))[0].y * d >= w for t in KR) else min(kr, -.03))
    dr = [sdv(v) for v in bm.verts]
    if max(dr) - min(dr) > .0015:
        zs = [v.co.z for v in bm.verts]; a, b = min(zs), max(zs); n = min(6, int((b - a) / .011))
        for i in range(1, n): bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, a + (b - a) * i / n), plane_no=(0, 0, 1))
    for v in bm.verts: v.co.y += d * sdv(v)
def rebro(m, x0, x1, z0, z1, w, R):   # поперечное ребро: скруглено сверху
    C = [(-w, z0), (w, z0)] + [(w - R + R * cos(i * pi / 8), z1 - R + R * sin(i * pi / 8)) for i in range(5)] + [(-w + R - R * sin(i * pi / 8), z1 - R + R * cos(i * pi / 8)) for i in range(5)]
    bm = bmesh.new(); a, b = [[bm.verts.new((x, y, z)) for y, z in C] for x in (x0, x1)]; bm.faces.new(a); bm.faces.new(b); [bm.faces.new((a[i], a[(i + 1) % len(a)], b[(i + 1) % len(a)], b[i])) for i in range(len(a))]; return dob(obm(bm), m, .004)
def krugl(Q, w, y, R):   # тот же силуэт, но края скруглены по дуге: вложенные контуры, каждый следующий чуть выше
    from shapely.geometry import Polygon; from mathutils.geometry import delaunay_2d_cdt as cdt
    P0 = Polygon([(p.x, p.y) for p in Q]); P0 = P0 if P0.is_valid else P0.buffer(0); VV, E, H = [], [], []
    def kont(c, h): c = list(c)[:-1]; k = len(VV); VV.extend(V(q[:2]) for q in c); H.extend([h] * len(c)); E.extend((k + i, k + (i + 1) % len(c)) for i in range(len(c)))
    for t in (0, 30, 60, 90):
        d = R * (1 - cos(math.radians(t))); h = w - R + R * sin(math.radians(t)); g = P0.buffer(-d, join_style=1, quad_segs=2).simplify(.0012) if t else P0
        for q in getattr(g, 'geoms', [g]):
            if not q.is_empty and q.area > 1e-5: kont(q.exterior.coords, h)
    v, _, f, ov, _, _ = cdt(VV, E, [], 1, 1e-5); h = [max(H[i] for i in o) if o else w - R for o in ov]; bm = bmesh.new(); A = [bm.verts.new((q.x, y - z, q.y)) for q, z in zip(v, h)]; B = [bm.verts.new((q.x, y + z, q.y)) for q, z in zip(v, h)]; K = {}
    for q in f:
        if not P0.buffer(1e-5).contains(Polygon([v[i] for i in q]).representative_point()): continue
        bm.faces.new([A[i] for i in q]); bm.faces.new([B[i] for i in q][::-1])
        for i, j in zip(q, q[1:] + q[:1]): K[i, j] = 1
    for i, j in K:
        if (j, i) not in K: bm.faces.new((A[i], B[i], B[j], A[j]))
    for q in [q for q in bm.verts if not q.link_faces]: bm.verts.remove(q)
    KR.append(BVHTree.FromBMesh(bm)) if not y else 0; return obm(bm)
def pf(m, P, w=.08, bev=.014, y=0., seg=3):   # силуэт сбоку, вытянутый по ширине
    Q = okr(P); xs, zs = [p.x for p in Q], [p.y for p in Q]
    if not GAME and w >= .045 and bev >= .008 and min(max(xs) - min(xs), max(zs) - min(zs)) > .09:
        o = dob(krugl(Q, w, y, min(w * .62, .05)), m); k = o.modifiers.new('w', 'WEIGHTED_NORMAL'); k.keep_sharp = True; return o
    bm = bmesh.new(); a = [bm.verts.new((p.x, y - w, p.y)) for p in Q]; b = [bm.verts.new((p.x, y + w, p.y)) for p in Q]; bm.faces.new(a); bm.faces.new(b); [bm.faces.new((a[i], a[(i + 1) % len(a)], b[(i + 1) % len(a)], b[i])) for i in range(len(a))]; prilozh(bm, abs(y) + w, 1 if y > 0 else -1) if y and w < .013 and abs(y) > .03 else 0; return dob(obm(bm), m, bev, seg)
def bx(m, x0, x1, z0, z1, w, bev=.012, y=0): return pf(m, [(x0, z0), (x1, z0), (x1, z1), (x0, z1)], w, bev, y)
def rev(m, P, z=.07, y=0., seg=None, cap=True):   # точёная деталь вокруг оси x: P = [(x, r)…]
    seg = seg or SEG; bm = bmesh.new(); K = []
    for x, r in P: K.append([bm.verts.new((x, y + r * cos(i * 2 * pi / seg), z + r * sin(i * 2 * pi / seg))) for i in range(seg)])
    for a, b in zip(K, K[1:]): [bm.faces.new((a[i], a[(i + 1) % seg], b[(i + 1) % seg], b[i])) for i in range(seg)]
    if cap: bm.faces.new(K[0]); bm.faces.new(K[-1])
    return dob(obm(bm), m)
def cy(m, x0, x1, r, z=.07, y=0., f=.008): return rev(m, [(x0, r - f), (x0 + f, r), (x1 - f, r), (x1, r - f)], z, y)
def vint(x, z, r=.018, w=.088, m='st2', ob=1):   # штифты и винты по бокам
    for d in ((1, -1) if ob else (1,)):
        bm = bmesh.new(); s = 8 if GAME else 20; a = [bm.verts.new((x + r * cos(i * 2 * pi / s), d * (w - .025), z + r * sin(i * 2 * pi / s))) for i in range(s)]; b = [bm.verts.new((v.co.x, d * (w + .008), v.co.z)) for v in a]; bm.faces.new(b); [bm.faces.new((a[i], a[(i + 1) % s], b[(i + 1) % s], b[i])) for i in range(s)]; dy = d * sdvig(x, z, w, d)
        for v in bm.verts: v.co.y += dy
        dob(obm(bm), m, .003)
        if not GAME: bx('te', x - r * .62, x + r * .62, z - .003, z + .003, .0012, 0, d * (w + .0085) + dy)
def shl(x, z, l, h, w, m='te', bev=.0, ob=1): [pf(m, [(x - l, z - h, h), (x + l, z - h, h), (x + l, z + h, h), (x - l, z + h, h)], .0082, bev, d * (w - .0060)) for d in ((1, -1) if ob else (1,))]   # прорезь
def shlv(x, z, l, h, w, n=.3, m='te'): [pf(m, [(x - l + n * h, z - h), (x + l + n * h, z - h), (x + l - n * h, z + h), (x - l - n * h, z + h)], .0082, 0, d * (w - .0060)) for d in (1, -1)]
def planka(x0, x1, z, w=.048, m='po', sh=.066):
    bx(m, x0, x1, z, z + .018, w * .72, .004); n = int((x1 - x0) / sh); [bx(m, x0 + (i + .18) * sh, x0 + (i + .74) * sh, z + .016, z + .040, w, .0095) for i in range(n)]
def lenta(m, P, th=.016, w=.03, bev=.005, n=10):   # гнутая полоска (скоба, приклад-рамка)
    Q = okr(P, 3 if GAME else 8); L_, R_ = [], []
    for i, p in enumerate(Q):
        d = ((Q[min(i + 1, len(Q) - 1)] - Q[max(i - 1, 0)])); d = V((-d.y, d.x)).normalized() * th; L_.append(p + d); R_.append(p - d)
    bm = bmesh.new(); A = [[bm.verts.new((q.x, s * w, q.y)) for q in S] for S in (L_, R_) for s in (-1, 1)]; k = len(Q)
    for i in range(k - 1): [bm.faces.new((A[a][i], A[a][i + 1], A[b][i + 1], A[b][i])) for a, b in ((0, 1), (1, 3), (3, 2), (2, 0))]
    [bm.faces.new((A[0][i], A[1][i], A[3][i], A[2][i])) for i in (0, k - 1)]; return dob(obm(bm), m, bev, 2)
def spusk(x=.0, z=-.17, m='st'):   # скоба и спуск
    lenta(m, [(x + .09, z + .02), (x + .085, z - .155, .07), (x - .21, z - .165, .07), (x - .26, z + .01)], .010, .030); lenta('st2', [(x - .03, z + .02), (x - .045, z - .05, .05), (x - .005, z - .125)], .014, .018)
def ruk(x=-.30, z=-.16, m='po', w=.066, k=.36, L=.50, ri=1):   # рукоятка: под ладонь, с насечкой
    a = lambda u, v: (x + u - v * k, z - v); pf(m, [a(.02, 0), a(.05, L * .22) + (.05,), a(.005, L * .42) + (.06,), a(.035, L * .74) + (.06,), a(.02, L) + (.03,), a(-.23, L + .03) + (.05,), a(-.235, L * .5) + (.12,), a(-.20, L * .14) + (.06,), a(-.27, 0) + (.04,)], w, .030, seg=5)
    if ri: [shlv(x - .10 - (L * .26 + i * .034) * k, z - L * .26 - i * .034, .070, .0055, w - .0008, 0) for i in range(8)]
def mag(x, z, L=.56, w=.052, b=.115, kr=.55, m='st', rb=3, dno='po'):   # магазин: дуга, рёбра, дно
    n = 4 if GAME else 14; P = lambda u, t: (x + u + kr * L * t * t * .55, z - L * t + u * kr * t * .55); F = [P(b, i / n) for i in range(n + 1)]; B = [P(-b, i / n) for i in range(n + 1)]; pf(m, F + B[::-1], w, .012)
    for j in range(rb): u = -b * .62 + j * (b * 1.24 / max(1, rb - 1)); A = [P(u + .014, .10 + .8 * i / n) for i in range(n + 1)]; C = [P(u - .014, .10 + .8 * i / n) for i in range(n + 1)]; pf(m, A + C[::-1], w + .008, .004)
    a, c = P(b + .018, .97), P(-b - .014, .97); d, e = P(b + .018, 1.05), P(-b - .014, 1.05); pf(dno, [a, d + (.01,), e + (.01,), c], w + .012, .008)
def okno(x, z, w, l=.15, h=.036): shl(x, z, l, h, w, 'te'); pf('se', [(x - l * .86, z - h * .6), (x + l * .55, z - h * .6), (x + l * .55, z + h * .6), (x - l * .86, z + h * .6)], .004, .002, w + .003); pf('st', [(x - l, z - h - .016), (x + l, z - h - .016), (x + l, z - h - .003), (x - l, z - h - .003)], .006, .002, w + .004)
def ruchka(x, z, w, L=.09): rev_y('st2', x, z, w, w + L, .017); rev_y('st', x, z, w + L * .5, w + L + .02, .024)
def rev_y(m, x, z, y0, y1, r):
    s = 10 if GAME else 28; bm = bmesh.new(); a, b = [[bm.verts.new((x + r * cos(i * 2 * pi / s), y, z + r * sin(i * 2 * pi / s))) for i in range(s)] for y in (y0, y1)]; bm.faces.new(a); bm.faces.new(b); [bm.faces.new((a[i], a[(i + 1) % s], b[(i + 1) % s], b[i])) for i in range(s)]; dob(obm(bm), m, .005)
def ruk_v(m, x, z0, z1, r, y=0):   # стойка вертикальная круглая
    s = 10 if GAME else 28; bm = bmesh.new(); a, b = [[bm.verts.new((x + r * cos(i * 2 * pi / s), y + r * sin(i * 2 * pi / s), z)) for i in range(s)] for z in (z0, z1)]; bm.faces.new(a); bm.faces.new(b); [bm.faces.new((a[i], a[(i + 1) % s], b[(i + 1) % s], b[i])) for i in range(s)]; dob(obm(bm), m, .005)
def stvol(x0, x1, r=.036, z=.07, tip='tor', L=.20, m='st'):
    """ствол с дулом: tor — щелевой тормоз, pl — пламегаситель, gl — глушитель, n — голый; возвращает конец"""
    rev(m, [(x0, r * 1.45), (x0 + .05, r * 1.45), (x0 + .07, r * 1.15), (x0 + (x1 - x0) * .5, r * 1.08), (x0 + (x1 - x0) * .52, r), (x1, r)], z)
    if tip == 'n': cy(m, x1 - .05, x1, r * 1.22, z); cy('te', x1 - .002, x1 + .001, r * .6, z, f=.0005); return x1
    R = r * (2.3 if tip == 'gl' else 1.72); e = x1 + L
    if tip == 'gl': rev('st', [(x1 - .05, r * 1.3), (x1 - .02, R * .9), (x1 + .01, R), (e - .03, R), (e, R * .86)], z); [rev('te', [(x1 + .03 + i * .034, R * 1.004), (x1 + .042 + i * .034, R * 1.004)], z, cap=False) for i in range(4)]
    else: rev('st', [(x1 - .04, r * 1.2), (x1 - .02, R), (x1 + .035, R), (x1 + .045, R * .9), (e - .045, R * .9), (e - .035, R), (e - .008, R), (e, R * .9)], z); [shl(x1 + .072 + i * .048, z, .013 if tip == 'tor' else .04, R * .55 if tip == 'tor' else .012, R * .82) for i in range(int((L - .10) / .048) if tip == 'tor' else 1)]
    cy('te', e - .002, e + .0012, r * .72, z, f=.0005); return e
def mushka(x, z, h=.12, m='st'): pf(m, [(x - .045, z), (x + .045, z), (x + .016, z + h * .8), (x - .016, z + h * .8)], .030, .006); bx(m, x - .007, x + .007, z + h * .7, z + h * 1.12, .006, .002); [pf(m, [(x - .018, z + h * .66), (x + .018, z + h * .66), (x + .014, z + h * 1.2, .01), (x - .014, z + h * 1.2, .01)], .005, .002, d * .026) for d in (1, -1)]
def celik(x, z, h=.07, m='st'): bx(m, x - .05, x + .03, z, z + h * .45, .034, .010); [pf(m, [(x - .02, z + h * .3), (x + .02, z + h * .3), (x + .010, z + h * 1.15, .01), (x - .014, z + h * 1.15, .01)], .009, .006, d * .024) for d in (1, -1)]
def optika(x, z, L=.44, r=.055, R=.082, r0=None):   # оптический прицел
    rev('st', [(x - L - .01, R * .84), (x - L, R * .88), (x - L + .17, R * .88), (x - L + .24, r), (x + L - .30, r), (x + L - .20, R), (x + L, R), (x + L + .008, R * .94)], z); cy('ste', x + L - .012, x + L + .010, R * .86, z, f=.001); cy('ste', x - L - .012, x - L, R * .7, z, f=.001); ruk_v('st', x, z, z + r + .060, .036); rev_y('st', x, z, 0, r + .058, .036); [cy('st', x + d - .032, x + d + .032, r + .014, z, f=.004) for d in (-.16, .13)]; [bx('st', x + d - .034, x + d + .034, z - r - .075, z - r + .01, .036, .005) for d in (-.16, .13)]; [vint(x + d, z - r - .03, .012, .037) for d in (-.16, .13)]
    [bx('st2', x - .03 + i * .0, x + .03, z + r + .02 + i * .012, z + r + .025 + i * .012, .0365, 0) for i in range(3)] if not GAME else 0
def kolim(x, z):   # коллиматор: открытая рамка со стеклом
    bx('po', x - .12, x + .12, z, z + .035, .046, .006); pf('st', [(x + .02, z + .03), (x + .11, z + .03), (x + .10, z + .185, .03), (x + .035, z + .185, .03)], .054, .010); pf('ste', [(x + .012, z + .052), (x + .118, z + .052), (x + .104, z + .165, .02), (x + .028, z + .165, .02)], .040, .002); bx('st', x - .11, x - .02, z + .03, z + .066, .034, .008); vint(x, z + .018, .013, .047)
def remen(x, z): lenta('st2', [(x - .035, z), (x - .035, z - .05, .03), (x + .035, z - .05, .03), (x + .035, z)], .006, .022, .002)
# ---------- винтовки ----------
def karkas(hv='po', L=.62, sm='sk'):   # современная коробка: верх и низ
    pf(sm, [(-.64, .145, .01), (L, .145), (L, -.005), (L - .05, -.02), (-.64, -.02, .02)], .078, .012); pf(sm, [(-.64, -.022), (.55, -.022), (.55, -.085, .02), (.45, -.10), (.425, -.34, .015), (.13, -.34, .015), (.105, -.165), (-.20, -.165), (-.36, -.18, .03), (-.52, -.09, .05), (-.64, -.085)], .070, .012)
    okno(.20, .06, .078); vint(.50, -.055, .018, .071); vint(-.47, -.048, .018, .071); vint(-.06, -.085, .012, .071); vint(-.16, -.075, .012, .071); pf('st2', [(-.19, -.10), (-.10, -.086), (-.10, -.066), (-.20, -.062)], .010, .004, .074); shl(.275, -.20, .085, .008, .0702); shl(.275, -.235, .085, .008, .0702); cy('st', -.20, -.10, .028, .095, .070); bx('st', -.70, -.60, .105, .135, .060, .008); spusk(.0, -.16)
def ritm():   # RAPTOR: чёрная винтовка спецназа
    SKC.update(('st', 'po')); karkas(); planka(-.60, .60, .145); pf('po', [(.62, .150, .02), (1.52, .150, .03), (1.55, .10, .03), (1.55, .02, .03), (1.50, -.045, .04), (.66, -.055, .03), (.62, -.03)], .086, .030, seg=5); planka(.64, 1.52, .148); [shl(.76 + i * .155, .060, .052, .021, .0865) for i in range(5)]; [shl(.76 + i * .155, -.005, .052, .012, .083) for i in range(5)]
    bx('st', 1.56, 1.66, -.005, .145, .050, .01); mushka(1.50, .186, .10); celik(-.48, .186, .09); e = stvol(1.5, 1.92, .034); ruk(-.24, -.15); mag(.275, -.335, .46, .050, .118, .50, 'st2', 3)
    cy('st', -1.34, -.64, .052, .065); [cy('te', -1.20 + i * .09, -1.19 + i * .09, .0526, .065, f=.0005) for i in range(5)]; pf('po', [(-.96, .125, .03), (-1.52, .135, .03), (-1.56, .10), (-1.56, -.24, .04), (-1.47, -.25, .04), (-1.38, -.09, .08), (-1.00, .0, .04)], .056, .018, seg=4); pf('te', [(-1.55, .13, .02), (-1.60, .11, .02), (-1.60, -.23, .02), (-1.55, -.245, .02)], .054, .01); shlv(-1.27, .018, .10, .018, .056, .5); vint(-1.05, .04, .016, .057); remen(-1.44, -.235); return e
def ghost():   # GHOST: тихая, с длинным глушителем
    SKC.update(('st', 'po')); karkas(); planka(-.60, .60, .145); rev('po', [(.62, .100), (.64, .108), (1.34, .108), (1.38, .094), (1.38, .05)], .060); planka(.64, 1.34, .150); [shl(.76 + i * .15, .060 + j * .05, .045, .012, .1015 if j else .108) for i in range(4) for j in (-1, 0, 1)]
    celik(-.48, .186, .09); mushka(1.28, .186, .09); e = stvol(1.34, 1.52, .034, .06, 'gl', .62); ruk(-.24, -.15); mag(.275, -.335, .34, .050, .115, .30, 'st2', 3); cy('st', -1.34, -.64, .052, .065); pf('po', [(-.98, .125, .03), (-1.48, .132, .03), (-1.52, .10), (-1.52, -.22, .04), (-1.42, -.22, .04), (-1.30, -.07, .1), (-1.02, -.005, .04)], .056, .018, seg=4); pf('te', [(-1.51, .125, .02), (-1.56, .11, .02), (-1.56, -.21, .02), (-1.51, -.22, .02)], .054, .01); shl(-1.25, .045, .11, .015, .056); remen(-1.42, -.215); kolim(-.05, .186); return e
def fury():   # FURY: дерево и сталь
    SKC.update(('de', 'st')); pf('sk', [(-.72, .10, .02), (.58, .10), (.60, .02), (.60, -.11), (.44, -.14), (-.22, -.14), (-.72, -.11, .02)], .076, .008); pf('st', [(-.70, .095), (.34, .095), (.34, .16, .03), (-.64, .18, .05), (-.71, .15, .03)], .062, .030, seg=5); [rebro('st', x - .008, x + .008, .09, .1685 + .0204 * (.34 - x), .066, .040) for x in (-.38, -.16, .06)]; okno(.13, .068, .076, .17, .026); ruchka(.10, .07, .07, .07); pf('st2', [(-.42, .0), (.02, .03), (.02, .012), (-.42, -.022)], .008, .003, .080); [vint(x, z, .014, .077) for x, z in ((-.60, -.03), (-.42, -.07), (-.10, -.08), (.40, -.06), (.50, .05))]; spusk(-.02, -.14)
    pf('de', [(.62, .065, .02), (1.20, .055, .04), (1.24, .02, .02), (1.22, -.10, .05), (.66, -.13, .05), (.60, -.08, .02)], .092, .040, seg=6); pf('de', [(.64, .085), (1.18, .085), (1.18, .15, .05), (.66, .165, .05)], .060, .035, seg=5); [shl(.78 + i * .14, .078, .040, .008, .075) for i in range(3)]; bx('st', 1.22, 1.27, -.09, .17, .062, .008); bx('st', .58, .63, -.10, .16, .070, .008); cy('st', 1.24, 1.56, .034, .125); bx('st', 1.46, 1.56, .0, .155, .036, .010)
    e = stvol(1.2, 1.90, .034, .03, 'tor', .15); mushka(1.72, .05, .15); cy('se', 1.0, 1.84, .010, -.03); pf('st', [(.36, .11), (.62, .11), (.60, .175, .01), (.38, .155, .01)], .030, .006); bx('st', .385, .405, .16, .195, .028, .003)
    ruk(-.28, -.13, 'de2', .062, .42, .44); mag(.33, -.13, .74, .048, .105, .95, 'st2', 4, 'st2'); pf('de', [(-.70, .075, .02), (-.92, .06, .05), (-1.64, .03, .03), (-1.66, -.30, .04), (-1.56, -.34, .04), (-.96, -.12, .08), (-.70, -.10, .02)], .060, .030, seg=6); pf('st', [(-1.635, .035), (-1.675, .03, .01), (-1.69, -.305, .01), (-1.65, -.325)], .058, .008); remen(-1.40, -.265); vint(-.80, -.02, .016, .061); return e
def scrap():   # SCRAP: старая, складной приклад
    SKC.update(('st', 'po')); pf('sk', [(-.68, .115, .02), (.56, .115), (.58, -.10), (.42, -.135), (-.22, -.135), (-.68, -.10, .02)], .076, .008); pf('st', [(-.66, .11), (.50, .11), (.48, .165, .03), (-.60, .175, .04)], .060, .026, seg=5); okno(.16, .06, .076, .16, .028); ruchka(.02, .125, .058, .07); [vint(x, z, .014, .077) for x, z in ((-.56, -.03), (-.30, -.08), (.38, -.06), (.46, .06))]; spusk(-.02, -.135); planka(-.40, .30, .168, .036)
    pf('po', [(.58, .13, .02), (1.24, .125, .05), (1.28, .05, .03), (1.24, -.09, .05), (.62, -.115, .04)], .088, .036, seg=5); [shlv(.72 + i * .085, .01, .012, .062, .0885, .25) for i in range(6)]; bx('st', 1.26, 1.31, -.06, .15, .056, .008); cy('st', 1.28, 1.56, .032, .125); e = stvol(1.24, 1.92, .033, .035, 'pl', .17); mushka(1.50, .13, .11); celik(-.50, .17, .08); ruk(-.26, -.13, 'po', .062, .38, .46); mag(.33, -.13, .68, .050, .105, .80, 'po', 3)
    lenta('st', [(-.68, .06), (-1.52, .03, .05), (-1.55, -.25, .05), (-1.49, -.27, .03), (-.68, -.06)], .019, .020, .006); pf('te', [(-1.53, .05, .02), (-1.59, .04, .02), (-1.59, -.27, .02), (-1.53, -.28, .02)], .040, .01); bx('st', -.74, -.66, -.085, .09, .050, .01); vint(-.70, 0, .022, .051); return e
def prism():   # PRISM: магазин сзади, встроенный прицел
    SKC.update(('ol', 'po')); pf('ol', [(-1.20, .15, .05), (-.30, .165, .05), (.62, .145, .04), (.66, .05, .04), (.58, -.06, .05), (.40, -.10, .04), (.22, -.14, .04), (-.20, -.14, .04), (-.30, -.20, .05), (-.92, -.20, .03), (-1.0, -.26, .05), (-1.22, -.30, .04), (-1.25, .08, .04)], .082, .036, seg=6); pf('te', [(-1.235, .14, .02), (-1.28, .12, .02), (-1.28, -.28, .02), (-1.225, -.295, .02)], .072, .012); okno(-.46, .075, .080, .13, .032); pf('po', [(-.88, .02, .03), (-.28, .02, .03), (-.28, -.06, .03), (-.88, -.06, .03)], .006, .004, .080); [vint(x, z, .015, .083) for x, z in ((-1.08, .06), (-.14, .08), (.34, .06), (.06, -.07))]; [shl(.08 + i * .1, .10, .032, .009, .080) for i in range(5)]
    bx('st', .60, .78, -.02, .12, .058, .014); cy('st', .74, .98, .030, .125); e = stvol(.72, 1.28, .034, .055, 'pl', .18); ruk(.02, -.13, 'ol', .060, .22, .45); lenta('ol', [(.34, -.10), (.36, -.33, .09), (.10, -.44, .06), (.0, -.50)], .018, .034, .010); lenta('st2', [(.15, -.12), (.135, -.19, .05), (.17, -.26)], .014, .018)
    mag(-.60, -.19, .50, .050, .105, .55, 'po', 3); bx('po', -.22, .34, .155, .215, .034, .012); bx('po', -.16, -.06, .20, .27, .030, .01); bx('po', .18, .28, .20, .27, .030, .01); optika(.06, .33, .30, .048, .066); ruk_v('po', .50, -.28, -.07, .040); return e
def snayp(m, hv, sc_=1., k=0):   # общая снайперка: ложа с пальцевым вырезом
    SKC.update((m,)); pf(m, [(.98, .02, .05), (.98, -.055, .05), (.30, -.115, .05), (.20, -.15, .03), (-.18, -.155, .03), (-.27, -.18, .04), (-.40, -.56, .05), (-.58, -.57, .05), (-.52, -.26, .08), (-.62, -.17, .08), (-.86, -.20, .08), (-1.52, -.33, .05), (-1.60, -.31, .04), (-1.60, .02, .04), (-1.02, .055, .08), (-.72, -.03, .08), (-.50, .0, .05), (-.44, .03, .02)], .074, .034, seg=6); pf('te', [(-1.59, .03, .02), (-1.65, .01, .02), (-1.65, -.31, .02), (-1.59, -.325, .02)], .066, .012); pf(m, [(-1.46, .03), (-1.06, .05), (-1.06, .10, .03), (-1.44, .09, .03)], .056, .022, seg=5); [vint(-1.30 + i * .12, .0, .014, .074) for i in (0, 1)]; cy('st', -.50, .52, .066, .085); okno(.06, .085, .060, .15, .034); cy('se', -.64, -.48, .036, .085)
    rev_y('se', -.36, .06, .05, .13, .018); lenta('se', [(-.36, .06), (-.40, -.02, .03), (-.44, -.07)], .014, .014, .005).location.y = .125; rev_y('st', -.45, -.085, .10, .155, .032); spusk(-.02, -.15); bx('st', .14, .40, -.24, -.10, .050, .012); bx('po', .12, .42, -.265, -.235, .054, .008); planka(-.44, .46, .150, .040, 'st')
def luch():   # HAWK: тяжёлая снайперка
    snayp('ol', 1); rev('st', [(.50, .064), (.56, .060), (.98, .052), (1.0, .044), (1.96, .036), (1.96, .03)], .085); e = stvol(1.9, 1.98, .036, .085, 'tor', .26); optika(.04, .345, .46, .056, .088); [(lenta('st', [(.94, -.03), (1.30, -.10, .05), (1.36, -.08)], .013, .012, .004).location.__setitem__(1, d * .045)) for d in (1, -1)]; cy('st', .90, .98, .03, -.045); return e
def swift():   # SWIFT: лёгкая снайперка
    snayp('de', 1); rev('st2', [(.50, .058), (.56, .052), (.98, .042), (1.62, .030), (1.62, .025)], .085); cy('st', 1.50, 1.64, .038, .085); cy('te', 1.638, 1.642, .018, .085, f=.0005); mushka(1.55, .11, .08); optika(.02, .315, .38, .044, .066); remen(.84, -.055); remen(-1.40, -.30); return 1.64
def lynx():   # LYNX: полуавтомат песочный
    SKC.update(('tan',)); pf('tan', [(-.70, .15, .02), (.60, .15), (.60, .0), (.50, -.10, .02), (.42, -.12), (-.22, -.15), (-.48, -.15, .04), (-.70, -.06, .02)], .080, .016); okno(.20, .06, .080, .17, .038); [vint(x, z, .016, .081) for x, z in ((-.56, .02), (-.10, -.08), (.46, -.04), (.50, .09))]; planka(-.66, .58, .15); spusk(0, -.145); pf('tan', [(.60, .145, .03), (1.34, .135, .05), (1.38, .05, .04), (1.32, -.05, .05), (.62, -.075, .03)], .084, .034, seg=5); planka(.64, 1.30, .146); [shl(.74 + i * .13, .045, .044, .016, .0845) for i in range(5)]; e = stvol(1.34, 2.02, .038, .05, 'tor', .25); ruk(-.24, -.14, 'po'); mag(.30, -.12, .40, .054, .135, .12, 'st2', 3); optika(.05, .36, .42, .054, .080)
    pf('tan', [(-.70, .11, .02), (-1.62, .09, .03), (-1.66, .05), (-1.66, -.30, .04), (-1.52, -.32, .04), (-1.40, -.14, .08), (-.94, -.06, .05), (-.70, -.05)], .060, .024, seg=5); pf('te', [(-1.65, .085, .02), (-1.71, .06, .02), (-1.71, -.29, .02), (-1.65, -.31, .02)], .058, .012); pf('tan', [(-1.44, .085), (-1.06, .095), (-1.06, .15, .03), (-1.42, .145, .03)], .048, .02); shlv(-1.16, .0, .12, .020, .060, .6); [(lenta('st', [(1.18, -.05), (1.28, -.40, .03), (1.34, -.46)], .014, .012, .004).location.__setitem__(1, d * .05)) for d in (1, -1)]; return e
# ---------- средний класс ----------
def shmel():   # RUSH: компактный
    SKC.update(('st', 'po')); pf('sk', [(-.56, .15, .03), (.60, .15, .02), (.62, .03, .02), (.58, -.04), (-.56, -.04, .02)], .074, .022, seg=4); pf('po', [(-.50, -.04), (.52, -.04), (.52, -.09, .02), (.36, -.12), (.34, -.30, .02), (.10, -.30, .02), (.08, -.16), (-.24, -.16), (-.50, -.10, .03)], .064, .014); okno(.16, .065, .074, .12, .032); planka(-.48, .56, .15); [vint(x, z, .014, .075) for x, z in ((-.46, .02), (.50, -.065), (-.06, -.09))]; spusk(-.02, -.155); pf('po', [(.60, .13, .03), (1.0, .125, .04), (1.02, .06, .03), (.98, -.05, .04), (.62, -.06, .03)], .080, .034, seg=5); [shl(.70 + i * .09, .04, .028, .016, .0805) for i in range(3)]; ruk(.90, -.05, 'po', .046, .06, .30, 0); e = stvol(.98, 1.16, .032, .065, 'pl', .15); ruk(-.24, -.14, 'po', .062); mag(.22, -.295, .50, .042, .088, .30, 'st2', 2)
    [cy('st2', -1.14, -.52, .016, .11, d * .045) for d in (1, -1)]; pf('st', [(-1.12, .15, .02), (-1.18, .15, .02), (-1.20, -.20, .03), (-1.10, -.18, .03), (-1.08, .05)], .060, .014); celik(-.42, .19, .07); mushka(.90, .13, .11); return e
def whisper():   # WHISPER: весь в глушителе
    SKC.update(('st', 'po')); cy('st', -.56, .62, .084, .06, f=.02); pf('po', [(-.56, .02), (.50, .02), (.50, -.08, .02), (.36, -.11), (.34, -.27, .02), (.10, -.27, .02), (.08, -.15), (-.24, -.15), (-.56, -.09, .03)], .066, .014); okno(.16, .075, .078, .12, .028); [vint(x, z, .014, .067) for x, z in ((-.44, -.03), (.42, -.04), (-.06, -.08))]; spusk(-.02, -.145); rev('po', [(.60, .07), (.62, .100), (.92, .104), (.96, .086)], .06); [shl(.72 + i * .055, .06, .012, .05, .100) for i in range(4)]; rev('st', [(.94, .07), (.96, .084), (1.64, .084), (1.67, .07)], .06); [rev('te', [(1.02 + i * .17, .0846), (1.035 + i * .17, .0846)], .06, cap=False) for i in range(4)]; cy('te', 1.668, 1.672, .03, .06, f=.0005); cy('st', .58, .80, .026, .155); ruchka(.66, .155, .02, .09); ruk(-.24, -.13, 'po', .062); mag(.22, -.265, .56, .042, .088, .70, 'st2', 2)
    lenta('st', [(-.54, .04), (-1.18, .03, .04), (-1.20, -.20, .04)], .020, .022, .006); pf('te', [(-1.17, .09, .02), (-1.23, .08, .02), (-1.23, -.25, .02), (-1.17, -.25, .02)], .046, .012); celik(-.44, .14, .09); mushka(.84, .15, .09); return 1.67
def hive():   # HIVE: магазин сверху, короткая
    SKC.update(('po', 'tan')); pf('tan', [(-1.04, .10, .05), (-.40, .13, .04), (.48, .11, .05), (.60, .03, .05), (.52, -.10, .06), (.34, -.13, .04), (.30, -.36, .07), (.14, -.38, .06), (.10, -.20, .08), (-.06, -.18, .08), (-.16, -.44, .08), (-.42, -.44, .07), (-.48, -.24, .08), (-.86, -.24, .06), (-1.06, -.28, .05), (-1.10, .02, .04)], .088, .040, seg=6); pf('te', [(-1.085, .09, .02), (-1.14, .07, .02), (-1.14, -.27, .02), (-1.085, -.275, .02)], .076, .014); pf('te', [(-.02, -.10, .05), (.20, -.11, .05), (.16, -.26, .07), (.02, -.28, .07)], .0890, .0); lenta('st2', [(.13, -.10), (.115, -.16, .04), (.145, -.22)], .012, .020)
    bx('ste', -.98, .30, .125, .175, .052, .014); bx('po', -1.0, -.86, .12, .185, .060, .012); [bx('lat', -.80 + i * .062, -.762 + i * .062, .134, .166, .0532, .004) for i in range(17)]; bx('st', .30, .56, .10, .20, .046, .014); planka(-.60, .46, .195, .036); kolim(.02, .232); cy('st', .54, .70, .046, .05); e = stvol(.62, .86, .030, .05, 'pl', .15); [vint(x, z, .016, .089) for x, z in ((-.92, -.06), (-.60, -.02), (.38, .0))]; [shl(-.40 + i * .06, -.06, .008, .05, .0885) for i in range(4)]; return e
def buzz():   # BUZZ: маленький быстрый
    SKC.update(('st',)); bx('sk', -.46, .50, -.045, .145, .070, .014); okno(.10, .075, .070, .11, .034); bx('st', -.20, .04, .145, .175, .018, .005); ruk_v('st2', -.08, .15, .215, .022); pf('st', [(-.20, -.045), (.04, -.045), (.02, -.52), (-.22, -.52)], .056, .016); [shl(-.10, -.20 - i * .036, .075, .006, .0565) for i in range(7)]; mag(-.10, -.50, .40, .042, .078, 0, 'st2', 2); lenta('st', [(.26, -.04), (.25, -.19, .05), (.03, -.20)], .010, .026); lenta('st2', [(.13, -.04), (.115, -.09, .03), (.145, -.15)], .012, .016); [vint(x, z, .014, .071) for x, z in ((-.36, .05), (.38, .0), (.38, .10))]; cy('st', .48, .58, .050, .055); e = stvol(.54, .74, .030, .055, 'n'); mushka(.44, .145, .05); celik(-.38, .145, .05)
    [cy('st2', -.98, -.44, .013, .09, d * .050) for d in (1, -1)]; lenta('st', [(-.96, .10), (-1.02, .10, .02), (-1.03, -.18)], .014, .054, .005); remen(.44, -.045); return e
def grom():   # BLAST: помповый дробовик
    SKC.update(('de', 'st')); pf('sk', [(-.60, .125, .05), (-.44, .16, .05), (.54, .16), (.56, -.04), (.40, -.10, .03), (-.40, -.10, .03), (-.60, -.05, .03)], .070, .018); okno(.20, .085, .070, .15, .036); shl(.14, -.075, .15, .012, .071); [vint(x, z, .014, .071) for x, z in ((-.26, -.05), (.06, -.06), (.44, -.02))]; spusk(-.14, -.09); cy('st', .52, 2.10, .050, .115); cy('te', 2.098, 2.102, .038, .115, f=.0005); cy('st', .52, 1.84, .046, -.005); cy('st2', 1.80, 1.90, .052, -.005); bx('st', 1.68, 1.74, -.05, .16, .034, .01); rev('de', [(.80, .066), (.83, .086), (1.34, .090), (1.38, .070)], -.005); [rev('te', [(.88 + i * .052, .0905), (.896 + i * .052, .0905)], -.005, cap=False) for i in range(9)]; cy('se', .56, .82, .010, -.005, .055); bx('st', 2.02, 2.05, .16, .195, .008, .003); cy('lat', 2.02, 2.05, .012, .197)
    pf('de', [(-.58, .11, .03), (-.78, .07, .08), (-1.56, .02, .03), (-1.60, -.36, .04), (-1.50, -.37, .04), (-1.02, -.17, .12), (-.86, -.23, .08), (-.70, -.20, .08), (-.58, -.06, .02)], .062, .034, seg=6); pf('kr', [(-1.57, .03), (-1.63, .01, .02), (-1.655, -.355, .02), (-1.60, -.37)], .060, .012); [(cy('kr', -.24 + i * .13, -.24 + i * .13 + .001, .0, .0) if 0 else pf('kr', [(-.30 + i * .125, -.02), (-.21 + i * .125, -.02), (-.21 + i * .125, .12), (-.30 + i * .125, .12)], .030, .020, -.105), pf('lat', [(-.30 + i * .125, -.045), (-.21 + i * .125, -.045), (-.21 + i * .125, -.018), (-.30 + i * .125, -.018)], .032, .010, -.105)) for i in range(5)]; remen(-1.38, -.325); return 2.10
def stump():   # STUMP: обрез на два ствола
    SKC.update(('de', 'st2')); pf('st2', [(-.34, .135, .05), (.10, .135), (.14, .06), (.14, -.08), (-.28, -.085, .04), (-.38, .02, .05)], .096, .022, seg=4); [cy('st', .10, 1.06, .060, .075, d * .062) for d in (1, -1)]; [cy('te', 1.058, 1.0625, .046, .075, d * .062, f=.0005) for d in (1, -1)]; bx('st', .12, 1.04, .118, .140, .020, .005); cy('lat', .99, 1.01, .012, .148); pf('de', [(.16, .05, .03), (.74, .045, .04), (.76, .0, .03), (.68, -.085, .06), (.18, -.10, .04)], .100, .040, seg=6); [shlv(.28 + i * .05, -.03, .006, .030, .0995, .5) for i in range(7)]; lenta('st', [(.04, -.08), (.03, -.225, .06), (-.22, -.235, .06), (-.27, -.08)], .010, .028); [lenta('st', [(x, -.07), (x - .02, -.13, .04), (x + .02, -.19)], .011, .016) for x in (-.03, -.12)]; [pf('st', [(-.30, .10), (-.24, .10), (-.30, .22, .02), (-.37, .20, .02)], .020, .008, d * .05) for d in (1, -1)]; vint(.06, -.01, .030, .097); vint(-.20, .02, .014, .097)
    pf('de', [(-.30, .09, .03), (-.46, .07, .09), (-.64, -.10, .15), (-.80, -.46, .06), (-.94, -.47, .05), (-.96, -.38, .05), (-.84, -.12, .18), (-.62, -.02, .1), (-.50, -.14, .05), (-.34, -.09, .03)], .064, .034, seg=6) if 0 else pf('de', [(-.32, .10, .03), (-.50, .075, .10), (-.76, -.16, .18), (-.90, -.40, .05), (-.84, -.50, .05), (-.70, -.47, .05), (-.56, -.24, .14), (-.34, -.095, .05)], .060, .036, seg=6); return 1.06
def pulemet(m, lk):   # общий пулемёт
    SKC.update((m,)); pf('sk', [(-.82, .13, .02), (.84, .13, .01), (.86, -.05), (.60, -.10), (-.20, -.13), (-.82, -.08, .02)], .092, .012); pf('st', [(-.52, .125), (.60, .125), (.56, .215, .04), (-.48, .215, .04)], .082, .020, seg=4); okno(.34, .03, .092, .16, .036); [vint(x, z, .018, .093) for x, z in ((-.70, .05), (-.44, -.05), (.06, -.07), (.72, .03))]; [shl(-.34 + i * .16, .172, .05, .010, .080) for i in range(5)]; spusk(-.08, -.13); ruk(-.30, -.12, 'po', .064); planka(-.40, .30, .213, .038, 'st')
    lenta('st', [(.34, .20), (.30, .40, .06), (.64, .42, .05)], .014, .016, .005); cy(m, .32, .62, .034, .42)
def shtorm():   # TITAN: пулемёт с коробом
    pulemet('ol', 0); rev('st', [(.84, .070), (1.56, .070), (1.60, .05)], .07); [shl(.94 + i * .115, .07 + j * .038, .034, .010, .070 if not j else .060) for i in range(6) for j in (-1, 0, 1)]; e = stvol(1.5, 2.02, .036, .07, 'tor', .20); mushka(1.72, .10, .12); pf('ol', [(.06, -.12), (.56, -.12), (.56, -.50, .05), (.06, -.50, .05)], .150, .020); [shl(.31, -.20 - i * .075, .18, .007, .1505) for i in range(4)]; bx('st', .22, .40, -.14, -.10, .10, .01); [cy('lat', .24, .40, .016, .0 - i * .036, .118 + .016 * sin(i)) for i in range(4)]
    pf('ol', [(-.82, .11, .02), (-1.02, .08, .06), (-1.62, .06, .03), (-1.64, -.30, .05), (-1.48, -.32, .05), (-1.20, -.10, .1), (-.82, -.07, .02)], .066, .030, seg=6); pf('te', [(-1.63, .055, .02), (-1.69, .04, .02), (-1.69, -.29, .02), (-1.63, -.31, .02)], .062, .012); shlv(-1.24, -.005, .10, .018, .066, .5); [(lenta('st2', [(1.48, .02), (1.20, -.05, .03), (.98, -.06)], .014, .012, .004).location.__setitem__(1, d * .05)) for d in (1, -1)]; return e
def mammoth():   # MAMMOTH: пулемёт с барабаном и сошками
    pulemet('tan', 0); rev('st', [(.84, .060), (.88, .076), (1.44, .076), (1.48, .05)], .07); [shl(.96 + i * .12, .07, .040, .024, .072) for i in range(4)]; e = stvol(1.42, 1.96, .036, .07, 'pl', .20); mushka(1.66, .10, .12); [rev_y(a, .28, -.33, y0, y1, r) for a, y0, y1, r in (('tan', -.155, .155, .225), ('st', -.162, .162, .15), ('st2', -.168, .168, .05))]; [vint(.28 + .19 * cos(i * pi / 3), -.33 + .19 * sin(i * pi / 3), .014, .155) for i in range(6)]; bx('st', .18, .38, -.16, -.09, .07, .01); [(lenta('st2', [(1.46, .03), (1.62, -.36, .03), (1.70, -.42)], .016, .014, .005).location.__setitem__(1, d * .09)) for d in (1, -1)]; bx('st', 1.42, 1.50, .0, .05, .10, .01)
    [cy('st2', -1.44, -.80, .020, z, 0) for z in (.07, -.03)]; pf('tan', [(-1.40, .12, .03), (-1.58, .11, .03), (-1.60, -.26, .04), (-1.46, -.26, .04), (-1.38, -.06, .05)], .058, .024, seg=5); pf('te', [(-1.585, .11, .02), (-1.64, .09, .02), (-1.64, -.25, .02), (-1.59, -.26, .02)], .056, .012); return e
# ---------- пистолеты ----------
def pist(L=.42, sl='st', ram='po', h=.10, w=.062, tip='n', gl=0, otv=0, mg=0, kr=.30, gw=.058, hm=1, ry=6, dl=.43, y=0):
    """затвор, рамка, рукоятка; L — длина вперёд"""
    o0 = set(bpy.data.objects); z = .10; x0 = -.46; pf(sl, [(x0, z - h * .55, .01), (L, z - h * .55), (L, z + h * .30, .015), (L - .05, z + h * .70, .02), (x0 + .02, z + h * .70, .02), (x0, z + h * .45, .02)], w, .012, seg=4); [shlv(x0 + .07 + i * .028, z, .0055, h * .42, w, .22) for i in range(ry)]; [shlv(L - .20 + i * .028, z, .0055, h * .36, w, .22) for i in range(4)] if otv else 0; okno(.06, z + h * .30, w, .11, .026); bx('se', -.05, .17, z + h * .55, z + h * .71, w * .55, .004); shl(L * .52, z - h * .42, L * .36, .004, w)
    pf(ram, [(x0 + .03, z - h * .57), (L - .02, z - h * .57), (L - .02, z - h * 1.30, .02), (.20, z - h * 1.35), (.12, z - h * 1.65, .03), (-.16, z - h * 1.65, .03), (-.42, z - h * 1.2, .04), (x0 - .03, z - h * .85, .04)], gw, .012, seg=4); [bx(ram, .24 + i * .05, .265 + i * .05, z - h * 1.42, z - h * 1.28, gw * .8, .004) for i in range(int((L - .28) / .05))]
    vint(-.02, z - h * 1.05, .010, gw); vint(-.24, z - h * 1.0, .010, gw); pf('st2', [(-.14, z - h * .78), (.02, z - h * .78), (.02, z - h * .92), (-.14, z - h * .98)], .006, .003, gw + .003)
    zz = z - h * 1.58; lenta(ram, [(.17, zz + .05), (.175, zz - .11, .045), (-.07, zz - .125, .05), (-.13, zz)], .011, .026, .006); lenta('st2', [(.02, zz + .03), (.0, zz - .03, .04), (.035, zz - .085)], .013, .015, .004)
    a = lambda u, v: (-.14 + u - v * kr, zz + .06 - v); pf(ram, [a(.02, 0), a(.045, .11) + (.05,), a(.012, .23) + (.05,), a(.030, .36) + (.05,), a(.012, dl) + (.02,), a(-.235, dl + .02) + (.03,), a(-.255, .30) + (.10,), a(-.225, .10) + (.08,), a(-.30, .015) + (.03,)], gw, .022, seg=5); [shlv(a(-.11, .17)[0] - i * .030 * kr, a(0, .17)[1] - i * .030, .078, .0045, gw - .0008, 0) for i in range(10)]; pf('st2', [a(.022, dl), a(.018, dl + .035) + (.01,), a(-.25, dl + .055) + (.01,), a(-.245, dl + .018)], gw * 1.02, .006)
    if mg: mag(*a(-.11, dl), mg, gw * .72, .088, .0, 'st2', 2)
    bx('st', x0 + .03, x0 + .075, z + h * .70, z + h * .98, .036, .006); bx('bir', x0 + .027, x0 + .031, z + h * .80, z + h * .92, .024, .001); pf('st', [(L - .09, z + h * .70), (L - .05, z + h * .70), (L - .058, z + h * .98), (L - .074, z + h * .98)], .009, .003)
    if hm: pf('st2', [(x0 + .02, z - h * .25), (x0 - .03, z - h * .1, .02), (x0 - .075, z + h * .42, .02), (x0 - .045, z + h * .52, .01), (x0 + .01, z + h * .2)], .016, .006)
    e = L + .03; cy('se', L - .02, e, .034, z); cy('te', e - .002, e + .001, .021, z, f=.0005)
    if gl: rev('st', [(e - .02, .036), (e, .060), (e + .02, .064), (e + gl - .03, .064), (e + gl, .054)], z); [rev('te', [(e + .05 + i * .034, .0645), (e + .062 + i * .034, .0645)], z, cap=False) for i in range(4)]; e += gl; cy('te', e - .002, e + .001, .024, z, f=.0005)
    if y: [o.location.__setitem__(1, o.location.y + y) for o in set(bpy.data.objects) - o0]
    return e
def iskra(): SKC.update(('st', 'po')); return pist()
def hush(): SKC.update(('tan',)); return pist(.40, 'st', 'tan', gl=.56)
def jet(): SKC.update(('st', 'po')); return pist(.38, 'st', 'po', hm=0, ry=8, kr=.34, w=.064, h=.098)
def snap(): SKC.update(('st', 'po')); e = pist(.40, 'st', 'po', otv=1, mg=.20, hm=0); cy('st', .42, .58, .046, .10); [shl(.47 + i * .05, .10, .010, .026, .038) for i in range(2)]; return .58
def twin(): SKC.update(('se', 'st2')); pist(.42, 'st2', 'de2', y=0); return pist(.42, 'st2', 'de2', y=-1.15)
def brick():
    SKC.update(('st2', 'st')); e = pist(.54, 'st2', 'st2', h=.124, w=.074, gw=.062, otv=1, ry=7, dl=.46); pf('po', [(-.20, -.12, .03), (-.345, -.52, .03), (-.50, -.50, .03), (-.38, -.10, .04)], .068, .016, seg=4) if 0 else 0; pf('st2', [(.06, .186), (.52, .186), (.52, .206, .01), (.06, .206, .01)], .026, .005); return e
def rock():   # ROCK: револьвер
    SKC.update(('se', 'st2')); rev('se', [(.02, .046), (.06, .046), (.84, .040), (.86, .036)], .155); cy('te', .858, .862, .024, .155, f=.0005); pf('se', [(.02, .075), (.84, .085), (.84, .112), (.02, .112)], .022, .007); pf('se', [(.02, .195), (.84, .188), (.84, .212), (.02, .222)], .017, .004); [shl(.14 + i * .11, .205, .034, .005, .017) for i in range(6)]; cy('se', .08, .72, .018, .068); pf('st2', [(.755, .21), (.84, .21), (.835, .255, .01), (.80, .262, .01)], .008, .003); pf('kr', [(.80, .225), (.836, .222), (.834, .252)], .0085, .001)
    pf('se', [(-.36, .235, .03), (.05, .235), (.05, .18), (-.24, .185), (-.24, -.045), (.05, -.045), (.05, -.10, .02), (-.18, -.115, .03), (-.34, -.10, .05), (-.42, .03, .06), (-.40, .18, .04)], .046, .014, seg=4); rev('se', [(-.235, .100), (-.225, .112), (-.02, .112), (.045, .104), (.05, .094)], .07); [pf('te', [(-.13 + .0, .07 + .1095 * sin(a) - .016, .012), (.05, .07 + .1095 * sin(a) - .016, .0), (.05, .07 + .1095 * sin(a) + .016, .0), (-.13, .07 + .1095 * sin(a) + .016, .012)], .004, .001, .1095 * cos(a)) for a in (0, .9, -.9)]; [shl(-.19, .07 + z, .010, .008, .1105) for z in (.0,)]; pf('st2', [(-.38, .10), (-.44, .15, .03), (-.53, .24, .02), (-.49, .275, .02), (-.40, .22, .03), (-.34, .20)], .018, .007); vint(-.30, -.03, .013, .047); vint(-.30, .11, .010, .047); celik(-.28, .228, .045, 'st')
    lenta('se', [(.04, -.09), (.03, -.245, .07), (-.16, -.255, .07), (-.24, -.10)], .011, .022, .005); lenta('st2', [(-.07, -.08), (-.095, -.145, .05), (-.055, -.205)], .012, .014, .004); pf('de', [(-.25, -.085, .03), (-.29, -.20, .08), (-.40, -.42, .10), (-.46, -.56, .04), (-.66, -.54, .06), (-.62, -.30, .14), (-.47, -.06, .07), (-.42, .0, .03)], .062, .036, seg=6); vint(-.49, -.30, .020, .062, 'lat'); return .86
# ---------- нож, гранаты, шокер ----------
def nozh():   # FANG: тактический нож
    SKC.update(('se',)); bm = bmesh.new(); ob = [(.20, .075), (.62, .085), (.86, .055), (1.06, -.03)]; n = 24
    top = [(.20, .078), (.55, .088), (.74, .066), (.94, .020), (1.08, -.045)]; mid = [(.20, .01), (.55, .01), (.74, .0), (.94, -.02), (1.08, -.045)]; low = [(.20, -.085), (.55, -.100), (.74, -.100), (.94, -.082), (1.08, -.045)]; rw = []
    for (a, w) in ((top, .020), (mid, .026), (low, .0012)): rw.append([[bm.verts.new((x, d * w * (1 if i < 4 else .1), z)) for i, (x, z) in enumerate(a)] for d in (1, -1)])
    for d in (0, 1):
        for k in (0, 1): [bm.faces.new((rw[k][d][i], rw[k][d][i + 1], rw[k + 1][d][i + 1], rw[k + 1][d][i])) for i in range(4)]
    for k in (0, 2): [bm.faces.new((rw[k][0][i], rw[k][0][i + 1], rw[k][1][i + 1], rw[k][1][i])) for i in range(4)]
    [bm.faces.new((rw[k][0][0], rw[k + 1][0][0], rw[k + 1][1][0], rw[k][1][0])) for k in (0, 1)]; dob(obm(bm), 'se', .004, 2); shl(.44, .045, .17, .010, .0245, 'st'); [bx('st', .26 + i * .032, .272 + i * .032, .072, .093, .021, .002) for i in range(6)]
    pf('st', [(.16, .135, .03), (.215, .13, .02), (.215, -.145, .03), (.17, -.165, .03), (.15, -.06, .04), (.15, .07, .04)], .044, .012); pf('po', [(.155, .062), (-.02, .072, .06), (-.24, .055, .08), (-.42, .068, .04), (-.44, -.055, .04), (-.30, -.075, .05), (-.20, -.050, .05), (-.08, -.078, .05), (.05, -.055, .05), (.155, -.070)], .046, .026, seg=6); [shlv(-.36 + i * .042, .0, .007, .040, .0455, .35) for i in range(11)]; pf('st', [(-.43, .068, .02), (-.485, .05, .02), (-.495, -.04, .02), (-.43, -.062, .02)], .040, .012); [vint(x, 0, .016, .046, 'se') for x in (.10, -.39)]; return 1.0
def gran(cv, kn, tip):
    """корпус по вертикали: точим вокруг x, потом ставим"""
    g = bpy.data.objects.new('v', None); bpy.context.scene.collection.objects.link(g); g.parent = G_[0]; old = G_[0]; G_[0] = g; CV['gk'] = (cv, .5, .1, 'pol', .5); CV['gp'] = (kn, .45, 0., 'pol', .2); MT.pop('r_gk', None); MT.pop('r_gp', None)
    if tip == 'krug': rev('gk', [(-.33, .05), (-.32, .12), (-.24, .205), (-.12, .255), (.02, .262), (.14, .235), (.22, .17), (.26, .10), (.28, .095)], 0); [rev('te', [(x, r), (x + .014, r)], 0, cap=False) for x, r in ((-.20, .2335), (-.06, .2625), (.08, .2555))]; [(lambda o: setattr(o, 'rotation_euler', (a, 0, 0)))(pf('te', [(-.23, .213), (-.06, .257), (.10, .246), (.17, .212), (.17, .204), (.10, .236), (-.06, .247), (-.23, .203)], .006, .0)) for a in [i * pi / 5 for i in range(10)]]; rev('gp', [(.215, .176), (.245, .140)], 0, cap=False)
    elif tip == 'but': rev('ste', [(-.42, .12), (-.41, .165), (.05, .172), (.14, .15), (.24, .066), (.40, .058), (.41, .066), (.44, .066)], 0); MT.pop('r_bo', None); CV['bo'] = ((176, 74, 20), .12, 0., 'pol', 0); rev('bo', [(-.425, .11), (-.415, .168), (.045, .1745), (.135, .153), (.235, .069), (.40, .0605)], 0); rev('gp', [(-.25, .1765), (-.02, .1765)], 0, cap=False); pf('tan', [(.42, .05), (.62, .07, .03), (.66, -.02, .03), (.56, -.10, .04), (.42, -.05)], .030, .016); [pf(m, q, .012, .006) for m, q in (('gp', [(.60, .06), (.74, .12, .02), (.90, .04, .01), (.76, -.05, .02), (.62, -.05)]), ('lat', [(.62, .03), (.72, .07, .02), (.82, .03, .01), (.72, -.02, .02)]))]; G_[0] = old; g.rotation_euler = (0, -pi / 2, 0); return 0
    else: rev('gk', [(-.36, .15), (-.345, .172), (.20, .172), (.215, .15), (.25, .10), (.28, .095)], 0); rev('gp', [(.06, .1728), (.15, .1728)], 0, cap=False); [rev('te', [(x, .1724), (x + .008, .1724)], 0, cap=False) for x in (-.30, .035, .17)]; [shl(-.18 + j * .12, .0, .026, .026, .162) for j in range(2)] if tip == 'dyr' else 0; [(setattr(o, 'rotation_euler', (a, 0, 0))) for a in (1.05, 2.1) for j in range(2) for o in [pf('te', [(-.18 + j * .12 - .026, -.026, .026), (-.18 + j * .12 + .026, -.026, .026), (-.18 + j * .12 + .026, .026, .026), (-.18 + j * .12 - .026, .026, .026)], .002, 0, .1715)]] if tip == 'dyr' else 0
    rev('st2', [(.26, .07), (.28, .082), (.36, .082), (.37, .07), (.42, .066)], 0); G_[0] = old; g.rotation_euler = (0, -pi / 2, 0)
    bx('st2', -.07, .09, .40, .47, .045, .012); lenta('st2', [(-.05, .47), (.14, .475, .06), (.235, .36, .08), (.285 if tip == 'krug' else .215, .10, .1), (.275 if tip == 'krug' else .205, -.10)], .008, .036, .003)
    bm = bmesh.new(); bmesh.ops.create_circle(bm, segments=6, radius=.01); bm.free(); bpy.ops.mesh.primitive_torus_add(major_radius=.085, minor_radius=.010, major_segments=16 if GAME else 48, minor_segments=6 if GAME else 12); o = bpy.context.object; o.rotation_euler = (pi / 2, .0, 0); o.location = (-.16, .02, .40); dob(o, 'se'); cy('se', -.09, .06, .009, .43, .02); return .4
def boom(): return gran((82, 92, 54), (214, 150, 30), 'krug')
def flash(): return gran((126, 132, 140), (60, 160, 230), 'dyr')
def fog(): return gran((74, 88, 96), (236, 238, 240), 'gl')
def trick(): return gran((96, 70, 130), (240, 90, 180), 'dyr')
def fire(): return gran((120, 50, 20), (230, 60, 20), 'but')
def zap5():
    SKC.update(('gz',)); CV['gz'] = ((224, 170, 24), .45, 0., 'pol', .4); pf('gz', [(-.42, .15, .05), (.34, .15, .03), (.40, .10, .02), (.40, -.01, .02), (.10, -.045), (-.14, -.06), (-.40, -.03, .05)], .074, .022, seg=5); bx('po', .36, .54, .0, .135, .068, .014); [cy('se', .52, .62, .009, z, y) for z in (.045, .09) for y in (.03, -.03)]; [shlv(-.32 + i * .05, .06, .012, .05, .074, .4) for i in range(5)]; pf('po', [(.02, .11), (.30, .11), (.28, .02), (.05, .02)], .005, .003, .074); pf('po', [(-.16, -.05), (-.20, -.26, .05), (-.32, -.52, .04), (-.50, -.50, .05), (-.42, -.20, .1), (-.40, -.04)], .058, .024, seg=5); [shlv(-.30 - i * .012, -.20 - i * .035, .07, .005, .0575, 0) for i in range(8)]; lenta('po', [(.10, -.03), (.10, -.19, .05), (-.14, -.20, .05), (-.19, -.06)], .010, .024); lenta('st2', [(.0, -.03), (-.02, -.09, .04), (.01, -.15)], .012, .015); planka(-.28, .22, .15, .034); return .62
# ---------- мелкие детали поверх основы ----------
def nad(t, x, z, h, w, m='bel', ob=1):   # гравировка: y — половина ширины в этом месте
    if GAME: return
    for d in ((1, -1) if ob else (1,)):
        c = bpy.data.curves.new('t', 'FONT'); c.body = t; c.size = h; c.align_x = 'CENTER'; c.align_y = 'CENTER'; c.resolution_u = 1 if LOW else 3; o = bpy.data.objects.new('t', c); bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); q = bpy.data.objects.new('t', me); bpy.context.scene.collection.objects.link(q); q.matrix_world = Matrix.Translation((x, d * (w + .0012), z)) @ Matrix.Rotation(pi if d > 0 else 0, 4, 'Z') @ Matrix.Rotation(pi / 2, 4, 'X'); me.transform(q.matrix_world); q.matrix_world = Matrix(); me.materials.clear(); dob(q, m)
def shov(P, w, t=.0022): [lenta('te', [(x, z) for x, z in P], t, .0014, 0).data.transform(Matrix.Translation((0, d * (w + .0004), 0))) for d in (1, -1)]   # тонкая щель между частями
def knop(x, z, r, w): vint(x, z, r * 1.35, w + .002, 'st'); vint(x, z, r * .9, w + .010, 'st2')
def reb(x0, x1, z0, z1, n, w, m='st'): [pf(m, [(x0 + (x1 - x0) * i / n, z0), (x0 + (x1 - x0) * (i + .45) / n, z0), (x0 + (x1 - x0) * (i + .45) / n, z1), (x0 + (x1 - x0) * i / n, z1)], .0035, 0, d * w) for i in range(n) for d in (1, -1)]   # частые рёбра
def zakl(L_, w, r=.010, m='sk'): [vint_(x, z, r, w, m) for x, z in L_]   # заклёпки
def vint_(x, z, r, w, m):
    for d in (1, -1):
        bm = bmesh.new(); s = 8 if GAME or LOW else 16; K = [[bm.verts.new((x + q * r * cos(i * 2 * pi / s), d * (w + h), z + q * r * sin(i * 2 * pi / s))) for i in range(s)] for q, h in ((1, 0), (.82, .0045), (.4, .0065))]; bm.faces.new(K[2]); [bm.faces.new((a[i], a[(i + 1) % s], b[(i + 1) % s], b[i])) for a, b in zip(K, K[1:]) for i in range(s)]; dob(obm(bm), m)
def rez(x0, x1, r, z=.07, n=10, m='st'): [rev(m, [(x0 + (x1 - x0) * i / n, r), (x0 + (x1 - x0) * (i + .5) / n, r * 1.045), (x0 + (x1 - x0) * (i + 1) / n, r)], z, cap=False) for i in range(n)]
def d_ar(nm):
    shov([(-.62, .125), (.60, .125)], .078); shov([(.07, .135), (.07, -.01)], .078, .0016); nad('BLOK-5', -.40, .070, .036, .078); nad(nm, -.40, .030, .022, .078); nad('5.5x40   No 050127', .275, -.140, .019, .070); nad('S', -.245, -.062, .020, .070); nad('F', -.085, -.108, .020, .070); knop(.075, -.125, .016, .070); pf('st2', [(.085, -.06), (.125, -.06), (.125, -.115, .01), (.085, -.115, .01)], .005, .003, .072); zakl([(.58, .11), (-.60, .02)], .078, .009); [vint(x, .148 + .018, .008, .036, 'st') for x in (-.45, -.05, .35)]; shov([(.42, -.10), (.13, -.10), (.13, -.335)], .070, .0016); pf('sk', [(.445, -.335), (.445, -.318), (.11, -.318), (.11, -.335)], .076, .005)
def d_ritm(): d_ar('RAPTOR  A1'); [vint(.70 + i * .76, -.030, .011, .083, 'st2') for i in range(2)]; shov([(.64, .120), (1.52, .120)], .0855, .0018); reb(.70, 1.46, .1225, .140, 26, .0858, 'po'); [knop(1.50, .05, .013, .086)]; nad('R-5', -1.44, .06, .035, .056); shov([(-1.53, .085), (-1.02, .085)], .056); zakl([(-1.48, -.14), (-1.48, -.02)], .056, .010, 'st2'); cy('te', 1.60, 1.62, .0375, .07, f=.001)
def d_ghost(): d_ar('GHOST  SD'); nad('GHOST', 1.85, .06, .030, .079); rez(.66, .74, .107, .060, 4, 'po'); nad('G-5', -1.40, .06, .035, .056); shov([(-1.50, .085), (-1.02, .085)], .056); [rev('te', [(x, .0786), (x + .008, .0786)], .06, cap=False) for x in (1.70, 2.0)]
def d_fury():
    zakl([(-.66, .05), (-.66, -.08), (-.50, .055), (.28, .03), (.28, -.11), (.42, .03), (.53, -.04), (-.02, -.115), (-.20, -.115)], .076, .012); nad('BLOK-5  FURY', -.43, .060, .026, .076); nad('7.6x40  No 2701', .345, -.055, .017, .076); pf('te', [(.25, -.02, .02), (.44, -.02, .02), (.44, -.085, .02), (.25, -.085, .02)], .0012, 0, .0760); pf('sk', [(.262, -.03, .018), (.428, -.03, .018), (.428, -.076, .018), (.262, -.076, .018)], .0030, .002, .0755); nad('F', .05, .052, .018, .076); nad('S', .05, -.012, .018, .076); shov([(-.70, .088), (.56, .088)], .076, .002)
    [shl(.72 + i * .10, .118, .022, .008, .0602) for i in range(5)]; rev_y('st2', .215, -.165, -.02, .02, .016); pf('st2', [(.19, -.14), (.215, -.14), (.20, -.215, .01), (.175, -.20, .01)], .020, .004); nad('800', .50, .182, .014, .030); [bx('st', .40 + i * .022, .405 + i * .022, .171 + i * .001, .177 + i * .001, .0305, 0) for i in range(9)]; shov([(.66, -.02), (1.21, -.035)], .0915, .0016); pf('st', [(1.10, .062), (1.235, .062), (1.235, -.10), (1.10, -.10)], .0935, .006); zakl([(-1.63, -.03), (-1.63, -.25)], .0585, .009); pf('te', [(-1.642, -.10), (-1.642, -.20), (-1.68, -.20), (-1.68, -.10)], .030, .004); rez(1.60, 1.70, .036, .03, 6)
def d_scrap(): zakl([(-.60, .06), (-.60, -.08), (.26, .05), (.26, -.10), (.50, -.07), (-.02, -.11)], .076, .012); nad('SCRAP', -.40, .050, .034, .076); nad('5.5x40  No 1187', .36, -.05, .017, .076); shov([(-.66, .10), (.54, .10)], .076, .002); shov([(.60, .02), (1.24, .012)], .0875); reb(.66, 1.20, .095, .110, 20, .0868, 'po'); pf('st2', [(-.40, .0), (.0, .03), (.0, .012), (-.40, -.02)], .008, .003, .080); rez(1.60, 1.72, .035, .035, 6); nad('S   F', -.02, .065, .018, .076)
def d_prism(): nad('PRISM', -.58, -.14, .040, .080); nad('BLOK-5  5.5x40', .36, .02, .019, .081); shov([(-1.18, .065), (-.24, .075), (-.10, .0), (.20, -.02), (.60, .0)], .0812); reb(-1.16, -.98, -.18, -.02, 9, .0815, 'ol'); knop(-.24, -.02, .016, .081); reb(-.18, .30, .195, .209, 18, .0345, 'po'); rez(.84, .96, .037, .055, 6); zakl([(-.66, .11), (.46, .11)], .0805, .010, 'st2'); nad('3x', .20, .335, .024, .067)
def d_sn(nm, m): nad(nm, .28, .085, .030, .0665); nad('BLOK-5  7.6x54', .0, -.052, .020, .0735); [vint(x, -.085, .014, .073, 'st2') for x in (-.20, .48)]; shov([(-.44, .025), (.96, .012)], .0735, .0022); knop(.08, -.125, .012, .050); zakl([(-1.54, -.06), (-1.54, -.24)], .0735, .010, 'st2'); nad('5-10x42', -.16, .345 if nm == 'HAWK' else .315, .018, .056 if nm == 'HAWK' else .0445); rez(-.38, -.30, .0665, .085, 4)
def d_luch(): d_sn('HAWK', 'ol'); rez(1.02, 1.10, .046, .085, 4); [rev('te', [(x, .0505 - i * .002), (x + .006, .0505 - i * .002)], .085, cap=False) for i, x in enumerate((.70, .78, .86))]; reb(.52, .94, -.040, -.015, 12, .0738, 'ol')
def d_swift(): d_sn('SWIFT', 'de'); nad('1901', -1.20, -.13, .05, .0735, 'te'); bx('st', .94, 1.0, -.065, .035, .078, .008)
def d_lynx(): nad('LYNX', -.42, .065, .046, .080); nad('BLOK-5  7.6x51', -.30, .015, .018, .080); shov([(-.68, .125), (.58, .125)], .080); shov([(-.20, -.06), (.48, -.06)], .080, .0018); zakl([(-.62, .10), (.12, .11), (.55, .03)], .080, .010, 'st2'); knop(.13, -.085, .014, .081); reb(.68, 1.30, .105, .122, 22, .0838, 'tan'); rez(1.36, 1.46, .056, .05, 5); nad('L-5', -1.50, .03, .035, .060); shov([(-1.60, .065), (-.74, .085)], .060); nad('4-12x50', -.17, .36, .018, .0545)
def d_shmel(): nad('RUSH', -.34, .070, .040, .074); nad('BLOK-5  9x19', -.34, .025, .018, .074); shov([(-.54, .125), (.58, .125)], .074); shov([(-.54, -.018), (.50, -.018)], .074); zakl([(-.50, .11), (.55, .05), (.55, .11)], .074, .009, 'st2'); knop(.09, -.10, .013, .065); nad('S 1 F', -.16, -.10, .018, .064); reb(.64, .96, .095, .110, 12, .0795, 'po'); reb(-1.175, -1.125, -.15, .10, 3, .060)
def d_whisper(): nad('WHISPER', 1.30, .06, .040, .0842); nad('BLOK-5  9x19', -.28, .075, .020, .083); zakl([(-.50, .06), (.54, .06)], .0825, .010, 'st2'); knop(.09, -.09, .013, .067); nad('S 1 F', -.16, -.08, .018, .066); rez(-.54, -.46, .085, .06, 4); shov([(-.50, -.055), (.46, -.055)], .066)
def d_hive(): nad('HIVE', -.72, -.14, .050, .0875); nad('BLOK-5  5.7x28', -.40, .060, .019, .0875); shov([(-1.04, .035), (.40, .055), (.50, .0)], .0875); reb(-1.04, -.92, -.22, -.06, 6, .0872, 'tan'); knop(.02, .02, .016, .0875); rez(.64, .74, .034, .05, 5); zakl([(-1.02, .07), (-.10, .09), (.46, .06)], .0872, .010, 'st2')
def d_buzz(): nad('BUZZ', -.30, .095, .040, .070); nad('BLOK-5  9x19', .30, .030, .017, .070); shov([(-.45, .0), (.49, .0)], .070); zakl([(-.42, .12), (.46, .12), (.46, -.02), (-.42, -.02)], .070, .009, 'st2'); knop(-.24, -.02, .013, .070); reb(-.195, -.005, -.16, -.08, 8, .0565); rez(.60, .70, .034, .055, 5)
def d_grom(): nad('BLAST', -.28, .085, .036, .070); nad('BLOK-5  12x70', .36, .012, .019, .070); shov([(-.56, -.068), (.50, -.068)], .070); zakl([(-.48, .10), (.50, .13), (.50, .0)], .070, .010, 'st2'); knop(-.34, -.05, .014, .070); rez(1.62, 1.68, .051, .115, 4)
def d_stump(): nad('STUMP', -.10, .075, .030, .096); nad('BLOK-5  12x70', .60, .075, .020, .121); pf('te', [(-.24, .045, .02), (-.02, .045, .02), (-.02, -.045, .02), (-.24, -.045, .02)], .0010, 0, .0962) if 0 else shov([(-.24, .05), (-.04, .05), (-.04, -.05), (-.24, -.05), (-.24, .05)], .096, .0018); zakl([(-.33, .06)], .094, .010, 'st2'); vint(-.44, .0, .016, .059, 'st2')
def d_lmg(nm): nad(nm, -.60, .030, .040, .092); nad('BLOK-5  7.6x54', -.10, .035, .020, .092); nad('No 0512', .66, -.04, .018, .092); shov([(-.80, .100), (.82, .100)], .092); shov([(-.20, -.08), (.56, -.08)], .092); zakl([(-.78, .08), (-.78, -.05), (-.30, .08), (.10, .08), (.58, .08), (.80, .08), (.80, -.02)], .092, .012); knop(-.24, -.06, .016, .092); rez(.33, .61, .035, .42, 12)
def d_shtorm(): d_lmg('TITAN'); nad('120', .31, -.455, .034, .150); vint(.11, -.17, .012, .150); vint(.51, -.17, .012, .150); rez(1.60, 1.74, .040, .07, 6)
def d_mammoth(): d_lmg('MAMMOTH'); nad('100', .28, -.435, .030, .156); rez(1.50, 1.62, .040, .07, 6)
def d_pist(nm, w=.062, gw=.058, L=.42, y=0): nad(nm, .30 if L > .4 else .28, .112, .022, w); nad('BLOK-5  9x19', -.02, .045, .014, gw); shov([(-.44, .058), (L - .04, .058)], w, .0016); knop(-.10, -.055, .011, gw); pf('st2', [(.10, .032), (.15, .032), (.15, .018), (.10, .014)], .005, .002, gw + .002); reb(-.455, -.43, .06, .15, 1, w); [vint(-.235 - i * .07, -.13 - i * .22, .010, gw, 'st2') for i in range(2)]
def d_iskra(): d_pist('VOLT')
def d_hush(): d_pist('HUSH', L=.40); nad('HUSH-9', .72, .10, .026, .064)
def d_jet(): d_pist('JET', .064, L=.38)
def d_snap(): d_pist('SNAP', L=.38)
def d_twin(): d_pist('TWIN')
def d_brick(): nad('BRICK .50', .30, .120, .026, .074); nad('BLOK-5', -.02, .035, .018, .062); shov([(-.44, .05), (.50, .05)], .074, .0018); knop(-.10, -.065, .012, .062); [vint(-.235 - i * .07, -.14 - i * .24, .011, .062, 'st2') for i in range(2)]
def d_rock(): nad('ROCK .44', .46, .155, .030, .0425, 'te'); nad('BLOK-5', -.30, .030, .018, .046, 'te'); shov([(-.235, -.045), (.05, -.045)], .046, .0016); zakl([(-.18, -.085), (-.30, -.07)], .046, .008, 'se'); [rev('te', [(x, r), (x + .004, r)], .07, cap=False) for x, r in ((-.215, .1125), (-.03, .1125))]
def d_nozh(): nad('FANG', .33, -.035, .038, .0262, 'te'); nad('BLOK-5', .62, .005, .022, .0262, 'te'); reb(-.40, .12, .035, .042, 22, .0442, 'po')
def d_zap5(): nad('ZAP', .18, .065, .050, .078, 'bel'); nad('50 000 V', -.20, .125, .020, .073, 'te'); zakl([(-.38, .12), (.35, .12), (.35, .02)], .074, .010, 'st2')
VSE = 'iskra hush jet snap twin brick rock shmel whisper hive buzz grom stump shtorm mammoth ritm ghost prism luch swift fury scrap lynx nozh boom flash fog fire trick zap5'.split()
def sdelai(n, skin=None, par=None):
    global SKIN; SKIN = skin; SKC.clear(); g = bpy.data.objects.new('g_' + n, None); bpy.context.scene.collection.objects.link(g); g.parent = par; G_[0] = g; KR.clear()
    if skin: SKC.update(SKN.get(n, ())); SKC.update(('sk',) if 'st' in SKC else ())
    e = globals()[n](); globals().get('d_' + n, lambda: 0)(); return g, e
GRA = ('boom', 'flash', 'fog', 'fire', 'trick'); SKN = {}   # что красить скином: узнаём пробным прогоном
def chisto():
    for c in (bpy.data.objects, bpy.data.meshes, bpy.data.curves): [c.remove(o) for o in list(c)]
def probnyi(n): SKC.clear(); g = bpy.data.objects.new('p', None); bpy.context.scene.collection.objects.link(g); G_[0] = g; globals()[n](); SKN[n] = set(SKC); chisto()
# ---------- картинка ----------
def kadr(imya, W_=720, H_=400, sm=48):
    n, _, sk = imya.partition(':'); chisto(); probnyi(n) if sk else 0; g, e = sdelai(n, sk or None); bpy.context.view_layer.update(); s = bpy.context.scene; dg = bpy.context.evaluated_depsgraph_get()
    g.rotation_euler = (math.radians(-9), math.radians(7) * 0, math.radians(180 + 15)) if n not in ('boom', 'flash', 'fog', 'fire', 'trick') else (math.radians(-10), 0, math.radians(-18)); bpy.context.view_layer.update(); g.matrix_world = Matrix.Rotation(math.radians(0 if n in GRA else 7), 4, 'Y') @ g.matrix_world; bpy.context.view_layer.update(); P = [o.matrix_world @ V(c) for o in bpy.data.objects if o.type == 'MESH' for c in o.bound_box]; x0, x1, z0, z1 = min(p.x for p in P), max(p.x for p in P), min(p.z for p in P), max(p.z for p in P); w = max((x1 - x0) * 1.06, (z1 - z0) * 1.10 * W_ / H_, 1.9 if n in VSE[:7] else 0)
    c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); s.collection.objects.link(o); s.camera = o; c.type = 'PERSP'; c.sensor_width = 36; D = 9; c.lens = 36 * D / w; o.location = ((x0 + x1) / 2, -D, (z0 + z1) / 2); o.rotation_euler = (pi / 2, 0, 0)
    def sv(p, e, r, cv=(1, 1, 1), t=(0, 0, 0)): l = bpy.data.lights.new('l', 'AREA'); l.energy = e; l.size = r; l.color = cv; q = bpy.data.objects.new('l', l); s.collection.objects.link(q); q.location = p; q.rotation_euler = (V(t) - V(p)).to_track_quat('-Z', 'Y').to_euler()
    k = (w / 3.4) ** 2; sv((-1.5 * w / 3.4, -3, 4.5), 420 * k, 2.2, (1, .97, .92)); sv((4, -4, .6), 130 * k, 2.5, (.78, .87, 1)); sv((-3.5, 2.5, 2.4), 420 * k, 1.5, (.80, .90, 1)); sv((3, 3, 3), 300 * k, 1.5, (1, .88, .74)); sv((0, -5, -2.5), 60 * k, 4, (.9, .95, 1))
    wd = s.world or bpy.data.worlds.new('w'); s.world = wd; wd.use_nodes = True; N = wd.node_tree.nodes; L = wd.node_tree.links
    if not N.get('gg'):
        gr = N.new('ShaderNodeTexGradient'); gr.name = 'gg'; tc = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value = (0, -pi / 2, 0); mp.inputs['Location'].default_value = (.5, 0, 0); mp.inputs['Scale'].default_value = (.5,) * 3; L.new(tc.outputs['Generated'], mp.inputs[0]); L.new(mp.outputs[0], gr.inputs[0]); r = N.new('ShaderNodeValToRGB'); el = r.color_ramp.elements; el[0].color = (.05, .055, .07, 1); el[1].color = (.75, .80, .90, 1); q = el.new(.52); q.color = (.10, .11, .13, 1); q = el.new(.60); q.color = (.9, .93, 1, 1); q = el.new(.70); q.color = (.25, .28, .33, 1); L.new(gr.outputs[0], r.inputs[0]); L.new(r.outputs[0], N['Background'].inputs[0]); N['Background'].inputs[1].default_value = .75
    R = s.render; R.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = int(os.environ.get('SM', sm)); s.cycles.use_denoising = True; s.cycles.max_bounces = 5; R.film_transparent = True; R.image_settings.color_mode = 'RGBA'; pr = float(os.environ.get('PR', 1)); R.resolution_x, R.resolution_y, R.resolution_percentage = int(W_ * pr), int(H_ * pr), 100; R.threads_mode = 'FIXED'; R.threads = int(os.environ.get('NT', 1)); s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Medium High Contrast'; s.view_settings.exposure = .35; R.filepath = os.path.abspath(f"out/r_{imya.replace(':', '_')}.png"); bpy.ops.render.render(write_still=True); print('OK', imya, flush=True)
if __name__ == '__main__':
    for n in sys.argv[1:] or VSE:
        try: kadr(n)
        except Exception as e: import traceback; print('!!', n); traceback.print_exc()
