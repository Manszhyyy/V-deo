// «Квест» · Серия 1 — five classmates at an escape room for Даня's birthday. «Выйдет только один» from the speaker, the timer drops to zero, the door is locked;
// Ерлан goes to check the corridor and is gone. They split up. Арман finds a walkie-talkie: «Арман… не верь Дане». Даня steps out, smiling: «Пойдём, я нашёл выход».
// Fictional people and a fictional escape room only. No blood: people just vanish in the dark.
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';


const EP = { title: 'КВЕСТ · СЕРИЯ 1', next: 'Серия 2 — по вашему выбору', ask: 'ЧТО МНЕ ДЕЛАТЬ?' };
const BEATS = [['v1', 'hook', 3.4], ['v2', 'party', 4.2], ['v3', 'cast', 5.0], ['v4', 'host', 5.4], ['v5', 'flick', 2.0], ['v6', 'voice', 2.0], ['v7', 'laugh', 2.0], ['v8', 'zero', 4.8], ['v9', 'check', 3.6], ['v11', 'gone', 2.6], ['v12', 'split', 3.6], ['v13', 'radio', 3.6], ['v14', 'static', 2.2], ['v15', 'danya', 5.0], ['v16', 'doubt', 2.4], ['v10', 'choice']];
const CH = [['А', 'Пойти с Даней', '#ff4a4a'], ['Б', 'Убежать', '#4ad0ff']];
const RED = { v1: ['не', 'все.'], v3: ['темноты.', 'ничего.'], v4: ['шестьдесят', 'минут.'], v8: ['обнулился.', 'заперта.'], v11: ['не', 'было.'], v12: ['сам', 'за', 'себя.'], v13: ['рацию.'], v16: ['врёт?'] };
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
// ---------------------------------------------------------------- shared helpers (from «Призрак»), retitled for «Квест»
const TIM = { kit: 'hoodie', col: '#26262e', face: { hair: '#1e1612', eye: '#2a1a12' }, skin: '#e2b08a', logo: '#e8e8e8' };
const TEACH = { kit: 'dress', col: '#6a4a7a', face: { fem: true, hair: '#5a3a24', age: 1 }, glasses: true, skin: '#e8c0a0' };
const AGENT = { kit: 'suit', face: { hair: '#1a1a1a', bald: false }, shades: true, skin: '#d8a888' };
const KIDS = [{ kit: 'shirt', col: '#e8e4dc', pants: '#2a3a5a', face: { hair: '#6a4a2a', style: 'side' }, glasses: true, skin: '#f0c8a8' }, { kit: 'hoodie', col: '#4a6a9a', face: { hair: '#1a1410', style: 'buzz' }, skin: '#b8865e', logo: '#ffd23a' },
  { kit: 'dress', col: '#b84a5a', face: { fem: true, hair: '#3a2014', pony: true }, skin: '#ecc4a4' }, { kit: 'shirt', col: '#5a8a5a', pants: '#3a3a3a', face: { hair: '#d8b060', style: 'curly' }, skin: '#f2d0b4' }, { kit: 'dress', col: '#3a7a9a', face: { fem: true, hair: '#141010' }, glasses: true, skin: '#e8b890' }];
function mono(txt, x, y, sz, col, al = 'left') { g.save(); g.font = `700 ${sz}px Rubik`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(txt, x, y); g.restore(); }
function room(t, glow = '#3a7aff') { g.fillStyle = '#0c0e16'; g.fillRect(0, 0, W, H); F(R(0, 1380, W, 540), '#14161e', 0); for (let i = 0; i < 6; i++) F(R(0, 1380 + i * 90, W, 4), 'rgba(255,255,255,.03)', 0);
  F(R(640, 380, 300, 380, 10), '#10141e', 5); F(R(656, 396, 268, 348, 6), '#1a2848', 0); F(L([[640, 570], [940, 570]]), null, 4); F(L([[790, 380], [790, 760]]), null, 4); for (let i = 0; i < 30; i++) F(E(660 + hash(i) * 260, 400 + hash(i * 3) * 340, 2, 2), '#fff', 0);   // the window at night
  F(R(80, 300, 220, 160, 8), '#2a2a3a', 4); textC('</>', 190, 380, 60, '#5ec8ff', 900); glowAt(540, 1180, 900, glow === '#3a7aff' ? 'rgba(60,120,255,.35)' : glow, 1); }
function desk(x, y) { F(R(x - 380, y, 760, 40, 8), '#3a2a20', 5); F(R(x - 350, y + 40, 30, 300, 6), '#2a1e16', 4); F(R(x + 320, y + 40, 30, 300, 6), '#2a1e16', 4); }
function monitor(x, y, w, h, draw, t) { F(R(x - 14, y - 14, w + 28, h + 28, 14), '#14141a', 6); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = '#05080e'; g.fillRect(x, y, w, h); draw(x, y, w, h); g.globalAlpha = .08; for (let i = 0; i < h; i += 6) { g.fillStyle = '#000'; g.fillRect(x, y + i, w, 3); } g.restore(); F(R(x + w / 2 - 30, y + h + 14, 60, 60), '#14141a', 4); F(R(x + w / 2 - 110, y + h + 70, 220, 18, 6), '#14141a', 4); }
const CODE = ['ssh root@edu-core-07', 'scan --ports 1-65535', 'found: admin_panel v2.3', 'bypass auth ......', 'inject token ######', 'decrypt grades.db', 'access level: ROOT', 'copy keys -> /ghost', 'erase logs ......', 'connect: OK'];
function codeRain(x, y, w, h, t, col = '#3aff8a', n = 14, sz = 26) { const off = Math.floor(t * 6); for (let i = 0; i < n; i++) { const line_ = CODE[(i + off) % CODE.length]; mono('> ' + line_, x + 20, y + 30 + i * (sz + 12), sz, col); } }
function hallway(t) { g.fillStyle = '#e4dccb'; g.fillRect(0, 0, W, H); F(R(0, 0, W, 240), '#f2eee4', 0); for (const lx of [200, 540, 880]) { F(R(lx - 120, 40, 240, 30, 10), '#ffffff', 4); glowAt(lx, 80, 260, 'rgba(255,250,220,.5)'); }
  F(R(0, 230, W, 16), '#b8b0a0', 0); F(R(0, 900, W, 22), '#6a8aa8', 0);
  F(R(40, 300, 420, 360, 10), '#9ac8e8', 6); line([[250, 300], [250, 660]], 7, '#6a6a72'); line([[40, 480], [460, 480]], 7, '#6a6a72'); F(E(150, 380, 60, 26), 'rgba(255,255,255,.7)', 0); F(R(30, 650, 440, 26, 6), '#d8d0c0', 4);
  F(R(560, 300, 300, 230, 8), '#b8865a', 6); for (const [px, py, c] of [[590, 330, '#fff'], [700, 320, '#ffe88a'], [770, 410, '#ffb0b0'], [610, 430, '#b0e0ff']]) { F(R(px, py, 80, 70, 3), c, 3); F(E(px + 40, py + 6, 6, 6), '#e8443c', 0); } mono('НОВОСТИ', 710, 505, 26, '#fff', 'center');
  F(E(950, 360, 56, 56), '#fff', 6); line([[950, 360], [950, 322]], 5); line([[950, 360], [978, 372]], 5);
  for (let i = 0; i < 9; i++) { const lx = 20 + i * 116; F(R(lx, 700, 108, 680, 6), grad(lx, 0, lx + 108, 0, [[0, '#3a6aa8'], [.6, '#5a8ac8'], [1, '#3a6aa8']]), 5); for (let k = 0; k < 4; k++) line([[lx + 30, 740 + k * 14], [lx + 78, 740 + k * 14]], 4, '#2a4a7a'); F(R(lx + 84, 980, 10, 60, 4), '#c8c8d0', 2); F(R(lx + 6, 1040, 96, 4, 0), '#2a4a7a', 0); }
  F(R(0, 1380, W, 540), '#c8bca4', 0); for (let r = 0; r < 6; r++) for (let i = 0; i < 9; i++) F(R(i * 124 + (r % 2) * 62 - 60, 1380 + r * 90, 120, 86, 2), (i + r) % 2 ? '#d4c8b0' : '#bcb098', 0); g.save(); g.globalAlpha = .15; F(R(0, 1380, W, 120), '#fff', 0); g.restore(); }
