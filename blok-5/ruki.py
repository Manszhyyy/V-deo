"""Руки от первого лица: толстые блочные, ткань, швы, перчатки. python ruki.py <папка> S|T → ruki_S.json + ruki_S_{c,o,n}.png; python ruki.py kadr — проба"""
import os, sys, json, math; os.environ['LOW'] = '1'; import zapech_bib as Z, real as R, bpy, numpy as np; from real import *; from mathutils import Matrix, Vector as V
def tkan(n, c, zern=70, sk=.9, ro=.86, kind='tk'):
    if n in MT: return MT[n]
    u = U(n); c = lin(c); d = lambda k: tuple(min(1, v * k) for v in c[:3]) + (1,); a = u.noi(3, 7); w1 = u.N.new('ShaderNodeTexWave'); w1.inputs['Scale'].default_value = zern; u.L.new(u.mp((1, 1, 0)), w1.inputs['Vector']); w2 = u.N.new('ShaderNodeTexWave'); w2.inputs['Scale'].default_value = zern; u.L.new(u.mp((0, 1, 1)), w2.inputs['Vector']); we = u.ma('MULTIPLY', w1.outputs[1], w2.outputs[1]); sb = u.noi(2.6, 3, 1.4, u.mp((2.2, 1, 1))); sb2 = u.noi(7, 3, 1.2, u.mp((1.6, 1, 1))); C_ = u.mix(u.st(a, .28, .72), d(.70), d(1.25)); C_ = u.mix(u.st(sb, .60, .42, 0, .38), C_, d(.42)); C_ = u.mix(u.ma('MULTIPLY', we, .22), C_, d(1.7)); gr = u.ma('MULTIPLY', u.st(u.ao(.12), .80, .35), .75); kr = u.ma('MULTIPLY', u.kray(.03, .99, .84), u.st(u.noi(16, 8), .42, .62)); C_ = u.mix(u.ma('MULTIPLY', kr, .55), C_, d(2.2)); C_ = u.mix(gr, C_, d(.16)); u.s_(u.b.inputs['Base Color'], C_); u.s_(u.b.inputs['Roughness'], u.st(u.noi(8, 6), .3, .7, ro - .08, min(1, ro + .08)))
    q = None
    for h, k, ds in ((sb, sk, .07), (sb2, sk * .6, .03), (we, .5, .004)):
        b = u.N.new('ShaderNodeBump'); b.inputs['Strength'].default_value = k; b.inputs['Distance'].default_value = ds; u.L.new(h, b.inputs['Height'])
        if q: u.L.new(q, b.inputs['Normal'])
        else: bv = u.N.new('ShaderNodeBevel'); bv.samples = 4; bv.inputs['Radius'].default_value = .02; u.L.new(bv.outputs[0], b.inputs['Normal'])
        q = b.outputs[0]
    u.L.new(q, u.b.inputs['Normal']); MT[n] = u.M; return u.M
def kozha(n, c):
    if n in MT: return MT[n]
    u = U(n); c = lin(c); d = lambda k: tuple(min(1, v * k) for v in c[:3]) + (1,); C_ = u.mix(u.st(u.noi(3, 6), .3, .7), d(.80), d(1.12)); C_ = u.mix(u.ma('MULTIPLY', u.st(u.noi(9, 7), .55, .72), .25), C_, (c[0] * .9, c[1] * .55, c[2] * .5, 1)); C_ = u.mix(u.ma('MULTIPLY', u.st(u.ao(.10), .82, .40), .6), C_, d(.38)); u.s_(u.b.inputs['Base Color'], C_); u.s_(u.b.inputs['Roughness'], u.st(u.noi(20, 6), .3, .7, .48, .66)); u.nor((u.noi(70, 5), .25), (u.noi(14, 4), .18)); MT[n] = u.M; return u.M
def mat_(k):
    if k == 'S': MT['r_ruk'] = tkan('r_ruk', (36, 48, 78)); MT['r_per'] = tkan('r_per', (30, 31, 35), 95, .55, .78); MT['r_nak'] = tkan('r_nak', (18, 18, 20), 30, .12, .58); MT['r_rem'] = tkan('r_rem', (52, 56, 64), 120, .15, .8); MT['r_pal'] = MT['r_per']
    else: MT['r_ruk'] = tkan('r_ruk', (150, 104, 44)); MT['r_per'] = tkan('r_per', (84, 56, 34), 20, .30, .62); MT['r_nak'] = tkan('r_nak', (56, 38, 26), 30, .15, .6); MT['r_rem'] = tkan('r_rem', (170, 158, 132), 110, .5, .9); MT['r_pal'] = kozha('r_pal', (206, 150, 116))
