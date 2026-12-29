"""Апа: python apa.py out/hero PYLIB. База — мальчик из ohota-1/nechist.py (рот, веки, руки), сверху платье, камзол с орнаментом, белый платок"""
import os, sys; _H = os.path.dirname(os.path.abspath(__file__)); _S = open(_H + '/../ohota-1/nechist.py').read(); _G = open(_H + '/../ohota-2/geroi.py').read(); sys.argv = [sys.argv[0], sys.argv[1], sys.argv[2], 'boy']; __file__ = _H + '/apa.py'; exec(_S[:_S.index("if NAME == 'jez':")])
i = _S.index("if NAME == 'boy':"); exec(_S[i:_S.index('json.dump(dict(bones=BN, J=')]); NAME = 'apa'; [M.pop(k, None) for k in ('hair', 'tuft', 'jacket', 'trim', 'pants', 'hand')]
sk, bl = '#ecb58e', '#e07a62'
# лицо: морщинки у глаз и на щеках
def fcol(v, n, W):
    x, y, z = np.abs(v[:, 0]), v[:, 1], v[:, 2]; c = mixc(np.repeat(rgb(sk)[None], len(v), 0), rgb(bl), np.clip(.62 * np.exp(-(((x - .105) / .040) ** 2 + ((y - .885) / .032) ** 2)) * (z > .06) + .4 * np.exp(-((x / .022) ** 2 + ((y - .912) / .02) ** 2)) * (z > .16), 0, 1)); w = 0 * x
    for k in range(3): w = np.maximum(w, ss(.0040, .0012, np.abs(y - (.952 + (k - 1) * .017 + (x - .128) * (k - 1) * .35))) * ss(.124, .130, x) * ss(.158, .148, x) * (z > .02))   # гусиные лапки
    for k in range(2): w = np.maximum(w, .8 * ss(.0036, .0010, np.abs(y - (1.066 + k * .018 + .006 * np.cos(x * 40)))) * ss(.075, .060, x) * (z > .08))   # лоб
    w = np.maximum(w, .9 * ss(.0040, .0012, np.abs(x - (.052 + (.905 - y) * .55))) * ss(.850, .858, y) * ss(.906, .898, y) * (z > .10)); return mixc(c, rgb('#9a5a42'), w * .75)
part('face', HD, .0052, .05, fcol, 'skin', None, .02)
exec(_G[_G.index('def soft_hands('):_G.index('def pockets(')]); soft_hands(sk)
# платье до пола с оборкой
def dcol(v, n, W): y = v[:, 1]; c = mixn('#8e1f3c', '#5e1230', ss(-.3, 1, np.cos(thz(v) * 14 + 2 * np.sin(y * 9)))); c = mixc(c, rgb('#ffd9a0'), .9 * ss(.013, .008, np.hypot(((thz(v) * 5.2 + np.floor(y / .052) * .5) % 1 - .5) * .19, (y % .052) - .026)) * (y < .40)); return mixc(c, rgb('#f0c458'), np.clip(ss(.006, .003, np.abs(y - .060)) + ss(.004, .002, np.abs(y - .080)), 0, 1))
part('dress', [cap((0, .52, 0), (0, .40, 0), .128, .150, 'pelvis'), (cap((0, .40, 0), (0, .05, 0), .150, .205, 'pelvis'), .06)], .0072, .05, dcol, 'cloth', lambda D, X: smax(smax(D, .022 - X[..., 1], .008), X[..., 1] - .53, .01), .05, lambda D, X: D + .010 * np.cos(np.arctan2(X[..., 0], X[..., 2]) * 14 + 2 * np.sin(X[..., 1] * 9)) * ss(.46, .16, X[..., 1]))
part('sleeve', [(ell(SH + A(.012, .004, 0), (.070, .066, .068), 'clav_l'), .03), (cap(SH, EL, .066, .060, 'uarm_l'), .03), (cap(EL, WR - d2 * .03, .060, .060, 'farm_l'), .03)], .0062, .03, lambda v, n, W: mixn('#8e1f3c', '#6a1632', ss(-.3, 1, np.sin(v[:, 1] * 90))), 'cloth', mir=True); part('cuff', mirror([(('c', WR - d2 * .045, WR - d2 * .026, .0615, .0635, 'farm_l'), .004)]), .0052, .004, lambda v, n, W: mixn('#f0c458', '#8e1f3c', ss(.2, .6, np.sin(thz(v - (WR if 1 else 0)) * 14))), 'cloth')
# камзол
def kcol(v, n, W):
    x, y, z = v.T; c = mixn('#17324f', '#0f2238', ss(-1, 1, nse(V2, v, 1.)))
    e = np.clip(ss(.011, .006, np.abs(np.abs(x) - .022)) * (z > 0) + ss(.008, .004, np.abs(y - .418)), 0, 1); o = np.zeros(len(v))
    for cy in (.475, .545, .615): d = np.hypot(np.abs(x) - .062, y - cy); o = np.maximum(o, ss(.0050, .0022, np.abs(d - .017)) * (1 - ss(.0, .008, np.abs(x) - .062) * ss(.0, .008, cy - y))); o = np.maximum(o, ss(.0045, .002, np.abs(np.abs(x) - .042)) * (np.abs(y - cy) < .026))
    return mixc(c, rgb('#f0c458'), np.clip(e + o * (z > .02), 0, 1))
