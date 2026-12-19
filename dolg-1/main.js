// «Долг» · Серия 1 — a 15-year-old, his father missing for three days, his little sister Айша. At night three men at the door: Шакал (a scar, a gold tooth), Бык and Немой.
// «Твой отец взял у нас десять миллионов». A paper with the father's signature, seven days, the father's mug on the floor. A note in his jacket: «Не верь Шакалу».
// In the morning: «Одна посылка — один миллион». Or the father's car service: honest, but slow. Fictional people, no real brands or places.
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';


const EP = { title: 'ДОЛГ · СЕРИЯ 1', next: 'Серия 2 — по вашему выбору' };
const BEATS = [['v1', 'hook', 7.6], ['v2', 'garage'], ['v3', 'kitchen'], ['v4', 'knock', 1.8], ['v5', 'door'], ['v6', 'shakal'], ['v7', 'paper', 2.9], ['v8', 'threat'], ['v9', 'mug', 3.0], ['v11', 'mute'], ['v12', 'slam', 2.6], ['v13', 'note'], ['v14', 'sms'], ['v15', 'service'], ['v10', 'choice']];
const CH = [['А', 'Честно: автосервис', '#ff4a4a'], ['Б', 'Грязно: посылка', '#4ad0ff']];
const RED = { v1: ['семь', 'десять', 'миллионов.'], v2: ['не', 'вернулся'], v3: ['врёшь'], v4: ['три', 'удара'], v5: ['шакал'], v6: ['десять', 'миллионов.'], v7: ['подпись'], v8: ['семь', 'дней,'], v9: ['разжимает'], v11: ['айша.'], v12: ['отсчёт'], v13: ['«не', 'верь', 'шакалу».'], v14: ['триста', 'тысяч.'], v15: ['честно'] };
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

// ---------------------------------------------------------------- «Долг» in the style of «Путь наверх» (the boxing series): round heads, thick ink outlines, flat bright colours
const WT = (id, i) => VO.find(v => v.id === id).t + (WORDS[id]?.[i]?.[1] ?? 0);
const VEND = id => VO.find(v => v.id === id).t + (DURS[id] ?? 2);
const talkM = (t, on) => on && Math.sin(t * 19) > -.1 ? 'o' : 'flat';
const sayOn = (t, id) => t > VO.find(v => v.id === id).t && t < VEND(id) - .1;
function grad(x0, y0, x1, y1, stops) { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; }
function skyG(c1, c2) { g.fillStyle = grad(0, 0, 0, H, [[0, c1], [1, c2]]); g.fillRect(0, 0, W, H); }
function bigText(txt, y, sz, col, a, x = W / 2) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `900 ${sz}px Rubik`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = sz * .2; g.strokeStyle = INK; g.strokeText(txt, x, y); g.fillStyle = col; g.fillText(txt, x, y); g.restore(); }
function stampT(txt, y, sz, col, at, t, rot = -.06, x = W / 2) { const a = ss(seg(t, at, at + .12)); if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(1 + .5 * (1 - a), 1 + .5 * (1 - a)); g.translate(-x, -y); bigText(txt, y, sz, col, a, x); g.restore(); }
function shakeAt(t, at, k = 18, d = .35) { const u = (t - at) / d; if (u < 0 || u > 1) return; const s = k * (1 - u); g.translate((hash(Math.floor(t * 60)) - .5) * s, (hash(Math.floor(t * 60) + 7) - .5) * s); }
// ---------------------------------------------------------------- people: one body for everyone (hoodie or coat), the kit's round head on top
// o.top colour, o.coat (long coat with a collar), o.tie, o.legs, o.shoes, o.wide (Бык), o.armL / o.armR = [x, y] targets in world coords, o.face → head(), o.shades, o.tooth (gold)
function person(x, yf, s, o = {}) { const wd = o.wide || 1, top = o.top || '#3a3a46', sk = (o.face && o.face.skin) || SKIN;
  g.save(); g.translate(x, yf); g.scale(s * wd, s);
  for (const sx of [-1, 1]) { P(R(sx * 42 - 30, -230, 60, 222, 22), o.legs || '#2a3a5a', 6); P(E(sx * 44, -12, 42, 18), o.shoes || '#f4f0e6', 6); }
  if (o.coat) { P(L([[-120, -150], [-118, -400], [-80, -450], [80, -450], [118, -400], [120, -150]]), top); P(L([[-40, -450], [0, -330], [40, -450]]), o.shirt || '#f4f0e6', 5); if (o.tie) line([[0, -440], [0, -330]], 8, o.tie); line([[-40, -450], [-20, -170]], 5); line([[40, -450], [20, -170]], 5); }
  else { P(L([[-112, -180], [-118, -410], [-80, -452], [80, -452], [118, -410], [112, -180]]), top); P(L([[-70, -300], [70, -300], [62, -220], [-62, -220]]), shadeC(top, -.12), 4); if (o.logo) P(E(0, -360, 22, 22), o.logo, 4); }
  g.restore();
  const arm = (sx, tx, ty) => { const ax = x + sx * 114 * s * wd, ay = yf - 420 * s; line([[ax, ay], [tx, ty]], 58 * s * wd, INK); line([[ax, ay], [tx, ty]], 46 * s * wd, top); P(E(tx, ty, 28 * s, 28 * s), sk, 5); };
  arm(-1, ...(o.armL || [x - 130 * s * wd, yf - 230 * s])); arm(1, ...(o.armR || [x + 130 * s * wd, yf - 230 * s]));
  const hx = x, hy = yf - 520 * s; head(hx, hy, s, o.face || {});
  if (o.shades) { const tn = (o.face && o.face.turn) || 0; for (const sx of [-1, 1]) P(E(hx + (sx * 38 + tn * 32) * s, hy - 6 * s, 40 * s, 30 * s), '#0c0c10', 5); line([[hx - 2 * s, hy - 10 * s], [hx + 2 * s, hy - 10 * s]], 6); }
  if (o.tooth) { const m = (o.face && o.face.mouth) || 'flat', ty = hy + (m === 'o' ? 52 : m === 'smile' ? 60 : 64) * s; P(R(hx + 6 * s, ty, 14 * s, 13 * s, 3), '#f2c230', 3); } }