function classroom(t) { g.fillStyle = '#d8d0b8'; g.fillRect(0, 0, W, H); F(R(120, 300, 840, 460, 10), '#2a4a3a', 8); mono('Алгебра', 180, 380, 54, '#e8e8e0'); mono('x² + 5x − 6 = 0', 180, 470, 50, '#e8e8e0'); F(R(0, 1380, W, 540), '#9a8060', 0); }
function schoolExt(t) { skyG('#9ac0e0', '#e8eef4'); F(R(80, 380, 920, 900, 6), '#d8b890', 6); for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) F(R(150 + i * 220, 460 + r * 230, 140, 150, 4), '#8ab0d0', 4); F(R(440, 1000, 200, 280, 6), '#6a4428', 5); F(R(330, 400, 420, 70, 8), '#2a5a3a', 4); textC('ШКОЛА № 14', 540, 435, 42, '#fff', 900); F(R(0, 1280, W, 640), '#8a8a8a', 0); F(R(0, 1500, W, 420), '#5a5a5e', 0); }
function car(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.save(); g.globalAlpha = .35; F(E(0, 10, 420, 30), '#000', 0); g.restore(); F(L([[-400, -40], [-380, -170], [-200, -190], [-120, -320], [200, -320], [300, -190], [400, -170], [410, -40]]), grad(0, -320, 0, -40, [[0, '#3a3a44'], [.5, '#14141a'], [1, '#08080c']]), 7);
  F(L([[-100, -300], [190, -300], [270, -195], [-180, -195]]), '#2a3a4a', 5); line([[50, -300], [50, -195]], 6, '#14141a'); for (const wx of [-240, 240]) { F(E(wx, -30, 80, 80), '#0c0c0c', 6); F(E(wx, -30, 38, 38), '#6a6a72', 4); } F(R(360, -150, 50, 26, 6), '#f8f0c0', 3); g.restore(); }
function rain(t, x, y, w, h) { g.save(); g.strokeStyle = 'rgba(190,210,255,.35)'; g.lineWidth = 3; for (let i = 0; i < 90; i++) { const rx = x + hash(i) * w, ry = y + ((hash(i * 7) * h + t * 1400) % h); g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx - 8, ry + 36); g.stroke(); } g.restore(); }
function street(t) { skyG('#0a0c18', '#1e2238'); for (let i = 0; i < 6; i++) { const bx = i * 200 - 40, bh = 500 + hash(i * 7) * 500; F(R(bx, 1300 - bh, 180, bh, 0), '#12141e', 0); for (let k = 0; k < 10; k++) if (hash(i * 31 + k) > .6) F(R(bx + 20 + (k % 3) * 50, 1300 - bh + 40 + Math.floor(k / 3) * 90, 30, 40), '#e8c868', 0); }
  F(R(0, 1300, W, 620), '#1a1a22', 0); F(R(880, 700, 14, 600), '#2a2a32', 4); F(E(860, 700, 60, 20), '#2a2a32', 4); glowAt(860, 760, 400, 'rgba(255,200,120,.45)'); rain(t, 0, 0, W, H); }
function club(t) { g.fillStyle = '#0a0a10'; g.fillRect(0, 0, W, H); F(R(0, 1380, W, 540), '#121218', 0); for (let i = 0; i < 40; i++) F(E(hash(i) * W, 1400 + hash(i * 3) * 500, 30, 6), 'rgba(80,80,90,.25)', 0);
  const on = (t % 2.6) > .15 && (t % 2.6 < .3 || (t % 2.6) > .4);   // a short double blink every 2.6 s g.save(); g.globalAlpha = on ? 1 : .25; g.font = '900 64px Rubik'; g.textAlign = 'center'; g.fillStyle = '#ff3aa8'; g.shadowColor = '#ff3aa8'; g.shadowBlur = 40; g.fillText('КОМПЬЮТЕРНЫЙ', 540, 330); g.fillStyle = '#3ae8ff'; g.shadowColor = '#3ae8ff'; g.fillText('КЛ  Б', 540, 420); g.restore();
  for (let i = 0; i < 3; i++) { const x = 60 + i * 340; F(R(x, 1040, 300, 30, 6), '#2a2420', 4); F(R(x + 40, 820, 220, 190, 16), '#c8c0a8', 5); F(R(x + 64, 844, 172, 136, 8), '#1a1e1a', 3); F(R(x + 120, 1010, 60, 30), '#b8b098', 3); } for (let i = 0; i < 8; i++) line([[hash(i) * W, 0], [hash(i) * W + 30, 80 + hash(i * 3) * 160]], 2, 'rgba(200,200,200,.25)'); }
