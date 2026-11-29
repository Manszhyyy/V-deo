// «Путь наверх» · Серия 4 — a flat 2D sports-drama short about a fictional fighter (no real people; organisations named only, no logos).
// The viewers chose А: America. He leaves his old coach, flies to Las Vegas with a backpack and $200, gets dropped on day one by a quiet
// ex-world boxing champion, the new coach takes him to a desert camp (the hottest place on Earth, +50), two of the camp quit in the first week, and two months later he takes the man down. Then a call: No. 12 «Кобра»,
// six weeks later the octagon: a takedown, the back, a rear-naked choke — Кобра taps, his first loss. Then the champion Молот (21–0) steps in: «Через месяц. За пояс». Accept at once or first prove it to everyone?
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';


const EP = { title: 'ПУТЬ НАВЕРХ · СЕРИЯ 4', next: 'Серия 5 — по вашему выбору' };
const BEATS = [['h1', 'hook'], ['v1', 'recap'], ['v2', 'bye'], ['v3', 'flight'], ['v4', 'vegas'], ['v5', 'spar'], ['v6', 'down'], ['v7', 'nobody'], ['v8', 'camp1'], ['v15', 'desert'], ['v16', 'drills', 7.0], ['v17', 'quit'], ['v9', 'payback'], ['v13', 'call'], ['v21', 'walkout'], ['v22', 'sub'], ['v23', 'tap'], ['v24', 'champ'], ['v25', 'molot'], [null, 'stare', 1.8], ['v10', 'choice']];
const CH = [['А', 'Принять вызов сразу', '#ff4a4a'], ['Б', 'Отказаться: сначала доказать всем', '#4ad0ff']];
const RED = { h1: ['пол.'], v1: ['америка.'], v2: ['готов».'], v3: ['200'], v6: ['полу.', 'чемпион'], v7: ['никто.'], v8: ['пустыню».'], v15: ['пятьдесят'], v16: ['борьба.', 'выносливость.', 'ударка.', 'ноги.'], v17: ['остаёшься.'], v9: ['впервые'], v13: ['кобра.'], v21: ['кобра'], v22: ['удушающий.'], v23: ['стучит!', 'тебя.'], v24: ['молот.', '21–0.'], v25: ['пояс.'] };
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

const WT = (id, i) => VO.find(v => v.id === id).t + (WORDS[id]?.[i]?.[1] ?? 0);
const VEND = id => VO.find(v => v.id === id).t + (DURS[id] ?? 2);
const talkM = (t, on) => on && Math.sin(t * 19) > -.1 ? 'o' : 'flat';
const GLOVE = '#d8322a', SHORTS = '#1e2a4a';
// ---------------------------------------------------------------- fighters: bare torso, shorts, gloves; punch = which glove comes at the camera
function fighter(x, yf, s, o = {}) {
  // body types: big (champion), stocky (short and wide), tall (lean); dir = facing ±1 (punches go sideways), else front (punches come at the camera)
  const sk = o.skin || SKIN, bw = o.big ? 1.45 : o.stocky ? 1.42 : o.tall ? .95 : 1, bh = o.big ? 1.1 : o.stocky ? .94 : o.tall ? 1.12 : 1;
  const ph = o.walk, bob = ph != null ? Math.abs(Math.sin(ph)) * 8 : 0, pu = o.punch || 0, side = o.side || 1, dir = o.dir || 0;
  const gp = sx => { const k = sx === side ? pu : 0;
    if (dir) { const lead = sx === dir;
      if (k > 0 && o.style === 'hook') return [lerp(sx * 70 + dir * 40, dir * (170 + 230 * k), k), -470 - 150 * Math.sin(Math.PI * Math.min(1, k * 1.2)) + 40 * k, 1];
      if (k > 0 && o.style === 'upper') return [lerp(sx * 60 + dir * 30, dir * 190, k), lerp(-280, -620, k), 1];
      return [lerp(sx * 70 + dir * 40, dir * (200 + 280 * k), lead ? k : k * .7), lerp(-470, -500, k), 1]; }
    if (o.micHand === sx) return [sx * 30, -330, 1];
    if (o.raise === sx) return [sx * 175, -700, 1];
    if (o.guard === false) return [sx * 120, -230, 1];
    return [lerp(sx * 92, sx * 18, k), lerp(-462, -500, k), 1 + k * 1.7]; };
  const T = () => { g.translate(x, yf - bob * s); g.scale(s * bw, s * bh); };
  g.save(); T();
  for (const sx of [-1, 1]) { const kn = o.knee && sx === (dir || 1) ? o.knee : 0; if (kn) { g.save(); g.translate(sx * 48, -230); g.rotate(-(dir || 1) * 1.7 * kn); P(R(-32, 0, 64, 125, 28), sk, 6); g.translate(0, 115); g.rotate((dir || 1) * 1.9 * kn); P(R(-30, 0, 60, 115, 26), sk, 6); P(E(0, 112, 38, 17), '#1a1a1e', 6); g.restore(); continue; }
    const kk = o.kick && sx === (dir || 1) ? o.kick : 0; if (kk) { g.save(); g.translate(sx * 48, -230); g.rotate(-(dir || 1) * 2.45 * kk); const LL = 225 * (1 + .55 * kk); P(R(-32, 0, 64, LL, 28), sk, 6); P(E(0, LL - 7, 40, 18), '#1a1a1e', 6); g.restore(); } else { P(R(sx * 48 - 32, -230, 64, 225, 28), sk, 6); P(E(sx * 48, -12, 40, 18), '#1a1a1e', 6); } }
  P(L([[-118, -170], [-122, -270], [122, -270], [118, -170], [96, -150], [-96, -150]]), o.shorts || SHORTS); line([[-118, -250], [118, -250]], 6, o.belt || '#e8e4dc');
  P(L([[-96, -260], [-128, -400], [-96, -450], [96, -450], [128, -400], [96, -260]]), sk);
  if (!o.back) { line([[-50, -390], [0, -372, 50, -390]], 4); line([[0, -360], [0, -280]], 3); line([[-36, -330], [36, -330]], 3); line([[-34, -296], [34, -296]], 3); }
  if (o.big) { P(E(-112, -420, 40, 34), sk, 6); P(E(112, -420, 40, 34), sk, 6); }
  if (o.stocky && !o.back) P(E(0, -300, 92, 70), sk, 5);
  if (o.shark) P(L([[-30, -300], [10, -390], [30, -300]]), '#2a3a5a', 5);
  if (o.tattoo) { P(L([[-100, -420], [-70, -380], [-110, -350]]), null, 6, '#2a2a4a'); P(E(80, -390, 22, 22), null, 5, '#2a2a4a'); }
  for (const sx of [-1, 1]) { const [gx, gy] = gp(sx); line([[sx * 118, -420], [sx * 130, -330, gx, gy + 30]], 64, INK); line([[sx * 118, -420], [sx * 130, -330, gx, gy + 30]], 50, sk); if (o.ink) for (let q = .25; q < .9; q += .16) { const ax = lerp(sx * 122, gx, q), ay = lerp(-400, gy + 30, q); P(E(ax, ay, 12, 9), null, 5, '#2a2a4a'); line([[ax - 14, ay + 14], [ax + 14, ay + 18]], 4, '#2a2a4a'); } }
  g.restore();
  if (o.back) { g.save(); g.translate(x, yf - (520 * bh + bob) * s); g.scale(s, s); P(E(-99, 14, 17, 24), sk, 6); P(E(99, 14, 17, 24), sk, 6); P(E(0, 0, 102, 106), o.hair || KIDHAIR); g.restore(); }
  else { head(x, yf - (520 * bh + bob) * s, s, o); if (o.blood) bloodNose(x + (o.turn || 0) * 44 * s, yf - (520 * bh + bob) * s, s, o.blood, 0); if (o.bruise) bruiseAt(x, yf - (520 * bh + bob) * s, s, o.turn || 0, o.bruise); }
  g.save(); T(); const order = dir ? [-dir, dir] : (side > 0 ? [-1, 1] : [1, -1]);
  for (const sx of order) { const [gx, gy, gs] = gp(sx), k = sx === side ? pu : 0;
    if (dir && k > .12) { const a = Math.atan2(gy - (-420), gx - sx * 118); g.save(); g.translate(gx, gy); g.rotate(a);    // a punch: the fist points along the arm, at the opponent
      P(E(0, 0, 64, 48), o.glove || GLOVE, 6); P(E(10, -30, 22, 14, .3), o.glove || GLOVE, 5); line([[-42, -40], [-42, 40]], 7, '#f4f0e6'); line([[-50, -42], [-50, 42]], 5, INK); g.restore(); }
    else { P(E(gx, gy, 50 * gs, 56 * gs), o.glove || GLOVE, 6); line([[gx - 26 * gs, gy + 34 * gs], [gx + 26 * gs, gy + 34 * gs]], 6, '#f4f0e6'); } }
  g.restore();
}
// ---------------------------------------------------------------- places
function basement(t) {
  g.fillStyle = '#5a2e26'; g.fillRect(0, 0, W, H); for (let y = 0; y < 1500; y += 60) for (let x = (y / 60) % 2 ? -60 : 0; x < W; x += 120) P(R(x + 4, y + 4, 112, 52, 4), '#6e3a2e', 2, 'rgba(0,0,0,.35)');
  g.fillStyle = '#4a4a4c'; g.fillRect(0, 1500, W, 420); line([[0, 1500], [W, 1500]], 7);
  P(R(0, 60, W, 46, 0), '#7a7e86', 6); for (let i = 0; i < 4; i++) { const k = ((t * .6 + i / 4) % 1); P(E(260 + i * 210, 112 + k * 1380, 6, 10), 'rgba(160,200,255,.8)', 0); }
  g.font = '900 54px Rubik'; g.fillStyle = 'rgba(240,230,210,.8)'; g.textAlign = 'center'; g.fillText('БОИ ПО ПЯТНИЦАМ', 540, 520);
  const a = Math.sin(t * 1.3) * .18; g.save(); g.translate(540, 106); g.rotate(a); line([[0, 0], [0, 160]], 5); P(E(0, 190, 26, 36), '#fff4c8', 5); glowAt(0, 190, 600, 'rgba(255,230,160,.45)'); g.restore();
  beam([[540 + Math.sin(a) * 190 - 20, 230], [540 + Math.sin(a) * 190 + 20, 230], [540 + a * 900 + 420, 1600], [540 + a * 900 - 420, 1600]], '#fff0c0', .09);
}
function bag(t, x, y, hit) { const a = Math.sin(t * 3) * .05 + hit * .25; g.save(); g.translate(x, y); g.rotate(a); line([[0, -700], [0, -420]], 6); P(R(-110, -430, 220, 620, 70), '#2a2a30', 7); line([[-110, -300], [110, -300]], 5, '#8a2a22'); line([[-110, 80], [110, 80]], 5, '#8a2a22'); g.restore(); }
function arena(t, o = {}) {
  g.fillStyle = '#07080e'; g.fillRect(0, 0, W, H);
  for (let r = 0; r < 6; r++) for (let i = 0; i < 18; i++) { const x = i * 64 + (r % 2) * 32 - 20, y = 560 + r * 70; P(E(x, y, 26, 30), `rgba(${30 + r * 6},${30 + r * 6},${46 + r * 6},1)`, 0); P(R(x - 30, y + 20, 60, 50, 20), `rgba(${30 + r * 6},${30 + r * 6},${46 + r * 6},1)`, 0); if (hash(i * 9 + r) > .8 && Math.sin(t * 9 + i) > .6) P(E(x, y - 10, 5, 5), '#fff', 0); }
  const oc = [], cx = 540, cy = 1380; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + Math.PI / 8; oc.push([cx + Math.cos(a) * 520, cy + Math.sin(a) * 260]); }
  P(L(oc), '#d8d8dc', 0); P(E(cx, cy, 200, 100), 'rgba(200,40,40,.25)', 0); line([...oc, oc[0]], 7);
  for (const [px, py] of oc) { line([[px, py], [px, py - 300]], 8, '#1a1a1e'); }
  g.save(); g.strokeStyle = 'rgba(40,40,46,.6)'; g.lineWidth = 2; for (let k = 0; k < 8; k++) { const [a1, b1] = oc[k], [a2, b2] = oc[(k + 1) % 8]; for (let j = 0; j < 9; j++) { g.beginPath(); g.moveTo(a1, b1 - j * 33); g.lineTo(a2, b2 - j * 33); g.stroke(); } } g.restore();
  for (const [x, ph] of [[200, 0], [540, 2], [880, 4]]) { const sw = Math.sin(t * 1.1 + ph) * 160; beam([[x - 20, 0], [x + 20, 0], [cx + sw + 160, cy], [cx + sw - 160, cy]], '#dce6ff', .14); P(E(x, 30, 40, 22), '#f4f6ff', 4); }
  o.people && o.people();
  if (o.screen) { P(R(190, 140, 700, 300, 10), '#0c0e18', 8); o.screen(); }
}
function posterChamp(t, k) {
  g.fillStyle = '#100a0a'; g.fillRect(0, 0, W, H); glowAt(540, 900, 900, 'rgba(255,60,40,.45)');
  fighter(540, 1900, 1.55, { big: true, bald: true, beard: '#3a2a20', tattoo: true, skin: '#d8a888', brow: -.9, look: [0, .2], mouth: 'flat', pupil: .7 });
  g.save(); g.globalAlpha = k; g.font = '900 210px Rubik'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 22; g.strokeStyle = '#000'; g.strokeText('МОЛОТ', 540, 420); g.fillStyle = '#ff3b2b'; g.fillText('МОЛОТ', 540, 420);
  g.font = '900 60px Rubik'; g.lineWidth = 12; g.strokeText('ЧЕМПИОН · 21–0', 540, 540); g.fillStyle = '#fff'; g.fillText('ЧЕМПИОН · 21–0', 540, 540); g.restore();
}
// ---------------------------------------------------------------- people of episode 1
const BULL = { tall: true, skin: '#f2b8a0', bald: true, beard: '#d88a4a', square: true, mean: true, pupil: .8, shorts: '#3a7a3a', glove: '#2a5ad8', brow: .1 };
const ME = { mole: true }, AKULA = { tall: true, skin: '#a86a48', mohawk: '#141418', mean: true, scar: true, shorts: '#b8322a', shark: true, pupil: .7 };
const BUM = { skin: '#e8c0a0', hair: '#2a1a14', shorts: '#5a3a8a', glove: '#2a5ad8', mean: true, brow: -.3 };
function scout(x, yf, s, o = {}) {
  g.save(); g.translate(x, yf); g.scale(s, s);
  for (const sx of [-1, 1]) { P(R(sx * 42 - 28, -230, 56, 222, 20), '#22242c', 6); P(E(sx * 44, -12, 40, 16), '#0c0c0e', 6); }
  P(L([[-120, -150], [-118, -400], [-80, -450], [80, -450], [118, -400], [120, -150]]), o.coat || '#6a5a48'); P(L([[-40, -450], [0, -330], [40, -450]]), '#f4f0e6', 5); line([[0, -440], [0, -330]], 8, o.tie || '#8a1a1a');
  line([[-40, -450], [-20, -200]], 5); line([[40, -450], [20, -200]], 5);
  for (const sx of [-1, 1]) { P(R(sx * 120 - 26, -430, 52, 210, 24), o.coat || '#6a5a48', 6); P(E(sx * 120, -212, 22, 22), SKIN, 5); }
  g.restore(); head(x, yf - 520 * s, s, { hair: o.hair || '#9a9a9a', bald: o.bald, glasses: o.glasses !== false, mouth: o.mouth || 'smile', look: o.look || [0, 0], blink: o.blink || 0, brow: .1, open: .5 });
}
function vegas(t) {
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#120a2a'); gr.addColorStop(1, '#3a1a4a'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) P(E(hash(i) * W, hash(i * 3) * 700, 3, 3), 'rgba(255,255,255,.7)', 0);
  const B = [[0, 900, 160], [150, 700, 140], [280, 520, 120], [390, 760, 150], [530, 420, 130], [650, 640, 160], [800, 560, 120], [910, 820, 170]];
  for (const [x, y, w] of B) { P(R(x, y, w, 1400 - y), '#1c1430', 5); for (let yy = y + 30; yy < 1380; yy += 50) for (let xx = x + 16; xx < x + w - 16; xx += 30) if (hash(xx * 7 + yy) > .45) P(R(xx, yy, 12, 20), Math.sin(t * 3 + xx) > .8 ? '#fff6c0' : '#e8c060', 0); }
  const neon = [['#ff3ab0', 300, 470, 'CASINO'], ['#3ae0ff', 720, 380, 'VEGAS'], ['#ffd23a', 520, 1000, '★★★']];
  for (const [c, x, y, txt] of neon) { const on = Math.sin(t * 6 + x) > -.6; g.save(); g.font = '900 64px Rubik'; g.textAlign = 'center'; g.shadowColor = c; g.shadowBlur = on ? 40 : 0; g.fillStyle = on ? c : '#4a3a5a'; g.fillText(txt, x, y); g.restore(); }
  g.fillStyle = '#0c0a14'; g.fillRect(0, 1400, W, 520); for (let i = 0; i < 12; i++) { const k = (t * .4 + i / 12) % 1; P(E(lerp(-100, 1180, k), 1560 + (i % 3) * 60, 18, 8), i % 2 ? '#fff6c0' : '#ff4a3a', 0); }
}
function tally(t, n) { for (let i = 0; i < n; i++) { const grp = Math.floor(i / 5), k = i % 5, x = 160 + grp * 300 + k * 40, y = 640; if (k === 4) line([[x - 170, y + 120], [x - 10, y - 10]], 10, '#f4f0e6'); else line([[x, y - 20], [x + 6, y + 140]], 10, '#f4f0e6'); } }
// ---------------------------------------------------------------- inside the cage
function cage(t, people, o = {}) {
  g.fillStyle = '#07080e'; g.fillRect(0, 0, W, H);
  for (let r = 0; r < 7; r++) for (let i = 0; i < 18; i++) { const x = i * 64 + (r % 2) * 32 - 20, y = 360 + r * 66; P(E(x, y, 24, 28), `rgba(${30 + r * 6},${30 + r * 6},${46 + r * 6},1)`, 0); if (hash(i * 9 + r) > .82 && Math.sin(t * 9 + i) > .6) P(E(x, y - 8, 5, 5), '#fff', 0); }
  for (const [x, ph] of [[200, 0], [540, 2], [880, 4]]) { const sw = Math.sin(t * 1.1 + ph) * 120; beam([[x - 20, 0], [x + 20, 0], [540 + sw + 220, 1500], [540 + sw - 220, 1500]], '#dce6ff', .12); }
  P(R(0, 820, W, 380), 'rgba(20,20,26,.35)', 0); g.save(); g.strokeStyle = 'rgba(160,165,175,.45)'; g.lineWidth = 2; for (let x = -400; x < W + 400; x += 34) { g.beginPath(); g.moveTo(x, 820); g.lineTo(x + 380, 1200); g.stroke(); g.beginPath(); g.moveTo(x + 380, 820); g.lineTo(x, 1200); g.stroke(); } g.restore();
  for (const x of [60, 380, 700, 1020]) P(R(x - 14, 800, 28, 420), '#1a1a20', 5); P(R(0, 1190, W, 30), '#1a1a20', 5); P(R(0, 790, W, 22), '#1a1a20', 5);
  P(L([[0, 1220], [W, 1220], [W, H], [0, H]]), '#e4e4e8', 0); P(E(540, 1600, 300, 110), null, 10, 'rgba(200,40,40,.35)'); textC('★', 540, 1600, 90, 'rgba(200,40,40,.35)', 900);
  people && people();
  g.save(); g.strokeStyle = 'rgba(20,20,26,.28)'; g.lineWidth = 4; for (let x = -1200; x < W + 1200; x += 70) { g.beginPath(); g.moveTo(x, 1300); g.lineTo(x + 640, H); g.stroke(); g.beginPath(); g.moveTo(x + 640, 1300); g.lineTo(x, H); g.stroke(); } g.restore();
  if (!o.noBar) { P(R(-10, 1280, W + 20, 34), '#14141a', 5); P(R(-20, 1180, 70, 760), '#14141a', 5); P(R(W - 50, 1180, 70, 760), '#14141a', 5); }
}
function stars(t, x, y, r, n) { for (let i = 0; i < n; i++) { const a = t * 2.5 + i / n * TAU; textC('★', x + Math.cos(a) * r, y + Math.sin(a) * r * .35, 70, '#ffd23a', 900); } }
// the exchange: you land three, he walks through them and answers once; then you again
function fightPose(dt) {
  const beats = [[.3, 'me', -1], [1.0, 'me', 1], [1.7, 'me', -1], [2.4, 'him', 1], [3.0, 'me', 1]]; let me = 0, him = 0, meSide = 1, himSide = 1, meHit = 0, himHit = 0, shake = 0;
  for (const [at, who, side] of beats) { const k = dt - at; if (k > 0 && k < .4) { const v = Math.sin(k / .4 * Math.PI), h = k > .15 ? Math.sin((k - .15) / .25 * Math.PI) : 0;
    if (who === 'me') { me = v; meSide = side; himHit = Math.max(himHit, h); } else { him = v; himSide = side; meHit = Math.max(meHit, h); } if (v > .85) shake = 1; } }
  return { me: { punch: me, side: meSide }, him: { punch: him, side: himSide }, meHit, himHit, shake, himX: lerp(800, 730, clamp(dt / 3.5, 0, 1)), meX: lerp(300, 340, clamp(dt / 3.5, 0, 1)) };
}
const BLOOD = '#c0141c';
function bruiseAt(hx, hy, s, turn, a) {   // a black eye and a taped cut over the brow
  const ex = hx + (38 * (1 - .2 * Math.abs(turn)) + turn * 32) * s, ey = hy - 6 * s; g.save(); g.globalAlpha = a;
  P(E(ex, ey, 50 * s, 46 * s), null, 14 * s, 'rgba(110,40,120,.55)'); P(E(ex + 4 * s, ey + 30 * s, 30 * s, 10 * s), 'rgba(110,40,120,.35)', 0);
  line([[ex - 34 * s, ey - 62 * s], [ex + 14 * s, ey - 50 * s]], 6 * s, BLOOD); line([[ex - 20 * s, ey - 72 * s], [ex - 6 * s, ey - 42 * s]], 9 * s, 'rgba(244,240,230,.9)'); line([[ex + 2 * s, ey - 70 * s], [ex + 12 * s, ey - 44 * s]], 9 * s, 'rgba(244,240,230,.9)');
  g.restore(); }
