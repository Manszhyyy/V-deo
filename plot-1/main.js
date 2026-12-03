// «Плот» · Серия 1 — день 133 на плоту посреди океана. Корабль утонул, остались нож, фляга и последняя сигнальная ракета. Дождевая вода, рыба на гвоздь, зарубки ножом.
// Третий день под плотом кружит акула. Утром — дым, корабль идёт к тебе… и проходит мимо. Акула бьёт в борт, плот тонет с края, фляга падает в воду. Выбор: ракета или нож.
// Fictional story and people only.
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';


const EP = { title: 'ПЛОТ · ДЕНЬ 133', next: 'Серия 2 — по вашему выбору' };
const BEATS = [['v1', 'day', 4.6], ['v2', 'sink', 3.6], ['v3', 'items', 4.4], ['v4', 'rain', 4.4], ['v5', 'thin', 3.6], ['v6', 'notches', 3.8], ['v7', 'shark', 3.8], ['v8', 'smoke', 2.8], ['v9', 'ship', 3.0], ['v11', 'wave', 3.2], ['v12', 'pass', 4.0], ['v13', 'flare', 2.6], ['v14', 'hit', 2.8], ['v15', 'tilt', 3.6], ['v16', 'seconds', 3.0], ['v10', 'choice']];
const CH = [['А', 'Выстрелить ракетой', '#ff4a4a'], ['Б', 'Ударить акулу', '#4ad0ff']];
const RED = { v1: ['один.'], v2: ['двадцать', 'минут.'], v3: ['последнюю.'], v4: ['дождь.'], v5: ['двадцать', 'килограммов.'], v6: ['сто', 'тридцать', 'три.'], v7: ['акула.'], v8: ['дым.'], v9: ['корабль.'], v12: ['мимо.'], v13: ['последнюю', 'ракету…'], v14: ['акула'], v15: ['фляга'], v16: ['секунды.'] };
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text]));
const BT = {}, VO = []; { let tc = .25;
  for (const [id, shot, minD] of BEATS) { const d = id ? (DURS[id] ?? 3) : 0, t0 = tc, t1 = t0 + Math.max(id ? d + .35 : 0, minD || 0); BT[shot] = { t0, t1 }; if (id) VO.push({ id, t: t0 + .1, text: TEXT[id] }); tc = t1; } }
const T = { choice: BT.choice.t0 };
const DUR = +(BT.choice.t0 + (DURS.v10 ?? 4.5) + 3.4).toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };

const cv = document.getElementById('ov'), g = cv.getContext('2d');

// ---------------------------------------------------------------- the drawing kit: ink outlines, flat fills
const INK = '#1d1519';
function P(fn, fill, lw = 7, stroke = INK) { g.beginPath(); fn(); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = stroke; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); } }
const R = (x, y, w, h, r = 0) => () => { if (r) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); };
const E = (x, y, rx, ry, rot = 0) => () => g.ellipse(x, y, rx, ry, rot, 0, TAU);
const L = (pts, close = true) => () => { g.moveTo(...pts[0]); for (const p of pts.slice(1)) p.length === 4 ? g.quadraticCurveTo(...p) : g.lineTo(...p); if (close) g.closePath(); };
const line = (pts, lw = 6, c = INK) => P(L(pts, false), null, lw, c);
function glowAt(x, y, r, col, a = 1) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); }
function beam(pts, col, a) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; P(L(pts), col, 0); g.restore(); }
function shade(a, col = '8,10,30') { g.fillStyle = `rgba(${col},${a})`; g.fillRect(-200, -200, W + 400, H + 400); }
function vignette(a = .55) { const gr = g.createRadialGradient(W / 2, H * .48, H * .25, W / 2, H * .5, H * .75); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(4,4,14,${a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function push(cx, cy, k, dx = 0, dy = 0) { g.translate(cx + dx, cy + dy); g.scale(k, k); g.translate(-cx, -cy); }
const blinkAt = (t, seed = 0) => { const p = (t + hash(seed) * 3) % 3.4; return p < .12 ? Math.sin(p / .12 * Math.PI) : 0; };

// ---------------------------------------------------------------- people: round heads, huge eyes, rosy cheeks
const SKIN = '#f3c6a2', KIDHAIR = '#5a3a26', HOOD = '#2f6f5e', MOMHAIR = '#9a4a2c', ROBE = '#b07aa8';
function head(x, y, s, o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.tilt || 0); g.scale(s, s);
  const skin = o.skin || SKIN, mom = o.mom;
  const MH = o.hc || MOMHAIR; if (o.pig) { P(E(-118, 22, 30, 40), MH); P(E(118, 22, 30, 40), MH); }
  if ((mom || o.girl) && !o.cute) { if (mom && !o.girl) P(E(0, -112, 46, 40), MH); P(L([[-104, 20], [-112, 120, -70, 150], [70, 150], [112, 120, 104, 20]]), MH); }
  if (!(o.turn < -.3)) P(E(-99, 10, 17, 24), skin, 6); if (!(o.turn > .3)) P(E(99, 10, 17, 24), skin, 6);
  if (o.square) P(R(-104, -100, 208, 214, 56), skin); else P(E(0, 0, 100, 106), skin);
  if (o.beard) P(L([[-98, 10], [-96, 110, 0, 132], [96, 110, 98, 10], [60, 60], [0, 92, -60, 60]]), o.beard);
  if (o.faceless) { if (o.smile > 0) { g.save(); g.beginPath(); g.rect(-60, 30, 120 * o.smile, 60); g.clip(); line([[-50, 48], [0, 72, 50, 48]], 5, '#3a2a2a'); g.restore(); } }
  else {
  g.fillStyle = o.cute ? 'rgba(255,110,130,.55)' : 'rgba(232,104,104,.38)'; g.beginPath(); g.ellipse(-58, 40, 19, 11, 0, 0, TAU); g.ellipse(58, 40, 19, 11, 0, 0, TAU); g.fill();
  // eyes
  const bl = o.closed ? 1 : (o.blink || 0), lk = o.look || [0, 0], pu = o.pupil ?? 1, creep = o.creep;
  for (const sx of [-1, 1]) {
    const ex = sx * 38 * (1 - .2 * Math.abs(o.turn || 0)) + (o.turn || 0) * 32, ey = -6, rx = creep || o.cute ? 35 : 31, ry = (creep ? 40 : o.cute ? 39 : 35) * (o.mean ? .5 : 1) * (1 - .92 * bl);
    if (bl > .85) line([[ex - 26, ey + 2], [ex, ey + 12, ex + 26, ey + 2]], 6);
    else { P(E(ex, ey, rx, ry), '#fbf8f1', 6); const tr = o.tremble ? [Math.sin(o.tremble * 37 + sx) * 3, Math.cos(o.tremble * 29) * 2] : [0, 0];
      g.save(); g.beginPath(); g.ellipse(ex, ey, rx, ry, 0, 0, TAU); g.clip();
      P(E(ex + lk[0] * 12 + tr[0], ey + lk[1] * 12 + tr[1], 11 * pu, 12 * pu), '#1d1519', 0);
      if (pu > .6) P(E(ex + lk[0] * 12 + tr[0] + 4, ey + lk[1] * 12 + tr[1] - 5, 3.5, 3.5), '#ffffff', 0);
      g.restore(); if (creep) P(E(ex, ey, rx, ry), null, 6, '#8a1a1a'); }
    if (o.cute && bl <= .85) for (let i = 0; i < 3; i++) line([[ex + sx * (20 + i * 7), ey - ry + 8 + i * 7], [ex + sx * (30 + i * 9), ey - ry - 2 + i * 9]], 5);
    // brows: worried lifts the inner end, angry drops it
    const bw = o.brow ?? 0; if (o.cute) line([[ex + sx * 18, ey - 56 + bw * 3], [ex - sx * 14, ey - 58 - bw * 10]], 4); else line([[ex + sx * 26, ey - 46 + bw * 4 + (o.mean ? 22 : 0)], [ex - sx * 24, ey - 48 - bw * 16 + (o.mean ? 22 : 0)]], o.mean ? 13 : 7);
  }
  g.save(); g.translate((o.turn || 0) * 44, 0);
  // nose
  if (o.cute) P(E(0, 30, 6, 4.5), '#e0907a', 0); else line([[-8, 26], [0, 34, 8, 26]], 5);
  // mouth
  const m = o.mouth || 'flat';
  if (m === 'flat') o.cute ? line([[-12, 60], [0, 66, 12, 60]], 5) : line([[-18, 62], [18, 62]], 6);
  else if (m === 'o') P(E(0, 62, 12 * (o.open || 1) * (o.cute ? .7 : 1), 15 * (o.open || 1) * (o.cute ? .7 : 1)), '#5a1e26', o.cute ? 5 : 6);
  else if (m === 'smile') o.cute ? line([[-17, 58], [0, 70, 17, 58]], 5) : line([[-26, 56], [0, 76, 26, 56]], 6);
  else if (m === 'sleep') P(E(0, 64, 9, 7 + 3 * Math.sin((o.t || 0) * 2.4)), '#5a1e26', 5);
  else if (m === 'creep') { P(L([[-66, 40], [0, 112, 66, 40], [0, 70, -66, 40]]), '#fbf8f1', 6); for (let i = -3; i <= 3; i++) line([[i * 15, 50 + Math.abs(i) * -2], [i * 15, 70 - Math.abs(i) * 4]], 3); }
  g.restore();
  if (o.glasses) { P(E(-38, -6, 40, 38), null, 6); P(E(38, -6, 40, 38), null, 6); line([[-2, -8], [2, -8]], 6); }
  }
  // hair
  if (o.cute) { P(L([[-106, 30], [-120, -118, 0, -128], [120, -118, 106, 30], [98, -50], [74, -62], [50, -54], [25, -62], [0, -54], [-25, -62], [-50, -54], [-74, -62], [-98, -50]]), MH);
    if (o.pig) for (const sx of [-1, 1]) { P(L([[sx * 104, -40], [sx * 140, -70], [sx * 146, -26]]), '#ff6a9a', 5); P(L([[sx * 104, -40], [sx * 74, -76], [sx * 66, -34]]), '#ff6a9a', 5); P(E(sx * 104, -40, 10, 10), '#ff4a86', 5); } }
  else if (mom || o.girl) { P(L([[-106, 18], [-118, -116, 0, -126], [118, -116, 106, 18], [92, -40], [60, -70, -10, -74], [-60, -66, -96, -20]]), MH); line([[-10, -74], [30, -100]], 5); }
  else if (o.mohawk) P(R(-28, -150, 56, 118, 22), o.mohawk);
  else if (!o.bald) P(L([[-107, 14], [-122, -112, 0, -128], [122, -112, 107, 14], [88, -38], [66, -18], [46, -60], [20, -34], [-4, -70], [-30, -40], [-56, -64], [-78, -26], [-94, -48]]), o.hair || KIDHAIR);
  if (o.mole) P(E(56, 28, 6, 6), '#4a2a1e', 0);
  if (o.scar) line([[-74, -58], [-34, 14]], 6, '#9a4a44');
  if (o.must) P(L([[-40, 50], [0, 38, 40, 50], [0, 58, -40, 50]]), o.must, 5);
  if (o.cap) { P(L([[-108, -20], [-112, -120, 0, -130], [112, -120, 108, -20]]), o.cap); P(L([[-110, -26], [150, -40], [150, -10], [-110, -6]]), o.cap); }
  if (o.sweat) P(L([[84, -40], [94, -18, 84, -10], [74, -18, 84, -40]]), '#bfe6ff', 4);
  g.restore();
}
function kid(x, y, s, o = {}) {        // hoodie, then the head; (x, y) is the head's centre
  g.save(); g.translate(x, y); g.scale(s, s);
  P(L([[-175, 420], [-160, 190], [-150, 120, -70, 100], [70, 100], [150, 120, 160, 190], [175, 420]]), o.hood || HOOD);
  if (!o.bare) { P(E(0, 104, 78, 26), o.neck || '#245a4c', 6); line([[-24, 120], [-30, 200]], 5); line([[24, 120], [30, 200]], 5); } else { line([[-70, 190], [0, 214, 70, 190]], 4); line([[0, 214], [0, 300]], 3); }
  if (o.phones) { line([[-78, 150], [0, 196, 78, 150]], 12, '#222'); P(E(-84, 146, 30, 36), '#e8443c', 6); P(E(84, 146, 30, 36), '#e8443c', 6); }
  g.restore(); head(x, y, s, o);
}
function mum(x, y, s, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s);
  P(L([[-170, 420], [-160, 190], [-150, 120, -70, 100], [70, 100], [150, 120, 160, 190], [170, 420]]), o.robe || ROBE);
  P(L([[-62, 100], [0, 200], [62, 100]]), '#f0d8c4', 6); line([[-62, 100], [10, 260]], 6); line([[62, 100], [-10, 260]], 6);
  g.restore(); head(x, y, s, { ...o, mom: true });
}

// ---------------------------------------------------------------- props
function phone(x, y, s, rot, screenFn) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  P(R(-130, -260, 260, 520, 38), '#1b1b22', 7); P(R(-114, -236, 228, 472, 24), '#0e1530', 0);
  g.save(); g.beginPath(); g.roundRect(-114, -236, 228, 472, 24); g.clip(); screenFn && screenFn(); g.restore();
  P(R(-40, -248, 80, 10, 5), '#000', 0);
  g.restore();
}
function textC(txt, x, y, size, col = '#fff', wt = 700) { g.font = `${wt} ${size}px Rubik`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(txt, x, y); }
function hand(x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); P(L([[-60, 0], [-70, 120], [-40, 260], [60, 260], [80, 100], [60, 0]]), SKIN); P(R(-90, 240, 190, 200, 30), HOOD); g.restore(); }
const WALL = '#2c3866', WALL2 = '#232d55', FLOOR = '#3a2c46', WOOD = '#6e4b3b', WOOD2 = '#5a3c30';

// ---------------------------------------------------------------- «Генерал Максим»: realistic figures (7.5 heads, shaded limbs, armour, cloaks, blood)
const OUT = '#16100c', BLOOD = '#8a0a0a', BLOOD2 = '#c41414';
const SK = { hero: '#d9a37e', pale: '#ecc4a2', dark: '#9a6a48', ger: '#e8bc9c', old: '#d8b096' };
function shadeCol(c, k) { let r, gg, b; if (c[0] === '#') { const n = parseInt(c.slice(1), 16); r = n >> 16; gg = (n >> 8) & 255; b = n & 255; } else [r, gg, b] = c.match(/\d+/g).map(Number); const f = v => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); return `rgb(${f(r)},${f(gg)},${f(b)})`; }
// a tapered limb from A to B, shaded across its width (light from the upper left)
function limb(ax, ay, bx, by, r1, r2, col, lw = 3) {
  const dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, an = Math.atan2(dy, dx);
  g.beginPath(); g.moveTo(ax + nx * r1, ay + ny * r1); g.lineTo(bx + nx * r2, by + ny * r2); g.arc(bx, by, r2, an + Math.PI / 2, an - Math.PI / 2, true); g.lineTo(ax - nx * r1, ay - ny * r1); g.arc(ax, ay, r1, an - Math.PI / 2, an + Math.PI / 2, true); g.closePath();
  const gr = g.createLinearGradient(ax + nx * r1, ay + ny * r1, ax - nx * r1, ay - ny * r1); gr.addColorStop(0, shadeCol(col, -.32)); gr.addColorStop(.55, col); gr.addColorStop(1, shadeCol(col, .18));
  g.fillStyle = gr; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = OUT; g.lineJoin = 'round'; g.stroke(); } }
