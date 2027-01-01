"""Фигурки как в Roblox (R15: блоки с фаской и суставами, пряди волос, нарисованное лицо). python r15.py ПРОБА → out/k/p*.png"""
import sys, os, math; sys.path[:0] = [os.path.abspath('../slova-1'), os.path.abspath('../press-5'), os.path.abspath('.')]
import mir as M; from mir import *; from rb import nakl, ell, duga, gol_y; import bpy, bmesh
def blok(Mt, x, y, z, a, b, c, par, f=.085):   # блок с прямой фаской, плоские грани
    o = box(Mt, x, y, z, a, b, c, par=par, bev=0); m = o.modifiers.new('b', 'BEVEL'); m.width = f; m.segments = 1; [setattr(p, 'use_smooth', False) for p in o.data.polygons]; return o
def naklejka(img, x, y, z, a, c, par, rz=0):   # картинка одежды на грани
    k = 'nk' + img
    if k not in C: Mt = bpy.data.materials.new(k); Mt.use_nodes = True; n = Mt.node_tree.nodes; t = n.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(os.path.abspath(f'out/tx/{img}.png'), check_existing=True); b = n['Principled BSDF']; b.inputs['Roughness'].default_value = .6; Mt.node_tree.links.new(t.outputs[0], b.inputs['Base Color']); C[k] = Mt
    me = bpy.data.meshes.new('q'); me.from_pydata([(-a, 0, -c), (a, 0, -c), (a, 0, c), (-a, 0, c)], [], [(0, 1, 2, 3)]); u = me.uv_layers.new(); [setattr(u.data[i], 'uv', q) for i, q in enumerate(((0, 0), (1, 0), (1, 1), (0, 1)))]; return put(me, C[k], (x, y, z), (0, 0, rz), par=par)
def pryadi(par, k, col, stil, n=86, sd=1):   # волосы: плоские изогнутые пряди от макушки
    R = lambda i: rnd(i * 1.37 + sd * 31.7); T = [mat(f'{k}vl{j}', tuple(min(255, int(v * q)) for v in col), .42) for j, q in enumerate((.72, .90, 1.05, 1.24))]; pl = stil == 'plamya'; put(sq(.70, .71, .17 if pl else .40, .45, .95), T[0], (0, .03, .62 if pl else .42), par=par); put(sq(.69, .42, .50, .5, .8), T[0], (0, .33, .10), par=par)
    for i in range(n):
        ph = 2 * pi * (i / n) + .5 * (R(i) - .5) * 2 * pi / n * 6; fr = math.cos(ph); sl = R(i + 200); sloj = (i * 7 % 3) * .035   # fr = 1 спереди
        if stil == 'ezh': s1 = lerp(1.62, 1.20, ss(-.2, .8, fr)) + .26 * (R(i + 50) - .3); pod = .30 * R(i + 90); zakr = .9 * (R(i + 70) - .5) + .35; flik = .10 + .24 * R(i + 20); sh = .105 + .05 * sl
        elif stil == 'dlin': s1 = lerp(3.05, 1.16, ss(.45, .80, fr)) + .30 * (R(i + 50) - .5); pod = .10 * R(i + 90); zakr = (.30 * (1 if math.sin(ph) > 0 else -1) if fr > .45 else .10 * (R(i + 70) - .5)); flik = .05 + .10 * R(i + 20); sh = .125 + .05 * sl
        elif stil == 'kare': s1 = lerp(2.05, 1.18, ss(.45, .80, fr)) + .16 * (R(i + 50) - .5); pod = .10 * R(i + 90); zakr = .15 * (R(i + 70) - .5); flik = -.10 - .10 * R(i + 20); sh = .125 + .04 * sl
        else: s1 = .85 + .25 * R(i + 50); pod = 1.0 + .8 * R(i + 90); zakr = .5 * (R(i + 70) - .5); flik = .0; sh = .12 + .05 * sl   # plamya
        vs = []; fa = []; K = 11; s0 = .04 + .34 * R(i + 11)
        for q in range(K + 1):
            u = q / K; s = lerp(s0, s1, u); a = ph + zakr * u * u
            if s < .52: ro, z = s, .70
            elif s < .86: t = (s - .52) / .34 * pi / 2; ro, z = .52 + .20 * math.sin(t), .50 + .20 * math.cos(t)
            else: ro, z = .72, .50 - (s - .86)
            vol = .045 * math.sin(u * 9 + R(i + 5) * 6) * (stil == 'dlin') * ss(1.4, 2.4, s); ro += .035 + sloj + .06 * math.sin(pi * u) + flik * u ** 3 + vol; z += pod * (math.sin(pi * min(1, u * 1.1)) * .55 if stil != 'plamya' else u ** 1.3 * 1.1) * (1 if s < 1.1 or stil == 'plamya' else .4)
            w = sh * (math.sin(pi * min(1, .22 + .78 * u)) ** .8 + .001); cx, cy = ro * math.sin(a), -ro * math.cos(a) + .02; tx, ty = math.cos(a), math.sin(a); nx, ny = math.sin(a), -math.cos(a); g = .035 * (1 - u * .6); vs += [(cx - tx * w, cy - ty * w, z), (cx + nx * g, cy + ny * g, z + (g if s < .6 else 0)), (cx + tx * w, cy + ty * w, z), (cx - nx * .02, cy - ny * .02, z - (.03 if s < .6 else 0))]
        for q in range(K): fa += [(4 * q + j, 4 * q + (j + 1) % 4, 4 * q + 4 + (j + 1) % 4, 4 * q + 4 + j) for j in range(4)]
        me = bpy.data.meshes.new('pr'); me.from_pydata(vs, [], fa); me.update(); put(me, T[int(R(i + 33) * 3.99)], par=par); [setattr(p, 'use_smooth', False) for p in me.polygons]
