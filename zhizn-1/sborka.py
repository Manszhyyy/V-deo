"""Собирает main.js: движок из ohota-2/main.js (мальчик, камера, частицы, надписи) + komnata.js + sceny.js. python sborka.py"""
L = open('../ohota-2/main.js').read().split('\n'); g = lambda s, n=0: [l for l in L if l.startswith(s)][n]; o = L[:next(k for k, l in enumerate(L) if 'лаборатория с колбами' in l)]
o[0] = '// Собрано sborka.py: движок ohota-2 + komnata.js + sceny.js. Править их'; i = next(k for k, l in enumerate(o) if l.startswith('const J = (n, k)')); o[i] = "const J = (n, k) => fetch(n).then(r => k ? r.arrayBuffer() : r.json()), TL = await J('out/tl.json');"
j = next(k for k, l in enumerate(o) if l.startswith('const DATA = {}')); o[j] = "const DATA = {}; { const [j, b] = await Promise.all([J('out/hero/boy.json'), J('out/hero/boy.bin', 1)]); DATA.boy = { j, b, geo: {} }; }"
s = '\n'.join(o); a = s.index('let FT = 0; const HERO = {};'); b = s.index('\n', a)
s = s[:a] + "let FT = 0; const KID = make('boy', { jacket: '#ff8f1f', trim: '#5c2a0c', pants: '#2b3a55' }), OLD = make('boy', { jacket: '#77736c', trim: '#4a463f', pants: '#4b4a52' }), DRUG = make('boy', { jacket: '#2f9e6a', trim: '#123c2a', pants: '#3a3330' }), ALL = [KID, OLD, DRUG];" + s[b:]
s = s.replace("import { makePost }", "import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';\nimport { makePost }").replace("n === 'boy' || n === 'dad'", "n === 'boy'")
s += '\n'.join([g('const mesh = '), "const IO = new THREE.Object3D();", g('const PT = '), g('const burst = '), g('const SMN = '), g('const look = '), g('const tip = '), g('const CL = {'), g('const flash = '), g('const blit = ')]) + '\n' + open('komnata.js').read() + '\n' + open('sceny.js').read()
open('main.js', 'w').write(s)
