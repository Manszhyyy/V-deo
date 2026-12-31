"""Зал и вещи в Blender (Cycles) → img/*.png. blender-python zal.py ЧТО…   1 единица = 100 точек фигурки"""
import bpy, sys, math, os
H = os.path.abspath('img') + '/'; D = 140.; CZ = 22.; C = {}
def srgb(h): h = h.lstrip('#'); return tuple(((int(h[i:i + 2], 16) / 255) ** 2.2) for i in (0, 2, 4)) + (1,)
def mat(c, r=.4, m=0., e=0., a=1., tex=None):
    k = (c, r, m, e, a, tex)
    if k in C: return C[k]
    M = bpy.data.materials.new('m'); M.use_nodes = True; n = M.node_tree.nodes; b = n.get('Principled BSDF'); b.inputs['Base Color'].default_value = srgb(c); b.inputs['Roughness'].default_value = r; b.inputs['Metallic'].default_value = m; b.inputs['Alpha'].default_value = a
    if e: b.inputs['Emission Color'].default_value = srgb(c); b.inputs['Emission Strength'].default_value = e
    if tex: t = n.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(os.path.abspath(tex)); M.node_tree.links.new(t.outputs[0], b.inputs['Emission Color']); M.node_tree.links.new(t.outputs[0], b.inputs['Base Color']); b.inputs['Emission Strength'].default_value = e
    C[k] = M; return M
def fin(o, M, bev=0., seg=4):
    o.data.materials.append(M)
    if bev: m = o.modifiers.new('b', 'BEVEL'); m.width = bev; m.segments = seg; m.limit_method = 'ANGLE'
    for p in getattr(o.data, 'polygons', []): p.use_smooth = True
    if bev: m = o.modifiers.new('w', 'WEIGHTED_NORMAL')
    return o
def box(x, y, z, sx, sy, sz, M, bev=.08, r=(0, 0, 0)): bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z), rotation=r); o = bpy.context.object; o.scale = (sx, sy, sz); bpy.ops.object.transform_apply(location=False, rotation=False); return fin(o, M, bev)
def cyl(x, y, z, r, h, M, bev=.05, rot=(0, 0, 0), v=48, r2=None): (bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=(x, y, z), rotation=rot, vertices=v) if r2 is None else bpy.ops.mesh.primitive_cone_add(radius1=r, radius2=r2, depth=h, location=(x, y, z), rotation=rot, vertices=v)); return fin(bpy.context.object, M, bev)
def sph(x, y, z, r, M, s=(1, 1, 1)): bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=(x, y, z), segments=40, ring_count=24); o = bpy.context.object; o.scale = s; return fin(o, M)
def tor(x, y, z, R, r, M, rot=(math.pi / 2, 0, 0), s=(1, 1, 1)): bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, location=(x, y, z), rotation=rot, major_segments=64); o = bpy.context.object; o.scale = s; return fin(o, M)
def poli(pts, y, h, M, bev=.05): me = bpy.data.meshes.new('p'); n = len(pts); me.from_pydata([(a, y, b) for a, b in pts] + [(a, y + h, b) for a, b in pts], [], [list(range(n))[::-1], list(range(n, 2 * n))] + [[i, (i + 1) % n, n + (i + 1) % n, n + i] for i in range(n)]); me.update(); o = bpy.data.objects.new('p', me); bpy.context.collection.objects.link(o); bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT'); o.data.materials.append(M); m = o.modifiers.new('b', 'BEVEL'); m.width = bev; m.segments = 3; return o
def star(x, z, R, y, h, M, k=.45, n=5): return poli([(x + (R if i % 2 == 0 else R * k) * math.sin(i * math.pi / n), z + (R if i % 2 == 0 else R * k) * math.cos(i * math.pi / n)) for i in range(2 * n)], y, h, M)
def txt(s, x, y, z, size, M, ex=.05, w=None, f='cyrillic', rx=math.pi / 2): bpy.ops.object.text_add(location=(x, y, z), rotation=(rx, 0, 0)); o = bpy.context.object; o.data.body = s; o.data.font = bpy.data.fonts.load(os.path.abspath(f'out/{f}.ttf')); o.data.size = size; o.data.align_x = 'CENTER'; o.data.align_y = 'CENTER'; o.data.extrude = ex; o.data.bevel_depth = .012; o.data.materials.append(M); bpy.context.view_layer.update(); (w and o.dimensions.x > w) and setattr(o, 'scale', (w / o.dimensions.x,) * 3); return o
def area(x, y, z, sz, p, c=(1, 1, 1), to=(0, 0, 0)): l = bpy.data.lights.new('l', 'AREA'); l.size = sz; l.energy = p; l.color = c; o = bpy.data.objects.new('l', l); o.location = (x, y, z); from mathutils import Vector as V; o.rotation_euler = (V(to) - V((x, y, z))).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)
def start(sm=48, tr=True, wc=(.55, .6, .75), ws=.5):
    C.clear(); bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = sm; s.cycles.use_denoising = True; s.cycles.max_bounces = 5; s.render.film_transparent = tr; s.render.threads_mode = 'FIXED'; s.render.threads = int(os.environ.get('NT', 2)); s.view_settings.view_transform = 'Standard'; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'; w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (*wc, 1); w.node_tree.nodes['Background'].inputs[1].default_value = ws; return s
