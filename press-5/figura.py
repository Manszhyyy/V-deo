"""3D-бойцы в Blender (Cycles, bpy из pip). python figura.py ИМЯ_СПРАЙТА… → img3/<имя>.png. 1 единица = 170 точек, рост ~7.5"""
import bpy, bmesh, sys, math, os, numpy as np
from mathutils import Vector as V, Matrix as Mx, Euler
OUT = os.path.abspath('img3') + '/'; PX = 170; EL = math.radians(7); C = {}
srgb = lambda c: tuple((v / 255) ** 2.2 for v in c) + (1,)
def tkan(nm, base, line=None, step=0, weave=.10):   # картинка ткани: переплетение + клетка
    p = f'/tmp/tk_{nm}.png'
    if not os.path.exists(p):
        n = 1024; Y, X = np.mgrid[:n, :n]; r = np.random.default_rng(5); w = 1 + weave * (np.sin(X * 2 * np.pi / 8) * np.sin(Y * 2 * np.pi / 8)) + weave * .5 * r.normal(0, 1, (n, n)); a = np.array(base, float)[None, None] * w[..., None]
        if line: g = np.minimum(np.abs((X % step) - step // 2), np.abs((Y % step) - step // 2)) < 3; a[g] = a[g] * .35 + np.array(line) * .65 * w[g][:, None]
        im = bpy.data.images.new(nm, n, n); f = np.ones((n, n, 4), 'f4'); f[..., :3] = np.clip(a / 255, 0, 1); im.pixels.foreach_set(f.ravel()); im.filepath_raw = p; im.file_format = 'PNG'; im.save()
    return p
def mat(nm, c=(200, 200, 200), r=.55, m=0., tex=None, sc=.45, sss=0., e=0., bump=0., sheen=0.):
    if nm in C: return C[nm]
    M = bpy.data.materials.new(nm); M.use_nodes = True; N = M.node_tree.nodes; L = M.node_tree.links; b = N['Principled BSDF']; b.inputs['Base Color'].default_value = srgb(c); b.inputs['Roughness'].default_value = r; b.inputs['Metallic'].default_value = m
    if sss: b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Radius'].default_value = (.10, .04, .02); b.inputs['Subsurface Scale'].default_value = .6
    if sheen: b.inputs['Sheen Weight'].default_value = sheen
    if e: b.inputs['Emission Color'].default_value = srgb(c); b.inputs['Emission Strength'].default_value = e
    if tex: t = N.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(tex); t.projection = 'BOX'; t.projection_blend = .08; co = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (sc,) * 3; L.new(co.outputs['Object'], mp.inputs[0]); L.new(mp.outputs[0], t.inputs[0]); L.new(t.outputs[0], b.inputs['Base Color'])
    if bump: no = N.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = bump; no.inputs['Detail'].default_value = 6; co = N.new('ShaderNodeTexCoord'); L.new(co.outputs['Object'], no.inputs['Vector']); bu = N.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = .25; bu.inputs['Distance'].default_value = .03; L.new(no.outputs[0], bu.inputs['Height']); L.new(bu.outputs[0], b.inputs['Normal'])
    C[nm] = M; return M
def obj(me, M, smooth=True):
    o = bpy.data.objects.new('o', me); bpy.context.collection.objects.link(o); M and me.materials.append(M); [setattr(p, 'use_smooth', smooth) for p in me.polygons]; return o
def sq(a, b, c, e1=.45, e2=.45, fn=None, nu=64, nv=40):   # скруглённый кубик (суперэллипсоид), fn гнёт вершины
    f = lambda w, e: math.copysign(abs(w) ** e, w); vs = [(0, 0, -c)]
    for j in range(1, nv): v = -math.pi / 2 + math.pi * j / nv; vs += [(a * f(math.cos(v), e1) * f(math.cos(2 * math.pi * i / nu), e2), b * f(math.cos(v), e1) * f(math.sin(2 * math.pi * i / nu), e2), c * f(math.sin(v), e1)) for i in range(nu)]
    vs.append((0, 0, c)); fa = [(0, 1 + (i + 1) % nu, 1 + i) for i in range(nu)] + [(1 + (j - 1) * nu + i, 1 + (j - 1) * nu + (i + 1) % nu, 1 + j * nu + (i + 1) % nu, 1 + j * nu + i) for j in range(1, nv - 1) for i in range(nu)] + [(len(vs) - 1, 1 + (nv - 2) * nu + i, 1 + (nv - 2) * nu + (i + 1) % nu) for i in range(nu)]
    vs = [fn(*p) for p in vs] if fn else vs; me = bpy.data.meshes.new('sq'); me.from_pydata(vs, [], fa); me.update(); return me
def put(me, M, loc=(0, 0, 0), rot=(0, 0, 0), sc=(1, 1, 1), par=None): o = obj(me, M); o.location = loc; o.rotation_euler = rot; o.scale = sc; o.parent = par; return o
def kost(p0, p1, w0, w1, M, par, d=1., e=.5, ext=.12):   # часть руки или ноги между точками
    p0, p1 = V(p0), V(p1); L = (p1 - p0).length; me = sq(1, 1, L / 2 + ext, .38, e, lambda x, y, z: (x * (w0 + (w1 - w0) * (z / (L + 2 * ext) + .5)), y * d * (w0 + (w1 - w0) * (z / (L + 2 * ext) + .5)), z)); o = put(me, M, (p0 + p1) / 2, par=par); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (p1 - p0).to_track_quat('Z', 'Y'); return o
def lenta(pts, nrm, w, M, par, uv=False, th=.05):   # лента по точкам: ремень пояса
    vs, fa, n = [], [], len(pts); ac = [0]
    for i in range(1, n): ac.append(ac[-1] + (V(pts[i]) - V(pts[i - 1])).length)
    for p, q in zip(pts, nrm): t = V(q[1]).normalized(); vs += [V(p) + t * w, V(p) - t * w]
    fa = [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(n - 1)]; me = bpy.data.meshes.new('l'); me.from_pydata(vs, [], fa); me.update()
    if uv: u = me.uv_layers.new(); [setattr(u.data[l], 'uv', (ac[me.loops[l].vertex_index // 2] / ac[-1], 1. - me.loops[l].vertex_index % 2)) for l in range(len(me.loops))]
    o = put(me, M, par=par); m = o.modifiers.new('s', 'SOLIDIFY'); m.thickness = th; m.offset = 0; return o
# ---------------------------------------------------------------- люди
K = dict(
 konor=dict(koz=(232, 176, 146), vol=(92, 54, 30), bor=(150, 82, 40), gl=(70, 130, 190), od='kostum', kur=('kon', (112, 38, 62), (190, 130, 160), 256), shtany=('kon', (112, 38, 62), (190, 130, 160), 256), obuv=(74, 40, 24), verh=.17, bok=.045, poyas=1),
 habib=dict(koz=(212, 158, 126), vol=(24, 19, 17), bor=(30, 22, 19), gl=(78, 50, 30), od='sviter', kur=('hab', (18, 22, 44), None, 0), shtany=('hsh', (38, 38, 42), None, 0), obuv=(22, 22, 25), verh=.085, bok=.030),
 dana=dict(koz=(236, 168, 146), vol=None, bor=None, gl=(90, 120, 110), od='polo', kur=('dan', (18, 18, 21), None, 0), shtany=('dsh', (26, 26, 32), None, 0), obuv=(18, 18, 20)),
 ali=dict(koz=(206, 152, 120), vol=(20, 16, 15), bor=(26, 20, 18), gl=(70, 46, 30), od='pidzhak', kur=('ali', (44, 46, 54), None, 0), shtany=('ali', (44, 46, 54), None, 0), obuv=(18, 18, 20), verh=.14, bok=.07),
 kop=dict(koz=(230, 170, 145), vol=None, bor=None, gl=(90, 120, 150), od='polo', kur=('kop', (26, 28, 48), None, 0), shtany=('kop', (26, 28, 48), None, 0), obuv=(18, 18, 20), znak=1),
 oper=dict(koz=(224, 172, 146), vol=(60, 42, 30), bor=None, gl=(90, 80, 60), od='polo', kur=('ope', (24, 24, 27), None, 0), shtany=('osh', (60, 78, 110), None, 0), obuv=(60, 60, 64), verh=.12, bok=.05, kepka=1))
HZ = 6.42
def golova(k, par, emo='mad', rot=0., glaz=(0, 0), morg=0.):
    c = K[k]; S = mat(k + 'koz', c['koz'], .48, sss=.18, bump=34); lob = lambda x, y, z: (x * (1 - .13 * max(0, -z / .95) ** 1.6 - .03 * max(0, z / .95)), y * (1 - .05 * max(0, -z / .95)) + (.05 * max(0, z / .95) if y < 0 else 0), z)
    ch = [sq(.80, .80, .97, .50, .46, lob, 96, 64)]; T = [((0, 0, 0), (0, 0, 0))]; A = lambda me, l, r=(0, 0, 0): (ch.append(me), T.append((l, r)))
    A(sq(.085, .10, .30, 1, 1), (0, -.80, .02), (-.22, 0, 0)); A(sq(.13, .13, .115, 1, 1), (0, -.90, -.21)); [A(sq(.075, .09, .075, 1, 1), (d * .115, -.83, -.235)) for d in (-1, 1)]
    A(sq(.56, .09, .075, .8, .7), (0, -.735, .33)); [A(sq(.17, .10, .11, 1, 1), (d * .46, -.68, -.16)) for d in (-1, 1)]; A(sq(.20, .10, .12, .9, .9), (0, (-c.get('pod', .70 if c.get('bor') else .74)), -.80))
    for d in (-1, 1): A(sq(.055, .17, .25, .9, .9), (d * .815, .10, -.05), (-.15, 0, d * .35)); A(sq(.05, .07, .09, 1, 1), (d * .80, .00, -.12))
    bm = bmesh.new()
    for me, (l, r) in zip(ch, T): me.transform(Mx.Translation(l) @ Euler(r).to_matrix().to_4x4()); bm.from_mesh(me)
    me = bpy.data.meshes.new('gol'); bm.to_mesh(me); bm.free(); h = obj(me, S); bpy.context.view_layer.objects.active = h; m = h.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = .022; m.use_smooth_shade = True; m = h.modifiers.new('s', 'SMOOTH'); m.iterations = 7; m.factor = .5; dg = bpy.context.evaluated_depsgraph_get(); me2 = bpy.data.meshes.new_from_object(h.evaluated_get(dg)); h.modifiers.clear(); h.data = me2; me2.materials.clear(); me2.materials.append(S); h.parent = par
    P = np.zeros(len(me2.vertices) * 3); me2.vertices.foreach_get('co', P); X, Y, Z = P.reshape(-1, 3).T; ax = np.abs(X); uho = (ax > .80) & (Y > -.16) & (Y < .34) & (Z < .26) & (Z > -.38); st = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1)
    def gr(n, w): g = h.vertex_groups.new(name=n); [g.add([int(i)], float(w[i]), 'REPLACE') for i in np.nonzero(w > .01)[0]]; return n
    def shersh(n, dens, ln, L, cnt, col, tan=0., seed=1, ch_=4, br=(0, 0, 0), rnd=.0):
        gr(n, dens); gr(n + 'l', ln); mt = bpy.data.materials.new(n); mt.use_nodes = True; nn = mt.node_tree.nodes; nn.clear(); o_ = nn.new('ShaderNodeOutputMaterial'); hb = nn.new('ShaderNodeBsdfHairPrincipled'); hb.parametrization = 'COLOR'; hb.inputs['Color'].default_value = srgb(col); hb.inputs['Roughness'].default_value = .42; mt.node_tree.links.new(hb.outputs[0], o_.inputs[0]); me2.materials.append(mt)
        md = h.modifiers.new(n, 'PARTICLE_SYSTEM'); ps = md.particle_system; s = ps.settings; s.type = 'HAIR'; s.count = cnt; s.hair_length = L; s.hair_step = 4; s.render_step = 4; s.display_step = 3; s.material = len(me2.materials); s.root_radius = .30; s.tip_radius = .08; s.radius_scale = .022; s.use_modifier_stack = False; ps.vertex_group_density = n; ps.vertex_group_length = n + 'l'; ps.seed = seed; s.use_advanced_hair = True; s.object_align_factor = tuple(v / 4 for v in br); s.factor_random = rnd / 4; s.child_type = 'NONE'; s.emit_from = 'FACE'; s.use_emit_random = True; s.distribution = 'RAND'
    if c.get('vol'):
        lin = np.where(Y < -.30, .60 - .05 * np.cos(X * 4.2) + .30 * st(.62, .80, ax) * 0, np.interp(Y, [-.45, -.30, -.12, .02, .30, .45, .9], [.60, .20, -.02, .18, .10, -.45, -.62])); lin = np.where((Y < -.30) & (ax > .60), np.interp(Y, [-.75, -.45, -.30], [.62, .42, .20]), lin); d = st(-.03, .05, Z - lin) * ~uho; lt = np.clip(c['bok'] + (1 - c['bok']) * st(.42, .80, Z), .0, 1); bk = c['bok'] / c['verh']; lt = bk + (1 - bk) * st(.46, .84, Z); fade = .35 + .65 * st(-.35, .35, Z); lt = lt * (.45 + .55 * st(-.45, .10, Z))
        shersh('vol', d * fade, lt, c['verh'], 52000, c['vol'], br=(.0, .10, .02) if c['verh'] > .15 else (0, -.02, -.01), rnd=.012)
    if c.get('bor'):
        g = np.sqrt((X / .27) ** 2 + ((Z + .455) / .085) ** 2) > 1.; low = st(.03, -.05, Z - np.interp(ax, [0, .20, .36, .50, .62, .76, .85], [-.60, -.60, -.46, -.44, -.36, -.05, .14])) * (Y < .10) * (Y > -2); us = (Y < -.6) * (ax < .40) * st(.03, 0, np.abs(Z + .355 + .10 * (ax / .36) ** 2.5) - .055); d = np.maximum(low, us * .9) * np.where(Y < -.55, g, 1) * ~uho * (Z > -1.02); lt = .45 + .55 * st(-.35, -.85, Z)
        shersh('bor', d, lt, .085 if k != 'konor' else .095, 46000, c['bor'], seed=3, br=(0, -.01, -.045), rnd=.02)
    # глаза, веки, брови
    bel = mat('bel', (238, 234, 230), .18); kr = mat(k + 'gl', c['gl'], .2); zr = mat('zr', (8, 6, 6), .05); big = emo in ('wow', 'fear')
    for d in (-1, 1):
        cx, cy, cz = d * .325, -.655, .115; put(sq(.165, .165, .165, 1, 1), bel, (cx, cy, cz), par=par); gx, gz = glaz; ro = (gz, 0, gx); e = put(sq(.165, .165, .165, 1, 1, lambda x, y, z: (x, y, z)), None, (cx, cy, cz), ro, par=par); e.hide_render = True
        dv = Euler(ro).to_matrix() @ V((0, -1, 0)); put(sq(.078, .02, .078, 1, 1), kr, V((cx, cy, cz)) + dv * .157, ro, par=par); put(sq(.038, .02, .038, 1, 1), zr, V((cx, cy, cz)) + dv * .166, ro, par=par); morg or put(sq(.012, .008, .012, 1, 1), mat('bl', (255, 255, 255), .1, e=2.), V((cx, cy, cz)) + dv * .183 + V((-.028, 0, .03)), par=par)
        op = (.62 if big else .30 if emo == 'mad' else .38) * (1 - morg); vek = lambda up: sq(.187, .187, .187, 1, 1, (lambda x, y, z: (x, y, max(z, 0.) if up else min(z, 0.))))
        put(vek(1), S, (cx, cy, cz), (-(math.pi / 2) * op * 1.0 + (0.12 if morg else 0), d * (.16 if emo == 'mad' else -.08 if big else .02), 0), par=par); put(vek(0), S, (cx, cy, cz), ((.52 if big else .36) * (1 - morg), 0, 0), par=par)
        bz, br = (.335, .30) if emo == 'mad' else (.50, -.16) if big else (.40, .04); br = br * d; bc = c['vol'] or (150, 104, 84); put(sq(.205, .045, .045, .8, .8, lambda x, y, z: (x, y + .75 * max(0, d * x) ** 2 * 1.6, z * (1 - .45 * max(0, d * x / .2)) - .25 * x * x)), mat(k + 'br', bc, .8), (d * .33, -.815, bz), (0, -br, 0), par=par)
    return S
def rot_(k, par, S, m, emo):   # рот: 0 закрыт … 3 крик; joy — улыбка
    c = K[k]; g = mat(k + 'gu', tuple(int(v * s) for v, s in zip(c['koz'], (.84, .60, .58))), .4, sss=.1); y0 = -.80; z0 = -.455; tm = mat('tm', (38, 8, 10), .6); zu = mat('zu', (244, 240, 230), .25)
    if m == 0 and emo != 'joy': cr = {'mad': -.25, 'smug': .30}.get(emo, 0.); f = lambda s: (lambda x, y, z: (x, y + .5 * x * x, z * (1 - 9 * x * x * .8) + cr * x * x * 2.2)); put(sq(.215, .05, .034, .9, .9, f(1)), g, (0, y0, z0 + .026), par=par); put(sq(.20, .058, .042, .9, .9, f(1)), g, (0, y0, z0 - .036), par=par); put(sq(.215, .05, .010, .9, .9, f(1)), tm, (0, y0 - .012, z0 - .003), par=par); return
    w, h = {0: (.27, .09), 1: (.20, .065), 2: (.22, .13), 3: (.25, .20)}[m]; joy = emo == 'joy'; h = max(h, .10) if joy else h; bend = lambda x, y, z: (x, y + .55 * x * x, z + (1.3 * x * x if joy else 0)); zc = z0 - h * .45
    me = bpy.data.meshes.new('t'); bm = bmesh.new(); R, rr = 28, 10
    for i in range(R):
        a = 2 * math.pi * i / R
        for j in range(rr): b = 2 * math.pi * j / rr; bm.verts.new(bend((w + .035 * math.cos(b)) * math.cos(a), .05 * math.sin(b), (h + .035 * math.cos(b)) * math.sin(a)))
    bm.verts.ensure_lookup_table(); [bm.faces.new([bm.verts[v] for v in (i * rr + j, ((i + 1) % R) * rr + j, ((i + 1) % R) * rr + (j + 1) % rr, i * rr + (j + 1) % rr)]) for i in range(R) for j in range(rr)]; bm.to_mesh(me); bm.free(); put(me, g, (0, y0 - .005, zc), par=par); put(sq(w, .03, h, 1, 1, bend), tm, (0, y0 + .0, zc), par=par); put(sq(w * .80, .025, max(.022, h * .26), .4, .4, bend), zu, (0, y0 - .018, zc + h * .60), par=par); m > 1 and put(sq(w * .6, .025, h * .34, 1, 1, bend), mat('yaz', (190, 70, 74), .4), (0, y0 - .014, zc - h * .55), par=par)
def kist_(p, dr, S, par, d, kulak=0, up=(0, -1, 0)):   # ладонь с пальцами: p — запястье, dr — куда смотрит
    o = bpy.data.objects.new('k', None); bpy.context.collection.objects.link(o); o.parent = par; o.location = p; o.rotation_mode = 'QUATERNION'; o.scale = (1.15,) * 3; o.rotation_quaternion = V(dr).to_track_quat('Z', 'Y'); put(sq(.17, .24, .27, .6, .6), S, (0, 0, .22), par=o)
    for i in range(4):
        y = -.165 + i * .11; L = (.17, .20, .19, .15)[i]
        if kulak == 1: put(sq(.075, .056, .13, .8, .8), S, (d * -.11, y, .40), (0, d * -1.1, 0), par=o); put(sq(.07, .054, .10, .8, .8), S, (d * -.17, y, .27), (0, 0, 0), par=o)
        elif kulak == 2 and i > 0: put(sq(.075, .056, .13, .8, .8), S, (d * -.11, y, .40), (0, d * -1.1, 0), par=o)
        else: put(sq(.066, .054, L, .8, .8), S, (d * (-.03 if kulak == 2 else -.06), y, .46 + L * .75), (0, d * (0 if kulak == 2 else -.22), 0), par=o)
    put(sq(.066, .064, .17, .8, .8), S, (d * -.06, -.27, .30), (.55, d * -.3, 0), par=o)
def telo(k, par, L, R, S, sg=0):   # L, R: (локоть, запястье, направление кисти, кулак) в единицах; d=-1 правая рука героя
    c = K[k]; n, b, ln, st = c['kur']; od = c['od']; J = mat('od' + n, b, .85, tex=tkan(n, b, ln, st), sheen=.25 if od != 'sviter' else .04); n2, b2, l2, s2 = c['shtany']; Sh = mat('od' + n2, b2, .85, tex=tkan(n2, b2, l2, s2), sheen=.2); B = mat(k + 'ob', c['obuv'], .28); W = mat('rub', (246, 244, 240), .7, bump=12)
    sh_ = 1.30; put(sq(1, .62, 1.30, .42, .50, lambda x, y, z: (x * (1.18 + .20 * max(0, z / 1.3) - .10 * max(0, -z / 1.3)), y * (1 + .16 * max(0, z / 1.3)), z)), J, (0, 0, 4.14), par=par); put(sq(.70, .46, .42, .8, .8), J, (0, .04, 5.36), par=par)
    for d in (-1, 1): fy = d * sg * .72; kost((d * .56, 0, 3.05), (d * .66, fy, .42 + .10 * abs(sg)), .54, .40, Sh, par, 1.04, .6, .10); put(sq(.31, .62, .25, .6, .7, lambda x, y, z: (x * (1 - .18 * (y < -.2) * abs(y)), y, z * (1 - .30 * max(0, -y / .62)) if z > 0 else z)), B, (d * .69, fy - .24, .22 + .10 * abs(sg) * (fy > 0)), (.35 * sg * d if fy > 0 else 0, 0, 0), par=par); put(sq(.33, .65, .05, .4, .6), mat('pod', (14, 13, 13), .6), (d * .69, fy - .24, .04 + .10 * abs(sg) * (fy > 0)), (.35 * sg * d if fy > 0 else 0, 0, 0), par=par)
    put(sq(1.03, .60, .30, .5, .5), Sh, (0, 0, 2.98), par=par)
    for d, (el, wr, dr, ku) in ((-1, L), (1, R)):
        pl = V((d * 1.27, .02, 4.90)); put(sq(.42, .46, .43, 1, 1), J, pl, par=par); short = od == 'polo'; kost(pl, el, .40, .34, J if not short else J, par, 1.05, .8, .10)
        if short: q = V(el) * .82 + pl * .18; kost(q, el, .33, .29, S, par, 1., .9, .2); kost(el, wr, .30, .21, S, par, 1., .9, .08)
        else: put(sq(.35, .36, .35, 1, 1), J, el, par=par); w = V(wr) - (V(wr) - V(el)).normalized() * .06; kost(el, w, .345, .27, J, par, 1.04, .8, .06); a = (V(wr) - V(el)).normalized(); od in ('kostum',) and kost(V(wr) - a * .10, V(wr) + a * .06, .245, .245, W, par, 1.04, .8, .03)
        kist_(wr, dr, S, par, d, ku)
    pl_ = lambda P, y, M, t=.05: (lambda me: put(me, M, par=par))(plast(P, y, t))
    if od in ('kostum', 'pidzhak'):
        ru = W if od == 'kostum' else mat('chr', (20, 20, 24), .7); f = -.735; pl_([(-.40, 5.42), (.40, 5.42), (.30, 4.6), (0, 3.62), (-.30, 4.6)], f + .02, ru); pl_([(-.17, 5.46), (.17, 5.46), (0, 4.92)], f - .015, S)
        for d in (-1, 1): pl_([(d * .30, 5.50), (d * .52, 5.40), (d * .34, 4.98), (d * .02, 4.92), (d * .16, 5.2)][::d], f - .05, ru, .05); pl_([(d * .40, 5.44), (d * .80, 5.10), (d * .60, 4.98), (d * .78, 4.86), (d * .04, 3.60), (d * .26, 4.62)][::d], f - .045, mat('lac' + n, tuple(int(v * 1.12) for v in b), .8, tex=tkan(n, b, ln, st), sheen=.3), .06)
        put(sq(.05, .03, .05, 1, 1), mat('pug', (30, 20, 22), .3), (.04, -.70, 3.46), par=par)
    elif od == 'sviter': put(sq(.50, .50, .10, .6, .8), mat('vor', tuple(int(v * 1.5) for v in b), .9), (0, .02, 5.55), par=par); put(sq(1.13, .66, .13, .5, .5), mat('vor', b, .9), (0, 0, 2.98), par=par)
    else:
        for d in (-1, 1): pl_([(d * .14, 5.52), (d * .50, 5.52), (d * .40, 5.06), (d * .04, 4.92)][::d], -.72, mat('vo' + k, tuple(int(v * 1.7) for v in b), .8), .06); k == 'dana' and pl_([(d * .37, 5.08), (d * .41, 5.05), (d * .04, 4.89), (d * .03, 4.94)][::d], -.755, W, .03)
        pl_([(-.16, 5.5), (.16, 5.5), (.0, 4.95)], -.68, S)
        if c.get('znak'): put(sq(.17, .04, .21, .9, .7), mat('zo', (226, 176, 70), .25, 1.), (.62, -.70, 4.72), par=par)
def plast(P, y, t):
    n = len(P); me = bpy.data.meshes.new('p'); me.from_pydata([(a, y, b) for a, b in P] + [(a, y + t, b) for a, b in P], [], [list(range(n))[::-1], list(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]); bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 4]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); return me
def poyas(par):   # большой пояс через плечо: бляха на груди, ремень уходит за спину
    X = .86; path = []; nr = []
    pts = [(X + .10, -.86, 2.45), (X + .06, -.88, 3.2), (X + .02, -.90, 4.0), (X, -.88, 4.8), (X, -.72, 5.32), (X, -.35, 5.56), (X, .10, 5.60), (X, .50, 5.46), (X, .78, 5.0), (X, .82, 4.2), (X, .82, 3.0)]
    for i in range(len(pts) - 1):
        p = [V(pts[max(0, i - 1)]), V(pts[i]), V(pts[i + 1]), V(pts[min(len(pts) - 1, i + 2)])]
        for q in range(8): t = q / 8; path.append(.5 * ((2 * p[1]) + (p[2] - p[0]) * t + (2 * p[0] - 5 * p[1] + 4 * p[2] - p[3]) * t * t + (3 * p[1] - p[0] - 3 * p[2] + p[3]) * t ** 3)); nr.append((None, (1, 0, 0)))
    lenta(path, nr, .36, mat('kozha', (20, 17, 16), .42, bump=26), par, th=.09); au = mat('zol', (222, 164, 52), .22, 1.); cz = 3.72
    for p in path[::4]: [put(sq(.035, .03, .035, 1, 1), au, p + V((d * .28, -.05 if p.y < 0 and p.z < 5.3 else 0, .05 if p.z > 5.2 else 0)), par=par) for d in (-1, 1) if abs(p.z - cz) > .95]
    def bl(R, h, y, M, n=8, ph=math.pi / 8, sx=.86): me = bpy.data.meshes.new('b'); vs = [(sx * r * math.cos(ph + 2 * math.pi * i / n), yy, r * math.sin(ph + 2 * math.pi * i / n)) for r, yy in ((R, 0), (R, -h * .6), (R * .93, -h)) for i in range(n)]; me.from_pydata(vs, [], [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(2) for i in range(n)] + [tuple(range(2 * n, 3 * n))]); o = put(me, M, (X + .05, y, cz), par=par); [setattr(p, 'use_smooth', False) for p in o.data.polygons]; return o
    ch = mat('cher', (12, 11, 14), .25); bl(1.02, .12, -.90, ch); bl(.96, .10, -.98, au); bl(.76, .06, -1.06, ch); bl(.70, .06, -1.09, au)
    for i in range(24): a = 2 * math.pi * i / 24; put(sq(.045, .04, .045, .5, .5), mat('kam', (235, 245, 255), .05, .3), (X + .05 + .86 * .86 * math.cos(a), -1.10, cz + .86 * math.sin(a)), par=par)
    for i in range(16): a = 2 * math.pi * (i + .5) / 16; put(sq(.03, .03, .20, .5, .5), mat('zol2', (255, 206, 96), .18, 1.), (X + .05 + .40 * math.cos(a), -1.16, cz + .42 * math.sin(a)), (0, math.pi / 2 - a, 0), par=par)
    put(sq(.55, .05, .17, .3, .3), ch, (X + .05, -1.20, cz), par=par); cu = bpy.data.curves.new('t', 'FONT'); cu.body = 'ЧЕМПИОН'; cu.font = bpy.data.fonts.load('/tmp/rub.ttf'); cu.size = .235; cu.align_x = 'CENTER'; cu.align_y = 'CENTER'; cu.extrude = .015; o = bpy.data.objects.new('t', cu); bpy.context.collection.objects.link(o); o.location = (X + .05, -1.255, cz); o.rotation_euler = (math.pi / 2, 0, 0); o.parent = par; cu.materials.append(mat('bukv', (255, 236, 190), .3, 0., e=.9))
    for z in (5.02, 2.62): put(sq(.27, .05, .24, .4, .4), au, (X, -.93 if z < 4 else -.90, z), par=par); put(sq(.19, .05, .16, .4, .4), ch, (X, -.965 if z < 4 else -.935, z), par=par); put(sq(.08, .05, .08, 1, 1), au, (X, -.99 if z < 4 else -.96, z), par=par)
def kepka(par): M = mat('kep', (24, 24, 28), .85, bump=20); put(sq(.86, .88, .52, .8, .7, lambda x, y, z: (x, y, max(z, -.06))), M, (0, .02, .52), par=par); put(sq(.62, .52, .045, .5, .8), M, (0, -1.02, .50), (.12, 0, 0), par=par)
def kamera3(par): M = mat('kam_', (22, 22, 26), .4); put(sq(.42, .85, .42, .35, .35), M, (-.95, -.95, 6.55), par=par); o = put(sq(.30, .40, .30, .3, 1), M, (-.95, -1.95, 6.55), par=par); put(sq(.24, .05, .24, 1, 1), mat('lin', (40, 60, 110), .05, .5), (-.95, -2.33, 6.55), par=par); put(sq(.10, .55, .09, .4, .4), M, (-.95, -.9, 7.12), par=par); put(sq(.05, .03, .05, 1, 1), mat('kr', (255, 30, 30), .3, e=6.), (-.72, -1.82, 6.88), par=par)
# ---------------------------------------------------------------- позы: (локоть, запястье, куда кисть, кулак)
vn = lambda d: ((d * 1.60, .06, 3.92), (d * 1.62, -.14, 2.90), (d * .02, -.12, -1), 0); kl = lambda d: (*vn(d)[:3], 1)
POZ = dict(n=(vn(-1), vn(1)), k=(kl(-1), kl(1)), ukaz=(((-2.30, -.25, 4.56), (-3.30, -.55, 4.80), (-1, -.25, .12), 2), kl(1)), lac=(((-1.88, -.45, 3.98), (-1.02, -1.08, 4.38), (1, -.05, .35), 0), vn(1)), vv=(((-2.28, -.1, 5.62), (-2.14, -.25, 6.72), (.1, 0, 1), 1), ((2.28, -.1, 5.62), (2.14, -.25, 6.72), (-.1, 0, 1), 1)), rz=(((-2.10, -.35, 4.25), (-2.72, -.95, 3.62), (-.7, -.5, -.3), 0), ((2.10, -.35, 4.25), (2.72, -.95, 3.62), (.7, -.5, -.3), 0)), pl=(((-1.92, -.30, 4.02), (-2.36, -.85, 4.80), (-.45, -.2, 1), 0), ((1.92, -.30, 4.02), (2.36, -.85, 4.80), (.45, -.2, 1), 0)), pal=(((-1.75, -.55, 4.05), (-1.05, -1.45, 4.62), (.15, -1, .25), 2), vn(1)), kam=(((-1.75, -.5, 4.75), (-1.35, -1.25, 5.85), (.2, -.2, 1), 1), ((1.35, -.75, 4.55), (.05, -1.45, 5.75), (-.5, -.1, 1), 1)))
YAW = dict(b=math.radians(66), f=0., p=math.radians(20))
def scena(sm):
    C.clear(); bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = sm; s.cycles.use_denoising = True; s.cycles.max_bounces = 5; s.render.film_transparent = True; s.render.threads_mode = 'FIXED'; s.render.threads = int(os.environ.get('NT', 2)); s.view_settings.view_transform = 'Standard'; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.55, .6, .75, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .26
    for l, p, sz, c, to in (((-5, -9, 12), 900, 4, (1, .95, .87), (0, 0, 5)), ((7, -7, 8), 330, 5, (.85, .92, 1), (0, 0, 4.5)), ((5, 7, 10), 480, 3, (1, .75, .7), (0, 0, 5.5)), ((-6, 6, 9), 460, 3, (.65, .78, 1), (0, 0, 5.5))): L = bpy.data.lights.new('l', 'AREA'); L.size = sz; L.energy = p; L.color = c; o = bpy.data.objects.new('l', L); o.location = l; o.rotation_euler = (V(to) - V(l)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)
    return s
def kadr(s, w, h, cx, cz, px):   # ортокамера чуть сверху; cx, cz — центр кадра на плоскости фигуры
    c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = max(w, h); o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o); s.camera = o; o.location = (cx, -40 * math.cos(EL), cz + 40 * math.sin(EL)); o.rotation_euler = (math.pi / 2 - EL, 0, 0); s.render.resolution_x = int(w * px); s.render.resolution_y = int(h * px); s.render.resolution_percentage = 100
def sprite(n, px=PX, sm=40):   # tlo_<кто>_<вид>_<поза> | gol_<кто>_<вид>_<эмоция>_<рот>[_m] | full_…
    t = n.split('_'); s = scena(sm); k, v = t[1], t[2]; par = bpy.data.objects.new('par', None); bpy.context.collection.objects.link(par); par.rotation_euler = (0, 0, YAW[v] * (1 if k != 'konor' else -1) if v != 'f' else 0)
    if t[0] in ('tlo', 'full'):
        S = mat(k + 'koz', K[k]['koz'], .48, sss=.18, bump=34); telo(k, par, *POZ[t[3] if t[3][:2] != 'sh' else 'n'], S, {'sh1': 1, 'sh2': -1}.get(t[3], 0)); K[k].get('poyas') and poyas(par); t[3] == 'kam' and kamera3(par); put(sq(.40, .42, .5, .4, .8), S, (0, .08, 5.60), par=par)
    if t[0] in ('gol', 'full'):
        g = bpy.data.objects.new('g', None); bpy.context.collection.objects.link(g); g.parent = par; g.location = (0, 0, HZ); i = 3 if t[0] == 'gol' else 4; emo, m = t[i], int(t[i + 1]); gl = {'b': (0., 0), 'f': (0, 0), 'p': (0, 0)}[v]; S = golova(k, g, emo, 0, gl, 1. if t[-1] == 'm' else 0.); rot_(k, g, S, m, emo); K[k].get('kepka') and kepka(g)
    if t[0] == 'gol': kadr(s, 2.9, 3.1, 0, HZ + .02, px * 1.5)
    else: kadr(s, 9.4, 8.4, 0, 3.86, px)
    s.render.filepath = OUT + n + '.png'; bpy.ops.render.render(write_still=True)
if __name__ == '__main__':
    import time
    for n in sys.argv[1:]: t0 = time.time(); sprite(n, int(os.environ.get('PXX', PX)), int(os.environ.get('SM', 40))); print(n, round(time.time() - t0, 1), 'с', flush=True)