function bloodNose(x, hy, s, a, t) {   // a cartoon nosebleed: a trickle from the nose to the chin, a drop at the end
  const y0 = hy + 34 * s, L = (18 + 46 * a) * s; g.save(); g.lineCap = 'round';
  for (const dx of [-7, 7]) { g.strokeStyle = BLOOD; g.lineWidth = 7 * s; g.beginPath(); g.moveTo(x + dx * s, y0); g.quadraticCurveTo(x + dx * s * 1.4, y0 + L * .6, x + dx * s * 1.1, y0 + L); g.stroke(); }
  P(E(x + 8 * s, y0 + L + 6 * s, 7 * s, 9 * s), BLOOD, 0); g.restore();
}
function splash(cx, cy, k, n = 9) {   // drops flying out from the face after a hard hit (k: seconds since the impact)
  if (k <= 0 || k > 1.2) return; for (let i = 0; i < n; i++) { const a = -.9 + hash(i * 13) * 1.3, v = 420 + hash(i * 7) * 520, r = 6 + hash(i * 3) * 9;
    const x = cx + Math.cos(a) * v * k, y = cy + Math.sin(a) * v * k + 900 * k * k; if (y < 1880) P(E(x, y, r, r * 1.2), BLOOD, 0); }
}
function puddle(spots, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; for (const [x, y, r] of spots) P(E(x, y, r * 1.6, r * .55), '#9a1016', 0); g.restore(); }
function duo(t, p, opp = BULL) {
  const yf = 1860, bobA = Math.sin(t * 6) * 6, bobB = Math.sin(t * 6 + 1.5) * 6, fall = p.fall || 0;
  g.save(); g.translate(p.himX, yf); g.rotate(.12 * (p.himHit || 0) + fall * 1.0); g.translate(-p.himX, -yf);
  fighter(p.himX + fall * 60, yf + bobB * (1 - fall), 1.12, { ...opp, dir: -1, punch: p.him.punch, side: p.him.side === 1 ? -1 : 1, turn: -.7, look: [-.8, 0], mouth: fall > .3 ? 'o' : opp.mouth || 'smile', closed: fall > .3, blood: p.himBlood || 0 }); g.restore();
  const st = p.stun ? 1 : 0, sway = st ? Math.sin(t * 2.4) * .1 : 0; g.save(); g.translate(p.meX, yf); g.rotate(-.18 * (p.meHit || 0) + sway); g.translate(-p.meX, -yf);
  fighter(p.meX, yf + bobA - (p.me.jump || 0) * 160, 1.12, { ...ME, dir: 1, punch: p.me.punch, side: p.me.side, kick: p.me.kick || 0, knee: p.me.knee || 0, style: p.me.style, turn: .7, look: [.8, 0], brow: st ? .8 : -.4, mouth: st ? 'o' : 'flat', closed: st && Math.sin(t * 3) > .6, pupil: st ? .45 : 1, blood: p.meBlood || 0, bruise: p.meBruise || 0 }); g.restore();
  if (st) stars(t, p.meX, yf - 640, 120, 5);
}
// the basement ring: people all round, arms up
function crowdRow(t, y, n, sc, col, arms) { for (let i = 0; i < n; i++) { const x = (i + .5) * W / n + Math.sin(i * 3.1) * 20, b = Math.sin(t * 6 + i * 1.7) * 6 * sc; P(E(x, y + b, 46 * sc, 52 * sc), col, 0); P(R(x - 64 * sc, y + 40 * sc + b, 128 * sc, 260 * sc, 50 * sc), col, 0);
  if (arms && Math.sin(t * 5 + i * 2.3) > .2) { line([[x - 50 * sc, y + 60 * sc + b], [x - 80 * sc, y - 70 * sc + b]], 26 * sc, col); line([[x + 50 * sc, y + 60 * sc + b], [x + 86 * sc, y - 60 * sc + b]], 26 * sc, col); } } }
