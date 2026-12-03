// ---------------------------------------------------------------- реклама-пример «Пенка»: people, props, places (1080×1920)
const GUY = { kit: 'hoodie', col: '#4a6a9a', pants: '#2a3040', shoes: '#f0f0f0', face: { hair: '#2a1a10', style: 'curly', eye: '#2a1a12' }, skin: '#e2b08a', logo: '#ffd23a' };
const BAR = { kit: 'hoodie', col: '#6a4430', pants: '#2a2a30', shoes: '#1a1a1e', face: { fem: true, long: true, hair: '#3a2014', eye: '#2a1a12' }, skin: '#ecc4a4' };
const CREAM = '#f6e7cf', BROWN = '#5a3420', ORANGE = '#ff8a3a';
function skyV(c1, c2, c3) { g.fillStyle = grad(0, 0, 0, H, c3 ? [[0, c1], [.45, c2], [1, c3]] : [[0, c1], [1, c2]]); g.fillRect(0, 0, W, H); }
function tag(txt, x, y, col, a, sz = 54, rot = -.04) { if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a); g.font = `900 ${sz}px Rubik`; const w = g.measureText(txt).width + 60; g.translate(x, y); g.rotate(rot); const k = .6 + .4 * eo(Math.min(1, a)) + .08 * Math.sin(Math.min(1, a) * Math.PI); g.scale(k, k); F(R(-w / 2, -sz * .8, w, sz * 1.6, 18), col, 6, '#000'); textC(txt, 0, 0, sz, '#fff', 900); g.restore(); }
function handAt(x, yf, s, p, near, d = 1) { const [a1, a2] = near ? p.na : p.fa, sx = near ? 22 : -18, sy = -TOR + 14, [ex, ey] = pt(sx, sy, a1, AR1), [hx, hy] = pt(ex, ey, a1 + a2, AR2); return [x + d * s * hx, yf + s * (-(LG1 + LG2) + hy)]; }
function cup(x, y, s, heart = 1, t = 0, steam = 1) {   // a latte cup on a saucer, seen a little from above; heart foam art
  g.save(); g.translate(x, y); g.scale(s, s);
  F(E(0, 150, 230, 46), '#f4f0ea', 6); F(L([[-170, -40], [170, -40], [130, 150, 0, 160], [-130, 150, -170, -40]]), '#fbfaf6', 6); F(L([[165, 0], [260, 0, 250, 70], [240, 120, 130, 110]], false), null, 22, '#fbfaf6'); F(L([[165, 0], [260, 0, 250, 70], [240, 120, 130, 110]], false), null, 6, '#1d1519');
  F(E(0, -40, 170, 44), '#b07a4a', 6); F(E(0, -40, 150, 36), '#c8925e', 0);
  if (heart > 0) { g.save(); g.translate(0, -40); g.scale(heart, heart * .45); F(() => { g.moveTo(0, 50); g.bezierCurveTo(-90, -10, -60, -80, 0, -40); g.bezierCurveTo(60, -80, 90, -10, 0, 50); }, '#f6ecdc', 0); g.restore(); }
  if (steam > 0) { g.save(); g.globalAlpha = .55 * steam; g.strokeStyle = '#fff'; g.lineWidth = 12; g.lineCap = 'round'; for (let i = -1; i <= 1; i++) { g.beginPath(); for (let k = 0; k < 12; k++) { const yy = -100 - k * 18, xx = i * 60 + Math.sin(k * .7 + t * 3 + i) * 16; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } g.restore(); }
  g.restore(); }
function croissant(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); F(L([[-110, 20], [-90, -40, 0, -50], [90, -40, 110, 20], [60, 40], [0, 10, -60, 40]]), '#e0a050', 5); for (const sx of [-55, 0, 55]) line([[sx - 10, -40], [sx + 10, 22]], 4, '#b07028'); g.restore(); }
function steamAt(x, y, t, a = .5) { g.save(); g.globalAlpha = a; g.strokeStyle = '#fff'; g.lineWidth = 7; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { g.beginPath(); for (let k = 0; k < 9; k++) { const yy = y - k * 14, xx = x + (i - 1) * 40 + Math.sin(k * .8 + t * 3 + i) * 10; k ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } g.restore(); }
function sign(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); F(R(-230, -70, 460, 140, 70), BROWN, 7); textC('ПЕНКА', 30, 4, 84, CREAM, 900); F(E(-160, 0, 40, 34), CREAM, 5); F(E(-160, -14, 36, 12), '#c8925e', 3); g.restore(); }
function battery(x, y, k, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; F(R(x - 150, y - 60, 280, 120, 22), '#16161c', 7, '#fff'); F(R(x + 130, y - 26, 26, 52, 8), '#fff', 0); const col = k < .2 ? '#ff3b3b' : k < .6 ? '#ffd23a' : '#3ad46a';
  if (k > .01) F(R(x - 136, y - 46, 252 * k, 92, 14), col, 0); else if (Math.sin(NOWT * 10) > 0) F(R(x - 136, y - 46, 18, 92, 6), '#ff3b3b', 0); textC('СИЛЫ ' + Math.round(k * 100) + '%', x, y + 110, 46, '#fff', 900); g.restore(); }
