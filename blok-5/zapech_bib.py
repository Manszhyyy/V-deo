"""Запекание оружия: одна модель до 20 000 треугольников и текстуры 1024 (пределы Роблокса). python zapech.py <папка> имя[:скин,скин]…
→ <папка>/<имя>.json (сетка с развёрткой), <имя>_c.png цвет, <имя>_o.png (затенение, шершавость, металл), <имя>_n.png рельеф"""
import os, sys, json, base64, math; os.environ['LOW'] = '1'; import numpy as np, bpy, real as R; from mathutils import Vector as V
PX = 1024; s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.render.threads_mode = 'FIXED'; s.render.threads = int(os.environ.get('NT', 1)); s.render.bake.margin = 5; s.render.bake.margin_type = 'EXTEND'; s.view_settings.view_transform = 'Standard'
GL = ('r_te', 'r_bel', 'r_ste', 'r_bir')
def odna(n, sk):   # все детали в одну сетку
    R.chisto(); R.MT.clear(); [bpy.data.materials.remove(m) for m in list(bpy.data.materials)]; [bpy.data.images.remove(i) for i in list(bpy.data.images)]
    if sk: R.probnyi(n); R.MT.clear()
    g, e = R.sdelai(n, sk); bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); O = []; ST = list(bpy.data.objects)
    for o in [o for o in ST if o.type == 'MESH']:
        me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg); me.transform(o.matrix_world); q = bpy.data.objects.new('q', me); O.append(q)
    for o in ST: bpy.data.objects.remove(o)
    for q in O: s.collection.objects.link(q); q.select_set(True)
    bpy.context.view_layer.objects.active = O[0]; bpy.ops.object.join(); o = bpy.context.view_layer.objects.active; return o, e
def razv(o):   # развёртка; гладкие одноцветные детали — в палитру сверху
    me = o.data; me.uv_layers.new(name='UV') if not me.uv_layers else 0; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.quads_convert_to_tris(); bpy.ops.object.mode_set(mode='OBJECT'); gl = [m.name.split('.')[0] in GL for m in me.materials]
    for p in me.polygons: p.select = not gl[p.material_index]
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_mode(type='FACE'); bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=.0022, area_weight=.0, correct_aspect=False, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
    u = me.uv_layers.active.data; a = np.zeros(len(u) * 2, np.float32); u.foreach_get('uv', a); a = a.reshape(-1, 2); mi = np.zeros(len(me.polygons), np.int32); me.polygons.foreach_get('material_index', mi); li = np.repeat(mi, 3); G = np.array(gl)[li]; x = a[~G]; lo, hi = x.min(0), x.max(0); k = min(.995 / (hi[0] - lo[0]), .975 / (hi[1] - lo[1])); a[~G] = (x - lo) * k + .002
    for i, m in enumerate(me.materials):
        if gl[i]: a[li == i] = ((GL.index(m.name.split('.')[0]) + .5) / len(GL), .992)
    u.foreach_set('uv', a.ravel())
def razv0(o, f):   # скину — та же развёртка, что у обычной пушки
    d = json.load(open(f)); q = lambda k, t: np.frombuffer(base64.b64decode(d[k]), t); i = q('i', np.uint32 if d['w'] else np.uint16); P0 = q('p', np.int16).reshape(-1, 3)[i] * d['m'] / 32767; U0 = q('u', np.uint16).reshape(-1, 2)[i] / 65535; me = o.data; me.uv_layers.new(name='UV') if not me.uv_layers else 0; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.quads_convert_to_tris(); bpy.ops.object.mode_set(mode='OBJECT')
    n = len(me.loops); vi = np.zeros(n, np.int32); me.loops.foreach_get('vertex_index', vi); P = np.zeros(len(me.vertices) * 3, np.float32); me.vertices.foreach_get('co', P); P = P.reshape(-1, 3)[vi]; assert n == len(P0), (n, len(P0)); U = np.zeros((n, 2), np.float32)
    if np.abs(P - P0).max() < 2e-3: U[:] = U0; print('порядок тот же', flush=True)
    else:
        from scipy.spatial import cKDTree
        c0, c1 = P0.reshape(-1, 3, 3), P.reshape(-1, 3, 3); nr = lambda c: np.cross(c[:, 1] - c[:, 0], c[:, 2] - c[:, 0]); un = lambda v: v / (np.linalg.norm(v, axis=1)[:, None] + 1e-12); t = cKDTree(np.concatenate([c0.mean(1) * 30, un(nr(c0))], 1)); ds, j = t.query(np.concatenate([c1.mean(1) * 30, un(nr(c1))], 1)); u0 = U0.reshape(-1, 3, 2)[j]; cc = c0[j]; k = np.linalg.norm(c1[:, :, None] - cc[:, None], axis=3).argmin(2); U = np.take_along_axis(u0, k[:, :, None], 1).reshape(-1, 2).astype(np.float32); print('сопоставил, промах', round(float(ds.max()), 3), round(float((ds > .05).mean()), 4), flush=True)
    me.uv_layers.active.data.foreach_set('uv', U.ravel().astype(np.float32))