// one continuous limb through joints: pts [[x,y]…], prof(seg, t) → [backR, frontR]; filled as one shape (no seams at the joints)
function chain(pts, prof, col, lw = 3) { const Lp = [], Rp = [];
  for (let i = 0; i < pts.length - 1; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], n = 7;
    for (let k = (i ? 1 : 0); k <= n; k++) { const t = k / n, x = lerp(ax, bx, t), y = lerp(ay, by, t); let dx = bx - ax, dy = by - ay;
      if (k === n && i < pts.length - 2) { dx += pts[i + 2][0] - bx; dy += pts[i + 2][1] - by; } const l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, [rb, rf] = prof(i, t);
      Lp.push([x + nx * rb, y + ny * rb]); Rp.push([x - nx * rf, y - ny * rf]); } }
  const A = pts[0], B = pts[pts.length - 1], all = Lp.concat(Rp.reverse());
  g.beginPath(); g.moveTo(...all[0]); for (let i = 1; i < all.length - 1; i++) { const mx = (all[i][0] + all[i + 1][0]) / 2, my = (all[i][1] + all[i + 1][1]) / 2; g.quadraticCurveTo(all[i][0], all[i][1], mx, my); } g.lineTo(...all[all.length - 1]); g.closePath();
  const dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * 50, ny = dx / l * 50, cx = (A[0] + B[0]) / 2, cy = (A[1] + B[1]) / 2;
  const gr = g.createLinearGradient(cx + nx, cy + ny, cx - nx, cy - ny); gr.addColorStop(0, shadeCol(col, -.38)); gr.addColorStop(.45, col); gr.addColorStop(.8, shadeCol(col, .14)); gr.addColorStop(1, shadeCol(col, -.1));
  g.fillStyle = gr; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = OUT; g.lineJoin = 'round'; g.stroke(); } }
const bump = (t, c, w) => Math.max(0, 1 - Math.abs(t - c) / w);
const LEGP = (i, t) => i === 0 ? [lerp(48, 34, t) + 4 * bump(t, .35, .5), lerp(46, 32, t) + 9 * bump(t, .3, .5)] : [lerp(32, 18, t) + 14 * bump(t, .28, .35), lerp(30, 19, t) + 2 * bump(t, .2, .3)];
const ARMP = (i, t) => i === 0 ? [lerp(38, 27, t) + 4 * bump(t, .55, .4), lerp(34, 26, t) + 8 * bump(t, .5, .4)] : [lerp(29, 18, t) + 5 * bump(t, .2, .3), lerp(28, 19, t) + 3 * bump(t, .2, .3)];
const PANTP = (i, t) => i === 0 ? [lerp(54, 42, t), lerp(54, 42, t)] : [lerp(42, 32, t), lerp(42, 32, t)];
function grad(x0, y0, x1, y1, stops) { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; }
function F(fn, fill, lw = 3, st = OUT) { g.beginPath(); fn(); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = st; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); } }
const pt = (x, y, a, len) => [x + Math.sin(a) * len, y + Math.cos(a) * len];
// poses: angles from straight down, + = forward. a: arm (upper, elbow), l: leg (thigh, knee ≤ 0)
const POSE = {
  stand: () => ({ fa: [.15, .25], na: [-.1, .2], fl: [-.06, 0], nl: [.1, -.02], lean: 0 }),
  walk: ph => { const s = Math.sin(ph); return { fa: [-.35 * s, .3], na: [.35 * s, .3], fl: [.42 * s, -Math.max(0, -Math.cos(ph)) * .7], nl: [-.42 * s, -Math.max(0, Math.cos(ph)) * .7], lean: .04, bob: Math.abs(Math.cos(ph)) * 10 }; },
  run: ph => { const s = Math.sin(ph); return { fa: [-.9 * s, 1.4], na: [.9 * s, 1.4], fl: [.8 * s, -.5 - Math.max(0, -Math.cos(ph)) * 1.2], nl: [-.8 * s, -.5 - Math.max(0, Math.cos(ph)) * 1.2], lean: .22, bob: Math.abs(Math.cos(ph)) * 26 }; },
  guard: () => ({ fa: [1.2, .9], na: [.9, .9], fl: [-.28, -.1], nl: [.32, -.25], lean: .08, crouch: 30 }),
  atk: k => { const w = k < .35 ? k / .35 : 1 - (k - .35) / .65 * .2, a = k < .35 ? lerp(1.2, 2.9, ss(k / .35)) : lerp(2.9, 1.25, ss(Math.min(1, (k - .35) / .3))); return { fa: [a, k < .35 ? -.4 : lerp(-.4, .05, ss(Math.min(1, (k - .35) / .3)))], na: [.7, 1.1], fl: [-.4, -.1], nl: [.45 * w, -.3], lean: k < .35 ? -.06 : .16, crouch: 40 }; },
  thrust: k => ({ fa: [lerp(.9, 1.55, ss(k)), lerp(1.2, 0, ss(k))], na: [.7, 1.1], fl: [-.45, -.05], nl: [lerp(.3, .6, k), -.35], lean: lerp(.05, .2, k), crouch: 40 }),
  block: () => ({ fa: [.9, 1.0], na: [1.35, .35], fl: [-.35, -.1], nl: [.3, -.3], lean: -.04, crouch: 40 }),
  raise: () => ({ fa: [2.9, .1], na: [-.2, .2], fl: [-.1, 0], nl: [.1, 0], lean: -.05 }),
  raise2: () => ({ fa: [2.8, .15], na: [2.6, .2], fl: [-.12, 0], nl: [.12, 0], lean: -.06 }),
  point: () => ({ fa: [.1, .2], na: [1.5, .05], fl: [-.06, 0], nl: [.1, -.02], lean: .02 }),
  kneel: () => ({ fa: [.1, .2], na: [0, .2], fl: [-.05, -1.5], nl: [1.45, -1.45], lean: .05, kneel: 1 }),
  ride: () => ({ fa: [.5, .9], na: [.6, .9], fl: [.75, -.95], nl: [.85, -1.0], lean: .05, sit: 1 }),
  sit: () => ({ fa: [.4, .9], na: [.5, .9], fl: [1.5, -1.5], nl: [1.55, -1.55], lean: 0, sit: 1 }),
  stagger: () => ({ fa: [-.6, .5], na: [.5, .8], fl: [-.2, -.3], nl: [.35, -.4], lean: -.25, crouch: 60 }),
  hurt: () => ({ fa: [.3, .5], na: [.9, 1.6], fl: [-.15, -.2], nl: [.25, -.3], lean: .3, crouch: 50 }),
  carry: () => ({ fa: [.5, 1.2], na: [.6, 1.25], fl: [-.06, 0], nl: [.1, -.02], lean: 0 }),
};
function wolfMark(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); F(L([[-16, 10], [-12, -14], [-4, -4], [6, -16], [8, -2], [18, 2], [10, 14]]), '#2a3a5a', 0); g.restore(); }
// a wound: a dark cut with fresh blood running down
function wound(x, y, k, t) { g.save(); F(L([[x - 26 * k, y - 8 * k], [x + 26 * k, y + 6 * k], [x - 22 * k, y + 2 * k]]), BLOOD, 2, '#4a0606'); for (let i = 0; i < 3; i++) { const dl = (40 + 50 * i) * k * Math.min(1, (t % 100) * .4 + .6); line([[x - 14 * k + i * 14 * k, y + 4 * k], [x - 14 * k + i * 14 * k + 2, y + dl]], 7 * k, BLOOD); F(E(x - 14 * k + i * 14 * k + 2, y + dl, 6 * k, 8 * k), BLOOD, 0); } g.restore(); }
function helmet(type, col, crest) { const M = col || '#c8ccd6', dk = shadeCol(M.startsWith('#') ? M : '#c8ccd6', -.5);
  if (type === 'grill') { // a gladiator's closed helmet with a grille — the face is hidden
    g.save(); g.scale(.86, .86); g.translate(4, 6);
    F(L([[-70, 50], [-74, -50], [-30, -104], [40, -104], [80, -60], [86, 10], [80, 70], [30, 96], [-40, 90]]), grad(-70, 0, 90, 0, [[0, dk], [.6, M], [1, '#ffffff']])); F(R(-110, -16, 210, 22, 10), M);
    F(E(46, 12, 34, 44), '#1a1a1e', 2.5); for (let i = -2; i <= 2; i++) { line([[46 + i * 13, -28], [46 + i * 13, 52]], 3, M); line([[14, 12 + i * 16], [78, 12 + i * 16]], 3, M); }
    F(L([[-30, -104], [20, -150], [80, -110], [30, -96]]), crest || '#a81c1c', 2.5); g.restore(); return; }
  // a Roman legionary helmet: the bowl, the brow band, the neck guard, the cheek guard
  F(L([[-66, -10], [-70, -64, -20, -100], [40, -102, 68, -60], [72, -30], [-20, -30]]), grad(-70, -100, 80, -20, [[0, dk], [.6, M], [1, '#ffffff']]));
  F(L([[-66, -16], [-118, 6], [-110, 22], [-60, 8]]), M); F(L([[20, -34], [82, -40], [84, -28], [20, -24]]), M, 2.5);
  F(L([[-46, -26], [-10, -26], [-6, 46], [-26, 60], [-48, 36]]), grad(-46, 0, -6, 0, [[0, dk], [1, M]]));
  F(E(0, -102, 10, 8), '#c8a040', 2); if (crest !== false) { const cc = crest || '#b81c1c'; if (type === 'trans') F(L([[-20, -96], [-30, -150], [40, -152], [36, -98]]), cc, 2.5); else { F(L([[-66, -82], [-40, -140], [30, -146], [76, -110], [50, -94], [-10, -104]]), cc, 2.5); g.save(); g.globalAlpha = .35; for (let i = 0; i < 6; i++) line([[-46 + i * 20, -100], [-36 + i * 20, -138]], 2, '#000'); g.restore(); } } }
// weapons in the far hand; o.weapon: 'gladius' | 'spear' | 'axe' | 'hammer' | 'cup' | 'none'; o.wAng rotates it; o.bloody reddens the blade; o.blunt is a dull blade
function weapon(hx, hy, a, o) { const w = o.weapon || 'none'; if (w === 'none') return; g.save(); g.translate(hx, hy); g.rotate(-a + Math.PI / 2 + (o.wAng || 0));
  // the blade points along +x after this rotation: the forearm direction rotated forward
  if (w === 'gladius') { F(L([[30, -11], [210, -9], [250, 0], [210, 9], [30, 11]]), grad(0, -10, 0, 10, [[0, '#f4f6fa'], [.5, '#b8bcc6'], [1, '#7a7e88']]), 2.5); if (o.bloody) F(L([[150, -9], [210, -9], [250, 0], [210, 9], [170, 9]]), BLOOD, 0); F(R(18, -26, 16, 52, 6), '#c8a040', 2.5); F(R(-36, -9, 56, 18, 8), '#5a3a22', 2.5); F(E(-40, 0, 12, 12), '#c8a040', 2); }
  if (w === 'spear') { F(R(-260, -7, 600, 14, 6), '#6a4a2a', 2.5); F(L([[330, -14], [420, 0], [330, 14]]), '#c8ccd6', 2.5); if (o.bloody) F(L([[370, -8], [420, 0], [370, 8]]), BLOOD, 0); }
  if (w === 'axe') { F(R(-80, -9, 380, 18, 6), '#5a3a22', 2.5); F(L([[250, -10], [300, -110], [340, -100], [330, 10]]), grad(0, -100, 0, 10, [[0, '#f4f6fa'], [1, '#6a6e78']]), 2.5); }
  if (w === 'hammer') { F(R(-80, -10, 420, 20, 6), '#4a3220', 2.5); F(R(300, -70, 90, 140, 12), grad(300, 0, 390, 0, [[0, '#4a4a52'], [.6, '#9a9aa4'], [1, '#c8c8d0']]), 3); }
  if (w === 'cup') { g.rotate(-(-a + Math.PI / 2 + (o.wAng || 0))); F(L([[-22, -50], [22, -50], [16, -10], [-16, -10]]), '#d8b040', 2.5); F(R(-4, -10, 8, 26, 2), '#d8b040', 2); F(E(0, 16, 18, 6), '#d8b040', 2); F(E(0, -50, 22, 6), '#5a0a1a', 2); }
  if (w === 'rod') { F(R(-40, -8, 260, 16, 6), '#7a4a2a', 2.5); }
  g.restore(); }
// shields in the near hand: 'scutum' | 'oval' | 'round' | 'small'
function shieldOf(hx, hy, a, o) { const sh = o.shield; if (!sh || sh === 'none') { return; } g.save(); g.translate(hx + 16, hy); const c = o.shieldCol || '#a81c1c';
  if (sh === 'scutum' || sh === 'oval') { const w = 120, h = sh === 'oval' ? 380 : 400;
    F(sh === 'oval' ? E(0, -40, w / 2, h / 2) : R(-w / 2, -40 - h / 2, w, h, 16), grad(-w / 2, 0, w / 2, 0, [[0, shadeCol(c, -.45)], [.5, c], [1, shadeCol(c, .15)]]), 3.5);
    if (sh === 'scutum') { F(R(-w / 2 + 10, -40 - h / 2 + 10, w - 20, h - 20, 12), null, 3, '#e0b030'); for (const sy of [-1, 1]) { line([[-30, -40 + sy * 70], [0, -40 + sy * 130], [30, -40 + sy * 70]], 4, '#e0b030'); } if (o.crack) line([[-30, -200], [10, -60], [-20, 100]], 5, '#1a0a06'); }
    else { F(E(0, -40, w / 2 - 12, h / 2 - 12), null, 3, '#c8a040'); line([[-30, -150], [0, -120, 30, -150]], 4, '#e8d8a0'); }
    F(E(0, -40, 24, 26), grad(-24, 0, 24, 0, [[0, '#8a6a1a'], [1, '#f8e090']]), 3); if (o.bloodShield) { F(L([[-40, -120], [20, -100], [0, -10], [-30, 40], [-50, -40]]), 'rgba(120,10,10,.75)', 0); } }
  if (sh === 'round') { F(E(10, -20, 120, 120), grad(-100, 0, 120, 0, [[0, shadeCol(c, -.45)], [.6, c], [1, shadeCol(c, .15)]]), 3.5); for (let i = 0; i < 6; i++) { const an = i / 6 * TAU; line([[10, -20], [10 + Math.cos(an) * 112, -20 + Math.sin(an) * 112]], 2.5, shadeCol(c, -.4)); } F(E(10, -20, 26, 26), '#8a8a92', 3); if (o.broken) { g.globalCompositeOperation = 'destination-out'; F(L([[10, -140], [60, -20], [10, 100], [140, 100], [140, -140]]), '#000', 0); } }
  if (sh === 'small') { F(R(-46, -100, 92, 120, 10), grad(-46, 0, 46, 0, [[0, shadeCol(c, -.4)], [1, c]]), 3); }
  g.restore(); }
// a man lying on the ground (dead, unconscious or knocked down): the figure rotated on its back
function lie(x, y, s, o, rot = -1.52) { g.save(); g.translate(x, y); g.rotate(rot); fig(0, 0, s, { ...o, pose: o.pose || { fa: [.2, .2], na: [-.3, .4], fl: [-.05, 0], nl: [.15, -.2], lean: 0 }, noShadow: true }); g.restore(); }
// blood: a pool on the ground, a spray of drops (k = 0..1 progress), a splash on the sand
function pool(x, y, r, a = 1) { g.save(); g.globalAlpha = .85 * a; F(E(x, y, r, r * .28), grad(x - r, y, x + r, y, [[0, '#5a0606'], [.5, BLOOD], [1, '#6a0808']]), 0); F(E(x - r * .3, y - r * .05, r * .3, r * .06), 'rgba(255,120,120,.25)', 0); g.restore(); }
function spray(x, y, k, dir = 1, n = 16, sp = 1, seed = 1) { if (k <= 0 || k >= 1) return; g.save(); for (let i = 0; i < n; i++) { const h1 = hash(i * 7 + seed), h2 = hash(i * 13 + seed * 3), vx = dir * (120 + h1 * 380) * sp, vy = -(80 + h2 * 300) * sp, tt = k * 1.1;
    const px = x + vx * tt, py = y + vy * tt + 700 * tt * tt, r = 4 + hash(i + seed) * 9; g.globalAlpha = 1 - k * .5; F(E(px, py, r, r * (1 + k)), i % 3 ? BLOOD : BLOOD2, 0); } g.restore(); }
