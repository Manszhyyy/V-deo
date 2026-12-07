// «Путь наверх 2: Война» · Серия 1 — season 2 opener of the flat 2D sports-drama short about a fictional fighter (no real people, no real organisations).
// Three years after the season-1 finale. You come home: dark, silent; your son's small gloves on the floor. Nobody answers. Blue lights; two covered stretchers
// (one small) — nothing is shown. On the hall mirror in red: «Чемпионы не уходят. Их уносят» — the message from three years ago. The detective: no evidence.
// You know who: Палач. In his gym he smiles: «Соболезную, чемпион…». Your plated hand aches. He leans in: a cage fight without rules, win and he tells the truth.
// «That night the champion died». At dawn an unknown caller: «I saw who came into your house. Come alone». Choice А: the fight / Б: the witness.
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';


const EP = { title: 'ПУТЬ НАВЕРХ 2 · СЕРИЯ 1', next: 'Серия 2 — по вашему выбору' };
const BEATS = [['v1', 'door', 4.0], ['v2', 'gloves', 4.6], ['v3', 'call', 3.3], ['v4', 'lights', 4.8], ['v5', 'small', 3.6], ['v6', 'mirror', 5.0], ['v7', 'past', 5.4], ['v8', 'detective', 3.8],
  ['v9', 'palach', 4.4], ['v11', 'gym', 3.3], ['v12', 'taunt', 3.7], ['v13', 'fist', 3.3], ['v14', 'face', 6.3], ['v15', 'war', 5.1], ['v16', 'phone', 5.0], ['v10', 'choice']];
const CH = [['А', 'Бой без правил с Палачом', '#ff4a4a'], ['Б', 'Ехать к свидетелю одному', '#4ad0ff']];
const RED = { v1: ['слишком', 'тихо.'], v2: ['перчатки', 'сына.'], v3: ['не', 'отвечает.'], v4: ['синие', 'огни.'], v5: ['маленькие.'], v6: ['уносят».'], v7: ['Три', 'года'], v8: ['Улик', 'нет».'],
  v9: ['Палач.'], v11: ['улыбается.'], v12: ['тихо».'], v13: ['болью.'], v14: ['Без', 'правил.'], v15: ['чемпион', 'умер.'], v16: ['один».'] };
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
  if (o.champ) { const cw = Math.min(1, o.champ); g.save(); g.scale(cw, 1); P(R(-128, -286, 256, 56, 14), '#1a1416', 6); for (const sx of [-1, 1]) P(R(sx * 94 - 18, -277, 36, 38, 8), '#e0b030', 4); if (!o.back) { glowAt(0, -258, 90, 'rgba(255,210,80,.35)', .8); P(E(0, -258, 60, 48), '#e8b830', 6); P(E(0, -258, 43, 34), '#f6d870', 4); textC('★', 0, -255, 50, '#b8322a', 900); } g.restore(); }   // the champion's belt worn on the waist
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
// ---------------------------------------------------------------- pieces from episode 4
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
// ---------------------------------------------------------------- episode 5: through the pain
const PALACH = { skin: '#d8a888', bald: true, beard: '#1a1a1a', tattoo: true, ink: true, scar: true, shorts: '#111116', glove: '#8a1a1a', mean: true, pupil: .7, brow: -.4 };
const DOC = { coat: '#f4f6fa', tie: '#2a5ad8', hair: '#9a9a9a', glasses: true };
function spaced(txt, x, y, size, col, sp) { g.save(); g.font = `900 ${size}px Rubik`; g.letterSpacing = sp + 'px'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * .16; g.strokeStyle = '#000'; g.strokeText(txt, x + sp / 2, y); g.fillStyle = col; g.fillText(txt, x + sp / 2, y); g.letterSpacing = '0px'; g.restore(); }
function tapedFist(x, y, s, pulse) {   // a clenched fist seen from the front: four curled fingers, the thumb across them, tape round the wrist and knuckles, the cracked bone glowing
  glowAt(x + 30 * s, y - 20 * s, 200 * s, `rgba(255,30,40,${.25 + .45 * pulse})`, 1); g.save(); g.translate(x, y); g.scale(s, s);
  P(R(-80, 60, 160, 150, 30), SKIN, 7); for (const yy of [90, 130, 170]) line([[-80, yy], [80, yy + 8]], 18, '#f4f0e6');
  P(R(-118, -60, 236, 150, 50), SKIN, 7);
  for (let i = 0; i < 4; i++) { const fx = -88 + i * 58; P(R(fx - 27, -128, 54, 96, 26), SKIN, 7); line([[fx - 14, -70], [fx + 14, -70]], 4, 'rgba(0,0,0,.35)'); P(E(fx, -120, 14, 8), 'rgba(255,255,255,.35)', 0); }
  line([[-120, -20], [120, -10]], 22, '#f4f0e6'); line([[-120, -20], [120, -10]], 4, 'rgba(0,0,0,.12)');
  P(L([[-118, 10], [-40, -20], [40, -10], [30, 30], [-100, 50]]), SKIN, 7); line([[-40, 0], [20, 4]], 4, 'rgba(0,0,0,.3)');
  g.restore(); }
function xrayBox(t, broken, crackK) { glowAt(540, 820, 700, 'rgba(160,210,255,.35)'); P(R(180, 360, 720, 900, 20), '#cfe6ff', 8); P(R(220, 400, 640, 820, 10), '#13233f', 0); const B = '#e8f2ff';
  for (const dx of [-50, 50]) P(R(500 + dx - 22, 900, 44, 300, 22), B, 0); P(E(540, 860, 130, 70), B, 0);
  [[400, 700], [470, 660], [540, 650], [610, 660], [680, 700]].forEach(([x, y], i) => { line([[540 + (i - 2) * 40, 840], [x, y]], 26, B); line([[x, y], [x + (i - 2) * 6, y - 110]], 22, B); line([[x + (i - 2) * 6, y - 120], [x + (i - 2) * 10, y - 200]], 18, B); });
  line([[300, 820], [380, 760]], 26, B); line([[380, 760], [360, 680]], 22, B);
  if (crackK > 0) { g.save(); g.globalAlpha = crackK; if (broken) { line([[555, 770], [600, 735], [585, 720], [625, 700]], 12, '#ff2a3a'); line([[570, 790], [610, 760]], 8, '#ff2a3a'); glowAt(595, 740, 140, 'rgba(255,40,60,.7)', 1); } else line([[575, 760], [590, 745], [580, 730], [598, 712], [588, 700]], 9, '#ff2a3a'); g.restore(); } }