def pech(o, tip, f):
    im = bpy.data.images.new(tip, PX, PX, alpha=False); im.colorspace_settings.name = 'sRGB' if tip == 'c' else 'Non-Color'
    for m in o.data.materials:
        N, L = m.node_tree.nodes, m.node_tree.links; t = N.get('ZAP') or N.new('ShaderNodeTexImage'); t.name = 'ZAP'; t.image = im; N.active = t; b = N['Principled BSDF']; ou = [q for q in N if q.type == 'OUTPUT_MATERIAL'][0]
        if tip == 'n': L.new(b.outputs[0], ou.inputs[0]); continue
        e = N.get('EMI') or N.new('ShaderNodeEmission'); e.name = 'EMI'; g = lambda k: b.inputs[k].links[0].from_socket if b.inputs[k].is_linked else b.inputs[k].default_value
        if tip == 'c': v = g('Base Color')
        else:
            q = N.new('ShaderNodeCombineColor'); ao = N.new('ShaderNodeAmbientOcclusion'); ao.samples = 6; ao.inputs['Distance'].default_value = .30
            for i, z in enumerate((ao.outputs[1], g('Roughness'), g('Metallic'))): (L.new(z, q.inputs[i]) if hasattr(z, 'is_linked') else setattr(q.inputs[i], 'default_value', z))
            v = q.outputs[0]
        L.new(v, e.inputs[0]) if hasattr(v, 'is_linked') else setattr(e.inputs[0], 'default_value', v); L.new(e.outputs[0], ou.inputs[0])
    s.cycles.samples = {'c': 4, 'o': 3, 'n': 4}[tip]; s.render.bake.use_pass_direct = s.render.bake.use_pass_indirect = False; bpy.ops.object.bake(type='NORMAL' if tip == 'n' else 'EMIT')
    a = np.array(im.pixels[:], np.float32).reshape(PX, PX, 4); w = PX // len(GL)
    for i, gname in enumerate(GL):   # палитра
        c, ro, me_, *_ = R.CV[gname[2:]]; a[-20:, i * w:(i + 1) * w, :3] = {'c': [v / 255 for v in c], 'o': (1, ro, me_), 'n': (.5, .5, 1)}[tip]
    im.pixels[:] = a.ravel(); im.filepath_raw = f; im.file_format = 'PNG'; im.save()
def setka(o, e, f):
    me = o.data; n = len(me.loops); g = lambda c, k, d, t=np.float32: (lambda a: (c.foreach_get(d, a), a.reshape(-1, k) if k > 1 else a)[1])(np.zeros(len(c) * k, t)); vi = g(me.loops, 1, 'vertex_index', np.int32); P = g(me.vertices, 3, 'co')[vi]; N = np.zeros(n * 3, np.float32); me.corner_normals.foreach_get('vector', N); N = N.reshape(-1, 3); U = g(me.uv_layers.active.data, 2, 'uv'); m = float(np.abs(P).max()); q = np.concatenate([(P / m * 32767).round(), (N * 127).round(), (U * 65535).round()], 1).astype(np.int32); u, inv = np.unique(q, axis=0, return_inverse=True); b = lambda a: base64.b64encode(a.tobytes()).decode(); w = len(u) > 65535; json.dump(dict(m=m, d=round(e, 3), t=n // 3, p=b(u[:, :3].astype(np.int16)), n=b(u[:, 3:6].astype(np.int8)), u=b(u[:, 6:].astype(np.uint16)), i=b(inv.ravel().astype(np.uint32 if w else np.uint16)), w=int(w)), open(f, 'w'), separators=(',', ':')); return n // 3, len(u)
def slit():   # все детали сцены в одну сетку (материалы остаются)
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); O = []; ST = list(bpy.data.objects)
    for o in [o for o in ST if o.type == 'MESH']: me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg); me.transform(o.matrix_world); O.append(bpy.data.objects.new('q', me))
    for o in ST: bpy.data.objects.remove(o)
    for q in O: s.collection.objects.link(q); q.select_set(True)
    bpy.context.view_layer.objects.active = O[0]; bpy.ops.object.join(); return bpy.context.view_layer.objects.active
