"""Нож FANG, четыре трюка. python nozh.py kadr 20 40 … | python nozh.py video <с> <по>  → out/os/nozh_####.png"""
import osmotr as O; from osmotr import *
KR = ((0, (.25, -.50, -1.7), 50, 10, 0), (.30, (.30, -.40, -.40), 66, -34, 0), (.42, (.30, -.40, -.44), 64, -30, 0), (.70, (.30, -.40, -.44), 64, -30, 0),
 (1.05, (.42, -.22, -.36), 84, -58, 0), (1.30, (.42, -.22, -.44), 84, -56, 0), (1.45, (.42, -.22, -.26), 84, -60, 0), (1.75, (.42, -.22, -.46), 84, -54, 0), (2.15, (.42, -.22, -.32), 84, -58, 0), (2.28, (.42, -.22, -.42), 84, -56, 0),   # подброс
 (2.62, (.42, -.14, -.10), 86, -54, 0), (3.02, (.42, -.08, .06), 86, -106, 0), (3.42, (.42, -.06, .08), 96, -114, 22), (3.74, (.42, -.08, .06), 86, -106, 0), (4.10, (.42, -.16, -.22), 86, -42, 0),   # перехват
 (4.40, (.45, -.16, -.24), 86, -38, 0), (5.75, (.45, -.16, -.24), 86, -38, 0), (5.90, (.45, -.18, -.32), 84, -34, 0),   # вертушка
 (6.22, (.25, -.55, .02), 40, -62, 20), (6.30, (.25, -.56, .03), 38, -64, 22), (6.46, (.60, .42, -.22), 126, -4, -10), (6.60, (.58, .48, -.24), 132, 0, -12), (6.82, (.50, .34, -.05), 128, -40, 0), (6.98, (.62, -.48, -.20), 44, -8, 16), (7.12, (.58, -.52, -.24), 40, -6, 18), (7.45, (.30, -.40, -.43), 64, -31, 0), (7.75, (.30, -.40, -.44), 64, -30, 0))
