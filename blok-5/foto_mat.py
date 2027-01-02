"""Материалы карты из сканов Poly Haven (CC0): python foto_mat.py <папка t> → igra/mat/<имя>_{c,n,o}.webp"""
import cv2, numpy as np, sys
T = sys.argv[1]; Q = {'kirp': ('sandstone_blocks_05', (196, 172, 142), .35), 'kam': ('white_sandstone_blocks_02', (200, 184, 160), .35), 'sht': ('damaged_plaster', (206, 186, 164), .55), 'sh2': ('rough_plaster_broken', (214, 200, 180), .75), 'zem': ('cobblestone_floor_08', (128, 122, 116), .5), 'sneg': ('snow_02', (226, 232, 242), .9), 'plit': ('stone_pavers', (164, 152, 138), .7), 'der': ('weathered_brown_planks', (150, 124, 98), .7)}
R = lambda i, m, f=1: cv2.resize(cv2.imread(f'{T}/{i}_{m}.jpg', f), (1024, 1024), interpolation=cv2.INTER_AREA)
for n, (i, cv, k) in Q.items():
    c = (R(i, 'Diffuse') / 255.) ** 2.2; m = c.reshape(-1, 3).mean(0); g = (np.array(cv[::-1]) / 255.) ** 2.2; c = c * ((g / m) ** k * (g.mean() / m.mean()) ** (1 - k)); c = np.clip(c, 0, 1) ** (1 / 2.2)
    if n == 'sneg': c = .5 * c + .5 * c.mean((0, 1))
    h = R(i, 'Displacement', 0).astype(np.float32); a, b = np.percentile(h, (1, 99)); h = np.clip((h - a) / (b - a + 1e-6), 0, 1); o = np.stack([h * 255, R(i, 'Rough', 0), R(i, 'AO', 0)], -1)
    for t, x, q in (('c', c * 255, 84), ('n', R(i, 'nor_gl'), 86), ('o', o, 78)): cv2.imwrite(f'igra/mat/{n}_{t}.webp', np.clip(x, 0, 255).astype('u1'), [cv2.IMWRITE_WEBP_QUALITY, q])