function shadeC(c, k) { const n = parseInt(c.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * (1 + k)))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; }
function heroBack(x, yf, s, o = {}) {   // the hero from behind (we look over his shoulder)
  g.save(); g.translate(x, yf); g.scale(s, s); P(L([[-130, 0], [-128, -410], [-86, -456], [86, -456], [128, -410], [130, 0]]), '#3a3a46'); P(L([[-80, -456], [0, -400], [80, -456]]), '#30303a', 5); g.restore();
  P(E(x, yf - 540 * s, 102 * s, 108 * s), '#1a1410'); P(E(x - 98 * s, yf - 530 * s, 16 * s, 24 * s), SKIN, 6); P(E(x + 98 * s, yf - 530 * s, 16 * s, 24 * s), SKIN, 6);
  if (o.armR) { const ax = x + 116 * s, ay = yf - 420 * s; line([[ax, ay], o.armR], 60 * s, INK); line([[ax, ay], o.armR], 48 * s, '#3a3a46'); P(E(o.armR[0], o.armR[1], 30 * s, 30 * s), SKIN, 5); } }
function girl(x, yf, s, o = {}) {   // Айша, 8: a pink dress, short legs, pigtails
  g.save(); g.translate(x, yf); g.scale(s, s); for (const sx of [-1, 1]) { P(R(sx * 30 - 20, -190, 40, 180, 16), SKIN, 6); P(E(sx * 32, -12, 32, 15), '#e8445a', 6); }
  P(L([[-150, -170], [-90, -420], [90, -420], [150, -170]]), '#e8789a'); P(L([[-60, -420], [0, -380], [60, -420]]), '#fbf8f0', 5); g.restore();
  for (const sx of [-1, 1]) { const ax = x + sx * 96 * s, ay = yf - 390 * s, tx = (o.arm && sx === 1) ? o.arm[0] : x + sx * 130 * s, ty = (o.arm && sx === 1) ? o.arm[1] : yf - 220 * s; line([[ax, ay], [tx, ty]], 44 * s, INK); line([[ax, ay], [tx, ty]], 34 * s, '#e8789a'); P(E(tx, ty, 22 * s, 22 * s), SKIN, 5); }
  head(x, yf - 500 * s, s * 1.05, { girl: true, cute: true, pig: true, hc: '#2a1810', ...(o.face || {}) }); }
// the cast (all fictional)
const HERO = { top: '#3a3a46', legs: '#2a3a5a', logo: '#d8322a' }, HF = { hair: '#1a1410' };
const SHAKAL = { coat: true, top: '#3a2a22', tie: '#141414', shirt: '#1e1e22', legs: '#1a1a1e', shoes: '#1a1a1e', tooth: true }, SHF = { hair: '#141414', scar: true, skin: '#d8a27a', must: '#1a1a1a' };
const BYK = { top: '#4a4a40', legs: '#1e1e24', shoes: '#2a2a2e', wide: 1.3 }, BYF = { bald: true, beard: '#2a1a10', square: true, mean: true, skin: '#c8906a' };
const NEMOY = { coat: true, top: '#141418', tie: '#141418', legs: '#101014', shoes: '#101014', shades: true }, NMF = { hair: '#0a0a0a', skin: '#e0b090' };
// ---------------------------------------------------------------- places (thick outlines like the boxing series)
function wallpaper(col, F = 1300) { g.fillStyle = col; g.fillRect(0, 0, W, F); for (let x = 0; x < W; x += 54) P(R(x, 0, 18, F, 0), 'rgba(255,255,255,.04)', 0); P(R(0, F - 60, W, 60, 0), 'rgba(0,0,0,.2)', 0); line([[0, F - 60], [W, F - 60]], 4, 'rgba(0,0,0,.35)'); }
function floorW(F = 1300, col = '#5a3a26') { P(R(0, F, W, H - F, 0), col, 0); line([[0, F], [W, F]], 6); for (let y = F + 70; y < H; y += 80) line([[0, y], [W, y]], 3, 'rgba(0,0,0,.25)'); }
function nightWindow(wx, wy, w = 300, h = 400) { P(R(wx, wy, w, h, 8), '#0c1430', 8); for (let i = 0; i < 5; i++) { const bx = wx + 12 + i * w / 5, bh = 90 + hash(i * 7) * (h - 160); P(R(bx, wy + h - bh, w / 5 - 14, bh, 0), '#1a2244', 0); for (let k = 0; k < 6; k++) if (hash(i * 13 + k) > .5) P(R(bx + 8 + (k % 2) * 24, wy + h - bh + 16 + Math.floor(k / 2) * 34, 14, 18, 0), '#f0c860', 0); }
  line([[wx + w / 2, wy], [wx + w / 2, wy + h]], 8); line([[wx, wy + h / 2], [wx + w, wy + h / 2]], 8); P(R(wx - 20, wy + h, w + 40, 26, 6), '#d8d0c0', 6); }