m0 = R.m_; R.m_ = lambda n: MT['r_' + n] if 'r_' + n in MT else m0(n)
def b3(m, c, r, rot=(0, 0, 0), bev=.035, seg=3, T=Matrix()):   # брусок: центр, полуразмеры
    o = bx(m, -r[0], r[0], -r[2], r[2], r[1], 0); M_ = o.modifiers.new('b', 'BEVEL'); M_.width = bev; M_.segments = 2; o.data.transform(T @ Matrix.Translation(c) @ Matrix.Rotation(rot[2], 4, 'Z') @ Matrix.Rotation(rot[1], 4, 'Y') @ Matrix.Rotation(rot[0], 4, 'X')); o.data.shade_smooth(); o.data.set_sharp_from_angle(angle=.9); return o
def predpl(w, e, k, rz=0.):   # предплечье от запястья w к локтю e: рукав со складками, манжета, ремешок
    w, e = V(w), V(e); d = (w - e); L = d.length; x = d.normalized(); y = V((0, 0, 1)).cross(x).normalized(); z = x.cross(y); T = Matrix((x, y, z)).transposed().to_4x4(); T.translation = w; T = T @ Matrix.Rotation(rz, 4, 'X'); n = len(bpy.data.objects); o0 = set(bpy.data.objects)
    up = [(-L, .27), (-L * .86, .285), (-L * .74, .262), (-L * .62, .280), (-L * .50, .250), (-L * .40, .262), (-L * .30, .236), (-L * .22, .242), (-.17, .215)]; dn = [(x_, -h - .01 * ((i * 7) % 3)) for i, (x_, h) in enumerate(up)][::-1]; pf('ruk', [(a, h, .06) for a, h in up] + [(a, h, .06) for a, h in dn], .235, .075, seg=3)
    b3('ruk', (-.165, 0, 0), (.055, .252, .236), bev=.03); b3('rem', (-.245, 0, 0), (.010, .246, .232), bev=.01); b3('per', (-.05, 0, 0), (.090, .205, .185), bev=.045); b3('rem', (-.045, 0, .01), (.036, .215, .196), bev=.016); b3('nak', (-.045, .12, .205), (.045, .07, .016), bev=.008)
    for s in (1, -1): [b3('rem', (-L * .55 + i * .0, s * .237, .06 + j * .05), (L * .33, .004, .005), bev=.002) for i, j in ((0, 0),)]
    b3('ruk', (-L * .48, .245 if k == 'S' else -.245, -.03), (.17, .018, .12), bev=.012); b3('ruk', (-L * .48, .252 if k == 'S' else -.252, .07), (.175, .020, .040), bev=.010); vint_(0, 0, .018, 0, 'st2') if 0 else None
    for o in set(bpy.data.objects) - o0: o.data.transform(T)
def pal(P, r, k, T=Matrix()):   # палец: цепочка брусков; у террориста перчатки без пальцев
    for i, (a, b) in enumerate(zip(P, P[1:])):
        a, b = V(a), V(b); d = b - a; q = d.to_track_quat('X', 'Z').to_matrix().to_4x4(); M_ = Matrix.Translation((a + b) / 2) @ q; b3('per' if i == 0 or k == 'S' else 'pal', (0, 0, 0), (d.length / 2 + r * .55, r, r * .95), bev=r * .42, T=T @ M_)
        if i == 0: b3('nak', (0, 0, r * .95), (d.length * .36, r * .74, .012), bev=.008, T=T @ M_)
def pr(k, cx=-.43, cz=-.42, kk=.36):   # правая на рукоятке
    sl = lambda v: cx - (v - cz) * -kk * 1.0; f = lambda u, y, z: (cx + u + (z - cz) * kk, y, z)
    b3('per', f(-.155, -.01, cz + .03), (.105, .175, .255), (0, kk * .9, 0), .055); b3('nak', f(-.245, -.02, cz + .09), (.022, .12, .11), (0, kk * .9, 0), .015); b3('per', f(-.02, -.135, cz), (.15, .062, .225), (0, kk * .9, 0), .035)
    for i in range(4): z = cz + .155 - i * .112; pal([f(.02, -.155, z), f(.165, -.115, z), f(.165, .085, z - .006), f(.03, .128, z - .010)], .054, k) if i else pal([(cx + .20, -.14, cz + .225), (cx + .40, -.118, cz + .228), (cx + .47, -.075, cz + .224)], .050, k)
    pal([f(-.16, .12, cz + .175), (cx - .02, .135, cz + .275), (cx + .15, .122, cz + .285)], .056, k); predpl((cx - .245, -.06, cz - .06), (cx - 1.85, -.52, cz - 1.02), k)
def lr(k):   # левая под цевьём (x = 0 — середина ладони)
    b3('per', (-.02, .03, -.165), (.215, .175, .070), bev=.05); b3('per', (-.03, .165, -.075), (.18, .045, .115), bev=.035); b3('nak', (-.05, .212, -.10), (.12, .012, .07), bev=.008)
    for i in range(4): x = .135 - i * .105; pal([(x, .03, -.215), (x, -.145, -.185), (x, -.160, .00), (x, -.118, .085)], .050, k)
    pal([(-.10, .17, -.06), (-.01, .172, .06), (.10, .135, .125)], .056, k); predpl((-.24, .10, -.235), (-1.70, .62, -1.28), k)