function rank10(t, u) { g.fillStyle = '#0a0c16'; g.fillRect(0, 0, W, H); glowAt(540, 300, 800, 'rgba(200,40,40,.25)'); textC('РЕЙТИНГ UFC', 540, 300, 78, '#fff', 900); textC('ТОП-10', 540, 390, 46, '#ffc83a', 900);
  const top = 500, rh = 92, r = lerp(11, 8, ss(seg(u, .1, .55))), N = ['ГРОМ', 'ВОЛК', 'ХАН', 'ТОРО', 'ЯСТРЕБ', 'ДЖЕКСОН', 'РЕЙ', 'ПАЛАЧ', 'БАРС', 'ЛИС'];
  const rowR = (pos, name, fill) => { const y = top + (pos - 1) * rh; P(R(150, y - 38, 800, 78, 18), fill, 5); textC(name, 560, y + 2, 44, '#fff', 900); };
  for (let i = 1; i <= 11; i++) textC(String(i), 95, top + (i - 1) * rh + 2, 42, i === 11 ? 'rgba(255,255,255,.3)' : 'rgba(255,255,255,.6)', 900);
  N.forEach((n, j) => { const i = j + 1, pos = i + clamp(i + 1 - r, 0, 1); g.save(); g.globalAlpha = clamp(11.6 - pos, 0, 1); rowR(pos, n, n === 'ПАЛАЧ' ? '#3a1a1e' : '#1c2034'); g.restore(); });
  const y = top + (r - 1) * rh; g.save(); g.shadowColor = '#ffd23a'; g.shadowBlur = 30; P(R(140, y - 44, 820, 90, 20), '#b8322a', 7); g.restore(); textC('ТЫ', 560, y + 2, 52, '#fff', 900); }
function combo(dt, seq) {   // seq: [start, move, dur]; moves: jab (left), cross (right), hook, upper, kick, knee; the opponent is rocked at each peak
  const me = { punch: 0, side: 1, style: undefined, kick: 0, knee: 0 }; let hit = 0;
  for (const [st, mv, d] of seq) { const k = (dt - st) / d; if (k <= 0 || k >= 1) continue; const v = Math.sin(Math.PI * k); if (v > .85) hit = 1;
    if (mv === 'kick') me.kick = v; else if (mv === 'knee') me.knee = v; else { me.punch = v; me.side = mv === 'jab' ? -1 : 1; me.style = mv === 'hook' ? 'hook' : mv === 'upper' ? 'upper' : undefined; } }
  return { me, hit };
}
function hallway(t) { g.fillStyle = '#1c2230'; g.fillRect(0, 0, W, H); P(R(0, 1400, W, 520), '#12161e', 0); line([[0, 1400], [W, 1400]], 6); for (let i = 0; i < 3; i++) { P(E(260 + i * 300, 180, 70, 22), '#e8eef8', 4); glowAt(260 + i * 300, 200, 360, 'rgba(230,240,255,.25)'); }
  P(R(0, 300, 230, 1110, 0), '#0c0f16', 0); P(R(220, 300, 26, 1110, 0), '#3a4252', 0); }