def cam(s, w, hh, zc, px, el=0., border=None):   # w,hh — размер кадра в единицах на плоскости y=0; el: высота камеры для вида чуть сверху
    c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o); s.camera = o; o.location = (0, -D, el); o.rotation_euler = (math.pi / 2, 0, 0); c.sensor_fit = 'HORIZONTAL'; c.sensor_width = 36; c.lens = 36 * D / w; c.clip_end = 1000; c.shift_y = (zc - el) / w; s.render.resolution_x = int(px); s.render.resolution_y = int(round(px * hh / w)); s.render.resolution_percentage = 100
    if border: s.render.use_border = True; s.render.use_crop_to_border = True; s.render.border_min_x, s.render.border_max_x, s.render.border_min_y, s.render.border_max_y = border
def go(s, n): s.render.filepath = H + n + '.png'; bpy.ops.render.render(write_still=True); print('ГОТОВО', n, flush=True)
def svet(): area(-9, -14, 14, 8, 1500, (1, .95, .88)); area(12, -10, 8, 8, 700, (.8, .88, 1)); area(0, 12, 10, 8, 900, (1, 1, 1))
ZOL = lambda: mat('#ffb81c', .22, 1.)
def predmet(n, f, w, hh, zc, el=3.4, k=170): s = start(32); f(); svet(); cam(s, w, hh, zc, w * k, el=el * 6); go(s, n)
def poyas(c, kam, sl):
    g, L = ZOL(), mat(c, .55)
    for d in (-1, 1): box(d * 3.1, .25, 0, 3.6, .28, 1.55, L, .12, (0, 0, d * -.10)); [box(d * 3.1, .10, z, 3.6, .06, .05, mat('#e8c060', .4, .6), 0, (0, 0, d * -.10)) for z in (-.62, .62)]; cyl(d * 3.05, 0, 0, .82, .30, g, .10, (math.pi / 2, 0, 0)); tor(d * 3.05, -.16, 0, .62, .07, g); star(d * 3.05, 0, .46, -.28, .16, mat(kam, .12, .2)); 
    cyl(0, -.1, 0, 1.72, .42, g, .14, (math.pi / 2, 0, 0), 10); cyl(0, -.32, 0, 1.40, .10, mat('#1c1c2c', .4), .03, (math.pi / 2, 0, 0), 64); tor(0, -.36, 0, 1.40, .10, g); star(0, .18, .86, -.52, .2, g); sph(0, -.52, .18, .26, mat(kam, .08, .1), (1, .7, 1)); box(0, -.46, -.92, 2.7, .22, .62, mat('#a01828', .4), .10); txt(sl, 0, -.60, -.92, .50, mat('#ffffff', .5, 0, .7), .03, 2.35)
    for i in range(10): a = i * math.pi / 5 + math.pi / 10; sph(1.56 * math.sin(a), -.34, 1.56 * math.cos(a), .10, mat(kam, .08))