function chair(x, y, s, d = -1) { g.save(); g.translate(x, y); g.scale(-d * s, s); F(R(-60, -100, 130, 18, 5), '#6a4a32', 4); F(R(52, -260, 18, 170, 5), '#6a4a32', 4); for (const lx of [-54, 52]) F(R(lx, -84, 14, 84, 4), '#4a3424', 3); g.restore(); }
function schoolDesk(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); F(R(-110, -260, 200, 22, 6), '#8a6a42', 4); for (const lx of [-100, 70]) F(R(lx, -240, 16, 240, 4), '#5a4430', 3); F(R(-60, -272, 70, 12, 3), '#e8e8e0', 2); g.restore(); }
function phoneBig(x, y, w, h, draw) { F(R(x - 20, y - 20, w + 40, h + 40, 60), '#14141a', 8); g.save(); g.beginPath(); g.roundRect(x, y, w, h, 40); g.clip(); g.fillStyle = '#f2f2f6'; g.fillRect(x, y, w, h); draw(x, y, w, h); g.restore(); F(R(x + w / 2 - 70, y - 4, 140, 30, 14), '#14141a', 0); }
function bubble(x, y, w, txt, col, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 30); F(R(x, y, w, 96, 34), col, 4); mono(txt, x + 34, y + 48, 38, '#111'); g.restore(); }
function card(x, y, w, h, title, sub, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; F(R(x, y, w, h, 20), 'rgba(10,14,22,.92)', 5, '#3ae8ff'); mono(title, x + w / 2, y + 60, 50, '#3ae8ff', 'center'); if (sub) mono(sub, x + w / 2, y + 130, 40, '#fff', 'center'); g.restore(); }
function bigText(txt, y, sz, col, a, glitch) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `900 ${sz}px Rubik`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = '#000'; const dx = glitch ? (hash(Math.floor(glitch * 20)) - .5) * 16 : 0;
  if (glitch) { g.fillStyle = 'rgba(255,40,80,.7)'; g.fillText(txt, W / 2 + dx + 6, y); g.fillStyle = 'rgba(40,220,255,.7)'; g.fillText(txt, W / 2 - dx - 6, y); } g.strokeText(txt, W / 2, y); g.fillStyle = col; g.fillText(txt, W / 2, y); g.restore(); }