function aloneScene(t, u, t0) { g.fillStyle = '#1a1e28'; g.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) { P(R(20 + i * 178, 300, 170, 1000, 6), '#2e3644', 6); P(R(150 + i * 178, 800, 12, 60, 4), '#6a6a70', 3); }
      g.fillStyle = '#12151c'; g.fillRect(0, 1300, W, 620); const fl = Math.sin(t * 23) > .92 || Math.sin(t * 7.3) > .97 ? .35 : 1; const sw = Math.sin(t * .9) * .12;
      g.save(); g.translate(540, 0); g.rotate(sw); line([[0, 0], [0, 170]], 5); P(E(0, 200, 26, 34), fl > .5 ? '#fff4c8' : '#6a6450', 5); g.restore(); glowAt(540 + Math.sin(sw) * 200, 300, 900, `rgba(255,230,160,${.32 * fl})`);
      push(540, 1250, lerp(1.0, 1.14, u)); kid(560, 1080, 1.5, { ...ME, hood: SKIN, bare: true, look: [0, .9], brow: .9, mouth: 'flat', blink: blinkAt(t, 4), bruise: 1 }); bruiseAt(560, 1080, 1.5, 0, 1);
      P(R(40, 1440, 1000, 60, 14), '#6a4a34', 7); P(R(90, 1500, 30, 260, 6), '#4a3424', 5); P(R(960, 1500, 30, 260, 6), '#4a3424', 5);
      P(R(370, 1420, 380, 150, 50), '#1e2a4a', 7); for (const kx of [455, 665]) { P(R(kx - 52, 1540, 104, 230, 40), SKIN, 7); P(E(kx, 1790, 70, 30), '#f4f0e6', 7); }
      P(R(380, 1360, 360, 90, 40), '#f4f0e6', 7); line([[400, 1385], [720, 1392]], 4, 'rgba(0,0,0,.12)'); line([[400, 1420], [720, 1427]], 4, 'rgba(0,0,0,.12)');
      const tr = (t * .6) % 1; if (tr < .7) P(E(560 - 50 * 1.5, 1080 + 30 * 1.5 + tr * 160, 9, 13), 'rgba(120,190,255,.85)', 0);
      g.save(); g.translate(180, 1430); g.rotate(-.05); P(R(-80, -22, 160, 44, 10), '#16161c', 5); g.restore(); if (Math.sin(t * 5) > -.2) { glowAt(180, 1420, 150, 'rgba(80,160,255,.5)', 1); }
      g.setTransform(1, 0, 0, 1, 0, 0); { const kp = ss(seg(t, t0 + 1.2, t0 + 1.6)); if (kp > 0) { g.save(); g.globalAlpha = kp; P(R(110, 360, 420, 150, 24), 'rgba(16,20,30,.92)', 4, 'rgba(255,255,255,.25)'); textC('ПРОПУЩЕННЫЙ', 320, 410, 30, '#ff6a6a', 900); textC('СТАРЫЙ ТРЕНЕР', 320, 465, 36, '#fff', 900); g.restore(); } }
  vignette(.7);
}
// ---------------------------------------------------------------- season 2, episode 1: the war begins
const SON = { skin: '#f3c6a2', hair: '#2a1a14' };
const KGL9 = '#d8322a';
// no tears: narrowed eyes, brows down, small pupils — revenge, nothing else
const COLD = { brow: -1, blink: .6, pupil: .6, mouth: 'flat' };
// a red glint in both eyes (head centre x, y, scale s; a = strength)
function revengeEyes(x, y, s, a, t, lk = [0, 0]) { if (a <= 0) return; const fl = .85 + .15 * Math.sin(t * 6); for (const sx of [-1, 1]) { const ex = x + (sx * 38 + lk[0] * 12) * s, ey = y + (-6 + lk[1] * 6) * s; glowAt(ex, ey, 42 * s, `rgba(255,30,30,${.6 * a * fl})`); g.save(); g.globalAlpha = a; P(E(ex, ey, 6 * s, 4 * s), '#ff2a2a', 0); g.restore(); } }
// rain streaks (a = strength)
function rain(t, a = 1, col = 'rgba(190,210,255,.35)') { g.save(); g.strokeStyle = col; g.lineWidth = 3; g.globalAlpha = a; for (let i = 0; i < 90; i++) { const x = (hash(i) * 1300 + t * 160) % 1300 - 110, y = (hash(i * 7) * 2200 + t * (1500 + hash(i * 3) * 600)) % 2200 - 140; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 14, y + 60); g.stroke(); } g.restore(); }
// the house from the street at night: siding, a window, the front door (open = 0…1), a porch lamp, three steps
function houseFront(t, open, lamp = 1) {
  const sky = g.createLinearGradient(0, 0, 0, 900); sky.addColorStop(0, '#060818'); sky.addColorStop(1, '#141a36'); g.fillStyle = sky; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) P(E(hash(i) * W, hash(i * 3) * 380, 2.5, 2.5), `rgba(255,255,255,${.3 + .5 * hash(i * 5)})`, 0);
  P(L([[-40, 560], [540, 260], [1120, 560]]), '#2a2030', 8); P(R(40, 540, 1000, 1000, 0), '#3a3a52', 7);
  for (let y = 580; y < 1540; y += 46) line([[40, y], [1040, y]], 3, 'rgba(0,0,0,.25)');
  P(R(110, 700, 220, 260, 8), '#0c1024', 7); line([[220, 700], [220, 960]], 6); line([[110, 830], [330, 830]], 6);
  P(R(760, 700, 220, 260, 8), '#0c1024', 7); line([[870, 700], [870, 960]], 6); line([[760, 830], [980, 830]], 6);
  // the doorway: black inside; the door swings in (gets narrower)
  P(R(390, 820, 300, 640, 6), '#05060c', 8); const dw = 300 * (1 - .78 * open); P(R(390, 820, dw, 640, 6), '#6a2a24', 7); if (dw > 60) { P(R(410, 850, dw - 40, 260, 6), null, 4, 'rgba(0,0,0,.35)'); P(E(390 + dw - 30, 1150, 12, 12), '#d8c070', 4); }
  for (let k = 0; k < 3; k++) P(R(350 - k * 26, 1460 + k * 26, 380 + k * 52, 28, 4), '#5a5a64', 5);
  P(R(0, 1540, W, 400, 0), '#1a1c26', 0); line([[0, 1540], [W, 1540]], 6);
  const fl = lamp * (Math.sin(t * 23) > .92 ? .3 : 1); line([[760, 760], [760, 800]], 6); P(E(760, 820, 26, 20), fl > .5 ? '#fff0c0' : '#6a6050', 5); glowAt(760, 840, 380, `rgba(255,225,150,${.32 * fl})`);
}
// the hallway inside: dark wall, a door frame, wooden floor, a cold moon beam from the left
// the family's living room at night (the light is off): wallpaper, a window with curtains and the moon, a shelf with books and a small trophy,
// a sofa with cushions, a floor lamp, a plant, a rug on the wooden floor and the son's toys on it (a car, blocks, a teddy bear, a ball, a little punching bag). F = floor line
function hall9(t, a = 1, F = 1300) {
  g.fillStyle = '#2e2a40'; g.fillRect(0, 0, W, F); for (let x = 0; x < W; x += 54) P(R(x, 0, 18, F, 0), 'rgba(255,255,255,.035)', 0);
  P(R(0, F - 60, W, 60, 0), '#26223a', 0); line([[0, F - 60], [W, F - 60]], 4, 'rgba(0,0,0,.35)');
  // window (right) with the night outside, the moon, curtains
  const wx = 690, wy = F - 900; P(R(wx, wy, 300, 400, 8), '#0c1430', 8); P(E(wx + 210, wy + 110, 42, 42), '#f4f0d8', 0); glowAt(wx + 210, wy + 110, 160, 'rgba(240,240,210,.25)');
  for (let i = 0; i < 8; i++) P(E(wx + 30 + hash(i) * 240, wy + 40 + hash(i * 3) * 300, 2.5, 2.5), 'rgba(255,255,255,.6)', 0); line([[wx + 150, wy], [wx + 150, wy + 400]], 8); line([[wx, wy + 200], [wx + 300, wy + 200]], 8);
  P(R(wx - 20, wy + 400, 340, 26, 6), '#d8d0c0', 6); line([[wx - 60, wy - 30], [wx + 360, wy - 30]], 8, '#6a4a2a');
  for (const [cx, d] of [[wx - 40, 1], [wx + 340, -1]]) P(L([[cx - 40, wy - 30], [cx + 40, wy - 30], [cx + 40 + d * 20, wy + 460], [cx - 40 + d * 20, wy + 460]]), '#7a2a3a', 6);
  // shelf (left) with books, a frame and a small gold trophy
  P(R(70, F - 830, 380, 22, 4), '#7a5230', 6); const bc = ['#b8322a', '#2a5ad8', '#e8c040', '#2a8a5a', '#8a5aa8', '#d87a2a'];
  for (let i = 0; i < 6; i++) P(R(90 + i * 34, F - 830 - 90 - (i % 3) * 14, 28, 90 + (i % 3) * 14, 3), bc[i], 4);
  P(L([[330, F - 830], [360, F - 900], [400, F - 900], [430, F - 830]]), '#e8b830', 5); P(E(380, F - 920, 34, 26), '#e8b830', 5); P(R(355, F - 852, 50, 22, 4), '#b88a20', 4);
  // floor
  P(R(0, F, W, H - F, 0), '#5a3a26', 0); line([[0, F], [W, F]], 6); for (let y = F + 70; y < H; y += 80) line([[0, y], [W, y]], 3, 'rgba(0,0,0,.25)'); for (let i = 0; i < 12; i++) line([[(i * 233) % W, F + 70 * (1 + i % 6)], [(i * 233) % W, F + 70 * (2 + i % 6)]], 3, 'rgba(0,0,0,.2)');
  // sofa (left), floor lamp, plant (right corner)
  P(R(40, F - 330, 600, 190, 40), '#4a5a7a', 7); P(R(20, F - 190, 640, 150, 30), '#56688c', 7); P(R(0, F - 250, 90, 230, 30), '#4a5a7a', 7); P(R(590, F - 250, 90, 230, 30), '#4a5a7a', 7);
  P(R(110, F - 300, 150, 120, 30), '#d8a050', 6); P(R(400, F - 300, 150, 120, 30), '#b8322a', 6); for (const x of [60, 620]) P(R(x - 10, F - 40, 20, 40, 4), '#2a1a10', 4);
  line([[740, F], [740, F - 520]], 8, '#2a2a30'); P(E(740, F, 50, 12), '#2a2a30', 4); P(L([[680, F - 520], [800, F - 520], [770, F - 610], [710, F - 610]]), '#e8dcc0', 6);
  P(R(940, F - 110, 100, 110, 14), '#b8643a', 6); for (let i = 0; i < 6; i++) { const an = -1.2 + i * .45; P(E(990 + Math.cos(an) * 60, F - 160 + Math.sin(an) * 50 - 30, 26, 60, an + 1.6), '#2a7a4a', 5); }
  // rug and toys
  P(E(540, F + 300, 460, 150), '#8a3a4a', 6); P(E(540, F + 300, 380, 110), null, 5, '#d8a050');
  const ty = F + 300; P(R(250, ty - 30, 120, 50, 14), '#d8322a', 5); P(R(280, ty - 64, 60, 40, 10), '#6aa8ff', 4); for (const dx of [270, 350]) P(E(dx, ty + 24, 18, 18), '#1a1a20', 4);
  for (const [bx, by, c, ch] of [[700, ty + 10, '#e8c040', 'А'], [770, ty + 10, '#2a8a5a', 'Б'], [735, ty - 56, '#2a5ad8', 'В']]) { P(R(bx - 32, by - 32, 64, 64, 6), c, 5); textC(ch, bx, by + 2, 36, '#fff', 900); }
  P(E(880, ty - 30, 46, 50), '#b88050', 5); P(E(880, ty - 100, 40, 38), '#b88050', 5); for (const sx of [-1, 1]) P(E(880 + sx * 30, ty - 130, 14, 14), '#b88050', 4); P(E(866, ty - 104, 5, 5), INK, 0); P(E(894, ty - 104, 5, 5), INK, 0);
  P(E(180, ty + 70, 40, 40), '#f4f0e6', 5); line([[150, ty + 50], [210, ty + 90]], 5, '#b8322a');
  line([[870, F - 10], [870, F - 380]], 7, '#2a2a30'); line([[870, F - 380], [930, F - 380]], 6, '#2a2a30'); P(R(900, F - 370, 64, 150, 24), '#d8322a', 6); P(E(870, F - 6, 44, 10), '#2a2a30', 4);
  beam([[wx, wy + 400], [wx + 300, wy + 400], [700, H], [100, H]], '#a8c0ff', .06 * a);
}
// small red kids' gloves lying on the floor
function smallGlove(x, y, s, rot, col = KGL9) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); P(R(-96, -30, 54, 60, 10), '#f2f2f2', 6); P(E(0, 0, 72, 56), col, 6); P(E(18, -46, 32, 20, .4), col, 5); P(E(10, -14, 30, 14, .3), 'rgba(255,255,255,.18)', 0); g.restore(); }
// the family photo in a frame: the hero, the wife, the son
function familyPhoto(x, y, s, warm = 1) { g.save(); g.translate(x, y); g.scale(s, s); P(R(-230, -170, 460, 340, 14), '#8a6a3a', 8); P(R(-200, -140, 400, 280, 6), warm ? '#e8c890' : '#6a6a7a', 4);
  head(-110, 0, .5, { ...ME, mouth: 'smile', look: [.2, 0] }); head(100, -6, .48, { mom: true, mouth: 'smile', look: [-.2, 0] }); head(0, 60, .36, { hair: SON.hair, mouth: 'smile', look: [0, 0] }); g.restore(); }