class R15:
    def __init__(s, k, koz=(255, 205, 160), kof=(46, 112, 232), tx='mal', dz='dzh', sht=(52, 62, 96), obu=(246, 246, 250), vol='ezh', volc=(92, 54, 32), emo='ok', m=0., r=1., polos=None, tapki=None, brov=None, n=86):
        P = lambda n_, c, ro=.5, **q: mat(k + n_, c, ro, **q); S = P('s', koz, .55); K = P('k', kof, .6); B = P('b', sht, .7); s.root = pus(); s.root.scale = (r,) * 3; s.t = pus(s.root, (0, 0, 2.02))
        blok(K, 0, 0, 1.18, 1.0, .50, .80, s.t); blok(B, 0, 0, .20, .99, .49, .20, s.t, .06); naklejka(tx, 0, -.503, 1.18, .915, .715, s.t); s.ru = []; s.no = []
        for d in (-1, 1):
            p = pus(s.t, (d * 1.50, 0, 1.66)); blok(K, 0, 0, -.20, .48, .49, .53, p); e = pus(p, (0, 0, -.70)); blok(K, 0, 0, -.32, .47, .48, .44, e); polos and [blok(P('pl', polos), 0, 0, z, .485, .495, .045, e, .02) for z in (-.58, -.70)]; h = pus(e, (0, 0, -.78)); blok(S, 0, 0, -.14, .44, .45, .20, h, .07); s.ru.append((p, e, h))
            q = pus(s.root, (d * .50, 0, 2.02)); blok(B, 0, 0, -.42, .485, .485, .56, q); naklejka(dz, 0, -.488, -.42, .40, .475, q); g = pus(q, (0, 0, -.96)); blok(B, 0, 0, -.30, .475, .475, .46, g); naklejka(dz, 0, -.478, -.30, .39, .375, g)
            if tapki: blok(S, 0, 0, -.74, .44, .45, .10, g, .04); T_ = P('tp', tapki, .85, bump=14); put(sq(.49, .68, .22, .5, .7, lambda x, y, z: (x, y, max(z, -.10))), T_, (0, -.16, -.90), par=g); put(sq(.13, .12, .12, 1, 1), P('pm', (255, 255, 255), .9, bump=20), (0, -.68, -.70), par=g)
            else: blok(P('o', obu, .4), 0, -.06, -.84, .485, .55, .15, g, .07); blok(P('pd', (250, 250, 250) if sum(obu) < 600 else (60, 130, 230), .5), 0, -.06, -1.02, .50, .565, .045, g, .02); [blok(P('shn', (250, 250, 250) if sum(obu) < 600 else (70, 80, 110), .5), 0, -.56, z, .20, .03, .016, g, .008) for z in (-.76, -.83, -.90)]
            s.no.append((q, g))
        s.g = pus(s.t, (0, 0, 2.0)); H = s.H = pus(s.g, (0, 0, .58)); put(sq(.66, .66, .60, .26, 1.0, None, 72, 44), S, par=H); s.lico(emo, m); vol and pryadi(H, k, volc, vol, n, sum(map(ord, k)))
    def lico(s, emo, m):
        H = s.H; K = mat('chl', (16, 13, 15), .6); W = mat('bll', (255, 255, 255), .5, e=.15); R_ = mat('krl', (206, 30, 36), .6); z = .0
        for d in (-1, 1):
            x = d * .21
            if emo == 'joy': nakl(duga(x - .10, x + .10, z - .03, .11, .060), K, H)
            elif emo == 'plach': nakl(duga(x - .10, x + .10, z + .05, -.08, .055), K, H)
            elif emo in ('shok', 'strah'): nakl(ell(x, z, .105, .14), K, H, .671); nakl(ell(x, z, .078, .112), W, H, .674); nakl(ell(x, z, .030, .042), K, H, .677)
            else: nakl(ell(x, z, .050, .100), K, H)
            a = {'zlo': -.50, 'strah': .36, 'plach': .30, 'shok': .10, 'hitro': -.14}.get(emo)
            if a is not None: nakl(ell(x + d * .01, z + (.20 if emo in ('shok', 'strah') else .135), .125, .027, -d * a), K, H, .673)
        zr = -.24
        if m > .5: nakl(ell(0, zr - .03, .125, .135), K, H, .671); nakl(ell(0, zr - .065, .088, .080), R_, H, .676)
        elif m > .05: nakl(ell(0, zr, .13, .075), K, H, .671); nakl(ell(0, zr - .01, .092, .045), R_, H, .674)
        else: h = {'zlo': .06, 'strah': .05, 'plach': .07, 'hitro': -.05, 'shok': .0}.get(emo, -.08); nakl(duga(-.15, .15, zr - h * .5, h, .045), K, H)
    def poza(s, L=(0, 0, 0), R=(0, 0, 0), g=(0, 0, 0), t=(0, 0, 0), nL=(0, 0), nR=(0, 0), loc=None, rz=None):   # рука: (вперёд, вбок, локоть); нога: (бедро, колено)
        for (p, e, h), d, (a, b, c_) in zip(s.ru, (-1, 1), (L, R)): p.rotation_euler = (a, -d * b, 0); e.rotation_euler = (c_, 0, 0)
        for (q, g_), (a, b) in zip(s.no, (nL, nR)): q.rotation_euler = (a, 0, 0); g_.rotation_euler = (b, 0, 0)
        s.g.rotation_euler = g; s.t.rotation_euler = t; loc and setattr(s.root, 'location', loc); rz is not None and setattr(s.root, 'rotation_euler', rz if isinstance(rz, tuple) else (0, 0, rz)); return s