def butylka(): W = mat('#8ad4ff', .06, 0, 0, .62); cyl(0, 0, .95, .50, 1.75, W, .14); cyl(0, 0, 2.02, .50, .42, W, .02, v=48, r2=.2); cyl(0, 0, 2.36, .22, .34, mat('#1f6fe0', .4), .05); cyl(0, 0, .98, .52, .72, mat('#ffffff', .5), .02); txt('ВОДА', 0, -.55, .98, .40, mat('#1f6fe0', .5), .02, .84); [tor(0, 0, z, .49, .035, W, (0, 0, 0)) for z in (.35, 1.6)]
def banka(c, c2): cyl(0, 0, .95, .50, 1.75, mat(c, .22, .55), .08); cyl(0, 0, 1.86, .43, .12, mat('#d8dce4', .25, 1), .03); cyl(0, 0, .06, .43, .14, mat('#d8dce4', .25, 1), .03); poli([(-.05, 1.62), (.28, 1.62), (.10, 1.12), (.30, 1.12), (-.16, .42), (-.02, .90), (-.26, .90)], -.60, .08, mat(c2, .3, 0, .6), .015); txt('БУМ', 0, -.55, .28, .30, mat('#ffffff', .5), .02, .74)
def mik(): B = mat('#16161c', .35, .3); cyl(0, 0, .10, .62, .20, B, .06); cyl(0, 0, 1.0, .075, 1.8, mat('#8a90a0', .25, 1), 0); cyl(0, -.14, 2.05, .15, .62, B, .04, (.45, 0, 0)); sph(0, -.32, 2.42, .30, mat('#3a3c46', .55, .4), (1, 1, 1.1)); tor(0, -.24, 2.24, .25, .045, ZOL(), (.45, 0, 0)); box(0, -.36, 1.62, .62, .12, .44, mat('#e8283a', .4), .05); txt('ТВ', 0, -.44, 1.62, .32, mat('#ffffff', .5), .02)
def tablichka(n, c): box(0, .1, .62, 5.4, .34, 1.24, mat('#15151f', .3), .10, (-.10, 0, 0)); box(0, -.08, .10, 5.4, .30, .22, mat(c, .35, 0, .4), .06); txt(n, 0, -.17, .70, .92, mat('#ffffff', .4, 0, .5), .03, 4.9, rx=math.pi / 2 - .10)
def telefon(): box(0, 0, 0, 1.5, .18, 3., mat('#16161c', .25, .4), .16); box(0, -.10, 0, 1.32, .03, 2.8, mat('#eaf4ff', .3, 0, .9), .01)
def kamera(): B = mat('#1a1a22', .45, .2); box(0, 0, 0, 2.5, 1.1, 1.6, B, .16); box(0, 0, 1.0, .95, .9, .5, B, .12); box(0, -.6, -.05, 1.6, .06, 1.05, mat('#9ad0ff', .3, 0, .7), .05); box(0, 0, 1.62, 1.3, .7, .75, mat('#d8dce4', .4), .10); cyl(1.0, 0, .88, .16, .2, mat('#e8283a', .4), .03)
def kubok(): g = ZOL(); box(0, 0, .3, 1.7, 1.3, .6, mat('#2a1a3a', .35), .08); cyl(0, 0, .85, .20, .6, g, .03); cyl(0, 0, 1.95, .55, 1.7, g, .05, r2=1.0); tor(0, 0, 2.8, 1.0, .08, g, (0, 0, 0)); [tor(d * 1.05, 0, 2.05, .48, .09, g) for d in (-1, 1)]; star(0, 2.05, .46, -1.02, .16, mat('#ffffff', .3))
def ponchik(): box(0, 0, .12, 3.6, 1.6, .16, mat('#ff8ac0', .5), .06); [(tor(x, 0, .52, .42, .27, mat(c, .35), (.35, 0, 0)), [sph(x + .42 * math.cos(i * 1.05), -.24 + .1 * math.sin(i), .60 + .42 * math.sin(i * 1.05) * .5, .05, mat(('#ffffff', '#ffd23a', '#5ad0ff')[i % 3], .4)) for i in range(6)]) for x, c in ((-1.1, '#ff5a9a'), (0, '#6a3a1e'), (1.1, '#8ae0c0'))]
def irokez(): [poli([(x - .30, -.35), (x + .30, -.35), (x * 1.42 + .05, h), (x * 1.42 - .05, h)], -.3 + .12 * (i % 2), .5, mat(('#39e04a', '#1fae38')[i % 2], .5), .05) for i, (x, h) in enumerate(((-.95, .75), (-.64, 1.15), (-.32, 1.5), (0, 1.75), (.32, 1.5), (.64, 1.15), (.95, .75)))]
def boroda(): M = mat('#2a1a14', .75); poli([(-1.36, .55), (-1.36, -.55), (-1.02, -1.25), (-.45, -1.62), (.45, -1.62), (1.02, -1.25), (1.36, -.55), (1.36, .55), (1.05, .10), (.72, .02), (.62, .28), (-.62, .28), (-.72, .02), (-1.05, .10)], 0, .5, M, .10); [poli([(x - .16, -1.1), (x + .16, -1.1), (x + .03, -1.9 + .12 * abs(x) * 2)], -.08, .4, M, .05) for x in (-.8, -.4, 0, .4, .8)]
def ochki(): B = mat('#0c0c14', .06, .5); [(box(d * .68, 0, 0, 1.16, .16, .62, B, .16), box(d * .68, -.09, .16, .8, .02, .10, mat('#8ab8ff', .2, 0, .6), 0)) for d in (-1, 1)]; box(0, .02, .16, .5, .12, .12, ZOL(), .03); [box(d * 1.3, .2, .14, .16, .5, .14, ZOL(), .03) for d in (-1, 1)]
def boroda2(c): M = mat(c, .8); poli([(-1.38, .75), (-1.38, -.35), (-1.12, -.98), (-.62, -1.30), (.62, -1.30), (1.12, -.98), (1.38, -.35), (1.38, .75), (1.20, .10), (.86, -.02), (.62, .30), (.30, .36), (0, .26), (-.30, .36), (-.62, .30), (-.86, -.02), (-1.20, .10)], 0, .5, M, .12); [box(-1.1 + .22 * i, -.02, -.72 - .10 * (i % 2) - .02 * abs(5 - i), .05, .06, .42, M, .02) for i in range(11)]
def kozlin(c): M = mat(c, .8); poli([(-.66, .34), (-.74, -.55), (-.46, -1.12), (.46, -1.12), (.74, -.55), (.66, .34), (.30, .36), (0, .27), (-.30, .36)], 0, .4, M, .10)
def aviator():
    B = mat('#120c10', .05, .4); g = mat('#d8a848', .2, 1)
    for d in (-1, 1): poli([(d * .16, .30), (d * 1.16, .34), (d * 1.24, .02), (d * 1.04, -.40), (d * .66, -.54), (d * .30, -.38), (d * .12, -.02)][::d], 0, .12, B, .06); tor(d * .69, -.02, -.06, .54, .045, g, s=(1.02, 1, .86)); box(d * .55, -.03, .10, .5, .02, .08, mat('#c09aa8', .2, 0, .35), 0, (0, d * .2, 0)); box(d * 1.32, .15, .18, .22, .4, .08, g, .02)
    box(0, 0, .22, .42, .07, .06, g, .02); box(0, 0, .06, .30, .07, .05, g, .02)