function splats(x, y, n, seed = 1, sc = 1) { for (let i = 0; i < n; i++) { const px = x + (hash(i * 5 + seed) - .5) * 260 * sc, py = y + (hash(i * 9 + seed) - .5) * 40 * sc, r = (6 + hash(i * 3 + seed) * 16) * sc; F(E(px, py, r, r * .35), BLOOD, 0); } }
// a horse in side view (gallop phase ph or standing), rider drawn by the caller
function horse(x, yf, s, o = {}) { const d = o.dir || 1, ph = o.gallop, C = o.col || '#5a3a24', C2 = shadeCol(C, -.35), MANE = '#1a1410'; g.save(); g.translate(x, yf); g.scale(s * d, s);
  const up = ph != null ? Math.abs(Math.sin(ph)) * 34 : 0; g.save(); g.globalAlpha = .25; F(E(0, 0, 340, 30), '#000', 0); g.restore(); g.translate(0, -up); g.rotate(ph != null ? Math.sin(ph) * .04 : 0);
  const HL = (i, t) => i === 0 ? [lerp(40, 22, t), lerp(40, 22, t)] : i === 1 ? [lerp(20, 17, t), lerp(20, 17, t)] : [lerp(17, 22, t), lerp(17, 22, t)];
  const leg = (hx, hy, a, bend, col, front) => { const [kx, ky] = pt(hx, hy, a, 170), [jx, jy] = pt(kx, ky, a + (front ? -bend : bend), 150), [fx, fy] = pt(jx, jy, a * .5, 70); chain([[hx, hy], [kx, ky], [jx, jy], [fx, fy]], HL, col, 2.5); F(L([[fx - 22, fy - 6], [fx + 24, fy - 6], [fx + 28, fy + 18], [fx - 24, fy + 18]]), '#1a1410', 2); };
  const G = ph != null ? (k) => Math.sin(ph + k) : () => 0;
  leg(-190, -380, .5 * G(0) - .05, ph != null ? .5 + .5 * G(1) : .05, C2, false); leg(200, -390, .55 * G(2.2), ph != null ? .7 + .6 * G(3) : .05, C2, true);
  // the body: barrel, chest, rump
  F(() => { g.moveTo(-280, -470); g.bezierCurveTo(-300, -600, -160, -620, 0, -600); g.bezierCurveTo(140, -600, 200, -640, 250, -580); g.bezierCurveTo(300, -520, 280, -400, 230, -360); g.bezierCurveTo(120, -330, -60, -330, -200, -360); g.bezierCurveTo(-270, -380, -290, -420, -280, -470); g.closePath(); },
    grad(0, -620, 0, -330, [[0, shadeCol(C, .18)], [.55, C], [1, C2]]));
  // the neck and the head
  F(() => { g.moveTo(180, -590); g.bezierCurveTo(230, -700, 280, -790, 340, -800); g.bezierCurveTo(380, -800, 470, -720, 490, -690); g.bezierCurveTo(500, -660, 470, -640, 440, -650); g.bezierCurveTo(400, -660, 360, -660, 340, -640); g.bezierCurveTo(320, -560, 300, -480, 250, -450); g.closePath(); },
    grad(200, -800, 450, -500, [[0, C2], [.5, C], [1, shadeCol(C, .1)]]));
  F(L([[190, -600], [250, -720], [320, -810], [350, -800], [300, -720], [250, -600]]), MANE, 2); F(L([[330, -800], [346, -850], [360, -800]]), C, 2);
  F(E(400, -742, 9, 7), '#000', 0); F(E(482, -680, 7, 5), '#000', 0); line([[440, -650], [340, -650], [200, -590]], 3.5, '#3a2414');
  // the tail and the near legs
  F(() => { g.moveTo(-270, -520); g.bezierCurveTo(-360 - (ph != null ? 40 * G(0) : 0), -500, -380, -380, -330, -300); g.bezierCurveTo(-330, -380, -310, -450, -260, -470); g.closePath(); }, MANE, 2);
  leg(-150, -380, -.5 * G(0) + .05, ph != null ? .5 - .5 * G(1) : .05, C, false); leg(240, -390, -.55 * G(2.2), ph != null ? .7 - .6 * G(3) : .05, C, true);
  if (o.saddle !== false) { F(L([[-100, -600], [90, -608], [100, -520], [-110, -520]]), grad(0, -600, 0, -520, [[0, o.blanket || '#9a1418'], [1, shadeCol(o.blanket || '#9a1418', -.4)]]), 2.5); line([[-100, -530], [100, -530]], 4, '#e0b030'); }
  g.restore(); }
function tiger(x, yf, s, o = {}) { const d = o.dir || 1, p = o.lunge || 0, C = '#e08a2a'; g.save(); g.translate(x, yf - p * 50 * s); g.scale(s * d, s); g.rotate(-p * .15);
  g.save(); g.globalAlpha = .25; F(E(0, 0, 220, 22), '#000', 0); g.restore();
  for (const [lx, a] of [[-150, p * .7], [-110, -.2], [110, -p * .9], [150, .3]]) { const [kx, ky] = pt(lx, -150, a, 80), [ax, ay] = pt(kx, ky, a * .3, 70); limb(lx, -160, kx, ky, 26, 18, C); limb(kx, ky, ax, ay, 18, 16, C); }
  line([[-190, -200], [-300, -260], [-330, -180]], 16, C); F(E(0, -200, 210, 76), grad(0, -276, 0, -124, [[0, C], [.7, C], [1, '#f8e8d0']]));
  for (let i = -4; i <= 4; i++) F(L([[i * 40 - 10, -272], [i * 40 + 10, -270], [i * 40 + 4, -190], [i * 40 - 6, -210]]), '#1a1410', 0);
  F(E(200, -240, 74, 66), C); F(E(240, -210, 40, 30), '#f8e8d0', 2.5); F(L([[160, -300], [170, -330], [196, -304]]), C); F(E(220, -258, 8, 6), '#e8c020', 1.5); for (const yy of [-280, -250]) line([[150, yy], [190, yy + 8]], 6, '#1a1410');
  if (o.roar) { F(E(256, -196, 26, 22 * o.roar), '#5a1010', 2.5); line([[238, -214], [242, -196]], 3, '#fff'); line([[270, -214], [266, -196]], 3, '#fff'); }
  if (o.chain) line([[150, -230], [o.chain[0], o.chain[1]]], 7, '#6a6a72');
  g.restore(); }
// ---------------------------------------------------------------- «Генерал Максим» v2: the big-head documentary style (a big round head with a big eye and a beard, a short body, thick outlines)
// these declarations replace fig / torsoMuscle / headR from mx_figs.js (the file is concatenated after it)
const LG1 = 105, LG2 = 95, AR1 = 112, AR2 = 98, TOR = 215, LWC = 5;
const LEGC = (i, t) => i === 0 ? [lerp(36, 28, t), lerp(36, 28, t) + 3 * bump(t, .3, .5)] : [lerp(27, 21, t) + 5 * bump(t, .3, .4), lerp(26, 21, t)];
const ARMC = (i, t) => i === 0 ? [lerp(25, 20, t), lerp(25, 20, t) + 4 * bump(t, .5, .4)] : [lerp(21, 17, t), lerp(21, 17, t)];
const PANTC = (i, t) => i === 0 ? [lerp(42, 34, t), lerp(42, 34, t)] : [lerp(34, 28, t), lerp(34, 28, t)];
function fig(x, yf, s, o = {}) {
  const d = o.dir || 1, p = o.pose || POSE.stand(), sk = o.skin || SK.hero, kit = o.kit === 'dress' ? 'toga' : (o.kit || 'tunic'), TC = o.kit === 'dress' ? (o.col || '#3a5a8a') : '#efe8da', big = o.big || 1, S2 = s * big;
  const bob = ((p.bob || 0) + (p.crouch || 0)) * .45, hipY = o.hipAt ? 0 : -(LG1 + LG2) + bob + (p.kneel ? 105 : 0) + (p.sit ? 105 : 0);
  g.save(); g.translate(x, yf); g.scale(S2 * d, S2);
  if (!o.noShadow && !p.sit && !o.hipAt) { g.save(); g.globalAlpha = .3; F(E(10, 0, 140, 22), '#000', 0); g.restore(); }
  g.translate(0, hipY); g.rotate(p.lean || 0);
  const ch = -TOR, cloth = { general: '#9a1418', legion: '#a81c1c', praet: '#4a1a4a', centurion: '#a81c1c', barb: '#6a5034', glad: '#e8dcc0', emperor: '#5a1a6a', toga: TC, tunic: o.col || '#8a6a48', slave: '#9a8a6a', hoodie: o.col || '#2a2a34', suit: o.col || '#1c1c24', shirt: o.col || '#e8e4dc' }[kit];
  const MOD = kit === 'hoodie' || kit === 'suit' || kit === 'shirt', PNT = o.pants || (kit === 'suit' ? '#1c1c24' : '#34445e');
  const armor = { general: 'cuir', legion: 'seg', praet: 'seg', centurion: 'seg', emperor: 'gold' }[kit], legCol = sk;
  const legs = (side) => { const [a1, a2] = side ? p.nl : p.fl, hx = side ? 12 : -12, [kx, ky] = pt(hx, -6, a1, LG1), [ax, ay] = pt(kx, ky, a1 + a2, LG2), sc = side ? 0 : -.14;
    if (MOD) chain([[hx, -6], [kx, ky], [ax, ay]], PANTC, shadeCol(PNT, sc), LWC); else if (kit === 'barb') chain([[hx, -6], [kx, ky], [ax, ay]], PANTC, shadeCol('#6a5a44', sc), LWC); else if (kit !== 'toga') chain([[hx, -6], [kx, ky], [ax, ay]], LEGC, shadeCol(legCol, sc), LWC);
    if (kit === 'toga') { chain([[kx + (ax - kx) * .5, ky + (ay - ky) * .5], [ax, ay]], (i, t) => [20, 20], shadeCol(sk, sc), LWC); }
    const fc = kit === 'slave' ? shadeCol(sk, sc) : kit === 'barb' ? '#3a2a1e' : shadeCol('#5a3a22', sc);
    if (MOD) { F(L([[ax - 26, ay - 18], [ax + 14, ay - 18], [ax + 48, ay - 4], [ax + 50, ay + 10], [ax - 28, ay + 10]]), kit === 'suit' ? '#111' : ((side ? o.shoes : (o.shoes2 || o.shoes)) || '#f0f0f0'), LWC); F(R(ax - 28, ay + 4, 80, 10, 4), kit === 'suit' ? '#000' : '#c8c8c8', 0); } else
    F(L([[ax - 22, ay - 14], [ax + 14, ay - 14], [ax + 44, ay - 2], [ax + 46, ay + 12], [ax - 24, ay + 12]]), fc, LWC);
    if (['general', 'legion', 'praet', 'centurion', 'emperor', 'glad', 'tunic'].includes(kit)) for (let i = 1; i < 3; i++) { const q = .55 + i * .15; line([[kx + (ax - kx) * q - 20, ky + (ay - ky) * q + 4], [kx + (ax - kx) * q + 18, ky + (ay - ky) * q - 4]], 3.5, '#3a2414'); }
    if ((side && (armor === 'cuir' || armor === 'gold' || o.greave)) || (kit === 'glad' && side)) { const ux = kx + (ax - kx) * .1, uy = ky + (ay - ky) * .1, lx = kx + (ax - kx) * .8, ly = ky + (ay - ky) * .8;
      F(L([[ux - 26, uy - 2], [ux + 28, uy], [lx + 22, ly], [lx - 20, ly]]), grad(kx - 26, 0, kx + 26, 0, [[0, '#6a6a74'], [.55, armor === 'gold' ? '#f0d070' : '#d8dce4'], [1, '#8a8a94']]), LWC); }
    return [ax, ay]; };
  const arm = (near) => { const [a1, a2] = near ? p.na : p.fa, sx = near ? 22 : -18, sy = ch + 14, [ex, ey] = pt(sx, sy, a1, AR1), [hx, hy] = pt(ex, ey, a1 + a2, AR2), sc = near ? 0 : -.16;
    const sleeve = (armor || kit === 'legion') ? cloth : (kit === 'toga' || kit === 'tunic' || kit === 'slave' ? cloth : null);
    chain([[sx, sy], [ex, ey], [hx, hy]], ARMC, shadeCol(sk, sc), LWC);
    if (MOD) { const fx = ex + (hx - ex) * .82, fy = ey + (hy - ey) * .82; chain([[sx, sy - 4], [ex, ey], [fx, fy]], (i, t) => i === 0 ? [30, 30] : [lerp(28, 24, t), lerp(28, 24, t)], shadeCol(o.split ? o.split[near ? 1 : 0] : cloth, sc), LWC); if (kit === 'suit') F(E(fx, fy, 18, 18), '#f4f4f4', 3); }
    else if (sleeve) { const [mx, my] = pt(sx, sy, a1, kit === 'toga' ? 100 : 55); chain([[sx, sy - 4], [mx, my]], (i, t) => [31, 31], shadeCol(sleeve, sc), LWC); }
    if ((kit === 'glad' && !near) || (o.manica && !near)) for (let i = 0; i < 4; i++) { const q = .1 + i * .2, cx = ex + (hx - ex) * q, cy = ey + (hy - ey) * q; F(E(cx, cy, 25, 10, -(a1 + a2) + Math.PI), grad(cx - 22, 0, cx + 22, 0, [[0, '#7a7e88'], [.6, '#d8dce4'], [1, '#9a9ea8']]), 3); }
    if (o.tattoo && near) { g.save(); g.globalAlpha = .85; const [tx, ty] = pt(sx, sy, a1, 55); wolfMark(tx + 4, ty, .8); g.restore(); }
    if (armor === 'cuir' || armor === 'gold' || kit === 'centurion' || kit === 'praet') chain([[ex + (hx - ex) * .25, ey + (hy - ey) * .25], [ex + (hx - ex) * .75, ey + (hy - ey) * .75]], (i, t) => [23, 23], armor === 'gold' ? '#a8801a' : '#5a3a22', 3.5);
    const fa = a1 + a2; g.save(); g.translate(hx, hy); g.rotate(-fa); F(E(0, 14, 22, 20), shadeCol(sk, sc - .03), LWC); g.globalAlpha = .5; line([[-10, 22], [12, 22]], 2.5, OUT); g.restore();
    if (o.bound && near) { line([[hx - 26, hy - 4], [hx + 26, hy + 8]], 6, '#a8884a'); line([[hx - 24, hy + 12], [hx + 24, hy + 20]], 6, '#a8884a'); }
    return [hx, hy, fa]; };
  if (o.cloak) { const cc = o.cloak, wv = Math.sin((o.t || 0) * 3) * 14 + (p.lean || 0) * 140 + (p.bob ? 40 : 0); F(L([[-34, ch - 6], [50, ch - 6], [-46 - wv * .3, 70], [-160 - wv * .7, 150 + (p.bob ? -50 : 0)], [-110 - wv * .4, -30]]), grad(-150, 0, 50, 0, [[0, shadeCol(cc, -.45)], [1, cc]]), LWC); }
  const W1 = arm(false); g.save(); g.translate(W1[0], W1[1]); g.scale(.78, .78); weapon(0, 0, W1[2], o); g.restore();
  legs(false);
  // the torso: short and stocky
  const TP = (k = 0) => () => { g.moveTo(-58 - k, 8); g.bezierCurveTo(-72 - k, -70, -84 - k, ch + 60, -66 - k, ch + 10); g.quadraticCurveTo(-30, ch - 16 - k, 16, ch - 14 - k); g.quadraticCurveTo(68 + k, ch - 12 - k, 80 + k, ch + 40);
    g.bezierCurveTo(92 + k, ch + 90, 72 + k, ch + 130, 62 + k, ch + 165); g.quadraticCurveTo(58 + k, -30, 60 + k, 8); g.closePath(); };
  const metal = (M) => grad(-80, 0, 90, 0, [[0, M[0]], [.6, M[1]], [.85, M[2]], [1, M[1]]]);
  if (kit === 'glad' || kit === 'slave' || kit === 'barb') { F(TP(), grad(-80, 0, 90, 0, [[0, shadeCol(sk, -.3)], [.6, sk], [1, shadeCol(sk, .12)]]), LWC); torsoMuscle(ch);
    if (kit === 'barb' && o.fur !== false) { F(L([[-70, ch + 8], [-40, ch - 10], [-20, ch + 110], [-64, ch + 150]]), '#6a4a2a', 3.5); F(L([[40, ch - 12], [76, ch + 24], [68, ch + 140], [30, ch + 110]]), '#6a4a2a', 3.5); } }
  else F(TP(), grad(-80, 0, 90, 0, [[0, shadeCol(cloth, -.35)], [.6, cloth], [1, shadeCol(cloth, .1)]]), LWC);
  if (o.split) { g.save(); g.beginPath(); TP()(); g.clip(); F(R(-100, ch - 40, 108, 300), grad(-80, 0, 8, 0, [[0, shadeCol(o.split[0], -.3)], [1, o.split[0]]]), 0); F(R(8, ch - 40, 100, 300), grad(8, 0, 90, 0, [[0, o.split[1]], [1, shadeCol(o.split[1], .12)]]), 0); line([[8, ch - 30], [8, 20]], 4, OUT); g.restore(); F(TP(), null, LWC); }
  if (armor === 'seg') { g.save(); g.beginPath(); TP(3)(); g.clip(); for (let i = 0; i < 6; i++) { const y0 = 6 - i * 32; F(L([[-100, y0 + 4], [110, y0 - 3], [110, y0 - 34], [-100, y0 - 26]]), metal(['#50545e', '#c4c8d2', '#f0f2f6']), 3); } g.restore();
    F(L([[-56, ch - 6], [16, ch - 20], [64, ch - 10], [74, ch + 42], [-68, ch + 46]]), metal(['#5a5e68', '#d0d4dc', '#f4f6fa']), 3.5); for (const xx of [-30, 30]) F(E(xx, ch + 46, 6, 6), '#c8a040', 2); F(TP(3), null, LWC); }
  if (armor === 'cuir' || armor === 'gold') { const M = armor === 'gold' ? ['#7a5a10', '#e8c048', '#fff0a8'] : ['#5a5e68', '#c8ccd6', '#f6f8fc'];
    F(TP(4), metal(M), LWC); g.save(); g.globalAlpha = .6; line([[10, ch + 54], [46, ch + 88, 80, ch + 64]], 3.5, M[0]); line([[-6, ch + 56], [-32, ch + 88, -64, ch + 70]], 3.5, M[0]); line([[20, ch + 112], [22, -30]], 3, M[0]); for (const yy of [-60, -96]) line([[-14, yy], [54, yy - 4]], 3, M[0]); g.restore();
    if (armor === 'gold') F(E(32, ch + 84, 13, 13), '#c8241c', 3); F(R(-76, -30, 156, 22, 6), '#7a1a1a', 3.5); }
  if (armor || kit === 'centurion') for (let i = 0; i < 8; i++) F(R(-66 + i * 17, -12, 15, 66, 4), armor === 'gold' ? '#c8a040' : '#6a4428', 3);
  if (kit === 'glad') { F(L([[-70, -26], [72, -26], [62, 50], [0, 68], [-62, 50]]), '#ece0c8', LWC); F(R(-74, -42, 150, 26, 8), '#6a4428', LWC); F(E(8, -30, 11, 10), '#e0b030', 3); }
  if (kit === 'slave') { F(L([[-70, -32], [72, -32], [64, 56], [8, 74], [-60, 50]]), '#8a7a5a', LWC); F(R(-72, -44, 146, 20, 6), '#5a4a32', 3.5); }
  if (kit === 'barb') F(R(-72, -20, 148, 24, 6), '#4a3220', 3.5);
  if (kit === 'tunic') { F(L([[-72, 14], [76, 14], [88, 100], [-80, 100]]), grad(-80, 0, 80, 0, [[0, shadeCol(cloth, -.3)], [1, cloth]]), LWC); F(R(-74, -24, 150, 22, 6), '#4a3020', 3.5); }
  if (kit === 'toga') { const bt = -hipY - 16; F(L([[-66, 16], [70, 16], [96, bt], [-88, bt]]), grad(-80, 0, 80, 0, [[0, shadeCol(TC, -.32)], [.6, TC], [1, shadeCol(TC, .2)]]), LWC); F(L([[52, ch], [80, ch + 24], [-44, 0], [-76, 8]]), grad(-80, 0, 80, 0, [[0, shadeCol(TC, -.25)], [1, shadeCol(TC, .1)]]), 3.5); if (o.kit !== 'dress') line([[58, ch + 4], [-58, 4]], 10, '#6a1a6a'); else F(R(-60, -8, 126, 14, 6), '#c8a040', 3); }
  if (kit === 'hoodie') { if (o.split) F(R(-46, -96, 110, 54, 14), null, 3.5); else F(R(-46, -96, 110, 54, 14), shadeCol(cloth, -.15), 3.5); F(R(-62, -22, 132, 22, 8), shadeCol(cloth, -.2), 3.5); line([[18, ch + 20], [14, ch + 80]], 3.5, '#ddd'); line([[40, ch + 18], [42, ch + 76]], 3.5, '#ddd'); if (o.ghost) { g.save(); g.translate(22, ch + 108); F(() => { g.moveTo(-20, 22); g.lineTo(-20, -2); g.arc(0, -2, 20, Math.PI, 0); g.lineTo(20, 22); g.lineTo(13, 15); g.lineTo(7, 22); g.lineTo(0, 15); g.lineTo(-7, 22); g.lineTo(-13, 15); g.closePath(); }, '#eef0f6', 3); F(E(-7, -2, 4, 6), '#14141a', 0); F(E(8, -2, 4, 6), '#14141a', 0); g.restore(); } else if (o.logo) F(E(20, ch + 110, 22, 22), o.logo, 3); }
  if (kit === 'suit') { F(L([[2, ch - 12], [52, ch - 10], [26, ch + 120]]), '#f4f4f4', 3); F(L([[22, ch + 4], [34, ch + 4], [36, ch + 100], [27, ch + 118], [18, ch + 100]]), o.tie || '#1a1a1a', 2.5); line([[0, ch - 10], [26, ch + 126]], 4, '#000'); line([[54, ch - 8], [28, ch + 126]], 4, '#000'); }
  if (kit === 'shirt') { F(R(-60, -24, 128, 20, 6), '#3a2a1e', 3); line([[26, ch - 10], [26, -20]], 3, shadeCol(cloth, -.3)); }
  if (kit === 'emperor' || kit === 'general') F(L([[44, ch - 4], [82, ch + 16], [60, ch + 40], [22, ch + 10]]), o.cloak || cloth, 3.5);
  if (o.chains) { line([[-30, -50], [30, -34]], 7, '#5a5a62'); }
  if (o.collar) F(R(-30, ch - 26, 64, 22, 8), '#5a5a62', 3.5);
  legs(true);
  if (o.pin) { F(E(52, ch + 70, 18, 18), '#ffd23a', 3.5); g.save(); g.font = '900 24px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#111'; g.fillText('?', 52, ch + 71); g.restore(); }
  if (kit === 'hoodie' && !o.hood) F(() => { g.moveTo(-70, ch + 10); g.quadraticCurveTo(-90, ch - 60, -40, ch - 70); g.quadraticCurveTo(30, ch - 60, 50, ch + 4); g.closePath(); }, shadeCol(cloth, -.25), LWC);
  chain([[4, ch + 16], [8, ch - 26]], (i, t) => [30, 27], shadeCol(sk, -.12), LWC);
  g.save(); g.translate(14, ch - 122); g.rotate(-(p.lean || 0) * .5 + (o.headTilt || 0)); g.scale(1.95, 1.95); headR(o); g.restore();
  if (o.neckPhones) { line([[-50, ch + 26], [10, ch + 64, 70, ch + 26]], 11, '#f4f4f8'); line([[-50, ch + 26], [10, ch + 64, 70, ch + 26]], 3, OUT); F(E(-54, ch + 30, 24, 28), '#f4f4f8', 4); F(E(74, ch + 30, 24, 28), '#f4f4f8', 4); F(E(74, ch + 30, 11, 13), '#d8d8e0', 0); }
  const W2 = arm(true); g.save(); g.translate(W2[0], W2[1]); g.scale(.62, .62); shieldOf(0, 0, W2[2], o); g.restore();
  if (o.wounds) for (const [wx, wy, wl] of o.wounds) wound(wx * .6, wy * .6, (wl || 1) * .75, o.t || 0);
  g.restore(); }