// a medic: dark-blue uniform, a cap, seen as a soft silhouette
function medic(x, yf, s, dir = 1) { g.save(); g.translate(x, yf); g.scale(s * dir, s); for (const sx of [-1, 1]) P(R(sx * 40 - 26, -220, 52, 220, 18), '#141c34', 5); P(R(-90, -470, 180, 280, 50), '#1c2a4c', 6); P(R(-70, -400, 140, 16, 4), '#c8d4f0', 0);
  P(E(0, -540, 66, 70), '#c89a7a', 6); P(R(-74, -610, 148, 50, 20), '#1c2a4c', 6); P(R(10, -580, 90, 18, 8), '#1c2a4c', 4); g.restore(); }
// a stretcher with a white sheet over it (no body shown, just the folds); w = length
function stretcher(x, y, w, a = 1) { g.save(); g.globalAlpha = a; P(R(x - w / 2, y, w, 18, 6), '#9aa0aa', 5); for (const dx of [-w / 2 + 30, w / 2 - 30]) { line([[x + dx, y + 18], [x + dx, y + 70]], 6, '#6a6e78'); P(E(x + dx, y + 78, 12, 12), '#2a2a30', 4); }
  const f = Math.min(1, w / 300); P(L([[x - w / 2 - 10, y + 6], [x - w / 2 + 10, y - 50 * f, x - w / 2 + 70 * f, y - 64 * f], [x + w / 2 - 40 * f, y - 58 * f], [x + w / 2 + 6, y - 40 * f, x + w / 2 + 12, y + 6]]), '#eef2f8', 6);
  for (let i = 1; i < 4; i++) line([[x - w / 2 + i * w / 4, y - 56 * f + i * 2], [x - w / 2 + i * w / 4 + 10, y + 4]], 3, 'rgba(120,140,170,.45)'); g.restore(); }
// an ambulance from behind: white body, a red stripe, the rear doors open, a light bar
function ambulance(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); P(R(-260, -420, 520, 400, 30), '#eceff4', 8); P(R(-260, -250, 520, 40, 0), '#c8202a', 0); line([[-260, -250], [260, -250]], 4, 'rgba(0,0,0,.2)');
  P(R(-200, -380, 400, 330, 10), '#0c1222', 6); glowAt(0, -220, 220, 'rgba(200,220,255,.25)'); P(R(-320, -390, 110, 360, 10), '#e4e8ee', 7); P(R(210, -390, 110, 360, 10), '#e4e8ee', 7);
  P(R(-140, -460, 280, 44, 12), '#1a1a22', 6); const ph = Math.sin(t * 9) > 0; P(R(-130, -452, 120, 28, 8), ph ? '#ff2a3a' : '#5a1218', 0); P(R(10, -452, 120, 28, 8), ph ? '#2a4a8a' : '#2a8aff', 0);
  for (const dx of [-190, 190]) P(E(dx, 0, 46, 46), '#1a1a20', 6); g.restore(); }
// police lights washing the scene: red and blue swaps
function sirens(t, a = 1) { const ph = Math.sin(t * 7.5) > 0; glowAt(ph ? 200 : 880, 700, 900, ph ? `rgba(255,30,50,${.28 * a})` : `rgba(40,90,255,${.32 * a})`); glowAt(ph ? 880 : 200, 900, 600, ph ? `rgba(40,90,255,${.12 * a})` : `rgba(255,30,50,${.1 * a})`); }
function policeTape(y, rot) { g.save(); g.translate(540, y); g.rotate(rot); P(R(-800, -34, 1600, 68, 0), '#f2c81a', 5); g.font = '900 34px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; for (let i = -3; i <= 3; i++) g.fillText('НЕ ПЕРЕСЕКАТЬ', i * 380, 2); g.restore(); }
// red letters written on a mirror, revealed letter by letter (k = 0…1), with thin drips
function redWords(lines, x, y, size, k, col = '#d81a24') { g.save(); g.font = `900 ${size}px Rubik`; g.textAlign = 'center'; g.textBaseline = 'middle'; const all = lines.join(''); let shown = Math.floor(all.length * k), yy = y;
  for (const ln of lines) { const n = Math.max(0, Math.min(ln.length, shown)); shown -= ln.length; if (n > 0) { const full = g.measureText(ln).width, part = ln.slice(0, n); g.textAlign = 'left'; g.shadowColor = 'rgba(255,0,20,.5)'; g.shadowBlur = 14; g.fillStyle = col; g.fillText(part, x - full / 2, yy);
      g.shadowBlur = 0; for (let i = 0; i < n; i += 3) { const px = x - full / 2 + g.measureText(ln.slice(0, i)).width + 10, dl = 14 + hash(i * 13 + yy) * 50; P(R(px, yy + size * .3, 5, dl, 2), col, 0); } } yy += size * 1.25; }
  g.restore(); }
// the detective: a long grey-brown coat, a notebook
function detective(x, yf, s, o = {}) { scout(x, yf, s, { coat: '#5e5446', tie: '#2a2a30', hair: '#3a2a1e', glasses: false, mouth: o.mouth || 'flat', look: o.look || [0, 0] }); }
// Палач's gym: a dark red wall with his name, heavy bags, a black mat
function palachGym(t) { g.fillStyle = '#2a0c10'; g.fillRect(0, 0, W, H); glowAt(540, 300, 700, 'rgba(255,60,40,.22)');
  g.save(); g.font = '900 150px Rubik'; g.textAlign = 'center'; g.fillStyle = 'rgba(0,0,0,.35)'; g.fillText('ПАЛАЧ', 540, 520); g.restore(); spaced('ЗАЛ ПАЛАЧА', 540, 360, 44, '#ff4a3a', 10);
  for (const x of [110, 970]) { line([[x, 0], [x, 640]], 6); P(R(x - 64, 640, 128, 400, 48), '#141418', 7); P(R(x - 64, 760, 128, 30, 0), '#8a1a1a', 0); }
  P(R(0, 1340, W, 580, 0), '#101014', 0); line([[0, 1340], [W, 1340]], 7); P(R(0, 1340, W, 22, 0), '#8a1a1a', 0); }
// a phone held up: the call screen of an unknown caller (accept / decline)
function callScreen(t, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); const sh = Math.sin(t * 50) * 3; g.translate(sh, 0);
  P(R(-180, -330, 360, 660, 50), '#0c0c10', 8); P(R(-160, -306, 320, 612, 36), '#1a2440', 0); glowAt(0, -60, 260, 'rgba(120,170,255,.25)');
  g.font = '700 30px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#c8d4f0'; g.fillText('Входящий вызов', 0, -230); P(E(0, -110, 64, 64), '#3a4664', 4); g.font = '900 64px Rubik'; g.fillStyle = '#fff'; g.fillText('?', 0, -106);
  g.font = '900 36px Rubik'; g.fillText('Неизвестный', 0, 10); g.font = '600 28px Rubik'; g.fillStyle = '#8a96b8'; g.fillText('05:12', 0, 56);
  const r = 1 + .08 * Math.sin(t * 8); P(E(-90, 200, 46 * r, 46 * r), '#e8443c', 5); P(E(90, 200, 46 * r, 46 * r), '#2ac85a', 5); line([[-112, 206], [-68, 194]], 9, '#fff'); line([[72, 190], [90, 210, 110, 190]], 8, '#fff');
  P(E(-196, 120, 44, 50), SKIN, 5); P(E(196, 120, 44, 50), SKIN, 5); g.restore(); }