function kitchenBg(t) { wallpaper('#3a5a6a'); for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) P(R(i * 92 + (r % 2) * 46 - 40, 820 + r * 92, 88, 88, 4), (i + r) % 2 ? '#dfe8ea' : '#cfdcdf', 3);   // tiles over the counter
  nightWindow(620, 300, 340, 380); P(R(60, 380, 260, 920, 18), '#e8ecef', 7); line([[60, 700], [320, 700]], 6); P(R(280, 470, 16, 140, 6), '#9aa0a8', 4); P(R(280, 760, 16, 180, 6), '#9aa0a8', 4);   // the fridge
  P(R(100, 420, 150, 120, 4), '#fff', 5); for (const [px, c, hh] of [[130, '#2a5ad8', 50], [170, '#e8445a', 36], [210, '#2a2a2a', 56]]) { P(E(px, 462, 11, 11), c, 3); line([[px, 474], [px, 474 + hh * .6]], 5, c); } textC('ПАПА Я', 175, 435, 18, '#e8445a', 900);
  line([[540, 0], [540, 200]], 5); P(L([[450, 280], [630, 280], [590, 200], [490, 200]]), '#e8c050', 6); glowAt(540, 520, 700, 'rgba(255,210,140,.3)'); floorW(1300, '#6a4a32'); }
function hallBg(t, dim = 0) { wallpaper('#4a3a5a'); P(R(80, 360, 200, 260, 8), '#c8b890', 7); P(R(100, 380, 160, 220, 4), '#7a9ab8', 0); P(E(180, 520, 40, 22), '#e8e8f0', 0);   // a mirror
  for (let i = 0; i < 4; i++) { P(E(120 + i * 60, 760, 12, 12), '#2a2a30', 4); } P(L([[110, 772], [150, 772], [170, 1000], [90, 1000]]), '#7a3a2a', 6); P(L([[230, 772], [270, 772], [290, 980], [210, 980]]), '#3a5a7a', 6);   // coats on hooks
  P(R(840, 1160, 200, 140, 8), '#5a3a26', 6); for (const [sx, c] of [[880, '#f4f0e6'], [950, '#2a2a30'], [1000, '#e8445a']]) P(E(sx, 1150, 30, 14), c, 5);   // the shoe rack
  floorW(1300, '#6a4a32'); if (dim) shade(dim); }
function frontDoor(x, y, w, h, open = 0, light = 1) {   // the flat's front door; open 0..1 shows the stairwell
  P(R(x - 24, y - 24, w + 48, h + 24, 6), '#3a2a20', 7);
  if (open > 0) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = '#b8b498'; g.fillRect(x, y, w, h); P(R(x, y, w, h * .14, 0), '#d8d4b8', 0); for (let i = 0; i < 5; i++) line([[x, y + h * .82 + i * 26], [x + w, y + h * .82 + i * 26]], 3, 'rgba(0,0,0,.18)');
    P(R(x + w * .78, y + h * .2, w * .14, h * .5, 6), '#6a7a5a', 5); textC('3', x + w * .85, y + h * .45, 34, '#fff', 900); glowAt(x + w / 2, y + 40, 360, `rgba(255,250,210,${.55 * light})`); g.restore(); }
  const dw = w * (1 - .88 * open); P(R(x, y, dw, h, 4), '#7a4a2a', 7); P(R(x + 18, y + 22, dw - 36, h * .42, 4), '#6a3e22', 4); P(R(x + 18, y + h * .5, dw - 36, h * .46, 4), '#6a3e22', 4);
  if (open < .5) { P(E(x + dw - 44, y + h * .52, 16, 16), '#e8c050', 5); P(E(x + w / 2, y + h * .3, 9, 9), '#9a9aa0', 4); } }
function kidDoor(x, y, w, h) { P(R(x, y, w, h, 4), '#e8d8c0', 7); P(R(x + 40, y + 120, w - 80, 130, 6), '#fff', 5); textC('АЙША', x + w / 2, y + 168, 44, '#e8445a', 900); P(E(x + w / 2 - 40, y + 222, 14, 14), '#e8789a', 3); P(E(x + w / 2 + 40, y + 222, 14, 14), '#2a5ad8', 3);
  for (let i = 0; i < 5; i++) P(L([[x + 60 + i * 50, y + 330], [x + 72 + i * 50, y + 300], [x + 84 + i * 50, y + 330], [x + 72 + i * 50, y + 360]]), ['#e8c040', '#e8445a', '#2a8a5a', '#2a5ad8', '#8a5aa8'][i], 3);   // stickers
  P(E(x + w - 46, y + h * .52, 14, 14), '#c8c8d0', 4); }
function garageExt(t) { skyG('#0a0c1e', '#232a48'); for (let i = 0; i < 25; i++) P(E(hash(i) * W, hash(i * 3) * 500, 2.5, 2.5), 'rgba(255,255,255,.6)', 0);
  P(R(60, 560, 960, 760, 6), '#6a6e78', 8); P(R(60, 560, 960, 60, 0), '#4a4e58', 6); P(R(150, 760, 780, 560, 4), '#9aa0aa', 7); for (let i = 1; i < 13; i++) line([[150, 760 + i * 43], [930, 760 + i * 43]], 4, '#6a707a');
  P(R(230, 640, 620, 100, 14), '#d8322a', 7); textC('АВТОСЕРВИС', 540, 692, 64, '#fff', 900); P(R(490, 1240, 100, 54, 8), '#3a3a40', 6); P(E(540, 1238, 30, 34), null, 8, '#b8b8c0');
  P(R(0, 1320, W, 600, 0), '#2a2a32', 0); line([[0, 1320], [W, 1320]], 6); line([[960, 1320], [960, 520]], 12); P(L([[930, 520], [1010, 520], [990, 560], [950, 560]]), '#3a3a40', 5); glowAt(970, 600, 360, 'rgba(255,200,120,.35)'); }
