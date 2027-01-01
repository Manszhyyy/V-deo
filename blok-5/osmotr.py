"""Осмотр оружия от первого лица (видео). python osmotr.py <iskra|ritm|nozh> kadr 10 40 …  |  … video  → out/os/<имя>_####.png"""
import sys; import lico as LC, pushki as P_; from lico import *
FPS = 24; DL = dict(iskra=3.5, ritm=3.8, nozh=3.8); SK = dict(iskra='gold', ritm='neon', nozh='lava'); deg = math.radians
# (время, точка опоры в мире, поворот влево, наклон носа, вращение вокруг ствола)
PZ = dict(
 iskra=((0, (.05, -.35, -1.7), 10, 50, 0), (.30, (-.10, 0, -.06), 0, -3, 0), (.42, (-.10, 0, -.10), 0, 0, 0), (.80, (-.10, 0, -.10), 0, 0, 0), (1.22, (.02, .30, .16), 84, -14, 4), (1.95, (.00, .28, .18), 92, -10, -4), (2.35, (.05, .26, .12), 74, -28, -66), (2.80, (.05, .27, .13), 82, -24, -74), (3.20, (-.10, 0, -.07), 0, -4, 0), (3.5, (-.10, 0, -.10), 0, 0, 0)),
 ritm=((0, (.30, -.35, -1.9), 10, 45, 0), (.34, (.35, 0, -.01), 0, -3, 0), (.48, (.35, 0, -.05), 0, 0, 0), (.85, (.35, 0, -.05), 0, 0, 0), (1.35, (.95, .42, .12), 72, -12, -6), (2.15, (.92, .44, .14), 80, -9, -12), (2.55, (.80, .40, .05), 58, -26, -52), (3.05, (.80, .42, .06), 64, -23, -58), (3.5, (.35, 0, -.02), 0, -4, 0), (3.8, (.35, 0, -.05), 0, 0, 0)),
 nozh=((0, (.25, -.50, -1.7), 50, 10, 0), (.28, (.30, -.42, -.42), 70, -34, 0), (.40, (.30, -.42, -.46), 68, -30, 0), (.70, (.30, -.42, -.46), 68, -30, 0), (1.05, (.42, -.16, -.26), 86, -16, 0), (1.45, (.42, -.15, -.30), 90, -18, 0), (1.56, (.42, -.15, -.17), 88, -22, 0), (1.85, (.42, -.15, -.36), 88, -16, 0), (2.24, (.42, -.15, -.22), 88, -20, 0), (2.36, (.42, -.15, -.32), 90, -18, 0), (2.70, (.40, -.14, -.22), 96, -26, 48), (3.10, (.40, -.14, -.22), 100, -24, 54), (3.50, (.30, -.42, -.44), 68, -32, 0), (3.8, (.30, -.42, -.46), 68, -30, 0)))
MASH = dict(iskra=.66, ritm=.74, nozh=.80); SDV = dict(iskra=(-.10, .07), ritm=(-.07, .06), nozh=(-.06, .05))   # меньше на экране и ближе к правому нижнему углу
TOS = (1.58, 2.24)   # подбросил — поймал
OP = dict(iskra=(-.10, 0, -.10), ritm=(.35, 0, -.05), nozh=(-.10, 0, 0))
def poza(n, t):
    K = PZ[n]; i = max(0, min(len(K) - 2, next((j for j in range(len(K) - 1) if t < K[j + 1][0]), len(K) - 2))); a, b = K[i], K[i + 1]; u = min(1, max(0, (t - a[0]) / (b[0] - a[0]))); u = (u * .35 + .65 * u * u * (3 - 2 * u)) if b[3] - a[3] < -700 else u * u * (3 - 2 * u)
    P = V(a[1]).lerp(V(b[1]), u) + V((0, .010 * math.sin(t * 2.1), .012 * math.sin(t * 3.3))); y, p, r = [a[k] + (b[k] - a[k]) * u for k in (2, 3, 4)]; return Matrix.Translation(P) @ Matrix.Rotation(deg(y), 4, 'Z') @ Matrix.Rotation(deg(p), 4, 'Y') @ Matrix.Rotation(deg(r), 4, 'X') @ Matrix.Translation(-V(OP[n]))