function torsoMuscle(ch) { g.save(); g.globalAlpha = .45; line([[-34, ch + 70], [0, ch + 82, 46, ch + 66]], 3.5, OUT); line([[4, ch + 30], [8, ch + 160]], 3, OUT); for (const yy of [ch + 112, ch + 138, ch + 162]) { line([[-26, yy], [-4, yy + 2]], 3, OUT); line([[14, yy], [36, yy - 2]], 3, OUT); } g.restore(); }
// the head: drawn in the old head's coordinates (skull radius ≈ 72) and scaled up by the body, so the helmets still fit
function headR(o) { const f = o.face || {}, sk = f.skin || o.skin || SK.hero, hel = o.helm, HC = f.hair || '#2a1a12', fem = f.fem;
  const skull = () => { g.moveTo(-56, 40); g.bezierCurveTo(-86, 0, -76, -78, -6, -86); g.bezierCurveTo(52, -88, 78, -48, 74, -14); g.quadraticCurveTo(86, 0, 74, 12); g.quadraticCurveTo(72, 36, 58, 52); g.quadraticCurveTo(36, 76, 4, 74); g.quadraticCurveTo(-34, 70, -56, 40); g.closePath(); };
  if (fem && (!hel || hel === 'none') && !o.hood) { const HCb = shadeCol(HC, -.15); F(() => { g.moveTo(-30, -92); g.bezierCurveTo(-112, -84, -118, 60, -106, 168); g.quadraticCurveTo(-98, 200, -72, 188); g.quadraticCurveTo(-52, 206, -34, 182); g.quadraticCurveTo(-16, 196, -4, 168); g.quadraticCurveTo(-22, 100, 12, 48); g.closePath(); }, HCb, 3); line([[-80, 0], [-88, 80, -80, 160]], 2.5, shadeCol(HC, -.4)); line([[-56, 20], [-60, 100, -50, 170]], 2.5, shadeCol(HC, -.4)); }
  else if (f.long && (!hel || hel === 'none') && !o.hood) { const HCb = shadeCol(f.hair || '#2a1a12', -.15); F(() => { g.moveTo(-40, -80); g.bezierCurveTo(-100, -70, -104, 40, -96, 150); g.quadraticCurveTo(-90, 190, -40, 196); g.quadraticCurveTo(-10, 190, 0, 150); g.quadraticCurveTo(-20, 80, 20, 40); g.closePath(); }, HCb, 3);
    if (f.pony) F(() => { g.moveTo(-70, -50); g.bezierCurveTo(-140, -30, -150, 90, -120, 160); g.quadraticCurveTo(-100, 120, -96, 40); g.closePath(); }, HCb, 3); }
  F(skull, grad(-70, -40, 80, 40, [[0, shadeCol(sk, -.25)], [.5, sk], [1, shadeCol(sk, .08)]]), 3);
  if (!fem && f.stubble !== false && !f.beard) { g.save(); g.globalAlpha = .2; F(L([[-40, 34], [-10, 64], [30, 70], [56, 50], [40, 46], [0, 40]]), '#2a1a12', 0); g.restore(); }
  if (f.beard) { F(() => { g.moveTo(-44, 18); g.quadraticCurveTo(-40, 62, -4, 80); g.quadraticCurveTo(36, 88, 62, 54); g.quadraticCurveTo(70, 40, 66, 30); g.quadraticCurveTo(52, 30, 46, 40); g.quadraticCurveTo(30, 34, 20, 44); g.quadraticCurveTo(-10, 40, -30, 14); g.closePath(); }, f.beard, 2.5); }
  // the ear
  F(E(-26, 10, 13, 17), shadeCol(sk, -.1), 3); line([[-28, 2], [-22, 10, -28, 18]], 2.5, shadeCol(sk, -.45));
  // eyes: a big near eye and a narrow far eye at the face's edge
  const br = o.brow ?? 0, eyes = o.eyes || 'open', lk = o.look || [1, 0], lid = eyes === 'wide' ? 0 : (o.lid ?? (br < -.3 ? .42 : br > .4 ? .2 : .3));
  const eye = (ex, ey, rx, ry, pr) => { if (eyes === 'closed') { line([[ex - rx, ey + 2], [ex, ey + ry * .4, ex + rx, ey + 2]], 3.5, OUT); return; }
    F(E(ex, ey, rx, ry), '#fbf8f2', 3); g.save(); g.beginPath(); g.ellipse(ex, ey, rx, ry, 0, 0, TAU); g.clip(); F(E(ex + lk[0] * rx * .4, ey + 2 + lk[1] * ry * .3, pr, pr * 1.1), f.eye || '#2a1a12', 0); F(E(ex + lk[0] * rx * .4 + pr * .35, ey - pr * .3, pr * .3, pr * .3), '#fff', 0);
    if (lid > 0) F(R(ex - rx - 2, ey - ry - 2, rx * 2 + 4, ry * 2 * lid + 2), shadeCol(sk, -.06), 0); g.restore(); F(E(ex, ey, rx, ry), null, 3); if (lid > 0) line([[ex - rx, ey - ry + ry * 2 * lid], [ex + rx, ey - ry + ry * 2 * lid]], 3, OUT);
    if (fem) line([[ex + rx - 4, ey - ry + 4], [ex + rx + 6, ey - ry - 2]], 2.5, OUT); };
  eye(26, -10, 17, 19, 8.5); g.save(); g.beginPath(); skull(); g.clip(); eye(66, -10, 9, 17, 6); g.restore();
  // brows: thick, angry drops the inner (front) end
  const bc = f.brow || HC; F(L([[8, -34 - br * 4], [46, -38 + br * 8 + (br < 0 ? -br * 10 : 0)], [46, -30 + br * 8 + (br < 0 ? -br * 10 : 0)], [8, -26 - br * 4]]), bc, 2); F(L([[58, -36 + (br < 0 ? -br * 8 : 0)], [74, -34], [74, -28], [58, -28 + (br < 0 ? -br * 8 : 0)]]), bc, 1.5);
  if (f.age) { g.save(); g.globalAlpha = .5; line([[10, 8], [22, 14, 40, 10]], 2.5, OUT); line([[-6, -52], [30, -56]], 2, OUT); line([[-4, -62], [28, -66]], 2, OUT); line([[46, 22], [36, 40]], 2.5, OUT); g.restore(); }
  // the nose (a soft line inside the profile bump) and the mouth
  line([[70, -2], [64, 14], [72, 16]], 3, shadeCol(sk, -.45));
  const m = o.mouth || 'calm', mo2 = m === 'talk' ? (Math.sin((o.t || 0) * 19) > -.1 ? 1 : .25) : 0, mc = '#3a0a0a', mx = 52, my = 38;
  if (m === 'shout' || mo2 > .5) F(E(mx, my + 4, 10, m === 'shout' ? 14 : 8), mc, 3);
  else if (m === 'smirk') line([[mx - 12, my + 2], [mx + 4, my + 2], [mx + 12, my - 4]], 3.5, mc);
  else if (m === 'pain') { F(L([[mx - 14, my - 2], [mx + 12, my - 2], [mx + 8, my + 8], [mx - 10, my + 8]]), mc, 3); line([[mx - 12, my + 2], [mx + 10, my + 2]], 2, '#eee'); }
  else if (m === 'smile') line([[mx - 14, my - 2], [mx, my + 6, mx + 12, my - 4]], 3.5, mc);
  else line([[mx - 12, my + 2], [mx + 10, my + 1]], 3.5, fem ? '#b84a4a' : mc);
  if (f.beard) F(L([[34, 30], [50, 26], [68, 30], [62, 34], [50, 32], [38, 36]]), f.beard, 2);   // the moustache
  if (f.scar) line([[18, -46], [34, 14]], 3.5, '#9a4a44');
  if (o.bloodFace) { F(L([[30, -50], [44, -46], [40, 0], [34, 20], [28, -10]]), BLOOD, 0); F(E(-30, -40, 12, 8), BLOOD, 0); }
  if (o.bruise) F(E(30, -6, 26, 24), 'rgba(90,40,90,.45)', 0);
  if (o.sweat) F(E(-40, -36, 5, 8), 'rgba(200,230,255,.85)', 1.5);
  if (o.neckMarks) for (const xx of [-10, 14, 34]) F(E(xx, 82, 8, 5), 'rgba(70,50,130,.8)', 0);
  if (o.shades) { F(R(6, -26, 42, 26, 9), '#0c0c10', 2.5); F(R(56, -25, 22, 24, 7), '#0c0c10', 2); line([[48, -16], [56, -16]], 3, '#0c0c10'); line([[6, -18], [-24, -14]], 3, '#0c0c10'); g.save(); g.globalAlpha = .35; line([[12, -20], [24, -10]], 3, '#fff'); g.restore(); }
  if (o.phones) { line([[-40, -60], [-20, -110, 30, -96]], 12, '#e8443c'); F(R(-46, -14, 30, 50, 12), '#e8443c', 3); }
  if (o.glasses) { F(E(26, -10, 22, 22), null, 3, '#2a2a2a'); F(E(66, -10, 11, 20), null, 3, '#2a2a2a'); line([[-26, -10], [4, -10]], 3, '#2a2a2a'); }
  // the hair
  if (o.hood) { const open = () => { g.moveTo(92, -50); g.bezierCurveTo(74, -80, 20, -82, -8, -66); g.bezierCurveTo(-34, -50, -36, 10, -30, 50); g.quadraticCurveTo(-26, 78, -8, 96); };
    F(() => { g.moveTo(-8, 96); g.quadraticCurveTo(-60, 104, -92, 76); g.bezierCurveTo(-122, 20, -112, -80, -60, -116); g.bezierCurveTo(-10, -146, 70, -132, 96, -84); g.quadraticCurveTo(104, -64, 92, -50); g.bezierCurveTo(74, -80, 20, -82, -8, -66); g.bezierCurveTo(-34, -50, -36, 10, -30, 50); g.quadraticCurveTo(-26, 78, -8, 96); g.closePath(); }, grad(-110, -60, 90, 0, [[0, shadeCol(o.hood, -.25)], [.6, o.hood], [1, shadeCol(o.hood, .12)]]), 3);
    g.save(); g.beginPath(); open(); g.lineWidth = 14; g.strokeStyle = shadeCol(o.hood, -.55); g.lineCap = 'round'; g.stroke(); g.beginPath(); open(); g.lineWidth = 3; g.strokeStyle = OUT; g.stroke(); g.restore();
    line([[-60, -116], [-84, -40, -70, 40]], 3, shadeCol(o.hood, -.45)); line([[20, -132], [-20, -100, -34, -56]], 2.5, shadeCol(o.hood, -.4)); } else
  if (!hel || hel === 'none') {
    if (f.bald) F(() => { g.moveTo(-74, 6); g.bezierCurveTo(-82, -30, -70, -50, -56, -58); g.quadraticCurveTo(-56, -20, -40, 4); g.closePath(); }, HC, 2.5);
    else if (fem) { F(() => { g.moveTo(-58, 80); g.bezierCurveTo(-98, 20, -88, -92, -6, -98); g.bezierCurveTo(56, -100, 90, -66, 84, -34); g.quadraticCurveTo(74, -62, 58, -50); g.quadraticCurveTo(48, -66, 32, -58); g.quadraticCurveTo(22, -70, 10, -68); g.quadraticCurveTo(-14, -56, -26, -26); g.quadraticCurveTo(-38, 30, -24, 86); g.closePath(); }, HC, 3);
      line([[10, -94], [30, -80, 60, -58]], 2.5, shadeCol(HC, .25)); F(() => { g.moveTo(-34, -40); g.bezierCurveTo(-56, 40, -46, 120, -22, 176); g.quadraticCurveTo(-8, 156, -4, 124); g.bezierCurveTo(-16, 70, -14, 10, -10, -40); g.closePath(); }, HC, 3);
      if (f.streak) F(() => { g.moveTo(-26, -36); g.bezierCurveTo(-42, 40, -34, 116, -18, 168); g.quadraticCurveTo(-12, 156, -12, 136); g.bezierCurveTo(-22, 80, -22, 16, -16, -38); g.closePath(); }, f.streak, 2); }
    else if (f.long) F(() => { g.moveTo(-60, 70); g.bezierCurveTo(-96, 20, -84, -90, -6, -94); g.bezierCurveTo(52, -96, 82, -58, 76, -26); g.quadraticCurveTo(50, -54, 10, -54); g.quadraticCurveTo(-24, -50, -34, -16); g.quadraticCurveTo(-36, 30, -20, 84); g.closePath(); }, HC, 3);
    else if (f.style === 'buzz') { g.save(); g.globalAlpha = .85; F(() => { g.moveTo(-62, 20); g.bezierCurveTo(-84, -30, -66, -88, -6, -88); g.bezierCurveTo(48, -90, 74, -58, 70, -36); g.quadraticCurveTo(40, -60, 0, -58); g.quadraticCurveTo(-30, -52, -40, -20); g.closePath(); }, HC, 2.5); g.restore(); }
    else if (f.style === 'spiky') F(() => { g.moveTo(-64, 24); g.bezierCurveTo(-92, -20, -80, -80, -50, -90); g.lineTo(-40, -126); g.lineTo(-20, -96); g.lineTo(0, -132); g.lineTo(18, -98); g.lineTo(42, -128); g.lineTo(50, -90); g.lineTo(80, -104); g.lineTo(76, -40); g.quadraticCurveTo(40, -58, 10, -52); g.quadraticCurveTo(-30, -46, -40, 14); g.closePath(); }, HC, 3);
    else if (f.style === 'curly') { for (const [cx, cy, r] of [[-56, -30, 30], [-50, -70, 32], [-20, -92, 32], [16, -96, 30], [48, -80, 28], [70, -50, 22], [-62, 6, 24]]) F(E(cx, cy, r, r), HC, 3); }
    else if (f.style === 'side') F(() => { g.moveTo(-64, 24); g.bezierCurveTo(-90, -24, -72, -96, -6, -98); g.bezierCurveTo(60, -100, 92, -70, 84, -24); g.quadraticCurveTo(60, -30, 40, -50); g.quadraticCurveTo(20, -34, -10, -44); g.quadraticCurveTo(-36, -30, -40, 14); g.closePath(); }, HC, 3);
    else F(() => { g.moveTo(-64, 24); g.bezierCurveTo(-90, -24, -72, -92, -6, -94); g.bezierCurveTo(50, -96, 80, -62, 76, -30); g.quadraticCurveTo(66, -42, 56, -40); g.quadraticCurveTo(40, -58, 18, -50); g.quadraticCurveTo(-8, -54, -22, -36); g.quadraticCurveTo(-36, -16, -40, 14); g.closePath(); }, HC, 3);
    if (f.streak && !fem) F(() => { g.moveTo(10, -96); g.quadraticCurveTo(46, -92, 62, -60); g.quadraticCurveTo(44, -64, 30, -50); g.quadraticCurveTo(20, -74, 10, -96); g.closePath(); }, f.streak, 2.5);
    if (f.wreath) for (let i = 0; i < 9; i++) F(E(-56 + i * 15, -70 - Math.sin(i / 8 * Math.PI) * 22, 13, 7, i * .3 - 1.2), '#3a8a2a', 2); }
  else helmet(hel, o.helmCol, o.crest); }