function ghostMask(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); F(() => { g.moveTo(-90, 120); g.bezierCurveTo(-120, -40, -90, -150, 0, -150); g.bezierCurveTo(90, -150, 120, -40, 90, 120); g.lineTo(60, 90); g.lineTo(30, 120); g.lineTo(0, 90); g.lineTo(-30, 120); g.lineTo(-60, 90); g.closePath(); }, '#f4f4f8', 7); F(E(-36, -30, 22, 30), '#111', 0); F(E(36, -30, 22, 30), '#111', 0); F(E(0, 40, 14, 18), '#111', 0); g.restore(); }
function timerTxt(sec) { const s = Math.max(0, Math.floor(sec)); return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(v => String(v).padStart(2, '0')).join(':'); }
function grade(t) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(190,184,198)'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 12; i++) { const x = (hash(i * 11) * W) % W, y = hash(i * 17) * 900 + 60, r = 10 + hash(i * 5) * 26; g.globalAlpha = .05 + .04 * Math.sin(t + i); F(E(x, y, r, r), '#ffe8b0', 0); } g.restore(); vignette(.6); }
function hud(t) { g.save(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; for (const [x, y, dx, dy] of [[40, 150, 1, 1], [W - 40, 150, -1, 1], [40, H - 300, 1, -1], [W - 40, H - 300, -1, -1]]) { g.beginPath(); g.moveTo(x + dx * 60, y); g.lineTo(x, y); g.lineTo(x, y + dy * 60); g.stroke(); }
  g.font = '700 26px Rubik'; g.letterSpacing = '4px'; g.textBaseline = 'middle'; g.fillStyle = '#e8443c'; g.beginPath(); g.arc(78, 190, 8, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.8)'; g.textAlign = 'left'; g.fillText('ИСТОРИЯ', 98, 191); g.textAlign = 'right'; g.fillText(EP.title, W - 150, 191);
  const T1 = T.choice; g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(78, H - 330, W - 156, 5); g.fillStyle = '#e0b030'; g.fillRect(78, H - 330, (W - 156) * clamp(t / T1, 0, 1), 5); g.letterSpacing = '0px'; g.restore(); }
// ---------------------------------------------------------------- «Квест» · серия 1: the cast (each has one colour and one trait)
const ARM = { kit: 'hoodie', col: '#2e5a46', pants: '#24242c', face: { hair: '#1a1410', style: 'side', eye: '#2a1a12' }, skin: '#e0ae86' };           // Арман — the narrator
const DAN = { kit: 'hoodie', col: '#b8323a', pants: '#2a2a34', face: { hair: '#7a4a24', style: 'spiky', eye: '#3a2412' }, skin: '#eec6a4', logo: '#ffd23a' };   // Даня — the birthday boy
const ALI = { kit: 'hoodie', col: '#d87aa8', pants: '#3a3a4a', face: { fem: true, long: true, hair: '#2a1810', eye: '#3a2012' }, skin: '#f0c8a8' };      // Алина — afraid of the dark
const TMR = { kit: 'shirt', col: '#e0b030', pants: '#34445e', face: { hair: '#1a1410', style: 'curly', eye: '#2a1a12' }, glasses: true, skin: '#c8946a' }; // Тимур — the joker
const ERL = { kit: 'hoodie', col: '#2a4a8a', pants: '#1c1c24', face: { hair: '#141010', style: 'buzz', eye: '#1a1210' }, skin: '#d8a47a', big: 1.08 };  // Ерлан — afraid of nothing
const HOST = { kit: 'suit', col: '#16161c', hood: '#101014', ghost: true, skin: '#d8a888' };
// figure anchors measured on a still: head centre, head top, the hand of POSE.point()
const headC = (x, yf, s, d = 1) => [x + 35 * s * d, yf - 562 * s], headTop = (yf, s) => yf - 731 * s, handP = (x, yf, s, d = 1) => [x + 250 * s * d, yf - 387 * s];
function hat(x, yf, s, d = 1) { const [hx] = headC(x, yf, s, d), ty = headTop(yf, s); g.save(); g.translate(hx + 20 * s * d, ty + 46 * s); g.rotate(.18 * d); g.scale(s, s);
  F(L([[-58, 0], [58, 0], [6, -170]]), '#ffd23a', 6); for (const k of [.3, .62]) F(L([[-58 * (1 - k), -170 * k], [58 * (1 - k) - 2, -170 * k], [56 * (1 - k - .14), -170 * (k + .14)], [-56 * (1 - k - .14), -170 * (k + .14)]]), '#e8443c', 0); F(L([[-58, 0], [58, 0], [6, -170]]), null, 6); F(E(6, -176, 20, 20), '#fff', 5); g.restore(); }
function dan(x, yf, s, o = {}) { fig(x, yf, s, { ...DAN, ...o }); hat(x, yf, s * (DAN.big || 1), o.dir || 1); }
function torch(x, yf, s, d = 1, ang = 0, len = 900, a = .2) { const [hx, hy] = handP(x, yf, s, d), c = Math.cos(ang), sn = Math.sin(ang), w = len * .34;
  beam([[hx, hy - 12 * s], [hx, hy + 12 * s], [hx + d * c * len - sn * w, hy + sn * len * d + c * w], [hx + d * c * len + sn * w, hy + sn * len * d - c * w]], '#fff4c8', a);
  g.save(); g.translate(hx, hy); g.scale(d, 1); g.rotate(ang); F(R(-40 * s, -14 * s, 70 * s, 28 * s, 6 * s), '#2a2a30', 4); F(R(26 * s, -18 * s, 16 * s, 36 * s, 4 * s), '#5a5a62', 3); g.restore(); glowAt(hx + d * 36 * s, hy, 70 * s, 'rgba(255,244,200,.6)'); }
function dark(cx, cy, r, a = .88) { const gr = g.createRadialGradient(cx, cy, r * .25, cx, cy, r); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function flickOn(t, rate = 14, p = .25) { return hash(Math.floor(t * rate) * 7.3) > p; }
function shake(t, k) { if (k > 0) g.translate((hash(Math.floor(t * 40)) - .5) * 30 * k, (hash(Math.floor(t * 40) + 9) - .5) * 30 * k); }
function nameplate(name, trait, col, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; textC(name, 540, 470, 104, col, 900); textC(trait, 540, 580, 46, '#fff', 700); g.restore(); }
// ---------------------------------------------------------------- places
function lobby(t) { g.fillStyle = '#2a1c1a'; g.fillRect(0, 0, W, H); for (let i = 0; i < 12; i++) F(R(i * 96, 0, 6, 1380), 'rgba(0,0,0,.18)', 0); glowAt(540, 520, 760, 'rgba(255,170,90,.35)');
  F(R(0, 1380, W, 540), '#3a2a22', 0); for (let i = 0; i < 7; i++) F(R(0, 1380 + i * 80, W, 3), 'rgba(0,0,0,.25)', 0);
  F(R(370, 560, 340, 820, 12), '#1a1210', 7); F(R(392, 584, 296, 796, 8), '#4a2e24', 4); F(R(470, 680, 140, 120, 8), '#120c0a', 4); F(E(650, 1000, 16, 16), '#c8a040', 4);
  F(R(150, 330, 780, 140, 16), '#120808', 6); g.save(); g.font = '900 54px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ff3a3a'; g.shadowColor = '#ff2020'; g.shadowBlur = 30; g.fillText('ПОСЛЕДНИЙ ПАЦИЕНТ', 540, 402); g.restore();
  for (const [bx, by, c, ph] of [[110, 600, '#e8443c', 0], [230, 540, '#ffd23a', 1], [960, 600, '#3a8ae8', 2], [850, 530, '#e8443c', 3]]) { const yy = by + Math.sin(t * 1.4 + ph) * 10; line([[bx, yy + 60], [bx + 8, yy + 330]], 3, 'rgba(255,255,255,.5)'); F(E(bx, yy, 52, 62), c, 6); F(E(bx - 16, yy - 20, 10, 16), 'rgba(255,255,255,.5)', 0); } }
function cake(x, y, t) { F(R(x - 230, y, 460, 26, 8), '#5a3a2a', 5); F(R(x - 200, y + 26, 22, 160, 4), '#3a2418', 3); F(R(x + 178, y + 26, 22, 160, 4), '#3a2418', 3);
  F(R(x - 120, y - 110, 240, 110, 18), '#f4e0d0', 6); F(R(x - 120, y - 110, 240, 34, 14), '#e86a8a', 0); F(R(x - 120, y - 110, 240, 110, 18), null, 6);
  for (let i = 0; i < 5; i++) { const cx = x - 80 + i * 40; F(R(cx - 6, y - 160, 12, 50, 4), ['#3a8ae8', '#ffd23a', '#e8443c', '#4ac86a', '#3a8ae8'][i], 3); F(E(cx + Math.sin(t * 9 + i) * 2, y - 176, 8, 14), '#ffc83a', 0); glowAt(cx, y - 176, 40, 'rgba(255,200,80,.6)'); } }
function ward(t, lit = 1) { g.fillStyle = '#26332e'; g.fillRect(0, 0, W, H); F(R(0, 700, W, 680), '#33433c', 0); for (let r = 0; r < 9; r++) line([[0, 700 + r * 76], [W, 700 + r * 76]], 2, 'rgba(0,0,0,.25)'); for (let i = 0; i < 14; i++) line([[i * 80, 700], [i * 80, 1380]], 2, 'rgba(0,0,0,.2)');
  F(R(0, 1380, W, 540), '#1a221e', 0); for (let i = 0; i < 6; i++) F(R(0, 1380 + i * 90, W, 3), 'rgba(0,0,0,.3)', 0);
  F(R(40, 1170, 380, 60, 8), '#c8c8c0', 5); line([[40, 1060], [40, 1390]], 10, '#6a6a72'); line([[420, 1120], [420, 1390]], 10, '#6a6a72'); line([[40, 1250], [420, 1250]], 8, '#6a6a72'); F(R(60, 1130, 120, 50, 18), '#e8e8e0', 4);
  F(R(760, 420, 280, 960, 6), '#8aa898', 5); for (let i = 1; i < 6; i++) line([[760 + i * 46, 430], [760 + i * 46, 1370]], 4, 'rgba(0,0,0,.18)'); line([[740, 410], [1060, 410]], 8, '#6a6a72');
  F(R(150, 400, 260, 340, 8), '#1a2420', 5); textC('ПАЛАТА 7', 280, 470, 40, '#ff4a4a', 900); F(R(180, 520, 200, 180, 4), '#0c1210', 3);
  F(E(540, 330, 90, 90), '#2a2a30', 6); for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) F(E(540 + Math.cos(i * .785) * (20 + r * 22), 330 + Math.sin(i * .785) * (20 + r * 22), 6, 6), '#0a0a0c', 0);
  if (lit > 0) { g.save(); g.globalAlpha = lit; glowAt(540, 250, 820, 'rgba(210,255,225,.28)'); g.restore(); } shade(.55 * (1 - lit), '4,8,6'); }
function corridor(t, lamps = 1) { const bx0 = 360, bx1 = 720, by0 = 660, by1 = 1110;
  F(L([[0, 0], [W, 0], [bx1, by0], [bx0, by0]]), '#1a201e', 0); F(L([[0, 0], [bx0, by0], [bx0, by1], [0, H]]), '#24322c', 0); F(L([[W, 0], [bx1, by0], [bx1, by1], [W, H]]), '#1f2b26', 0);
  F(L([[0, H], [bx0, by1], [bx1, by1], [W, H]]), '#141816', 0); for (let i = 1; i < 6; i++) { const k = i / 6; line([[lerp(0, bx0, k), lerp(H, by1, k)], [lerp(W, bx1, k), lerp(H, by1, k)]], 2, 'rgba(255,255,255,.05)'); }
  F(R(bx0, by0, bx1 - bx0, by1 - by0), '#10140f', 0); F(R(480, 820, 120, 290, 4), '#050605', 3);
  for (const sd of [0, 1]) { const ex = sd ? W : 0, bx = sd ? bx1 : bx0; line([[ex, H * .55], [bx, lerp(by0, by1, .55)]], 6, 'rgba(0,0,0,.35)');
    for (const [k1, k2] of [[.18, .34], [.55, .66]]) { const P = k => [lerp(ex, bx, k), lerp(H, by1, k), lerp(0, by0, k)]; const [x1, b1_, t1] = P(k1), [x2, b2_, t2] = P(k2);
      F(L([[x1, b1_], [x1, lerp(b1_, t1, .58)], [x2, lerp(b2_, t2, .58)], [x2, b2_]]), '#0a0c0b', 4); } }
  for (const k of [.18, .5, .78]) { const y = lerp(0, by0, k) + 14, w = lerp(300, 70, k); F(R(540 - w / 2, y - 8, w, 16, 6), lamps > 0 ? '#e8f4ec' : '#3a3e3c', 3); if (lamps > 0) { g.save(); g.globalAlpha = lamps; glowAt(540, y + 40, w * 1.6, 'rgba(200,255,220,.3)'); g.restore(); } }
  shade(.5 * (1 - lamps), '2,4,3'); }
function timerPanel(txt, red, glitch, t) { F(R(120, 500, 840, 380, 28), '#08080a', 8, '#2a0a0a'); g.save(); g.font = '900 210px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const dx = glitch ? (hash(Math.floor(t * 30)) - .5) * 40 : 0; if (glitch) { g.fillStyle = 'rgba(40,220,255,.6)'; g.fillText(txt, 540 - dx - 8, 700); } g.fillStyle = red; g.shadowColor = red; g.shadowBlur = 40; g.fillText(txt, 540 + dx, 700); g.restore(); }
function radioBig(x, y, s, t, noise) { g.save(); g.translate(x, y); g.scale(s, s); line([[90, -300], [110, -560]], 20, '#1a1a1e'); F(E(110, -566, 16, 16), '#1a1a1e', 0);
  F(R(-170, -320, 340, 620, 50), '#2a2c30', 8); F(R(-130, -270, 260, 260, 26), '#14161a', 5); for (let r = 0; r < 7; r++) for (let i = 0; i < 7; i++) F(E(-96 + i * 32, -236 + r * 32, 8, 8), '#060708', 0);
  F(R(-110, 30, 220, 90, 14), '#0e2a18', 5); const on = Math.sin(t * 10) > -.2; F(E(120, -290, 14, 14), on ? '#4aff7a' : '#14341e', 3); if (on) glowAt(120, -290, 50, 'rgba(74,255,122,.7)');
  for (let i = 0; i < (noise ? 26 : 0); i++) F(R(-100 + hash(i + Math.floor(t * 20) * 3) * 190, 44 + hash(i * 5 + Math.floor(t * 20)) * 62, 6, 4), '#4aff7a', 0);
  F(R(-150, 170, 300, 90, 20), '#202226', 4); for (let i = 0; i < 3; i++) F(E(-80 + i * 80, 215, 26, 26), '#3a3c42', 4); g.restore(); }
function exitSign(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); F(R(-150, -50, 300, 100, 12), '#0a2a14', 6); g.font = '900 64px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#4aff7a'; g.shadowColor = '#4aff7a'; g.shadowBlur = 30; g.fillText('ВЫХОД', 0, 4); g.restore(); glowAt(x, y, 220 * s, 'rgba(74,255,122,.35)'); }
// ---------------------------------------------------------------- shots
function scene(t) {
  const s = shotAt(t), u = clamp(seg(t, b0(s), b1(s)), 0, 1), dt = t - b0(s); g.save();
  switch (s) {
    case 'hook': { g.fillStyle = '#050607'; g.fillRect(0, 0, W, H); const on = flickOn(t, 10, .3), sw = Math.sin(t * 2.2) * .12;
      g.save(); g.translate(540, 300); g.rotate(sw); line([[0, -300], [0, 0]], 4, '#3a3a3e'); F(L([[-60, 0], [60, 0], [36, -40], [-36, -40]]), '#2a2a2e', 4); if (on) { F(E(0, 10, 26, 16), '#fff4c8', 0); beam([[-50, 10], [50, 10], [460, 1300], [-460, 1300]], '#fff4c8', .16); } g.restore();
      [[150, TMR], [330, ALI], [540, ARM], [750, DAN], [940, ERL]].forEach(([x, K], i) => (K === DAN ? dan : fig)(x, 1480, .62, { ...K, dir: x > 540 ? -1 : 1, pose: POSE.stand(), t, mouth: 'calm', brow: .3 }));
      shade(on ? .55 : .85, '0,0,0'); bigText('5 ДРУЗЕЙ. 1 КВЕСТ.', 640, 74, '#fff', ss(seg(dt, .2, .5))); break; }
    case 'party': { lobby(t);
      [[150, TMR, 'smile'], [330, ALI, 'smile'], [540, DAN, 'smile'], [750, ARM, 'smile'], [930, ERL, 'smile']].forEach(([x, K, m], i) => (K === DAN ? dan : fig)(x, 1470, .64, { ...K, dir: x > 540 ? -1 : 1, pose: i === 2 ? POSE.raise() : POSE.stand(), t, mouth: m, brow: -.2 }));
      cake(540, 1430, t); const fl = seg(t, b1(s) - .45, b1(s) - .1); if (fl > 0 && fl < 1) { g.save(); g.globalAlpha = Math.sin(fl * Math.PI) * .9; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.restore(); } break; }
    case 'cast': { const p = t < WT('v3', 3) - .1 ? 0 : t < WT('v3', 7) - .1 ? 1 : 2, d0 = [b0(s), WT('v3', 3) - .1, WT('v3', 7) - .1][p], a = ss(clamp((t - d0) / .25, 0, 1));
      g.fillStyle = ['#2a1a2a', '#2a2412', '#121a2e'][p]; g.fillRect(0, 0, W, H); glowAt(540, 1000, 700, ['rgba(216,122,168,.3)', 'rgba(224,176,48,.3)', 'rgba(60,110,220,.35)'][p]); F(R(0, 1600, W, 320), 'rgba(0,0,0,.35)', 0);
      if (p === 0) { fig(540, 1600, 1.0, { ...ALI, pose: POSE.carry(), t, mouth: 'pain', brow: .9, eyes: 'wide', sweat: true }); nameplate('АЛИНА', 'боится темноты', '#ff8ac0', a); }
      if (p === 1) { fig(540, 1600, 1.0, { ...TMR, pose: POSE.point(), t, mouth: Math.sin(t * 14) > 0 ? 'smile' : 'shout', brow: -.3 }); nameplate('ТИМУР', 'шутит без остановки', '#ffd23a', a); }
      if (p === 2) { fig(540, 1600, 1.0, { ...ERL, pose: POSE.stand(), t, mouth: 'smirk', brow: -.5 }); nameplate('ЕРЛАН', 'не боится ничего', '#6aa8ff', a); } break; }
    case 'host': { const slam = WT('v4', 4) - .1, wall = WT('v4', 7) - .1;
      if (t < slam) { lobby(t); shade(.35, '10,4,4'); fig(260, 1520, .82, { ...HOST, pose: POSE.point(), t }); { const [mx, my] = headC(260, 1520, .82); ghostMask(mx + 6, my + 8, .9); } const [bx, by] = handP(260, 1520, .82); F(R(bx - 20, by - 60, 170, 110, 8), '#3a2a20', 5);
        [[620, ALI], [800, TMR], [980, DAN]].forEach(([x, K], i) => (K === DAN ? dan : fig)(x, 1480, .64, { ...K, dir: -1, pose: POSE.point(), t, mouth: 'calm', brow: .3 }));
        for (let i = 0; i < 3; i++) { const k = clamp((dt - .2 - i * .45) / .5, 0, 1); if (k <= 0 || k >= 1) continue; const sx = [620, 800, 980][i] - 160 * .64 * 1.5, sy = 1480 - 387 * .64; F(R(lerp(sx, bx + 50, k) - 22, lerp(sy, by - 30, k) - 40 * Math.sin(k * Math.PI) - 36, 44, 72, 8), '#14141a', 4); } }
      else if (t < wall) { const k = clamp((t - slam) / .18, 0, 1); g.fillStyle = '#0c0808'; g.fillRect(0, 0, W, H); shake(t, k >= 1 ? Math.max(0, 1 - (t - slam - .18) / .4) : 0);
        F(R(240, 300, 600, 1200, 10), '#050303', 6); glowAt(540, 900, 500, `rgba(255,170,90,${.4 * (1 - k)})`); F(R(240, 300, 600 * lerp(.15, 1, k), 1200, 10), '#4a2e24', 7); F(E(240 + 600 * lerp(.15, 1, k) - 60, 900, 18, 18), '#c8a040', 4); }
      else { g.fillStyle = '#050304'; g.fillRect(0, 0, W, H); const left = 3600 - Math.floor((t - wall) * 3); timerPanel(timerTxt(left).slice(3), '#ff2a2a', false, t); textC('ДО КОНЦА КВЕСТА', 540, 960, 44, 'rgba(255,255,255,.6)', 700); } break; }
    case 'flick': { const on = flickOn(t, 12, .35); ward(t, on ? 1 : .15);
      [[160, TMR], [330, ALI], [540, ARM], [740, DAN], [920, ERL]].forEach(([x, K]) => (K === DAN ? dan : fig)(x, 1470, .6, { ...K, dir: x > 540 ? -1 : 1, pose: POSE.stand(), t, mouth: 'calm', brow: .5, look: [0, -1] })); break; }
    case 'voice': { g.fillStyle = '#060807'; g.fillRect(0, 0, W, H); shake(t, .25); push(540, 760, 1.0 + u * .08);
      for (let i = 0; i < 4; i++) { const r = 260 + ((dt * 260 + i * 120) % 480); g.save(); g.globalAlpha = Math.max(0, 1 - (r - 260) / 480) * .7; F(E(540, 760, r, r), null, 8, '#ff3a3a'); g.restore(); }
      F(E(540, 760, 250, 250), '#2a2a30', 10); for (let r = 0; r < 5; r++) for (let i = 0; i < 12; i++) F(E(540 + Math.cos(i * .524 + r) * (40 + r * 40), 760 + Math.sin(i * .524 + r) * (40 + r * 40), 12, 12), '#0a0a0c', 0); glowAt(540, 760, 420, 'rgba(255,40,40,.25)'); break; }
    case 'laugh': { ward(t, 1);
      fig(170, 1470, .62, { ...TMR, pose: POSE.point(), t, mouth: Math.sin(t * 14) > 0 ? 'smile' : 'shout', brow: -.3, look: [0, -1] }); fig(350, 1470, .62, { ...ALI, pose: POSE.carry(), t, mouth: 'pain', brow: .6, sweat: true });
      fig(540, 1470, .62, { ...ARM, pose: POSE.stand(), t, mouth: 'smile' }); dan(740, 1470, .62, { dir: -1, pose: POSE.stand(), t, mouth: 'smile', brow: -.2 }); fig(920, 1470, .62, { ...ERL, dir: -1, pose: POSE.stand(), t, mouth: 'smirk', brow: -.4 }); break; }
    case 'zero': { const door = WT('v8', 4) - .1;
      if (t < door) { g.fillStyle = '#050304'; g.fillRect(0, 0, W, H); const z = t > WT('v8', 3) - .15, left = z ? 0 : 3590 - Math.floor(dt * 900); timerPanel(timerTxt(Math.max(0, left)).slice(3), z ? '#ff0a2a' : '#ff2a2a', !z, t); if (z && Math.sin(t * 16) > 0) glowAt(540, 700, 700, 'rgba(255,0,30,.3)'); }
      else { lobby(t); shade(.5, '10,4,4'); push(540, 1000, 1.15); const rat = Math.sin((t - door) * 30) * clamp(1 - (t - door - 1.2) / .6, 0, 1); F(E(650 + rat * 6, 1000, 18, 18), '#c8a040', 4);
        fig(930, 1480, .75, { ...ERL, dir: -1, pose: POSE.guard(), t, mouth: 'shout', brow: .5 }); fig(150, 1480, .62, { ...ALI, pose: POSE.carry(), t, mouth: 'pain', brow: .9, eyes: 'wide', sweat: true });
        F(R(600, 1060, 100, 80, 14), '#8a8a92', 5); F(R(620, 1010, 60, 60, 26), null, 10, '#8a8a92'); } break; }
    case 'check': { const off = WT('v9', 6) - .05; corridor(t, 1); const k = ss(clamp(dt / 3, 0, 1)), sc = lerp(.85, .42, k), yb = lerp(1640, 1240, k);
      fig(540, yb, sc, { ...ERL, pose: POSE.walk(t * 4), t, mouth: 'calm', brow: -.4 }); torch(540, yb, sc, 1, -.45, 700 * sc, .18);
      if (t > off) { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); } break; }
    case 'gone': { const on = dt > .25 || flickOn(t, 20, .5); corridor(t, on ? 1 : 0); if (!on) { g.fillStyle = 'rgba(0,0,0,.9)'; g.fillRect(0, 0, W, H); }
      g.save(); g.translate(560, 1440); g.rotate(-.25 + Math.sin(dt * 2) * .04); F(R(-50, -16, 90, 32, 8), '#2a2a30', 4); F(R(36, -20, 18, 40, 4), '#5a5a62', 3); g.restore(); beam([[600, 1430], [600, 1452], [1080, 1380], [1080, 1560]], '#fff4c8', .2);
      push(540, 1000, 1 + u * .06); break; }
    case 'split': { const go = WT('v12', 3) - .1, alone = WT('v12', 6) - .1;
      if (t < go) { ward(t, .7); fig(200, 1470, .66, { ...TMR, pose: POSE.point(), t, mouth: 'shout', brow: .8 }); dan(420, 1470, .66, { dir: -1, pose: POSE.point(), t, mouth: 'shout', brow: .8 });
        fig(660, 1470, .66, { ...ARM, dir: -1, pose: POSE.stand(), t, mouth: 'pain', brow: .6 }); fig(880, 1470, .66, { ...ALI, dir: -1, pose: POSE.carry(), t, mouth: 'pain', brow: .9, eyes: 'wide', sweat: true }); }
      else if (t < alone) { corridor(t, .6); const k = ss(clamp((t - go) / (alone - go), 0, 1));
        fig(lerp(380, -200, k), 1560, .7, { ...TMR, dir: -1, pose: POSE.walk(t * 4), t, mouth: 'grim', brow: .5 }); fig(lerp(700, 1300, k), 1560, .7, { ...ALI, pose: POSE.walk(t * 4), t, mouth: 'pain', brow: .9 });
        dan(540, lerp(1500, 1180, k), lerp(.6, .34, k), { pose: POSE.walk(t * 4), t, mouth: 'calm' }); }
      else { corridor(t, 0); fig(540, 1520, .8, { ...ARM, pose: POSE.point(), t, mouth: 'grim', brow: .7, eyes: 'wide' }); torch(540, 1520, .8, 1, -.3, 800, .2); dark(840, 1100, 700, .8); } break; }
    case 'radio': { const close = WT('v13', 5) - .1;
      if (t < close) { corridor(t, 0); const k = ss(clamp(dt / 2.4, 0, 1)); fig(lerp(160, 320, k), 1500, .78, { ...ARM, pose: POSE.point(), t, mouth: 'grim', brow: .6 }); torch(lerp(160, 320, k), 1500, .78, 1, .32, 760, .22);
        g.save(); g.translate(800, 1560); g.rotate(-.3); radioBig(0, 0, .22, t, false); g.restore(); dark(780, 1500, 760, .82); }
      else { g.fillStyle = '#070908'; g.fillRect(0, 0, W, H); push(540, 900, 1 + (t - close) * .05); radioBig(540, 980, 1.05, t, true); glowAt(540, 1060, 400, 'rgba(74,255,122,.12)'); } break; }
    case 'static': { g.fillStyle = '#060807'; g.fillRect(0, 0, W, H); shake(t, .35); radioBig(540, 980, 1.15, t, true); for (let i = 0; i < 3; i++) { const r = 360 + ((dt * 300 + i * 140) % 420); g.save(); g.globalAlpha = Math.max(0, 1 - (r - 360) / 420) * .5; F(E(540, 860, r, r * .8), null, 6, '#4aff7a'); g.restore(); }
      g.save(); g.globalAlpha = .12; for (let i = 0; i < 60; i++) F(R(hash(i + Math.floor(t * 24) * 61) * W, hash(i * 3 + Math.floor(t * 24)) * H, 80 + hash(i) * 200, 3), '#fff', 0); g.restore(); break; }
    case 'danya': { corridor(t, 0); const k = ss(clamp(dt / 1.4, 0, 1)), dx = lerp(1180, 760, k), talk = t > WT('v15', 6) - .05;
      fig(250, 1520, .78, { ...ARM, pose: POSE.point(), t, mouth: 'pain', brow: .9, eyes: 'wide', sweat: dt > 1.4 }); torch(250, 1520, .78, 1, -.08, 760, .22);
      dan(dx, 1520, .78, { dir: -1, pose: k < 1 ? POSE.walk(t * 4) : POSE.stand(), t, mouth: talk ? (Math.sin(t * 16) > 0 ? 'talk' : 'smile') : 'smile', brow: -.6, look: [-1, 0] }); dark(720, 1150, 820, .85); glowAt(dx, 1150, 300, 'rgba(255,60,60,.12)'); break; }
    case 'doubt': { const ff = t > WT('v16', 2) - .1;
      g.save(); g.beginPath(); g.rect(0, 0, 540, H); g.clip(); g.fillStyle = '#081009'; g.fillRect(0, 0, W, H); fig(290, 1500, .8, { ...ERL, pose: POSE.stand(), t, mouth: 'shout', brow: .7 }); g.globalAlpha = .25; for (let i = 0; i < 40; i++) F(R(0, hash(i + Math.floor(t * 20) * 7) * H, 540, 4), '#4aff7a', 0); g.restore();
      g.save(); g.beginPath(); g.rect(540, 0, 540, H); g.clip(); g.fillStyle = '#140606'; g.fillRect(0, 0, W, H); glowAt(810, 1000, 420, 'rgba(255,40,40,.3)'); dan(790, 1500, .8, { dir: -1, pose: POSE.stand(), t, mouth: 'smile', brow: -.6 }); g.restore();
      line([[540, 0], [540, H]], 10, '#fff'); textC('ПРАВДА?', 270, 430, 64, '#4aff7a', 900); textC('ЛОЖЬ?', 810, 430, 64, '#ff4a4a', 900);
      if (ff) { const a = ss(clamp((t - WT('v16', 2) + .1) / .25, 0, 1)); g.save(); g.globalAlpha = a; F(E(540, 760, 110, 110), '#ffd23a', 8); textC('?', 540, 768, 150, '#111', 900); g.restore(); } break; }
    case 'choice': { g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H); break; }
  }
  g.restore(); if (s !== 'choice') grade(t);
}
const WT = (id, i) => VO.find(v => v.id === id).t + (WORDS[id]?.[i]?.[1] ?? 0);
const VEND = id => VO.find(v => v.id === id).t + (DURS[id] ?? 2);
const CAPY = t => .7;
function counter(t) { const sw = b0('gone') + .3, n = t < sw ? 5 : 4, k = clamp((t - sw) / .6, 0, 1), pulse = n === 4 ? 1 + Math.sin(k * Math.PI) * .25 : 1;
  g.save(); g.translate(540, 272); g.scale(pulse, pulse); F(R(-190, -38, 380, 76, 38), 'rgba(8,8,12,.8)', 4, n === 4 && k < 1 ? '#ff3a3a' : 'rgba(255,255,255,.4)');
  g.font = '800 34px Rubik'; g.textBaseline = 'middle'; g.textAlign = 'right'; g.fillStyle = '#fff'; g.fillText('ОСТАЛОСЬ:', 70, 2); g.textAlign = 'left'; g.font = '900 46px Rubik'; g.fillStyle = '#ff3b3b'; g.fillText(String(n), 92, 2); g.restore(); }