let NOWT = 0;
function bedroom(t) { g.fillStyle = '#f0d6b4'; g.fillRect(0, 0, W, H); for (let i = 0; i < 12; i++) F(R(i * 96, 0, 46, 1560), 'rgba(255,255,255,.12)', 0);
  F(R(70, 360, 380, 520, 12), '#bfe2f4', 7); F(E(340, 520, 70, 70), '#fff4c8', 0); glowAt(340, 520, 300, 'rgba(255,240,190,.5)'); line([[260, 360], [260, 880]], 8); line([[70, 620], [450, 620]], 8);
  F(L([[40, 330], [150, 330], [120, 900], [40, 920]]), '#e86a5a', 6); F(L([[480, 330], [370, 330], [400, 900], [480, 920]]), '#e86a5a', 6); F(R(30, 316, 470, 26, 10), '#8a5a3a', 5);
  F(R(0, 1410, W, 510), '#b88a62', 0); for (let i = 0; i < 10; i++) line([[0, 1450 + i * 50], [W, 1450 + i * 50]], 3, 'rgba(90,50,20,.25)');
  glowAt(400, 1300, 700, 'rgba(255,220,160,.25)'); }
function bed() { F(R(240, 1300, 40, 300, 10), '#7a4e2e', 6); F(R(250, 1500, 800, 90, 20), '#8a5a3a', 6); F(R(260, 1470, 790, 60, 24), '#f4f4f8', 6); F(L([[560, 1470], [1060, 1460], [1060, 1540], [600, 1540]]), '#5a8ad0', 6); F(R(290, 1420, 180, 60, 26), '#fff', 6); }
function street(t) { skyV('#8ac8f0', '#e8f4fa'); for (let i = 0; i < 3; i++) F(E(((i * 380 + t * 15) % 1400) - 150, 260 + i * 90, 130, 34), 'rgba(255,255,255,.85)', 0);
  F(R(-20, 420, 560, 1180, 0), '#d8c0a0', 6); for (let r = 0; r < 4; r++) for (let i = 0; i < 2; i++) F(R(60 + i * 230, 500 + r * 230, 150, 160, 6), '#8ab8d8', 5);
  F(R(500, 560, 600, 1040, 0), '#e8ddd0', 6); F(R(560, 1000, 480, 420, 10), '#ffd89a', 7); glowAt(800, 1210, 300, 'rgba(255,200,120,.45)'); for (let i = 0; i < 3; i++) F(E(640 + i * 150, 1300, 40, 50), 'rgba(90,52,32,.35)', 0);
  for (let i = 0; i < 8; i++) F(L([[520 + i * 70, 880], [590 + i * 70, 880], [600 + i * 70, 960], [510 + i * 70, 960]]), i % 2 ? CREAM : '#c84a3a', 5);
  sign(800, 760, .95); steamAt(650, 690, t, .5);
  F(R(0, 1580, W, 340), '#9a9aa2', 0); F(R(0, 1560, W, 30), '#c8c8d0', 0); for (let i = 0; i < 6; i++) line([[i * 200, 1590], [i * 200 - 60, 1920]], 4, 'rgba(0,0,0,.12)'); }