// ---------------------------------------------------------------- places (1920×1080)
function skyG(c1, c2) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function mountains(c1, c2, y = 620) { P(L([[0, y], [260, y - 300], [520, y - 80], [820, y - 380], [1120, y - 120], [1420, y - 340], [1700, y - 60], [1920, y - 260], [1920, H], [0, H]]), c1, 0); P(L([[0, y + 120], [400, y - 40], [760, y + 80], [1200, y - 60], [1600, y + 60], [1920, y - 20], [1920, H], [0, H]]), c2, 0); }
function hut(x, y, s, burning, t) { g.save(); g.translate(x, y); g.scale(s, s); P(R(-160, -200, 320, 200, 6), '#a89880', 6); P(L([[-200, -190], [0, -340], [200, -190]]), '#c8a050', 6); P(R(-40, -120, 80, 120, 6), '#4a3424', 5);
  if (burning) for (let i = 0; i < 9; i++) { const fx = -160 + i * 40, h = 120 + 80 * Math.sin(t * 9 + i * 1.7); P(L([[fx - 30, -200], [fx, -200 - h - 100], [fx + 30, -200]]), i % 2 ? '#ff8a2a' : '#ffd23a', 0); } g.restore(); if (burning) glowAt(x, y - 260 * s, 500 * s, 'rgba(255,120,40,.5)'); }
function village(t, burning) { skyG(burning ? '#4a2a2a' : '#8ac8f0', burning ? '#e8743a' : '#e8f4ff'); mountains(burning ? '#4a3434' : '#6a8a9a', burning ? '#5a3a2a' : '#7aa070');
  P(R(0, 820, W, 260), burning ? '#5a3a24' : '#8aa060', 0); P(L([[860, 1080], [940, 820], [1000, 820], [1180, 1080]]), '#b8a070', 0); hut(380, 860, .9, false, t); hut(1500, 870, 1.0, burning, t); hut(1180, 820, .6, false, t);
  if (burning) for (let i = 0; i < 12; i++) { const k = (t * .3 + i / 12) % 1; P(E(1500 + Math.sin(i) * 120, 600 - k * 600, 40 + k * 60, 30 + k * 40), `rgba(40,30,30,${.5 * (1 - k)})`, 0); } }
function forge(t, hit) { g.fillStyle = '#2a1e18'; g.fillRect(0, 0, W, H); glowAt(1400, 720, 700, 'rgba(255,120,40,.55)'); P(R(1250, 560, 300, 260, 20), '#3a2a22', 8); P(E(1400, 700, 120, 60), '#ff8a2a', 0); P(E(1400, 700, 70, 34), '#ffe08a', 0);
  P(R(0, 900, W, 180), '#1a1410', 0); P(L([[700, 780], [940, 780], [900, 840], [860, 900], [780, 900], [740, 840]]), '#4a4a52', 7); P(R(800, 780, 60, 14, 4), '#ff6a2a', 0);
  if (hit) for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i - 3.5) * .3, r = 40 + hit * 140; P(E(830 + Math.cos(a) * r, 770 + Math.sin(a) * r, 6, 6), '#ffd23a', 0); } }
function cartScene(t) { skyG('#d8b878', '#f4e0b0'); mountains('#b89a70', '#a88a60', 700); P(R(0, 860, W, 220), '#c8a878', 0); for (let i = 0; i < 20; i++) { const k = (t * .2 + i / 20) % 1; P(E(W * k, 880 + (i % 4) * 40, 30, 8), 'rgba(160,130,90,.4)', 0); }
  P(R(460, 420, 1000, 440, 10), '#5a3a22', 9); P(R(480, 440, 960, 400, 4), '#2a1e14', 0); for (const wx of [600, 1320]) { P(E(wx, 900, 90, 90), '#4a3020', 8); for (let i = 0; i < 6; i++) line([[wx, 900], [wx + Math.cos(t * 3 + i) * 80, 900 + Math.sin(t * 3 + i) * 80]], 6, '#2a1a10'); } }
function cartBars() { for (let i = 0; i < 11; i++) line([[500 + i * 92, 430], [500 + i * 92, 850]], 16, '#3a2a1a'); line([[460, 430], [1460, 430]], 22, '#3a2a1a'); }
function market(t) { skyG('#f0d8a0', '#fff0d0'); P(R(0, 700, W, 380), '#d8c098', 0); for (let i = 0; i < 6; i++) { const x = 80 + i * 330; P(R(x, 420, 260, 300, 6), '#c8a878', 6); P(L([[x - 20, 430], [x + 130, 360], [x + 280, 430]]), i % 2 ? '#b8241c' : '#2a5ad8', 6); }
  P(R(620, 640, 680, 80, 8), '#8a5a32', 7); for (let r = 0; r < 2; r++) for (let i = 0; i < 16; i++) { const x = i * 125 + (r % 2) * 60, y = 930 + r * 110; P(E(x, y, 46, 52), r ? '#3a2a2a' : '#5a4038', 0); P(R(x - 60, y + 40, 120, 200, 40), r ? '#3a2a2a' : '#5a4038', 0); } }
function ludus(t) { skyG('#9ac8e8', '#f4ecd8'); P(R(0, 200, W, 520), '#c8b08a', 0); for (let i = 0; i < 9; i++) { const x = 60 + i * 230; P(R(x, 260, 60, 460, 8), '#e8dcc0', 6); } P(R(0, 200, W, 70), '#b89a70', 6);
  P(R(0, 720, W, 360), '#e8d098', 0); for (let i = 0; i < 30; i++) P(E(hash(i) * W, 760 + hash(i * 3) * 300, 30, 6), 'rgba(180,150,90,.35)', 0); P(R(1640, 520, 50, 300, 10), '#7a5030', 6); for (let i = 0; i < 4; i++) line([[1600 + i * 30, 470], [1610 + i * 30, 720]], 10, '#8a5a32'); }
function cell(t) { g.fillStyle = '#20202c'; g.fillRect(0, 0, W, H); for (let r = 0; r < 9; r++) for (let i = 0; i < 12; i++) P(R(i * 170 + (r % 2) * 85 - 40, r * 120, 160, 110, 6), '#2a2a38', 3, 'rgba(0,0,0,.4)');
  P(R(1240, 200, 260, 200, 10), '#0c1428', 7); P(E(1420, 260, 24, 24), '#fff8d8', 0); glowAt(1370, 300, 500, 'rgba(160,190,255,.25)'); for (let i = 0; i < 4; i++) line([[1270 + i * 65, 200], [1270 + i * 65, 400]], 12, '#4a4a58');
  P(R(0, 860, W, 220), '#18181e', 0); P(L([[200, 880], [900, 880], [880, 960], [220, 960]]), '#b89a50', 0); glowAt(560, 820, 300, 'rgba(255,190,90,.35)'); P(R(548, 780, 24, 50, 6), '#f4ecd8', 4); P(E(560, 770, 10, 16), '#ffd23a', 0); }
function crowdRows(t, y0, rows, n, sc, col, wave) { for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) { const x = (i + .5) * W / n + (r % 2) * W / n / 2, y = y0 + r * 70 * sc, b = wave ? Math.sin(t * 6 + i * 1.3 + r) * 6 : 0;
  P(E(x, y + b, 22 * sc, 26 * sc), col[(i + r) % col.length], 0); P(R(x - 30 * sc, y + 20 * sc + b, 60 * sc, 50 * sc, 20 * sc), col[(i + r * 2) % col.length], 0); } }
