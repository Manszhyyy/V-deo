"""Вывоз подробных моделей из Blender в игру: python vyvoz.py <файл.json> <что…>   что: пушка | ruki | boec"""
import sys, json, base64, math; import numpy as np, os; os.environ['GAME'] = '1'; import real as RL; import arsenal as AR, pushki as P_, osmotr as O, boitsy6 as B6; from arsenal import *; from boitsy6 import tk
from mathutils.bvhtree import BVHTree; from mathutils import noise
def cvet(M_):   # главный цвет, металл и шершавость материала
    N = M_.node_tree.nodes; b = N['Principled BSDF']; r = [n for n in N if n.type == 'VALTORGB']; i = b.inputs['Base Color']; c = r[0].color_ramp.elements[1].color if i.is_linked and r else i.default_value; e = b.inputs['Emission Strength'].default_value; return [min(1, v * (1 + .5 * min(e, 1))) for v in c[:3]], b.inputs['Metallic'].default_value, b.inputs['Roughness'].default_value, e, bool(r)
def sobrat(obs, T=Matrix(), luchi=26, dal=.55):
    """список объектов → треугольники с цветом вершин, затенением и грязью; T — куда перенести"""
    dg = bpy.context.evaluated_depsgraph_get(); V_, Nn, Cc, K = [], [], [], []
    for o in obs:
        if o.type not in ('MESH', 'FONT', 'CURVE'): continue
        for m in o.modifiers:
            if m.type == 'BEVEL': m.segments = 1
        if o.type == 'MESH' and len(o.data.polygons) > 300 and not any(m.type == 'DECIMATE' for m in o.modifiers): o.modifiers.new('d', 'DECIMATE').ratio = max(.05, 170 / len(o.data.polygons))
    dg.update()
    for o in obs:
        if o.type not in ('MESH', 'FONT', 'CURVE'): continue
        e = o.evaluated_get(dg); me = e.to_mesh(); me.calc_loop_triangles(); W_ = T @ o.matrix_world; N3 = W_.to_3x3().inverted().transposed(); cs = [cvet(m) if m else ([.5] * 3, 0, .6, 0, 0) for m in (o.data.materials[:] or [None])]; cn = me.corner_normals; fl = W_.determinant() < 0
        for t in me.loop_triangles:
            c, mt, ro, em, gz = cs[min(t.material_index, len(cs) - 1)]; L = t.loops[::-1] if fl else t.loops
            for l in L: V_.append(W_ @ me.vertices[me.loops[l].vertex_index].co); Nn.append((N3 @ cn[l].vector).normalized()); Cc.append((*c, gz)); K.append(2 if em > .3 else 1 if mt > .25 else 0)
        e.to_mesh_clear()
    tri = [(i, i + 1, i + 2) for i in range(0, len(V_), 3)]; bv = BVHTree.FromPolygons(V_, tri); g = np.random.default_rng(1); D = g.normal(size=(luchi, 3)); D /= np.linalg.norm(D, axis=1)[:, None]; D = [V(d) for d in D]; kesh = {}; out = {}
    for i, (v, n, c, k) in enumerate(zip(V_, Nn, Cc, K)):
        q = (round(v.x, 3), round(v.y, 3), round(v.z, 3), round(n.x, 1), round(n.y, 1), round(n.z, 1))
        if q not in kesh:
            s = 0; h = 0; p = v + n * .012
            for d in D:
                u = d.dot(n)
                if u <= .05: continue
                h += u; r = bv.ray_cast(p, d, dal); s += u * (1 if r[0] is None else min(1, r[3] / dal) * .6)
            a = .42 + .58 * (s / h if h else 1); kesh[q] = a if k != 2 else 1
        a = kesh[q]; z = .84 + .30 * (noise.fractal(v * 3.2, .9, 2., 3) + .35) if c[3] and k != 2 else 1; z = max(.62, min(1.16, z)); cc = tuple(round(max(0, min(1, x * a * z)), 2) for x in c[:3]); out.setdefault(k, {}).setdefault((q, cc), len(out[k]) if k in out else 0); out[k].setdefault('_i', []).append(out[k][(q, cc)])
    R = {}
    for k, d in out.items():
        I = d.pop('_i'); ks = sorted(d, key=d.get)
        # номера могли съехать из‑за служебного ключа — пересчитываем
        nm = {d[q]: i for i, q in enumerate(ks)}; I = np.array([nm[i] for i in I], np.uint16 if len(ks) < 65536 else np.uint32); P3 = np.array([[q[0][1 - 1], q[0][1], q[0][2]] for q in ks], np.float32); N_ = np.array([q[0][3:6] for q in ks], np.float32); C_ = np.array([q[1] for q in ks], np.float32); R[k] = (P3, N_, C_, I)
    return R