function pitRing(t, people, arms) {
  basement(t); crowdRow(t, 1180, 8, 1.0, '#2a1c1e', arms); P(L([[0, 1400], [W, 1400], [W, H], [0, H]]), '#4a4a4c', 0); P(E(540, 1700, 460, 140), 'rgba(0,0,0,.18)', 0);
  people && people(); crowdRow(t, 1960, 6, 1.5, '#120c0e', arms);
}
// ---------------------------------------------------------------- episode 2 pieces
const PRES = { coat: '#17181f', hair: '#3a3a3a', glasses: false };
function boss(x, yf, s, o = {}) { scout(x, yf, s, { ...o, coat: '#17181f', hair: '#8a8a8e', bald: true, glasses: false, tie: '#b8322a' }); const hy = yf - 520 * s; g.save(); g.translate(x, hy); g.scale(s, s); P(L([[-42, 50], [0, 38, 42, 50], [0, 60, -42, 50]]), '#6a6a6e', 5); line([[-70, 18], [-50, 24]], 4); line([[70, 18], [50, 24]], 4); line([[-20, -66], [20, -66]], 3, 'rgba(0,0,0,.35)'); g.restore(); }
function referee(x, yf, s, armUp) {
  g.save(); g.translate(x, yf); g.scale(s, s);
  for (const sx of [-1, 1]) { P(R(sx * 42 - 28, -230, 56, 222, 20), '#22242c', 6); P(E(sx * 44, -12, 40, 16), '#0c0c0e', 6); }
  P(L([[-110, -200], [-114, -400], [-80, -450], [80, -450], [114, -400], [110, -200]]), '#1a1a1e'); P(L([[-24, -450], [0, -420], [24, -450]]), '#f4f0e6', 4); P(L([[-20, -440], [20, -440], [0, -426]]), '#b8322a', 3);
  line([[-110, -430], [-130, -230]], 52, INK); line([[-110, -430], [-130, -230]], 40, '#1a1a1e'); if (!armUp) { line([[110, -430], [130, -230]], 52, INK); line([[110, -430], [130, -230]], 40, '#1a1a1e'); }
  g.restore(); head(x, yf - 520 * s, s, { hair: '#5a5a5a', bald: true, must: '#6a6a6a', mouth: 'flat', look: [0, 0] });
}
function lockers(t) {
  g.fillStyle = '#3a4656'; g.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) { P(R(20 + i * 178, 300, 170, 1000, 6), '#5a6a7e', 6); for (let k = 0; k < 4; k++) line([[60 + i * 178, 360 + k * 18], [150 + i * 178, 360 + k * 18]], 4, 'rgba(0,0,0,.35)'); P(R(150 + i * 178, 800, 12, 60, 4), '#c8c8cc', 3); }
  g.fillStyle = '#2a2e36'; g.fillRect(0, 1300, W, 620); line([[0, 1300], [W, 1300]], 7); P(R(80, 1500, 920, 50, 10), '#8a6a4a'); P(R(120, 1550, 30, 200), '#4a3a2a'); P(R(930, 1550, 30, 200), '#4a3a2a');
  P(E(540, 160, 90, 30), '#f4f6ff', 5); glowAt(540, 180, 700, 'rgba(240,244,255,.4)');
}
function contract(x, y, s, rot, k) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.globalAlpha = k; P(R(-260, -170, 520, 340, 12), '#f8f4e8', 6); textC('UFC', 0, -100, 70, '#b8322a', 900); textC('КОНТРАКТ БОЙЦА', 0, -20, 40, INK, 900); line([[-200, 80], [200, 80]], 3); textC('подпись', 140, 110, 22, '#8a8a8a', 700); g.restore(); }
// the takedown: you change levels and drive through; he goes over backwards
function shootPair(t, k, OPP = BULL) {
  const yf = 1860, hx = 730, mx = lerp(330, 600, ss(seg(k, .2, .7))), dip = ss(seg(k, .1, .45)), fall = ss(seg(k, .45, .9));
  g.save(); g.translate(hx, yf); g.rotate(fall * 1.45); g.translate(-hx, -yf); fighter(hx + fall * 120, yf, 1.12, { ...OPP, dir: -1, turn: -.7, look: [-.8, 0], mouth: fall > .3 ? 'o' : 'smile', open: .8 }); g.restore();
  g.save(); g.translate(mx, yf); g.rotate(dip * .75 + fall * .5); g.translate(-mx, -yf); fighter(mx, yf + dip * 120 + fall * 160, 1.12, { ...ME, dir: 1, punch: dip * .4, side: 1, turn: .7, look: [.8, .2], brow: -.6, mouth: 'flat' }); g.restore();
}
function backTake(x, y, s, c, t, OPP = BULL) {   // a rear-naked choke seen from the front: him in front, you behind him, your arm across his throat
  const bare = SKIN; kid(x - 120 * s, y - 70 * s, s, { ...ME, hood: bare, neck: bare, look: [.4, .3], brow: -.7, mouth: 'flat', turn: .3 });
  kid(x + 20 * s, y + 40 * s, s * 1.05, { ...OPP, bare: true, hood: c > .5 ? OPP.choke || '#f09a8a' : OPP.skin, neck: c > .5 ? OPP.choke || '#e08a7a' : OPP.skin, skin: c > .5 ? OPP.choke || '#f09a8a' : OPP.skin, closed: c > .6, mouth: 'o', open: .5 + .5 * c, brow: .9, look: [0, 0] });
  const ny = y + 150 * s; line([[x - 300 * s, ny - 40 * s], [x - 40 * s, ny + 20 * s, x + 200 * s, ny - 10 * s]], 80 * s, INK); line([[x - 300 * s, ny - 40 * s], [x - 40 * s, ny + 20 * s, x + 200 * s, ny - 10 * s]], 64 * s, SKIN);
  P(E(x + 220 * s, ny - 20 * s, 44 * s, 40 * s), GLOVE, 6); line([[x - 150 * s, y - 250 * s], [x + 60 * s, y - 90 * s]], 70 * s, INK); line([[x - 150 * s, y - 250 * s], [x + 60 * s, y - 90 * s]], 56 * s, SKIN);
}
function groundBack(t, choke) {   // on the mat: him on his side, you behind with the arm round his neck
  const y = 1700; g.save(); g.translate(600, y); g.rotate(-1.45); fighter(0, 0, 1.0, { ...BULL, dir: 1, turn: .6, mouth: choke > .4 ? 'o' : 'flat', open: .9, closed: choke > .6, skin: choke > .5 ? '#f09a8a' : BULL.skin }); g.restore();
  g.save(); g.translate(560, y + 70); g.rotate(-1.45); fighter(0, 0, 1.0, { ...ME, dir: 1, turn: .6, brow: -.7, mouth: 'flat', look: [.6, 0] }); g.restore();
  line([[420, 1250], [300 + 60 * choke, 1300]], 70, INK); line([[420, 1250], [300 + 60 * choke, 1300]], 56, SKIN);
}
// ---------------------------------------------------------------- people and pieces (shared with episode 3)
const SCORP = { skin: '#c89070', hair: '#141414', beard: '#2a1a14', tattoo: true, shorts: '#6a2a8a', glove: '#1a1a1e', mean: true, brow: -.3, pupil: .8 };
const PARTNER = { skin: '#e8c0a0', hair: '#7a4a2a', shorts: '#3a6a3a', glove: '#2a5ad8', brow: 0 };
const VIKING = { big: true, skin: '#f0c8a8', hair: '#c8642a', beard: '#c8642a', shorts: '#2a2a2e', glove: '#1a1a1e', mean: true, brow: -.2, pupil: .8 };
const KOBRA = { choke: '#a0503e', tall: true, skin: '#8a5434', bald: true, scar: true, shorts: '#2a8a5a', glove: '#2a2a2e', mean: true, pupil: .7 };
const TANK = { stocky: true, skin: '#e8b890', hair: '#1a1a1a', must: '#1a1a1a', shorts: '#d8a020', glove: '#2a5ad8', mean: true, brow: -.2 };
const MOLOT = { big: true, bald: true, beard: '#3a2a20', tattoo: true, skin: '#d8a888', shorts: '#111116', glove: '#111116', brow: -.9, pupil: .7 };
function belt(x, y, s, rot = 0) {   // the champion's belt: a black strap, a big gold plate with a red star
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  P(R(-330, -60, 660, 120, 30), '#1a1416', 7); for (const sx of [-1, 1]) { P(R(sx * 230 - 50, -50, 100, 100, 16), '#e0b030', 6); P(E(sx * 230, 0, 22, 22), '#b8322a', 4); }
  glowAt(0, 0, 260, 'rgba(255,210,80,.35)', .8); P(E(0, 0, 150, 120), '#e8b830', 8); P(E(0, 0, 112, 88), '#f6d870', 5); textC('★', 0, 6, 120, '#b8322a', 900);
  g.restore();
}
function bigLabel(txt, sub, a, col = '#ffd23a', y = 520) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
  g.font = '900 150px Rubik'; g.lineWidth = 20; g.strokeStyle = '#000'; g.strokeText(txt, 540, y); g.fillStyle = col; g.fillText(txt, 540, y);
  if (sub) { g.font = '900 58px Rubik'; g.lineWidth = 12; g.strokeText(sub, 540, y + 110); g.fillStyle = '#fff'; g.fillText(sub, 540, y + 110); } g.restore(); }
