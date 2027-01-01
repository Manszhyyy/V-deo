"""Одна большая картинка от первого лица 1920×1080. python lico.py fon | python lico.py grom-chrome …  → out/L_*.png, потом lico.cjs"""
import sys; import pushki as P_, port; from pushki import *; import boitsy6 as B6; from boitsy6 import tk
FIN = dict(chrome=(.07, 1., 0), gold=(.20, 1., .05), neon=(.3, .2, 1.1), lava=(.5, 0, .8), galaxy=(.16, .25, .25), toxic=(.16, 0, .25), graf=(.38, 0, 0), tetr=(.6, 0, 0), inei=(.18, 0, 0), ryba=(.4, 0, 0))   # гладкость, металл, свечение
def sk(P):
    if not P_.SKIN: return P
    n = P_.SKIN; r, m, e = FIN[n]; k = 'sk' + n
    if k in C: return C[k]
    if n == 'chrome': return mat(k, (238, 242, 250), r, m)
    M_ = mat(k, (255, 255, 255), r, m, tex=os.path.abspath(f'out/sk_{n}.png'), sc=1.0); N = M_.node_tree.nodes; L = M_.node_tree.links; b = N['Principled BSDF']; t = [x for x in N if x.type == 'TEX_IMAGE'][0]; b.inputs['Coat Weight'].default_value = .5 if n in ('galaxy', 'toxic', 'graf', 'inei') else 0; b.inputs['Coat Roughness'].default_value = .08
    if e: L.new(t.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = e
    return M_
P_.sk = sk
def nebo(s, k):   # отражения берём из самой картинки порта
    N = s.world.node_tree.nodes; L = s.world.node_tree.links; t = N.new('ShaderNodeTexEnvironment'); t.image = bpy.data.images.load(os.path.abspath('out/L_fon.png')); L.new(t.outputs[0], N['Background'].inputs[0]); N['Background'].inputs[1].default_value = k
def fon(svoi=0):   # svoi=1 — своя команда перед раундом, out/L_sbor.png
    port.agent = (lambda *a, **k: [B6.boets6('ko', (x, y, 0), r, 1) for x, y, r in ((-4.4, 6.0, .55), (-.6, 9.5, -.25), (3.4, 15.5, -.75))]) if svoi else (lambda *a, **k: (B6.boets6('ja', (-1.9, 8.5, 0), .16, 0), B6.boets6('jb', (8.9, 17, 0), -.35, 0))); o0 = port.osn; z0 = port.zap; k0 = port.kam
    def osn2(s, x, y): o0(s, 1920, 1080); s.cycles.samples = 20; s.view_settings.exposure = 1.25
    def kam2(c, *a, **k): svet((-30, -40, 30), (0, 20, 0), 1.9, .06, (1, .80, .62), 'SUN'); k0(c, (1.2, -7.5, 4.4), (2.2, 20, 4.9), foc=26, lens=30, f=4)
    s0 = port.svet; port.svet = lambda l, *a, **k: None if l[1] in (-7, 3.5, 4) else s0(l, *a, **k); port.osn = osn2; port.kam = kam2; port.zap = lambda s, n: z0(s, 'L_sbor' if svoi else 'L_fon'); port.main()
def lico(n, sn):
    P_.SKIN = sn; s, c = nachalo(((170, 160, 160), (80, 90, 130)), .55); osn(s, 1920, 1080); s.cycles.samples = 28; s.cycles.max_bounces = 5; s.render.threads = 4; s.render.film_transparent = True; s.render.image_settings.color_mode = 'RGBA'; nebo(s, 1.0); g = ORU[n][0](None); P_.SKIN = None; pist = n == 'iskra'
    GL = tk('gl5', (44, 46, 53), 20, .8); GP = tk('gp5', (70, 75, 84), 20, .7); GR = gr('gr_', (24, 25, 30), .9, .8, 14); J = tk('ruk6', (34, 50, 94)); SH = mat('shov5', (120, 130, 150), .8); OR = mat('or5', (255, 150, 40), .6)
    b = lambda m, x, y, z_, a, w, c_, f_=.03, rot=(0, 0, 0): bl(m, x, y, z_, a, w, c_, g, f_, rot); gx = -.40 if pist else -.42
    def sg(*q):
        o = seg(*q)
        for m in o.modifiers:
            if m.type == 'BEVEL': m.width = .022
    def rukav(a, e, k1=.24, k2=.31):   # квадратная рука бойца «Лёд»: перчатка → ремешок → рукав с налокотником
        p = lambda t: tuple(V(a).lerp(V(e), t)); sg(GL, a, p(k1), .150, .155, g, 0); sg(GR, p(k1 - .01), p(k2), .180, .185, g, 0); sg(J, p(k2 - .02), e, .215, .22, g, .02); sg(GR, p(k2 + .20), p(k2 + .34), .235, .24, g, 0)
    def palec(x, y, z, a, w, c_, rot=(0, 0, 0)): b(GL, x, y, z, a, w, c_, .026, rot); b(GR, x, y + math.copysign(w * .96, y or 1), z, a * .62, .008, c_ * .62, .006, rot)
    b(GL, gx - .06, -.07, -.34, .145, .10, .20, .05, (0, .34, 0)); b(GL, gx - .13, .0, -.09, .075, .11, .06, .04); b(GL, gx - .03, .115, -.12, .15, .035, .045, .03, (0, .12, .05)); b(GL, gx + .24, -.115, -.115, .17, .036, .040, .025); [b(GL, gx + .085 - i * .036, .02, -.34 - i * .088, .050, .125, .040, .025, (0, .34, 0)) for i in range(3)]; [b(GR, gx + .085 - i * .036, .146, -.34 - i * .088, .034, .006, .026, .004, (0, .34, 0)) for i in range(3)]
    rukav((gx - .14, -.04, -.30), (gx - 1.9, -.45, -1.35), .17, .24)
    if pist: b(GL, gx + .02, .115, -.36, .13, .055, .20, .045, (0, .34, 0)); [b(GL, gx + .125 - i * .036, .0, -.37 - i * .088, .045, .150, .038, .022, (0, .34, 0)) for i in range(3)]; b(GL, gx + .16, .125, -.10, .16, .035, .042, .025); rukav((gx - .04, .17, -.44), (gx - 1.3, .95, -1.35))
    else:
        lx = dict(ritm=.92, shtorm=1.06, shmel=.95, luch=.85, grom=1.06)[n]; zl = -.15; b(GL, lx, .03, zl - .03, .23, .135, .060, .045); [palec(lx - .165 + i * .11, -.135, zl + .07, .048, .035, .10) for i in range(4)]; b(GL, lx - .02, .150, zl + .10, .15, .042, .050, .03, (0, -.1, 0)); b(GR, lx - .02, .193, zl + .10, .10, .006, .030, .004, (0, -.1, 0)); [b(SH, lx - .13 + i * .035, .1935, zl + .135, .010, .003, .003, .001, (0, -.1, 0)) for i in range(7)]; b(GR, lx - .05, .168, zl - .02, .13, .012, .05, .01); rukav((lx - .06, .12, zl - .09), (lx - 1.55, .95, -1.75))
    svet((-2, 4, 4.5), (.5, 0, 0), 300, 1, (1, .90, .78)); svet((-2, -3, 3), (.5, 0, 0), 130, 1.5, (.7, .82, 1)); svet((3, 2, 4), (.5, 0, 0), 190, 1, (1, .75, .5))
    a, t, l = ((-1.42, .30, .50), (3.2, .26, -.34), 30) if pist else ((-1.28, .50, .54), (3.4, .46, -.36), 27); kam(c, a, t, foc=1.9, lens=l * (.68 if pist else .76), f=8); c.data.shift_x, c.data.shift_y = (-.10, .07) if pist else (-.07, .06); zap(s, f'L_{n}_{sn}')
if __name__ == '__main__':
    if sys.argv[1] in ('fon', 'sbor'): fon(sys.argv[1] == 'sbor')
    else: [lico(*q.split('-')) for q in sys.argv[1:]]