def shlyapa(): M = mat('#17151a', .7); o = sph(0, 0, 0, 1, M, (2.75, 1.5, .20)); o.location = (0, 0, .02); [sph(d * 2.45, 0, .22, .42, M, (1.1, 1.6, .55)) for d in (-1, 1)]; poli([(-1.42, 0), (-1.30, 1.05), (-.95, 1.62), (-.35, 1.50), (0, 1.36), (.35, 1.50), (.95, 1.62), (1.30, 1.05), (1.42, 0)], -.9, 1.6, M, .22); box(0, -.92, .28, 2.80, .10, .32, mat('#c8a050', .35, .8), .04)
def dlin(c): M = mat(c, .55); poli([(-1.62, -3.3), (-1.66, .2), (-1.42, 1.25), (-.7, 1.75), (.0, 1.82), (.7, 1.75), (1.42, 1.25), (1.66, .2), (1.62, -3.3), (1.12, -3.45), (1.08, .15), (.70, .78), (.05, 1.02), (-.62, .74), (-1.08, .15), (-1.12, -3.45)], -.3, .7, M, .14); [box(d * (1.22 + .13 * i), -.33, -1.4, .035, .04, 3.6, mat(c, .9), .01) for d in (-1, 1) for i in range(3)]
def ruchnoy(): B = mat('#1a1a20', .35, .3); cyl(0, 0, -.55, .20, 1.7, B, .05, r2=.27); sph(0, 0, .55, .40, mat('#2c2e36', .6, .3), (1, 1, 1.05)); tor(0, 0, .30, .33, .06, mat('#8a8e9a', .25, 1), (0, 0, 0)); box(0, -.28, -.12, .62, .10, .50, mat('#e8e8ee', .4), .05); txt('ТВ', 0, -.35, -.12, .36, mat('#e8283a', .5), .02)
def cep(): [sph(math.sin(a) * 1.0, 0, -1.55 + 0 + (1 - math.cos(a)) * 1.35, .13, ZOL(), (1, .8, 1)) for a in [(-70 + i * 7) * math.pi / 180 for i in range(21)]]; cyl(0, -.1, -1.85, .42, .16, ZOL(), .05, (math.pi / 2, 0, 0)); star(0, -1.85, .28, -.26, .1, mat('#ffffff', .2))
def tkan(x0, x1, y, z0, z1, M, sh=.42):   # скатерть со складками
    n = int((x1 - x0) / .11); v = []; f = []
    for i in range(n + 1): x = x0 + (x1 - x0) * i / n; w = .16 * math.sin(x * 2 * math.pi / sh / 2.2) + .07 * math.sin(x * 7.1); v += [(x, y - .05, z1), (x, y + w * .5, z1 - .5), (x, y - .12 + w * 1.6, z0)]
    for i in range(n): a = 3 * i; f += [(a, a + 1, a + 4, a + 3), (a + 1, a + 2, a + 5, a + 4)]
    me = bpy.data.meshes.new('t'); me.from_pydata(v, [], f); me.update(); o = bpy.data.objects.new('t', me); bpy.context.collection.objects.link(o); fin(o, M)
def zal():
    box(0, 40, 24, 120, 1, 90, mat('#07070c', .8), 0)
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 34, 16), rotation=(math.pi / 2, 0, 0)); o = bpy.context.object; o.scale = (86, 43, 1); M = mat('#ffffff', .75, 0, .10, 1, 'out/stena.png'); o.data.materials.append(M); box(0, 33.9, 37.8, 86, .5, .7, mat('#8a90a0', .35, .8), .05)
    box(0, 22, -8.5, 120, 44, 1, mat('#1a1b24', .3), .1); box(0, 24, -3.2, 62, 22, 9.6, mat('#101018', .6), .1)
    box(0, 0, -9.6, 120, 1, 3.2, mat('#0c0c14', .6), .1); box(0, -.7, -8.1, 120, .2, .16, mat('#ff3a4a', .4, 0, 4), .02)
    for z in (42, 46): cyl(0, 10, z, .2, 90, mat('#9aa0b4', .3, .9), 0, (0, math.pi / 2, 0))
    for i in range(35): box((i - 17) * 2.4, 10, 44, .15, .15, 4.6, mat('#9aa0b4', .3, .9), 0, (0, .5 * (-1) ** i, 0))
    for i in range(11): x = (i - 5) * 5.8; box(x, 8, 40.2, 1.7, 1.5, 2.1, mat('#1a1a26', .4), .2); cyl(x, 7.6, 39., .7, .3, mat(('#ffffff', '#ffe0c0', '#ffffff')[i % 3], .3, 0, 9), .05, (.35, 0, 0))