def klyuch(o, f, M, pr={}):
    o.rotation_mode = 'QUATERNION'; q = M.to_quaternion(); q0 = pr.get(o.name); q = -q if q0 is not None and q.dot(q0) < 0 else q; pr[o.name] = q; o.location = M.to_translation(); o.rotation_quaternion = q; o.keyframe_insert('location', frame=f); o.keyframe_insert('rotation_quaternion', frame=f)
def nozh(par):   # нож FANG: скошенное лезвие, дол, гарда, ручка с накладками
    g = pus(par); st_ = LC.sk(None); M_ = gr('nM', (176, 180, 188), .20, .85, 8, .95); G = gr('nG', (30, 31, 36), .7, .8, 16); D = mat('nD', (12, 12, 15), .7); b = lambda m, x, y, z, a, w, c, f=.012, rot=(0, 0, 0): bl(m, x, y, z, a, w, c, g, f, rot)
    b(M_, -.10, 0, 0, .30, .020, .058, .012); [b(G, -.11, s_ * .030, 0, .275, .018, .062, .016) for s_ in (-1, 1)]; [b(D, -.30 + i * .075, s_ * .047, 0, .010, .004, .050, .002) for i in range(6) for s_ in (-1, 1)]; [b(M_, x, s_ * .048, 0, .014, .005, .014, .006) for x in (-.335, .125) for s_ in (-1, 1)]; b(M_, -.415, 0, 0, .030, .046, .068, .014); b(M_, .205, 0, -.008, .022, .050, .108, .012)
    X = (.22, .32, .52, .70, .84, 1.00); Zt = (.080, .094, .104, .098, .046, -.050); Zb = (-.070, -.104, -.128, -.128, -.110, -.064); Zm = tuple(z + d for z, d in zip(Zb, (.040, .052, .058, .058, .046, .008))); T_ = (.022, .022, .021, .019, .013, .002); v = []; fc = []
    for x, zt, zm, zb, h in zip(X, Zt, Zm, Zb, T_): v += [(x, -h * .8, zt), (x, h * .8, zt), (x, h, zm), (x, .001, zb), (x, -.001, zb), (x, -h, zm)]
    for i in range(5): fc += [(i * 6 + k, i * 6 + (k + 1) % 6, i * 6 + 6 + (k + 1) % 6, i * 6 + 6 + k) for k in range(6)]
    fc += [tuple(range(5, -1, -1)), tuple(range(30, 36))]; me = bpy.data.meshes.new('lez'); me.from_pydata(v, [], fc); me.update(); o = bpy.data.objects.new('lez', me); bpy.context.collection.objects.link(o); o.parent = g; me.materials.append(st_); me.materials.append(M_)
    for p in me.polygons: p.material_index = 1 if p.index < 30 and p.index % 6 in (2, 3, 4) else 0
    b(D, .50, 0, .052, .190, .0224, .009, .003); [b(D, .27 + i * .035, 0, .094, .010, .025, .014, .002) for i in range(3)]; return g
