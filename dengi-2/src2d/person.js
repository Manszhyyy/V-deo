// «Лёгкие деньги» — 2D story-animation characters (the «animated true story» look: natural proportions, big expressive eyes, clean flat colour, soft cel shade, thin outline)
// person(q, x, y, s, o): (x, y) = point between the feet on the ground, s = scale (1 → about 900 px tall). Poses use forward kinematics: angles in radians, 0 = straight down, + = towards screen right.
const OL = '#2a1c22';
function shadeOf(hex, k) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g2 = (n >> 8) & 255, b = n & 255; const f = v => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); return `rgb(${f(r)},${f(g2)},${f(b)})`; }
const dirv = a => [Math.sin(a), Math.cos(a)];
export const LOOKS = {
  kid1: { skin: '#f2d0b0', hair: '#6a3a22', hairStyle: 'long', top: '#d86a8a', pants: '#3a3a5a', shoe: '#ffffff', fem: true, eye: '#4a2a18', brow: '#6a3a22' },
  kid2: { skin: '#c08a62', hair: '#1a1414', hairStyle: 'short', top: '#3a8a6a', topStyle: 'hoodie', pants: '#2a2a34', shoe: '#e8e8e8', eye: '#2a1a10', brow: '#1a1414' },
  kid3: { skin: '#f0c8a8', hair: '#2a2020', hairStyle: 'cap', capCol: '#e04a3a', top: '#e0a030', pants: '#3a4a6a', shoe: '#ffffff', eye: '#2a1a10', brow: '#2a2020' },
  kid4: { skin: '#e8b890', hair: '#141018', hairStyle: 'long', top: '#5a7ad8', pants: '#2a2a3a', shoe: '#f0f0f0', fem: true, eye: '#2a1a10', brow: '#141018' },
  kid5: { skin: '#f6d6c0', hair: '#b85a2a', hairStyle: 'short', top: '#8a4ab8', pants: '#3a3a44', shoe: '#ffffff', eye: '#3a5a2a', brow: '#a04a22' },
  man1: { skin: '#e0b090', hair: '#2a2420', hairStyle: 'cap', capCol: '#2a2e3a', top: '#3a4048', topStyle: 'hoodie', pants: '#22242a', shoe: '#1a1a1e', eye: '#2a1a10', brow: '#2a2420' },
  man2: { skin: '#d8a888', hair: '#4a4038', hairStyle: 'short', top: '#5a4a3a', pants: '#2a2a30', shoe: '#2a2220', eye: '#2a1a10', brow: '#4a4038', age: 1 },
  cop: { skin: '#e4b896', hair: '#2a2420', hairStyle: 'cap', capCol: '#1e2a48', top: '#22305a', pants: '#1a2240', shoe: '#101014', eye: '#2a1a10', brow: '#2a2420' },
  wom1: { skin: '#eec6a6', hair: '#5a3424', hairStyle: 'long', top: '#8a3a44', pants: '#2a2a34', shoe: '#2a2024', fem: true, eye: '#3a2618', brow: '#5a3424' },
  wom2: { skin: '#e6bc9c', hair: '#8a8490', hairStyle: 'bun', top: '#4a5a7a', topStyle: 'cardigan', under: '#d8d0c0', pants: '#2a2a34', shoe: '#2a2024', fem: true, eye: '#3a2618', brow: '#6a6470', age: 1 },
  man3: { skin: '#c89474', hair: '#141014', hairStyle: 'short', top: '#2e5a4a', topStyle: 'hoodie', pants: '#22242c', shoe: '#e8e8e8', eye: '#2a1a10', brow: '#141014' },
  curator: { skin: '#d8a888', hair: '#141014', hairStyle: 'short', top: '#16161c', topStyle: 'hoodie', hood: true, pants: '#16161c', shoe: '#101014', eye: '#2a1a10', brow: '#141014' },
  thug1: { skin: '#d8a888', hair: '#141014', hairStyle: 'cap', capCol: '#1a1a20', top: '#2a2a30', topStyle: 'hoodie', pants: '#1a1a22', shoe: '#101014', eye: '#2a1a10', brow: '#141014' },
  thug2: { skin: '#c08a62', hair: '#1a1414', hairStyle: 'short', top: '#3a2a2a', topStyle: 'hoodie', hood: true, pants: '#1a1a22', shoe: '#e8e8e8', eye: '#2a1a10', brow: '#1a1414' },
  thug3: { skin: '#e8b890', hair: '#3a2a20', hairStyle: 'short', top: '#2a3a2a', pants: '#22242a', shoe: '#2a2220', eye: '#2a1a10', brow: '#3a2a20' },
  arman: { skin: '#eec3a0', hair: '#1c1a22', hairStyle: 'swept', top: '#2c2e36', topStyle: 'hoodie', pants: '#3e5578', shoe: '#f2f0ea', tape: true, eye: '#3a2618', brow: '#1c1a22' },
  mum: { skin: '#ecc19c', hair: '#3a2620', hairStyle: 'bun', top: '#8a5a7a', topStyle: 'cardigan', under: '#e8dcc8', pants: '#3a3646', shoe: '#5a4a44', fem: true, eye: '#3a2618', brow: '#3a2620', age: 1 },
};
export function person(q, x, y, s, o = {}) {
  const L = { ...LOOKS.arman, ...(o.look || {}) }, p = o.pose || {}, F = o.flip ? -1 : 1;
  q.save(); q.translate(x, y); q.scale(s * F, s); q.lineJoin = 'round'; q.lineCap = 'round';
  const bob = p.bob || 0, lean = p.lean || 0, sit = p.sit ? 1 : 0;
  // skeleton
  const hip = [0, (p.hipY ?? (sit ? -300 : -470)) + bob];
  const tor = 250, chestA = lean;
  const neck = [hip[0] + Math.sin(chestA) * -tor, hip[1] - Math.cos(chestA) * tor];
  const SW = L.fem ? 78 : 92; const sh = side => [neck[0] + side * SW * Math.cos(chestA), neck[1] + 30 + side * SW * Math.sin(chestA)];
  const hp = side => [hip[0] + side * 46, hip[1]];
  const legA = p.legs || (sit ? [[-1.45, 1.5], [-1.4, 1.45]] : [[.02, 0], [-.02, 0]]);
  const armA = p.arms || [[-.12, -.06], [.12, .06]];
  const chain = (o0, a1, l1, a2, l2) => { const [d1x, d1y] = dirv(a1), m = [o0[0] + d1x * l1, o0[1] + d1y * l1], [d2x, d2y] = dirv(a1 + a2), e = [m[0] + d2x * l2, m[1] + d2y * l2]; return [o0, m, e]; };
  const legs = [-1, 1].map((sd, i) => chain(hp(sd), legA[i][0], 215 * (p.thighKs?.[i] ?? p.thighK ?? 1), legA[i][1], 205 * (p.shinKs?.[i] ?? 1)));
  if (p.lift) legs.forEach((k, i) => { const l = p.lift[i] || 0, sd = i ? 1 : -1; k[1] = [k[1][0] + sd * l * 16, k[1][1] - l * 34]; k[2] = [k[2][0] + sd * l * 4, k[2][1] - l * 78]; });   // frontal walk: the stepping foot rises
  const arms = [-1, 1].map((sd, i) => chain(sh(sd), armA[i][0], 172, armA[i][1], 158));
  const limbPath = (pts, ws) => { q.beginPath(); for (let i = 0; i < pts.length; i++) { q.moveTo(pts[i][0] + ws[i] / 2, pts[i][1]); q.arc(pts[i][0], pts[i][1], ws[i] / 2, 0, Math.PI * 2); }
    for (let i = 0; i < pts.length - 1; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], d = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / d, ny = (bx - ax) / d;
      let P4 = [[ax + nx * ws[i] / 2, ay + ny * ws[i] / 2], [bx + nx * ws[i + 1] / 2, by + ny * ws[i + 1] / 2], [bx - nx * ws[i + 1] / 2, by - ny * ws[i + 1] / 2], [ax - nx * ws[i] / 2, ay - ny * ws[i] / 2]];
      let ar = 0; for (let k = 0; k < 4; k++) { const [x1, y1] = P4[k], [x2, y2] = P4[(k + 1) % 4]; ar += x1 * y2 - x2 * y1; } if (ar < 0) P4 = P4.reverse();   // same winding as the joint circles, so the union has no holes
      q.moveTo(...P4[0]); for (let k = 1; k < 4; k++) q.lineTo(...P4[k]); q.closePath(); } };
  const limb = (pts, ws, col, sc, cuff) => { limbPath(pts, ws); q.lineWidth = 14; q.strokeStyle = OL; q.stroke(); q.fillStyle = OL; q.fill(); limbPath(pts, ws); q.fillStyle = col; q.fill();
    q.save(); limbPath(pts, ws); q.clip(); q.beginPath(); q.moveTo(pts[0][0] + ws[0] * .3, pts[0][1]); for (const pp of pts.slice(1)) q.lineTo(pp[0] + ws[0] * .3, pp[1]); q.lineWidth = ws[1] * .55; q.strokeStyle = sc; q.globalAlpha = .7; q.stroke();
    q.globalAlpha = .25; q.lineWidth = 4; q.strokeStyle = OL; q.beginPath(); const [mx, my] = pts[1]; q.arc(mx, my, ws[1] * .35, .3, 1.4); q.stroke(); q.restore();
    if (cuff) { const [, b, c] = pts, d = Math.hypot(c[0] - b[0], c[1] - b[1]), ux = (c[0] - b[0]) / d, uy = (c[1] - b[1]) / d; q.save(); q.lineWidth = 6; q.strokeStyle = OL; q.beginPath(); q.moveTo(c[0] - uy * ws[2] * .5 - ux * 18, c[1] + ux * ws[2] * .5 - uy * 18); q.lineTo(c[0] + uy * ws[2] * .5 - ux * 18, c[1] - ux * ws[2] * .5 - uy * 18); q.stroke(); q.restore(); } };
  const tube = (pts, w, col, ol = 7) => { q.beginPath(); q.moveTo(...pts[0]); for (const pp of pts.slice(1)) q.lineTo(...pp); q.lineWidth = w + ol * 2; q.strokeStyle = OL; q.stroke(); q.lineWidth = w; q.strokeStyle = col; q.stroke(); };
  const tubeShade = (pts, w, col) => { q.save(); q.beginPath(); q.moveTo(pts[0][0] + w * .22, pts[0][1]); for (const pp of pts.slice(1)) q.lineTo(pp[0] + w * .22, pp[1]); q.lineWidth = w * .45; q.strokeStyle = col; q.globalAlpha = .9; q.stroke(); q.restore(); };
  // shadow on the ground
  if (!o.noShadow && !sit && !p.hipY) { q.save(); q.fillStyle = 'rgba(0,0,0,.22)'; q.beginPath(); q.ellipse(0, 0, 150, 26, 0, 0, Math.PI * 2); q.fill(); q.restore(); }
  const shoeFront = (k, sd) => { const e = k[2]; q.save(); q.translate(e[0] + sd * 4, e[1] + 4);
    q.beginPath(); q.moveTo(-30, -24); q.quadraticCurveTo(-46, 0, -44, 22); q.quadraticCurveTo(0, 38, 44, 22); q.quadraticCurveTo(46, 0, 30, -24); q.quadraticCurveTo(0, -34, -30, -24); q.closePath();
    q.fillStyle = L.shoe; q.fill(); q.lineWidth = 7; q.strokeStyle = OL; q.stroke();
    q.beginPath(); q.moveTo(-44, 20); q.quadraticCurveTo(0, 36, 44, 20); q.lineTo(44, 28); q.quadraticCurveTo(0, 46, -44, 28); q.closePath(); q.fillStyle = shadeOf(L.shoe, -.3); q.fill(); q.lineWidth = 5; q.stroke();
    q.lineWidth = 4; q.strokeStyle = shadeOf(L.shoe, -.45); for (const yy of [-16, -6]) { q.beginPath(); q.moveTo(-12, yy); q.lineTo(12, yy); q.stroke(); }
    if (L.tape && sd > 0) { q.beginPath(); q.moveTo(8, 2); q.lineTo(38, -4); q.lineTo(42, 20); q.lineTo(12, 26); q.closePath(); q.fillStyle = '#a9aeb6'; q.fill(); q.lineWidth = 5; q.strokeStyle = OL; q.stroke(); q.strokeStyle = 'rgba(255,255,255,.55)'; q.lineWidth = 3; q.beginPath(); q.moveTo(14, 8); q.lineTo(34, 4); q.stroke(); }
    q.restore(); };
  const shoe = (k, sd) => { const [ , m, e] = k, a = Math.atan2(e[1] - m[1], e[0] - m[0]), dx = Math.cos(a - Math.PI / 2) * (p.footDir ?? 1) * F;
    q.save(); q.translate(e[0], e[1]); const fwd = (p.feetSide ? (p.feetSide * 1) : (sd * .35)); q.scale(1, 1);
    const len = 92, toe = fwd >= 0 ? 1 : -1; q.beginPath(); q.moveTo(-36 * toe, -18); q.quadraticCurveTo(-46 * toe, 22, -30 * toe, 30); q.lineTo(len * toe * .9, 30); q.quadraticCurveTo(len * toe * 1.08, 28, len * toe, 6); q.quadraticCurveTo(len * toe * .7, -16, 18 * toe, -22); q.closePath();
    q.fillStyle = L.shoe; q.fill(); q.lineWidth = 7; q.strokeStyle = OL; q.stroke(); 
    q.beginPath(); q.moveTo(-34 * toe, 26); q.lineTo(len * toe * .98, 26); q.lineWidth = 9; q.strokeStyle = shadeOf(L.shoe, -.3); q.stroke();
    if (L.tape) { q.save(); q.beginPath(); q.moveTo(len * toe * .5, -14); q.lineTo(len * toe * .72, -6); q.lineTo(len * toe * .62, 28); q.lineTo(len * toe * .38, 26); q.closePath(); q.fillStyle = '#a9aeb6'; q.fill(); q.lineWidth = 5; q.strokeStyle = OL; q.stroke(); q.strokeStyle = 'rgba(255,255,255,.5)'; q.lineWidth = 3; q.beginPath(); q.moveTo(len * toe * .48, -6); q.lineTo(len * toe * .62, 0); q.stroke(); q.restore(); }
    q.restore(); };
  const hand = (k, open) => { const [, m, e] = k, a = Math.atan2(e[1] - m[1], e[0] - m[0]); q.save(); q.translate(e[0], e[1]); q.rotate(a - Math.PI / 2);
    q.beginPath(); q.ellipse(0, 22, 27, 32, 0, 0, Math.PI * 2); q.fillStyle = L.skin; q.fill(); q.lineWidth = 6; q.strokeStyle = OL; q.stroke();
    q.beginPath(); q.ellipse(-22, 12, 10, 18, -.6, 0, Math.PI * 2); q.fill(); q.stroke(); q.restore(); return [e[0] + Math.cos(a) * 26, e[1] + Math.sin(a) * 26]; };
  if (o.armsOnly) { const front0 = p.armsFront || [0, 0]; const topS0 = shadeOf(L.top, -.3); for (const i of [0, 1]) if (front0[i]) { limb(arms[i], L.fem ? [56, 50, 44] : [70, 60, 54], L.top, topS0, true); hand(arms[i]); } q.restore(); return; }
  // ---- legs (back to front)
  const pantsS = shadeOf(L.pants, -.28);
  const legOrder = p.frontLeg === 0 ? [1, 0] : [0, 1];
  for (const i of legOrder) { limb(legs[i], L.fem ? [80, 62, 54] : [86, 68, 60], L.pants, pantsS); if (!p.noShoe?.[i]) (p.feetSide ? shoe : shoeFront)(legs[i], i ? 1 : -1); }
  // ---- torso / clothes
  const [n0, n1] = neck, [sl, sr] = [sh(-1), sh(1)], hw = L.fem ? 72 : 70;
  const torso = () => { q.beginPath(); q.moveTo(sl[0] - 10, sl[1] - 24); q.bezierCurveTo(sl[0] + 20, n1 - 4, sr[0] - 20, n1 - 4, sr[0] + 10, sr[1] - 24); q.quadraticCurveTo(sr[0] + 40, sr[1] - 6, sr[0] + 30, sr[1] + 40); q.quadraticCurveTo(sr[0] + 14, (sr[1] + hip[1]) / 2 + 20, hip[0] + hw + 10, hip[1] + 30); q.quadraticCurveTo(hip[0], hip[1] + 44, hip[0] - hw - 10, hip[1] + 30); q.quadraticCurveTo(sl[0] - 14, (sl[1] + hip[1]) / 2 + 20, sl[0] - 30, sl[1] + 40); q.quadraticCurveTo(sl[0] - 40, sl[1] - 6, sl[0] - 10, sl[1] - 24); q.closePath(); };
  // back arm first when it is behind the body
  const front = p.armsFront || [0, 0];
  const topS = shadeOf(L.top, -.3);
  const drawArm = i => { if (o.holdItem && o.holdItem.hand === i && o.holdItem.under) o.holdItem.draw(q, arms[i][2], 0); limb(arms[i], L.fem ? [56, 50, 44] : [70, 60, 54], L.top, topS, true); const hp2 = hand(arms[i]); if (o.holdPhone === i) phoneInHand(q, arms[i], o.screen); if (o.holdItem && o.holdItem.hand === i && !o.holdItem.under) o.holdItem.draw(q, arms[i][2], Math.atan2(arms[i][2][1] - arms[i][1][1], arms[i][2][0] - arms[i][1][0])); };
  for (const i of [0, 1]) if (!front[i]) drawArm(i);
  // neck
  q.beginPath(); q.rect(n0 - 24, n1 - 40, 48, 60); q.fillStyle = L.skin; q.fill(); q.lineWidth = 6; q.strokeStyle = OL; q.stroke(); q.fillStyle = shadeOf(L.skin, -.2); q.fillRect(n0 - 24, n1 - 4, 48, 20);
  torso(); q.fillStyle = L.top; q.fill(); q.lineWidth = 7; q.strokeStyle = OL; q.stroke();
  q.save(); torso(); q.clip(); q.fillStyle = topS; q.beginPath(); q.moveTo(hip[0] + 18, n1); q.quadraticCurveTo(hip[0] + 60, (n1 + hip[1]) / 2, hip[0] + 30, hip[1] + 40); q.lineTo(hip[0] + 200, hip[1] + 40); q.lineTo(hip[0] + 200, n1); q.closePath(); q.globalAlpha = .55; q.fill(); q.restore();
  if (L.topStyle === 'hoodie') {
    q.save(); q.lineWidth = 7; q.strokeStyle = OL; q.fillStyle = shadeOf(L.top, .08);   // hood lying on the shoulders
    q.beginPath(); q.moveTo(n0 - 70, n1 + 2); q.quadraticCurveTo(n0, n1 + 60, n0 + 70, n1 + 2); q.quadraticCurveTo(n0 + 50, n1 - 30, n0, n1 - 26); q.quadraticCurveTo(n0 - 50, n1 - 30, n0 - 70, n1 + 2); q.closePath(); q.fill(); q.stroke();
    q.lineWidth = 5; for (const sd of [-1, 1]) { q.beginPath(); q.moveTo(n0 + sd * 18, n1 + 40); q.lineTo(n0 + sd * 22 + lean * -40, n1 + 120); q.stroke(); q.beginPath(); q.arc(n0 + sd * 22 + lean * -40, n1 + 124, 6, 0, 7); q.fillStyle = '#d8d8d8'; q.fill(); q.stroke(); }
    q.beginPath(); q.moveTo(hip[0] - 62, hip[1] - 30); q.lineTo(hip[0] + 62, hip[1] - 30); q.lineTo(hip[0] + 48, hip[1] - 100); q.lineTo(hip[0] - 48, hip[1] - 100); q.closePath(); q.lineWidth = 5; q.strokeStyle = shadeOf(L.top, -.5); q.stroke(); q.restore();
    q.save(); q.fillStyle = shadeOf(L.top, -.35); q.beginPath(); q.ellipse(hip[0], hip[1] + 18, hw + 10, 14, 0, 0, 7); q.fill(); q.restore(); }
  if (L.topStyle === 'cardigan') { q.save(); q.fillStyle = L.under; q.beginPath(); q.moveTo(n0 - 30, n1 + 10); q.lineTo(n0 + 30, n1 + 10); q.lineTo(n0 + 20, hip[1] + 30); q.lineTo(n0 - 20, hip[1] + 30); q.closePath(); q.fill(); q.lineWidth = 6; q.strokeStyle = OL; q.stroke(); for (let k = 0; k < 4; k++) { q.beginPath(); q.arc(n0 + 34, n1 + 60 + k * 50, 5, 0, 7); q.fillStyle = OL; q.fill(); } q.restore(); }
  // front arms
  for (const i of [0, 1]) if (front[i]) drawArm(i);
  // ---- head
  head(q, n0, n1 - 105, L, o.face || {}, p.headTilt || 0, p.turn || 0);
  q.restore();
}
function phoneInHand(q, arm, screen) { const [, m, e] = arm, a = Math.atan2(e[1] - m[1], e[0] - m[0]); q.save(); q.translate(e[0] + Math.cos(a) * 20, e[1] + Math.sin(a) * 20); q.rotate(screen?.rot ?? 0);
  q.beginPath(); q.roundRect(-30, -56, 60, 112, 12); q.fillStyle = '#16161c'; q.fill(); q.lineWidth = 6; q.strokeStyle = OL; q.stroke();
  if (screen?.lit) { q.beginPath(); q.roundRect(-24, -48, 48, 96, 8); q.fillStyle = screen.col || '#bfe4ff'; q.fill(); }
  q.restore(); }