def stol2(): T = mat('#1b1c26', .75); [(box(d * 17.6, 16.6, 7.2, 25.6, 5.2, .4, T, .12), tkan(d * 17.6 - 12.8, d * 17.6 + 12.8, 13.9, -2, 7.35, T)) for d in (-1, 1)]
def stol1():
    T = mat('#20212c', .75); [(box(d * 17.2, 2.6, -.2, 25.4, 5.4, .4, T, .12), tkan(d * 17.2 - 12.7, d * 17.2 + 12.7, -.15, -8.2, -.05, T)) for d in (-1, 1)]
    S = mat('#aab0c0', .28, .9); K = mat('#12131c', .3, .2)   # трибуна
    poli([(-2.5, .2), (2.5, .2), (1.75, -8.1), (-1.75, -8.1)], -2.2, 3.2, K, .12); [poli([(d * 2.75, .4), (d * 2.35, .4), (d * 1.7, -8.1), (d * 2.2, -8.1)], -2.5, 3.6, S, .10) for d in (-1, 1)]; box(0, -.8, .55, 6.0, 4.0, .42, S, .14, (.10, 0, 0)); box(0, -.8, .80, 5.5, 3.6, .10, K, .04, (.10, 0, 0))
    for d in (-1, 1): cyl(d * .55, -1.6, 1.7, .05, 2.0, K, 0, (.25, d * -.25, 0)); sph(d * .28, -1.95, 2.72, .26, mat('#3a3c46', .55, .3), (1, 1, 1.15))
    for x in (-9, 9): box(x, -4.5, -7.6, 5.2, 2.4, 2.2, mat('#14151d', .55), .25, (-.35, 0, 0)); box(x, -5.7, -7.5, 4.6, .1, 1.6, mat('#2a2c3a', .7), .05, (-.35, 0, 0))
def obsh(s): area(-16, -40, 34, 14, 26000, (1, .95, .88), (0, 6, 0)); area(20, -34, 26, 12, 15000, (.82, .9, 1), (0, 6, 0)); area(0, 16, 38, 16, 9000, (1, .7, .75), (0, 8, 0))
FW, FH = 60., 120.
def plita(n, f, k, lo, hi, sm, tr=True):   # k точек на единицу; полоса lo…hi по высоте
    s = start(sm, tr, (.25, .27, .4), .5); f(); area(-22, -46, 36, 16, 30000, (1, .95, .88), (0, 10, 2)); area(24, -40, 30, 14, 20000, (.85, .92, 1), (0, 10, 2)); area(0, 20, 38, 20, 9000, (1, .9, .85), (0, 24, 6)); cam(s, FW, FH, 6., FW * k, CZ, (0, 1, (lo - 6) / FH + .5, (hi - 6) / FH + .5)); go(s, n)
P = dict(zal=lambda: plita('zal', zal, 40, -14, 46, 12, False), stol2=lambda: plita('stol2', stol2, 75, -4, 10, 20), stol1=lambda: plita('stol1', stol1, 75, -11, 5, 24),
  poyas1=lambda: predmet('poyas1', lambda: poyas('#1c1c26', '#e8283a', 'ЧЕМПИОН'), 10.4, 4.2, 0, 0), poyas2=lambda: predmet('poyas2', lambda: poyas('#a01828', '#2a8aff', 'КОРОЛЬ'), 10.4, 4.2, 0, 0), poyas3=lambda: predmet('poyas3', lambda: poyas('#f0f0f4', '#2ac05a', 'ЛЕГЕНДА'), 10.4, 4.2, 0, 0),
  voda=lambda: predmet('voda', butylka, 1.6, 3., 1.3), banka1=lambda: predmet('banka1', lambda: banka('#22a83a', '#ffe45e'), 1.6, 2.4, .95), banka2=lambda: predmet('banka2', lambda: banka('#2a4ae8', '#ff5a5a'), 1.6, 2.4, .95), banka3=lambda: predmet('banka3', lambda: banka('#e8283a', '#ffe45e'), 1.6, 2.4, .95),
  mik=lambda: predmet('mik', mik, 1.8, 3.4, 1.4), telefon=lambda: predmet('telefon', telefon, 2, 3.6, 0, 0), kamera=lambda: predmet('kamera', kamera, 3.4, 3.8, .5, 1), kubok=lambda: predmet('kubok', kubok, 3.6, 3.6, 1.5), ponchik=lambda: predmet('ponchik', ponchik, 4.2, 1.8, .5),
  irokez=lambda: predmet('irokez', irokez, 3.2, 2.6, .8, 0), boroda=lambda: predmet('boroda', boroda, 3.2, 3., -.6, 0), ochki=lambda: predmet('ochki', ochki, 3.2, 1.2, 0, 0), cep=lambda: predmet('cep', cep, 2.8, 3., -1.1, 0),
  **{f'tab{i}': (lambda n=n, c=c, i=i: predmet(f'tab{i}', lambda: tablichka(n, c), 5.8, 1.9, .62)) for i, (n, c) in enumerate([('КАБАН', '#e8283a'), ('БУЛЬДОЗЕР', '#39c04a'), ('БОСС', '#ffb81c'), ('ТУМАН', '#c04af0'), ('НОВИЧОК', '#2a8aff')])})
