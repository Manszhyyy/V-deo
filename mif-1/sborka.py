"""Собирает main.js: движок ohota-2 (рулетка, частицы, камера) + sceny.js. python sborka.py"""
import os, shutil
L = open('../ohota-2/main.js').read().split('\n'); g = lambda s, n=0: [l for l in L if l.startswith(s)][n]; o = L[:next(k for k, l in enumerate(L) if 'ночное море' in l)]
o[0] = '// Собрано sborka.py: движок ohota-2 + sceny.js. Править sceny.js'; i = next(k for k, l in enumerate(o) if l.startswith('const J = (n, k)')); o[i] = """const J = (n, k) => fetch(n).then(r => k ? r.arrayBuffer() : r.json()), TL = await J('out/tl.json'), LIPS = await J('out/lips.json'), RUL = QS.get('rul') !== '0', NAMES = ['tif', 'med', 'aid', 'krat', 'mino', 'zeus', 'anub', 'pos'], TITLE = { tif: 'ТИФОН', med: 'МЕДУЗА', aid: 'АИД', krat: 'КРАТОС', mino: 'МИНОТАВР', zeus: 'ЗЕВС', anub: 'АНУБИС', pos: 'ПОСЕЙДОН' };
await document.fonts.load('900 40px R', 'Ж'); await document.fonts.load('900 40px R', 'A'); await document.fonts.ready;"""
j = next(k for k, l in enumerate(o) if l.startswith('const DATA = {}')); o[j] = """const DATA = {}; await Promise.all(NAMES.map(async n => { const p = 'out/hero/' + n, [j, b] = await Promise.all([J(p + '.json'), J(p + '.bin', 1)]); DATA[n] = { j, b, geo: {} }; }));"""
s = '\n'.join(o); a = s.index('let FT = 0; const HERO = {};'); b = s.index('\n', a)
s = s[:a] + "let FT = 0; const HERO = {}; for (const n of NAMES) HERO[n] = make(n); const KID = null, ALL = Object.values(HERO), { tif: TI, krat: KR } = HERO;" + s[b:]
s = s.replace("if (n === 'boy' || n === 'dad') {", "if (n === 'boy') {").replace("['pos', 'aid', 'mino', 'anub'].includes(n)", "['pos', 'aid', 'mino', 'anub', 'krat', 'tif'].includes(n)")
a = s.index('const FIT = {'); b = s.index('\n', a); s = s[:a] + "const FIT = { tif: 1.02, med: 1.10, aid: .94, krat: 1.10, mino: 1.02, zeus: 1.12, anub: 1.02, pos: .90 };" + s[b:]
s += '\n' + '\n'.join(["const FOR = new THREE.Group(), INT = new THREE.Group(); scene.add(FOR, INT);", g('const inst = '), g('const PT = '), g('const burst = '), g('const SMN = '), g('const plume = '), g('const SHD = '), g('const look = '), g('const tip = '), g('const lip = ').split(', VW = ')[0] + ';', g('const CL = {'), g('const flash = '), g('const streaks = '), g('const blit = ')]) + '\n' + open('sceny.js').read()
open('main.js', 'w').write(s)
for n, d in dict(med=2, aid=2, mino=2, zeus=2, anub=2, pos=2).items():
    for e in ('json', 'bin'): shutil.copy(f'../ohota-{d}/out/hero/{n}.{e}', f'out/hero/{n}.{e}') if not os.path.exists(f'out/hero/{n}.{e}') else None