def lp(k):   # левая поддерживает пистолет снизу-спереди
    cx, cz = -.33, -.36; b3('per', (cx + .10, .195, cz - .05), (.15, .065, .20), (0, .25, 0), .045); b3('per', (cx - .05, .13, cz - .27), (.19, .15, .055), (0, .2, 0), .04)
    for i in range(4): z = cz + .085 - i * .105; x = cx + .245 + (z - cz) * .33; pal([(x - .09, .215, z), (x + .035, .15, z), (x + .04, -.06, z - .005), (x - .06, -.19, z - .01)], .050, k)
    pal([(cx - .03, .215, cz + .10), (cx + .10, .165, cz + .225), (cx + .27, .135, cz + .245)], .054, k); predpl((cx - .16, .24, cz - .20), (cx - 1.55, .98, cz - 1.10), k)
def nz(k):   # кулак на рукоятке ножа
    b3('per', (-.17, -.135, -.005), (.225, .060, .175), bev=.045); b3('nak', (-.17, -.198, .02), (.15, .014, .09), bev=.01)
    for i in range(4): x = .015 - i * .108; pal([(x, -.10, .165), (x, .085, .150), (x, .140, .00), (x, .04, -.125)], .052, k)
    pal([(-.06, -.09, -.16), (.06, .05, -.155), (.10, .135, -.06)], .055, k); predpl((-.44, -.10, -.03), (-1.95, -.55, -.95), k)
def gr(k):   # рука с гранатой
    b3('per', (-.335, -.02, -.10), (.060, .20, .25), bev=.05); b3('nak', (-.398, -.02, -.06), (.014, .13, .13), bev=.01)
    for i in range(4): z = .09 - i * .108; pal([(-.27, -.20, z), (-.05, -.300, z), (.17, -.215, z), (.245, -.06, z)], .052, k)
    pal([(-.27, .19, .02), (-.05, .295, .08), (.14, .235, .11)], .056, k); predpl((-.46, -.05, -.20), (-1.95, -.55, -1.20), k)
POZ = dict(pr=pr, lr=lr, lp=lp, nz=nz, gr=gr)
def sobrat(k, i, f):
    [bpy.data.objects.remove(o) for o in list(bpy.data.objects)]; g = bpy.data.objects.new('g', None); bpy.context.scene.collection.objects.link(g); R.G_[0] = g; f(k); o = Z.slit(); o.data.transform(Matrix.Translation((0, i * 9., 0))); o.data.update(); return o
if __name__ == '__main__':
    T, k = sys.argv[1:3]; L_ = []
    for i, (n, f) in enumerate(POZ.items()):   # все руки рядом, одна развёртка на всех
        MT.clear(); mat_(k) if not i else None
        if not i: keep = dict(MT)
        MT.update(keep); o = sobrat(k, i, f); me = o.data; me.use_fake_user = True; L_.append((n, me)); bpy.data.objects.remove(o)
    O = []
    for n, me in L_: o = bpy.data.objects.new(n, me); bpy.context.scene.collection.objects.link(o); O.append(o)
    cnt = []; [(o.select_set(True)) for o in O]; bpy.context.view_layer.objects.active = O[0]; bpy.ops.object.join(); o = bpy.context.view_layer.objects.active; Z.razv(o); im = f'{T}/ruki_{k}'
    for t in ('n', 'c', 'o'): Z.pech(o, t, f'{im}_{t}.png'); print(t, flush=True)
    Z.setka(o, 0, im + '_vse.json'); d = json.load(open(im + '_vse.json')); import base64; q = lambda a, t: np.frombuffer(base64.b64decode(d[a]), t); I = q('i', np.uint32 if d['w'] else np.uint16); P = q('p', np.int16).reshape(-1, 3) * d['m'] / 32767; N = q('n', np.int8).reshape(-1, 3); U_ = q('u', np.uint16).reshape(-1, 2); F = I.reshape(-1, 3); nom = np.round(P[F[:, 0], 1] / 9).astype(int); out = {}; en = lambda a: base64.b64encode(a.tobytes()).decode()
    for i, n in enumerate(POZ): f = F[nom == i]; u, inv = np.unique(f, return_inverse=True); p = P[u] - (0, i * 9., 0); m = float(np.abs(p).max()); out[n] = dict(m=m, t=len(f), p=en((p / m * 32767).round().astype(np.int16)), n=en(N[u]), u=en(U_[u]), i=en(inv.ravel().astype(np.uint16)), w=0); print(n, len(f), len(u))
    json.dump(out, open(im + '.json', 'w'), separators=(',', ':')); os.remove(im + '_vse.json'); print('OK', k)