function smallArena(t, wave) { skyG('#8ac0e8', '#f0e8d0'); P(R(0, 260, W, 360), '#b8a078', 0); crowdRows(t, 300, 4, 30, 1, ['#7a5a4a', '#5a4a6a', '#8a6a3a', '#4a5a6a'], wave); P(R(0, 600, W, 40), '#8a6a48', 6); P(R(0, 640, W, 440), '#e8d098', 0); for (let i = 0; i < 30; i++) P(E(hash(i) * W, 680 + hash(i * 3) * 380, 30, 6), 'rgba(180,150,90,.3)', 0); }
function colosseum(t, wave, dark) { skyG(dark ? '#3a1a2a' : '#5aa0e0', dark ? '#a84a3a' : '#f4e8d0'); P(L([[0, 120], [W, 120], [W, 640], [0, 640]]), '#c8b490', 0); for (let i = 0; i < 16; i++) { P(R(i * 124 + 10, 140, 90, 120, 44), '#7a6a52', 0); }
  crowdRows(t, 290, 5, 40, .9, ['#8a5a4a', '#5a4a7a', '#9a7a3a', '#4a6a7a', '#7a3a3a'], wave); P(R(0, 610, W, 40), '#6a5a48', 6); P(R(0, 650, W, 430), '#e8c888', 0); for (let i = 0; i < 40; i++) P(E(hash(i) * W, 690 + hash(i * 3) * 380, 34, 7), 'rgba(170,130,80,.3)', 0);
  for (let i = 0; i < 6; i++) beam([[200 + i * 300, 0], [260 + i * 300, 0], [380 + i * 300, 1080], [80 + i * 300, 1080]], '#fff8e0', .06); }
function colExterior(t) { skyG('#5aa0e0', '#f4e8d0'); P(L([[200, 1080], [260, 260], [1660, 260], [1720, 1080]]), '#d8c4a0', 7); for (let r = 0; r < 3; r++) for (let i = 0; i < 11; i++) P(R(300 + i * 122, 330 + r * 240, 80, 170, 40), '#8a7a62', 0); P(R(0, 960, W, 120), '#c8b088', 0); }
function imperialBox(t) { colosseum(t, true); P(R(560, 160, 800, 470, 14), '#f0e4c8', 8); P(R(560, 160, 800, 80, 14), '#6a2a6a', 7); for (const x of [600, 1320]) P(R(x - 20, 230, 40, 400, 8), '#e8dcc0', 5); P(L([[620, 540], [1300, 540], [1260, 640], [660, 640]]), '#7a2a7a', 6); textC('SPQR', 960, 205, 50, '#ffd23a', 900); }
function gateNight(t) { skyG('#0c1028', '#2a2a4a'); P(R(0, 300, W, 780), '#3a3a48', 0); P(R(700, 420, 520, 660, 0), '#0a0a12', 0); P(L([[700, 420], [960, 300], [1220, 420]]), '#3a3a48', 0); for (const x of [620, 1300]) { P(R(x - 10, 520, 20, 60, 4), '#5a3a22', 4); P(E(x, 500, 22, 36), '#ff9a3a', 0); glowAt(x, 500, 260, 'rgba(255,150,60,.5)'); } }
function villa(t) { g.fillStyle = '#3a2224'; g.fillRect(0, 0, W, H); P(R(0, 820, W, 260), '#2a1818', 0); for (let i = 0; i < 4; i++) P(R(180 + i * 480, 140, 70, 680, 8), '#c8a878', 5); glowAt(960, 700, 700, 'rgba(255,200,110,.35)'); P(R(660, 720, 600, 40, 10), '#7a4a2a', 6);
  for (let i = 0; i < 18; i++) P(E(760 + (i % 6) * 30, 710 - Math.floor(i / 6) * 12, 16, 7), '#ffd23a', 3); }
function roadScene(t, home) { skyG(home ? '#f0a860' : '#8ac8f0', home ? '#ffe0a8' : '#f4ecd8'); mountains(home ? '#8a6a5a' : '#6a8a9a', home ? '#7a8a5a' : '#8aa060', 650); P(R(0, 820, W, 260), '#a8b870', 0);
  P(L([[600, 1080], [900, 800], [1020, 800], [1320, 1080]]), '#c8b080', 0); for (const [x, s2] of [[300, 1], [480, .8], [1500, 1], [1700, .8]]) { P(R(x - 8 * s2, 700, 16 * s2, 160 * s2, 4), '#4a3424', 3); P(E(x, 640, 40 * s2, 140 * s2), '#2a5a3a', 4); } }
function rays(t, col) { g.save(); g.translate(960, 540); g.rotate(t * .1); for (let i = 0; i < 16; i++) { g.rotate(TAU / 16); P(L([[0, 0], [-120, -1300], [120, -1300]]), col, 0); } g.restore(); }
// ---------------------------------------------------------------- «Плот» · серия 1: people, props, places (1080×1920)
const HERO = { kit: 'shirt', col: '#d8ccb0', pants: '#3a4a64', shoes: '#6a5a4a', face: { hair: '#3a2614', beard: '#4a3220', eye: '#2a1a12' }, skin: '#c8905e' };
const SITK = { fa: [1.0, 1.1], na: [1.1, 1.0], fl: [2.1, -1.9], nl: [2.2, -2.0], lean: .05 };         // sitting on the deck hugging the knees (use with hipAt)
const SITL = { fa: [.5, .5], na: [.7, .4], fl: [1.45, -.1], nl: [1.5, -.05], lean: -.05 };            // sitting, legs stretched along the deck
function skyV(c1, c2, c3) { g.fillStyle = grad(0, 0, 0, H, c3 ? [[0, c1], [.45, c2], [1, c3]] : [[0, c1], [1, c2]]); g.fillRect(0, 0, W, H); }
function stars(n, a = 1) { g.save(); g.globalAlpha = a; for (let i = 0; i < n; i++) F(E(hash(i) * W, hash(i * 3 + 1) * 900, 1.5 + hash(i * 7) * 2, 1.5 + hash(i * 7) * 2), '#fff', 0); g.restore(); }
function sea(t, hy, c1, c2, wc = 'rgba(255,255,255,.18)', amp = 1) {   // the ocean below the horizon: a gradient and rows of moving wave strokes, bigger toward the viewer
  g.fillStyle = grad(0, hy, 0, H, [[0, c1], [1, c2]]); g.fillRect(0, hy, W, H - hy);
  g.save(); g.strokeStyle = wc; g.lineCap = 'round';
  for (let r = 0; r < 26; r++) { const k = r / 25, y = hy + 6 + Math.pow(k, 1.7) * (H - hy), A = (2 + 22 * k) * amp, len = 30 + 120 * k; g.lineWidth = 1.5 + 4 * k;
    for (let i = 0; i < 9; i++) { const x = ((hash(r * 13 + i) * W + t * (20 + 40 * k) * (r % 2 ? 1 : -1)) % (W + 200) + W + 200) % (W + 200) - 100, yy = y + Math.sin(t * 1.4 + i + r) * A * .3;
      g.beginPath(); g.moveTo(x - len / 2, yy); g.quadraticCurveTo(x, yy - A * .5, x + len / 2, yy); g.stroke(); } }
  g.restore(); }
function swell(t, y, col, amp = 26, ph = 0) {   // a band of water in front of things, so they sit IN the sea and not on top of it
  g.beginPath(); g.moveTo(-20, H + 20); g.lineTo(-20, y); for (let x = -20; x <= W + 20; x += 20) g.lineTo(x, y + Math.sin(x / 90 + t * 1.6 + ph) * amp * .5 + Math.sin(x / 37 - t * 2.3 + ph) * amp * .2);
  g.lineTo(W + 20, H + 20); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.35)'; g.stroke(); }
const VPOSE = w => ({ fa: [2.0, .1], na: [2.15 + w * .35, .1], fl: [-.12, 0], nl: [.12, 0], lean: -.04 });   // waving forward-up (chibi arms can't reach over the big head)
const TARP = { fa: [1.35, .15], na: [1.55, .1], fl: [1.45, -.1], nl: [1.5, -.05], lean: .02 };   // holding the tarp out in front like a bowl
function handLocal(p, near, s, hx0, stand) {   // where the hero's hand is, in heroRaft's local frame (fig at (hx0, -40*s), scale s)
  const [a1, a2] = near ? p.na : p.fa, sx = near ? 22 : -18, sy = -TOR + 14, [ex, ey] = pt(sx, sy, a1, AR1), [hx, hy] = pt(ex, ey, a1 + a2, AR2), hip = stand ? -(LG1 + LG2) : 0;
  return [hx0 + hx * s, -40 * s + (hip + hy) * s]; }
function bobAt(t, k = 1) { return { y: Math.sin(t * 1.3) * 10 * k, r: Math.sin(t * 1.1 + .6) * .025 * k }; }
function raft(x, y, s, o = {}) {   // seen from the side, a little from above: seven logs tied with rope, a short mast with the blue tarp
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
  F(L([[-380, -40], [380, -40], [400, 10], [-400, 10]]), '#8a6238', 5); for (let i = 1; i < 7; i++) line([[-380 + i * 108, -40], [-400 + i * 114, 10]], 3, '#5a3e22');   // the deck
  for (let i = 0; i < 8; i++) { const lx = -350 + i * 100; F(E(lx, 34, 50, 30), '#9a7044', 4); F(E(lx, 34, 30, 16), '#b8905e', 2); line([[lx - 16, 34], [lx + 12, 30]], 2, '#7a5430'); }   // log ends
  if (o.crack) { line([[-60, -40], [-40, -10], [-70, 20], [-46, 60]], 6, '#1a1008'); for (let i = 0; i < 6; i++) F(R(-80 + hash(i) * 60, -30 + hash(i * 3) * 50, 10, 6, 2), '#c8a070', 2); }
  for (const rx of [-250, 250]) line([[rx, -40], [rx - 10, 60]], 7, '#d8c890');   // rope lashings
  if (o.mast !== false) { F(R(300, -420, 18, 380, 6), '#6a4a2a', 4); if (o.tarp !== false) F(L([[318, -410], [318 + 130 + Math.sin((o.t || 0) * 3) * 12, -380], [318 + 120 + Math.sin((o.t || 0) * 3 + 1) * 10, -250], [318, -250]]), '#3a6aa8', 4); }
  g.restore(); }
function fin(x, y, s, dir = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s * dir, s); F(L([[-60, 0], [-20, -60, 30, -130], [10, -60, 40, 0]]), grad(0, -130, 0, 0, [[0, '#6a7a88'], [1, '#3a4a58']]), 5);
  g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 4; for (let i = 0; i < 2; i++) { g.beginPath(); g.ellipse(-10 - i * 40, 4, 70 + i * 40 + Math.sin(t * 4) * 6, 10 + i * 4, 0, 0, Math.PI); g.stroke(); } g.restore(); }
function shark(x, y, s, dir = 1, t = 0, mouth = 0) {   // underwater, side view
  g.save(); g.translate(x, y); g.scale(s * dir, s); const w = Math.sin(t * 5) * 14;
  F(L([[-300, 0], [-380, -70 + w], [-350, 0], [-390, 60 + w]]), '#5a6a7a', 5);   // tail
  F(L([[-320, 0], [-200, -70, 60, -80], [220, -70, 300, 0], [220, 60, 40, 70], [-200, 60, -320, 0]]), grad(0, -80, 0, 70, [[0, '#6a7a8c'], [.55, '#8a9aa8'], [.56, '#e8ecee'], [1, '#d0d6da']]), 6);
  F(L([[-40, -76], [0, -200], [60, -78]]), '#5a6a7a', 5); F(L([[40, 40], [0, 120], [100, 50]]), '#5a6a7a', 5);   // fins
  for (let i = 0; i < 4; i++) line([[150 + i * 16, -30], [140 + i * 16, 20]], 3, '#3a4a58');
  F(E(240, -24, 9, 9), '#111', 0); F(E(243, -27, 3, 3), '#fff', 0);
  if (mouth > 0) { F(L([[200, 20], [300, 10 - mouth * 20], [300, 30 + mouth * 30], [210, 40]]), '#5a1a22', 4); for (let i = 0; i < 4; i++) F(L([[220 + i * 20, 16 - mouth * 4], [228 + i * 20, 30], [236 + i * 20, 14 - mouth * 5]]), '#fff', 0); }
  else line([[210, 30], [290, 14]], 4, '#3a4a58');
  g.restore(); }
function ship(x, y, s, t = 0, smoke = 1, lights = false) {   // a cargo ship side view; y = waterline
  g.save(); g.translate(x, y); g.scale(s, s);
  if (smoke > 0) for (let i = 0; i < 10; i++) { const k = (t * .25 + i / 10) % 1; g.save(); g.globalAlpha = (1 - k) * .55 * smoke; F(E(130 - k * 520, -330 - k * 260, 40 + k * 110, 30 + k * 70), '#4a4a50', 0); g.restore(); }
  F(L([[-460, -120], [470, -120], [400, 0], [-420, 0]]), '#2a2e38', 6); F(R(-450, -120, 910, 26), '#a8342a', 0);
  F(R(-380, -230, 140, 110, 6), '#c86a30', 5); F(R(-220, -230, 140, 110, 6), '#3a6aa8', 5); F(R(-60, -230, 140, 110, 6), '#c8a030', 5);   // containers
  F(R(200, -300, 200, 180, 6), '#e8e4dc', 5); for (let i = 0; i < 4; i++) F(R(215 + i * 46, -280, 32, 26, 4), lights ? '#ffe08a' : '#2a3a4a', 2); F(R(110, -380, 60, 260, 6), '#3a3a42', 5); F(R(110, -380, 60, 30, 0), '#a8342a', 0);
  g.restore(); }