def kepka(a):   # плоская кепка: тулья и козырёк; a — поворот головы
    from mathutils import Matrix
    M = mat('#74767c', .95); O = [sph(0, .12, .42, 1, M, (1.62, 1.72, .56)), sph(0, -.35, .30, 1, M, (1.56, 1.45, .46)), sph(0, 0, .20, 1, M, (1.47, 1.5, .26)), sph(0, -1.30, .10, 1, mat('#56585e', .95), (1.24, .85, .15)), sph(0, .12, .99, .11, M, (1, 1, .5))]
    for o in O: o.matrix_world = Matrix.Rotation(a, 4, 'Z') @ Matrix.Rotation(-.07, 4, 'X') @ o.matrix_world
P.update(kepka=lambda: (bpy, predmet('kepka', lambda: kepka(0), 4.2, 2.4, .4, .5)), kepkab=lambda: predmet('kepkab', lambda: kepka(-.80), 5.2, 2.4, .4, .5))
def okt(R, sx=1.16): return [(R * sx * math.cos(math.pi / 8 + i * math.pi / 4) / math.cos(math.pi / 8), R * math.sin(math.pi / 8 + i * math.pi / 4) / math.cos(math.pi / 8)) for i in range(8)]
def po_okt(R, n, sx=1.16):
    p = okt(R, sx); L = [math.dist(p[i], p[(i + 1) % 8]) for i in range(8)]; T = sum(L); o = []
    for k in range(n):
        s = T * k / n; i = 0
        while s > L[i]: s -= L[i]; i += 1
        a, b = p[i], p[(i + 1) % 8]; u = s / L[i]; o.append((a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, math.atan2(b[1] - a[1], b[0] - a[0])))
    return o
def kolco(R1, y1, R2, y2, M, z=0., n=1, h=0., sx=1.16, gl=False):   # наклонная грань восьмиугольника: у каждой стороны свой блик; n — рёбра, h — их высота
    me = bpy.data.meshes.new('k'); v = []; f = []; a, b = okt(R1, sx), okt(R2, sx)
    for i in range(8):
        p, q_, r, s_ = a[i], a[(i + 1) % 8], b[(i + 1) % 8], b[i]; L = math.dist(b[i], b[(i + 1) % 8]); m = max(1, round(n * L)) * 2 if n > 1 else 1
        for t in range(m):
            u, w = t / m, (t + 1) / m; e, g = (h if t % 2 else 0), (h if (t + 1) % 2 else 0); I = len(v); lp = lambda A, B_, c: (A[0] + (B_[0] - A[0]) * c, A[1] + (B_[1] - A[1]) * c); A1, A2, B2, B1 = lp(p, q_, u), lp(p, q_, w), lp(s_, r, w), lp(s_, r, u)
            v += [(A1[0], y1 - e, A1[1] + z), (A2[0], y1 - g, A2[1] + z), (B2[0], y2 - g, B2[1] + z), (B1[0], y2 - e, B1[1] + z)]; f.append((I, I + 1, I + 2, I + 3))
    me.from_pydata(v, [], f); me.update(); o = bpy.data.objects.new('k', me); bpy.context.collection.objects.link(o); o.data.materials.append(M); return o
def kamen(x, y, z, r, M): bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=r, location=(x, y, z), rotation=(x * 7, z * 5, x + z)); o = bpy.context.object; o.scale = (1, .75, 1); o.data.materials.append(M); return o
def kozha():
    M = mat('#101014', .38, .0); n = M.node_tree.nodes
    if 'kz' not in n: t = n.new('ShaderNodeTexVoronoi'); t.name = 'kz'; t.inputs['Scale'].default_value = 9; b = n.new('ShaderNodeBump'); b.inputs['Strength'].default_value = .35; b.inputs['Distance'].default_value = .03; M.node_tree.links.new(t.outputs['Distance'], b.inputs['Height']); M.node_tree.links.new(b.outputs[0], n['Principled BSDF'].inputs['Normal']); c = n.new('ShaderNodeTexCoord'); M.node_tree.links.new(c.outputs['Object'], t.inputs['Vector'])
    return M
