"""«Вспышка», серия 1, начало: комната от первого лица. Запуск из ../boss-1 (там текстуры фигурок): python ../vspyshka-1/komnata.py ЧТО …
otr — отражение в зеркале; den, maska — дневной снимок и форма вырезанного человека (потом python snimok.py); uliki — кадры со вспышкой; a 0,40 | c 0,10 — кадры с руками (без номеров — весь план, k/n — часть)"""
import sys, os, math, time; sys.path[:0] = [os.path.abspath('../slova-1'), os.path.abspath('../press-5'), os.path.abspath('../boss-1')]
import mir as M; from mir import *; import r15 as Q; import bpy
OUT = os.path.abspath('../vspyshka-1/out'); sin, cos = math.sin, math.cos; LENS = 28; TH = 18 / LENS; TW = TH * 9 / 16; CAM = (0, -9, 4.7); TO = (0, 2, 4.0); FPS = 24
b0 = Q.blok
def komn(den):
    s, c = nachalo(((255, 236, 205), (190, 215, 245)) if den else ((16, 20, 44), (8, 10, 26)), .55 if den else .35); kam(c, CAM, TO, lens=LENS, f=.9)
    y = s.cycles; y.max_bounces = 3; y.diffuse_bounces = 2; y.glossy_bounces = 2; y.transmission_bounces = 1; y.transparent_max_bounces = 4; y.caustics_reflective = y.caustics_refractive = False; y.denoising_quality = 'BALANCED'; y.denoising_prefilter = 'FAST'; y.use_light_tree = False; y.adaptive_threshold = .08; y.adaptive_min_samples = 4
    st = mat('sten', (92, 138, 132), .85, bump=5); box(st, 0, 4.2, 5.5, 6, .2, 6, bev=0); [box(st, d * 5, -2, 5.5, .2, 7, 6, bev=0) for d in (-1, 1)]; box(mat('pot', (232, 226, 210), .9), 0, -2, 11.2, 6, 7, .2, bev=0)
    for i in range(14): box(mat(f'pol{i % 3}', ((150, 96, 60), (134, 84, 52), (162, 106, 68))[i % 3], .45), -5 + i * .78, -2, -.1, .375, 7, .1, bev=.02)
    box(mat('plin', (238, 230, 214), .5), 0, 3.9, .32, 6, .1, .32, bev=.05); [box(mat('pan', (78, 120, 116), .8), -4.4 + i * 1.5, 3.98, 1.9, .62, .05, 1.0, bev=.05) for i in range(7)]
    put(sq(3.1, 2.3, .07, .3, .9), mat('kov', (206, 92, 62), .95, bump=18), (-.3, .6, .05)); put(sq(2.6, 1.85, .075, .3, .9), mat('kov2', (240, 204, 150), .95, bump=18), (-.3, .6, .06))
    K = mat('kres', (226, 158, 56), .8, bump=12); K2 = mat('kres2', (196, 126, 40), .85, bump=12); x = -.75; kr = pus(None, (x, 2.1, 0))   # кресло
    put(sq(1.45, 1.05, .55, .35, .35), K, (0, 0, 1.0), par=kr); put(sq(1.05, .95, .26, .5, .4), K2, (0, -.12, 1.62), par=kr); put(sq(1.35, .38, 1.55, .4, .35), K, (0, .95, 2.75), (-.10, 0, 0), par=kr); [put(sq(.32, 1.05, .78, .5, .5), K, (d * 1.42, -.05, 1.65), par=kr) for d in (-1, 1)]; [box(mat('nozh', (90, 54, 34), .5), a * 1.1, b * .8, .25, .1, .1, .25, par=kr) for a in (-1, 1) for b in (-1, 1)]
    # зеркало
    zx, zz = 1.95, 6.5; box(mat('ramz', (206, 160, 74), .35, .6), zx, 3.95, zz, 1.12, .10, 1.52, bev=.08)
    if den:
        kartina('otr', f'{OUT}/otr.png', zx, 3.83, zz, .94, 1.34)
    else: box(mat('zern', (120, 140, 160), .06, 1.), zx, 3.84, zz, .94, .01, 1.34, bev=0)
    # окно
    ox, oz = -2.75, 7.0; box(mat('okn', (220, 240, 255) if den else (60, 90, 170), .6, e=2.2 if den else .9), ox, 3.96, oz, 1.15, .05, 1.6, bev=0); W = mat('okr', (245, 240, 230), .5); [box(W, ox + a, 3.88 - .03 * (q > r_), oz + b, q, .10, r_) for a, b, q, r_ in ((-1.2, 0, .1, 1.75), (1.2, 0, .1, 1.75), (0, 0, .06, 1.65), (0, 1.7, 1.3, .1), (0, -1.7, 1.4, .12), (0, .3, 1.15, .05))]
    # торшер
    T = mat('tor', (60, 54, 58), .4, .6); tp = pus(None, (-3.25, 2.4, 0)); put(sq(.5, .5, .08, .5, 1), T, par=tp, loc=(0, 0, .1)); box(T, 0, 0, 2.3, .05, .05, 2.2, par=tp); ab = put(sq(.75, .75, .52, .3, 1, lambda x, y, z: (x * (1 - .35 * z), y * (1 - .35 * z), z)), mat('abz', (255, 226, 170), .8, e=2. if den else 0), (0, 0, 4.7), par=tp)
    if not den: tp.rotation_euler = (1.47, 0, .39); tp.location = (-3.7, 2.7, .42)
    # столик и чашка
    D = mat('stl', (120, 74, 46), .4); put(sq(.95, .95, .09, .4, 1), D, (2.5, 1.2, 1.9)); put(sq(.12, .12, .95, .5, 1), D, (2.5, 1.2, .95)); put(sq(.6, .6, .08, .5, 1), D, (2.5, 1.2, .08)); ch = mat('chsh', (244, 246, 250), .25)
    cup = pus(None, (2.3, .9, 2.24)); put(sq(.26, .26, .24, .3, 1), ch, par=cup); put(sq(.19, .19, .02, .5, 1), mat('kofe', (70, 38, 20), .1), (0, 0, .235), par=cup); put(sq(.42, .42, .03, .5, 1), ch, (0, 0, -.25), par=cup); bpy.ops.mesh.primitive_torus_add(major_radius=.15, minor_radius=.04); o = bpy.context.object; o.data.materials.append(ch); o.parent = cup; o.location = (-.30, 0, 0); o.rotation_euler = (pi / 2, 0, 0)
    for i, (q, h) in enumerate((((210, 74, 60), .95), ((62, 110, 170), 1.1), ((236, 190, 80), .85), ((90, 150, 100), 1.0))): box(mat(f'kn{i}', q, .6), 2.75 + i * .2, 1.65, 2.0 + h * .42, .085, .3, h * .42, bev=.02)
    if den: svet((-5, -6, 10), (0, 3, 2), 900, 4, (1, .90, .74)); svet((3, -7, 9), (0, 3, 3), 420, 4, (1, .96, .9)); svet((-3.2, 2.2, 5.6), (-2, 2, 0), 60, .5, (1, .8, .5))
    else:
        svet((-2.75, 3.4, 7), (0, -3, 0), 60, 2, (.35, .5, 1)); l = bpy.data.lights.new('fn', 'SPOT'); l.energy = 1050; l.spot_size = .62; l.spot_blend = .75; l.shadow_soft_size = .10; l.color = (.72, .84, 1); f = bpy.data.objects.new('fn', l); bpy.context.collection.objects.link(f); f.parent = c; f.location = (.55, -.9, -3.0); s['fn'] = 1; komn.fn = f
        for n, (a, b) in enumerate(((.75, .2), (3.35, .1), (-.75, -1.2))): metka(n + 1, a, b)
    return s, c