// expressions: neutral, worry, scared, shock, sad, happy, smirk, angry, tired, cry, determined
export function head(q, x, y, L, f, tilt = 0, turn = 0) {
  q.save(); q.translate(x, y); q.rotate(tilt);
  const e = f.e || 'neutral', T = turn * 22, skinS = shadeOf(L.skin, -.16);
  // hair behind (bun / long)
  if (L.hairStyle === 'bun') { q.beginPath(); q.arc(0, -118, 46, 0, 7); q.fillStyle = L.hair; q.fill(); q.lineWidth = 7; q.strokeStyle = OL; q.stroke(); }
  if (L.hairStyle === 'long') { q.beginPath(); q.moveTo(-96, -40); q.quadraticCurveTo(-120, 120, -80, 150); q.lineTo(80, 150); q.quadraticCurveTo(120, 120, 96, -40); q.closePath(); q.fillStyle = L.hair; q.fill(); q.lineWidth = 7; q.strokeStyle = OL; q.stroke(); }
  // ears
  for (const sd of [-1, 1]) { q.beginPath(); q.ellipse(sd * 88 + T * .3, 6, 18, 26, 0, 0, 7); q.fillStyle = L.skin; q.fill(); q.lineWidth = 6; q.strokeStyle = OL; q.stroke(); }
  // face shape: rounded skull + soft jaw
  const face = () => { q.beginPath(); q.moveTo(-90, -10); q.bezierCurveTo(-96, -130, 96, -130, 90, -10); q.bezierCurveTo(88, 60, 50, 100, T * .4, 104); q.bezierCurveTo(-50, 100, -88, 60, -90, -10); q.closePath(); };
  face(); q.fillStyle = L.skin; q.fill(); q.lineWidth = 7; q.strokeStyle = OL; q.stroke();
  q.save(); face(); q.clip(); q.fillStyle = skinS; q.beginPath(); q.ellipse(80, 20, 40, 120, 0, 0, 7); q.globalAlpha = .55; q.fill(); q.restore();
  if (L.age) { q.save(); q.strokeStyle = 'rgba(120,70,60,.35)'; q.lineWidth = 3; for (const sd of [-1, 1]) { q.beginPath(); q.moveTo(sd * 40 + T, 52); q.quadraticCurveTo(sd * 48 + T, 66, sd * 42 + T, 76); q.stroke(); } q.restore(); }
  // eyes
  const EY = -2, EX = 38, big = e === 'shock' || e === 'scared' ? 1.15 : 1;
  const lid = { tired: .55, sad: .78, angry: .7, smirk: .75, determined: .8 }[e] ?? 1, look = (f.look || 0) * 8, lookY = (f.lookY || 0) * 6;
  for (const sd of [-1, 1]) { const ex = sd * EX + T, rw = 22 * big, rh = 25 * big;
    if (e === 'happy') { q.beginPath(); q.arc(ex, EY + 8, 20, Math.PI * 1.15, Math.PI * 1.85); q.lineWidth = 7; q.strokeStyle = OL; q.stroke(); continue; }
    q.save(); q.beginPath(); q.ellipse(ex, EY, rw, rh, 0, 0, 7); q.fillStyle = '#ffffff'; q.fill(); q.clip();
    q.beginPath(); q.arc(ex + look, EY + 3 + lookY, (e === 'scared' || e === 'shock' ? 11 : 15), 0, 7); q.fillStyle = L.eye; q.fill(); q.beginPath(); q.arc(ex + look, EY + 3 + lookY, 7, 0, 7); q.fillStyle = '#120a0a'; q.fill();
    q.beginPath(); q.arc(ex + look + 5, EY - 4 + lookY, 5, 0, 7); q.fillStyle = '#fff'; q.fill();
    if (lid < 1) { q.fillStyle = L.skin; q.fillRect(ex - rw - 2, EY - rh - 2, rw * 2 + 4, rh * 2 * (1 - lid) + 2); }
    q.restore();
    q.beginPath(); q.ellipse(ex, EY, rw, rh, 0, Math.PI * 1.05, Math.PI * 1.95); if (lid < 1) { q.moveTo(ex - rw, EY - rh + rh * 2 * (1 - lid)); q.lineTo(ex + rw, EY - rh + rh * 2 * (1 - lid)); } q.lineWidth = 7; q.strokeStyle = OL; q.stroke();
    q.beginPath(); q.ellipse(ex, EY, rw, rh, 0, Math.PI * .15, Math.PI * .85); q.lineWidth = 3; q.stroke();
    if (L.fem) { q.lineWidth = 4; q.beginPath(); q.moveTo(ex + sd * rw * .9, EY - rh * .6); q.lineTo(ex + sd * (rw + 8), EY - rh * .9); q.stroke(); }
    if (e === 'cry') { q.fillStyle = 'rgba(120,190,255,.85)'; q.beginPath(); q.moveTo(ex + 6, EY + rh); q.quadraticCurveTo(ex + 14, EY + rh + 30, ex + 6, EY + rh + 44); q.quadraticCurveTo(ex - 2, EY + rh + 30, ex + 6, EY + rh); q.fill(); }
  }
  // brows
  const B = { neutral: [0, 0], worry: [-.32, 6], scared: [-.4, 12], shock: [0, 16], sad: [-.36, 4], happy: [0, 6], smirk: [.12, 2], angry: [.42, -4], tired: [.08, -2], cry: [-.38, 6], determined: [.25, -2] }[e] || [0, 0];
  q.fillStyle = L.brow; for (const sd of [-1, 1]) { q.save(); q.translate(sd * EX + T, EY - 40 - B[1]); q.rotate(-sd * B[0]); q.beginPath(); q.moveTo(-26, 4); q.quadraticCurveTo(0, -10, 26, 0); q.quadraticCurveTo(0, -2, -26, 10); q.closePath(); q.fill(); q.restore(); }
  // nose
  q.beginPath(); q.moveTo(T * 1.1 - 4, 22); q.quadraticCurveTo(T * 1.1 + 10, 42, T * 1.1 - 6, 46); q.lineWidth = 5; q.strokeStyle = shadeOf(L.skin, -.45); q.stroke();
  // blush
  q.fillStyle = 'rgba(240,120,120,.25)'; for (const sd of [-1, 1]) { q.beginPath(); q.ellipse(sd * 56 + T, 40, 18, 10, 0, 0, 7); q.fill(); }
  // bruises after a fight: a purple eye, a scratch on the cheek, a plaster on the forehead
  if (f.hurt) { q.save(); q.fillStyle = 'rgba(110,60,140,.45)'; q.beginPath(); q.ellipse(-EX + T, EY + 4, 34, 32, 0, 0, 7); q.fill();
    q.strokeStyle = 'rgba(190,40,50,.8)'; q.lineWidth = 4; q.beginPath(); q.moveTo(48 + T, 30); q.lineTo(70 + T, 50); q.moveTo(56 + T, 28); q.lineTo(74 + T, 44); q.stroke();
    q.translate(30 + T, -78); q.rotate(-.35); q.fillStyle = '#f0d8b0'; q.beginPath(); q.roundRect(-30, -10, 60, 20, 6); q.fill(); q.lineWidth = 4; q.strokeStyle = OL; q.stroke(); q.fillStyle = '#e8c090'; q.fillRect(-9, -7, 18, 14); q.restore(); }
  // mouth
  const my = 70, mx = T * .9; q.lineWidth = 6; q.strokeStyle = OL;
  if (e === 'happy' || e === 'smirk') { q.beginPath(); if (e === 'smirk') { q.moveTo(mx - 16, my); q.quadraticCurveTo(mx + 6, my + 8, mx + 22, my - 8); q.stroke(); } else { q.moveTo(mx - 24, my - 4); q.quadraticCurveTo(mx, my + 22, mx + 24, my - 4); q.closePath(); q.fillStyle = '#7a2a30'; q.fill(); q.stroke(); } }
  else if (e === 'shock' || e === 'scared') { q.beginPath(); q.ellipse(mx, my + 2, e === 'shock' ? 14 : 12, e === 'shock' ? 18 : 10, 0, 0, 7); q.fillStyle = '#5a1e26'; q.fill(); q.stroke(); }
  else if (e === 'sad' || e === 'worry' || e === 'cry' || e === 'tired') { q.beginPath(); q.moveTo(mx - 16, my + 6); q.quadraticCurveTo(mx, my - 6, mx + 16, my + 6); q.stroke(); }
  else if (e === 'angry' || e === 'determined') { q.beginPath(); q.moveTo(mx - 16, my + 2); q.lineTo(mx + 16, my); q.stroke(); }
  else { q.beginPath(); q.moveTo(mx - 14, my); q.quadraticCurveTo(mx, my + 6, mx + 14, my); q.stroke(); }
  // hair on top
  q.fillStyle = L.hair; q.lineWidth = 7; q.strokeStyle = OL;
  if (L.hairStyle === 'swept') { q.beginPath(); q.moveTo(-98, 8); q.bezierCurveTo(-118, -70, -96, -128, -52, -146); q.lineTo(-50, -160); q.lineTo(-18, -152); q.lineTo(-4, -166); q.lineTo(26, -150); q.lineTo(48, -158); q.lineTo(66, -138); q.bezierCurveTo(108, -118, 122, -60, 100, 8);
    q.quadraticCurveTo(94, -36, 78, -52); q.lineTo(70, -26); q.quadraticCurveTo(52, -62, 20, -66); q.lineTo(26, -40); q.quadraticCurveTo(-4, -66, -40, -62); q.lineTo(-36, -38); q.quadraticCurveTo(-64, -54, -78, -40); q.quadraticCurveTo(-90, -20, -98, 8); q.closePath(); q.fill(); q.stroke();
    q.save(); q.clip(); q.strokeStyle = 'rgba(160,170,220,.22)'; q.lineWidth = 10; q.beginPath(); q.moveTo(-70, -110); q.quadraticCurveTo(-10, -140, 50, -118); q.stroke(); q.lineWidth = 6; q.beginPath(); q.moveTo(-40, -90); q.quadraticCurveTo(10, -104, 40, -92); q.stroke(); q.restore();
    q.lineWidth = 4; q.strokeStyle = 'rgba(0,0,0,.35)'; q.beginPath(); q.moveTo(10, -140); q.quadraticCurveTo(0, -100, 20, -68); q.moveTo(-30, -140); q.quadraticCurveTo(-46, -100, -40, -64); q.stroke(); }
  else if (L.hairStyle === 'bun' || L.hairStyle === 'long') { q.beginPath(); q.moveTo(-94, 4); q.bezierCurveTo(-110, -120, 110, -120, 94, 4); q.quadraticCurveTo(70, -70, 10, -72); q.quadraticCurveTo(-60, -70, -94, 4); q.closePath(); q.fill(); q.stroke(); }
  else if (L.hairStyle === 'short') { q.beginPath(); q.moveTo(-92, -10); q.bezierCurveTo(-104, -128, 104, -128, 92, -10); q.quadraticCurveTo(70, -64, 0, -70); q.quadraticCurveTo(-70, -64, -92, -10); q.closePath(); q.fill(); q.stroke(); }
  else if (L.hairStyle === 'cap') { q.beginPath(); q.moveTo(-96, -20); q.bezierCurveTo(-100, -136, 100, -136, 96, -20); q.closePath(); q.fillStyle = L.capCol || '#2a5a9a'; q.fill(); q.stroke(); q.beginPath(); q.moveTo(-60, -26); q.quadraticCurveTo(40, -40, 130, -18); q.quadraticCurveTo(40, -10, -60, -14); q.closePath(); q.fill(); q.stroke(); }
  if (f.shades) { q.save(); q.fillStyle = '#0a0a10'; q.strokeStyle = OL; q.lineWidth = 6; for (const sd of [-1, 1]) { q.beginPath(); q.roundRect(sd * EX + T - 32, EY - 22, 64, 40, 14); q.fill(); q.stroke(); }
    q.beginPath(); q.moveTo(-6 + T, EY - 6); q.lineTo(6 + T, EY - 6); q.stroke(); q.fillStyle = 'rgba(160,190,255,.5)'; for (const sd of [-1, 1]) { q.beginPath(); q.ellipse(sd * EX + T - 12, EY - 10, 10, 5, -.4, 0, 7); q.fill(); } q.restore(); }
  if (L.hood) { q.save(); q.beginPath(); q.moveTo(-110, 120); q.bezierCurveTo(-150, -60, -110, -175, 0, -178); q.bezierCurveTo(110, -175, 150, -60, 110, 120); q.lineTo(86, 110); q.bezierCurveTo(112, -40, 80, -138, 0, -140); q.bezierCurveTo(-80, -138, -112, -40, -86, 110); q.closePath();
    q.fillStyle = L.top; q.fill(); q.lineWidth = 7; q.strokeStyle = OL; q.stroke(); q.restore(); }
  if (f.sweat) { q.fillStyle = 'rgba(160,210,255,.9)'; q.beginPath(); q.moveTo(80, -40); q.quadraticCurveTo(94, -14, 82, -6); q.quadraticCurveTo(70, -14, 80, -40); q.fill(); q.lineWidth = 3; q.strokeStyle = OL; q.stroke(); }
  q.restore();
}