def poyas8(obod, flag=0, y=0., z=0., kam='#ffffff'):   # пояс: чёрная кожа, цветная эмаль, наклонные золотые грани с рёбрами, серебро, камни
    g = mat('#ffb627', .13, 1.); gt = mat('#ffba2e', .17, 1.); se = mat('#f4f7ff', .08, 1.); L = kozha(); em = mat(obod, .12, .25); bl = mat('#08080c', .12, .6); K = mat(kam, .02, .85, .12); Z = lambda P: [(a, b + z) for a, b in P]
    for d in (-1, 1):   # ремень уходит назад, на нём боковые пластины
        for i in range(9): a = .10 + i * .13; box(d * (2.55 + 2.35 * math.sin(a)), y + .25 + 2.35 * (1 - math.cos(a)), z, .36, .20, 1.86 - .05 * i, L, .06, (0, 0, d * a))
        a = .42; px, py = d * (2.62 + 2.35 * math.sin(a)), y - .02 + 2.35 * (1 - math.cos(a)); box(px, py, z, .98, .16, 1.60, g, .10, (0, 0, d * a)); box(px - d * .03, py - .09, z, .80, .10, 1.36, bl, .06, (0, 0, d * a)); star(px - d * .06, z, .40, py - .24, .12, em); star(px - d * .07, z, .22, py - .32, .10, g); [box(px - d * .05, py - .16, z + q, .58, .06, .06, g, .02, (0, 0, d * a)) for q in (-.52, .52)]
    poli(Z(okt(2.46)), y, .34, L, .12); [box(a, y - .03, b + z, .085, .03, .03, mat('#8d93a0', .4, .5), 0, (0, -t, 0)) for a, b, t in po_okt(2.36, 132)]
    kolco(2.24, y - .02, 2.12, y - .20, em, z); poli(Z(okt(2.12)), y - .20, .2, em, .02); kolco(2.06, y - .21, 1.98, y - .34, g, z); kolco(1.98, y - .34, 1.60, y - .20, gt, z, 9, .06); poli(Z(okt(1.62)), y - .19, .15, bl, .01)
    kolco(1.60, y - .20, 1.52, y - .40, se, z); kolco(1.52, y - .40, 1.36, y - .40, se, z); kolco(1.36, y - .40, 1.28, y - .24, se, z); [kamen(a, y - .43, b + z, .066, K) for a, b, t in po_okt(1.44, 62)]
    kolco(1.28, y - .24, .30, y - .46, g, z, 7, .045); poli(Z(okt(.32)), y - .46, .1, g, .02)
    for e in (-1, 1): star(0, z + e * .82, .27, y - .56, .16, se); star(0, z + e * .82, .15, y - .62, .10, g); [kamen(d * (.36 + .19 * i), y - .50, z + e * (.86 - .09 * i), .070, K) for d in (-1, 1) for i in range(3)]
    if flag:
        box(-.80, y - .56, z, 1.62, .22, .78, mat('#1a3fc0', .12, .35), .05); box(.82, y - .56, z, 1.62, .22, .78, mat('#d81a2a', .12, .35), .05); [box(.82, y - .68, z + q, 1.56, .03, .09, mat('#f8f8fb', .25), .01) for q in (-.25, 0, .25)]; [star(-1.42 + .30 * i, z + (.25 if i % 2 else -.25), .085, y - .69, .03, mat('#ffffff', .2, 0, .3)) for i in range(5)]
    else: box(0, y - .56, z, 3.24, .22, .78, bl, .05)
    [box(0, y - .60, z + q, 3.36, .24, .085, se, .035) for q in (-.42, .42)]; t_ = txt('ЧЕМПИОН', 0, y - .70, z, .66, mat('#050508', .15, .5), .04, 2.9); t_.data.offset = .035; txt('ЧЕМПИОН', 0, y - .77, z, .66, mat('#ffffff', .10, .9, .12) if flag else mat('#fff6dc', .18, .5, .30), .06, 2.9)
def panel(ax, az, sx, sz, p, c=(1, 1, 1), d=16):   # отражатель вокруг пояса: камера его не видит, золото видит
    from mathutils import Vector as V
    a, b = math.radians(ax), math.radians(az); P_ = V((d * math.sin(a) * math.cos(b), -d * math.cos(a) * math.cos(b), d * math.sin(b))); M = bpy.data.materials.new('p'); M.use_nodes = True; n = M.node_tree.nodes; e = n.new('ShaderNodeEmission'); e.inputs[0].default_value = (*c, 1); e.inputs[1].default_value = p; M.node_tree.links.new(e.outputs[0], n['Material Output'].inputs[0]); bpy.ops.mesh.primitive_plane_add(size=1, location=P_); o = bpy.context.object; o.scale = (sx, sz, 1); o.rotation_euler = (-P_).to_track_quat('Z', 'Y').to_euler(); o.data.materials.append(M); o.visible_camera = False
def svetp():
    for ax, az, sx, sz, p, c in ((0, 52, 9, 5, 5.5, (1, .97, .92)), (-48, 34, 4, 6, 4.0, (1, .95, .86)), (50, 30, 3, 7, 2.6, (.86, .92, 1)), (-62, -6, 2.4, 9, 3.2, (1, 1, 1)), (60, -12, 5, 3, 1.6, (1, .86, .7)), (-34, -40, 6, 2.5, 1.5, (1, .8, .6)), (22, -48, 5, 2, 2.2, (1, .92, .85)), (18, 22, 1.2, 7, 2.6, (1, 1, 1)), (-16, 14, 1.0, 5, 2.0, (1, 1, 1)), (8, -18, 6, .8, 1.4, (1, .95, .9))): panel(ax, az, sx, sz, p * 1.75, c)
    area(0, -14, 5, 9, 900, (1, .97, .93)); area(-10, -9, -4, 6, 420, (1, .93, .85))