function scene(t) {
  const s = shotAt(t), u = clamp(seg(t, b0(s), b1(s)), 0, 1), dt = t - b0(s); g.save();
  switch (s) {
    case 'door': { const op = ss(seg(t, WT('v1', 1), WT('v1', 3) + .4)), walk = ss(seg(u, 0, .45));
      g.save(); push(540, 1100, lerp(1, 1.12, u)); houseFront(t, op, 1);
      civ(lerp(980, 560, walk), 1560, .82, { bag: true, face: { look: [-.4, -.1], brow: op > .5 ? .5 : .1, mouth: 'flat' } }); g.restore();
      const k2 = eo(seg(t, b0('door') + .1, b0('door') + .5)); if (k2 > 0) { g.save(); g.globalAlpha = k2 * (1 - ss(seg(u, .55, .75))); g.translate(540, 470); g.scale(1 + .4 * (1 - k2), 1 + .4 * (1 - k2)); g.rotate(-.04); P(R(-270, -90, 540, 180, 22), '#c0141c', 9, '#fff'); textC('2 СЕЗОН', 0, 6, 104, '#fff', 900); g.restore(); }
      vignette(.55); break; }
    case 'gloves': { const tM = WT('v2', 5) - .1;   // the gloves on the dark floor; then «Утром…» a warm memory
      if (t < tM) { hall9(t, 1, 1000); shade(.2); push(540, 1300, lerp(1, 1.1, seg(t, b0('gloves'), tM)));
        glowAt(530, 1140, 420, 'rgba(160,190,255,.22)'); smallGlove(450, 1120, 1.25, -.4); smallGlove(610, 1150, 1.25, .5); P(R(530, 1190, 160, 26, 8), '#2a5ad8', 5); textC('МИША', 610, 1203, 18, '#fff', 900); }
      else { const mk = ss(seg(t, tM, tM + .4)); basement(t); g.fillStyle = `rgba(255,190,110,${.28 * mk})`; g.fillRect(0, 0, W, H); glowAt(540, 900, 800, 'rgba(255,220,150,.35)', mk);
        const pk = Math.max(0, Math.sin(dt * 7)) ** 2; fighter(700, 1560, .95, { ...ME, guard: false, turn: -.5, look: [-.7, .4], mouth: 'smile', glove: '#1a1a1e' });
        fighter(390, 1560, .5, { ...SON, shorts: '#2a5ad8', glove: KGL9, dir: 1, turn: .6, look: [.8, -.2], mouth: pk > .5 ? 'o' : 'smile', open: .5, punch: pk, side: 1 });
        g.fillStyle = `rgba(30,18,10,${.18})`; g.fillRect(0, 0, W, H); textC('УТРОМ', 540, 330, 60, 'rgba(255,230,190,.9)', 900); }
      vignette(.55); break; }
    case 'call': { hall9(t); shade(.35); familyPhoto(300, 760, .9, 1); glowAt(300, 760, 300, 'rgba(255,220,160,.12)');
      const on = t > WT('v3', 1) && t < WT('v3', 6), open = on ? .6 + .3 * Math.abs(Math.sin(t * 6)) : .2;
      kid(700, 960, 1.55, { ...ME, hood: '#3a3a46', look: [-.5, -.1], mouth: on ? 'o' : 'flat', open, brow: .7 + .2 * Math.sin(t * 3), tremble: t > WT('v3', 6) ? t : 0 });
      bubble('АНЯ?', 340, 470, ss(seg(t, WT('v3', 2), WT('v3', 2) + .2)) * (1 - ss(seg(t, WT('v3', 5), WT('v3', 5) + .3))), 1);
      bubble('МИША?', 400, 470, ss(seg(t, WT('v3', 4) + .3, WT('v3', 4) + .5)) * (1 - ss(seg(t, WT('v3', 7) - .2, WT('v3', 7)))), 1);
      vignette(.6); break; }
    case 'lights': { const blu = ss(seg(t, WT('v4', 4), WT('v4', 4) + .4)), cr = ss(seg(t, WT('v4', 8) - .2, b1('lights')));
      houseFront(t, .95, 0); g.fillStyle = 'rgba(6,8,24,.35)'; g.fillRect(0, 0, W, H); sirens(t, blu);
      medic(lerp(230, 340, cr), 1600, .6, 1); stretcher(lerp(440, 550, cr), 1300, 280, blu); medic(lerp(650, 760, cr), 1600, .6, -1);
      civ(950, 1590, .56, { face: { ...COLD, look: [-.6, .2] } }); policeTape(1500, -.04); rain(t, .6); vignette(.6); break; }
    case 'small': { g.fillStyle = '#0a0c18'; g.fillRect(0, 0, W, H); sirens(t, .7); P(R(0, 1480, W, 440, 0), '#14161e', 0); line([[0, 1480], [W, 1480]], 6);
      ambulance(540, 1480, 1.25, t); const t2 = WT('v5', 2) - .1, k1 = ss(seg(t, b0('small'), t2)), k2 = ss(seg(t, t2, b1('small')));
      if (k1 < 1) stretcher(540, lerp(1330, 1180, k1), 330, 1 - ss(seg(k1, .8, 1)));
      if (t > t2) { medic(lerp(900, 720, k2), 1480, .72, -1); stretcher(lerp(780, 600, k2), 1180, 150, 1); }
      rain(t, .7); g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(0, 0, W, H); vignette(.65); break; }
    case 'mirror': { hall9(t, .5); shade(.4); P(R(250, 380, 580, 860, 26), '#6a5a3a', 9); P(R(276, 406, 528, 808, 14), '#2a3448', 0);
      g.save(); rr(276, 406, 528, 808, 14); g.clip(); glowAt(540, 800, 500, 'rgba(160,190,255,.12)'); kid(540, 980, 1.35, { ...ME, ...COLD, hood: '#3a3a46', look: [0, -.2] }); revengeEyes(540, 980, 1.35, ss(seg(t, VEND('v6') - .6, VEND('v6'))), t); g.fillStyle = 'rgba(40,60,90,.35)'; g.fillRect(276, 406, 528, 808);
      line([[300, 430], [420, 560]], 6, 'rgba(255,255,255,.12)'); line([[330, 430], [520, 650]], 4, 'rgba(255,255,255,.08)'); g.restore();
      const k = ss(seg(t, WT('v6', 6) - .2, VEND('v6') - .2)); redWords(['ЧЕМПИОНЫ', 'НЕ УХОДЯТ.', 'ИХ УНОСЯТ.'], 540, 560, 72, k); if (k > .98) glowAt(540, 700, 520, `rgba(255,20,30,${.1 + .06 * Math.sin(t * 5)})`);
      vignette(.6); break; }
    case 'past': { g.fillStyle = '#05060c'; g.fillRect(0, 0, W, H); glowAt(540, 820, 700, 'rgba(120,150,255,.16)');
      const x0 = 250, y0 = 360, pw = 580, ph = 900; P(R(x0, y0, pw, ph, 60), '#0c0c10', 8); P(R(x0 + 24, y0 + 30, pw - 48, ph - 60, 40), '#d8dae2', 0);
      P(R(x0 + 24, y0 + 30, pw - 48, 110, 40), '#c4c8d2', 0); P(E(x0 + 90, y0 + 85, 30, 30), '#9aa0ac', 0); g.save(); g.font = '700 30px Rubik'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText('Неизвестный номер', x0 + 140, y0 + 85); g.restore();
      P(R(x0 + 50, y0 + 360, pw - 100, 190, 30), '#ffffff', 5, '#c8ccd6'); g.save(); g.font = '900 42px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#b8322a'; g.fillText('Чемпионы не уходят.', x0 + pw / 2, y0 + 422); g.fillText('Их уносят.', x0 + pw / 2, y0 + 488); g.restore();
      g.fillStyle = 'rgba(200,190,170,.18)'; g.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) line([[0, (dt * 300 + i * 337) % H], [W, (dt * 300 + i * 337) % H]], 2, 'rgba(255,255,255,.08)');
      const k = eo(seg(t, WT('v7', 5) - .1, WT('v7', 5) + .3)); if (k > 0) { g.save(); g.globalAlpha = k; g.translate(540, 300); g.rotate(-.04); P(R(-260, -60, 520, 120, 16), '#ffc83a', 7); textC('3 ГОДА НАЗАД', 0, 4, 56, INK, 900); g.restore(); }
      vignette(.6); break; }
    case 'detective': { hall9(t, .3); g.fillStyle = 'rgba(255,240,210,.08)'; g.fillRect(0, 0, W, H); sirens(t, .35);
      const talk = t > WT('v8', 3) && t < VEND('v8');
      detective(330, 1640, .95, { mouth: talkM(t, talk), look: [.6, 0] });
      civ(790, 1640, .95, { face: { ...COLD, look: [-.6, 0] } });
      const kb = ss(seg(t, WT('v8', 6), WT('v8', 6) + .25)); if (kb > 0) bubble('УЛИК НЕТ', 330, 420, kb, 1);
      vignette(.55); break; }
    case 'palach': { g.fillStyle = '#120408'; g.fillRect(0, 0, W, H); const kz = ss(seg(t, WT('v9', 5) - .15, WT('v9', 5) + .35)); glowAt(540, 900, 900, `rgba(255,30,30,${.15 + .3 * kz})`);
      for (const [x, ph] of [[300, 0], [780, 2]]) beam([[x - 20, 0], [x + 20, 0], [540 + Math.sin(t + ph) * 120 + 260, 1500], [540 + Math.sin(t + ph) * 120 - 260, 1500]], '#ffd0c8', .08);
      g.save(); push(540, 1000, lerp(1.25, 1, kz)); g.globalAlpha = .15 + .85 * kz; kid(540, 900, 2.1, { ...PALACH, hood: '#141414', look: [0, .1], mouth: 'smile', brow: -1 }); g.restore();
      if (kz > .5) spaced('ПАЛАЧ', 540, 400, 110, '#ff3a3a', 18);
      const kr = ss(seg(t, WT('v9', 13) - .1, WT('v9', 13) + .25)); if (kr > 0) stamp('РЕВАНШ?', 540, 1180, .06, WT('v9', 13) - .1, t, 60);
      vignette(.6); break; }
    case 'gym': { palachGym(t); const k = ss(seg(u, 0, .6));
      civ(lerp(-150, 270, k), 1700, .9, { face: { ...COLD, look: [.7, 0] } });
      fighter(lerp(980, 760, ss(seg(t, WT('v11', 5), WT('v11', 6) + .3))), 1720, .95, { ...PALACH, dir: -1, turn: -.5, guard: false, look: [-.7, 0], mouth: t > WT('v11', 9) ? 'smile' : 'flat', brow: -.6 });
      vignette(.55); break; }
    case 'taunt': { palachGym(t); shade(.35); push(540, 900, lerp(1, 1.06, u)); const on = t < VEND('v12');
      kid(540, 880, 2.0, { ...PALACH, hood: '#141414', look: [.2, .1], mouth: on && Math.sin(t * 17) > -.2 ? 'o' : 'smile', open: .5, brow: -.8 });
      g.save(); g.globalAlpha = .9; P(E(150, 1500, 260, 300), '#0a0a10', 0); P(E(150, 1240, 150, 160), '#0a0a10', 0); g.restore();   // your shoulder and the back of your head in the foreground
      vignette(.6); break; }
    case 'fist': { g.fillStyle = '#0c0608'; g.fillRect(0, 0, W, H); const pulse = .5 + .5 * Math.sin(t * 10), k = ss(seg(t, WT('v13', 1), WT('v13', 2) + .2));
      glowAt(540, 820, 600, `rgba(255,40,30,${.12 + .2 * k * pulse})`); g.save(); push(540, 820, lerp(1, 1.08, u)); tapedFist(540, 860, 2.4, k * pulse); g.restore();
      if (t > WT('v13', 5)) { const kk = ss(seg(t, WT('v13', 5), WT('v13', 5) + .3)); g.save(); g.globalAlpha = kk; for (const [x, y] of [[420, 640], [660, 640]]) { P(R(x - 50, y - 14, 100, 28, 6), '#b8c4d8', 4); for (const d of [-30, 0, 30]) P(E(x + d, y, 6, 6), '#5a6478', 0); } textC('ПЛАСТИНЫ', 540, 420, 52, '#ff5a4a', 900); g.restore(); }
      vignette(.6); break; }
    case 'face': { palachGym(t); shade(.45); const lean = ss(seg(t, WT('v14', 0), WT('v14', 1) + .3)), cg = ss(seg(t, WT('v14', 8) - .1, WT('v14', 8) + .4));
      if (cg > 0) { g.save(); g.globalAlpha = cg * .85; for (let r = 0; r < 16; r++) for (let i = 0; i < 18; i++) { const x = i * 64 + (r % 2) * 32 - 20, y = 120 + r * 66; P(E(x, y, 24, 28), null, 3, 'rgba(160,170,200,.5)'); } g.restore(); }
      glowAt(260, 900, 520, 'rgba(60,140,255,.25)'); glowAt(820, 900, 520, 'rgba(255,40,40,.3)');
      kid(270, 960, 1.6, { ...ME, ...COLD, hood: '#3a3a46', look: [.8, 0] }); revengeEyes(270, 960, 1.6, .7, t, [.8, 0]);
      const on = t > WT('v14', 2) && t < VEND('v14'); kid(lerp(860, 790, lean), 940, 1.65, { ...PALACH, hood: '#141414', look: [-.8, 0], mouth: talkM(t, on), open: .6, brow: -1 });
      const kb = ss(seg(t, WT('v14', 9) - .1, WT('v14', 9) + .2)); if (kb > 0) stamp('БЕЗ ПРАВИЛ', 540, 400, -.05, WT('v14', 9) - .1, t, 70);
      vignette(.6); break; }
    case 'war': { const tW = WT('v15', 5) - .05, kw = ss(seg(t, tW, tW + .35));
      g.fillStyle = '#05060e'; g.fillRect(0, 0, W, H); line([[760, 300], [760, 1500]], 12, '#1a1c24'); line([[760, 300], [640, 300]], 10, '#1a1c24'); P(E(630, 320, 40, 22), '#fff0c0', 5); beam([[600, 330], [660, 330], [880, 1500], [380, 1500]], '#ffe6b0', .12);
      P(R(0, 1500, W, 420, 0), '#0c0e16', 0); line([[0, 1500], [W, 1500]], 5, '#2a2a36'); P(E(630, 1500, 260, 26), 'rgba(255,230,170,.12)', 0);
      if (kw < 1) { civ(630, 1500, .95, { face: { ...COLD, look: [0, .2] } }); }
      if (kw > 0) { g.save(); g.globalAlpha = kw; g.fillStyle = 'rgba(80,0,0,.55)'; g.fillRect(0, 0, W, H); glowAt(540, 900, 800, 'rgba(255,20,20,.35)'); kid(540, 900, 2.0, { ...ME, ...COLD, hood: '#1a1a22', look: [0, 0] }); revengeEyes(540, 900, 2.0, 1, t); g.restore(); }
      rain(t, 1);
      const kt = ss(seg(t, WT('v15', 3) - .1, WT('v15', 3) + .3)); if (kt > 0 && kw < 1) { g.save(); g.globalAlpha = kt * (1 - kw); spaced('ЧЕМПИОН УМЕР', 540, 420, 70, '#ffffff', 8); g.restore(); }
      if (kw > 0) { const sc = 1 + 1.2 * (1 - eo(kw)); g.save(); g.translate(540, 420); g.scale(sc, sc); g.rotate(-.05); g.globalAlpha = kw; P(R(-300, -100, 600, 200, 24), '#c0141c', 10, '#ffffff'); textC('ВОЙНА', 0, 8, 130, '#ffffff', 900); g.restore(); if (t - tW < .25) { g.fillStyle = `rgba(255,255,255,${.35 * (1 - (t - tW) / .25)})`; g.fillRect(0, 0, W, H); } }
      vignette(.6); break; }
    case 'phone': { g.fillStyle = '#0a1024'; g.fillRect(0, 0, W, H); const dawn = g.createLinearGradient(0, 0, 0, 900); dawn.addColorStop(0, 'rgba(255,140,90,0)'); dawn.addColorStop(1, 'rgba(255,140,90,.18)'); g.fillStyle = dawn; g.fillRect(0, 0, W, 900);
      P(R(120, 260, 260, 170, 6), '#3a4a6a', 6); for (const bx of [185, 250, 315]) line([[bx, 262], [bx, 428]], 6, '#0a0a10'); glowAt(250, 340, 260, 'rgba(255,170,120,.22)');
      const ring = t < WT('v16', 5);
      kid(300, 1000, 1.45, { ...ME, ...COLD, hood: '#3a3a46', look: [.7, .1] });
      callScreen(ring ? t : 0, 720, 900, ring ? 1 : .92);
      if (!ring) { const kb = ss(seg(t, WT('v16', 5), WT('v16', 5) + .25)); glowAt(720, 900, 400, `rgba(80,200,120,${.2 * kb})`); }
      if (t > WT('v16', 14) - .1) stamp('ОДИН', 540, 1250, -.06, WT('v16', 14) - .1, t, 66);
      vignette(.55); break; }
    case 'choice': { g.fillStyle = '#05050a'; g.fillRect(0, 0, W, H); break; }
  }
  g.restore();
}
function cardWin(x, y, w, Y0, draw) { const sc = w / W; g.save(); g.translate(x, y); g.scale(sc, sc); g.translate(0, -Y0); draw(); g.restore(); }
function cardA(t, x, y, w, h) {   // А: the cage without rules — the hero and Палач face to face behind the chain-link
  cardWin(x, y, w, 1000, () => { cage(t, () => { glowAt(330, 1300, 420, 'rgba(60,140,255,.35)'); glowAt(760, 1300, 420, 'rgba(255,40,40,.4)');
    fighter(370, 1820, 1.0, { ...ME, ...COLD, dir: 1, turn: .6, look: [.8, 0] });
    fighter(715, 1820, 1.0, { ...PALACH, dir: -1, turn: -.6, look: [-.8, 0], mouth: 'smile', brow: -1 }); }, { noBar: true }); });
  g.save(); g.font = '900 60px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000'; g.strokeText('БЕЗ ПРАВИЛ', x + w / 2, y + 70); g.fillStyle = '#ff3a3a'; g.fillText('БЕЗ ПРАВИЛ', x + w / 2, y + 70); g.restore(); }