function flareStick(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); F(R(-26, -150, 52, 220, 12), '#e8342a', 5); F(R(-30, -170, 60, 40, 10), '#f0f0f0', 5); F(R(-26, 20, 52, 18, 0), '#f8d23a', 0); textC('SOS', 0, -60, 26, '#fff', 900); g.restore(); }
function knife(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); F(R(-18, 0, 36, 120, 10), '#4a3020', 5); F(L([[-20, 0], [-16, -200], [22, -150], [20, 0]]), grad(-20, 0, 20, 0, [[0, '#9aa4ae'], [.5, '#e8eef2'], [1, '#8a949e']]), 5); g.restore(); }
function flask(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); F(R(-70, -110, 140, 200, 50), '#5a7a5a', 5); F(R(-24, -150, 48, 46, 8), '#3a3a3a', 5); line([[-70, -30], [70, -30]], 5, '#3a4a3a'); g.restore(); }
function sunAt(x, y, r, col, glow) { glowAt(x, y, r * 4, glow); F(E(x, y, r, r), col, 0); }
function wood(t) { g.fillStyle = '#7a5434'; g.fillRect(0, 0, W, H); for (let i = 0; i < 8; i++) { F(R(0, i * 250, W, 244), i % 2 ? '#8a6038' : '#7e5a36', 0); for (let k = 0; k < 4; k++) line([[0, i * 250 + 40 + k * 50], [W, i * 250 + 50 + k * 46 + Math.sin(k + i) * 20]], 2, 'rgba(60,36,18,.35)'); line([[0, i * 250 + 246], [W, i * 250 + 246]], 6, '#4a301a'); } }
function tag(txt, x, y, col, a, sz = 54) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `900 ${sz}px Rubik`; const w = g.measureText(txt).width + 60; g.translate(x, y); g.rotate(-.04); g.scale(.8 + .2 * a, .8 + .2 * a); F(R(-w / 2, -sz * .8, w, sz * 1.6, 14), col, 6, '#000'); textC(txt, 0, 0, sz, '#fff', 900); g.restore(); }
function hud(t) { g.save(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; for (const [x, y, dx, dy] of [[40, 150, 1, 1], [W - 40, 150, -1, 1], [40, H - 300, 1, -1], [W - 40, H - 300, -1, -1]]) { g.beginPath(); g.moveTo(x + dx * 60, y); g.lineTo(x, y); g.lineTo(x, y + dy * 60); g.stroke(); }
  g.font = '700 26px Rubik'; g.letterSpacing = '4px'; g.textBaseline = 'middle'; g.fillStyle = '#e8443c'; g.beginPath(); g.arc(78, 190, 8, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.8)'; g.textAlign = 'left'; g.fillText('ИСТОРИЯ', 98, 191); g.textAlign = 'right'; g.fillText(EP.title, W - 150, 191);
  const T1 = T.choice; g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(78, H - 330, W - 156, 5); g.fillStyle = '#e0b030'; g.fillRect(78, H - 330, (W - 156) * clamp(t / T1, 0, 1), 5); g.letterSpacing = '0px'; g.restore(); }
function bigText(txt, y, sz, col, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `900 ${sz}px Rubik`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = '#000'; g.strokeText(txt, W / 2, y); g.fillStyle = col; g.fillText(txt, W / 2, y); g.restore(); }
function grade(t) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(200,196,206)'; g.fillRect(0, 0, W, H); g.restore(); vignette(.55); }
// the day palette (morning of day 133)
const DAYS = ['#7ab0d8', '#d8e4ea'], DAYSEA = ['#3a7a9a', '#14384e'];
function morning(t, hy = 900) { skyV('#6aa0cc', '#cfe0e8', '#f0e4c8'); sunAt(820, hy - 140, 60, '#fff4d0', 'rgba(255,230,170,.45)'); for (let i = 0; i < 4; i++) F(E(((i * 330 + t * 8) % 1400) - 160, 360 + i * 110, 120, 26), 'rgba(255,255,255,.55)', 0); sea(t, hy, DAYSEA[0], DAYSEA[1]); }
function heroRaft(t, x, y, s, o = {}) {   // the raft with the hero on it, bobbing; returns the deck point
  const b = bobAt(t, o.bob ?? 1); raft(x, y + b.y, s, { rot: b.r + (o.rot || 0), t, crack: o.crack, tarp: o.tarp, mast: o.mast });
  if (o.hero !== false) { g.save(); g.translate(x, y + b.y); g.rotate(b.r + (o.rot || 0)); fig(o.hx ?? -60 * s, -40 * s, s * (o.hs ?? 1), { ...HERO, hipAt: !o.stand, pose: o.pose || SITK, t, mouth: o.mouth || 'grim', brow: o.brow ?? .3, eyes: o.eyes, look: o.look, dir: o.dir, sweat: o.sweat, mouthOpen: o.mouthOpen }); if (o.extra) o.extra(); g.restore(); } }
// ---------------------------------------------------------------- shots
function scene(t) {
  const s = shotAt(t), u = clamp(seg(t, b0(s), b1(s)), 0, 1), dt = t - b0(s); g.save();
  switch (s) {
    case 'day': {   // sunset, a tiny raft in a huge ocean; the camera pushes in; ДЕНЬ 133 counts up
      skyV('#2a2a5a', '#c8607a', '#f8b060'); sunAt(540, 980, 110, '#ffd890', 'rgba(255,170,90,.5)'); sea(t, 1000, '#5a3a5a', '#141a30', 'rgba(255,200,150,.25)');
      g.save(); g.globalAlpha = .5; for (let i = 0; i < 8; i++) F(R(540 - 100 + i * 4 - (8 - i) * 6, 1010 + i * 40, 200 - i * 8 + (8 - i) * 12, 8, 4), '#ffc080', 0); g.restore();
      g.save(); push(540, 1200, lerp(.7, .95, ss(u))); heroRaft(t, 540, 1200, .7, { look: [-.3, -.2] }); g.restore(); swell(t, 1250, '#1e2440', 30);
      const n = Math.min(133, Math.floor(lerp(1, 133, ss(clamp(dt / 1.6, 0, 1))))); bigText('ДЕНЬ ' + n, 520, 130, '#fff', ss(seg(dt, 0, .3))); break; }
    case 'sink': {   // night storm: the ship goes down by the bow, lightning
      const fl = (dt % 1.7) < .08 || ((dt % 1.7) > .16 && (dt % 1.7) < .22); skyV(fl ? '#5a6080' : '#0a0e1c', fl ? '#9aa0b8' : '#1a2234'); for (let i = 0; i < 6; i++) F(E(hash(i) * W, 300 + hash(i * 5) * 400, 260, 70), fl ? '#7a8098' : '#141a2a', 0);
      if (fl) line([[620, 0], [580, 220], [650, 300], [560, 560]], 8, '#fff');
      sea(t, 1050, '#1a2a3a', '#060a12', 'rgba(255,255,255,.2)', 2.2); g.save(); g.translate(540, 1150 + u * 160); g.rotate(-.12 - u * .35); ship(0, 0, .95, t, .4, true); g.restore();
      swell(t, 1180, '#0c1624', 60); swell(t, 1320, '#0a121e', 80, 2); rain(t, 0, 0, W, H); tag('20 МИНУТ', 540, 560, '#c8302a', ss(seg(t, WT('v2', 8), WT('v2', 8) + .25))); break; }
    case 'items': {   // the three things laid out on the planks
      wood(t); glowAt(540, 800, 700, 'rgba(255,220,160,.25)');
      const it = [[knife, 260, 900, 1, -.5, 'НОЖ', 'v3', 4], [flask, 560, 900, 1, .1, 'ФЛЯГА', 'v3', 5], [flareStick, 840, 920, 1, .25, 'РАКЕТА', 'v3', 8]];
      for (const [fn, x, y, sc, r, lb, id, wi] of it) { const a = eo(seg(t, WT(id, wi) - .15, WT(id, wi) + .2)); if (a <= 0) continue; g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * -60); g.save(); g.globalAlpha = a * .35; F(E(x + 20, y + 140, 110, 22), '#000', 0); g.restore(); fn(x, y, sc, r); textC(lb, x, y + 230, 44, '#fff', 900); g.restore(); }
      tag('ПОСЛЕДНЯЯ', 840, 1220, '#c8302a', ss(seg(t, WT('v3', 9), WT('v3', 9) + .25)), 46); break; }
    case 'rain': {   // a grey day of rain: the tarp spread like a bowl, water collecting; later a line with a nail hook
      skyV('#4a5260', '#8a929a'); sea(t, 900, '#3a4a54', '#1a242c', 'rgba(255,255,255,.15)'); const fish = t > WT('v4', 7) - .2;
      heroRaft(t, 540, 1400, .8, { tarp: false, pose: fish ? { fa: [1.4, -.2], na: [1.2, .2], fl: [1.45, -.1], nl: [1.5, -.05], lean: .1 } : TARP, look: fish ? [.6, .5] : [0, -.8], mouth: fish ? 'grim' : 'calm', eyes: fish ? undefined : 'closed',
        extra: () => { if (!fish) { const [ax, ay] = handLocal(TARP, 0, .8, -60 * .8), [bx, by] = handLocal(TARP, 1, .8, -60 * .8); const x0 = Math.min(ax, bx) - 120, x1 = Math.max(ax, bx) + 120, ty = Math.min(ay, by) - 20, mx = (x0 + x1) / 2; F(L([[x0, ty], [mx, ty + 150, x1, ty]]), '#3a6aa8', 5); g.save(); g.globalAlpha = .75; const wk = clamp(dt / 2.5, .15, 1); F(L([[mx - 110 * wk, ty + 75 - 40 * wk], [mx, ty + 75 + 20, mx + 110 * wk, ty + 75 - 40 * wk]]), '#9ac8f0', 0); g.restore(); F(L([[x0, ty], [mx, ty - 18, x1, ty]], false), null, 5); }
          else { line([[180, -250], [380, -330]], 6, '#6a4a2a'); line([[380, -330], [400, 120]], 2, '#e8e8e8'); F(E(400, 124, 8, 8), '#aab', 2); } } });
      swell(t, 1440, '#24323c', 30); rain(t, 0, 0, W, H); if (fish) { const k = clamp((t - WT('v4', 7)) / 1.2, 0, 1); g.save(); g.translate(940, 1600 - k * 40); g.rotate(Math.sin(t * 9) * .3); F(L([[-50, 0], [0, -24, 50, 0], [0, 24, -50, 0]]), '#9aa8b0', 4); F(L([[-50, 0], [-80, -24], [-80, 24]]), '#9aa8b0', 4); g.restore(); } break; }
    case 'thin': {   // close-up: a thin face, cracked lips, the shirt loose
      skyV('#e8a860', '#f4d8a0'); sunAt(860, 400, 90, '#fff8e0', 'rgba(255,240,200,.55)'); sea(t, 1150, '#4a7a8a', '#1a3a4a'); push(540, 1150, lerp(1.0, 1.08, u));
      fig(540, 1820, 1.45, { ...HERO, pose: { fa: [.2, .3], na: [-.1, .3], fl: [-.06, 0], nl: [.1, -.02], lean: 0 }, t, mouth: 'grim', brow: .7, sweat: true, look: [.2, .1] });
      g.restore(); g.save(); tag('−20 КГ', 830, 560, '#c8302a', ss(seg(t, WT('v5', 4) - .1, WT('v5', 4) + .2)));
      if (t > WT('v5', 6) - .2) { g.save(); g.globalAlpha = ss(seg(t, WT('v5', 6) - .2, WT('v5', 6) + .2)); tag('СОЛЬ', 250, 760, '#3a6aa8', 1, 40); g.restore(); } break; }
    case 'notches': {   // the mast at night, close: rows of knife notches, the count reaching 133
      skyV('#06081a', '#141a34'); stars(60); sunAt(860, 300, 50, '#f0ecd8', 'rgba(220,230,255,.25)'); F(R(330, -20, 420, H + 40, 0), grad(330, 0, 750, 0, [[0, '#5a3e24'], [.5, '#7a5634'], [1, '#4a3220']]), 6);
      for (let i = 0; i < 6; i++) line([[350 + i * 70, 0], [360 + i * 70, H]], 2, 'rgba(40,24,10,.4)');
      const n = Math.floor(lerp(100, 133, ss(clamp(dt / 2.6, 0, 1)))); for (let i = 0; i < n; i++) { const grp = Math.floor(i / 5), k = i % 5, row = Math.floor(grp / 4), col = grp % 4, x = 380 + col * 90 + k * 14, y = 330 + row * 120;
        if (k === 4) line([[x - 62, y + 10], [x + 4, y + 70]], 6, '#2a1608'); else line([[x, y], [x + 4, y + 80]], 6, '#2a1608'); }
      g.save(); g.translate(700 + Math.sin(t * 8) * 4, 1500); g.rotate(-.9); knife(0, 0, 1.0, 0); g.restore(); bigText(String(n), 1180, 150, '#ffd23a', ss(seg(dt, 0, .3))); break; }
    case 'shark': {   // split by the waterline: the raft above, the shark circling below
      skyV('#7ab0d8', '#d8e4ea'); g.fillStyle = grad(0, 760, 0, H, [[0, '#2a7a9a'], [1, '#06223a']]); g.fillRect(0, 760, W, H - 760);
      heroRaft(t, 540, 760, .62, { look: [.2, .8], brow: .8, mouth: 'grim' });
      g.save(); g.globalAlpha = .25; for (let i = 0; i < 7; i++) beam([[200 + i * 120, 780], [240 + i * 120, 780], [120 + i * 160, H], [40 + i * 160, H]], '#bfe8ff', .4); g.restore();
      const a = dt * .9; shark(540 + Math.cos(a) * 300, 1250 + Math.sin(a) * 90, .8, Math.sin(a) > 0 ? -1 : 1, t);
      for (let i = 0; i < 14; i++) { const k = (t * .3 + hash(i)) % 1; F(E(hash(i * 3) * W, 1800 - k * 1000, 5, 5), 'rgba(255,255,255,.35)', 0); }
      line([[0, 760], [W, 760]], 5, 'rgba(255,255,255,.7)'); break; }
    case 'smoke': {   // dawn: a thin line of smoke on the horizon
      skyV('#3a4a7a', '#e89a7a', '#ffd8a0'); sunAt(300, 880, 70, '#fff0c0', 'rgba(255,210,150,.5)'); sea(t, 900, '#5a6a8a', '#1a2a40', 'rgba(255,220,180,.25)');
      for (let i = 0; i < 8; i++) { const k = (t * .2 + i / 8) % 1; g.save(); g.globalAlpha = (1 - k) * .7; F(E(800 - k * 160, 890 - k * 260, 8 + k * 40, 6 + k * 20), '#5a5a64', 0); g.restore(); }
      F(R(780, 884, 40, 10, 3), '#2a2e38', 0); heroRaft(t, 360, 1330, .8, { pose: { ...SITK, fa: [1.4, .6], na: [1.6, .2] }, look: [1, -.3], brow: -.3, eyes: 'wide', mouth: 'calm', dir: 1 }); swell(t, 1380, '#16243a', 26);
      glowAt(800, 860, 120, 'rgba(255,255,255,.25)'); break; }
    case 'ship': {   // the ship grows: it's coming this way
      morning(t, 880); const k = ss(u); ship(560, 900 + k * 40, lerp(.25, .5, k), t, 1); swell(t, 940 + k * 40, '#2e6a88', 10);
      heroRaft(t, 300, 1360, .78, { pose: { ...SITK, fa: [1.3, .5], na: [1.75, 0] }, look: [1, -.4], brow: -.4, mouth: 'smile', eyes: 'wide' }); swell(t, 1410, '#173e54', 26); break; }
    case 'wave': {   // standing on the raft, waving the shirt over the head, shouting
      morning(t, 880); ship(700, 920, .55, t, 1); swell(t, 960, '#2e6a88', 10); const w = Math.sin(t * 9);
      heroRaft(t, 400, 1560, .8, { stand: true, hx: -30, pose: VPOSE(w), mouth: 'shout', brow: .6, eyes: 'wide', look: [1, -.6],
        extra: () => { const [hx, hy] = handLocal(VPOSE(w), 1, .8, -30, true); g.save(); g.translate(hx, hy); g.rotate(w * .5 - .3); F(L([[0, 0], [130, -40 + w * 20, 210, 10], [110, 80, 0, 50]]), '#e8e4d8', 5); g.restore(); } });
      swell(t, 1610, '#173e54', 26); for (let i = 0; i < 3; i++) { const k = (dt * 1.5 + i / 3) % 1; g.save(); g.globalAlpha = 1 - k; g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.arc(560, 900, 60 + k * 140, -.6, .6); g.stroke(); g.restore(); } break; }
    case 'pass': {   // wide: the ship slides past, far away; the raft is a speck
      morning(t, 860); const k = ss(u); ship(lerp(560, 1000, k), 900, .6, t, 1); swell(t, 940, '#2e6a88', 10);
      heroRaft(t, 300, 1480, .5, { stand: true, hx: 0, pose: VPOSE(Math.sin(t * 9)), mouth: 'shout', brow: .9, look: [1, -.4] }); swell(t, 1520, '#173e54', 20); tag('НЕ ВИДЯТ', 540, 560, '#c8302a', ss(seg(t, WT('v12', 5) - .1, WT('v12', 5) + .2))); break; }
    case 'flare': {   // close on the hand: the last flare, the ship leaving behind
      morning(t, 900); ship(800, 930, .45, t, 1); swell(t, 960, '#2e6a88', 10); push(540, 1100, lerp(1.0, 1.12, u)); g.save(); g.translate(540, 1150); g.rotate(-.15);
      F(R(-110, 200, 220, 330, 40), '#c8905e', 6); F(L([[-150, 470], [150, 470], [170, 900], [-170, 900]]), HERO.col, 6); line([[-60, 560], [-20, 640], [-70, 700]], 4, '#8a7a60'); flareStick(0, -20, 1.6, .05);
      for (let i = 0; i < 4; i++) F(R(-140 + i * 8, 40 + i * 52, 250 - i * 6, 58, 28), '#c8905e', 6); F(R(70, 20, 90, 130, 40), '#c8905e', 6); g.restore(); g.restore(); g.save();
      bigText('ПОСЛЕДНЯЯ', 470, 92, '#ff4a3a', ss(seg(t, WT('v13', 2) - .2, WT('v13', 2) + .2))); break; }
    case 'hit': {   // the shark rams the raft: underwater slam, shake, splinters
      const sh = Math.max(0, 1 - Math.abs(dt - .5) / .4), jx = (hash(Math.floor(t * 40)) - .5) * 40 * sh, jy = (hash(Math.floor(t * 40) + 7) - .5) * 40 * sh; g.translate(jx, jy);
      skyV('#7ab0d8', '#d8e4ea'); g.fillStyle = grad(0, 760, 0, H, [[0, '#2a7a9a'], [1, '#06223a']]); g.fillRect(-60, 760, W + 120, H);
      heroRaft(t, 540, 760, .62, { rot: -.12 * sh, crack: dt > .45, pose: { ...SITK, fa: [2.2, .6], na: [2.0, .4] }, mouth: 'pain', brow: .9, eyes: 'wide', look: [0, .6] });
      const k = ss(clamp(dt / .5, 0, 1)); shark(lerp(200, 520, k), lerp(1400, 900, k), .85, 1, t, k); g.save(); g.translate(540, 900); g.rotate(-1.1 * k); g.restore();
      if (dt > .45) for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (hash(i) - .5) * 2.4, r = (dt - .45) * 900; F(R(540 + Math.cos(a) * r, 740 + Math.sin(a) * r + (dt - .45) ** 2 * 1400, 22, 10, 3), '#b8905e', 3); }
      line([[-60, 760], [W + 60, 760]], 5, 'rgba(255,255,255,.7)'); break; }
    case 'tilt': {   // the broken side goes under; the flask slides off and sinks
      morning(t, 880); shade(.25, '30,10,10'); ship(830, 920, .4, t, 1); swell(t, 950, '#2e6a88', 10); const k = ss(clamp(dt / 1.2, 0, 1));
      heroRaft(t, 520, 1300, .85, { rot: -.22 * k, crack: true, pose: { fa: [1.2, .3], na: [1.8, .2], fl: [1.45, -.1], nl: [1.6, -.3], lean: .2 }, mouth: 'shout', brow: .9, eyes: 'wide', look: [-.8, .6] });
      const fk = clamp((t - WT('v15', 9)) / 1.0, 0, 1); if (fk > 0) { const fx = lerp(330, 150, fk), fy = lerp(1210, 1480, fk * fk); flask(fx, fy, .55, -1.2 * fk); if (fk > .7) for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i - 3.5) * .3, r = (fk - .7) * 400; F(E(150 + Math.cos(a) * r, 1440 + Math.sin(a) * r, 10, 10), '#cfe8f4', 0); } }
      swell(t, 1380, '#173e54', 30); break; }
    case 'seconds': {   // split: the ship getting smaller / the fin coming back
      g.save(); g.beginPath(); g.rect(0, 0, W, 860); g.clip(); morning(t, 700); ship(lerp(760, 900, u), 720, lerp(.4, .3, u), t, 1); swell(t, 740, '#2e6a88', 8); g.restore();
      g.save(); g.beginPath(); g.rect(0, 860, W, H - 860); g.clip(); g.fillStyle = grad(0, 860, 0, H, [[0, '#3a7a9a'], [1, '#14384e']]); g.fillRect(0, 860, W, H); fin(lerp(1000, 640, u), 1200, 1.3, -1, t); heroRaft(t, 300, 1200, .5, { rot: -.2, crack: true, pose: SITK, mouth: 'pain', brow: .9, eyes: 'wide', look: [1, 0] }); swell(t, 1230, '#173e54', 18); g.restore();
      line([[0, 860], [W, 860]], 10, '#fff'); bigText('СЕКУНДЫ', 470, 110, '#ffd23a', ss(seg(t, WT('v16', 2) - .1, WT('v16', 2) + .2))); break; }
    case 'choice': { g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H); break; }
  }
  g.restore(); if (s !== 'choice') grade(t);
}
const WT = (id, i) => VO.find(v => v.id === id).t + (WORDS[id]?.[i]?.[1] ?? 0);
const VEND = id => VO.find(v => v.id === id).t + (DURS[id] ?? 2);
const CAPY = t => .7;
function clock(t) { if (t < T.choice) hud(t); }
function cardA(t, x, y, w, h) {   // А: the flare goes up over the ship
  g.fillStyle = grad(0, y, 0, y + h, [[0, '#1a2a4a'], [1, '#5a6a8a']]); g.fillRect(x, y, w, h); F(R(x, y + h * .62, w, h * .38), '#1a3a50', 0);
  ship(x + w * .72, y + h * .64, .32, t, 1); const k = (t * .6) % 1; line([[x + 200, y + h * .7], [x + 200 + k * 160, y + h * .7 - k * 260]], 6, 'rgba(255,200,160,.7)');
  glowAt(x + 360, y + 130, 160, 'rgba(255,60,40,.7)'); F(E(x + 360, y + 130, 22, 22), '#ffe0c0', 0); const PA = { ...POSE.stand(), na: [2.3, 0] }; heroRaft(t, x + 220, y + h * .7, .3, { stand: true, hx: 0, pose: PA, mouth: 'shout', brow: .6, look: [1, -.8], mast: false, extra: () => { const [hx, hy] = handLocal(PA, 1, .3, 0, true); flareStick(hx, hy, .25, .75); } }); }