function garageIn(t) { wallpaper('#5a6470', 1300); P(R(40, 300, 380, 440, 8), '#3a3e46', 7); for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) { const x = 80 + i * 68, y = 340 + r * 100; if ((r + i) % 3 === 0) { line([[x, y], [x, y + 64]], 8, '#d8dce4'); P(E(x, y, 13, 13), null, 7, '#d8dce4'); } else P(R(x - 13, y, 26, 66, 5), ['#d8322a', '#2a5ad8', '#e8b830'][(r + i) % 3], 4); }
  P(R(620, 260, 360, 54, 8), '#3a3e46', 6); glowAt(800, 320, 640, 'rgba(255,240,200,.35)'); P(R(520, 380, 500, 160, 10), '#f4f0e6', 6); textC('ЧЕСТНЫЙ РЕМОНТ', 770, 460, 40, '#2a2a30', 900);
  floorW(1300, '#4a4c52'); P(E(600, 1520, 380, 40), 'rgba(0,0,0,.3)', 0); }
function carSide(x, y, s, hood = 0) { g.save(); g.translate(x, y); g.scale(s, s); P(L([[-400, -40], [-390, -160], [-220, -180], [-130, -300], [190, -300], [290, -180], [400, -160], [410, -40]]), '#c8322a', 8);
  P(L([[-110, -282], [180, -282], [260, -188], [-190, -188]]), '#9ad0f0', 6); line([[40, -282], [40, -188]], 7); P(R(360, -150, 44, 24, 6), '#fff4c0', 4); P(R(-404, -120, 30, 30, 6), '#ff6a5a', 4);
  if (hood) { g.save(); g.translate(290, -180); g.rotate(-hood * .9); P(L([[0, 0], [118, 18], [118, 32], [0, 14]]), '#a82a22', 7); g.restore(); }
  for (const wx of [-250, 250]) { P(E(wx, -30, 80, 80), '#1d1519', 7); P(E(wx, -30, 38, 38), '#b8bcc4', 5); } g.restore(); }
function mugOf(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); P(() => { g.arc(56, 0, 30, -1.3, 1.3); }, null, 20); P(() => { g.arc(56, 0, 30, -1.3, 1.3); }, null, 12, '#fbf8f0'); P(R(-52, -62, 104, 124, 12), '#fbf8f0', 7);
  textC('ЛУЧШИЙ', 0, -20, 21, '#d8322a', 900); textC('ПАПА', 0, 14, 30, '#d8322a', 900); g.restore(); }
function shards(x, y, k) { for (let i = 0; i < 9; i++) { const a = -Math.PI * (.1 + .8 * hash(i * 3)), v = 260 + 300 * hash(i * 7), px = x + Math.cos(a) * v * k * (hash(i) > .5 ? 1 : -1), py = y + Math.sin(a) * v * k + 900 * k * k;
  g.save(); g.translate(px, Math.min(py, y + 40)); g.rotate(i + k * 8); P(L([[-20, -12], [18, -16], [12, 16], [-16, 12]]), '#fbf8f0', 5); g.restore(); } }