// an exchange of punches: beats [time, who, side]
function exchange(dt, beats) {
  let me = 0, him = 0, meSide = 1, himSide = 1, meHit = 0, himHit = 0, shake = 0;
  for (const [at, who, side] of beats) { const k = dt - at; if (k > 0 && k < .4) { const v = Math.sin(k / .4 * Math.PI), h = k > .15 ? Math.sin((k - .15) / .25 * Math.PI) : 0;
    if (who === 'me') { me = v; meSide = side; himHit = Math.max(himHit, h); } else { him = v; himSide = side; meHit = Math.max(meHit, h); } if (v > .85) shake = 1; } }
  return { me: { punch: me, side: meSide }, him: { punch: him, side: himSide }, meHit, himHit, shake, himX: 740, meX: 330 };
}
// a finish timed so that the strike lands at tImp: step in, the strike, the impact (flash and burst), the fall
function finishAt(t, tImp, opp, kind, extra = {}) {
  const k = clamp(.49 + (t - tImp) / 2.1, 0, 1), st = ss(seg(k, .15, .45)), imp = k > .44 && k < .54, fall = ss(seg(k, .48, .8)), sr = st * (1 - ss(seg(k, .55, .75)));
  const me = kind === 'kick' ? { kick: sr } : kind === 'knee' ? { knee: sr, jump: sr * 1.3 } : { punch: sr, side: 1, style: kind === 'straight' ? undefined : kind };
  const zoom = 1.08 + .2 * ss(seg(k, .3, .45)) * (1 - ss(seg(k, .7, .9))), step = sr * (kind === 'kick' ? 150 : 110);
  push(560, 1360, zoom, (imp ? 14 : 0) * Math.sin(t * 70), 0);
  cage(t, () => { puddle([[860, 1840, 14], [905, 1856, 9], [950, 1836, 6]], extra.blood ? ss(seg(k, .75, .85)) : 0); duo(t, { me, him: { punch: 0 }, himHit: st > .8 ? 1 : 0, fall, himX: 740, meX: 330 + step, ...extra }, opp);
    if (extra.blood) splash(700, 1300, t - tImp);
    if (imp) { const ix = 650, iy = 1230; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; line([[ix + Math.cos(a) * 60, iy + Math.sin(a) * 60], [ix + Math.cos(a) * 150, iy + Math.sin(a) * 150]], 10, '#ffd23a'); } } }, { noBar: true });
  if (imp) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(0, 0, W, H); }
  g.setTransform(1, 0, 0, 1, 0, 0); return k;
}
function coach(x, yf, s, o = {}) {   // the old coach: a blue tracksuit, a red cap, a grey moustache; pads = [[x, y], [x, y]] in world coordinates
  g.save(); g.translate(x, yf); g.scale(s, s);
  const SU = o.suit || '#2a3a7a', LG = o.legs || '#24305a';
  for (const sx of [-1, 1]) { P(R(sx * 42 - 30, -230, 60, 222, 22), LG, 6); line([[sx * 42 + sx * 22, -220], [sx * 42 + sx * 22, -20]], 5, '#f4f0e6'); P(E(sx * 44, -12, 42, 18), '#f4f0e6', 6); }
  P(L([[-118, -170], [-122, -410], [-84, -452], [84, -452], [122, -410], [118, -170]]), SU); line([[0, -450], [0, -170]], 5, '#c8c8cc'); line([[-118, -400], [-112, -180]], 6, '#f4f0e6'); line([[118, -400], [112, -180]], 6, '#f4f0e6');
  if (o.whistle) { line([[-30, -450], [0, -380], [30, -450]], 3, '#c8c8cc'); P(R(-14, -392, 28, 18, 6), '#c8c8cc', 3); }
  g.restore();
  const arm = (sx, tx, ty) => { const ax = x + sx * 118 * s, ay = yf - 420 * s; line([[ax, ay], [tx, ty]], 58 * s, INK); line([[ax, ay], [tx, ty]], 46 * s, SU); };
  if (o.pads) { o.pads.forEach(([px, py], i) => arm(i ? 1 : -1, px, py)); }
  else if (o.cheer) { const j = Math.abs(Math.sin(o.cheer * 7)) * 40 * s; for (const sx of [-1, 1]) { arm(sx, x + sx * 150 * s, yf - 760 * s - j); P(E(x + sx * 150 * s, yf - 760 * s - j, 28 * s, 28 * s), SKIN, 5); } }
  else if (o.shake) { arm(-1, x - 130 * s, yf - 230 * s); arm(1, o.shake[0], o.shake[1]); P(E(o.shake[0], o.shake[1], 30 * s, 30 * s), SKIN, 5); }
  else if (o.point) { arm(-1, x - 250 * s, yf - 600 * s); arm(1, x + 130 * s, yf - 230 * s); P(E(x - 250 * s, yf - 600 * s, 26 * s, 26 * s), SKIN, 5); }
  else { arm(-1, x - 130 * s, yf - 230 * s); arm(1, x + 130 * s, yf - 230 * s); }
  head(x, yf - 520 * s, s, { hair: '#8a8a8a', must: '#a8a8a8', cap: '#b8322a', ...(o.head || {}), mouth: o.mouth || 'flat', look: o.look || [0, 0], turn: o.turn || 0, brow: o.brow ?? .1, open: o.open });
  if (o.pads) o.pads.forEach(([px, py]) => { P(E(px, py, 58 * s, 66 * s), '#b8322a', 6); P(E(px, py, 30 * s, 34 * s), null, 5, '#f4f0e6'); });
}
function gym(t, o = {}) {
  g.fillStyle = o.wall || '#4a5466'; g.fillRect(0, 0, W, H); for (let i = 0; i < 3; i++) { P(R(120 + i * 320, 260, 200, 300, 6), '#b8c8e0', 6); glowAt(220 + i * 320, 410, 260, 'rgba(255,240,210,.35)'); }
  for (const x of [80, 1000]) { line([[x, 0], [x, 560]], 5); P(R(x - 60, 560, 120, 380, 46), '#2a2a30', 6); }
  g.fillStyle = o.mat || '#2a3a6a'; g.fillRect(0, 1350, W, 570); line([[0, 1350], [W, 1350]], 7); P(R(0, 1350, W, 24), '#b8322a', 0);
  g.font = '900 54px Rubik'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,255,255,.18)'; g.fillText(o.motto || 'НЕТ БОЛИ — НЕТ ПОБЕДЫ', 540, 1240);
}
function runner(x, yf, s, ph) {   // running, seen from the side (facing right): bent knees and elbows, a forward lean, opposite arm and leg
  const bob = Math.abs(Math.sin(ph)) * 18; g.save(); g.translate(x, yf - bob * s); g.scale(s, s); g.translate(0, -230); g.rotate(.14); g.translate(0, 230);
  const leg = (p, back) => { const th = -.75 * Math.sin(p), kn = .25 + 1.15 * Math.max(0, Math.cos(p)), col = back ? '#d8a888' : SKIN;
    g.save(); g.translate(0, -235); g.rotate(th); P(R(-30, 0, 60, 128, 26), col, 6); P(R(-38, -12, 76, 80, 22), back ? '#18223c' : '#1e2a4a', 6);
    g.translate(0, 120); g.rotate(kn); P(R(-26, 0, 52, 122, 22), col, 6); P(L([[-24, 104], [48, 106], [52, 130], [-26, 130]]), back ? '#c8c4bc' : '#f4f0e6', 6); g.restore(); };
  const arm = (p, back) => { const ua = .85 * Math.sin(p), col = back ? '#2e2e38' : '#3a3a46';
    g.save(); g.translate(6, -415); g.rotate(ua); P(R(-24, 0, 48, 118, 22), col, 6); g.translate(0, 108); g.rotate(-1.55); P(R(-22, 0, 44, 104, 20), col, 6); P(E(0, 112, 26, 26), back ? '#d8a888' : SKIN, 5); g.restore(); };
  leg(ph + Math.PI, true); arm(ph, true);
  P(L([[-70, -215], [-84, -420], [-50, -462], [56, -462], [84, -420], [70, -215]]), '#3a3a46'); P(L([[-20, -330], [80, -330], [72, -250], [-20, -250]]), '#33333e', 4);
  P(L([[-80, -455], [-118, -430], [-110, -360], [-76, -380]]), '#33333e', 5);
  leg(ph, false); arm(ph + Math.PI, false); g.restore();
  head(x + 50 * s, yf - (530 + bob) * s, s, { ...ME, turn: .8, look: [1, 0], brow: -.4, mouth: 'o', open: .55, sweat: true });
}
function bag2(t, x, y, hit) {   // a heavy bag on a chain from the ceiling beam; it swings from the top
  const a = Math.sin(t * 3) * .015 + hit * .05; g.save(); g.translate(x, 0); g.rotate(a);
  for (let yy = 30; yy < y - 430; yy += 34) P(E(0, yy, 9, 16), null, 5, '#8a8a90'); line([[0, y - 440], [-60, y - 420]], 5, '#8a8a90'); line([[0, y - 440], [60, y - 420]], 5, '#8a8a90');
  P(R(-110, y - 430, 220, 620, 70), '#2a2a30', 7); line([[-110, y - 300], [110, y - 300]], 5, '#8a2a22'); line([[-110, y + 80], [110, y + 80]], 5, '#8a2a22'); g.restore();
  P(R(-20, 0, W + 40, 44, 0), '#2a2e38', 6);
}
function dawn(t) {
  const gr = g.createLinearGradient(0, 0, 0, 1400); gr.addColorStop(0, '#2a2a5a'); gr.addColorStop(.6, '#e87a5a'); gr.addColorStop(1, '#f8c070'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  P(E(760, 1300, 180, 180), '#fff0b0', 0); glowAt(760, 1300, 700, 'rgba(255,220,150,.5)');
  for (let i = 0; i < 9; i++) { const w = 120 + hash(i) * 90, h = 250 + hash(i * 5) * 400, x = ((i * 150 - t * 60) % 1350 + 1350) % 1350 - 150; P(R(x, 1400 - h, w, h), '#3a2a4a', 0); }
  g.fillStyle = '#2a2a34'; g.fillRect(0, 1400, W, 520); line([[0, 1400], [W, 1400]], 6);
  for (let i = 0; i < 6; i++) { const x = ((i * 260 - t * 700) % 1560 + 1560) % 1560 - 200; P(R(x, 1640, 120, 18, 6), '#e8e4dc', 0); }
  for (let i = 0; i < 3; i++) { const x = ((i * 520 - t * 380) % 1560 + 1560) % 1560 - 200; line([[x, 1400], [x, 700]], 14, '#1a1a22'); P(E(x + 40, 700, 40, 16), '#1a1a22', 0); }
}
function alarm(t) {
  g.fillStyle = '#0e1430'; g.fillRect(0, 0, W, H); P(R(0, 1250, W, 670), '#3a2a24', 0); P(R(200, 1100, 680, 160, 16), '#6a4a34', 7);
  const sh = Math.sin(t * 70) * 7; g.save(); g.translate(sh, 0); P(R(330, 820, 420, 280, 40), '#16161c', 8); g.save(); g.font = '900 150px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff2a2a'; g.shadowBlur = 40; g.fillStyle = '#ff3b2b'; g.fillText('05:00', 540, 965); g.restore();
  for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) line([[540 + sx * (260 + i * 40), 860 + i * 40], [540 + sx * (320 + i * 40), 820 + i * 40]], 9, '#ffd23a'); g.restore();
}
function pressWall(t) {
  g.fillStyle = '#14244a'; g.fillRect(0, 0, W, H); g.font = '900 46px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let r = 0; r < 14; r++) for (let c = 0; c < 5; c++) { g.fillStyle = (r + c) % 2 ? 'rgba(255,255,255,.10)' : 'rgba(200,40,40,.22)'; g.fillText((r + c) % 2 ? 'UFC' : 'БОЙ ВЕЧЕРА', 110 + c * 220 + (r % 2) * 110, 80 + r * 110); }
}
function flashes(t, n = 6) { for (let i = 0; i < n; i++) { const p = (t * 1.7 + hash(i * 7) * 9) % 1.3; if (p < .08) glowAt(hash(i * 3) * W, 1500 + hash(i * 11) * 380, 260, 'rgba(255,255,255,.9)', 1 - p / .08); } }
function mic(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); line([[0, 0], [0, 160]], 16, INK); line([[0, 0], [0, 160]], 9, '#4a4a52'); P(E(0, -10, 32, 40), '#2a2a30', 6); g.restore(); }
function bouncer(x, yf, s) { scout(x, yf, s, { coat: '#0c0c10', tie: '#0c0c10', hair: '#1a1a1a', bald: true, glasses: true, mouth: 'flat' }); }
const RANK2 = ['ДЖЕКСОН', 'РЕЙ', 'БАРС', 'ЛИС', 'ОРЁЛ'];
function rankBoard2(t, u) {
  g.fillStyle = '#0a0c16'; g.fillRect(0, 0, W, H); glowAt(540, 300, 800, 'rgba(200,40,40,.25)');
  textC('РЕЙТИНГ UFC', 540, 300, 78, '#fff', 900); textC('ЛЁГКИЙ ВЕС', 540, 390, 44, '#ffd23a', 900);
  const top = 560, rh = 110, r = lerp(5.6, 4, ss(seg(u, .12, .45)));
  const row = (pos, name, fill) => { const y = top + pos * rh; P(R(150, y - 44, 800, 90, 20), fill, 5); textC(name, 560, y + 2, 50, '#fff', 900); };
  for (let i = 0; i < 5; i++) textC(String(11 + i), 95, top + i * rh + 2, 48, 'rgba(255,255,255,.6)', 900);
  RANK2.forEach((n, i) => { const pos = i + clamp(i + 1 - r, 0, 1); g.save(); g.globalAlpha = clamp(4.9 - pos + 1, 0, 1) * (pos > 4.5 ? clamp(5.3 - pos, 0, 1) * 1.25 : 1); row(pos, n, '#1c2034'); g.restore(); });
  const y = top + r * rh; g.save(); g.shadowColor = '#ffd23a'; g.shadowBlur = 30; P(R(140, y - 50, 820, 100, 22), '#b8322a', 7); g.restore(); textC('ТЫ', 560, y + 2, 58, '#fff', 900);
}
function usaHalf(t) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0c1a4a'); gr.addColorStop(1, '#3a1430'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) textC('★', hash(i) * 540, 200 + hash(i * 3) * 700, 30 + hash(i * 7) * 30, 'rgba(255,255,255,.6)', 900);
  for (let i = 0; i < 6; i++) { const h = 300 + hash(i * 9) * 500; P(R(i * 95, 1500 - h, 90, h), '#160c2a', 0); for (let yy = 1520 - h; yy < 1480; yy += 46) P(R(i * 95 + 20, yy, 50, 16), hash(i + yy) > .5 ? '#ffd860' : '#3a2a4a', 0); }
  g.fillStyle = '#100818'; g.fillRect(0, 1500, W, 420); }
function stamp(txt, x, y, rot, t0, t, size = 58) {   // a red stamp that slams in
  if (t < t0) return; const k = eo(seg(t, t0, t0 + .18)); g.save(); g.translate(x, y); g.rotate(rot); g.scale(1.5 - .5 * k, 1.5 - .5 * k); g.globalAlpha = k;
  g.font = `900 ${size}px Rubik`; const w = g.measureText(txt).width + 60, hh = size + 36; P(R(-w / 2, -hh / 2, w, hh, 6), '#d8202a', 0); P(R(-w / 2 + 8, -hh / 2 + 8, w - 16, hh - 16, 4), null, 4, 'rgba(255,255,255,.85)');
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(txt, 0, 4); g.restore(); }
function headline(txt, a, y = 330, col = '#fff') { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = '900 64px Rubik'; g.letterSpacing = '14px'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineJoin = 'round'; g.lineWidth = 10; g.strokeStyle = 'rgba(0,0,0,.85)'; g.strokeText(txt, 547, y); g.fillStyle = col; g.fillText(txt, 547, y); g.letterSpacing = '0px';
  const w = Math.min(760, g.measureText(txt).width * .6); P(R(540 - w / 2 * a, y + 52, w * a, 7, 3), '#ffc83a', 0); g.restore(); }