def scena(n):
    P_.SKIN = SK[n]; s, c = nachalo(((170, 160, 160), (80, 90, 130)), .55); osn(s, 1280, 720); s.cycles.samples = 9; s.cycles.max_bounces = 4; s.render.threads = int(os.environ.get('NT', 2)); s.render.film_transparent = True; s.render.image_settings.color_mode = 'RGBA'; s.render.image_settings.compression = 15; nebo(s, 1.15); g = nozh(None) if n == 'nozh' else ORU[n][0](None)
    GL = tk('gl5', (44, 46, 53), 20, .8); GR = gr('gr_', (24, 25, 30), .9, .8, 14); J = tk('ruk6', (34, 50, 94)); pist = n == 'iskra'; gx = -.40 if pist else -.42; L = pus(None)   # L — левая кисть
    b = lambda m, x, y, z_, a, w, c_, f_=.03, rot=(0, 0, 0), par=g: bl(m, x, y, z_, a, w, c_, par, f_, rot); W = {}
    def ruka(k):   # квадратная рука вдоль местной оси z: перчатка, ремешок, рукав, налокотник
        A = pus(None); A.name = k
        for m, z0, z1, w in ((GL, -.05, .36, .150), (GR, .33, .46, .180), (J, .43, 2.7, .215), (GR, .85, 1.15, .235)): bl(m, 0, 0, (z0 + z1) / 2, w, w * 1.03, (z1 - z0) / 2, A, .022)
        return A
    R_, L_ = ruka('pravaya'), ruka('levaya'); ladon = []
    if n == 'nozh':   # kul — кулак на ручке, o — открытая ладонь, пока нож в воздухе
        kul, o = pus(None), pus(None); kul.name, o.name = 'kulak', 'otkr'; c_ = lambda m, x, y, z_, a, w, h, f_, par, rot=(0, 0, 0): bl(m, x, y, z_, a, w, h, par, f_, rot)
        c_(GL, -.11, -.075, -.055, .205, .075, .115, .04, kul); c_(GL, -.11, -.02, -.130, .200, .100, .050, .035, kul); [c_(GL, -.255 + i * .095, .085, -.012, .043, .040, .088, .024, kul) for i in range(4)]; [c_(GR, -.255 + i * .095, .126, .010, .028, .005, .040, .004, kul) for i in range(4)]; [c_(GL, -.255 + i * .095, .020, .088, .043, .085, .030, .022, kul) for i in range(4)]; c_(GL, .055, .110, .045, .105, .034, .038, .024, kul, (0, -.25, -.10))
        c_(GL, -.11, -.02, -.135, .205, .120, .060, .04, o); [c_(GL, -.255 + i * .095, .175, -.085 + .012 * (i % 2), .042, .100, .034, .022, o, (.45, 0, 0)) for i in range(4)]; c_(GL, .135, .030, -.075, .045, .060, .085, .024, o, (0, .5, 0)); W['r'] = (-.12, -.03, -.16)
    else:
        b(GL, gx - .06, -.07, -.34, .145, .10, .20, .05, (0, .34, 0)); b(GL, gx - .13, .0, -.09, .075, .11, .06, .04); b(GL, gx - .03, .115, -.12, .15, .035, .045, .03, (0, .12, .05)); b(GL, gx + .24, -.115, -.115, .17, .036, .040, .025); [b(GL, gx + .085 - i * .036, .02, -.34 - i * .088, .050, .125, .040, .025, (0, .34, 0)) for i in range(3)]; [b(GR, gx + .085 - i * .036, .146, -.34 - i * .088, .034, .006, .026, .004, (0, .34, 0)) for i in range(3)]; W['r'] = (gx - .14, -.04, -.30)
        if pist: b(GL, gx + .02, .135, -.36, .13, .055, .20, .045, (0, .34, 0), L); [b(GL, gx + .125 - i * .036, .03, -.37 - i * .088, .045, .140, .038, .022, (0, .34, 0), L) for i in range(3)]; b(GL, gx + .16, .145, -.10, .16, .035, .042, .025, par=L); W['l'] = (gx - .04, .19, -.44)
        else: lx, zl = .92, -.15; b(GL, lx, .03, zl - .03, .23, .135, .060, .045, par=L); [b(GL, lx - .165 + i * .11, -.135, zl + .07, .048, .035, .10, .026, par=L) for i in range(4)]; b(GL, lx - .02, .150, zl + .10, .15, .042, .050, .03, (0, -.1, 0), L); b(GR, lx - .02, .193, zl + .10, .10, .006, .030, .004, (0, -.1, 0), L); W['l'] = (lx - .06, .12, zl - .09)
    er0, er1 = V((gx - 1.9, -.45, -1.35)), V((-1.1, -1.5, -1.5)); el0 = V((-1.7, .95, -1.35)) if pist else V((-.63, .95, -1.75)); el1 = V((-.4, 1.9, -1.7)); NF = round(DL[n] * FPS)
    def naprav(A, f, w, e): klyuch(A, f, Matrix.Translation(w) @ (e - w).to_track_quat('Z', 'Y').to_matrix().to_4x4())
    for f in range(NF + 1):
        t = f / FPS; M = poza(n, t); klyuch(g, f, M); k = max(0, min(1, (M.to_euler().z) / 1.3)) if n != 'nozh' else .8; wr = M @ V(W['r'])
        if n == 'nozh':
            sp = TOS[0] < t < TOS[1]; [setattr(x, 'hide_render', sp) or x.keyframe_insert('hide_render', frame=f) for x in kul.children]; [setattr(x, 'hide_render', not sp) or x.keyframe_insert('hide_render', frame=f) for x in o.children]; klyuch(kul, f, M); klyuch(o, f, M)
            if sp: u = (t - TOS[0]) / (TOS[1] - TOS[0]); M0, M1 = poza(n, TOS[0]), poza(n, TOS[1]); cg = V((.20, 0, 0)); c0 = (M0 @ cg).lerp(M1 @ cg, u) + V((0, 0, .62 * 4 * u * (1 - u))); klyuch(g, f, Matrix.Translation(c0) @ (M0.to_3x3() @ Matrix.Rotation(-2 * pi * 2 * u, 3, 'Y')).to_4x4() @ Matrix.Translation(-cg), {})
            naprav(R_, f, wr, V((-.55, -.95, -2.3))); naprav(L_, f, V((0, 0, -9)), V((0, 0, -12)))
        else:
            naprav(R_, f, wr, er0.lerp(er1, k)); z = .0
            if pist: z = max(0, min(1, (t - .78) / .28)) * (1 - max(0, min(1, (t - 2.95) / .28))); z = z * z * (3 - 2 * z)
            ML = poza(n, 0.6 if pist and .6 < t < 3.25 else t) if pist else M; ML = Matrix.Translation((-.1 * z, .5 * z, -1.5 * z)) @ ML; klyuch(L, f, ML); naprav(L_, f, ML @ V(W['l']), el0.lerp(el1, 0 if pist else k))
    for a in bpy.data.actions:
        try: fcs = a.fcurves
        except AttributeError: fcs = [x for l_ in a.layers for st_ in l_.strips for cb in st_.channelbags for x in cb.fcurves]
        for fc in fcs: [setattr(kp, 'interpolation', 'CONSTANT' if 'hide' in fc.data_path else 'LINEAR') for kp in fc.keyframe_points]
    s.render.use_motion_blur = True; s.render.motion_blur_shutter = .18 if n == 'nozh' else .35; s.frame_start, s.frame_end = 0, NF - 1
    svet((-2, 4, 4.5), (.5, 0, 0), 300, 1, (1, .90, .78)); svet((-2, -3, 3), (.5, 0, 0), 150, 1.5, (.7, .82, 1)); svet((3, 2, 4), (.5, 0, 0), 190, 1, (1, .75, .5)); svet((-2.4, .9, 1.6), (.5, .2, 0), 60, 1.2, (1, .95, .9)); a, q, l = ((-1.42, .30, .50), (3.2, .26, -.34), 30) if n != 'ritm' else ((-1.28, .50, .54), (3.4, .46, -.36), 27); kam(c, a, q, foc=1.9, lens=l * MASH[n], f=9); c.data.shift_x, c.data.shift_y = SDV[n]; return s
if __name__ == '__main__':
    n, r = sys.argv[1:3]; s = scena(n); os.makedirs('out/os', exist_ok=True)
    if r == 'kadr':
        s.render.resolution_percentage = 50
        for f in map(int, sys.argv[3:]): s.frame_set(f); s.render.filepath = os.path.abspath(f'out/os/k_{n}_{f:04d}.png'); bpy.ops.render.render(write_still=True)
    else:
        if len(sys.argv) > 4: s.frame_start, s.frame_end = int(sys.argv[3]), min(int(sys.argv[4]), s.frame_end)
        s.render.filepath = os.path.abspath(f'out/os/{n}_####.png'); bpy.ops.render.render(animation=True)
    print('GOTOVO', n, flush=True)