function cardB(t, x, y, w, h) {   // Б: the knife against the fin
  g.fillStyle = grad(0, y, 0, y + h, [[0, '#6aa0cc'], [1, '#cfe0e8']]); g.fillRect(x, y, w, h); F(R(x, y + h * .5, w, h * .5), '#2a6a8a', 0);
  fin(x + w * .68, y + h * .62, 1.0, -1, t); const PB = { ...POSE.stand(), na: [2.2, .2] }; heroRaft(t, x + 260, y + h * .62, .36, { stand: true, hx: 0, pose: PB, mouth: 'shout', brow: .8, look: [1, .4], mast: false, extra: () => { const [hx, hy] = handLocal(PB, 1, .36, 0, true); knife(hx, hy + 10, .3, .5); } }); }
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: at('sink'), type: 'hit' }); ev.push({ t: at('sink', 1.0), type: 'hit' }); ev.push({ t: WT('v2', 8), type: 'sting' });
  for (const wi of [4, 5, 8]) ev.push({ t: WT('v3', wi) - .1, type: 'thud' }); ev.push({ t: WT('v3', 9), type: 'sting' });
  ev.push({ t: at('rain'), type: 'rainOn', d: b1('rain') - b0('rain') }); ev.push({ t: WT('v4', 7) + .9, type: 'splash' });
  ev.push({ t: at('notches', .2), type: 'carve', d: 2.4 }); ev.push({ t: at('shark'), type: 'heart', d: b1('shark') - b0('shark') });
  ev.push({ t: at('ship', .6), type: 'horn' }); ev.push({ t: at('pass', 1.0), type: 'horn' }); ev.push({ t: WT('v12', 5), type: 'sting' });
  ev.push({ t: at('flare'), type: 'heart', d: b1('seconds') - b0('flare') }); ev.push({ t: at('hit', .45), type: 'hit' }); ev.push({ t: at('hit', .45), type: 'wood' }); ev.push({ t: at('hit', .5), type: 'splash' });
  ev.push({ t: WT('v15', 9) + .8, type: 'splash' }); ev.push({ t: WT('v16', 2), type: 'sting' });
  return ev;
}
function rain(t, x, y, w, h) { g.save(); g.strokeStyle = 'rgba(190,210,255,.35)'; g.lineWidth = 3; for (let i = 0; i < 90; i++) { const rx = x + hash(i) * w, ry = y + ((hash(i * 7) * h + t * 1400) % h); g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx - 8, ry + 36); g.stroke(); } g.restore(); }
function choice2(t) {
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 70px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('ЧТО ТЫ СДЕЛАЕШЬ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('ЧТО ТЫ СДЕЛАЕШЬ?', W / 2 - 70, 250); g.restore();
  const C = [['А', CH[0][1].toUpperCase(), '#e8443c', cardA], ['Б', CH[1][1].toUpperCase(), '#2a7ae8', cardB]];
  C.forEach(([Lt, txt, col, draw], i) => { const t0 = VO10().t + [0, OPTB()][i], uu = eo(seg(t, t0, t0 + .4)); if (uu <= 0) return; const x = 80, y = 320 + i * 600, w = W - 220, h = 570;
    g.save(); g.globalAlpha = uu; g.translate(0, 40 * (1 - uu)); rr(x, y, w, h, 34); g.save(); g.clip(); draw(t, x, y, w, h); g.restore();
    rr(x, y, w, h, 34); g.lineWidth = 9; g.strokeStyle = '#000'; g.stroke(); rr(x, y + h - 130, w, 130, 0); g.save(); g.clip(); g.fillStyle = 'rgba(8,8,14,.85)'; g.fillRect(x, y + h - 130, w, 130); g.restore();
    g.beginPath(); g.arc(x + 80, y + h - 65, 46, 0, TAU); g.fillStyle = col; g.fill(); g.lineWidth = 6; g.strokeStyle = '#000'; g.stroke(); g.font = '900 60px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; const mL = g.measureText(Lt); g.fillText(Lt, x + 80, y + h - 65 + (mL.actualBoundingBoxAscent - mL.actualBoundingBoxDescent) / 2 - (mL.actualBoundingBoxAscent + mL.actualBoundingBoxDescent) / 2 + mL.actualBoundingBoxDescent);
    g.font = '900 38px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(txt, x + 150, y + h - 65); g.textAlign = 'center'; g.restore(); });
  const fk = ss(seg(t, VO10().t + (DURS.v10 ?? 4.5) + .2, VO10().t + (DURS.v10 ?? 4.5) + .7)); g.save(); g.globalAlpha = fk; g.font = '900 46px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000';
  g.strokeText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.fillStyle = '#ffd23a'; g.fillText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.restore();
}
// ---------------------------------------------------------------- HUD: clock badge, captions, the choice
const span = v => { const i = VO.indexOf(v), nx = VO[i + 1]; let b = v.t + Math.max(1.4, (DURS[v.id] ?? 2.5) + .35); if (nx) b = Math.min(b, nx.t - .05); return [v.t - .05, b]; };
function rr(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function words(v) { const raw = v.text.split(' ').filter(w => /[\wа-яё]/i.test(w)); const ws = WORDS[v.id] || raw.map((w, i) => [w, i * .3]); let q = false;
  return ws.map(([w, st], i) => { const o = raw[i] || w, open = /«/.test(o), close = /»/.test(o); if (open) q = true; const col = (RED[v.id] || []).includes(o.toLowerCase().replace(/«/g, '')) ? '#ff3b3b' : q ? '#5ec8ff' : '#ffffff'; if (close) q = false; return { w: o.replace(/[«»]/g, '').toUpperCase(), st, col }; }); }
function captions(t) {
  const v = VO.find(v => v.id !== 'v10' && t >= span(v)[0] && t < span(v)[1]); if (!v) return;
  const [a, b] = span(v), al = ss(seg(t, a, a + .06)) * (1 - ss(seg(t, b - .12, b))), ws = words(v), chunks = []; let cur = [];
  ws.forEach((x, i) => { cur.push(i); if (cur.length === 3 || /[.,:!?—]$/.test(x.w)) { chunks.push(cur); cur = []; } }); if (cur.length) chunks.push(cur);
  let k = 0; ws.forEach((x, i) => { if (t >= v.t + x.st - .05) k = i; }); const ch = chunks.find(c => c.includes(k)), c0 = v.t + ws[ch[0]].st - .05, pop = eo(seg(t, c0, c0 + .12));
  g.save(); g.globalAlpha = al; g.textBaseline = 'middle'; g.textAlign = 'left'; g.lineJoin = 'round'; const FS = 96; g.font = `900 ${FS}px Rubik`;
  const items = ch.map(i => ws[i]), sp = FS * .3, wd = items.map(x => g.measureText(x.w).width), tot = wd.reduce((p, q) => p + q, 0) + sp * (items.length - 1);
  const sc = Math.min(1, (W - 260) / tot) * (.85 + .15 * pop); g.translate(W / 2, H * CAPY(t)); g.scale(sc, sc); let x = -tot / 2;
  items.forEach((it, j) => { g.lineWidth = 20; g.strokeStyle = '#000'; g.strokeText(it.w, x, 6); g.strokeText(it.w, x, 0); g.fillStyle = it.col; g.fillText(it.w, x, 0); x += wd[j] + sp; });
  g.restore();
}
const VO10 = () => VO.find(v => v.id === 'v10');
const OPTB = () => { const w = WORDS.v10 || []; const i = w.findIndex((x, j) => j > 0 && /^Вариант/.test(x[0])); return i > 0 ? w[i][1] : 2.3; };
function choice(t) {
  const k = ss(seg(t, T.choice, T.choice + .5)); g.save(); g.globalAlpha = k; g.fillStyle = 'rgba(8,8,24,.55)'; g.fillRect(0, 0, W, H);
  const tk = eo(seg(t, T.choice + .1, T.choice + .5)); g.globalAlpha = tk; g.font = '900 80px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = 16; g.strokeStyle = '#000'; g.strokeText('ЧТО ТЫ СДЕЛАЕШЬ?', W / 2, 700 - 30 * (1 - tk)); g.fillStyle = '#fff'; g.fillText('ЧТО ТЫ СДЕЛАЕШЬ?', W / 2, 700 - 30 * (1 - tk));
  CH.forEach(([Lt, txt, col], i) => { const t0 = VO10().t + [0, OPTB()][i], uu = eo(seg(t, t0, t0 + .35)); if (uu <= 0) return;
    const y = 860 + i * 240, x = 80, w = W - 160, h = 200, pl = 1 + .02 * Math.sin((t - t0) * 5) * (t > T.choice + 2.2 ? 1 : 0);
    g.save(); g.globalAlpha = uu; g.translate(W / 2, y + h / 2); g.scale(pl * (.85 + .15 * uu), pl * (.85 + .15 * uu)); g.translate(-W / 2, -(y + h / 2));
    rr(x, y, w, h, 36); g.fillStyle = '#fbf6ea'; g.fill(); g.lineWidth = 9; g.strokeStyle = '#000'; g.stroke();
    g.beginPath(); g.arc(x + 100, y + h / 2, 62, 0, TAU); g.fillStyle = col; g.fill(); g.lineWidth = 7; g.stroke();
    g.font = '900 78px Rubik'; g.fillStyle = '#fff'; g.lineWidth = 10; g.strokeText(Lt, x + 100, y + h / 2 + 4); g.fillText(Lt, x + 100, y + h / 2 + 4);
    g.font = '900 54px Rubik'; g.fillStyle = '#1d1519'; g.textAlign = 'left'; const ws = txt.split(' '), lines = []; let c = '';
    for (const wv of ws) { const tr = c ? c + ' ' + wv : wv; if (g.measureText(tr.toUpperCase()).width > w - 240 && c) { lines.push(c); c = wv; } else c = tr; } lines.push(c);
    lines.forEach((ln, j) => g.fillText(ln.toUpperCase(), x + 195, y + h / 2 + (j - (lines.length - 1) / 2) * 62)); g.restore(); });
  const fk = ss(seg(t, VO10().t + (DURS.v10 ?? 4.5) + .2, VO10().t + (DURS.v10 ?? 4.5) + .7)); g.globalAlpha = fk; g.textAlign = 'center';
  g.font = '900 50px Rubik'; g.lineWidth = 12; g.strokeStyle = '#000'; g.strokeText('ПИШИ А ИЛИ Б 👇', W / 2, 1420); g.fillStyle = '#ffd23a'; g.fillText('ПИШИ А ИЛИ Б 👇', W / 2, 1420);
  g.font = '700 40px Rubik'; g.fillStyle = 'rgba(255,255,255,.85)'; g.fillText(EP.next, W / 2, 1495); g.restore();
}
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); scene(t); g.setTransform(1, 0, 0, 1, 0, 0);
  if (t < .3) { g.fillStyle = `rgba(0,0,0,${1 - t / .3})`; g.fillRect(0, 0, W, H); }
  clock(t); if (t >= T.choice) choice2(t); else captions(t);
}
function events() {
  const ev = epEvents();
  ev.push({ t: VO10().t, type: 'pop' }, { t: VO10().t + OPTB(), type: 'pop' });
  VO.forEach(v => ev.push({ t: v.t, type: 'vo', id: v.id }));
  for (const [k, v] of Object.entries(BT)) ev.push({ t: v.t0, type: 'cue', name: k });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = events();
window.SUBS_CUES = VO.filter(v => v.id !== 'v10').map(v => { const [a, b] = span(v); return { t0: a, t1: b, text: v.text }; });
await document.fonts.load('900 96px Rubik'); await document.fonts.load('700 40px Rubik');
render(+(QS.get('t') ?? 5)); window.READY = true;