function quote(lines, by, t, t0) {   // a documentary quote: big white lines between yellow quote marks, the attribution under them
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; const k0 = ss(seg(t, t0, t0 + .25)); if (k0 <= 0) { g.restore(); return; }
  g.globalAlpha = k0; P(R(60, 300, 960, 420, 30), 'rgba(6,6,12,.72)', 0); g.font = '900 150px Rubik'; g.fillStyle = '#ffc83a'; g.fillText('«', 120, 360); g.fillText('»', 960, 650);
  lines.forEach((ln, i) => { const k = ss(seg(t, t0 + .1 + i * .45, t0 + .35 + i * .45)); if (k <= 0) return; g.globalAlpha = k; g.font = '900 70px Rubik'; g.lineWidth = 12; g.strokeStyle = '#000';
    g.strokeText(ln, 540, 440 + i * 110 + 20 * (1 - k)); g.fillStyle = '#fff'; g.fillText(ln, 540, 440 + i * 110 + 20 * (1 - k)); });
  const kb = ss(seg(t, t0 + 1.1, t0 + 1.35)); if (kb > 0) { g.globalAlpha = kb; g.font = '700 40px Rubik'; g.letterSpacing = '6px'; g.fillStyle = '#ffc83a'; g.fillText(by, 547, 670); g.letterSpacing = '0px'; }
  g.restore(); }
function noScreen(t, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = '#08080c'; g.fillRect(0, 0, W, H);
  for (const [y, r] of [[330, -.12], [1560, .1]]) { g.save(); g.translate(540, y); g.rotate(r); P(R(-800, -45, 1600, 90, 0), '#ffc83a', 0); for (let i = -20; i < 20; i++) P(L([[i * 80, -45], [i * 80 + 40, -45], [i * 80 - 10, 45], [i * 80 - 50, 45]]), '#111', 0); g.restore(); }
  g.font = '900 320px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff2a3a'; g.shadowBlur = 60; g.fillStyle = Math.sin(t * 40) > -.7 ? '#ff4a5a' : '#8a2a32'; g.fillText('НО', 540, 960); g.restore(); }
// ---------------------------------------------------------------- episode 4: America
const QUIET = { tattoo: true, ink: true, skin: '#8a5a3a', bald: true, beard: '#1a1210', shorts: '#14141a', glove: '#e8e4dc', brow: .1, mouth: 'flat', pupil: .9 };
const VEGAS = { suit: '#16161c', legs: '#101014', head: { hair: '#1a1a1a', must: false, cap: '#f4f0e6', beard: '#2a2a2a', skin: '#c89070' } };
function civ(x, yf, s, o = {}) {   // the hero in street clothes: a dark hoodie, jeans, white sneakers; hand = [x, y] for a handshake
  g.save(); g.translate(x, yf); g.scale(s, s);
  for (const sx of [-1, 1]) { P(R(sx * 42 - 30, -230, 60, 222, 22), '#2a3a5a', 6); P(E(sx * 44, -12, 42, 18), '#f4f0e6', 6); }
  P(L([[-112, -180], [-118, -410], [-80, -452], [80, -452], [118, -410], [112, -180]]), o.hood || '#3a3a46'); P(L([[-70, -300], [70, -300], [62, -220], [-62, -220]]), '#33333e', 4);
  if (o.bag) { P(R(-150, -440, 40, 230, 14), '#7a4a2a', 5); }
  g.restore();
  const arm = (sx, tx, ty) => { const ax = x + sx * 112 * s, ay = yf - 420 * s; line([[ax, ay], [tx, ty]], 58 * s, INK); line([[ax, ay], [tx, ty]], 46 * s, o.hood || '#3a3a46'); P(E(tx, ty, 28 * s, 28 * s), SKIN, 5); };
  arm(-1, x - 130 * s, yf - 230 * s); if (o.hand) arm(1, o.hand[0], o.hand[1]); else arm(1, x + 130 * s, yf - 230 * s);
  head(x, yf - 520 * s, s, { ...ME, ...(o.face || {}) });
}
function burst(t, c1, c2) { g.fillStyle = c2; g.fillRect(0, 0, W, H); g.save(); g.translate(540, 960); g.rotate(t * .15); for (let i = 0; i < 18; i++) { g.rotate(TAU / 18); P(L([[0, 0], [-160, -1500], [160, -1500]]), c1, 0); } g.restore(); }
function card(x, y, w, h, title) { g.save(); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 30; P(R(x, y, w, h, 18), '#fbf8f0', 6); g.restore(); textC(title, x + w / 2, y + 70, 54, INK, 900); line([[x + 40, y + 120], [x + w - 40, y + 120]], 4, 'rgba(0,0,0,.15)'); }
function row(x, y, w, label, val, k, col = '#1f9a4a') { if (k <= 0) return; g.save(); g.globalAlpha = k; g.translate(30 * (1 - k), 0); g.font = '900 46px Rubik'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = INK; g.fillText(label, x, y); g.textAlign = 'right'; g.fillStyle = col; g.fillText(val, x + w, y); g.restore(); }
function plane(x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); P(L([[-30, -10], [-160, -150], [-110, -150], [40, -10]]), '#c8ccd6', 6); P(L([[-30, 10], [-160, 150], [-110, 150], [40, 10]]), '#b8bcc6', 6);
  P(R(-260, -40, 520, 80, 40), '#f4f6fa', 7); P(L([[-260, -10], [-320, -110], [-270, -110], [-200, -20]]), '#d8322a', 6); for (let i = 0; i < 6; i++) P(E(-120 + i * 50, -6, 12, 14), '#6aa8ff', 3); P(E(230, -4, 22, 18), '#2a3a5a', 3); g.restore(); }
function calendar(x, y, s, top, big) { g.save(); g.translate(x, y); g.scale(s, s); P(R(-110, -120, 220, 240, 18), '#fbf8f0', 6); P(R(-110, -120, 220, 64, 18), '#d8322a', 6); textC(top, 0, -88, 30, '#fff', 900); textC(big, 0, 30, 100, INK, 900); g.restore(); }
function clockIcon(x, y, r, t) { P(E(x, y, r, r), '#fbf8f0', 7); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line([[x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8], [x + Math.cos(a) * r * .92, y + Math.sin(a) * r * .92]], 4); }
  line([[x, y], [x + Math.cos(t * 3) * r * .7, y + Math.sin(t * 3) * r * .7]], 7); line([[x, y], [x + Math.cos(t * .4) * r * .45, y + Math.sin(t * .4) * r * .45]], 9); }
function backpack(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); P(R(-110, -140, 220, 280, 60), '#3a6a8a', 7); P(R(-80, 20, 160, 100, 30), '#2e5670', 6); line([[-60, -140], [-40, -190], [40, -190], [60, -140]], 10); g.restore(); }
function bubble(txt, x, y, a, tail = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = '900 52px Rubik'; const w = g.measureText(txt).width + 70; P(R(x - w / 2, y - 60, w, 120, 36), '#fff', 7); P(L([[x + tail * 30, y + 58], [x + tail * 90, y + 58], [x + tail * 50, y + 120]]), '#fff', 7); P(R(x - w / 2 + 6, y - 54, w - 12, 108, 32), '#fff', 0); textC(txt, x, y + 2, 52, INK, 900); g.restore(); }
function vegasGym(t) { gym(t, { wall: '#2a2e3a', mat: '#1c1c24', motto: 'VEGAS FIGHT CLUB' }); }
function costCard(t, ks, tot) { card(150, 300, 780, 760, 'ЦЕНА ОДНОГО МЕСЯЦА'); const R0 = [['Зал', '$1 000'], ['Квартира', '$800'], ['Еда и диетолог', '$600'], ['Восстановление', '$500']];
  R0.forEach(([l, v], i) => row(210, 520 + i * 100, 660, l, v, ks[i], '#c0141c')); if (tot > 0) { line([[210, 920], [870, 920]], 5, 'rgba(0,0,0,.3)'); row(210, 980, 660, 'ИТОГО', '≈ $2 900', tot, '#c0141c'); }
  const fear = ks.reduce((a, b) => a + b, 0) / 4 + tot * .5; kid(300, 1300, 1.25, { ...ME, hood: '#3a3a46', look: [.5, -.6], brow: .3 + .6 * Math.min(1, fear), pupil: 1 - .45 * Math.min(1, fear), mouth: fear > .6 ? 'o' : 'flat', open: .4 + .5 * fear, sweat: fear > .3 }); }
function koPair(t, k, A, V, ax, vx, yf) {
  const st = ss(seg(k, .15, .45)), sr = st * (1 - ss(seg(k, .55, .75))), imp = k > .44 && k < .54, fall = ss(seg(k, .5, .85)), hit = st > .8 ? 1 : 0;
  g.save(); g.translate(vx, yf); g.rotate(.18 * hit * (1 - fall) + fall * 1.0); g.translate(-vx, -yf); fighter(vx + fall * 60, yf, 1.0, { ...V, dir: -1, turn: -.7, look: [-.8, 0], mouth: hit ? 'o' : 'flat', open: .9, closed: fall > .5, bruise: 1, blood: hit }); g.restore();
  fighter(ax + sr * 90, yf, 1.0, { ...A, dir: 1, punch: sr, side: 1, style: 'hook', turn: .7, look: [.8, 0] });
  if (imp) { const ix = vx - 40, iy = yf - 560; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; line([[ix + Math.cos(a) * 60, iy + Math.sin(a) * 60], [ix + Math.cos(a) * 160, iy + Math.sin(a) * 160]], 10, '#ffd23a'); } }
  return { imp, fall };
}
function desert(t, o = {}) {   // the desert camp: a white-hot sky (or a red sunset), a huge sun, dunes, cracked ground, heat shimmer
  const gr = g.createLinearGradient(0, 0, 0, 1400); if (o.sunset) { gr.addColorStop(0, '#5a1a3a'); gr.addColorStop(.6, '#e8542a'); gr.addColorStop(1, '#ffb050'); } else { gr.addColorStop(0, '#f08a3a'); gr.addColorStop(.55, '#ffb050'); gr.addColorStop(1, '#ffd08a'); }
  g.fillStyle = gr; g.fillRect(0, 0, W, H); const sx = 780, sy = o.sunset ? 1180 : 430; glowAt(sx, sy, 520, o.sunset ? 'rgba(255,150,60,.6)' : 'rgba(255,240,180,.45)'); P(E(sx, sy, 150, 150), o.sunset ? '#ffd070' : '#fff1b0', 0); P(E(sx, sy, 150, 150), null, 8, o.sunset ? 'rgba(0,0,0,0)' : 'rgba(255,200,90,.9)');
  P(L([[0, 1150], [260, 1050], [520, 1140], [800, 1020], [1080, 1120], [1080, 1400], [0, 1400]]), o.sunset ? '#a8482a' : '#e8a860', 0); P(L([[0, 1300], [340, 1220], [700, 1310], [1080, 1230], [1080, 1500], [0, 1500]]), o.sunset ? '#8a3a22' : '#d89048', 0);
  g.fillStyle = o.sunset ? '#7a321e' : '#c88040'; g.fillRect(0, 1450, W, 470); for (let i = 0; i < 26; i++) { const x = hash(i) * W, y = 1480 + hash(i * 3) * 420; line([[x, y], [x + 40 + hash(i * 5) * 50, y + 20], [x + 70, y - 10]], 4, o.sunset ? 'rgba(40,10,0,.4)' : 'rgba(110,60,20,.5)'); }
  if (!o.sunset) { g.save(); g.globalAlpha = .25; g.strokeStyle = '#fff'; g.lineWidth = 3; for (let k = 0; k < 6; k++) { const y = 1000 + k * 70; g.beginPath(); for (let x = 0; x <= W; x += 20) { const yy = y + Math.sin(x * .03 + t * 6 + k) * 8; x ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke(); } g.restore(); }
}
function signPost(x, y, txt) { P(R(x - 14, y, 28, 340, 6), '#5a3a22', 6); g.save(); g.translate(x, y); g.rotate(-.04); P(R(-260, -70, 520, 140, 12), '#6a4428', 7); textC(txt, 0, 4, 58, '#fff4dc', 900); g.restore(); }
function thermo(x, y, k) { P(R(x - 34, y - 300, 68, 360, 34), '#fbf8f0', 7); P(E(x, y + 60, 60, 60), '#d8202a', 7); P(R(x - 16, y - 260 * k, 32, 260 * k + 40, 16), '#d8202a', 0); for (let i = 0; i <= 5; i++) line([[x + 34, y - i * 52], [x + 54, y - i * 52]], 4); textC('+' + Math.round(50 * k) + '°', x + 150, y - 250 * k, 80, '#d8202a', 900); }
function van(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); P(R(-220, -170, 440, 170, 30), '#e8e4dc', 7); P(R(-180, -150, 120, 70, 10), '#6aa8ff', 5); P(R(-40, -150, 120, 70, 10), '#6aa8ff', 5); for (const dx of [-120, 0]) P(E(dx + 20, -105, 26, 28), '#16161c', 0); P(E(-130, 0, 44, 44), '#16161c', 6); P(E(130, 0, 44, 44), '#16161c', 6); g.restore(); }
function statCard(t, title, rows, x = 120, y = 360, w = 840) {   // a game-like character card: label, value, a bar; rows = [label, value, bar 0..1, k, colour]
  card(x, y, w, 150 + rows.length * 112, title); rows.forEach(([l, v, b, k, col], i) => { if (k <= 0) return; const yy = y + 190 + i * 112; g.save(); g.globalAlpha = k;
    g.font = '900 40px Rubik'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = INK; g.fillText(l, x + 50, yy); g.textAlign = 'right'; g.fillStyle = col || INK; g.fillText(v, x + w - 50, yy);
    P(R(x + 50, yy + 30, w - 100, 18, 9), 'rgba(0,0,0,.1)', 0); P(R(x + 50, yy + 30, (w - 100) * b * k, 18, 9), col || '#2a5ad8', 0); g.restore(); }); }