function clock(t) { if (t < T.choice) { hud(t); counter(t); } }
function cardA(t, x, y, w, h) {   // А: go with Даня — the two walk toward a green EXIT sign at the end of the corridor
  g.fillStyle = '#0c120f'; g.fillRect(x, y, w, h); F(L([[x, y + h], [x + w * .4, y + 200], [x + w * .6, y + 200], [x + w, y + h]]), '#141a17', 0); exitSign(x + w / 2, y + 80, .6, t);
  fig(x + w / 2 - 110, y + h * .88, .38, { ...ARM, pose: POSE.walk(t * 3), t, mouth: 'grim', brow: .4 }); dan(x + w / 2 + 100, y + h * .88, .38, { dir: -1, pose: POSE.walk(t * 3 + 1), t, mouth: 'smile', brow: -.6 }); }
function cardB(t, x, y, w, h) {   // Б: run — Арман runs with the flashlight, Даня's silhouette behind him
  g.fillStyle = '#06080a'; g.fillRect(x, y, w, h); F(R(x, y + h * .72, w, h * .28), '#101412', 0); g.save(); g.globalAlpha = .9; dan(x + 170, y + h * .86, .42, { pose: POSE.stand(), t, mouth: 'smile', brow: -.6 }); g.restore(); g.save(); g.globalAlpha = .65; F(R(x, y, 330, h), '#000', 0); g.restore();
  fig(x + w - 260, y + h * .86, .46, { ...ARM, pose: POSE.run(t * 9), t, mouth: 'pain', brow: .9, eyes: 'wide' }); }
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: at('hook', .05), type: 'sting' }); ev.push({ t: at('hook'), type: 'flicker', d: b1('hook') - b0('hook') }); ev.push({ t: b1('party') - .4, type: 'pop' });
  for (let i = 0; i < 3; i++) ev.push({ t: at('host', .2 + i * .45 + .5), type: 'click' }); ev.push({ t: WT('v4', 4) - .02, type: 'thud' }); ev.push({ t: WT('v4', 7) - .1, type: 'sting' });
  ev.push({ t: at('flick'), type: 'flicker', d: b1('flick') - b0('flick') }); ev.push({ t: at('voice', .05), type: 'sting' });
  ev.push({ t: WT('v8', 3) - .15, type: 'sting' }); ev.push({ t: WT('v8', 4), type: 'rattle' }); ev.push({ t: at('check', .1), type: 'steps', d: WT('v9', 6) - b0('check') - .2, slow: true }); ev.push({ t: WT('v9', 6) - .05, type: 'thud' });
  ev.push({ t: at('gone', .3), type: 'hit' }); ev.push({ t: at('gone', .3), type: 'heart', d: b1('static') - b0('gone') - .3 }); ev.push({ t: WT('v12', 3), type: 'steps', d: WT('v12', 6) - WT('v12', 3) });
  ev.push({ t: at('radio'), type: 'steps', d: WT('v13', 5) - b0('radio') - .2, slow: true }); ev.push({ t: at('danya', .1), type: 'steps', d: 1.3, slow: true }); ev.push({ t: WT('v15', 5), type: 'sting' }); ev.push({ t: WT('v16', 2), type: 'sting' });
  return ev;
}
function choice2(t) {
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 70px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText(EP.ask, W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText(EP.ask, W / 2 - 70, 250); g.restore();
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