def upak(R):   # Blender (x, y, z) → three (x, z, −y)
    mx = max(float(np.abs(P3).max()) for P3, *_ in R.values()); o = {'m': mx, 'k': {}}
    for k, (P3, N_, C_, I) in R.items(): sw = lambda a: np.stack([a[:, 0], a[:, 2], -a[:, 1]], 1); b = lambda a: base64.b64encode(a.tobytes()).decode(); o['k'][int(k)] = dict(p=b((sw(P3) / mx * 32767).astype(np.int16)), n=b((sw(N_) * 127).clip(-127, 127).astype(np.int8)), c=b((C_.clip(0, 1) ** (1 / 2.2) * 255).astype(np.uint8)), i=b(I), w=int(I.dtype == np.uint32), t=len(I) // 3)
    return o
def chisto(): nachalo(((170, 160, 160), (80, 90, 130)), .5); P_.SKIN = None
def nozh_():   # лезвие тёмное, по нему лава
    O.LC.sk = lambda P: mat('lez', (46, 34, 34), .32, .55); g = O.nozh(None); L_ = mat('lava5', (255, 150, 40), .4, e=3.); [bl(L_, x, s * .0225, z, a, .0016, .0065, g, .002, (0, r, 0)) for x, z, a, r in ((.30, .03, .075, .5), (.41, .0, .07, -.7), (.52, .03, .085, .45), (.64, -.01, .075, -.55), (.755, .02, .075, .6), (.86, -.02, .06, .1), (.36, -.03, .05, 1.2), (.58, -.04, .045, 1.1), (.70, .055, .05, -1.)) for s in (-1, 1)]
def deti(o): r = [o]; [r.extend(deti(c)) for c in o.children]; return r
vse = lambda: [o for o in bpy.data.objects if o.type in ('MESH', 'FONT', 'CURVE')]
def ruka_(kom, chto):
    """кисти и рукава от первого лица, в пространстве пушки"""
    chisto(); s = kom == 'S'; g = pus(None); GL = tk('gl5', (46, 48, 56), 20, .8); GR = gr('gr_', (24, 25, 30), .9, .8, 14); J = tk('ruk6', (40, 60, 116) if s else (186, 134, 52)); K_ = mat('kozha', (214, 160, 126), .6); KK = mat('kost', (196, 138, 106), .6); SH = mat('shov5', (120, 130, 150), .8); PV = tk('pov', (108, 82, 54), 16)
    b = lambda m, x, y, z_, a, w, c_, f_=.03, rot=(0, 0, 0): bl(m, x, y, z_, a, w, c_, g, f_, rot); lev = chto in ('lr', 'lp'); G1, G2 = (GL, GR) if s or not lev else (K_, KK)
    def rukav(a, e, k1, k2):
        p = lambda t: tuple(V(a).lerp(V(e), t))
        def sg(*q):
            o = seg(*q); [setattr(m, 'width', .03) for m in o.modifiers if m.type == 'BEVEL']
        sg(G1, a, p(k1), .140, .145, g, 0); sg(GR if s or not lev else PV, p(k1 - .01), p(k2), .168, .172, g, 0); sg(J, p(k2 - .02), e, .205, .21, g, .02); sg(J, p(k2), p(k2 + .035), .222, .226, g, 0); [sg(J, p(k2 + .09 + i * .085), p(k2 + .115 + i * .085), .213, .218, g, 0) for i in range(4)]
        if s: sg(GR, p(k2 + .24), p(k2 + .40), .226, .232, g, 0)
    gx = -.42
    if chto == 'pr':
        b(GL, gx - .06, -.07, -.34, .145, .10, .20, .05, (0, .34, 0)); b(GL, gx - .13, .0, -.09, .075, .11, .06, .04); b(GL, gx - .03, .115, -.12, .15, .035, .045, .03, (0, .12, .05)); b(GL, gx + .24, -.115, -.115, .17, .036, .040, .025); b(GR, gx + .20, -.153, -.115, .07, .005, .026, .004); [b(GL, gx + .085 - i * .036, .02, -.34 - i * .088, .050, .125, .040, .025, (0, .34, 0)) for i in range(3)]; [b(GR, gx + .085 - i * .036, .146, -.34 - i * .088, .034, .006, .026, .004, (0, .34, 0)) for i in range(3)]; b(GR, gx - .09, .03, -.24, .05, .012, .09, .01, (0, .34, 0)); rukav((gx - .14, -.04, -.30), (gx - 1.9, -.45, -1.35), .17, .24)
    if chto == 'lp': b(G1, gx + .02, .125, -.36, .13, .055, .20, .045, (0, .34, 0)); [b(G1, gx + .125 - i * .036, .01, -.37 - i * .088, .045, .150, .038, .022, (0, .34, 0)) for i in range(3)]; [b(G2, gx + .125 - i * .036, .162, -.37 - i * .088, .03, .005, .024, .004, (0, .34, 0)) for i in range(3)]; b(G1, gx + .16, .135, -.10, .16, .035, .042, .025); rukav((gx - .04, .17, -.44), (gx - 1.3, .95, -1.35), .24, .31)
    if chto == 'lr':
        zl = -.15; b(G1, 0, .03, zl - .03, .23, .135, .060, .045); [b(G1, -.165 + i * .11, -.135, zl + .07, .048, .035, .10, .026) for i in range(4)]; [b(G2, -.165 + i * .11, -.168, zl + .05, .03, .005, .05, .004) for i in range(4)]; b(G1, -.02, .150, zl + .10, .15, .042, .050, .03, (0, -.1, 0))
        if s: b(GR, -.02, .193, zl + .10, .10, .006, .030, .004, (0, -.1, 0)); [b(SH, -.13 + i * .035, .1935, zl + .135, .010, .003, .003, .001, (0, -.1, 0)) for i in range(7)]; b(GR, -.05, .168, zl - .02, .13, .012, .05, .01)
        rukav((-.06, .12, zl - .09), (-1.55, .95, -1.75), .24, .31)
    if chto == 'nz':
        X = [-.262 + i * .100 for i in range(4)]; b(GL, -.11, .035, .105, .205, .125, .052, .035, (-.10, 0, 0)); b(GR, -.11, .030, .158, .140, .075, .008, .006, (-.10, 0, 0)); [b(GR, x, -.075, .140, .034, .026, .022, .012) for x in X]; b(GL, -.13, .115, .030, .175, .045, .085, .035)
        for x in X: b(GL, x, -.118, .050, .046, .036, .088, .022, (.10, 0, 0)); b(GL, x, -.070, -.070, .045, .078, .032, .022, (.25, 0, 0)); b(GL, x, .030, -.072, .043, .040, .030, .020, (-.3, 0, 0))
        b(GL, .085, .098, .012, .085, .036, .042, .026, (0, .22, -.22)); b(GL, .185, .072, -.018, .052, .032, .036, .022, (0, .30, -.35)); rukav((-.13, .135, .085), (-1.55, -.15, -1.25), .17, .24)
    if chto == 'gr': b(GL, -.12, 0, -.05, .12, .24, .20, .07); [(b(GL, .22, .02, -.22 + i * .105, .06, .19, .046, .03), b(GR, .283, .02, -.22 + i * .105, .005, .12, .03, .004)) for i in range(4)]; b(GL, .10, .27, .12, .16, .05, .055, .03, (0, 0, -.3)); rukav((-.18, 0, -.18), (-1.75, -.45, -1.35), .17, .24)
    bpy.context.view_layer.update(); return sobrat(vse())
def boec_(kom):
    """боец целится вперёд: корпус отдельно, ноги отдельно (начало — в бедре)"""
    chisto(); s = kom == 'S'; zap_ = []; p0 = B6.piv; B6.piv = lambda par, p: (zap_.append(p0(par, p)), zap_[-1])[1]; r0, s0 = B6.ritm, B6.shmel
    def pusto(r, k): g = pus(r); return g
    B6.ritm = B6.shmel = pusto; src = open('boitsy6.py').read()
    a = "g.location = (.10, -1.20, 3.02) if sht else (.02, -1.22, 2.82); g.rotation_euler = (0, .36, -.14) if sht else (.05, -.40, -.06)"; assert a in src; exec(compile(src.replace(a, "g.location = (-.40, -1.18, 3.42); g.rotation_euler = (0, 0, -pi / 2)").split("def main6")[0].split("import pushki as PK; from pushki import *")[1], 'b6', 'exec'), B6.__dict__); B6.piv = lambda par, p: (zap_.append((lambda a: (a, pus(a, tuple(-v for v in p))))(pus(par, p))), zap_[-1])[1]
    B6.boets6('x', (0, 0, 0), 0, s); [setattr(a, 'rotation_euler', (0, 0, 0)) for a, _ in zap_]; bpy.context.view_layer.update()
    for o in vse():   # шары и головы слишком гладкие для телефона
        if o.type == 'MESH' and len(o.data.polygons) > 700: m = o.modifiers.new('d', 'DECIMATE'); m.ratio = max(.06, 300 / len(o.data.polygons))
    bpy.context.view_layer.update(); n = [deti(a) for a, _ in zap_[:2]]; nn = set(o.name for q in n for o in q); return {'telo': sobrat([o for o in vse() if o.name not in nn], dal=1.1), 'n1': sobrat(n[0], Matrix.Translation((.5, 0, -2.3)), dal=1.1), 'n2': sobrat(n[1], Matrix.Translation((-.5, 0, -2.3)), dal=1.1)}
if __name__ == '__main__':
    F_ = {}; KON = {}
    for n in sys.argv[2:]:
        if n.startswith('boec'): F_.update({f'{n}_{k}': upak(v) for k, v in boec_(n[-1]).items()})
        elif n.startswith('ruka'): _, k, c = n.split('_'); F_[n] = upak(ruka_(k, c))
        else:
            chisto(); RL.MT.clear(); KON.update({n: RL.sdelai(n)[1]}) if n in RL.VSE else (ORU[n][0](None, 'a' + n) if n in ORU else nozh_() if n == 'nozh' else SHT[n]() if n in SHT else getattr(AR, n)()); bpy.context.view_layer.update(); F_[n] = upak(sobrat(vse())); F_[n].update({'d': round(KON[n], 3)} if n in KON else {})
        print(n, sum(q['t'] for k, v in F_.items() if k.startswith(n) for q in v['k'].values()), flush=True)
    json.dump(F_, open(sys.argv[1], 'w'), separators=(',', ':')); print('GOTOVO', flush=True)