def predp(n, f, w, hh, zc, k, el, sm=80): s = start(sm, True, (.05, .05, .07), .6); s.cycles.max_bounces = 7; f(); svetp(); cam(s, w, hh, zc, w * k, el=el); go(s, n)
def tumba():
    B = mat('#101017', .32, .2); W = mat('#cfc4ff', .3, 0, 7); sv = mat('#ffffff', .4, 0, 2.2); O = lambda R, sy: [(R * math.cos(math.pi / 8 + i * math.pi / 4), sy * R * math.sin(math.pi / 8 + i * math.pi / 4)) for i in range(8)]
    def plita8(R, z0, h, M, sy=.72, bev=.05): me = bpy.data.meshes.new('o'); p = O(R, sy); me.from_pydata([(a, b + 1.4, z0) for a, b in p] + [(a, b + 1.4, z0 + h) for a, b in p], [], [list(range(8))[::-1], list(range(8, 16))] + [[i, (i + 1) % 8, 8 + (i + 1) % 8, 8 + i] for i in range(8)]); me.update(); o = bpy.data.objects.new('o', me); bpy.context.collection.objects.link(o); o.data.materials.append(M); m = o.modifiers.new('b', 'BEVEL'); m.width = bev; m.segments = 3; m.limit_method = 'ANGLE'
    plita8(4.05, -.35, .35, B); plita8(4.07, -.62, .10, W, bev=.01); plita8(4.02, -1.0, .40, B); plita8(3.15, -9.5, 8.6, mat('#0b0b11', .3, .2))
    F = -.98
    for d in (-1, 1): [box(d * x, F - .02, -4.6, w, .10, 6.2, W, .05) for x, w in ((2.62, .22), (2.18, .12))]
    for d in (-1, 1): box(d * 1.72, F - .02, -2.4, .06, .08, 1.7, sv, .01)
    box(0, F - .02, -1.56, 3.50, .08, .06, sv, .01); tor(0, F - .04, -4.7, 2.02, .06, sv); cyl(0, F, -4.7, 1.98, .06, mat('#14141c', .35, .2), .02, (math.pi / 2, 0, 0), 96)
    [star(1.62 * math.sin(a), -4.7 + 1.62 * math.cos(a), .15, F - .12, .06, mat('#ffffff', .3, 0, 1.2)) for a in [(-60 + i * 24) * math.pi / 180 for i in range(6)]]
    txt('БОЙ', 0, F - .10, -4.35, 1.05, mat('#ff2a34', .4, 0, 1.4), .04); txt('ГОДА', 0, F - .10, -5.35, 1.12, mat('#ffffff', .4, 0, 1.4), .04, 3.0); poyas8('#e0202c', 1, -.1, 2.52)
def kudri():   # светлые кудри
    import random; rn = random.Random(5); C_ = ('#e8cc86', '#d8b868', '#f2dda0', '#c8a454')
    for i in range(620):
        a = rn.uniform(-2.25, 2.25); R = rn.uniform(1.18, 1.78); x = R * math.sin(a) * 1.02; zz = .55 + R * math.cos(a) * .95; 
        if zz < .72 and abs(x) < 1.15: continue
        if abs(x) < .95 and zz < .86: continue
        r_ = rn.uniform(.075, .14); tor(x, rn.uniform(-.75, .4), zz, r_, r_ * .5, mat(rn.choice(C_), .6), (rn.uniform(.6, 2.5), rn.uniform(0, 3), rn.uniform(0, 3)))
P.update(proba=lambda: predp('proba', lambda: poyas8('#d0121f', 1), 10.2, 5.4, 0, 84, 6, 40), poyasz=lambda: predp('poyasz', lambda: poyas8('#20222c'), 10.2, 5.4, 0, 105, 6, 56), poyasg=lambda: predp('poyasg', lambda: poyas8('#d0121f', 0), 10.2, 5.4, 0, 105, 6, 56), tumba=lambda: predp('tumba', tumba, 9., 16., -2.2, 120, 20, 64), kudri=lambda: predmet('kudri', kudri, 4.4, 4.2, .9, 0))
P.update({k: (lambda k=k, c=c: predmet(k, lambda: boroda2(c), 3.2, 2.6, -.3, 0)) for k, c in dict(b_ryzh='#b0622a', b_temn='#3a2418', b_chern='#17110f', b_rus='#8a6238').items()})
P.update(kozlin=lambda: predmet('kozlin', lambda: kozlin('#17110f'), 3.2, 2.6, -.3, 0), aviator=lambda: predmet('aviator', aviator, 3.2, 1.4, 0, 0), shlyapa=lambda: predmet('shlyapa', shlyapa, 6., 2.6, .75, .35), d_rus=lambda: predmet('d_rus', lambda: dlin('#a87848'), 3.8, 5.8, -.8, 0), d_temn=lambda: predmet('d_temn', lambda: dlin('#2a1c18'), 3.8, 5.8, -.8, 0), ruchnoy=lambda: predmet('ruchnoy', ruchnoy, 1.4, 2.8, -.2, 0))
for n in sys.argv[1:]: P[n]()
