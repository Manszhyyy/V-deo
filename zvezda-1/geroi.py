"""Свои герои: python geroi.py OUT PYLIB star|grom. Звездоед — камень с лавой и пастью в животе; Громобой — светлый каменный великан с молниями и мхом."""
import os, sys; _D = os.path.dirname(os.path.abspath(__file__)); _G = open(_D + '/../ohota-2/geroi.py').read(); __file__ = _D + '/../ohota-2/geroi.py'; exec(_G[:_G.index("if NAME == 'pos':")])
crack = lambda X, s=.9: np.minimum(np.abs(nse(V1, X, s)), np.abs(nse(V1, X + .37, s * 1.3)) * 1.3)   # сетка трещин
def rocky(dep, w, s=.9, b=.012): return lambda D, X: D + dep * ss(w, w * .25, crack(X, s)) + b * np.abs(nse(V2, X, .8)) * .6
bones()
if NAME == 'star':
    dark = lambda v, n, W: mixc(mixn('#2a2230', '#0e0b14', ss(-.6, 1.2, nse(V2, v, 1.6))), rgb('#5a3a6a'), .35 * ss(.2, 1, n[:, 1])); lava = lambda v, n, W: mixn('#ff5a10', '#ffd040', ss(-.4, 1.2, nse(V1, v, 1.7)))
    B = [cap((0, 1.02, 0), (0, 1.20, 0), .165, .20, 'spine'), (ell((0, 1.42, -.02), (.29, .22, .18), 'chest'), .07), (ell((0, 1.18, .03), (.215, .20, .185), 'spine'), .06), (cap((0, 1.58, -.02), (0, 1.72, .0), .10, .085, 'neck'), .05)] + mirror([(ell(SH + A(.045, .035, 0), (.150, .135, .145), 'clav_l'), .04), (cap(SH, EL, .092, .070, 'uarm_l'), .03), (cap(EL, WR, .088, .072, 'farm_l'), .03), (cap(TH, KN, .135, .098, 'thigh_l'), .05), (cap(KN, AN, .100, .085, 'calf_l'), .03), (ell(AN + A(.004, -.035, .055), (.085, .058, .150), 'foot_l'), .03)])
    maw = lambda D, X: smax(D, -sd(('e', A(0, 1.20, .215), A(.152, .112, .135), '', None), X), .012)
    part('body', B, .0090, .045, dark, 'wet', lambda D, X: maw(smax(D, .004 - X[..., 1], .01), X), .03, rocky(.030, .16)); part('lava', B, .0105, .045, lava, 'glowy', lambda D, X: maw(smax(D, .008 - X[..., 1], .01), X), .03, lambda D, X: D + .021)
    part('core', [ell((0, 1.20, .085), (.120, .088, .060), 'spine')], .006, .01, '#ffb030', 'glowy')
    T = []; [T.extend([(('c', A(.150 * np.cos(a), 1.20 + .110 * np.sin(a), .196 + .012 * np.sin(a) ** 2), A(.150 * np.cos(a) * .50, 1.20 + .110 * np.sin(a) * .42, .225), .020, .002, 'spine'), .002)]) for a in np.arange(0, 6.28, .449)]; part('fang', T, .0050, .002, lambda v, n, W: mixn('#f6e8c8', '#a88a5a', ss(-.5, 1, nse(V2, v, 2))), 'bone')
    fg, c = fingers(WR, d2, .085, .050, .135, .022, .075, .015); part('hand', fg, .0062, .014, dark, 'wet', mir=True, extra=rocky(.010, .12, 1.4, .004)); part('claw', c, .0050, .002, '#ff7a20', 'glowy', mir=True)
    H = [ell((0, 1.875, -.005), (.118, .128, .130), 'head'), (ell((0, 1.80, .045), (.095, .070, .095), 'head'), .04), (cap((0, 1.93, .10), (0, 1.84, .155), .030, .014, 'head'), .02)] + mirror([(cap((.012, 1.905, .125), (.105, 1.945, .070), .024, .018, 'head'), .012), (ell((.080, 1.825, .070), (.034, .028, .040), 'head'), .02)])
    def hc(D, X):
        for s in (1, -1): D = smax(D, -sd(('e', A(s * .050, 1.874, .135), A(.034, .015, .034), '', None), X), .006)
        return smax(D, -sd(('e', A(0, 1.782, .142), A(.066, .010, .040), '', None), X), .005)
    part('head', H, .0052, .03, dark, 'wet', hc, .02, rocky(.010, .10, 1.2, .004)); part('headglow', H, .0070, .03, lava, 'glowy', None, .02, lambda D, X: D + .016)
    hn = []
    for s in (1, -1):
        for x0, y0, L, sp in ((.070, 1.985, .34, .22), (.105, 1.925, .26, .30)): P = [A(s * (x0 + sp * t ** .8 * .9), y0 + L * t ** 1.4 + .03 * t, -.02 - .10 * np.sin(np.pi * t * .8)) for t in np.linspace(0, 1, 9)]; hn += [(('c', P[i], P[i + 1], .034 * (1 - i / 8.6), .034 * (1 - (i + 1) / 8.6), 'head'), .004) for i in range(8)]
    part('horn', hn, .0058, .004, lambda v, n, W: mixn('#1a1420', '#ff8a28', ss(2.10, 2.36, v[:, 1])), 'wet')
    part('shard', mirror([(('c', A(.30 + .03 * i, 1.62 - i * .02, .04 - i * .07), A(.38 + .06 * i, 1.86 - i * .05, .05 - i * .12), .042, .004, 'clav_l'), .01) for i in range(3)]), .0072, .01, dark, 'wet', extra=rocky(.012, .12, 1.1, .006)); two((.050, 1.874, .098), .024, '#ffe07a', 'glow')