TR = ((1.45, 2.15, 0, 720, .60), (2.70, 3.02, 720, 900, 0), (3.78, 4.10, 900, 1080, 0), (4.46, 5.74, 1080, 2160, 0))   # с, по, угол от, угол до, высота подброса
T_ = 7.75; NF = round(T_ * FPS); RU = (-.11, 0, 0); O.PZ['nozh'] = KR; O.OP['nozh'] = RU
def scena4(a, b):
    P_.SKIN = 'lava'; s, c = nachalo(((170, 160, 160), (80, 90, 130)), .55); osn(s, 1280, 720); s.cycles.samples = 9; s.cycles.max_bounces = 4; s.render.threads = int(os.environ.get('NT', 2)); s.render.film_transparent = True; s.render.image_settings.color_mode = 'RGBA'; s.render.image_settings.compression = 15; nebo(s, 1.15); g = O.nozh(None)
    GL = tk('gl5', (50, 52, 60), 20, .8); GR = gr('gr_', (22, 23, 28), .9, .8, 14); J = tk('ruk6', (34, 50, 94)); A = pus(None); A.name = 'ruka'; K, Q = pus(None), pus(None); K.name, Q.name = 'kulak', 'ladon'
    for m, z0, z1, w in ((GL, -.04, .30, .125), (GR, .27, .39, .155), (J, .36, 2.9, .190), (GR, .80, 1.08, .208)): bl(m, 0, 0, (z0 + z1) / 2, w * 1.06, w * .92, (z1 - z0) / 2, A, .022)
    h = lambda par, m, x, y, z, a_, w, c_, f=.024, rot=(0, 0, 0): bl(m, x, y, z, a_, w, c_, par, f, rot); X = [-.262 + i * .100 for i in range(4)]
    # общая часть: тыльная сторона сверху (+z), запястье ближе к нам (+y)
    for p in (K, Q): h(p, GL, -.11, .035, .105, .205, .125, .052, .035, (-.10, 0, 0)); h(p, GR, -.11, .030, .158, .140, .075, .008, .006, (-.10, 0, 0)); [h(p, GR, x, -.075, .140, .034, .026, .022, .012) for x in X]
    h(K, GL, -.13, .115, .030, .175, .045, .085, .035)   # основание ладони прикрывает ручку с нашей стороны
    for i, x in enumerate(X): h(K, GL, x, -.118, .050, .046, .036, .088, .022, (.10, 0, 0)); h(K, GL, x, -.070, -.070, .045, .078, .032, .022, (.25, 0, 0)); h(K, GL, x, .030, -.072, .043, .040, .030, .020, (-.3, 0, 0)); h(K, GR, x, -.156, .052, .030, .006, .040, .004, (.10, 0, 0))
    h(K, GL, .085, .098, .012, .085, .036, .042, .026, (0, .22, -.22)); h(K, GL, .185, .072, -.018, .052, .032, .036, .022, (0, .30, -.35))   # большой палец к гарде
    for i, x in enumerate(X): u = (i - 1.5) * .07; h(Q, GL, x + u * .25, -.175, .088, .045, .078, .036, .022, (.16, 0, -u)); h(Q, GL, x + u * .9, -.300, .050, .042, .068, .033, .022, (.42, 0, -u))
    h(Q, GL, .130, .070, .060, .095, .042, .042, .026, (0, .15, -.25)); h(Q, GL, .255, .035, .035, .060, .036, .037, .022, (0, .35, -.35)); h(Q, GL, -.11, .060, .050, .17, .09, .030, .025)
    pr = {}
    for f in range(NF + 1):
        t = f / FPS; M = poza('nozh', t); otk = any(a_ < t < b_ for a_, b_, *_ in TR); MK, psi = M, 0
        for a_, b_, p0, p1, hh in TR:
            if t >= b_: psi = p1
            elif t > a_:
                u = (t - a_) / (b_ - a_); psi = p0 + (p1 - p0) * (u if hh or p1 - p0 > 400 else u * u * (3 - 2 * u))
                if hh: cg = V((.16, 0, 0)); M0, M1 = poza('nozh', a_), poza('nozh', b_); c0 = (M0 @ cg).lerp(M1 @ cg, u) + V((0, 0, hh * 4 * u * (1 - u))); MK = Matrix.Translation(c0) @ (M0.to_3x3() @ Matrix.Rotation(-deg(psi), 3, 'Y')).to_4x4() @ Matrix.Translation(-cg); break
        else: hh = 0
        if MK is M: d = next((math.sin(math.pi * (t - a_) / (b_ - a_)) ** .5 for a_, b_, *q in TR if a_ < t < b_ and not q[2]), 0); MK = M @ Matrix.Translation(V(RU) + V((.10 * d, -.20 * d, -.03 * d))) @ Matrix.Rotation(-deg(psi), 4, 'Y') @ Matrix.Translation(-V(RU))
        klyuch(g, f, MK, pr); [klyuch(o, f, M, pr) for o in (K, Q)]; [(setattr(x, 'hide_render', otk), x.keyframe_insert('hide_render', frame=f)) for x in K.children]; [(setattr(x, 'hide_render', not otk), x.keyframe_insert('hide_render', frame=f)) for x in Q.children]
        w = M @ V((-.13, .135, .085)); e = V((-1.15, -.95, -1.55)) + V((0, .45, 0)) * max(0, min(1, (M.to_translation().y + .2) / .6)); klyuch(A, f, Matrix.Translation(w) @ (e - w).to_track_quat('Z', 'Y').to_matrix().to_4x4(), pr)
    for ac in bpy.data.actions:
        try: fcs = ac.fcurves
        except AttributeError: fcs = [x for l_ in ac.layers for q in l_.strips for cb in q.channelbags for x in cb.fcurves]
        for fc in fcs: [setattr(kp, 'interpolation', 'CONSTANT' if 'hide' in fc.data_path else 'LINEAR') for kp in fc.keyframe_points]
    s.render.use_motion_blur = True; s.render.motion_blur_shutter = .18; s.frame_start, s.frame_end = a, min(b, NF - 1)
    svet((-2, 4, 4.5), (.5, 0, 0), 300, 1, (1, .90, .78)); svet((-2, -3, 3), (.5, 0, 0), 170, 1.5, (.7, .82, 1)); svet((3, 2, 4), (.5, 0, 0), 190, 1, (1, .75, .5)); svet((-2.4, .9, 1.6), (.5, .2, 0), 60, 1.2, (1, .95, .9)); kam(c, (-1.42, .30, .50), (3.2, .26, -.34), foc=1.9, lens=24.5, f=9); c.data.shift_x, c.data.shift_y = -.05, .05; return s
if __name__ == '__main__':
    r = sys.argv[1]; os.makedirs('out/os', exist_ok=True)
    if r == 'kadr':
        s = scena4(0, NF)
        for f in map(int, sys.argv[2:]): s.frame_set(f); s.render.filepath = os.path.abspath(f'out/os/k_n_{f:04d}.png'); bpy.ops.render.render(write_still=True)
    else: s = scena4(int(sys.argv[2]), int(sys.argv[3])); s.render.filepath = os.path.abspath('out/os/nozh_####.png'); bpy.ops.render.render(animation=True)
    print('GOTOVO', flush=True)