part('kamzol', [ell((0, .60, 0), (.140, .150, .120), 'chest'), (cap((0, .52, 0), (0, .425, 0), .132, .150, 'pelvis'), .05)], .0052, .03, kcol, 'velvet', lambda D, X: smax(smax(D, .405 - X[..., 1], .006), -(X[..., 2] - .02) + 9 * (np.abs(X[..., 0]) > .0) * 0 - 9, .004), .02)
part('buttons', [(ell((0, y, .130 + .016 * (y < .5)), (.011, .011, .008), 'chest' if y > .5 else 'pelvis'), .001) for y in (.655, .60, .545, .49, .44)], .0036, .001, '#e8edf4', 'silver')
# белый платок: шапка, край у лица, концы на плечах
def pl(D, X): x, y, z = X[..., 0], X[..., 1], X[..., 2]; F = FF(X); D = F - .026 + .0045 * np.cos(np.arctan2(x, 1.0 - y) * 9 + z * 30) * ss(.05, -.05, z); D = smax(D, -.002 - F, .004); f = np.sqrt((x / .150) ** 2 + ((y - .945) / .152) ** 2) - 1; return smax(D, -np.maximum(f * .12, .035 - z), .008)
def pcol(v, n, W): x, y, z = v.T; c = mixn('#fffaf0', '#ddd2c0', ss(.2, 1, np.cos(np.arctan2(x, 1.0 - y) * 9 + z * 30)) * ss(.05, -.05, z)); f = np.sqrt((x / .150) ** 2 + ((y - .945) / .152) ** 2) - 1; q = ss(.03, .05, f) * ss(.17, .15, f) * (z > .02); a = np.arctan2(x, y - .945) * 13 / 6.283 % 1 - .5; return mixc(c, rgb('#c8283c'), q * (.35 + .65 * ss(.30, .22, np.abs(a))))
part('platok', [ell((0, .960, -.008), (.236, .240, .232), 'head')], .0054, .01, pcol, 'cloth', pl, .02)
def ucol(v, n, W): x, y, z = v.T; r = np.hypot(x, z); c = mixn('#fffaf0', '#d8ccb8', ss(-.2, 1, np.cos(thz(v) * 11 + y * 20))); low = .640 - .10 * ss(.0, .14, z) + .02 * np.abs(x) / .2; e = y - low; return mixc(c, rgb('#c8283c'), ss(.034, .028, e) * ss(.012, .016, e) * .95)
part('plechi', [ell((0, .700, .004), (.190, .118, .150), 'chest'), (cap((0, .74, .0), (0, .840, .01), .118, .108, 'neck'), .05)], .0058, .04, ucol, 'cloth', lambda D, X: smax(D, (.640 - .10 * ss(.0, .14, X[..., 2]) + .02 * np.abs(X[..., 0]) / .2) - X[..., 1], .006), .03, lambda D, X: D + .006 * np.cos(np.arctan2(X[..., 0], X[..., 2]) * 11 + X[..., 1] * 20))
part('brosh', [(ell((0, .700, .158), (.024, .024, .010), 'chest'), .002)], .0036, .002, '#eef2f8', 'silver'); part('kamen', [(ell((0, .700, .166), (.012, .012, .008), 'chest'), .001)], .0032, .001, '#d02038', 'wet')
part('sergi', mirror([(('c', A(.150, .868, .070), A(.152, .826, .076), .007, .011, 'head'), .003)]), .0036, .002, '#eef2f8', 'silver')
# седая прядь надо лбом
def sf(D, X): x, y, z = X[..., 0], X[..., 1], X[..., 2]; F = FF(X); D = F - .013 + .003 * np.cos(np.arctan2(np.abs(x) + .01, 1.2 - y) * 26); D = smax(D, -.004 - F, .003); return smax(smax(D, (1.062 - .045 * ss(.03, .13, np.abs(x))) - y, .006), .02 - z, .01)
part('sedina', [ell((0, .985, -.010), (.21, .205, .205), 'head')], .0048, .01, lambda v, n, W: mixn('#c8c6cc', '#f4f2f4', ss(-.2, 1, np.cos(np.arctan2(np.abs(v[:, 0]) + .01, 1.2 - v[:, 1]) * 26))), 'hair2', sf, .02)
for e in EYES: e['r'] = .0485; e['col'] = '#5a3418'
json.dump(dict(bones=BN, J={k: [round(float(q), 4) for q in v] for k, v in J.items()}, parts=M, eyes=EYES, **X0), open(f'{OUT}/apa.json', 'w')); open(f'{OUT}/apa.bin', 'wb').write(b''.join(BLOB)); print('apa', sum(d['n'] for d in M.values()), 'вершин', off // 1024, 'КБ', list(M))