function cafeIn(t) { g.fillStyle = '#ecd4b0'; g.fillRect(0, 0, W, H); for (let i = 0; i < 10; i++) F(R(0, 300 + i * 70, W, 4), 'rgba(140,90,50,.12)', 0);
  F(R(560, 300, 440, 420, 16), '#2a2420', 8); textC('МЕНЮ', 780, 360, 44, CREAM, 900); ['ЛАТТЕ', 'КАПУЧИНО', 'РАФ', 'КРУАССАН'].forEach((m, i) => { g.save(); g.font = '700 36px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#f0e8d8'; g.fillText(m, 600, 440 + i * 66); g.restore(); F(E(960, 440 + i * 66, 8, 8), ORANGE, 0); });
  for (let i = 0; i < 3; i++) { const x = 160 + i * 140; line([[x, 0], [x, 180]], 4, '#3a2a20'); F(E(x, 200, 44, 30), '#ffd27a', 5); glowAt(x, 220, 200, 'rgba(255,210,130,.35)'); }
  F(R(60, 560, 400, 22, 6), '#8a5a3a', 5); for (let i = 0; i < 4; i++) F(R(90 + i * 90, 470, 60, 90, 10), ['#c84a3a', CREAM, '#4a7a5a', ORANGE][i], 5); }
