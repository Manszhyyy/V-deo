"""Предметы карты из моделей Poly Haven (CC0): python predmety.py <папка m> <выход> → <выход>/<имя>.json + _c/_n/_o.png"""
import bpy, sys, os, json, base64, numpy as np
M, OUT = sys.argv[1:3]; os.makedirs(OUT, exist_ok=True)
CEL = dict(wooden_crate_01=1400, wooden_crate_02=1300, old_military_crate=1600, Barrel_01=1000, barrel_03=900, wine_barrel_01=1500, exterior_aircon_unit=2200, utility_box_01=1200, power_box_01=1200, street_lamp_01=2600, industrial_wall_lamp=1400, wooden_ladder=1400, planter_box_01=1600, cement_bag=600, covered_car=5000, metal_trash_can=2400, trashbag=1200, concrete_road_barrier=2000, cardboard_box_01=1200, painted_wooden_bench=630, rollershutter_door=900, large_castle_door=2600, hand_truck=2200, plastic_crate_01=2000, propane_tank=1200, CashRegister_01=2200, electric_stove=2200)
def px(im, r):
    a = np.array(im.pixels[:], np.float32).reshape(im.size[1], im.size[0], 4); k = im.size[0] // r; return a[:r * k, :r * k].reshape(r, k, r, k, 4).mean((1, 3)) if k > 1 else a
def kart(m, t):   # карта материала
    b = next((n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None); s = b and b.inputs[{'c': 'Base Color', 'n': 'Normal', 'o': 'Roughness'}[t]]; q = [s.links[0].from_node] if s and s.links else []
    while q:
        n = q.pop()
        if n.type == 'TEX_IMAGE': return n.image
        q += [l.from_node for i in n.inputs for l in i.links]
for n in (sys.argv[3:] or CEL):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f'{M}/{n}/{n}.gltf'); O = [o for o in bpy.data.objects if o.type == 'MESH']
    if n == 'exterior_aircon_unit': [bpy.data.objects.remove(o) for o in O[1:]]; O = O[:1]   # один, без ржавого
    for o in bpy.data.objects: o.select_set(o in O)
    bpy.context.view_layer.objects.active = O[0]; bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM'); bpy.ops.object.join() if len(O) > 1 else 0; o = bpy.context.view_layer.objects.active; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); me = o.data; me.calc_loop_triangles(); t0 = len(me.loop_triangles)
    if t0 > CEL[n]: d = o.modifiers.new('d', 'DECIMATE'); d.ratio = CEL[n] / t0; d.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier='d')
    else: d = o.modifiers.new('t', 'TRIANGULATE'); bpy.ops.object.modifier_apply(modifier='t')
    me = o.data; L = len(me.loops); g = lambda c, k, d, t=np.float32: (lambda a: (c.foreach_get(d, a), a.reshape(-1, k) if k > 1 else a)[1])(np.zeros(len(c) * k, t)); vi = g(me.loops, 1, 'vertex_index', np.int32); P = g(me.vertices, 3, 'co'); lo, hi = P.min(0), P.max(0); P = (P - [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, lo[2]])[vi]; N = np.zeros(L * 3, np.float32); me.corner_normals.foreach_get('vector', N); N = N.reshape(-1, 3); U = g(me.uv_layers.active.data, 2, 'uv'); mi = np.repeat(g(me.polygons, 1, 'material_index', np.int32), 3)
    K = len(me.materials); s = 1 if K == 1 else 2; r = 512 if s == 1 else 384; R = r * s
    for t in 'cno':
        A = np.ones((R, R, 4), np.float32)
        for k, m in enumerate(me.materials):
            im = kart(m, t); a = px(im, r) if im else np.broadcast_to(np.float32({'c': (.5, .5, .5, 1), 'n': (.5, .5, 1, 1), 'o': (1, .6, 0, 1)}[t]), (r, r, 4)); a = a[:r, :r]; y, x = divmod(k, s); A[y * r:(y + 1) * r, x * r:(x + 1) * r] = a
        im = bpy.data.images.new('v', R, R); im.pixels[:] = A.ravel(); im.filepath_raw = f'{OUT}/{n}_{t}.png'; im.file_format = 'PNG'; im.save()
    U = U % 1.0 if s > 1 else U
    if s > 1: U = (U * .99 + .005 + np.stack([mi % s, mi // s], 1)) / s
    # в игре: x вправо, y вверх, z к зрителю; (X,Y,Z) = (x, z, -y)
    P, N = [np.stack([a[:, 0], a[:, 2], -a[:, 1]], 1) for a in (P, N)]; q = np.concatenate([(P * 4000).round(), (N * 127).round(), (U * 16384).round()], 1).astype(np.int32); u, inv = np.unique(q, axis=0, return_inverse=True); b = lambda a: base64.b64encode(a.tobytes()).decode(); assert np.abs(u[:, :3]).max() < 32767 and np.abs(u[:, 6:]).max() < 32767, n
    json.dump(dict(r=[round(float(x), 3) for x in (hi - lo)[[0, 2, 1]]], p=b(u[:, :3].astype(np.int16)), n=b(u[:, 3:6].astype(np.int8)), u=b(u[:, 6:].astype(np.int16)), i=b(inv.ravel().astype(np.uint16))), open(f'{OUT}/{n}.json', 'w'), separators=(',', ':')); print('OK', n, K, L // 3, len(u), (hi - lo).round(2), flush=True)