if NAME == 'grom':
    def stone(v, n, W): c = mixc(mixn('#d8d2c2', '#9a9690', ss(-.7, 1.2, nse(V1, v, 1.3))), rgb('#6f6a66'), .5 * ss(.5, 1.6, nse(V2, v, 1.7))); return mixc(c, rgb('#5f9a4a'), .9 * ss(.45, .8, n[:, 1] + .35 * nse(V2, v, 1.2)) * ss(1.45, 1.62, v[:, 1]))
    bolt = lambda v, n, W: mixn('#2fd0ff', '#c8fbff', ss(-.4, 1.2, nse(V1, v, 1.7)))
    B = [ell((0, 1.08, 0), (.185, .13, .15), 'spine'), (ell((0, 1.40, -.01), (.32, .235, .205), 'chest'), .04), (cap((0, 1.56, 0), (0, 1.70, .02), .12, .10, 'neck'), .04)] + mirror([(ell(SH + A(.075, .05, -.01), (.170, .150, .165), 'clav_l'), .012), (ell((SH + EL) / 2 + A(.03, 0, 0), (.088, .125, .088), 'uarm_l'), .012), (cap(EL + d2 * .02, WR, .098, .125, 'farm_l'), .012), (ell((.115, .74, 0), (.125, .175, .125), 'thigh_l'), .012), (ell((.122, .33, .01), (.118, .205, .118), 'calf_l'), .012), (ell(AN + A(.006, -.03, .045), (.115, .065, .155), 'foot_l'), .012)])
    part('body', B, .0090, .014, stone, 'bone', lambda D, X: smax(smax(D, .004 - X[..., 1], .01), -sd(('e', A(0, 1.43, .215), A(.070, .085, .05), '', None), X), .01), .03, rocky(.026, .13, .75, .014)); part('lava', B, .0105, .03, bolt, 'glowy', lambda D, X: smax(D, .010 - X[..., 1], .01), .03, lambda D, X: D + .020)
    part('gem', [ell((0, 1.43, .175), (.056, .072, .050), 'chest')], .0050, .002, bolt, 'glowy', extra=lambda D, X: D + .006 * np.cos(np.arctan2(X[..., 0], X[..., 1] - 1.43) * 6)); part('rim', [(('c', A(.078 * np.sin(a), 1.43 + .096 * np.cos(a), .196), A(.078 * np.sin(a + .42), 1.43 + .096 * np.cos(a + .42), .196), .014, .014, 'chest'), .004) for a in np.arange(0, 6.28, .4189)], .0056, .004, '#b98a3a', 'gold')
    u = nz(A(0, 0, 1) - d2 * d2[2]); c = WR + d2 * .11; part('hand', [ell(c, (.092, .098, .098), 'hand_l')] + [(('c', c + d2 * .070 + u * t * .036 + A(.012, 0, 0), c + d2 * .055 + u * t * .036 + A(-.070, 0, 0), .034, .030, 'hand_l'), .008) for t in (-1.5, -.5, .5, 1.5)] + [(('c', c + u * .085 + A(-.02, 0, 0), c + d2 * .06 + u * .070 + A(-.085, 0, 0), .032, .028, 'hand_l'), .008)], .0070, .01, stone, 'bone', mir=True, extra=rocky(.006, .10, 1.3, .006))
    H = [ell((0, 1.86, .01), (.128, .135, .125), 'head'), (ell((0, 1.77, .045), (.118, .070, .100), 'head'), .02), (cap((0, 1.90, .125), (0, 1.825, .165), .026, .034, 'head'), .010)] + mirror([(cap((.010, 1.925, .118), (.108, 1.912, .078), .032, .028, 'head'), .010)])
    def hc(D, X):
        for s in (1, -1): D = smax(D, -sd(('e', A(s * .055, 1.865, .140), A(.034, .024, .036), '', None), X), .008)
        return smax(D, -sd(('e', A(0, 1.752, .145), A(.052, .006, .03), '', None), X), .004)
    h = part('head', H, .0055, .015, stone, 'bone', hc, .02, rocky(.007, .09, 1.1, .006)); two((.055, 1.865, .098), .027, '#7af0ff', 'glow')
    m = part('mossb', [ell((0, 1.955, -.01), (.112, .055, .112), 'head')] + mirror([(ell(SH + A(.08, .170, -.01), (.120, .045, .120), 'clav_l'), .01)]), .0075, .02, '#4f8a3a', 'cloth', extra=lambda D, X: D + .012 * nse(V2, X, 1.1)); strands('moss', m, ss(.2, .8, m[1][:, 1]), 1500, .075, .0045, ['#5f9a3e', '#7ab84a', '#3f7a34'], '#b4dc6a', .8, .15, g=(0, .2, 0), seg=3, jit=.35)
json.dump(dict(bones=BN, J={k: [round(float(q), 4) for q in v] for k, v in J.items()}, parts=M, eyes=EYES, **X0), open(f'{OUT}/{NAME}.json', 'w')); open(f'{OUT}/{NAME}.bin', 'wb').write(b''.join(BLOB)); print(NAME, sum(d['n'] for d in M.values()), 'вершин', off // 1024, 'КБ')
