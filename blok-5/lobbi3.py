"""Лобби 3: наш порт снежной ночью, один боец идёт на камеру. python lobbi3.py S|T w|t → out/lb_S_w.png (w широкий, t высокий для телефона)"""
import sys, os; import port as P, boitsy6 as B6
from math import pi
kom, vid = sys.argv[1], sys.argv[2]; W_, H_ = (1920, 1080) if vid == 'w' else (900, 1600); pr = float(os.environ.get('PR', 1)); S_ = kom == 'S'
kam0, svet0, zap, osn, nach, box, mat, kont0 = P.kam, P.svet, P.zap, P.osn, P.nachalo, P.box, P.mat, P.kont
P.osn = lambda s, w, h: osn(s, int(W_ * pr), int(H_ * pr))
P.nachalo = lambda a, k: nach(((58, 92, 150), (14, 22, 52)), .75)   # синяя ночь вместо заката
def sneg():   # снег с натоптанными тёмными местами
    Mt = mat('sneg', (196, 208, 228), .75); N = Mt.node_tree.nodes; L = Mt.node_tree.links; b = N['Principled BSDF']; co = N.new('ShaderNodeTexCoord'); no = N.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = .20; no.inputs['Detail'].default_value = 8; no.inputs['Roughness'].default_value = .62; L.new(co.outputs['Object'], no.inputs['Vector']); k = N.new('ShaderNodeValToRGB'); k.color_ramp.elements[0].position = .40; k.color_ramp.elements[0].color = (.045, .052, .07, 1); k.color_ramp.elements[1].position = .55; k.color_ramp.elements[1].color = (.56, .63, .76, 1); L.new(no.outputs[0], k.inputs[0]); L.new(k.outputs[0], b.inputs['Base Color']); r = N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position = .40; r.color_ramp.elements[0].color = (.16,) * 3 + (1,); r.color_ramp.elements[1].position = .52; r.color_ramp.elements[1].color = (.8,) * 3 + (1,); L.new(no.outputs[0], r.inputs[0]); L.new(r.outputs[0], b.inputs['Roughness']); m = N.new('ShaderNodeTexNoise'); m.inputs['Scale'].default_value = 3.2; m.inputs['Detail'].default_value = 7; L.new(co.outputs['Object'], m.inputs['Vector']); bu = N.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = .5; bu.inputs['Distance'].default_value = .12; L.new(m.outputs[0], bu.inputs['Height']); L.new(bu.outputs[0], b.inputs['Normal']); return Mt
P.luzhi = sneg
SH = lambda: mat('shapka', (214, 224, 240), .8)
def kont(x, y, z, c, rz=0, l=5.4): kont0(x, y, z, c, rz, l); box(SH(), x, y, z + 2.68, l, 2.5, .14, bev=.12, rot=(0, 0, rz))
P.kont = kont
def svet(p, t, e, r, c): svet0(p, t, e * (.55 if e > 3000 else 1), r, c)
P.svet = svet
def boec(*a):
    box(SH(), 25, 26, 18.7, 10.5, 12.5, .25, bev=.2)
    for x, y, z, a_ in ((8.6, 9, 1.9, .3), (10.8, 10.6, 1.9, -.2), (9.4, 9.9, 3.72, .6)): box(SH(), x, y, z, .97, .97, .10, bev=.08, rot=(0, 0, a_))
    r = B6.boets6('ko' if S_ else 'ja', (0, 0, 0), .10 if S_ else -.10, S_)
    import bpy; r = r or [o for o in bpy.data.objects if o.parent is None and o.type == 'EMPTY' and tuple(round(v, 3) for v in o.location) == (0, 0, 0)][-1]
    for o in r.children:   # шаг: одна нога вперёд, другая назад
        if abs(o.location.z - 2.3) < .01 and abs(abs(o.location.x) - .5) < .01: o.rotation_euler = (.36, 0, .05) if o.location.x < 0 else (-.34, 0, -.05)
    r.location.z = -.10
    svet0((-4.5, -9, 7), (0, 0, 3.2), 1000, 1.6, (.86, .92, 1)); svet0((5.5, 5, 8), (0, 0, 4), 1900, 1.1, (1, .62, .32)); svet0((-6, 5, 8), (0, 0, 4), 1900, 1.1, (.34, .60, 1))
P.agent = boec
def kam(c, *a, **k):
    if vid == 'w': kam0(c, (-.45, -12.2, 2.0), (0, 0, 3.05), foc=12.2, lens=41, f=1.6)
    else: kam0(c, (-.4, -14, 2.1), (0, 0, 3.0), foc=14, lens=47, f=1.8); c.data.shift_y = -.13
P.kam = kam; P.zap = lambda s, n: zap(s, f'lb_{kom}_{vid}'); P.main()