function cardB(t, x, y, w, h) {   // Б: a dark empty lot at night: a car's headlights, a hooded stranger under a lamp
  cardWin(x, y, w, 900, () => { g.fillStyle = '#060a18'; g.fillRect(0, 0, W, H); P(R(0, 1500, W, 420, 0), '#10141e', 0); line([[740, 700], [740, 1500]], 12, '#1a1c24'); line([[740, 700], [640, 700]], 10, '#1a1c24'); P(E(630, 720, 36, 20), '#fff0c0', 5); beam([[600, 730], [660, 730], [840, 1500], [430, 1500]], '#ffe6b0', .14);
    P(E(640, 1080, 70, 80), '#050508', 0); P(R(540, 1140, 200, 360, 60), '#050508', 0); P(L([[580, 1040], [640, 960], [700, 1040]]), '#050508', 0);
    P(R(60, 1330, 360, 150, 30), '#1a2238', 6); P(R(110, 1250, 240, 100, 24), '#1a2238', 6); for (const dx of [130, 350]) P(E(dx, 1480, 40, 40), '#0a0a10', 5); beam([[420, 1380], [420, 1440], [1100, 1600], [1100, 1150]], '#fff6d8', .16);
    civ(260, 1700, .7, { face: { look: [.8, -.2], brow: .4, mouth: 'flat' } }); });
  g.save(); g.font = '900 60px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000'; g.strokeText('СВИДЕТЕЛЬ', x + w / 2, y + 70); g.fillStyle = '#4ad0ff'; g.fillText('СВИДЕТЕЛЬ', x + w / 2, y + 70); g.restore(); }