function tape(x, y, r, k) { g.save(); g.lineWidth = 16; g.strokeStyle = '#ffd23a'; g.beginPath(); g.ellipse(x, y, r, r * .35, 0, Math.PI * .1, Math.PI * (.1 + 1.9 * k)); g.stroke(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.restore(); }
function readout(x, y, txt, col = '#3aff7a') { P(R(x - 200, y - 70, 400, 140, 20), '#0a0a0e', 7); g.save(); g.font = '900 96px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = col; g.shadowBlur = 24; g.fillStyle = col; g.fillText(txt, x, y + 4); g.restore(); }
function bench(t, k) {   // a side view of the bench press: the hero on the bench, the bar going up and down
  P(R(200, 1240, 680, 60, 16), '#3a3a46', 7); P(R(260, 1300, 30, 200, 6), '#2a2a30', 5); P(R(800, 1300, 30, 200, 6), '#2a2a30', 5); P(R(820, 900, 26, 400, 6), '#5a5a64', 5);
  g.save(); g.translate(520, 1240); g.rotate(-Math.PI / 2); fighter(0, 0, .85, { ...ME, guard: false, mouth: 'o', brow: .7, sweat: true }); g.restore();
  const by = lerp(1150, 980, (Math.sin(t * 4) * .5 + .5) * k); line([[560, 1210], [560, by]], 40, INK); line([[560, 1210], [560, by]], 28, SKIN); line([[340, by], [900, by]], 14, '#8a8a90'); for (const x of [380, 860]) P(R(x - 24, by - 90, 48, 180, 10), '#16161c', 5);
}
function punchMachine(t, n) { P(R(700, 700, 260, 900, 20), '#c0141c', 8); P(E(700, 980, 90, 120), '#2a2a30', 7); readout(830, 820, String(Math.round(n)), '#ffd23a'); P(R(720, 1500, 220, 100, 10), '#16161c', 6); }
function skillBar(name, k, y = 470) { P(R(140, y - 50, 800, 100, 24), 'rgba(10,10,16,.75)', 0); g.save(); g.font = '900 40px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(name, 180, y + 2); g.restore(); P(R(640, y - 14, 260, 28, 14), 'rgba(255,255,255,.2)', 0); P(R(640, y - 14, 260 * k, 28, 14), '#3aff7a', 0); }
function bagFrame(x, hit) { P(R(x - 200, 820, 24, 760, 6), '#6a4428', 6); P(R(x + 176, 820, 24, 760, 6), '#6a4428', 6); P(R(x - 210, 800, 420, 36, 8), '#6a4428', 6); g.save(); g.translate(x, 836); g.rotate(hit * .12); line([[0, 0], [0, 80]], 6, '#8a8a90'); P(R(-90, 80, 180, 520, 60), '#2a2a30', 7); g.restore(); }
// ---------------------------------------------------------------- shots
function scene(t) {
  const s = shotAt(t), u = clamp(seg(t, b0(s), b1(s)), 0, 1), K = (id, i, d = .25) => ss(seg(t, WT(id, i) - .05, WT(id, i) + d)); g.save();
  switch (s) {
    case 'hook': { if (true) { vegasGym(t); push(540, 1500, lerp(1.0, 1.06, u * 2)); const yf = 1860; g.translate(0, -400);
        const kk = clamp(seg(t, b0('hook') + .45, b0('hook') + 1.75), 0, 1), r = koPair(t, kk, QUIET, ME, 100, 390, yf);
        if (kk >= .85) stars(t, 935, 1540, 100, 5); if (r.imp) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(0, 0, W, H); }
        g.setTransform(1, 0, 0, 1, 0, 0); stamp('ДЕНЬ 1', 540, 420, -.05, b0('hook') + .2, t, 80); }
      else { burst(t, '#2aa85a', '#1f8a48'); card(220, 560, 640, 560, 'ЦЕНА МЕСЯЦА'); const k = eo(seg(t, WT('h1', 13), WT('h1', 13) + .3)); g.save(); g.translate(540, 900); g.scale(.6 + .4 * k, .6 + .4 * k); textC('$ ???', 0, 0, 170, '#c0141c', 900); g.restore();
        const b = Math.abs(Math.sin(t * 5)) * 30; P(E(540, 480 - b, 70, 70), '#ffd23a', 7); textC('?', 540, 484 - b, 90, INK, 900); }
      vignette(.5); break; }
    case 'recap': { if (t < WT('v1', 3) - .1) { g.filter = 'grayscale(1)'; vegasGym(t); g.translate(0, -400); fighter(240, 1860, 1.0, { ...QUIET, guard: false, turn: .5, look: [.8, .4] }); g.save(); g.translate(430, 1860); g.rotate(1.15); g.translate(-430, -1860); fighter(430, 1860, 1.0, { ...ME, guard: false, mouth: 'o', closed: true, bruise: 1 }); g.restore(); g.setTransform(1, 0, 0, 1, 0, 0); g.filter = 'none';
        shade(.35, '0,0,0'); textC('◀◀', 540, 820, 220, '#fff', 900); headline('НЕДЕЛЕЙ РАНЬШЕ', 1, 1060); for (let i = 0; i < 6; i++) P(R(0, ((t * 2400 + i * 330) % H), W, 6), 'rgba(255,255,255,.25)', 0); vignette(.5); break; }
      g.save(); g.beginPath(); g.rect(0, 0, 540, H); g.clip(); usaHalf(t); g.restore(); g.save(); g.beginPath(); g.rect(540, 0, 540, H); g.clip(); g.save(); g.translate(810, 960); g.scale(.9, .9); g.translate(-540, -960); basement(t); g.restore(); shade(.6); g.restore();
      line([[540, 0], [540, H]], 10, '#fff'); textC('США', 270, 520, 100, '#fff', 900); textC('ДОМА', 810, 520, 100, 'rgba(255,255,255,.4)', 900); stamp('ВЫ ВЫБРАЛИ А', 300, 760, -.06, WT('v1', 3), t, 64); vignette(.4); break; }
    case 'bye': { basement(t); push(540, 1300, lerp(1.0, 1.06, u)); const hk = ss(seg(t, WT('v2', 10) - .1, WT('v2', 10) + .3)), hx = 540, hy = 1880 - 260 * 1.1;
      civ(320, 1880, 1.1, { bag: true, hand: hk > 0 ? [lerp(320 + 143, hx - 6, hk), lerp(1880 - 253, hy, hk)] : null, face: { look: [.8, 0], brow: .5, mouth: 'flat' } });
      coach(760, 1880, 1.1, { turn: -.5, look: [-.8, hk > 0 ? 0 : .5], mouth: t > WT('v2', 12) - .05 ? talkM(t, t < VEND('v2')) : 'flat', brow: .6, shake: hk > 0 ? [lerp(760 - 143, hx + 6, hk), lerp(1880 - 253, hy, hk)] : null });
      bubble('ИДИ. ТЫ ГОТОВ.', 760, 760, K('v2', 12), -1); vignette(.55); break; }
    case 'flight': { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#3a7ad8'); gr.addColorStop(1, '#a8d4ff'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 7; i++) { const x = ((hash(i) * 1400 - t * 260 * (1 + hash(i * 3))) % 1500 + 1500) % 1500 - 200, y = 300 + hash(i * 7) * 1300; for (const [dx, r] of [[0, 70], [60, 90], [130, 64]]) P(E(x + dx, y, r, r * .6), 'rgba(255,255,255,.9)', 0); }
      plane(540 + Math.sin(t * 1.3) * 20, 1000 + Math.sin(t * 2) * 14, 1.25, -.06); clockIcon(240, 420, 110, t * 6); textC('14 ЧАСОВ', 240, 590, 54, '#fff', 900);
      const kb = K('v3', 6); if (kb > 0) { g.save(); g.globalAlpha = kb; backpack(800, 1450, .9 * kb); g.restore(); } const km = K('v3', 8); if (km > 0) { g.save(); g.globalAlpha = km; P(R(620, 1640, 360, 120, 24), '#2aa85a', 6); textC('$200', 800, 1702, 80, '#fff', 900); g.restore(); }
      break; }
    case 'vegas': { vegas(t); push(540, 900, lerp(1.0, 1.08, u)); P(R(240, 980, 600, 520, 10), '#14141c', 8); g.save(); g.font = '900 64px Rubik'; g.textAlign = 'center'; g.shadowColor = '#ff3ab0'; g.shadowBlur = 30; g.fillStyle = '#ff6ac8'; g.fillText('FIGHT CLUB', 540, 1080); g.restore();
      P(R(440, 1300, 200, 200, 6), '#ffd890', 6); g.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 6; i++) { const k = ss(seg(t, WT('v4', 4) + i * .12, WT('v4', 4) + i * .12 + .2)); if (k > 0) { g.save(); g.globalAlpha = k; belt(160 + i * 152, 760, .3 * (.6 + .4 * k), 0); g.restore(); } }
      headline('6 ЧЕМПИОНОВ UFC', K('v4', 4), 880, '#ffc83a'); vignette(.45); break; }
    case 'tests': { const a1 = WT('v18', 3) - .05, q = (b1('tests') - a1) / 4, a2 = a1 + q, a3 = a1 + 2 * q, a4 = a1 + 3 * q;
      if (t < a1) { vegasGym(t); coach(700, 1880, 1.1, { ...VEGAS, turn: -.3, look: [-.5, .3], mouth: 'flat' }); P(R(520, 1150, 150, 200, 10), '#c8a070', 6); P(R(535, 1170, 120, 165, 6), '#fbf8f0', 0); fighter(300, 1880, 1.0, { ...ME, guard: false, turn: .4, look: [.7, 0], brow: .3, mouth: 'flat' }); headline('ЗАМЕРЫ', K('v18', 2), 420, '#ffc83a'); }
      else if (t < a2) { vegasGym(t); shade(.3); kid(540, 700, 1.4, { ...ME, hood: SKIN, bare: true, look: [.6, .5], mouth: 'flat' }); line([[420, 1000], [700, 1250]], 150, INK); line([[420, 1000], [700, 1250]], 130, SKIN); P(E(560, 1110, 100, 80), SKIN, 0);
        tape(560, 1110, 110, ss(seg(t, a1, a1 + .5))); readout(540, 1450, '36 СМ'); headline('РУКИ', 1, 1310); }
      else if (t < a3) { vegasGym(t); shade(.3); bench(t, 1); readout(540, 600, '80 КГ'); headline('ЖИМ ЛЁЖА', 1, 440); }
      else if (t < a4) { vegasGym(t); const pk = ss(seg(t, a3 + .2, a3 + .45)); punchMachine(t, 450 * ss(seg(t, a3 + .35, a3 + .9))); fighter(360, 1880, 1.12, { ...ME, dir: 1, punch: pk * (1 - ss(seg(t, a3 + .5, a3 + .7))), side: 1, turn: .7, look: [.8, 0], brow: -.6, mouth: 'flat' }); headline('СИЛА УДАРА', 1, 440); }
      else { vegasGym(t); shade(.3); const st = 1 - ss(seg(t, a4, b1('tests'))) * .75; P(R(190, 820, 700, 70, 35), 'rgba(0,0,0,.4)', 0); P(R(190, 820, 700 * st, 70, 35), st > .4 ? '#3aff7a' : '#ff4a4a', 0); headline('ВЫНОСЛИВОСТЬ', 1, 700);
        fighter(540, 1880, 1.0, { ...ME, guard: false, look: [0, .5], brow: .7, mouth: 'o', open: .8, sweat: true }); }
      g.setTransform(1, 0, 0, 1, 0, 0); vignette(.45); break; }
    case 'weak': { vegasGym(t); shade(.5); statCard(t, 'ТЫ · ДЕНЬ 1', [['РУКИ', '36 см', .45, 1, '#e89a2a'], ['ЖИМ ЛЁЖА', '80 кг', .4, K('v19', 0), '#e89a2a'], ['СИЛА УДАРА', '450 кг', .3, K('v19', 2), '#d8202a'], ['ВЫНОСЛИВОСТЬ', '3 раунда', .5, 1, '#e89a2a'], ['ЧЕЛЮСТЬ', '★★★☆☆', .6, 1, '#e89a2a']]);
      stamp('САМЫЙ СЛАБЫЙ В ЗАЛЕ', 540, 1240, -.04, WT('v19', 4), t, 54); vignette(.4); break; }
    case 'spar': { vegasGym(t); push(540, 1500, 1.08); const yf = 1860; fighter(330, yf, 1.12, { ...ME, dir: 1, turn: .7, look: [.8, 0], brow: -.3, mouth: 'flat' }); fighter(740, yf, 1.12, { ...QUIET, dir: -1, turn: -.7, look: [-.8, 0] });
      g.setTransform(1, 0, 0, 1, 0, 0); stamp('КТО ЭТО?', 740, 520, .06, WT('v5', 4), t, 70); vignette(.5); break; }
    case 'down': { vegasGym(t); const t0 = b0('down') + .1, tI = t0 + .49 * 1.3, FZ = .45, fr = t >= tI && t < tI + FZ, tw = t < tI ? t : fr ? tI + .01 : t - FZ, k = clamp(seg(tw, t0, t0 + 1.3), 0, 1);
      push(540, 1500, 1.04 + .12 * ss(seg(k, .3, .5)) * (1 - ss(seg(k, .8, 1))), fr ? 10 * Math.sin(t * 70) : 0, 0); if (fr) g.filter = 'grayscale(1) contrast(1.3)';
      g.translate(-170, -400); koPair(tw, k, QUIET, ME, 270, 560, 1860); if (k >= .85) stars(t, 1105, 1540, 100, 5); g.filter = 'none';
      g.setTransform(1, 0, 0, 1, 0, 0); if (fr) { g.fillStyle = 'rgba(200,0,24,.22)'; g.fillRect(0, 0, W, H); for (let i = 0; i < 28; i++) { const a = i / 28 * TAU + .1; line([[390 + Math.cos(a) * 240, 840 + Math.sin(a) * 240], [390 + Math.cos(a) * 1400, 840 + Math.sin(a) * 1400]], 6, 'rgba(255,255,255,.35)'); } }
      P(R(360, 330, 360, 130, 24), '#14141c', 6); textC('0:30', 540, 398, 90, '#ff4a4a', 900); stamp('ЭКС-ЧЕМПИОН МИРА ПО БОКСУ', 540, 560, -.04, WT('v6', 7), t, 50); vignette(.5); break; }
    case 'nobody': { vegasGym(t); for (let i = 0; i < 4; i++) { const x = 140 + i * 270, p = Math.max(0, Math.sin(t * 8 + i * 1.7)); g.save(); g.globalAlpha = .55; fighter(x, 1700, .8, { ...QUIET, skin: '#22222c', shorts: '#16161c', glove: '#16161c', dir: i % 2 ? -1 : 1, punch: p, side: 1, turn: i % 2 ? -.7 : .7 }); g.restore(); }
      shade(.35); fighter(540, 1880, 1.0, { ...ME, guard: false, look: [0, .6], brow: .7, mouth: 'flat', bruise: 1 }); glowAt(540, 1500, 400, 'rgba(255,240,200,.25)');
      headline('ЗДЕСЬ ТЫ — НИКТО', K('v7', 4), 520, '#fff'); vignette(.6); break; }
    case 'camp1': { vegasGym(t); push(540, 1500, 1.06); fighter(320, 1880, 1.0, { ...ME, guard: false, turn: .5, look: [.8, 0], brow: .4, mouth: 'flat', sweat: true });
      coach(780, 1880, 1.1, { ...VEGAS, point: true, turn: -.4, look: [-.6, 0], mouth: talkM(t, t > WT('v8', 4) - .05 && t < VEND('v8')) });
      g.setTransform(1, 0, 0, 1, 0, 0); bubble('СОБИРАЙСЯ!', 720, 760, K('v8', 4) * (1 - K('v8', 5)), 1); bubble('ЕДЕМ В ПУСТЫНЮ!', 640, 760, K('v8', 5), 1); vignette(.5); break; }
    case 'desert': { desert(t); push(540, 1100, lerp(1.0, 1.08, u)); signPost(330, 1080, 'ДОЛИНА СМЕРТИ'); g.setTransform(1, 0, 0, 1, 0, 0); thermo(830, 900, ss(seg(t, WT('v15', 5) - .2, WT('v15', 6) + .5))); vignette(.35); break; }
    case 'drills': { const a1 = WT('v16', 5) - .05, q4 = (b1('drills') - a1) / 4, a2 = a1 + q4, a3 = a1 + 2 * q4, a4 = a1 + 3 * q4, sk = (t0, t1) => ss(seg(t, t0, t1));
      if (t < a1) { desert(t); coach(780, 1880, 1.1, { ...VEGAS, point: true, turn: -.4, look: [-.6, 0], mouth: 'flat' }); fighter(320, 1880, 1.0, { ...ME, guard: true, turn: .5, look: [.8, 0], brow: -.5, mouth: 'flat', sweat: true }); headline('ВСЁ ПО КРУГУ', K('v16', 2), 420, '#fff'); }
      else if (t < a2) { desert(t); g.save(); g.translate(-60, -300); shootPair(t, ((t - a1) % 1.2) / 1.2, QUIET); g.restore(); skillBar('БОРЬБА', sk(a1, a2)); }
      else if (t < a3) { desert(t); g.save(); g.translate(0, -60); runner(470, 1560, 1.15, t * 9); g.restore(); skillBar('ВЫНОСЛИВОСТЬ', sk(a2, a3)); }
      else if (t < a4) { desert(t); const ph = t * 11, pu = Math.max(0, Math.sin(ph)), sd = Math.floor(ph / Math.PI) % 2 ? 1 : -1, yf = 1880, py = yf - 500 * 1.12;
        coach(800, yf, 1.08, { ...VEGAS, pads: [[650 - (sd < 0 ? pu * 30 : 0), py - 40], [660 - (sd > 0 ? pu * 30 : 0), py + 70]], turn: -.5, look: [-.8, 0], mouth: 'o' }); fighter(330 + pu * 30, yf, 1.12, { ...ME, dir: 1, punch: pu, side: sd, turn: .7, look: [.8, 0], brow: -.5, mouth: 'flat', sweat: true }); skillBar('УДАРКА', sk(a3, a4)); }
      else { desert(t); const kk = Math.max(0, Math.sin(t * 6)); bagFrame(740, kk); fighter(400 + kk * 60, 1880, 1.12, { ...ME, dir: 1, kick: kk, turn: .7, look: [.8, 0], brow: -.5, mouth: 'flat', sweat: true }); skillBar('НОГИ', sk(a4, b1('drills'))); }
      g.setTransform(1, 0, 0, 1, 0, 0); vignette(.4); break; }
    case 'quit': { desert(t, { sunset: true }); const vx = lerp(700, -400, ss(seg(t, WT('v17', 3) - .3, b1('quit')))); van(vx, 1560, 1.2);
      fighter(830, 1900, 1.0, { ...ME, guard: false, turn: -.3, look: [-.6, 0], brow: -.5, mouth: 'flat', sweat: true }); stamp('УЕХАЛИ: 2', 300, 560, -.06, WT('v17', 3), t, 64);
      headline('ТЫ ОСТАЁШЬСЯ', K('v17', 8), 760, '#ffc83a'); vignette(.45); break; }
    case 'payback': { vegasGym(t); const k = clamp(seg(t, WT('v9', 3) - .3, WT('v9', 3) + 1.0), 0, 1); push(540, 1500, 1.0, k > .45 && k < .55 ? 10 * Math.sin(t * 70) : 0, 0); g.translate(-150, -400); shootPair(t, k, QUIET);
      g.setTransform(1, 0, 0, 1, 0, 0); stamp('2 МЕСЯЦА СПУСТЯ', 540, 420, -.04, b0('payback') + .1, t, 64); vignette(.5); break; }
    case 'cost': { burst(t, '#2aa85a', '#1f8a48'); costCard(t, [K('v11', 3), K('v11', 8), K('v11', 12), K('v11', 16)], 0); break; }
    case 'total': { burst(t, '#2aa85a', '#1f8a48'); costCard(t, [1, 1, 1, 1], K('v12', 0)); { const km = K('v12', 6); if (km > 0) { g.save(); g.globalAlpha = km; P(R(560, 1110, 440, 170, 22), '#fbf8f0', 6); textC('ГОНОРАР ЗА ДЕБЮТ', 780, 1160, 32, INK, 900); textC('$18 000', 780, 1228, 64, '#1f9a4a', 900); g.restore(); } } stamp('ХВАТИТ НА 6 МЕСЯЦЕВ', 780, 1370, -.04, WT('v12', 9), t, 46); break; }
    case 'retest': { vegasGym(t); shade(.5); const up = (a, b, k) => k > 0 ? a + ' → ' + b : a;
      statCard(t, 'ТЫ · ДЕНЬ 60', [['РУКИ', '36 → 38 см', .55, 1, '#1f9a4a'], ['ЖИМ ЛЁЖА', '80 → 105 кг', .7, K('v20', 2), '#1f9a4a'], ['СИЛА УДАРА', '450 → 900 кг', .9, K('v20', 5), '#1f9a4a'], ['ВЫНОСЛИВОСТЬ', '3 → 5 раундов', .9, 1, '#1f9a4a'], ['ЧЕЛЮСТЬ', '★★★★☆', .8, 1, '#1f9a4a']]);
      stamp('В 2 РАЗА СИЛЬНЕЕ', 540, 1240, -.04, WT('v20', 6), t, 60); vignette(.4); break; }
    case 'call': { if (t < WT('v13', 3) - .1) { g.fillStyle = '#16244a'; g.fillRect(0, 0, W, H); g.save(); g.translate(540, 1000); g.rotate(Math.sin(t * 40) * .04);
        phone(0, 0, 1.7, 0, () => { g.fillStyle = '#0e1a34'; g.fillRect(-114, -236, 228, 472); textC('ВХОДЯЩИЙ', 0, -170, 24, 'rgba(255,255,255,.7)', 700); textC('МЕНЕДЖЕР', 0, -100, 34, '#fff', 900); P(E(-60, 160, 34, 34), '#3ac85a', 0); P(E(60, 160, 34, 34), '#e83a3a', 0); }); g.restore(); }
      else { g.fillStyle = '#2a0c10'; g.fillRect(0, 0, W, H); P(L([[620, 0], [W, 0], [W, H], [460, H]]), '#0c1a2a', 0); line([[620, 0], [460, H]], 12, '#fff');
        kid(290, 1080, 1.55, { ...ME, hood: SKIN, bare: true, turn: .4, look: [.6, 0], brow: -.6, mouth: 'flat' }); const kv = K('v13', 7, .3);
        if (kv > 0) { g.save(); g.globalAlpha = kv; kid(800, 1060, 1.65, { ...KOBRA, hood: KOBRA.skin, bare: true, turn: -.4, look: [-.6, 0], mouth: 'flat' }); g.restore(); spaced('№12 · КОБРА', 800, 560, 60, '#ffc83a', 4); }
        calendar(290, 520, .9, 'НЕДЕЛЬ', '6'); textC('VS', 540, 1000, 170, '#ff3b2b', 900); stamp('0 ПОРАЖЕНИЙ В UFC', 760, 720, .05, WT('v13', 12), t, 46); }
      vignette(.45); break; }
    case 'plan': { const fb = t > WT('v14', 8) - .1;
      if (!fb) { vegasGym(t); P(R(140, 380, 520, 520, 14), '#f4f6fa', 7); textC('ПЛАН', 400, 450, 54, INK, 900); line([[200, 520], [600, 520]], 3, 'rgba(0,0,0,.2)'); textC('1. ЗАЩИТА', 400, 600, 50, '#2a5ad8', 900); textC('2. ЖДАТЬ', 400, 700, 50, '#2a5ad8', 900); textC('3. КОНТРАТАКА', 400, 800, 50, '#2a5ad8', 900);
        coach(780, 1880, 1.1, { ...VEGAS, point: true, turn: -.4, look: [-.6, 0], mouth: talkM(t, t < WT('v14', 7) + .4) }); fighter(330, 1880, .95, { ...ME, guard: false, turn: .5, look: [.8, 0], brow: .3, mouth: 'flat' }); bubble('ПО-НАШЕМУ!', 760, 840, K('v14', 3), 1); }
      else { g.filter = 'grayscale(1)'; basement(t); coach(540, 1880, 1.25, { cheer: t, turn: 0, mouth: talkM(t, true), brow: -.4 }); g.filter = 'none'; shade(.2, '0,0,0'); bubble('ВПЕРЁД!', 540, 700, K('v14', 8), 1); headline('СТАРЫЙ ТРЕНЕР', K('v14', 9), 420, '#ffc83a'); }
      vignette(.5); break; }
    case 'walkout': { if (t < WT('v21', 3) - .1) { g.fillStyle = '#16244a'; g.fillRect(0, 0, W, H); const d = Math.min(42, Math.floor(ss(seg(t, b0('walkout'), WT('v21', 3) - .2)) * 42)); calendar(540, 900, 2.0, 'ДЕНЬ', String(d)); headline('6 НЕДЕЛЬ', 1, 420, '#ffc83a'); }
      else { const k = ss(seg(t, WT('v21', 3), WT('v21', 3) + 1.4)), kx = lerp(1300, 740, k); push(540, 1500, 1.1); cage(t, () => { fighter(330, 1860, 1.12, { ...ME, dir: 1, turn: .7, look: [.8, 0], brow: -.6, mouth: 'flat' }); fighter(kx, 1860, 1.12, { ...KOBRA, dir: -1, turn: -.7, look: [-.8, 0], walk: k < 1 ? t * 7 : null, mouth: 'flat' }); }, { noBar: true });
        g.setTransform(1, 0, 0, 1, 0, 0); bigLabel('КОБРА', '№12 · 0 ПОРАЖЕНИЙ', K('v21', 4), '#ff3b2b'); }
      vignette(.5); break; }
    case 'sub': { const s1 = WT('v22', 5) - .1, s2 = WT('v22', 8) - .05, s3 = WT('v22', 9) - .05;
      if (t < s1) { const dt = (t - b0('sub')) % 1.6, p = exchange(dt, [[.1, 'him', 1], [.5, 'me', -1], [.9, 'him', -1], [1.2, 'me', 1]]); push(540, 1500, 1.12, p.shake ? 8 * Math.sin(t * 60) : 0, 0); cage(t, () => duo(t, p, KOBRA), { noBar: true }); }
      else if (t < s2) { const k = clamp(seg(t, s1, s2), 0, 1); push(540, 1150, lerp(1.0, 1.1, k), 8 * (k > .45 && k < .6 ? 1 : 0) * Math.sin(t * 60), 0); cage(t, () => { g.save(); g.translate(-150, -330); shootPair(t, k, KOBRA); g.restore(); }); }
      else { const c = t < s3 ? .25 : .25 + .45 * ss(seg(t, s3, b1('sub'))); push(560, 1100, lerp(1.0, 1.1, ss(seg(t, s2, b1('sub'))))); cage(t, () => backTake(560, 1150, 2.1, c, t, KOBRA)); }
      g.setTransform(1, 0, 0, 1, 0, 0); vignette(.55); break; }
    case 'tap': { const tp = WT('v23', 1), w0 = WT('v23', 2) - .1;
      if (t < w0) { push(560, 1000, 1.08); cage(t, () => backTake(560, 1100, 2.4, 1, t, KOBRA)); g.setTransform(1, 0, 0, 1, 0, 0); const q = t > tp - .1 ? Math.abs(Math.sin((t - tp) * 9)) : 0; g.save(); g.translate(880, 1760 - 90 * q); P(E(0, 0, 90, 60), KOBRA.glove, 7); g.restore(); if (q > .85) for (let i = 0; i < 3; i++) line([[790 - i * 30, 1820], [760 - i * 50, 1880]], 7, '#ffd23a'); stamp('СТУЧИТ!', 540, 520, -.05, tp, t, 80); }
      else { push(540, 1400, 1.02); cage(t, () => { g.save(); g.translate(900, 1965); g.rotate(1.45); fighter(0, 0, 1.0, { ...KOBRA, closed: true, mouth: 'o' }); g.restore(); fighter(420, 1860, 1.12, { ...ME, guard: false, raise: 1, mouth: 'smile', brow: .2, bruise: 1 });
          referee(730, 1860, 1.08, true); const fx = 420 + 175 * 1.12, fy = 1860 - 700 * 1.12, sx = 730 - 110 * 1.08, sy = 1860 - 430 * 1.08; line([[sx, sy], [fx + 10, fy + 40]], 52, INK); line([[sx, sy], [fx + 10, fy + 40]], 40, '#1a1a1e'); P(E(fx + 10, fy + 40, 30, 30), SKIN, 5); }, { noBar: true });
        g.setTransform(1, 0, 0, 1, 0, 0); for (let i = 0; i < 60; i++) { const x = hash(i) * W + Math.sin(t * 2 + i) * 30, y = ((t - w0) * (380 + 300 * hash(i * 3)) + hash(i * 5) * 900 - 300) % (H + 100); g.save(); g.translate(x, y); g.rotate(t * 4 + i); P(R(-9, -5, 18, 10, 2), ['#ffd23a', '#ff4a4a', '#4ad0ff', '#fff'][i % 4], 0); g.restore(); }
        bigLabel('ПОБЕДА!', 'САБМИШН · UFC 2–0', ss(seg(t, w0, w0 + .2))); stamp('ПЕРВОЕ ПОРАЖЕНИЕ КОБРЫ', 540, 760, -.04, WT('v23', 3), t, 48); }
      vignette(.5); break; }
    case 'champ': { const k = ss(seg(u, .05, .6)), mx = lerp(1300, 720, k); push(540, 1500, 1.1); cage(t, () => {
        fighter(320, 1860, 1.12, { ...ME, guard: false, turn: .5, look: [.8, 0], brow: .3, mouth: 'flat', bruise: 1 });
        fighter(mx, 1860, 1.12, { ...MOLOT, guard: false, walk: k < 1 ? t * 7 : null, turn: -.5, look: [-.8, 0], mouth: 'flat' }); belt(mx + 30, 1860 - 420 * 1.12 * 1.1, .55, -.5); }, { noBar: true });
      g.setTransform(1, 0, 0, 1, 0, 0); bigLabel('МОЛОТ', 'ЧЕМПИОН · 21–0', ss(seg(t, WT('v24', 6) - .1, WT('v24', 6) + .15)), '#ff3b2b'); vignette(.55); break; }
    case 'molot': { g.fillStyle = '#100a0a'; g.fillRect(0, 0, W, H); glowAt(540, 900, 900, 'rgba(255,60,40,.45)'); push(540, 1100, lerp(1.0, 1.07, u));
      const on = t > VO.find(v => v.id === 'v25').t && t < VEND('v25'); fighter(540, 2350, 2.0, { ...MOLOT, guard: false, look: [0, .1], mouth: talkM(t, on), open: .7 }); belt(600, 2350 - 420 * 2.0 * 1.1, 1.0, -.45);
      g.setTransform(1, 0, 0, 1, 0, 0); stamp('ЧЕРЕЗ МЕСЯЦ', 300, 420, -.06, WT('v25', 0), t, 60); stamp('ЗА ПОЯС', 760, 560, .05, WT('v25', 2), t, 70); vignette(.6); break; }
    case 'stare': { g.fillStyle = '#07080e'; g.fillRect(0, 0, W, H); glowAt(300, 950, 600, 'rgba(60,120,255,.3)'); glowAt(800, 950, 600, 'rgba(255,60,40,.35)'); push(540, 1000, lerp(1.0, 1.12, u));
      kid(320, 1020, 2.0, { ...ME, hood: SKIN, bare: true, turn: .8, look: [1, 0], brow: -.8, mouth: 'flat', pupil: .8 }); bruiseAt(320, 1020, 2.0, .8, 1);
      kid(780, 990, 2.3, { ...MOLOT, hood: MOLOT.skin, bare: true, turn: -.8, look: [-1, 0], mouth: 'flat' }); vignette(.65); break; }
    case 'choice': { g.save(); g.beginPath(); g.rect(0, 0, 540, H); g.clip(); g.fillStyle = '#2a0c10'; g.fillRect(0, 0, W, H); glowAt(270, 900, 500, 'rgba(255,200,80,.35)'); belt(270, 900, .7, 0); g.restore();
      g.save(); g.beginPath(); g.rect(540, 0, 540, H); g.clip(); g.fillStyle = '#0c1a3a'; g.fillRect(0, 0, W, H); fighter(810, 1900, .95, { ...ME, dir: 1, turn: .6, look: [.6, 0], brow: -.6, mouth: 'flat', bruise: 1 }); g.restore();
      line([[540, 0], [540, H]], 10, '#fff'); textC('ПРИНЯТЬ', 270, 420, 70, '#ffc83a', 900); textC('ДОКАЗАТЬ', 810, 420, 70, '#fff', 900); shade(.15); break; }
  }
  g.restore();
}
function spaced(txt, x, y, size, col, sp) { g.save(); g.font = `900 ${size}px Rubik`; g.letterSpacing = sp + 'px'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * .16; g.strokeStyle = '#000'; g.strokeText(txt, x + sp / 2, y); g.fillStyle = col; g.fillText(txt, x + sp / 2, y); g.letterSpacing = '0px'; g.restore(); }
const CAPY = t => .84;
const CHAP = { hook: '00 · ДЕНЬ 1', recap: '01 · ВЫБОР', bye: '02 · ПРОЩАНИЕ', flight: '03 · ДОРОГА', vegas: '04 · ЛАС-ВЕГАС', tests: '04 · ЗАМЕРЫ', weak: '04 · ЗАМЕРЫ', spar: '04 · ЛАС-ВЕГАС', down: '04 · ЛАС-ВЕГАС', nobody: '04 · ЛАС-ВЕГАС', camp1: '05 · ЛАГЕРЬ', desert: '05 · ЛАГЕРЬ', drills: '05 · ЛАГЕРЬ', quit: '05 · ЛАГЕРЬ', payback: '05 · ЛАГЕРЬ', retest: '05 · ЗАМЕРЫ', cost: '06 · ЦЕНА', total: '06 · ЦЕНА', call: '06 · ЗВОНОК', walkout: '07 · БОЙ', sub: '07 · БОЙ', tap: '07 · БОЙ', champ: '08 · ЧЕМПИОН', molot: '08 · ЧЕМПИОН', stare: '08 · ЧЕМПИОН', choice: '09 · ВЫБОР' };
function clock(t) {   // the documentary frame from episode 3
  const sh = shotAt(t), tag = { hook: 'ДЕНЬ 1', recap: 'СЕРИЯ 3', bye: 'ДОМА', flight: '14 ЧАСОВ', vegas: 'ЛАС-ВЕГАС', tests: 'ДЕНЬ 1', weak: 'ДЕНЬ 1', spar: 'ДЕНЬ 1', down: 'ДЕНЬ 1', nobody: 'ДЕНЬ 1', camp1: 'НЕДЕЛЯ 1', desert: 'ПУСТЫНЯ · +50°', drills: 'НЕДЕЛЯ 2–8', quit: 'НЕДЕЛЯ 1', payback: 'ДЕНЬ 60', retest: 'ДЕНЬ 60', cost: 'В МЕСЯЦ', total: 'В МЕСЯЦ', call: 'ДО БОЯ 6 НЕДЕЛЬ', walkout: 'UFC · БОЙ', sub: 'РАУНД 1', tap: 'ПОБЕДА', champ: 'ПОСЛЕ БОЯ', molot: 'ПОСЛЕ БОЯ', stare: 'ПОСЛЕ БОЯ', choice: 'ТВОЙ ВЫБОР' }[sh] || '';
  g.save(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 4; const m = 56, c = 46;
  for (const [x, y, dx, dy] of [[m, 150, 1, 1], [W - m, 150, -1, 1], [m, H - 120, 1, -1], [W - m, H - 120, -1, -1]]) { g.beginPath(); g.moveTo(x, y + dy * c); g.lineTo(x, y); g.lineTo(x + dx * c, y); g.stroke(); }
  g.font = '700 30px Rubik'; g.letterSpacing = '4px'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 6; g.strokeStyle = 'rgba(0,0,0,.6)';
  const T = (txt, x, y, al, col) => { g.textAlign = al; g.strokeText(txt, x, y); g.fillStyle = col; g.fillText(txt, x, y); };
  T('ПУТЬ НАВЕРХ · 4', m + 20, 182, 'left', 'rgba(255,255,255,.85)'); T(tag, W - m - 20, 182, 'right', '#ffc83a'); T(CHAP[sh] || '', m + 20, H - 152, 'left', 'rgba(255,255,255,.8)'); g.letterSpacing = '0px';
  P(R(m, H - 104, W - 2 * m, 5, 2), 'rgba(255,255,255,.18)', 0); P(R(m, H - 104, (W - 2 * m) * clamp(t / DUR, 0, 1), 5, 2), '#ffc83a', 0); g.restore();
}
function epEvents() {
  const ev = [{ t: b0('hook') + .2, type: 'pop' }, { t: b0('hook') + .45 + .49 * 1.3, type: 'hit' }, { t: b0('recap'), type: 'flicker', d: .8 }, { t: WT('v1', 3), type: 'pop' },
    { t: b0('flight'), type: 'flicker', d: 1.2 }, { t: WT('v5', 4), type: 'pop' }, { t: b0('down') + .1 + .49 * 1.3, type: 'hit' }, { t: WT('v6', 7), type: 'pop' },
    { t: b0('desert'), type: 'wind', d: b1('quit') - b0('desert') }, { t: b0('drills'), type: 'beat', d: b1('drills') - b0('drills'), bpm: 124 }, { t: WT('v17', 3), type: 'pop' },  { t: WT('v9', 3) + .3, type: 'thud' }, { t: b0('payback') + .1, type: 'pop' },
    { t: b0('call'), type: 'buzz', d: WT('v13', 3) - b0('call') - .1 }, { t: WT('v13', 7), type: 'sting' }, { t: WT('v13', 12), type: 'pop' }, { t: WT('v21', 3), type: 'crowd', d: b1('champ') - WT('v21', 3), chant: 1 }, { t: WT('v22', 5) + .4, type: 'thud' }, { t: WT('v23', 1), type: 'click' }, { t: WT('v23', 1) + .35, type: 'click' }, { t: WT('v23', 1) + .7, type: 'click' }, { t: WT('v23', 2) - .1, type: 'sting' }, { t: WT('v23', 1), type: 'pop' }, { t: WT('v23', 3), type: 'pop' }, { t: b0('champ') + .3, type: 'sting' }, { t: WT('v25', 0), type: 'pop' }, { t: WT('v25', 2), type: 'pop' }, { t: b0('stare'), type: 'heart', d: 1.8 }];
  for (let i = 0; i < 6; i++) ev.push({ t: WT('v4', 4) + i * .12, type: 'pop' });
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
  const sc = Math.min(1, (W - 110) / tot) * (.85 + .15 * pop); g.translate(W / 2, H * CAPY(t)); g.scale(sc, sc); let x = -tot / 2;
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
  clock(t); if (t >= T.choice) choice(t); else captions(t);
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