function counter(x0 = 0) { F(R(x0, 1250, W - x0, 70, 10), '#c8925e', 7); F(R(x0 + 10, 1320, W - x0 - 20, 400, 0), BROWN, 7); for (let i = 0; i < 6; i++) line([[x0 + 60 + i * 170, 1340], [x0 + 60 + i * 170, 1700]], 4, 'rgba(0,0,0,.18)'); }
function machine(x, y) { F(R(x - 130, y - 300, 260, 300, 20), '#c8ccd4', 7); F(R(x - 110, y - 280, 220, 70, 10), '#2a2a32', 4); F(E(x - 50, y - 245, 14, 14), '#3ad46a', 0); F(E(x + 10, y - 245, 14, 14), ORANGE, 0); F(R(x - 40, y - 200, 80, 40, 6), '#3a3a42', 4); F(R(x - 30, y - 70, 60, 70, 8), '#fbfaf6', 4); }
function grade(t) { vignette(.35); }
// ---------------------------------------------------------------- shots
function scene(t) {
  NOWT = t; const s = shotAt(t), u = clamp(seg(t, b0(s), b1(s)), 0, 1), dt = t - b0(s); g.save();
  switch (s) {
    case 'alarm': {   // morning, sitting on the edge of the bed half asleep; the clock rings; the battery is empty
      bedroom(t); g.save(); g.translate(0, -150); bed(); const sh = Math.sin(t * 50) * 6 * (dt < 2.2 ? 1 : 0);
      F(R(800, 1360, 200, 200, 10), '#a87048', 6); F(R(790, 1350, 220, 24, 8), '#8a5a3a', 5); g.save(); g.translate(900 + sh, 1280); F(E(0, 0, 66, 66), '#e8443c', 7); F(E(0, 0, 50, 50), '#fff', 4); line([[0, 0], [0, -32]], 6); line([[0, 0], [22, 10]], 6); for (const sx of [-1, 1]) F(E(sx * 46, -58, 20, 16), '#e8443c', 5); g.restore();
      if (dt < 2.2) for (let i = 0; i < 3; i++) line([[990 + i * 6, 1220 - i * 30], [1030 + i * 6, 1200 - i * 34]], 6, '#e8443c');
      fig(560, 1640, .9, { ...GUY, pose: { ...POSE.sit(), fa: [.3, .5], na: [.4, .4] }, t, mouth: 'flat', brow: .8, eyes: 'closed', headTilt: .25 + Math.sin(t * 2) * .05 }); g.restore();
      battery(540, 470, 0, ss(seg(t, WT('v1', 3) - .5, WT('v1', 3) - .2))); break; }
    case 'street': {   // walking to the café: the sign, the awning, warm light inside
      street(t); push(700, 1200, lerp(1.0, 1.08, ss(u))); const k = ss(seg(u, 0, .85)); fig(lerp(-120, 360, k), 1600, .85, { ...GUY, pose: u < .85 ? POSE.walk(t * 6) : POSE.stand(), t, mouth: u > .5 ? 'smile' : 'flat', brow: .2, look: [1, -.2] }); break; }
    case 'cafe': {   // inside: the barista, the machine, a latte with a heart, croissants out of the oven
      cafeIn(t); fig(640, 1580, .85, { ...BAR, dir: -1, pose: { ...POSE.stand(), na: [1.2, .6], fa: [1.0, .7] }, t, mouth: 'smile', look: [-.6, .2] }); counter(); machine(300, 1250);
      const ca = eo(seg(t, WT('v3', 3) - .2, WT('v3', 3) + .2)); if (ca > 0) { g.save(); g.globalAlpha = ca; cup(330, 760 + (1 - ca) * 60, .9 * (.7 + .3 * ca), ca, t, ca); g.restore(); }
      tag('3 МИН', 330, 470, ORANGE, seg(t, WT('v3', 5) - .15, WT('v3', 5) + .2));
      const cr = eo(seg(t, WT('v3', 8) - .2, WT('v3', 8) + .2)); if (cr > 0) { g.save(); g.globalAlpha = cr; g.translate(0, (1 - cr) * 40); F(R(640, 1215, 380, 26, 10), '#c8c8d0', 5); croissant(720, 1200, .6); croissant(860, 1196, .6); croissant(790, 1150, .6); steamAt(790, 1100, t, .5 * cr); g.restore(); }
      tag('ИЗ ПЕЧИ', 830, 960, '#c84a3a', seg(t, WT('v3', 10) - .15, WT('v3', 10) + .2), 50, .05); break; }
    case 'kassa': {   // at the till: the phone with this video, the barista smiles, −20% stamp; then the cup and full energy
      cafeIn(t); const PG = { ...POSE.stand(), na: [1.75, -.1] }; fig(800, 1580, .85, { ...BAR, dir: -1, pose: POSE.stand(), t, mouth: 'smile', look: [-.8, 0] }); counter(560);
      const got = t > WT('v4', 10) + .3; fig(330, 1640, .9, { ...GUY, pose: got ? { ...POSE.stand(), na: [1.3, .9] } : PG, t, mouth: got ? 'smile' : 'calm', brow: got ? -.3 : .1, look: [1, -.1] });
      if (!got) { const [hx, hy] = handAt(330, 1640, .9, PG, true); F(R(hx - 20, hy - 70, 60, 110, 12), '#1a1a1f', 5); F(R(hx - 12, hy - 60, 44, 88, 6), ORANGE, 0); } else { const [hx, hy] = handAt(330, 1640, .9, { na: [1.3, .9] }, true); cup(hx + 30, hy - 30, .28, 1, t, 1); }
      const pa = eo(seg(t, b0('kassa') + .1, b0('kassa') + .5)) * (1 - ss(seg(t, WT('v4', 10) - .15, WT('v4', 10) + .1))); if (pa > 0) { g.save(); g.globalAlpha = pa; g.translate(540, 650 + (1 - pa) * 80); g.rotate(-.06);
        F(R(-190, -330, 380, 660, 50), '#1a1a1f', 8); F(R(-170, -300, 340, 600, 34), ORANGE, 0); textC('КУПОН', 0, -200, 44, '#fff', 900); textC('−20%', 0, -40, 120, '#fff', 900); textC('НА ПЕРВЫЙ', 0, 80, 40, '#fff', 900); textC('КОФЕ', 0, 130, 40, '#fff', 900); F(R(-110, 190, 220, 70, 30), '#fff', 0); textC('ПЕНКА', 0, 226, 36, ORANGE, 900); g.restore(); }
      tag('−20%', 540, 600, '#e8443c', seg(t, WT('v4', 10) - .1, WT('v4', 10) + .25), 130, -.12); battery(540, 330, ss(seg(t, WT('v4', 10) + .5, b1('kassa'))), ss(seg(t, WT('v4', 10) + .5, WT('v4', 10) + .8))); break; }
    case 'choice': { g.fillStyle = '#2a1a10'; g.fillRect(0, 0, W, H); break; }
  }
  g.restore(); if (s !== 'choice') grade(t);
}
const WT = (id, i) => VO.find(v => v.id === id).t + (WORDS[id]?.[i]?.[1] ?? 0);
const CAPY = t => .7;
function clock(t) { }
function choice2(t) {   // the end card instead of a choice screen: logo cup, name, slogan, the coupon
  const t0 = T.choice, k = ss(seg(t, t0, t0 + .4)); g.save(); g.globalAlpha = k; g.fillStyle = grad(0, 0, 0, H, [[0, '#3a2416'], [1, '#7a4a2a']]); g.fillRect(0, 0, W, H);
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + t * .15; g.save(); g.globalAlpha = .06 * k; g.fillStyle = '#ffd8a0'; g.beginPath(); g.moveTo(515, 640); g.arc(515, 640, 1200, a, a + .12); g.closePath(); g.fill(); g.restore(); }
  const c = eo(seg(t, t0 + .1, t0 + .6)); cup(515, 640 + (1 - c) * 80, .95 * (.6 + .4 * c), 1, t, c);
  const a1 = eo(seg(t, WT('v10', 0) - .1, WT('v10', 0) + .3)), a2 = eo(seg(t, WT('v10', 2) - .1, WT('v10', 2) + .3)), a3 = seg(t, WT('v10', 4) - .1, WT('v10', 4) + .25);
  g.save(); g.globalAlpha = k * a1; textC('КОФЕЙНЯ', 515, 930, 50, '#ffd8a0', 900); g.translate(515, 1050); g.scale(.8 + .2 * a1, .8 + .2 * a1); g.font = '900 170px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 18; g.strokeStyle = '#1d1519'; g.strokeText('ПЕНКА', 0, 0); g.fillStyle = CREAM; g.fillText('ПЕНКА', 0, 0); g.restore();
  g.save(); g.globalAlpha = k * a2; textC('Заряжает с первого глотка!', 515, 1180, 46, '#fff', 700); g.restore();
  tag('−20% НА ПЕРВЫЙ КОФЕ', 515, 1330, '#e8443c', a3, 50, -.03); g.restore();
}
const VEND = id => VO.find(v => v.id === id).t + (DURS[id] ?? 2);
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: at('alarm', .05), type: 'alarm', d: 2.1 }); ev.push({ t: at('street'), type: 'steps', d: (b1('street') - b0('street')) * .85 });
  ev.push({ t: at('street', .1), type: 'beat', d: DUR - b0('street') - .3, bpm: 112 });
  for (const [id, wi] of [['v3', 3], ['v3', 5], ['v3', 8], ['v3', 10], ['v4', 10]]) ev.push({ t: WT(id, wi) - .1, type: 'pop' }); ev.push({ t: at('kassa', .1), type: 'pop' });
  return ev;
}