function goldGlint(x, y, t, a = 1) { if (a <= 0) return; const k = .6 + .4 * Math.sin(t * 9); g.save(); g.globalAlpha = a; g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(255,220,90,${.9 * k})`; for (const r of [0, Math.PI / 2]) { g.save(); g.translate(x, y); g.rotate(r + t); g.fillRect(-24 * k, -3, 48 * k, 6); g.restore(); } g.restore(); }
function nameTag(txt, x, y, a, col = '#ffd23a') { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate((1 - a) * -40, 0); P(R(x, y, 18, 70, 0), col, 0); g.font = '900 56px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = INK; g.strokeText(txt, x + 36, y + 37); g.fillStyle = '#fff'; g.fillText(txt, x + 36, y + 37); g.restore(); }
function receipt(x, y, s, rot, sig, circ) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); P(R(-250, -330, 500, 660, 8), '#fbf8f0', 8); textC('РАСПИСКА', 0, -260, 48, INK, 900); for (let i = 0; i < 6; i++) P(R(-200, -190 + i * 44, 400 - (i % 3) * 60, 8, 4), '#b8b0a0', 0);
  textC('10 000 000 ₸', 0, 120, 58, '#b8222a', 900); if (sig > 0) { g.save(); g.beginPath(); g.rect(-120, 180, 300 * sig, 120); g.clip(); line([[-100, 260], [-40, 200, 0, 280], [60, 210, 100, 270], [140, 220, 170, 250]], 6, '#1a3aa8'); g.restore(); }
  textC('подпись', 30, 305, 22, '#888', 700); if (circ > 0) { g.save(); g.globalAlpha = circ; P(E(30, 245, 190 * circ, 76 * circ, -.05), null, 9, '#e8243a'); g.restore(); } g.restore(); }
function phoneBig(x, y, w, h, draw) { P(R(x - 22, y - 22, w + 44, h + 44, 60), '#1b1b22', 8); g.save(); g.beginPath(); g.roundRect(x, y, w, h, 40); g.clip(); draw(x, y, w, h); g.restore(); P(R(x + w / 2 - 70, y - 6, 140, 30, 14), '#000', 0); }
// ---------------------------------------------------------------- the frame: the boxing series HUD + the debt counter
const TAG = { hook: '', garage: '3 ДНЯ НАЗАД', kitchen: 'ВЕЧЕР', knock: '02:47', door: '02:47', shakal: '02:47', paper: '02:48', threat: '02:48', mug: '02:49', mute: '02:49', slam: '02:50', note: '03:15', sms: '07:30 · УТРО', service: 'УТРО' };
const CHAP = { hook: '', garage: '01 · ПАПА ПРОПАЛ', kitchen: '01 · ПАПА ПРОПАЛ', knock: '02 · ГОСТИ', door: '02 · ГОСТИ', shakal: '02 · ГОСТИ', paper: '03 · РАСПИСКА', threat: '03 · РАСПИСКА', mug: '04 · ПРЕДУПРЕЖДЕНИЕ', mute: '04 · ПРЕДУПРЕЖДЕНИЕ', slam: '05 · ОТСЧЁТ', note: '05 · ОТСЧЁТ', sms: '06 · РАБОТА', service: '06 · РАБОТА' };
function counter(t, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; P(R(96, 226, 800, 88, 44), 'rgba(16,10,14,.88)', 5, '#e8443c'); g.font = '900 42px Rubik'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#ff4a4a'; g.fillText('ДЕНЬ 1/7', 138, 271);
  g.fillStyle = '#fff'; g.textAlign = 'right'; g.fillText('0 / 10 000 000 ₸', 856, 271); g.restore(); }
function clock(t) { const sh = shotAt(t); if (sh === 'choice') return;
  g.save(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 4; const m = 56, c = 46;
  for (const [x, y, dx, dy] of [[m, 150, 1, 1], [W - m, 150, -1, 1], [m, H - 300, 1, -1], [W - m, H - 300, -1, -1]]) { g.beginPath(); g.moveTo(x, y + dy * c); g.lineTo(x, y); g.lineTo(x + dx * c, y); g.stroke(); }
  g.font = '700 30px Rubik'; g.letterSpacing = '4px'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 6; g.strokeStyle = 'rgba(0,0,0,.6)';
  const Tx = (txt, x, y, al, col) => { g.textAlign = al; g.strokeText(txt, x, y); g.fillStyle = col; g.fillText(txt, x, y); };
  Tx('ДОЛГ · 1', m + 20, 190, 'left', 'rgba(255,255,255,.85)'); Tx(TAG[sh] || '', W - m - 100, 190, 'right', '#ffc83a'); Tx(CHAP[sh] || '', m + 20, H - 340, 'left', 'rgba(255,255,255,.8)'); g.letterSpacing = '0px';
  P(R(m, H - 310, W - 2 * m, 5, 2), 'rgba(255,255,255,.18)', 0); P(R(m, H - 310, (W - 2 * m) * clamp(t / T.choice, 0, 1), 5, 2), '#ff3a3a', 0); g.restore();
  if (t > b0('garage')) counter(t, ss(seg(t, b0('garage'), b0('garage') + .3))); }
// ---------------------------------------------------------------- the choice
function cardA(t, x, y, w, h) { g.save(); g.translate(x, y); g.scale(w / W, h / 1300); garageIn(t); g.restore(); carSide(x + w * .64, y + h * .76, .5, 1);
  person(x + 190, y + h * .78, .44, { ...HERO, armR: [x + 300, y + h * .4], face: { ...HF, mouth: 'flat', brow: .3, look: [1, 0] } }); g.save(); g.translate(x + 300, y + h * .4); g.rotate(-.5); line([[0, 0], [0, -90]], 12, '#d8dce4'); P(E(0, -96, 20, 20), null, 9, '#d8dce4'); g.restore(); }
function cardB(t, x, y, w, h) { g.fillStyle = '#0a0a12'; g.fillRect(x, y, w, h); glowAt(x + w / 2, y + 40, 360, 'rgba(255,190,120,.3)'); P(R(x, y + h * .78, w, h * .22, 0), '#16161c', 0); line([[x + w / 2, y], [x + w / 2, y + 70]], 6);
  person(x + w - 190, y + h * .8, .44, { ...SHAKAL, armL: [x + w / 2 + 30, y + h * .42], face: { ...SHF, mouth: 'smile', brow: -.6, look: [-1, 0] } });
  person(x + 190, y + h * .8, .44, { ...HERO, armR: [x + w / 2 - 30, y + h * .42], face: { ...HF, mouth: 'flat', brow: .8, look: [1, 0] } });
  P(R(x + w / 2 - 70, y + h * .36, 140, 96, 8), '#c8964a', 6); line([[x + w / 2 - 70, y + h * .36 + 48], [x + w / 2 + 70, y + h * .36 + 48]], 6, '#7a5226'); textC('?', x + w / 2, y + h * .36 + 30, 40, '#7a5226', 900); }
function choice2(t) {
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 70px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('КАК ЗАРАБОТАЕШЬ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('КАК ЗАРАБОТАЕШЬ?', W / 2 - 70, 250); g.restore();
  const C = [['А', 'ЧЕСТНО: АВТОСЕРВИС', '#e8443c', cardA], ['Б', 'ГРЯЗНО: ПОСЫЛКА', '#2a7ae8', cardB]];
  C.forEach(([Lt, txt, col, draw], i) => { const t0 = VO10().t + [0, OPTB()][i], uu = eo(seg(t, t0, t0 + .4)); if (uu <= 0) return; const x = 80, y = 320 + i * 600, w = W - 220, h = 570;
    g.save(); g.globalAlpha = uu; g.translate(0, 40 * (1 - uu)); rr(x, y, w, h, 34); g.save(); g.clip(); draw(t, x, y, w, h); g.restore();
    rr(x, y, w, h, 34); g.lineWidth = 9; g.strokeStyle = '#000'; g.stroke(); rr(x, y + h - 130, w, 130, 0); g.save(); g.clip(); g.fillStyle = 'rgba(8,8,14,.85)'; g.fillRect(x, y + h - 130, w, 130); g.restore();
    g.beginPath(); g.arc(x + 80, y + h - 65, 46, 0, TAU); g.fillStyle = col; g.fill(); g.lineWidth = 6; g.strokeStyle = '#000'; g.stroke(); g.font = '900 60px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; const mL = g.measureText(Lt); g.fillText(Lt, x + 80, y + h - 65 + (mL.actualBoundingBoxAscent - mL.actualBoundingBoxDescent) / 2 - (mL.actualBoundingBoxAscent + mL.actualBoundingBoxDescent) / 2 + mL.actualBoundingBoxDescent);
    g.font = '900 38px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(txt, x + 150, y + h - 65); g.textAlign = 'center'; g.restore(); });
  const fk = ss(seg(t, VO10().t + (DURS.v10 ?? 4.5) + .2, VO10().t + (DURS.v10 ?? 4.5) + .7)); g.save(); g.globalAlpha = fk; g.font = '900 46px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000';
  g.strokeText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.fillStyle = '#ffd23a'; g.fillText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.restore();
}
// ---------------------------------------------------------------- «Долг» · серия 1: shots (heads stay above the subtitle line, y < 1240)
function scene(t) {
  const s = shotAt(t), u = clamp(seg(t, b0(s), b1(s)), 0, 1), dt = t - b0(s); g.save();
  switch (s) {
    case 'hook': { hallBg(t, .55); glowAt(540, 900, 700, 'rgba(232,52,62,.28)'); push(540, 1200, lerp(1, 1.04, u));
      person(540, 1640, .95, { ...HERO, face: { ...HF, brow: .9, mouth: 'flat', look: [0, -.4], tremble: t } });
      const n = clamp((t - WT('v1', 8)) / .9, 0, 1); bigText(money(10000000 * eo(n)), 610, 104, '#fff', ss(seg(t, WT('v1', 8) - .1, WT('v1', 8) + .1)));
      stampT('7 ДНЕЙ', 440, 120, '#ff3b4e', WT('v1', 4), t); if (t > WT('v1', 11)) stampT('ИНАЧЕ…', 770, 80, '#ffd23a', WT('v1', 11), t, .04); break; }
    case 'garage': { garageExt(t); const ph = t > WT('v2', 8) - .3; person(300, 1560, .8, { ...HERO, armR: ph ? [380, 1110] : undefined, face: { ...HF, brow: .7, mouth: 'flat', look: [.3, 0] } });
      if (ph) P(R(366, 1060, 34, 80, 8), '#1b1b22', 5);
      const a = ss(seg(t, WT('v2', 8) - .2, WT('v2', 8))); if (a > 0) { g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 160); phoneBig(560, 620, 420, 640, (x, y, w, h) => { g.fillStyle = '#14161e'; g.fillRect(x, y, w, h); P(E(x + w / 2, y + 200, 90, 90), '#3a3f4a', 5); textC('П', x + w / 2, y + 202, 80, '#fff', 900); textC('Папа', x + w / 2, y + 360, 56, '#fff', 900);
        textC('Абонент недоступен', x + w / 2, y + 430, 30, '#ff5a4a', 700); P(E(x + w / 2, y + 550, 54, 54), '#e8443c', 0); }); g.restore(); } break; }
    case 'kitchen': { kitchenBg(t); const lie = t > WT('v3', 6);
      girl(330, 1560, .74, { arm: [440, 1300], face: { mouth: Math.sin(t * 5) > 0 ? 'smile' : 'o', open: .4, look: [.6, .2] } });
      person(770, 1600, .84, { ...HERO, armL: [640, 1290], face: { ...HF, mouth: lie ? 'flat' : 'smile', brow: lie ? .7 : 0, look: [-.8, .2] } });
      P(R(110, 1300, 860, 36, 10), '#8a5a3a', 7); P(R(140, 1336, 800, 300, 0), '#e8e0cc', 6); for (let i = 0; i < 8; i++) P(R(140 + i * 100, 1336, 50, 300, 0), 'rgba(216,50,42,.25)', 0);   // the table with a checked cloth
      for (const px of [440, 640]) { P(E(px, 1296, 80, 18), '#fbf8f0', 5); P(E(px, 1286, 52, 12), '#f4ecd8', 3); for (let i = 0; i < 6; i++) P(E(px - 30 + i * 12, 1282 + (i % 2) * 5, 6, 4), '#e8843a', 0); P(E(px + 18, 1278, 16, 9), '#a8643a', 3); }
      mugOf(860, 1258, .42); break; }
    case 'knock': { hallBg(t, .35); frontDoor(380, 420, 400, 880, 0); glowAt(580, 1300, 300, 'rgba(255,240,200,.45)'); P(R(380, 1294, 400, 8, 0), '#ffe8b0', 0); for (let i = 0; i < 3; i++) P(E(470 + i * 110, 1306, 36, 8), 'rgba(0,0,0,.85)', 0);
      person(880, 1560, .7, { ...HERO, face: { ...HF, brow: .9, mouth: 'o', open: .5, look: [-1, 0], turn: -.4 } });
      for (let i = 0; i < 3; i++) { const at = WT('v4', 1) + i * .32; shakeAt(t, at, 26, .25); stampT('ТУК!', 560 + i * 170, 110, '#fff', at, t, (i - 1) * .12, 220 + (i % 2) * 60); } break; }
    case 'door': { const o = ss(seg(dt, 0, .6)); hallBg(t, .3); frontDoor(330, 360, 500, 940, o, o);
      g.save(); g.beginPath(); g.rect(330, 360, 500, 940); g.clip();   // the three stand on the landing, at the threshold
      person(440, 1300, .6, { ...BYK, face: { ...BYF, brow: -.6, mouth: 'flat' } }); person(730, 1300, .58, { ...NEMOY, face: { ...NMF, mouth: 'flat' } });
      person(585, 1312, .64, { ...SHAKAL, face: { ...SHF, mouth: 'smile', brow: -.5 } }); g.restore();
      if (t > WT('v5', 8)) goldGlint(585 + 13 * .64, 1312 - 520 * .64 + 66 * .64, t, ss(seg(t, WT('v5', 8), WT('v5', 8) + .2)));
      heroBack(170, 2160, 1.1); nameTag('ШАКАЛ', 70, 370, ss(seg(t, WT('v5', 3), WT('v5', 3) + .2))); nameTag('БЫК', 70, 460, ss(seg(t, WT('v5', 12), WT('v5', 12) + .2)), '#c8c8c8'); nameTag('НЕМОЙ', 70, 550, ss(seg(t, WT('v5', 14), WT('v5', 14) + .2)), '#c8c8c8'); break; }
    case 'shakal': case 'paper': { hallBg(t, .3); frontDoor(120, 220, 840, 1500, 1, 1); g.save(); g.beginPath(); g.rect(120, 220, 840, 1500); g.clip();
      if (s === 'shakal') { person(250, 1560, 1.0, { ...BYK, face: { ...BYF, brow: -.6, mouth: 'flat' } }); person(880, 1560, .96, { ...NEMOY, face: { ...NMF, mouth: 'flat', look: [-.5, 0] } }); } g.restore();
      const talk = sayOn(t, 'v6') || sayOn(t, 'v8'), x = s === 'paper' ? 720 : 540, sc = 1.2, yf = 1700;
      person(x, yf, sc, { ...SHAKAL, armL: s === 'paper' ? [330, 1100] : undefined, face: { ...SHF, mouth: talk ? talkM(t, true) : 'smile', brow: -.5, look: s === 'paper' ? [-.6, 0] : [0, .2] } }); goldGlint(x + 13 * sc, yf - 520 * sc + 66 * sc, t, .8);
      if (s === 'paper') receipt(330, 760, .82, -.05, clamp((t - WT('v7', 3)) / .7, 0, 1), ss(seg(t, WT('v7', 4), WT('v7', 4) + .3))); break; }
    case 'threat': { hallBg(t, .3); frontDoor(330, 360, 500, 940, 1, 1);
      person(330, 1700, 1.05, { ...SHAKAL, armR: t > WT('v8', 3) ? [650, 1060] : undefined, face: { ...SHF, mouth: talkM(t, sayOn(t, 'v8')), brow: -.6, look: [1, 0] } }); goldGlint(330 + 13 * 1.05, 1700 - 520 * 1.05 + 66 * 1.05, t, .7);
      person(820, 1660, .92, { ...HERO, face: { ...HF, brow: 1, mouth: 'o', open: .6, look: [-1, 0], tremble: t } }); stampT('7 ДНЕЙ', 470, 110, '#ff3b4e', WT('v8', 0), t); break; }
    case 'mug': { hallBg(t, .3); frontDoor(120, 220, 840, 1500, 1, 1); const at = WT('v9', 5) + .15, k = clamp((t - at) / .6, 0, 1), hold = t < at;
      person(500, 1760, 1.15, { ...BYK, armR: [820, 780], face: { ...BYF, brow: -.7, mouth: k > 0 ? 'smile' : 'flat', look: [.6, -.3] } });
      if (k < 1) mugOf(830, lerp(740, 1720, k * k), .95, k * k * 2.5); else { shakeAt(t, at + .6, 30, .3); shards(830, 1720, clamp((t - at - .6) / .5, 0, 1)); }
      if (t > at + .6) stampT('ДЗЫНЬ!', 1520, 90, '#fff', at + .6, t); break; }
    case 'mute': { hallBg(t, .25); kidDoor(640, 420, 340, 880); glowAt(810, 860, 380, 'rgba(255,40,60,.25)'); push(540, 1000, lerp(1, 1.04, u));
      person(330, 1660, 1.0, { ...NEMOY, face: { ...NMF, mouth: 'flat', look: [1, 0], turn: .3 } }); break; }
    case 'slam': { hallBg(t, .3); const at = WT('v12', 1); g.save(); shakeAt(t, at, 40, .4); frontDoor(330, 360, 500, 940, 0); g.restore(); if (t > at && t < at + .08) { g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(0, 0, W, H); }
      person(540, 1640, .95, { ...HERO, face: { ...HF, brow: .9, mouth: 'flat', look: [0, .2], tremble: t } }); const c = ss(seg(t, WT('v12', 2), WT('v12', 2) + .2));
      if (c > 0) { const left = 7 * 86400 - Math.max(0, t - WT('v12', 2)) * 3600; const d = Math.floor(left / 86400), hh = Math.floor(left / 3600) % 24, mm = Math.floor(left / 60) % 60, sc = Math.floor(left) % 60;
        bigText(`${d}д ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(sc).padStart(2, '0')}`, 560, 110, '#ff3b4e', c); } break; }
    case 'note': { hallBg(t, .3); g.save(); g.translate(540, 420); line([[-150, 60], [0, 0], [150, 60]], 8, '#9a9aa2'); P(E(0, -10, 14, 14), '#9a9aa2', 5);   // the father's jacket on a hanger
      P(L([[-160, 70], [160, 70], [250, 160], [330, 760], [250, 780], [230, 330], [210, 900], [-210, 900], [-230, 330], [-250, 780], [-330, 760], [-250, 160]]), '#4e5e40', 8); P(L([[-60, 70], [0, 260], [60, 70]]), '#3a4630', 5); line([[0, 260], [0, 900]], 5);
      for (let i = 0; i < 4; i++) P(E(-22, 320 + i * 130, 10, 10), '#d8c080', 4); P(R(-190, 560, 150, 130, 10), '#46553a', 6); P(R(40, 560, 150, 130, 10), '#46553a', 6); g.restore();
      const k = ss(seg(dt, .2, 1.0)); hand(lerp(700, 650, k), lerp(1260, 1060, k), 1.0, -.25); if (k > .6 && t < WT('v13', 4)) P(R(620, 960, 90, 60, 4), '#fbf8f0', 4);
      const a = ss(seg(t, WT('v13', 4), WT('v13', 4) + .3)); if (a > 0) { g.save(); g.globalAlpha = a; g.translate(540, 880); g.rotate(.04); g.scale(lerp(.6, 1, a), lerp(.6, 1, a)); P(R(-340, -160, 680, 320, 6), '#fbf4e0', 7); for (let i = 0; i < 4; i++) P(R(-310, -120 + i * 72, 620, 3, 0), '#b8c8e8', 0);
        g.font = 'italic 900 76px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#1a3aa8'; const n = clamp(Math.floor((t - WT('v13', 7)) * 14), 0, 15); g.fillText('Не верь Шакалу'.slice(0, n), 0, 8); g.restore(); } break; }
    case 'sms': { kitchenBg(t); shade(.5); glowAt(540, 820, 600, 'rgba(120,170,255,.3)');
      phoneBig(250, 380, 580, 900, (x, y, w, h) => { g.fillStyle = '#eef0f4'; g.fillRect(x, y, w, h); P(R(x, y, w, 130, 0), '#1e2230', 0); P(E(x + 76, y + 70, 36, 36), '#4a4a54', 0); textC('?', x + 76, y + 72, 40, '#fff', 900); g.font = '700 34px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('Неизвестный номер', x + 130, y + 70);
        [['Есть работа.', 4], ['1 посылка = 300 000 ₸', 6], ['Без вопросов.', 10]].forEach(([m, wi], i) => { const a = ss(seg(t, WT('v14', wi) - .15, WT('v14', wi) + .1)); if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 30); g.font = '900 46px Rubik'; const mw = g.measureText(m).width;
          P(R(x + 24, y + 180 + i * 140, mw + 56, 108, 34), '#fff', 4, '#c8ccd4'); g.fillStyle = i === 1 ? '#c8243a' : '#111'; g.textAlign = 'left'; g.fillText(m, x + 52, y + 234 + i * 140); g.restore(); }); }); break; }
    case 'service': { garageIn(t); carSide(660, 1560, .86, ss(seg(dt, .3, 1.2)));
      person(190, 1640, .86, { ...HERO, armR: [320, 1160], face: { ...HF, mouth: 'flat', brow: .3, look: [1, 0] } }); g.save(); g.translate(320, 1160); g.rotate(-.5 + .2 * Math.sin(t * 6)); line([[0, 0], [0, -100]], 13, '#d8dce4'); P(E(0, -106, 22, 22), null, 10, '#d8dce4'); g.restore();
      const a = ss(seg(t, WT('v15', 10), WT('v15', 10) + .2)); if (a > 0) { bigText('+100 000 ₸ в день', 830, 76, '#3aff8a', a); bigText('до 10 миллионов — 100 дней', 930, 50, '#fff', ss(seg(t, WT('v15', 12), WT('v15', 12) + .2))); } break; }
    case 'choice': { g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H); break; }
  }
  g.restore(); if (s !== 'choice') vignette(.5);
}
function money(n) { return Math.round(n).toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + ' ₸'; }
const CAPY = t => .7;
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: WT('v1', 4), type: 'sting' }); for (let x = WT('v1', 8); x < WT('v1', 8) + .9; x += .06) ev.push({ t: x, type: 'click' });
  ev.push({ t: WT('v2', 8) - .2, type: 'pop' }); ev.push({ t: at('kitchen'), type: 'flicker', d: b1('kitchen') - b0('kitchen') });
  for (let i = 0; i < 3; i++) ev.push({ t: WT('v4', 1) + i * .32, type: 'thud' }); ev.push({ t: at('door', .05), type: 'creak' }); ev.push({ t: at('door', .1), type: 'heart', d: b1('threat') - b0('door') });
  for (const i of [3, 12, 14]) ev.push({ t: WT('v5', i), type: 'pop' }); ev.push({ t: WT('v7', 4), type: 'sting' }); ev.push({ t: WT('v8', 0), type: 'hit' });
  ev.push({ t: WT('v9', 5) + .75, type: 'clang' }); ev.push({ t: at('mute'), type: 'wind', d: b1('mute') - b0('mute') }); ev.push({ t: WT('v12', 1), type: 'thud' }); ev.push({ t: WT('v12', 2), type: 'sting' });
  ev.push({ t: WT('v13', 7), type: 'sting' }); for (const i of [4, 6, 10]) ev.push({ t: WT('v14', i) - .15, type: 'pop' }); ev.push({ t: WT('v15', 10), type: 'pop' });
  return ev;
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
