"""Собирает main.js: движок ohota-2 (рулетка, частицы, камера) + sceny.js. python sborka.py"""
import os, shutil
L = open('../ohota-2/main.js').read().split('\n'); g = lambda s, n=0: [l for l in L if l.startswith(s)][n]; o = L[:next(k for k, l in enumerate(L) if 'ночное море' in l)]
o[0] = '// Собрано sborka.py: движок ohota-2 + sceny.js. Править sceny.js'; i = next(k for k, l in enumerate(o) if l.startswith('const J = (n, k)')); o[i] = """const J = (n, k) => fetch(n).then(r => k ? r.arrayBuffer() : r.json()), TL = await J('out/tl.json'), LIPS = await J('out/lips.json'), RUL = QS.get('rul') !== '0', NAMES = ['star', 'drac', 'viy', 'grom', 'kosh', 'zeus', 'jez', 'pos'], TITLE = { star: 'ЗВЕЗДОЕД', drac: 'ДРАКУЛА', viy: 'ВИЙ', grom: 'ГРОМОБОЙ', kosh: 'КОЩЕЙ', zeus: 'ЗЕВС', jez: 'ЖЕЗТЫРНАК', pos: 'ПОСЕЙДОН' };
await document.fonts.load('900 40px R', 'Ж'); await document.fonts.load('900 40px R', 'A'); await document.fonts.ready;"""
j = next(k for k, l in enumerate(o) if l.startswith('const DATA = {}')); o[j] = """const DATA = {}; await Promise.all([...NAMES, 'boy'].map(async n => { const p = 'out/hero/' + n, [j, b] = await Promise.all([J(p + '.json'), J(p + '.bin', 1)]); DATA[n] = { j, b, geo: {} }; }));"""
s = '\n'.join(o); a = s.index('let FT = 0; const HERO = {};'); b = s.index('\n', a)
s = s[:a] + "let FT = 0; const HERO = {}; for (const n of NAMES) HERO[n] = make(n); const KID = make('boy', { jacket: '#ff8f1f', trim: '#5c2a0c', pants: '#2b3a55' }), ALL = [...Object.values(HERO), KID], { star: ST, grom: GR } = HERO;" + s[b:]
s = s.replace("if (n === 'boy' || n === 'dad') {", "if (n === 'boy') {").replace("['pos', 'aid', 'mino', 'anub'].includes(n)", "['pos', 'star', 'grom'].includes(n)")
a = s.index('const FIT = {'); b = s.index('\n', a); s = s[:a] + "const FIT = { star: 1.02, drac: 1.14, viy: 1.28, grom: 1.12, kosh: 1.05, zeus: 1.12, jez: .92, pos: .90 };" + s[b:]
s += '\n' + '\n'.join(["const FOR = new THREE.Group(), INT = new THREE.Group(); scene.add(FOR, INT);", g('const inst = '), g('const PT = '), g('const burst = '), g('const SMN = '), g('const plume = '), g('const SHD = '), g('const look = '), g('const tip = '), g('const lip = ').split(', VW = ')[0] + ';', g('const CL = {'), g('const flash = '), g('const streaks = '), g('const blit = ')]) + '\n' + open('sceny.js').read()
open('main.js', 'w').write(s)
for n, d in dict(drac=2, zeus=2, pos=2, boy=2, kosh=1, viy=1, jez=1).items():
    for e in ('json', 'bin'): shutil.copy(f'../ohota-{d}/out/hero/{n}.{e}', f'out/hero/{n}.{e}') if not os.path.exists(f'out/hero/{n}.{e}') else None