function choice2(t) {
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 70px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('ЧТО ТЫ ВЫБЕРЕШЬ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('ЧТО ТЫ ВЫБЕРЕШЬ?', W / 2 - 70, 250); g.restore();
  const C = [['А', 'БОЙ БЕЗ ПРАВИЛ С ПАЛАЧОМ', '#e8443c', cardA], ['Б', 'НОЧЬЮ К СВИДЕТЕЛЮ ОДНОМУ', '#2a7ae8', cardB]];
  C.forEach(([Lt, txt, col, draw], i) => { const t0 = VO10().t + [0, OPTB()][i], uu = eo(seg(t, t0, t0 + .4)); if (uu <= 0) return; const x = 80, y = 320 + i * 600, w = W - 220, h = 570;
    g.save(); g.globalAlpha = uu; g.translate(0, 40 * (1 - uu)); rr(x, y, w, h, 34); g.save(); g.clip(); draw(t, x, y, w, h); g.restore();
    rr(x, y, w, h, 34); g.lineWidth = 9; g.strokeStyle = '#000'; g.stroke(); rr(x, y + h - 130, w, 130, 0); g.save(); g.clip(); g.fillStyle = 'rgba(8,8,14,.85)'; g.fillRect(x, y + h - 130, w, 130); g.restore();
    g.beginPath(); g.arc(x + 80, y + h - 65, 46, 0, TAU); g.fillStyle = col; g.fill(); g.lineWidth = 6; g.strokeStyle = '#000'; g.stroke(); g.font = '900 60px Rubik'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff'; const mL = g.measureText(Lt); g.fillText(Lt, x + 80, y + h - 65 + (mL.actualBoundingBoxAscent - mL.actualBoundingBoxDescent) / 2);
    g.font = '900 34px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(txt, x + 150, y + h - 65); g.restore(); });
  const fk = ss(seg(t, VO10().t + (DURS.v10 ?? 4.5) + .2, VO10().t + (DURS.v10 ?? 4.5) + .7)); g.save(); g.globalAlpha = fk; g.font = '900 46px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000';
  g.strokeText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.fillStyle = '#ffd23a'; g.fillText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.restore();
}
const CAPY = t => .72;
const CHAP = { door: '01 · ДОМ', gloves: '01 · ДОМ', call: '01 · ДОМ', lights: '02 · СИНИЕ ОГНИ', small: '02 · СИНИЕ ОГНИ', mirror: '03 · ЗЕРКАЛО', past: '03 · ЗЕРКАЛО', detective: '04 · СЛЕДСТВИЕ', palach: '04 · СЛЕДСТВИЕ',
  gym: '05 · ЗАЛ ПАЛАЧА', taunt: '05 · ЗАЛ ПАЛАЧА', fist: '05 · ЗАЛ ПАЛАЧА', face: '05 · ЗАЛ ПАЛАЧА', war: '06 · ВОЙНА', phone: '07 · ЗВОНОК', choice: '' };
function clock(t) {
  const sh = shotAt(t), tag = { door: 'ЧЕРЕЗ 3 ГОДА', gloves: 'ВЕЧЕР', call: 'ВЕЧЕР', lights: 'ЧЕРЕЗ ЧАС', small: 'ЧЕРЕЗ ЧАС', mirror: 'НОЧЬ', past: '3 ГОДА НАЗАД', detective: 'НОЧЬ', palach: 'НОЧЬ', gym: 'НОЧЬ', taunt: 'НОЧЬ', fist: 'НОЧЬ', face: 'НОЧЬ', war: 'НОЧЬ', phone: 'РАССВЕТ' }[sh] || '';
  if (sh === 'choice') return;
  g.save(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 4; const m = 56, c = 46;
  for (const [x, y, dx, dy] of [[m, 150, 1, 1], [W - m, 150, -1, 1], [m, H - 300, 1, -1], [W - m, H - 300, -1, -1]]) { g.beginPath(); g.moveTo(x, y + dy * c); g.lineTo(x, y); g.lineTo(x + dx * c, y); g.stroke(); }
  g.font = '700 30px Rubik'; g.letterSpacing = '4px'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 6; g.strokeStyle = 'rgba(0,0,0,.6)';
  const Tx = (txt, x, y, al, col) => { g.textAlign = al; g.strokeText(txt, x, y); g.fillStyle = col; g.fillText(txt, x, y); };
  Tx('ВОЙНА · 1', m + 20, 190, 'left', 'rgba(255,255,255,.85)'); Tx(tag, W - m - 100, 190, 'right', '#ffc83a'); Tx(CHAP[sh] || '', m + 20, H - 340, 'left', 'rgba(255,255,255,.8)'); g.letterSpacing = '0px';
  P(R(m, H - 310, W - 2 * m, 5, 2), 'rgba(255,255,255,.18)', 0); P(R(m, H - 310, (W - 2 * m) * clamp(t / T.choice, 0, 1), 5, 2), '#ff3a3a', 0); g.restore();
}
function epEvents() {
  const ev = [{ t: b0('door') + .1, type: 'sting' }, { t: WT('v1', 1), type: 'creak' }, { t: b0('gloves'), type: 'heart', d: 3 }, { t: WT('v3', 2), type: 'pop' }, { t: WT('v3', 4) + .3, type: 'pop' },
    { t: WT('v4', 4), type: 'sting' }, { t: b0('lights'), type: 'wind', d: b1('small') - b0('lights') }, { t: WT('v5', 2) - .1, type: 'heart', d: 2.5 },
    { t: WT('v6', 6) - .2, type: 'sting' }, { t: WT('v7', 5) - .1, type: 'pop' }, { t: WT('v8', 6), type: 'pop' }, { t: WT('v9', 5) - .15, type: 'hit' }, { t: WT('v9', 13) - .1, type: 'thud' },
    { t: b0('gym'), type: 'steps', d: 1.6 }, { t: WT('v13', 1), type: 'heart', d: 2.4 }, { t: WT('v14', 9) - .1, type: 'thud' }, { t: WT('v14', 8) - .1, type: 'clang' },
    { t: b0('war'), type: 'wind', d: b1('war') - b0('war') }, { t: WT('v15', 5) - .05, type: 'hit' }, { t: WT('v16', 14) - .1, type: 'thud' }];
  for (let x = b0('phone') + .1; x < WT('v16', 5); x += .9) ev.push({ t: x, type: 'click' });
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
