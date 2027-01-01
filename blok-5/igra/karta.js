// Карта «Порт»: своя. # стена, C контейнер, D два контейнера друг на друге, c ящик, b бочка, h бетонный блок, A/B точки, S/T старт
const KL = 2, KARTY = {
  port: { im: 'Порт', pro: 'контейнеры и корабль', tema: 'port', plan: `
##################################
#..b...........SSSS...........b..#
#.............SSSSSS.............#
#...CC..####..........####..c....#
#...CC..####....cc....####.......#
#.......####..........####....b..#
#.AAAAA...................BBBBB..#
#.AAAAA..c....DD..DD...#..BBBBB..#
#.AAcAA.......DD..DD...#..BBcBB..#
#.AAAAA..CC............#..BBBBB..#
#b.......CC....hh......#.........#
#..DD..........hh......###..######
#..DD....####......####..........#
#........####......####....CC....#
####..#######..cc..####.#..CC....#
#........##..........##.#........#
#..CC....##..........##....cc....#
#..CC........DD..........#......b#
#.......c....DD....CC....#..CC...#
#..............c...CC....#..CC...#
####..######........######..######
#.........##..b..c..##...........#
#..c......##........##........c..#
#................................#
#............TTTTTT..........b...#
#..............TTTT..............#
##################################` },
  gorod: { im: 'Белый город', pro: 'снег, арки и дома', tema: 'gorod', plan: `
##################################
#SSSS.......a........#iiiiii#....#
#SSSS..p....#........#iiiiii#..c.#
#.S.........#..CC....aiiiiiia....#
#...####aa###..CC....#iiiiii#..p.#
#...####..........c..###aa####a###
#...#...p......................b.#
#.c.#..AAAAA....####.....#..CC...#
#...a..AAAAA....#ii#.....#..CC...#
#...#..AAcAA....aiia.....###.....#
#...#..AAAAA....#ii#........a....#
#...####........####..hh....#.p..#
#b..####..DD....##..####....BBBBB#
#.........DD....##..####....BBBBB#
#...............##..........BBcBB#
####a####..c........CC......BBBBB#
#.......###aa####...CC..####..####
#iiiiii.#.......#.......#iii.....#
#iiiiii.#...c...a...c...#iii.....#
#iiiiii.a.......#.......aiii.h...#
#iiiiii.#.......#..######iii.h.c.#
#..c....####a####..######........#
#...............p..b.............#
#......................TTTTTTT...#
#...b...c..............TTTTTTT...#
#.......................p........#
##################################` },
};
let PLAN, NX, NZ_, X0, Z0, STENY = [], TOCHKI = {}, START = { S: [], T: [] }, SX, SZ, MOZHNO, TEMA;
const mir = (c, r) => [X0 + (c + .5) * KL, Z0 + (r + .5) * KL];
function pryam(ch) { // жадно собираем одинаковые клетки в прямоугольники
  const z = PLAN.map(r => [...r].map(c => c == ch)), o = [];
  for (let r = 0; r < NZ_; r++) for (let c = 0; c < NX; c++) if (z[r][c]) { let w = 1, h = 1; while (z[r][c + w]) w++; while (z[r + h] && [...Array(w)].every((_, k) => z[r + h][c + k])) h++; for (let a = 0; a < h; a++) for (let b = 0; b < w; b++) z[r + a][c + b] = false; o.push([c, r, w, h]); }
  return o;
}
function tverd(x, y, z, a, b, c) { STENY.push({ x0: x - a, x1: x + a, y0: y - b, y1: y + b, z0: z - c, z1: z + c }); }
const KCV = [0xb33a2e, 0x1e6882, 0xce8a2c, 0x3e4c6c, 0x34745a, 0xa8482e];
function konteiner(G, x, y, z, a, c, cv) { // длинной стороной вдоль z или x
  const t = new T3.Color(cv).multiplyScalar(.74).getHex(), v = c > a; G.k(x, y + 1.3, z, a - .03, 1.28, c - .03, cv);
  const L = v ? c : a, W = v ? a : c; for (let q = -L + .22; q < L - .1; q += .34) for (const s of [-1, 1]) v ? G.k(x + s * (W - .02), y + 1.3, z + q, .045, 1.1, .085, t) : G.k(x + q, y + 1.3, z + s * (W - .02), .085, 1.1, .045, t);
  for (const s of [-1, 1]) for (const e of [-1, 1]) { G.k(x + s * (a - .06), y + 1.3, z + e * (c - .06), .08, 1.3, .08, t); }
  for (const e of [.07, 2.53]) for (const s of [-1, 1]) { G.k(x + s * (a - .05), y + e, z, .07, .07, c, t); G.k(x, y + e, z + s * (c - .05), a, .07, .07, t); }
  for (const s of [-1, 1]) for (const q of [-.3, .3]) v ? G.k(x + q * W, y + 1.3, z + s * (L + .01), .03, 1.05, .03, 0xc9ccd2) : G.k(x + s * (L + .01), y + 1.3, z + q * W, .03, 1.05, .03, 0xc9ccd2);
}
function tekstura(w, h, f, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T3.CanvasTexture(c); t.colorSpace = T3.SRGBColorSpace; t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = T3.RepeatWrapping; t.repeat.set(...rep); } return t; }
// открыть карту: вернёт группу для сцены
function postroit(im, scena) {
  PLAN = KARTY[im].plan.trim().split('\n'); TEMA = KARTY[im].tema; NX = PLAN[0].length; NZ_ = PLAN.length; X0 = -NX * KL / 2; Z0 = -NZ_ * KL / 2; STENY = []; TOCHKI = {}; START = { S: [], T: [] };
  const sc = new T3.Group(), gor = TEMA == 'gorod';
  const G = new Geo(), S = new Geo(), W = NX * KL / 2, D = NZ_ * KL / 2; let nk = 0;
  if (gor) gorodSteny(G, S); else for (const [c, r, w, h] of pryam('#')) {
    const x = X0 + (c + w / 2) * KL, z = Z0 + (r + h / 2) * KL, a = w * KL / 2, b = h * KL / 2, kr = c == 0 && w == 1 || c == NX - 1 && w == 1 || (r == 0 || r == NZ_ - 1); const H = kr ? 2.6 : w > 2 && h > 2 || w * h > 5 ? 3.1 : 2.1;
    tverd(x, H, z, a, kr ? 12 : H, b); G.k(x, H, z, a, H, b, kr ? 0x8b8f99 : 0x9aa2ae, 0, .32); G.k(x, H * 2 + .09, z, a + .1, .12, b + .1, kr ? 0xdfa12e : 0x2c3e5c); G.k(x, .16, z, a + .05, .16, b + .05, 0x3b4150);
    if (!kr) { const t = 0x848c98; for (let q = -a + .3; q < a; q += .6) for (const s of [-1, 1]) G.k(x + q, H + .1, z + s * b, .09, H - .25, .05, t); for (let q = -b + .3; q < b; q += .6) for (const s of [-1, 1]) G.k(x + s * a, H + .1, z + q, .05, H - .25, .09, t); if (H > 3) for (let q = -a + 1; q < a; q += 2) for (const s of [-1, 1]) S.k(x + q, H * 2 - 1, z + s * (b + .03), .55, .3, .05, 0xffd08a, 0, 0); }
    else if (w > h) for (let q = -a + 2; q < a; q += 4) G.k(x + q, H, z + (r == 0 ? b : -b), .18, H, .14, 0x767b86); else for (let q = -b + 2; q < b; q += 4) G.k(x + (c == 0 ? a : -a), H, z + q, .14, H, .18, 0x767b86);
  }
  if (!gor) for (const ch of 'CD') for (const [c, r, w, h] of pryam(ch)) { const x = X0 + (c + w / 2) * KL, z = Z0 + (r + h / 2) * KL, n = ch == 'D' ? 2 : 1; tverd(x, 1.3 * n, z, w * KL / 2, 1.3 * n, h * KL / 2); for (let e = 0; e < n; e++) { const v = (nk + e) % 2; for (const s of [-1, 1]) v ? konteiner(G, x + s * w / 2, e * 2.6, z, w / 2, h, KCV[nk++ % 6]) : konteiner(G, x, e * 2.6, z + s * h / 2, w, h / 2, KCV[nk++ % 6]); } }
  for (const [c, r, w, h] of pryam('h')) { const x = X0 + (c + w / 2) * KL, z = Z0 + (r + h / 2) * KL; tverd(x, .55, z, w, .55, h * .45); G.k(x, .35, z, w, .35, h * .45, 0xa9acb2); G.k(x, .85, z, w - .1, .25, h * .3, 0xb9bcc2); for (let q = -w + .5; q < w; q += 1) for (const s of [-1, 1]) G.k(x + q, .85, z + s * h * .3, .2, .14, .02, (q * 2 | 0) % 2 ? 0xdfa12e : 0x24262c); }
  PLAN.forEach((l, r) => [...l].forEach((ch, c) => {
    const [x, z] = mir(c, r);
    if (ch == 'c') { const y = (c * 7 + r * 3) % 5 * .05 - .1; tverd(x, .6, z, .85, .6, .85); G.k(x, .6, z, .78, .58, .78, 0x8a6238, y); for (const e of [.1, 1.1]) G.k(x, e, z, .84, .09, .84, 0x62442a, y); for (const s of [-1, 1]) for (const e of [-1, 1]) G.k(x + s * .74, .6, z + e * .74, .09, .6, .09, 0x62442a, y); }
    if (ch == 'b') { tverd(x, .6, z, .5, .6, .5); const cv = (c + r) % 2 ? 0x28608f : 0xb03c2c; for (let q = 0; q < 3; q++) G.k(x, .6, z, .46, .58, .2, cv, q * Math.PI / 3); for (const e of [.35, .85]) for (let q = 0; q < 3; q++) G.k(x, e, z, .48, .03, .22, 0x3c4048, q * Math.PI / 3); }
    if (ch == 'S' || ch == 'T') START[ch].push([x, z]);
  }));
  for (const t of 'AB') { const [c, r, w, h] = (() => { let a = 99, b = 99, e = 0, f = 0; PLAN.forEach((l, r) => [...l].forEach((ch, c) => { if (ch == t) { a = Math.min(a, c); e = Math.max(e, c); b = Math.min(b, r); f = Math.max(f, r); } })); return [a, b, e - a + 1, f - b + 1]; })(), x = X0 + (c + w / 2) * KL, z = Z0 + (r + h / 2) * KL;
    TOCHKI[t] = { x, z, a: w * KL / 2, b: h * KL / 2, im: t == 'A' ? 'А' : 'Б' };
    const m = new T3.Mesh(new T3.PlaneGeometry(w * KL, h * KL), new T3.MeshLambertMaterial({ transparent: true, map: tekstura(512, 410, (g, W_, H_) => { g.strokeStyle = '#ffb02e'; g.lineWidth = 14; g.setLineDash([46, 26]); g.strokeRect(12, 12, W_ - 24, H_ - 24); g.font = '230px Rubik5,Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffb02edd'; g.fillText(t == 'A' ? 'А' : 'Б', W_ * .24, H_ / 2); }) })); m.rotation.x = -Math.PI / 2; m.position.set(x, .02, z); m.receiveShadow = true; sc.add(m);
    if (!gor) for (const s of [-1, 1]) { G.k(x + s * w, 2.2, Z0 + r * KL - .0, .09, 2.2, .09, 0x3b4150); S.k(x + s * w, 4.4, Z0 + r * KL, .3, .09, .16, 0xffe0a8, 0, 0); } }
  // что снаружи: корабль, краны, склад контейнеров
  if (gor) gorodVokrug(G, S); else {
  const K = (x, z, k) => { const c = 0xd8642a; for (const s of [-1, 1]) for (const e of [-1, 1]) G.k(x + s * 5 * k, 9 * k, z + e * 2 * k, .5 * k, 9 * k, .5 * k, c); G.k(x, 18 * k, z, 6 * k, .7 * k, 2.6 * k, c); G.k(x + 4 * k, 19.2 * k, z, 17 * k, .6 * k, .7 * k, c); G.k(x, 23 * k, z, .5 * k, 4 * k, .5 * k, c); for (const s of [-1, 1]) G.box(new T3.Matrix4().makeRotationZ(-s * .42).setPosition(x + s * 7 * k, 23 * k, z), [7.6 * k, .16 * k, .16 * k], c); G.k(x + 7 * k, 16.6 * k, z, 1.2 * k, 1.1 * k, 1 * k, 0xe6e8e6); S.k(x, 27.2 * k, z, .4 * k, .4 * k, .4 * k, 0xff4030, 0, 0); };
  K(-22, -D - 16, 1); K(20, -D - 24, 1.25); K(W + 20, 14, 1.1);
  G.k(-W - 13, 4, -4, 9, 5.5, 34, 0x22324e); G.k(-W - 13, .4, -4, 9.2, 1.3, 34.2, 0x96302a); G.k(-W - 13, 9.8, -4, 9.2, .3, 34.2, 0xe2e2dc); G.k(-W - 13, 14, 18, 6, 4.2, 6, 0xd6d8d6); G.k(-W - 13, 20, 18, 1.5, 2.4, 1.5, 0xe6782c); for (let q = 0; q < 5; q++) S.k(-W - 6.9, 15.6, 13.6 + q * 2.2, .08, .55, .7, 0xffdc96, 0, 0); for (let q = 0; q < 10; q++) S.k(-W - 3.9, 6.6, -32 + q * 5.6, .08, .35, .35, 0xffd08a, 0, 0);
  for (let q = 0; q < 13; q++) { const x = -30 + q * 5.2, n = 1 + (q * 5) % 3; for (let e = 0; e < n; e++) { konteiner(G, x, e * 2.6, D + 5, 2.4, 1.2, KCV[(q * 2 + e) % 6]); if (q % 2) konteiner(G, W + 5, e * 2.6, x * .8, 1.2, 2.4, KCV[(q + e * 2) % 6]); } }
  }
  const M = new T3.Mesh(G.geom(), MAT); M.castShadow = M.receiveShadow = true; sc.add(M); sc.add(new T3.Mesh(S.geom(), new T3.MeshBasicMaterial({ vertexColors: true })));
  // асфальт
  const zem = new T3.Mesh(new T3.PlaneGeometry(NX * KL, NZ_ * KL), new T3.MeshLambertMaterial({ map: tekstura(1024, 830, (g, w, h) => { g.fillStyle = gor ? '#dfe6ee' : '#7d818d'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${i % 2 ? gor ? '120,150,190' : '20,24,34' : gor ? '255,255,255' : '170,170,180'},${.02 + .05 * Math.random()})`; g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, 6 + Math.random() * 46, 4 + Math.random() * 26, Math.random() * 3, 0, 7); g.fill(); } if (gor) { sledy(g, w, h); return; } g.strokeStyle = '#5b5f6b'; g.lineWidth = 1.5; for (let x = 0; x < w; x += 120) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 120) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.strokeStyle = '#d8aa3ccc'; g.lineWidth = 4; g.setLineDash([22, 16]); for (const x of [.40, .60]) { g.beginPath(); g.moveTo(w * x, h * .05); g.lineTo(w * x, h * .95); g.stroke(); } }) })); zem.rotation.x = -Math.PI / 2; zem.receiveShadow = true; sc.add(zem);
  const more = new T3.Mesh(new T3.PlaneGeometry(400, 400), new T3.MeshLambertMaterial({ color: gor ? 0xdbe3ec : 0x3a4660 })); more.rotation.x = -Math.PI / 2; more.position.y = -.3; sc.add(more);
  // небо и свет
  const nebo = gor ? [[0, '#7fa6cf'], [.4, '#b9cbe0'], [.6, '#f2dcc8'], [1, '#f7e6d6']] : [[0, '#2c5aa8'], [.38, '#7f86c0'], [.56, '#f0a07c'], [.66, '#ffc38c'], [1, '#ffcf9c']];
  scena.background = tekstura(8, 512, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); nebo.forEach(a => q.addColorStop(...a)); g.fillStyle = q; g.fillRect(0, 0, w, h); }); scena.fog = new T3.Fog(gor ? 0xe6e0de : 0xe8a888, 45, 200);
  sc.add(new T3.HemisphereLight(gor ? 0xe6f0ff : 0xd6e0ff, gor ? 0xc8b8a8 : 0x9a8478, gor ? 2.3 : 2.5)); const sv = new T3.DirectionalLight(gor ? 0xfff0dc : 0xffdcb0, gor ? 2.5 : 3.4); sv.position.set(-34, 46, 26); sv.castShadow = true; sv.shadow.mapSize.set(2048, 2048); Object.assign(sv.shadow.camera, { left: -48, right: 48, top: 44, bottom: -44, near: 5, far: 130 }); sv.shadow.bias = -.0012; sv.shadow.normalBias = .05; sc.add(sv);
  setka(); return sc;
}
function sledy(g, w, h) { // снег: дорожки следов и плитка на точках
  const k = w / (NX * KL), pr = ch => pryam(ch).forEach(([c, r, a, b]) => { g.fillStyle = ch == 'i' ? '#c9a07a' : '#cfd8d6'; g.fillRect(c * KL * k, r * KL * k, a * KL * k, b * KL * k); g.strokeStyle = ch == 'i' ? '#a98260' : '#aeb9b8'; g.lineWidth = 1; for (let x = 0; x <= a * KL; x++) { g.beginPath(); g.moveTo((c * KL + x) * k, r * KL * k); g.lineTo((c * KL + x) * k, (r + b) * KL * k); g.stroke(); } for (let y = 0; y <= b * KL; y++) { g.beginPath(); g.moveTo(c * KL * k, (r * KL + y) * k); g.lineTo((c + a) * KL * k, (r * KL + y) * k); g.stroke(); } if (ch == 'i' && a > 2) { const x = (c * KL + 1.4) * k, y = (r * KL + 1.2) * k, W_ = (a * KL - 2.8) * k, H_ = (b * KL - 2.4) * k; g.fillStyle = '#7c2c2c'; g.fillRect(x, y, W_, H_); g.strokeStyle = '#e0b860'; g.lineWidth = 4; g.strokeRect(x + 7, y + 7, W_ - 14, H_ - 14); g.fillStyle = '#e0b860'; for (let q = 1; q < 6; q++) { g.save(); g.translate(x + W_ * q / 6, y + H_ / 2); g.rotate(.785); g.fillRect(-7, -7, 14, 14); g.restore(); } } }); pr('i'); pr('A'); pr('B');
  g.fillStyle = 'rgba(120,145,180,.35)'; for (let q = 0; q < 26; q++) { let x = Math.random() * w, y = Math.random() * h, a = Math.random() * 6.3; for (let i = 0; i < 26; i++) { a += (Math.random() - .5) * .3; x += Math.cos(a) * 9; y += Math.sin(a) * 9; g.save(); g.translate(x + Math.cos(a + 1.57) * (i % 2 ? 4 : -4), y + Math.sin(a + 1.57) * (i % 2 ? 4 : -4)); g.rotate(a); g.fillRect(-3, -1.6, 6, 3.2); g.restore(); } }
}
function gorodSteny(G, S) {
  const P1 = 0xd8b48e, P2 = 0xc79c76, NIZ = 0x6fa0b4, SNEG = 0xf2f6fa, DER = 0x6b4a34, okno = (x, y, z, n, k) => { const q = (X, Z, a, b, c, cv, o = G) => o.k(x + (n ? X : Z), y + b[0], z + (n ? Z : X), n ? a : c, b[1], n ? c : a, cv, 0, o == S ? 0 : .2); q(0, 0, .62, [0, .72], .04, DER); q(0, k * .03, .5, [0, .6], .04, 0xffdca0, S); q(0, k * .06, .04, [0, .6], .03, DER); q(0, k * .06, .5, [0, .04], .03, DER); for (const s of [-1, 1]) q(s * .9, k * .05, .26, [0, .74], .05, 0x3e7888); q(0, k * .1, .74, [-.8, .06], .12, SNEG); };
  for (const [c, r, w, h] of pryam('#')) { const x = X0 + (c + w / 2) * KL, z = Z0 + (r + h / 2) * KL, a = w * KL / 2, b = h * KL / 2, kr = c == 0 && w == 1 || c == NX - 1 && w == 1 || r == 0 || r == NZ_ - 1, H = kr ? 2.9 : w * h > 5 && Math.min(w, h) > 1 ? 3.3 : 2.5, cv = (c * 3 + r) % 3 ? P1 : P2;
    tverd(x, H, z, a, kr ? 12 : H, b); G.k(x, H, z, a, H, b, cv, 0, .12); G.k(x, .62, z, a + .03, .62, b + .03, NIZ, 0, .25); G.k(x, 1.27, z, a + .045, .04, b + .045, 0xe8e0d2); G.k(x, H * 2, z, a + .14, .13, b + .14, 0xb98c68); G.k(x, H * 2 + .2, z, a + .1, .1, b + .1, SNEG, 0, .06);
    for (const k of [-1, 1]) { for (let q = -a + 2; q < a - .9; q += 4) if (!kr || z * k < 0) okno(x + q, H > 3 ? 4.3 : 3.2, z + k * (b + .02), 1, k); for (let q = -b + 2; q < b - .9; q += 4) if (!kr || x * k < 0) okno(x + k * (a + .02), H > 3 ? 4.3 : 3.2, z + q, 0, k); }
    for (let q = 0; q < (a + b) * 1.2; q++) { const k = Math.random() < .5 ? 1 : -1, v = Math.random() * 1.6 + 1.6; Math.random() < a / (a + b) ? G.k(x + rnd(a - .4, -a + .4), v, z + k * b, .34, .13, .025, P2) : G.k(x + k * a, v, z + rnd(b - .4, -b + .4), .025, .13, .34, P2); } }
  for (const [c, r, w, h] of pryam('a')) { const x = X0 + (c + w / 2) * KL, z = Z0 + (r + h / 2) * KL, a = w * KL / 2, b = h * KL / 2, v = PLAN[r][c - 1] == '#' || PLAN[r][c + w] == '#'; tverd(x, 3.75, z, a, 1.15, b); G.k(x, 3.75, z, a, 1.15, b, P2); G.k(x, 4.95, z, a + .1, .1, b + .1, SNEG); // арка ступеньками
    for (const s of [-1, 1]) for (const [d, y, e] of [[.14, 1.3, 1.3], [.34, 2.3, .32], [.6, 2.5, .14]]) v ? G.k(x + s * (a - d / 2), y, z, d / 2, e, b * .86, 0xe2c6a4) : G.k(x, y, z + s * (b - d / 2), a * .86, e, d / 2, 0xe2c6a4); }
  for (const [c, r, w, h] of pryam('i')) { const x = X0 + (c + w / 2) * KL, z = Z0 + (r + h / 2) * KL; tverd(x, 3.55, z, w, .15, h); G.k(x, 3.55, z, w, .15, h, 0xe8d8c0); G.k(x, 3.8, z, w, .1, h, SNEG); S.k(x, 3.3, z, .5, .05, .5, 0xfff0c8, 0, 0); for (let q = -w + .6; q < w; q += 1.4) G.k(x + q, 3.32, z, .09, .08, h, DER); }
  for (const [c, r, w, h] of pryam('C')) { const x = X0 + (c + w / 2) * KL, z = Z0 + (r + h / 2) * KL; tverd(x, 1.3, z, w, 1.3, h); for (let y = 0; y < 9; y++) for (let q = 0; q < 6; q++) y % 2 ? G.k(x - w + .3 + q * (w * 2 - .6) / 5, .14 + y * .28, z, .26, .12, h, 0xa8794c) : G.k(x, .14 + y * .28, z - h + .3 + q * (h * 2 - .6) / 5, w, .12, .26, 0xb98a58); G.k(x, 2.62, z, w - .1, .08, h - .1, SNEG); }
  for (const [c, r, w, h] of pryam('D')) { const x = X0 + (c + w / 2) * KL, z = Z0 + (r + h / 2) * KL; tverd(x, 3, z, w, 3, h); G.k(x, 3, z, w, 3, h, P1); G.k(x, .62, z, w + .03, .62, h + .03, NIZ); G.k(x, 6, z, w + .2, .16, h + .2, 0xe8e0d2); for (let q = 0; q < 5; q++) for (const u of [0, Math.PI / 4]) G.k(x, 6.3 + q * .42, z, (w - .1) * Math.cos(q * .3) * .78, .22, (h - .1) * Math.cos(q * .3) * .78, 0x3e8fa8, u); G.k(x, 8.6, z, .08, .4, .08, 0xe0b860); for (const k of [-1, 1]) { okno(x, 4, z + k * (h + .02), 1, k); okno(x + k * (w + .02), 4, z, 0, k); } }
  PLAN.forEach((l, r) => [...l].forEach((ch, c) => { if (ch != 'p') return; const [x, z] = mir(c, r); palma(G, x, z); tverd(x, 2, z, .28, 2, .28); G.k(x, .18, z, .8, .18, .8, 0xe8e0d2); }));
  // гирлянды
  for (let q = 0; q < 7; q++) { const x = -26 + q * 8.5, z = -20 + (q * 11) % 40; for (let i = 0; i <= 12; i++) S.k(x + i * .7, 5.2 - Math.sin(i / 12 * Math.PI) * .7, z, .06, .08, .06, [0xffd060, 0xff6050, 0x60d0ff, 0x80f080][i % 4], 0, 0); }
}
function palma(G, x, z) { for (let q = 0; q < 8; q++) G.k(x + Math.sin(q * .35) * .12, .5 + q * .55, z, .17 - q * .008, .3, .17 - q * .008, q % 2 ? 0x8a6844 : 0x7a5a3a, q * .4); for (let q = 0; q < 8; q++) { const a = q * Math.PI / 4; for (let e = 0; e < 4; e++) G.box(new T3.Matrix4().makeRotationY(-a).multiply(new T3.Matrix4().makeRotationZ(.25 - e * .33)).setPosition(x + .08 + Math.cos(a) * (.35 + e * .55), 4.85 + .12 - e * e * .1, z + Math.sin(a) * (.35 + e * .55)), [.32, .04, .2 - e * .03], e % 2 ? 0x4c8a4a : 0x3c7440); } }
function gorodVokrug(G, S) { const W = NX * KL / 2, D = NZ_ * KL / 2; for (let q = 0; q < 46; q++) { const a = q / 46 * Math.PI * 2, x = Math.cos(a) * (W + 13 + (q * 7) % 9), z = Math.sin(a) * (D + 13 + (q * 5) % 9), h = 3.5 + (q * 13) % 5; G.k(x, h, z, 3.4, h, 3.4, [0xd8b48e, 0xc79c76, 0xe2c6a4][q % 3], 0, .1); G.k(x, h * 2 + .2, z, 3.6, .2, 3.6, 0xf2f6fa); for (let e = 0; e < 3; e++) S.k(x * (1 - 3.5 / Math.hypot(x, z)) + (e - 1) * .01, h * 1.4, z * (1 - 3.5 / Math.hypot(x, z)), .4, .6, .4, 0xffdca0, a, 0); if (q % 7 == 0) { G.k(x, h * 2 + 5, z, 1.1, 5, 1.1, 0xe8e0d2); G.k(x, h * 2 + 10.3, z, 1.5, .3, 1.5, 0x3e8fa8); G.k(x, h * 2 + 11.4, z, .8, .9, .8, 0x3e8fa8); } } }
// луч по стенам
function luch(o, d, max) { let b = max, nx = 0, ny = 0, nz = 0; const ix = 1 / (d.x || 1e-9), iy = 1 / (d.y || 1e-9), iz = 1 / (d.z || 1e-9);
  for (const s of STENY) { let a = (s.x0 - o.x) * ix, e = (s.x1 - o.x) * ix; if (a > e) [a, e] = [e, a]; let t0 = a, t1 = e, q = 0; a = (s.y0 - o.y) * iy; e = (s.y1 - o.y) * iy; if (a > e) [a, e] = [e, a]; if (a > t0) { t0 = a; q = 1; } if (e < t1) t1 = e; a = (s.z0 - o.z) * iz; e = (s.z1 - o.z) * iz; if (a > e) [a, e] = [e, a]; if (a > t0) { t0 = a; q = 2; } if (e < t1) t1 = e; if (t0 <= t1 && t0 > 0 && t0 < b) { b = t0; nx = q == 0 ? -Math.sign(d.x) : 0; ny = q == 1 ? -Math.sign(d.y) : 0; nz = q == 2 ? -Math.sign(d.z) : 0; } }
  if (d.y < 0) { const t = -o.y * iy; if (t > 0 && t < b) { b = t; nx = nz = 0; ny = 1; } } return { t: b, n: [nx, ny, nz], hit: b < max }; }
const _d = V3(); function vidno(a, b) { _d.subVectors(b, a); const l = _d.length(); _d.divideScalar(l || 1); return luch(a, _d, l).t >= l - .02; }
const vStene = (x, y0, y1, z, r) => STENY.find(s => x + r > s.x0 && x - r < s.x1 && z + r > s.z0 && z - r < s.z1 && y1 > s.y0 && y0 < s.y1);
// поиск дороги для ботов: сетка 1 м
function setka() { SX = NX * KL; SZ = NZ_ * KL; MOZHNO = new Uint8Array(SX * SZ); for (let j = 0; j < SZ; j++) for (let i = 0; i < SX; i++) MOZHNO[j * SX + i] = vStene(X0 + i + .5, .1, 1.7, Z0 + j + .5, .42) ? 0 : 1; }
const kl = (x, z) => [zazh(Math.floor(x - X0), 0, SX - 1), zazh(Math.floor(z - Z0), 0, SZ - 1)];
function blizh(x, z) { const [a, b] = kl(x, z); for (let r = 0; r < 8; r++) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (Math.max(Math.abs(i), Math.abs(j)) == r) { const q = (b + j) * SX + a + i; if (a + i >= 0 && a + i < SX && MOZHNO[q]) return q; } return -1; }
function pole(x, z) { // расстояния от цели до всех клеток
  const D = new Float32Array(SX * SZ).fill(1e9), s = blizh(x, z); if (s < 0) return D; let Q = [s]; D[s] = 0; for (let h = 0; h < Q.length; h++) { const q = Q[h], i = q % SX, j = q / SX | 0; for (const [a, b, w] of [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.42], [1, -1, 1.42], [-1, 1, 1.42], [-1, -1, 1.42]]) { const n = (j + b) * SX + i + a; if (i + a < 0 || i + a >= SX || !MOZHNO[n] || (a && b && (!MOZHNO[j * SX + i + a] || !MOZHNO[(j + b) * SX + i]))) continue; const t = D[q] + w; if (t < D[n] - .01) { D[n] = t; Q.push(n); } } } return D; }
function shagPolya(D, x, z) { let q = blizh(x, z), i = q % SX, j = q / SX | 0, v = D[q]; for (let k = 0; k < 3; k++) { let b = q, bv = v; for (const [a, e] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const n = (j + e) * SX + i + a; if (i + a < 0 || i + a >= SX || n < 0 || n >= D.length) continue; if (a && e && (!MOZHNO[j * SX + i + a] || !MOZHNO[(j + e) * SX + i])) continue; if (D[n] < bv) { bv = D[n]; b = n; } } if (b == q) break; q = b; v = bv; i = q % SX; j = q / SX | 0; } return [X0 + i + .5, Z0 + j + .5, v]; }