def kartina(k, f, x, y, z, a, c):
    Mt = mat(k); N = Mt.node_tree.nodes; L = Mt.node_tree.links; t = N.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(f, check_existing=True); b = N['Principled BSDF']; b.inputs['Base Color'].default_value = (0, 0, 0, 1); b.inputs['Roughness'].default_value = .3; L.new(t.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = 1.9; me = bpy.data.meshes.new('q'); me.from_pydata([(-a, 0, -c), (a, 0, -c), (a, 0, c), (-a, 0, c)], [], [(0, 1, 2, 3)]); u = me.uv_layers.new(); [setattr(u.data[i], 'uv', q) for i, q in enumerate(((0, 0), (1, 0), (1, 1), (0, 1)))]; return put(me, Mt, (x, y, z))
def otr():   # что отражается: рука с фотоаппаратом и кольцом, тёмный силуэт без лица
    s, c = nachalo(((120, 92, 64), (60, 46, 40)), .35); s.cycles.samples = 20; s.render.resolution_x, s.render.resolution_y = 940, 1340; kam(c, (0, -4.2, 0), (0, 0, 0), foc=3.60, lens=52, f=.22); box(mat('zs', (150, 112, 74), .9), 0, 4, 0, 6, .1, 6, bev=0); box(mat('dv', (84, 52, 36), .7), -1.3, 3.8, -1, .9, .1, 2.6); ruka(-.1, .05); P = mat('plsh', (46, 26, 58), .9, bump=12)
    put(sq(1.05, .5, 1.5, .5, .8), P, (.35, 2.0, -1.75)); put(sq(.52, .5, .62, .7, 1), P, (.25, 2.0, .42)); put(sq(.36, .2, .45, .8, 1), mat('pust', (8, 6, 12), 1), (.25, 1.62, .36)); svet((-2, -3, 2.5), (0, 0, 0), 130, 1.2, (1, .86, .66)); svet((2.5, 1, 2), (0, 2, 0), 60, 1, (.6, .5, 1)); ren(s, 'otr.png', False)
def metka(n, x, y, z=0):   # жёлтая табличка-номер
    p = pus(None, (x, y, z)); G = mat('met', (255, 214, 30), .5); box(G, 0, 0, .36, .30, .03, .36, par=p, rot=(-.22, 0, 0), bev=.02); box(G, 0, .18, .36, .30, .03, .36, par=p, rot=(.22, 0, 0), bev=.02); tekst(str(n), .52, mat('metn', (20, 20, 24), .6), p, (0, -.05, .36), .01, (pi / 2 - .22, 0, 0))
def palcy(P, k, n=4, L=.13, w=.042, z=0.):   # пальцы блоками
    return [b0(P, 0, (i - 1.5) * w * 2.15, z, L, w, w, k, .014) for i in range(n)]
def ruka(zx, zz):   # в зеркале: рукав, кисть, старый фотоаппарат, кольцо
    p = pus(None, (zx, -.4, zz)); B = mat('kam', (34, 34, 40), .4); box(B, 0, 0, 0, .46, .12, .30, par=p, bev=.05); box(mat('kamv', (190, 192, 198), .3, .7), 0, 0, .33, .44, .11, .07, par=p, bev=.03); put(sq(.21, .12, .21, .35, 1), mat('obv', (20, 20, 24), .3), (-.06, -.14, 0), (0, 0, 0), par=p); put(sq(.15, .03, .15, .5, 1), mat('obs', (70, 110, 190), .05), (-.06, -.265, 0), par=p); box(mat('vsp', (255, 255, 250), .4, e=1.2), .30, -.12, .20, .09, .02, .06, par=p, bev=.01)
    S = mat('kzh', (214, 160, 124), .55); R_ = mat('ruk', (70, 36, 86), .8, bump=14)
    for i in range(4): b0(S, .44, -.16, .17 - i * .125, .17, .055, .052, p, .018)
    b0(S, .64, -.06, -.02, .13, .13, .27, p, .04); b0(S, .33, .0, .44, .16, .06, .055, p, .018); a = pus(p, (.78, .0, -.32)); a.rotation_euler = (0, -.22, 0); b0(R_, 0, 0, -1.0, .22, .2, 1.1, a, .05); b0(mat('man', (110, 62, 130), .8), 0, 0, .08, .24, .22, .07, a, .03)
    b0(mat('kol', (255, 196, 60), .25, .8, e=.12), .47, -.16, .045, .034, .072, .066, p, .012); b0(mat('kamn', (20, 200, 110), .08, e=.35), .47, -.245, .045, .036, .03, .042, p, .014)   # кольцо и гранёный камень
    return p
def chel():   # хозяин квартиры: от него нужна только форма
    W = mat('dyr', (255, 255, 255), 1, e=1.); m0 = Q.R15('zh', tx='tim', dz='dzhch', vol=None, r=.86); m0.poza((-.75, .02, -.75), (-.75, .02, -.75), g=(0, 0, .1), nL=(-1.5, 1.45), nR=(-1.5, 1.45), loc=(-.75, 1.55, .32), rz=0); R = []
    def w(o): R.append(o); [w(q) for q in o.children]
    w(m0.root)
    for o in R:
        if o.type == 'MESH': o.data.materials.clear(); o.data.materials.append(W)
    return R
def ren(s, p, j=True): s.render.image_settings.file_format = 'JPEG' if j else 'PNG'; s.render.image_settings.color_mode = 'RGBA' if s.render.film_transparent and not j else 'RGB'; s.render.image_settings.quality = 95; s.render.filepath = f'{OUT}/{p}'; bpy.ops.render.render(write_still=True)
def den():
    s, c = komn(1); c.data.dof.use_dof = False; s.cycles.samples = 14; s.render.resolution_x, s.render.resolution_y = 1080, 1920; ren(s, 'den.png', False)
def maska():   # только форма хозяина, белым по чёрному
    s, c = komn(1); c.data.dof.use_dof = False; s.render.resolution_x, s.render.resolution_y = 1080, 1920; K = set(chel()); [setattr(o, 'hide_render', True) for o in bpy.data.objects if o not in K and o.type in ('MESH', 'FONT', 'LIGHT')]; s.world.node_tree.nodes['Background'].inputs[1].default_value = 0; s.cycles.samples = 8; ren(s, 'maska.png', False)
def uliki(spis='123'):   # три снимка: фонарь (n) и вспышка (v)
    s, c = komn(0); s.cycles.samples = 12; s.render.resolution_x, s.render.resolution_y = 810, 1440; fn = komn.fn; l = bpy.data.lights.new('vs', 'POINT'); l.shadow_soft_size = .12; v = bpy.data.objects.new('vs', l); bpy.context.collection.objects.link(v); v.parent = c; v.location = (.35, .55, 0)
    for n, p, to, f, e in ((1, (-.2, -5.2, 4.6), (-.55, 2, 2.3), .7, 3300), (2, (1.3, -1.9, 3.7), (2.35, 1.0, 2.15), .25, 620), (3, (-.6, -6.2, 3.3), (-1.75, -1.2, .75), .6, 2200)):
        if str(n) not in spis: continue
        kam(c, p, to, lens=LENS, f=f); fn.location = (.3, -.5, 0); l.energy = 0; fn.data.energy = e * .55; ren(s, f'u{n}n.jpg'); l.energy = e; fn.data.energy = 0; ren(s, f'u{n}v.jpg'); print('улика', n, flush=True)
def snimok(c):   # фото в руках; всё в координатах камеры
    r = pus(c, (0, 0, 0)); d = 2.2; a, b = .60, .84; cy = .17; im = mat('snim'); N = im.node_tree.nodes; L = im.node_tree.links; N.clear(); o = N.new('ShaderNodeOutputMaterial'); t = N.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(f'{OUT}/snimok.png'); e = N.new('ShaderNodeEmission'); g = N.new('ShaderNodeBsdfGlossy'); g.inputs['Roughness'].default_value = .25; m1 = N.new('ShaderNodeMixShader'); m1.inputs[0].default_value = .05; tr = N.new('ShaderNodeBsdfTransparent'); m2 = N.new('ShaderNodeMixShader'); e.inputs[1].default_value = .92
    L.new(t.outputs[0], e.inputs[0]); L.new(e.outputs[0], m1.inputs[1]); L.new(g.outputs[0], m1.inputs[2]); L.new(t.outputs[1], m2.inputs[0]); L.new(tr.outputs[0], m2.inputs[1]); L.new(m1.outputs[0], m2.inputs[2]); L.new(m2.outputs[0], o.inputs[0]); p = pus(r, (0, cy, -d)); NN = 12; vs = []; uv = []
    for j in range(NN + 1):
        for i in range(NN + 1): u, v = i / NN, j / NN; vs.append(((u * 2 - 1) * a, (v * 2 - 1) * b, .03 * sin(u * 3.1) * (1 - v))); uv.append((.5 + (u * 2 - 1) * a / (2 * d * TW), .5 + (cy + (v * 2 - 1) * b) / (2 * d * TH)))
    fa = [(j * (NN + 1) + i, j * (NN + 1) + i + 1, (j + 1) * (NN + 1) + i + 1, (j + 1) * (NN + 1) + i) for j in range(NN) for i in range(NN)]; me = bpy.data.meshes.new('f'); me.from_pydata(vs, [], fa); q = me.uv_layers.new(); [setattr(q.data[k], 'uv', uv[l.vertex_index]) for k, l in enumerate(me.loops)]; put(me, im, par=p)
    G = mat('perch', (255, 122, 30), .55, bump=16); K = mat('kurt', (38, 52, 84), .75, bump=10); K3 = mat('manzh', (236, 232, 220), .6)
    for s_ in (-1, 1):
        h = pus(p, (s_ * .60, -.52, 0)); h.rotation_euler = (0, 0, s_ * .18); b0(G, s_ * .10, -.05, -.07, .085, .165, .06, h, .03)
        for i in range(4): b0(G, -s_ * .03, .09 - i * .085, -.05, .11, .037, .035, h, .013)
        th = pus(h, (-s_ * .02, -.04, .05)); th.rotation_euler = (0, 0, -s_ * .55); b0(G, s_ * .03, 0, 0, .095, .055, .042, th, .024); b0(G, s_ * .13, -.03, -.02, .07, .08, .06, h, .03); w = pus(h, (s_ * .12, -.25, -.04)); w.rotation_euler = (-.75, 0, s_ * .25); b0(K3, 0, 0, 0, .125, .045, .11, w, .02); b0(K, 0, -.55, 0, .155, .52, .14, w, .04)
    l = bpy.data.lights.new('hl', 'AREA'); l.energy = 5; l.size = .8; l.color = (1, .92, .8); o = bpy.data.objects.new('hl', l); bpy.context.collection.objects.link(o); o.parent = c; o.location = (-.7, .9, -.9); o.rotation_euler = (V((0, -.4, -2.2)) - V((-.7, .9, -.9))).to_track_quat('-Z', 'Y').to_euler(); return p
# ================= вторая часть: большие картинки и слои, движение — при монтаже (seria.py)
def belym(R):   # всё лишнее спрятать, оставить белую форму
    W = mat('dyr', (255, 255, 255), 1, e=1.); K = set(R)
    for o in R:
        if o.type == 'MESH': o.data.materials.clear(); o.data.materials.append(W)
    [setattr(o, 'hide_render', True) for o in bpy.data.objects if o not in K and o.type in ('MESH', 'FONT', 'LIGHT')]; bpy.context.scene.world.node_tree.nodes['Background'].inputs[1].default_value = 0
def vse(o): return [o] + [q for c in o.children for q in vse(c)]
def razm(s, x, y, sm=10): s.render.resolution_x, s.render.resolution_y = x, y; s.cycles.samples = sm
def svetlo(c, e): l = bpy.data.lights.new('sv', 'POINT'); l.energy = e; l.shadow_soft_size = .25; l.color = (.86, .93, 1); o = bpy.data.objects.new('sv', l); bpy.context.collection.objects.link(o); o.parent = c; o.location = (.5, .5, 0); komn.fn.data.energy = 0; return o
def plast(k, f, a, b, par, loc=(0, 0, 0)):   # лист с картинкой, прозрачность из картинки
    Mt = mat(k); N = Mt.node_tree.nodes; L = Mt.node_tree.links; N.clear(); o = N.new('ShaderNodeOutputMaterial'); t = N.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(f, check_existing=True); e = N.new('ShaderNodeEmission'); e.inputs[1].default_value = .9; tr = N.new('ShaderNodeBsdfTransparent'); m = N.new('ShaderNodeMixShader'); L.new(t.outputs[0], e.inputs[0]); L.new(t.outputs[1], m.inputs[0]); L.new(tr.outputs[0], m.inputs[1]); L.new(e.outputs[0], m.inputs[2]); L.new(m.outputs[0], o.inputs[0])
    me = bpy.data.meshes.new('q'); me.from_pydata([(-a, -b, 0), (a, -b, 0), (a, b, 0), (-a, b, 0)], [], [(0, 1, 2, 3)]); u = me.uv_layers.new(); [setattr(u.data[i], 'uv', q) for i, q in enumerate(((0, 0), (1, 0), (1, 1), (0, 1)))]; return put(me, Mt, loc, par=par)
def dver():   # дверь с цепочкой на правой стене
    s, c = komn(0); razm(s, 810, 1440); D = mat('dvr', (150, 86, 54), .5); Z = mat('zol', (226, 176, 70), .3, .8); W = mat('nal', (238, 230, 214), .5); box(W, 4.74, -.2, 3.9, .08, 1.75, 4.1, bev=.05); box(D, 4.66, -.2, 3.7, .08, 1.45, 3.7, bev=.05); [box(mat('fil', (128, 72, 44), .5), 4.57, -.2 + d * .68, z, .03, .48, h, bev=.03) for d in (-1, 1) for z, h in ((1.8, 1.2), (5.2, 1.5))]
    box(Z, 4.55, .95, 3.5, .04, .14, .34, bev=.02); put(sq(.16, .16, .16, 1, 1), Z, (4.36, .95, 3.62)); box(Z, 4.55, .70, 4.95, .04, .42, .09, bev=.02); box(Z, 4.58, 1.45, 4.95, .05, .12, .16, bev=.02); [put(sq(.055, .085, .035, .5, 1), Z, (4.44, .72 + i * .105, 4.93 - .22 * sin(i / 7 * pi)), (0, .9 * (i % 2), 0)) for i in range(8)]
    kam(c, (.6, -2.6, 4.9), (4.6, .55, 4.25), lens=30, f=2); svetlo(c, 900); ren(s, 'dver.jpg')
def okno():
    s, c = komn(0); razm(s, 810, 1440); Z = mat('zol', (226, 176, 70), .3, .8); box(Z, -2.75, 3.72, 6.75, .12, .06, .22, bev=.03); box(Z, -2.58, 3.64, 6.82, .30, .05, .07, bev=.03); kam(c, (-1.7, -1.6, 6.2), (-2.7, 4, 6.85), lens=34, f=2); svetlo(c, 800); ren(s, 'okno.jpg')
def pol():   # под креслом лежит вырезанный человек
    s, c = komn(0); razm(s, 810, 1440, 12); p = pus(None, (-.72, .62, .20)); p.rotation_euler = (.10, .06, .35); plast('obr', f'{OUT}/chel.png', .50, .66, p); kam(c, (-.35, -3.0, 1.9), (-.72, 1.2, .55), lens=30, f=1.2); svetlo(c, 300); ren(s, 'pol.jpg')
def plat(): s, c = komn(0); razm(s, 810, 1440); kam(c, CAM, TO, lens=LENS, f=.3); svetlo(c, 1300); ren(s, 'plat.jpg')
def noch(): s, c = komn(0); razm(s, 810, 1440, 12); kam(c, CAM, TO, lens=LENS, f=.9); komn.fn.data.energy = 0; svet((-2.75, 3.4, 7), (0, -3, 0), 260, 2, (.35, .5, 1)); ren(s, 'noch.jpg')
def ten():   # кто-то в дверном проёме за спиной: силуэт и кольцо
    s, c = komn(0); razm(s, 810, 1440, 14); komn.fn.data.energy = 0; box(mat('sten'), -3.6, -8.6, 5.5, 2.1, .2, 6, bev=0); box(mat('sten'), 3.6, -8.6, 5.5, 2.1, .2, 6, bev=0); box(mat('sten'), 0, -8.6, 9.6, 1.6, .2, 2, bev=0); P = mat('plsh', (46, 26, 58), .9, bump=12); put(sq(1.0, .5, 2.6, .5, .8), P, (.1, -9.6, 2.6)); put(sq(.56, .55, .66, .7, 1), P, (.1, -9.6, 5.6)); put(sq(.38, .2, .48, .8, 1), mat('pust', (6, 5, 10), 1), (.1, -9.12, 5.55))
    p = ruka(0, 0); p.location = (-.15, -8.75, 4.5); p.rotation_euler = (0, 0, pi); svet((.2, -13, 7), (0, -9, 4), 900, 2, (.45, .4, 1)); svet((-2, -3, 6), (0, -9, 4), 130, 1, (.6, .5, 1)); kam(c, (0, -1.4, 4.6), (0, -9, 4.5), lens=30, f=1.5); ren(s, 'ten.jpg')
def ya_(s, c):   # я со спины: синяя куртка, оранжевые перчатки
    q = Q.R15('ya', koz=(255, 122, 30), kof=(38, 52, 84), tx='tim', dz='dzhch', sht=(40, 44, 58), obu=(24, 24, 30), vol='ezh', volc=(60, 42, 34)); q.poza((-1.15, -.05, -.45), (-1.15, -.05, -.45), loc=(.1, -2.4, .05), rz=pi); q.g.rotation_euler = (.15, 0, 0); put(sq(.67, .67, .30, .26, 1.), mat('sheya', (236, 184, 150), .6), (0, 0, -.33), par=q.H); razm(s, 900, 900); kam(c, (.9, -9.9, 5.6), (.0, 0, 3.5), lens=26, f=3); c.data.sensor_fit = 'VERTICAL'; svetlo(c, 1500); return q
def ya(): s, c = komn(0); ya_(s, c); ren(s, 'ya.jpg')
def yam(): s, c = komn(0); q = ya_(s, c); belym(vse(q.root)); s.cycles.samples = 4; ren(s, 'yam.png', False)
def chel0():   # хозяин квартиры днём, на прозрачном
    s, c = komn(1); c.data.dof.use_dof = False; razm(s, 1080, 1920); R = set(vse(hoz().root)); [setattr(o, 'hide_render', True) for o in bpy.data.objects if o not in R and o.type in ('MESH', 'FONT')]; s.render.film_transparent = True; s.render.image_settings.color_mode = 'RGBA'; ren(s, 'chel0.png', False)
def hoz(): q = Q.R15('zh', koz=(240, 190, 150), kof=(176, 62, 70), tx='det1', dz='dzhch', sht=(60, 64, 90), vol=None, r=.86); q.poza((-.75, .02, -.75), (-.75, .02, -.75), g=(0, 0, .1), nL=(-1.5, 1.45), nR=(-1.5, 1.45), loc=(-.75, 1.55, .32), rz=0); return q
def perch(p, x, y):   # две руки в перчатках по краям листа
    G = mat('perch', (255, 122, 30), .55, bump=16); K = mat('kurt', (38, 52, 84), .75, bump=10); K3 = mat('manzh', (236, 232, 220), .6)
    for s_ in (-1, 1):
        h = pus(p, (s_ * x, y, 0)); h.rotation_euler = (0, 0, s_ * .18); b0(G, s_ * .10, -.05, -.07, .085, .165, .06, h, .03); [b0(G, -s_ * .03, .09 - i * .085, -.05, .11, .037, .035, h, .013) for i in range(4)]; th = pus(h, (-s_ * .02, -.04, .05)); th.rotation_euler = (0, 0, -s_ * .55); b0(G, s_ * .03, 0, 0, .095, .055, .042, th, .024); b0(G, s_ * .13, -.03, -.02, .07, .08, .06, h, .03); w = pus(h, (s_ * .12, -.25, -.04)); w.rotation_euler = (-.75, 0, s_ * .25); b0(K3, 0, 0, 0, .125, .045, .11, w, .02); b0(K, 0, -.75, 0, .155, .72, .14, w, .04)
def sloy(imya, f):
    s, c = nachalo(((40, 48, 70), (30, 36, 60)), .5); kam(c, (0, 0, 0), (0, 1, 0), foc=2.2, lens=LENS, f=20); razm(s, 1080, 1920, 14); s.render.film_transparent = True; s.render.image_settings.color_mode = 'RGBA'; p = pus(c, (0, .17, -2.2)); l = svet((0, 0, 0), (0, 1, 0), 9, .8, (1, .95, .88)); l.parent = c; l.location = (-.7, 1.0, -.7); l.rotation_euler = (V((0, -.3, -2.2)) - V((-.7, 1., -.7))).to_track_quat('-Z', 'Y').to_euler(); f(p); ren(s, imya, False)
def obor(): sloy('l_obor.png', lambda p: (plast('ob', f'{OUT}/oborot.png', .60, .84, p), perch(p, .60, -.52)))
def obrez(): sloy('l_obrez.png', lambda p: (plast('obr', f'{OUT}/chel.png', .56, .74, p), perch(p, .44, -.56)))
def ekran():   # мой фотоаппарат: экран зелёный, картинку вставляем при монтаже
    def f(p): B = mat('kor', (44, 46, 54), .45); box(B, 0, 0, -.10, .68, .66, .08, par=p, bev=.06); box(mat('kor2', (255, 122, 30), .5), 0, .69, -.10, .20, .05, .06, par=p, bev=.02); box(mat('ekr', (0, 255, 0), 1, e=1.), 0, .06, -.015, .54, .54, .01, par=p, bev=0); [put(sq(.045, .045, .03, .6, 1), mat('kno', (190, 194, 204), .4), (x, -.57, -.01), par=p) for x in (-.18, 0, .18)]; perch(p, .66, -.40)
    sloy('l_ekran.png', f)
DL = dict(a=3.8, c=.5)
def plan(n, fr):
    s, c = komn(0); p = snimok(c); s.cycles.samples = SM; s.render.resolution_x, s.render.resolution_y = RX, RY; b = V(p.location); bs = lambda u, k: sin(u * 1.7 + k) * .6 + sin(u * 3.1 + k * 2) * .4
    for i in fr:
        t = i / FPS; kam(c, V(CAM) + V((.05 * bs(t, 0), 0, .05 * bs(t, 2))), V(TO) + V((.10 * bs(t, 4), 0, .09 * bs(t, 1))), foc=2.25, lens=LENS, f=6.0)
        if n == 'a': q = 1 - spr(t + .12, 1.5, .55); w = ss(3.32, 3.8, t); p.location = b + V((.05 * q + .012 * bs(t, 5), -.25 * q + .012 * bs(t, 3) - 1.9 * w * w, 0)); p.rotation_euler = (-.5 * w, 0, .10 * q + .012 * bs(t, 7)); komn.fn.rotation_euler = (.04 * sin(t * 1.9) + .05, .10 * sin(t * 1.3 + .5), 0)
        else: q = 1 - ss(0, .46, t); kam(c, CAM, TO, foc=2.25, lens=LENS, f=6.0); p.location = b + V((0, -1.7 * q * q, 0)); p.rotation_euler = (-.4 * q, 0, .05 * q); komn.fn.rotation_euler = (.05, .1, 0)
        t0 = time.time(); ren(s, f'fr/{n}{i:03d}.jpg'); i % 10 or print(n, i, round(time.time() - t0, 1), flush=True)
if __name__ == '__main__':
    os.makedirs(f'{OUT}/fr', exist_ok=True); w = sys.argv[1]
    if w in DL: x = sys.argv[2] if len(sys.argv) > 2 else '0/1'; N_ = [i for i in range(round(DL[w] * FPS)) if not os.path.exists(f'{OUT}/fr/{w}{i:03d}.jpg')]; plan(w, N_[int(x.split('/')[0])::int(x.split('/')[1])] if '/' in x else [int(v) for v in x.split(',')])
    else: [(globals()[x](), print(x, 'готово', flush=True)) for x in sys.argv[1:]]