MAL = lambda emo='ok', m=0., **k: R15('mal', emo=emo, m=m, polos=(246, 246, 250), **k)
MAMA = lambda emo='ok', m=0., **k: R15('mama', koz=(255, 210, 170), kof=(244, 104, 138), tx='mama', dz='dzhs', sht=(70, 104, 158), vol='dlin', volc=(150, 62, 34), emo=emo, m=m, tapki=(110, 184, 250), n=112, **k)
TIM = lambda emo='ok', m=0., **k: R15('tim', koz=(246, 200, 164), kof=(40, 150, 92), tx='tim', dz='dzhch', sht=(34, 32, 42), obu=(226, 60, 60), vol='ezh', volc=(232, 196, 130), emo=emo, m=m, polos=(248, 248, 244), **k)
BOSS = lambda emo='zlo', m=0., **k: R15('boss', koz=(204, 52, 48), kof=(40, 36, 52), tx='boss', dz='dzhch', sht=(34, 32, 42), obu=(24, 22, 30), vol='plamya', volc=(26, 22, 32), emo=emo, m=m, n=60, **k)
def dvor2():
    s, c = nachalo(((176, 220, 255), (40, 140, 226)), .80); ulica(); svet((-8, -11, 17), (0, 2, 0), 4.6, .012, (1, .95, .86), 'SUN'); Z = mat('zab', (250, 250, 250), .6)
    for i in range(30): box(Z, -7.2 + i * .5, 9.2, .95, .17, .05, .85, bev=.03)
    [box(Z, 0, 9.28, z, 7.4, .05, .09, bev=.02) for z in (.6, 1.25)]; return s, c
def p1():
    s, c = dvor2(); kam(c, (-.3, -11.6, 3.7), (.15, 1, 3.75), foc=12.0, lens=33, f=.6); MAL('joy', .6).poza((0, .10, -.1), (-2.75, .30, -.35), loc=(-1.35, .2, .14), rz=.18); MAMA('hitro').poza((0, .62, -1.5), (0, .62, -1.5), loc=(1.75, .4, .14), rz=-.20); TIM('shok', .6).poza((-2.6, .3, -.3), (-.3, .3, -1.3), loc=(-4.0, 6.0, .14), rz=.25); BOSS('zlo', .0, r=1.55).poza((0, .30, -.35), (0, .30, -.35), loc=(1.9, 6.2, .14), rz=-.16); return s
def p2(): s, c = dvor2(); kam(c, (-.9, -4.6, 4.3), (-.05, 0, 4.25), foc=4.35, lens=34, f=.25); MAL('joy', .6).poza((-.9, .1, -1.2), (-.9, .1, -1.2), loc=(0, .3, .14), rz=-.10); return s
if __name__ == '__main__':
    import time; os.makedirs('out/k', exist_ok=True)
    for n in sys.argv[1:]: t0 = time.time(); s = globals()[n](); s.render.filepath = os.path.abspath(f'out/k/{n}.png'); bpy.ops.render.render(write_still=True); print(n, round(time.time() - t0, 1), 'с', flush=True)
