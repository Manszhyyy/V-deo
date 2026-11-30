// «Генерал Максим» — an original 2D film (16:9). Marcus Aurelius and Commodus are real historical figures; the hero, the story and all lines are original.
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';


const EP = { title: 'ГЕНЕРАЛ МАКСИМ', next: '' };
const BEATS = [["l001", "pro_0", 4.9], ["l002", "pro_1", 3.6], ["l003", "pro_2", 3.62], ["l004", "title_3", 3.67], ["l005", "forest_4", 4.29], ["l006", "legion_5", 4.26], ["l007", "legion_6", 3.59], ["l008", "hero_7", 4.5], ["l009", "hero_8", 2.51], ["l010", "barb_9", 3.74], ["l011", "speech_10", 11.81], ["l012", "charge_11", 3.2], ["l013", "wall_12", 5.59], ["l014", "duel_13", 3.71], ["l015", "duel_14", 4.67], ["l016", "duel_15", 3.08], ["l017", "giant_16", 4.02], ["l018", "giant_17", 5.17], ["l019", "giant_18", 5.21], ["l020", "victory_19", 4.44], ["l021", "victory_20", 3.6], ["l022", "tent_21", 4.6], ["l023", "tent_22", 4.0], ["l024", "tent_23", 8.06], ["l025", "tent_24", 8.39], ["l026", "tent_25", 4.28], ["l027", "tent_26", 9.92], ["l028", "tent_27", 9.09], ["l029", "home_28", 4.7], ["l030", "home_29", 3.05], ["l031", "tent_30", 7.88], ["l032", "tent_31", 3.56], ["l033", "kom_32", 3.92], ["l034", "kom_33", 4.82], ["l035", "kom_34", 4.01], ["l036", "night_35", 8.36], ["l037", "night_36", 2.84], ["l038", "night_37", 9.48], ["l039", "cup_38", 6.3], ["l040", "cup_39", 4.7], ["l041", "dead_40", 5.29], ["l042", "call_41", 3.43], ["l043", "call_42", 9.98], ["l044", "call_43", 4.93], ["l045", "call_44", 6.58], ["l046", "call_45", 3.91], ["l047", "call_46", 9.21], ["l048", "call_47", 5.36], ["l049", "exec_48", 5.92], ["l050", "exec_49", 4.31], ["l051", "escape_50", 4.52], ["l052", "escape_51", 5.97], ["l053", "wound_52", 3.94], ["l054", "ride_53", 4.16], ["l055", "ride_54", 4.48], ["l056", "ride_55", 8.69], ["l057", "burnt_56", 5.25], ["l058", "burnt_57", 4.36], ["l059", "graves_58", 3.61], ["l060", "graves_59", 4.22], ["l061", "graves_60", 4.21], ["l062", "faint_61", 6.55], ["l063", "slavers_62", 3.57], ["l064", "slavers_63", 4.59], ["l065", "slavers_64", 4.68], ["l066", "market_65", 4.07], ["l067", "market_66", 7.16], ["l068", "school_67", 4.74], ["l069", "school_68", 3.58], ["l070", "hagen_69", 3.56], ["l071", "hagen_70", 4.58], ["l072", "hagen_71", 9.76], ["l073", "hagen_72", 6.92], ["l074", "spar_73", 4.18], ["l075", "spar_74", 5.05], ["l076", "spar_75", 4.32], ["l077", "spar_76", 2.7], ["l078", "arena1_77", 5.51], ["l079", "arena1_78", 8.22], ["l080", "arena1_79", 2.19], ["l081", "five_80", 4.46], ["l082", "five_81", 4.49], ["l083", "five_82", 5.97], ["l084", "silent_83", 3.64], ["l085", "silent_84", 5.24], ["l086", "silent_85", 5.11], ["l087", "montage_86", 5.55], ["l088", "montage_87", 6.35], ["l089", "news_88", 2.48], ["l090", "news_89", 12.42], ["l091", "news_90", 4.36], ["l092", "rome_91", 3.29], ["l093", "rome_92", 4.8], ["l094", "battle_93", 4.37], ["l095", "battle_94", 3.92], ["l096", "battle_95", 8.55], ["l097", "shields_96", 4.0], ["l098", "shields_97", 4.26], ["l099", "shields_98", 5.42], ["l100", "crowd_99", 4.26], ["l101", "meet_100", 4.33], ["l102", "meet_101", 7.82], ["l103", "meet_102", 2.97], ["l104", "meet_103", 7.89], ["l105", "meet_104", 4.18], ["l106", "chant_105", 5.66], ["l107", "chant_106", 4.6], ["l108", "chant_107", 4.27], ["l109", "chant_108", 7.3], ["l110", "gai_109", 7.16], ["l111", "gai_110", 10.3], ["l112", "gai_111", 6.77], ["l113", "colossus_112", 6.14], ["l114", "colossus_113", 3.25], ["l115", "colfight_114", 5.67], ["l116", "colfight_115", 5.65], ["l117", "colfight_116", 5.19], ["l118", "colfight_117", 5.4], ["l119", "thumbs_118", 4.02], ["l120", "thumbs_119", 4.56], ["l121", "thumbs_120", 2.91], ["l122", "plan_121", 4.45], ["l123", "plan_122", 7.78], ["l124", "plan_123", 5.84], ["l125", "final_124", 5.06], ["l126", "final_125", 3.97], ["l127", "final_126", 3.91], ["l128", "final_127", 4.14], ["l129", "final_128", 3.91], ["l130", "final_129", 8.22], ["l131", "turn_130", 5.43], ["l132", "turn_131", 6.07], ["l133", "turn_132", 4.64], ["l134", "turn_133", 6.36], ["l135", "stop_134", 4.78], ["l136", "stop_135", 7.84], ["l137", "stop_136", 2.81], ["l138", "free_137", 2.3], ["l139", "free_138", 9.59], ["l140", "free_139", 4.31], ["l141", "sea_140", 5.45], ["l142", "sea_141", 4.87], ["l143", "sea_142", 4.26], ["l144", "fact_143", 5.18], ["l145", "fact_144", 5.03], ["v10", "choice", 4.4]];
const CH = [['А', '', '#ff4a4a'], ['Б', '', '#4ad0ff']];
const RED = {};
const CHT = {"4": "I · ГЕРМАНИЯ", "32": "III · СЫН", "41": "IV · ПРЕДАТЕЛЬСТВО", "56": "VI · ДОМ", "65": "VII · ШКОЛА", "77": "VIII · ПЕРВАЯ КРОВЬ", "88": "IX · РИМ", "109": "XI · ЛОВУШКА", "121": "XII · ПОСЛЕДНИЙ БОЙ", "137": "ЭПИЛОГ"};
const W = 1920, H = 1080, QS = new URLSearchParams(location.search);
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
  const ch = -TOR, cloth = { general: '#9a1418', legion: '#a81c1c', praet: '#4a1a4a', centurion: '#a81c1c', barb: '#6a5034', glad: '#e8dcc0', emperor: '#5a1a6a', toga: TC, tunic: o.col || '#8a6a48', slave: '#9a8a6a' }[kit];
  const armor = { general: 'cuir', legion: 'seg', praet: 'seg', centurion: 'seg', emperor: 'gold' }[kit], legCol = sk;
  const legs = (side) => { const [a1, a2] = side ? p.nl : p.fl, hx = side ? 12 : -12, [kx, ky] = pt(hx, -6, a1, LG1), [ax, ay] = pt(kx, ky, a1 + a2, LG2), sc = side ? 0 : -.14;
    if (kit === 'barb') chain([[hx, -6], [kx, ky], [ax, ay]], PANTC, shadeCol('#6a5a44', sc), LWC); else if (kit !== 'toga') chain([[hx, -6], [kx, ky], [ax, ay]], LEGC, shadeCol(legCol, sc), LWC);
    if (kit === 'toga') { chain([[kx + (ax - kx) * .5, ky + (ay - ky) * .5], [ax, ay]], (i, t) => [20, 20], shadeCol(sk, sc), LWC); }
    const fc = kit === 'slave' ? shadeCol(sk, sc) : kit === 'barb' ? '#3a2a1e' : shadeCol('#5a3a22', sc);
    F(L([[ax - 22, ay - 14], [ax + 14, ay - 14], [ax + 44, ay - 2], [ax + 46, ay + 12], [ax - 24, ay + 12]]), fc, LWC);
    if (['general', 'legion', 'praet', 'centurion', 'emperor', 'glad', 'tunic'].includes(kit)) for (let i = 1; i < 3; i++) { const q = .55 + i * .15; line([[kx + (ax - kx) * q - 20, ky + (ay - ky) * q + 4], [kx + (ax - kx) * q + 18, ky + (ay - ky) * q - 4]], 3.5, '#3a2414'); }
    if ((side && (armor === 'cuir' || armor === 'gold' || o.greave)) || (kit === 'glad' && side)) { const ux = kx + (ax - kx) * .1, uy = ky + (ay - ky) * .1, lx = kx + (ax - kx) * .8, ly = ky + (ay - ky) * .8;
      F(L([[ux - 26, uy - 2], [ux + 28, uy], [lx + 22, ly], [lx - 20, ly]]), grad(kx - 26, 0, kx + 26, 0, [[0, '#6a6a74'], [.55, armor === 'gold' ? '#f0d070' : '#d8dce4'], [1, '#8a8a94']]), LWC); }
    return [ax, ay]; };
  const arm = (near) => { const [a1, a2] = near ? p.na : p.fa, sx = near ? 22 : -18, sy = ch + 14, [ex, ey] = pt(sx, sy, a1, AR1), [hx, hy] = pt(ex, ey, a1 + a2, AR2), sc = near ? 0 : -.16;
    const sleeve = (armor || kit === 'legion') ? cloth : (kit === 'toga' || kit === 'tunic' || kit === 'slave' ? cloth : null);
    chain([[sx, sy], [ex, ey], [hx, hy]], ARMC, shadeCol(sk, sc), LWC);
    if (sleeve) { const [mx, my] = pt(sx, sy, a1, kit === 'toga' ? 100 : 55); chain([[sx, sy - 4], [mx, my]], (i, t) => [31, 31], shadeCol(sleeve, sc), LWC); }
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
  if (kit === 'emperor' || kit === 'general') F(L([[44, ch - 4], [82, ch + 16], [60, ch + 40], [22, ch + 10]]), o.cloak || cloth, 3.5);
  if (o.chains) { line([[-30, -50], [30, -34]], 7, '#5a5a62'); }
  if (o.collar) F(R(-30, ch - 26, 64, 22, 8), '#5a5a62', 3.5);
  legs(true);
  chain([[4, ch + 16], [8, ch - 26]], (i, t) => [30, 27], shadeCol(sk, -.12), LWC);
  g.save(); g.translate(14, ch - 122); g.rotate(-(p.lean || 0) * .5 + (o.headTilt || 0)); g.scale(1.95, 1.95); headR(o); g.restore();
  const W2 = arm(true); g.save(); g.translate(W2[0], W2[1]); g.scale(.62, .62); shieldOf(0, 0, W2[2], o); g.restore();
  if (o.wounds) for (const [wx, wy, wl] of o.wounds) wound(wx * .6, wy * .6, (wl || 1) * .75, o.t || 0);
  g.restore(); }
function torsoMuscle(ch) { g.save(); g.globalAlpha = .45; line([[-34, ch + 70], [0, ch + 82, 46, ch + 66]], 3.5, OUT); line([[4, ch + 30], [8, ch + 160]], 3, OUT); for (const yy of [ch + 112, ch + 138, ch + 162]) { line([[-26, yy], [-4, yy + 2]], 3, OUT); line([[14, yy], [36, yy - 2]], 3, OUT); } g.restore(); }
// the head: drawn in the old head's coordinates (skull radius ≈ 72) and scaled up by the body, so the helmets still fit
function headR(o) { const f = o.face || {}, sk = f.skin || o.skin || SK.hero, hel = o.helm, HC = f.hair || '#2a1a12', fem = f.fem;
  const skull = () => { g.moveTo(-56, 40); g.bezierCurveTo(-86, 0, -76, -78, -6, -86); g.bezierCurveTo(52, -88, 78, -48, 74, -14); g.quadraticCurveTo(86, 0, 74, 12); g.quadraticCurveTo(72, 36, 58, 52); g.quadraticCurveTo(36, 76, 4, 74); g.quadraticCurveTo(-34, 70, -56, 40); g.closePath(); };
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
  // the hair
  if (!hel || hel === 'none') {
    if (f.bald) F(() => { g.moveTo(-74, 6); g.bezierCurveTo(-82, -30, -70, -50, -56, -58); g.quadraticCurveTo(-56, -20, -40, 4); g.closePath(); }, HC, 2.5);
    else if (f.long || fem) F(() => { g.moveTo(-60, 70); g.bezierCurveTo(-96, 20, -84, -90, -6, -94); g.bezierCurveTo(52, -96, 82, -58, 76, -26); g.quadraticCurveTo(50, -54, 10, -54); g.quadraticCurveTo(-24, -50, -34, -16); g.quadraticCurveTo(-36, 30, -20, 84); g.closePath(); }, HC, 3);
    else F(() => { g.moveTo(-64, 24); g.bezierCurveTo(-90, -24, -72, -92, -6, -94); g.bezierCurveTo(50, -96, 80, -62, 76, -30); g.quadraticCurveTo(66, -42, 56, -40); g.quadraticCurveTo(40, -58, 18, -50); g.quadraticCurveTo(-8, -54, -22, -36); g.quadraticCurveTo(-36, -16, -40, 14); g.closePath(); }, HC, 3);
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
// ---------------------------------------------------------------- «Генерал Максим»: new places
function snow(t, n = 120, a = .8) { g.save(); g.globalAlpha = a; for (let i = 0; i < n; i++) { const x = (hash(i) * W + Math.sin(t + i) * 30 + t * 30) % W, y = (hash(i * 3) * H + t * (60 + 60 * hash(i * 7))) % H; F(E(x, y, 2 + hash(i * 5) * 3, 2 + hash(i * 5) * 3), '#fff', 0); } g.restore(); }
function pine(x, y, s, col = '#1e3a2e', sn = true) { g.save(); g.translate(x, y); g.scale(s, s); F(R(-14, -60, 28, 80, 4), '#3a2a1e', 0); for (let i = 0; i < 4; i++) { const w = 150 - i * 30, yy = -40 - i * 90; F(L([[-w, yy], [0, yy - 170], [w, yy]]), col, 0); if (sn) F(L([[-w * .6, yy - 50], [0, yy - 170], [w * .5, yy - 60], [w * .2, yy - 80]]), 'rgba(240,245,255,.7)', 0); } g.restore(); }
function forest(t, o = {}) { skyG(o.night ? '#0e1424' : '#7a8898', o.night ? '#2a3448' : '#d8dce2'); for (let i = 0; i < 14; i++) pine(i * 150 + 40, 700, .9, '#4a5a62'); g.save(); g.globalAlpha = .45; P(R(0, 380, W, 400), '#c8d0d8', 0); g.restore();
  for (let i = 0; i < 10; i++) pine(i * 210 + 90 + (i % 2) * 60, 780, 1.4, '#22382e'); P(R(0, 760, W, 320), o.night ? '#a8b0c0' : '#e8ecf0', 0); for (let i = 0; i < 30; i++) P(E(hash(i) * W, 800 + hash(i * 3) * 260, 60, 8), 'rgba(160,170,190,.35)', 0); }
function edgeForest(t) { for (let i = 0; i < 6; i++) pine(1400 + i * 110, 800 + (i % 2) * 30, 1.8 + (i % 3) * .2, '#16281e'); }
function eagle(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); F(R(-6, 0, 12, 420, 3), '#5a3a22', 2); F(R(-60, 90, 120, 90, 6), '#a81c1c', 2.5); textC('SPQR', 0, 136, 30, '#ffd23a', 900); F(L([[0, -10], [-70, -60], [-30, -20], [-80, -30], [0, 30], [80, -30], [30, -20], [70, -60]]), '#e0b030', 2.5); F(E(0, -20, 14, 16), '#e0b030', 2); g.restore(); }
function tentIn(t, night) { g.fillStyle = night ? '#1a0e0c' : '#3a1e14'; g.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) P(L([[i * 240 - 120, 0], [i * 240 + 120, 0], [i * 240 + 60, 900], [i * 240 - 60, 900]]), i % 2 ? (night ? '#4a1a14' : '#7a2a1c') : (night ? '#3a1410' : '#6a2418'), 0);
  P(R(0, 860, W, 220), night ? '#1a120c' : '#3a2a1a', 0); P(E(960, 980, 700, 90), night ? '#3a1a14' : '#6a2a1c', 0); for (const x of [300, 1620]) { P(R(x - 8, 560, 16, 320, 4), '#2a1a10', 3); P(E(x, 548, 30, 14), '#c8a040', 3); F(E(x, 520 + Math.sin(t * 9 + x) * 3, 14, 26), '#ffb040', 0); glowAt(x, 520, 420, night ? 'rgba(255,140,50,.55)' : 'rgba(255,160,80,.4)'); } }
function bed(x, y) { F(R(x - 260, y - 90, 520, 90, 10), '#5a3a22'); F(R(x - 250, y - 120, 500, 40, 16), '#d8ccb0'); F(R(x - 250, y - 140, 120, 40, 18), '#efe4cc'); }
function throne(x, y) { F(R(x - 110, y - 420, 220, 300, 20), grad(x - 110, 0, x + 110, 0, [[0, '#6a4a1a'], [.6, '#d8a840'], [1, '#8a6a20']])); F(R(x - 130, y - 140, 260, 140, 10), '#5a1a6a'); }
function seaHome(t, st, ruin = false) { const sun = st === 'sunset'; skyG(st === 'burnt' ? '#5a5a62' : sun ? '#e87a4a' : '#7ac0f0', st === 'burnt' ? '#a8a0a0' : sun ? '#ffd0a0' : '#f0f8ff'); if (sun) { F(E(1500, 620, 110, 110), '#ffe0a0', 0); glowAt(1500, 620, 500, 'rgba(255,200,120,.6)'); }
  P(R(0, 620, W, 140), st === 'burnt' ? '#5a6a78' : sun ? '#d8805a' : '#3a8ac8', 0); for (let i = 0; i < 14; i++) P(E((hash(i) * W + t * 20) % W, 640 + hash(i * 2) * 100, 60, 4), 'rgba(255,255,255,.35)', 0);
  P(L([[0, 700], [600, 740], [1300, 720], [W, 760], [W, H], [0, H]]), st === 'burnt' ? '#5a5048' : '#b8a868', 0);
  const house = (x, y) => { if (st === 'burnt' || ruin) { F(L([[x - 220, y], [x - 220, y - 220], [x - 150, y - 260], [x - 60, y - 200], [x + 40, y - 280], [x + 220, y - 180], [x + 220, y]]), '#2a2420'); for (const wx of [-120, 80]) F(R(x + wx - 30, y - 160, 60, 70, 4), '#0a0806', 0); }
    else { F(R(x - 220, y - 240, 440, 240, 6), '#f4ecdc'); F(L([[x - 250, y - 230], [x, y - 330], [x + 250, y - 230]]), '#c8643a'); for (const wx of [-120, 80]) F(R(x + wx - 30, y - 170, 60, 70, 4), '#4a6a8a'); F(R(x - 40, y - 120, 80, 120, 4), '#6a4428'); } };
  house(560, 820); olive(1180, 860, st === 'burnt'); olive(220, 880, st === 'burnt', .8); olive(1750, 900, st === 'burnt', .9);
  if (st === 'burnt') { for (let i = 0; i < 10; i++) { const k = (t * .25 + i / 10) % 1; P(E(560 + Math.sin(i * 3 + t) * 80, 560 - k * 500, 40 + k * 80, 30 + k * 50), `rgba(40,36,36,${.45 * (1 - k)})`, 0); } for (let i = 0; i < 40; i++) P(E((hash(i) * W + t * 15) % W, (hash(i * 3) * H + t * 40) % H, 3, 3), 'rgba(60,60,60,.6)', 0); } }
function olive(x, y, burnt, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); F(L([[-20, 0], [-30, -160], [-80, -260], [-10, -200], [20, -280], [30, -150], [24, 0]]), burnt ? '#1a1410' : '#5a4a3a', 2.5); if (!burnt) for (let i = 0; i < 8; i++) F(E(Math.cos(i) * 110, -300 + Math.sin(i * 2) * 50, 90, 60), i % 2 ? '#6a8a4a' : '#7a9a5a', 0); g.restore(); }
function grave(x, y, s = 1) { F(E(x, y, 130 * s, 34 * s), '#6a5038', 2.5); F(L([[x - 70 * s, y - 10 * s], [x - 50 * s, y - 40 * s], [x + 50 * s, y - 40 * s], [x + 70 * s, y - 10 * s]]), '#7a5e44', 2.5); F(L([[x - 40 * s, y - 20 * s], [x - 36 * s, y - 130 * s], [x, y - 156 * s], [x + 36 * s, y - 130 * s], [x + 40 * s, y - 20 * s]]), grad(x - 40 * s, 0, x + 40 * s, 0, [[0, '#7a7a74'], [.6, '#c8c4b8'], [1, '#8a8880']]), 2.5); for (let i = 0; i < 3; i++) F(E(x + (i - 1) * 60 * s, y - 6 * s, 16 * s, 10 * s), '#d8d0c0', 1.5); }
function shroud(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.save(); g.globalAlpha = .3; F(E(0, 10, 220, 24), '#000', 0); g.restore(); F(E(-190, -24, 34, 30), '#3a2014', 4); F(() => { g.moveTo(-170, 0); g.bezierCurveTo(-170, -70, -60, -66, 0, -60); g.bezierCurveTo(80, -56, 170, -50, 180, 0); g.closePath(); }, grad(0, -70, 0, 0, [[0, '#d8ccb0'], [1, '#9a8e74']]), 5); for (const xx of [-80, 20, 110]) line([[xx, -56], [xx + 20, -4]], 3, 'rgba(90,70,50,.5)'); g.restore(); }
function palace(t) { g.fillStyle = '#1a1020'; g.fillRect(0, 0, W, H); for (let i = 0; i < 5; i++) { F(R(140 + i * 400, 100, 90, 780, 6), grad(140 + i * 400, 0, 230 + i * 400, 0, [[0, '#4a3a4a'], [.6, '#9a8a9a'], [1, '#5a4a5a']]), 0); } P(R(0, 860, W, 220), '#2a1a2a', 0); glowAt(960, 600, 700, 'rgba(160,80,200,.25)'); for (const x of [560, 1360]) { F(E(x, 560, 14, 26), '#ffb040', 0); glowAt(x, 560, 300, 'rgba(255,150,60,.5)'); } }
function armory(t) { g.fillStyle = '#14100c'; g.fillRect(0, 0, W, H); P(R(0, 860, W, 220), '#0c0a08', 0); for (let i = 0; i < 6; i++) { g.save(); g.translate(300 + i * 140, 300); g.rotate(.1); F(L([[0, 0], [10, 300], [-10, 300]]), '#8a8e98', 2); g.restore(); } glowAt(1200, 520, 500, 'rgba(255,160,60,.45)'); F(E(1200, 520, 12, 22), '#ffb040', 0); }
// ---------------------------------------------------------------- characters
const MF = { hair: '#2a1a12', eye: '#3a2a1a' };
const MAXG = { kit: 'general', cloak: '#9a1418', helm: 'legion', face: MF, weapon: 'gladius' }, MAXS = { kit: 'slave', face: MF, collar: true, tattoo: true }, MAXA = { kit: 'glad', face: MF, tattoo: true, helm: 'grill', crest: '#7a1a1a', shield: 'oval', shieldCol: '#6a4a2a', weapon: 'gladius' };
const AUR = { kit: 'toga', face: { hair: '#d8d8d8', beard: '#d0d0d0', age: 1, wreath: true }, skin: SK.old }, KOM = { kit: 'emperor', cloak: '#5a1a6a', face: { hair: '#d8b060', wreath: true, stubble: false }, skin: SK.pale, greave: true };
const TAV = { kit: 'tunic', col: '#6a2a2a', face: { bald: true, hair: '#4a3a2a', beard: '#3a2a1a', age: 1 }, big: 1.05, skin: '#c8906a' }, HAG = { kit: 'glad', big: 1.15, skin: SK.ger, face: { hair: '#d8b070', beard: '#c8a060', long: true, eye: '#3a5a8a' } };
const GAI = { kit: 'centurion', helm: 'legion', crest: '#c81c1c', face: { hair: '#7a7a7a', age: 1, scar: true }, weapon: 'rod', greave: true }, PRAET = { kit: 'praet', helm: 'legion', crest: '#2a1a3a', shield: 'oval', shieldCol: '#4a1a4a', weapon: 'gladius' };
const LEG = { kit: 'legion', helm: 'legion', shield: 'scutum', weapon: 'gladius', face: { hair: '#2a1a12' } }, LYD = { kit: 'dress', col: '#3a6aa8', face: { fem: true, hair: '#3a2014', long: true } };
const BARBS = [{ kit: 'barb', skin: SK.ger, face: { hair: '#c8a060', beard: '#b89050', long: true }, shield: 'round', shieldCol: '#5a3a22', weapon: 'axe' }, { kit: 'barb', skin: SK.ger, face: { hair: '#8a4a22', beard: '#7a3a1a', long: true }, shield: 'round', shieldCol: '#3a4a2a', weapon: 'spear' },
  { kit: 'barb', skin: SK.ger, fur: false, face: { hair: '#5a3a22', beard: '#4a2a1a' }, shield: 'round', shieldCol: '#6a2a1a', weapon: 'axe' }];
const GLADS = [{ kit: 'glad', helm: 'grill', crest: '#2a5a8a', shield: 'small', shieldCol: '#2a4a7a', weapon: 'gladius', skin: SK.dark }, { kit: 'glad', helm: 'legion', crest: false, shield: 'round', shieldCol: '#5a3a2a', weapon: 'spear' }, { kit: 'glad', helm: 'grill', crest: '#c8a020', shield: 'small', shieldCol: '#6a2a2a', weapon: 'gladius', skin: '#c89070' }, { kit: 'glad', helm: 'none', face: { hair: '#1a1a1a', beard: '#1a1a1a' }, shield: 'round', shieldCol: '#3a3a3a', weapon: 'axe', skin: SK.dark }, { kit: 'glad', helm: 'grill', crest: '#3a8a3a', shield: 'oval', shieldCol: '#3a5a2a', weapon: 'gladius' }];
// ---------------------------------------------------------------- shots
const BASE = BEATS.map(b => b[1].replace(/_\d+$/, '')), IDX = Object.fromEntries(BEATS.map((b, i) => [b[1], i]));
function grp(s) { const i = IDX[s], b = BASE[i]; let a = i, z = i; while (a > 0 && BASE[a - 1] === b) a--; while (z < BASE.length - 1 && BASE[z + 1] === b) z++; return { t0: b0(BEATS[a][1]), t1: b1(BEATS[z][1]), k: i - a, n: z - a + 1, i }; }
const VOICE = id => (LINES.find(l => l.id === id) || {}).voice;
const talking = (t, who) => { const v = VO.find(v => t >= v.t && t < v.t + (DURS[v.id] || 0)); return !!v && VOICE(v.id) === who; };
const mo = (t, who, rest = 'grim') => talking(t, who) ? 'talk' : rest;
function title(txt, sub, a, y = 300, sz = 120) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = `900 ${sz}px Rubik`; g.lineWidth = 18; g.strokeStyle = '#000'; g.strokeText(txt, 960, y); g.fillStyle = '#ffd23a'; g.fillText(txt, 960, y);
  if (sub) { g.font = '900 46px Rubik'; g.lineWidth = 10; g.strokeText(sub, 960, y + 96); g.fillStyle = '#fff'; g.fillText(sub, 960, y + 96); } g.restore(); }
// a duel: A attacks on 'a' marks, B on 'b' marks; hits make B/A stagger and bleed. seq = { len, m: [[time, who]] }
function duel(t, A, B, ax, bx, yf, s, seq, o = {}) { const dt = o.once ? Math.min(t, seq.len - .01) : t % seq.len; let a = 0, b = 0, ha = 0, hb = 0, sa = 0, sb = 0;
  for (const [st, who] of seq.m) { const k = (dt - st) / .5; if (k > 0 && k < 1) { if (who === 'a') { a = k; if (k > .45) { hb = Math.sin(Math.PI * (k - .45) / .55); sb = k; } } else { b = k; if (k > .45) { ha = Math.sin(Math.PI * (k - .45) / .55); sa = k; } } } }
  const pA = a ? POSE.atk(a) : ha ? POSE.stagger() : POSE.guard(), pB = o.bDown ? null : (b ? POSE.atk(b) : hb ? POSE.stagger() : POSE.guard());
  if (pB) fig(bx + hb * 30, yf, s, { ...B, dir: -1, pose: pB, t, mouth: hb ? 'pain' : (B.mouth || 'grim'), brow: -.8 }); fig(ax - ha * 30, yf, s, { ...A, dir: 1, pose: pA, t, mouth: ha ? 'pain' : (A.mouth || 'grim'), brow: -.8 });
  if (hb && o.blood !== false) spray(bx - 40 * s, yf - 620 * s, (sb - .45) / .55, 1, 18, s * 1.4, Math.floor(t / seq.len) * 7 + 1); if (ha && o.blood !== false && o.aBleeds) spray(ax + 40 * s, yf - 620 * s, (sa - .45) / .55, -1, 14, s * 1.4, 5);
  if (a > .45 && a < .6 || b > .45 && b < .6) { const ix = (ax + bx) / 2, iy = yf - 640 * s; for (let i = 0; i < 8; i++) { const an = i / 8 * TAU; line([[ix + Math.cos(an) * 20, iy + Math.sin(an) * 20], [ix + Math.cos(an) * 70, iy + Math.sin(an) * 70]], 5, '#fff2a0'); } } }
// the general on his horse
function rider(x, yf, s, o = {}) { horse(x, yf, s, { gallop: o.gallop, dir: o.dir || 1, blanket: '#9a1418', col: o.horseCol || '#3a2418' }); const d = o.dir || 1, up = o.gallop != null ? Math.abs(Math.sin(o.gallop)) * 34 * s : 0;
  fig(x - 10 * s * d, yf - 585 * s - up, s * 1.15, { ...MAXG, ...o.fig, dir: d, pose: o.pose || POSE.ride(), noShadow: true, hipAt: true, t: o.t }); }
function ranks(t, x0, y0, n, rows, s, o = {}) { for (let r = rows - 1; r >= 0; r--) for (let i = 0; i < n; i++) { const x = x0 + i * 120 * s / .4 + r * 40, y = y0 + r * 50; fig(x, y, s * (1 + r * .08), { ...LEG, dir: o.dir || 1, pose: o.walk ? POSE.walk(t * 6 + i + r) : (o.raise ? POSE.raise() : POSE.stand()), t, shieldCol: '#a81c1c', mouth: o.shout ? 'shout' : 'grim', noShadow: r < rows - 1 }); } }
function barbHorde(t, x0, y0, n, s, run, dir = -1) { for (let i = 0; i < n; i++) { const B = BARBS[i % 3], x = x0 + i * 150 + Math.sin(i * 7) * 40 - (run ? (t * 260) % 0 : 0), y = y0 + (i % 3) * 30; fig(x, y, s * (1 + (i % 3) * .06), { ...B, dir, pose: run ? POSE.run(t * 9 + i * 1.7) : POSE.stand(), mouth: 'shout', brow: -1, t }); } }
function ttl2(t, txt, a, y = 160) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = '900 64px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 12; g.strokeStyle = '#000'; g.lineJoin = 'round'; g.strokeText(txt, 960, y); g.fillStyle = '#ffd23a'; g.fillText(txt, 960, y); g.restore(); }
function sepia(a) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(200,150,90,${a})`; g.fillRect(0, 0, W, H); g.restore(); }
function colDark(t) { colosseum(t, true, true); shade(.35, '20,0,0'); }
function scene(t) {
  const s = shotAt(t), G = grp(s), base = BASE[G.i], u = clamp(seg(t, G.t0, G.t1), 0, 1), lu = clamp(seg(t, b0(s), b1(s)), 0, 1), K = G.k; g.save();
  switch (base) {
    case 'pro': { if (K < 2) { push(960, 600, lerp(1.0, 1.15, u)); colDark(t); pool(800, 1010, 180, .7); splats(1100, 1030, 10, 3); fig(960, 1020, .62, { ...MAXS, chains: true, pose: { fa: [.4, 1.2], na: [.5, 1.2], fl: [-.1, 0], nl: [.12, -.05], lean: -.05 }, headTilt: -.25, mouth: 'grim', brow: -.4, t }); }
      else { forest(t); snow(t); rider(960, 1000, .62, { t, fig: { pose: { ...POSE.ride(), fa: [2.7, .2] } } }); sepia(.5); } break; }
    case 'title': { colDark(t); shade(.45); title('ГЕНЕРАЛ МАКСИМ', 'ИСТОРИЯ ГЕНЕРАЛА, КОТОРОГО ПРЕДАЛ РИМ', ss(seg(u, .05, .3)), 440); break; }
    case 'forest': { push(960, 600, lerp(1.0, 1.08, u)); forest(t); for (let i = 0; i < 6; i++) eagle(200 + i * 300, 560, .5); ranks(t, 80, 960, 12, 2, .32); snow(t); break; }
    case 'legion': { forest(t); ranks(t, -40, 900, 13, 3, .36, { shout: false }); eagle(260, 520, .6); eagle(1660, 520, .6); if (K >= 1) rider(lerp(1500, 1100, ss(seg(lu, 0, .6))), 1040, .5, { t, gallop: lu < .6 ? t * 9 : null, dir: -1 }); snow(t); break; }
    case 'hero': { forest(t); push(960, 400, 1.7); rider(1000, 1200, .62, { t, dir: -1, fig: { mouth: 'grim', brow: -.5, blinkT: t } }); snow(t, 160); if (K === 1) { g.save(); g.globalAlpha = .4 + .2 * Math.sin(t * 2); F(E(800, 330, 30 + (t % 2) * 20, 16), '#fff', 0); g.restore(); } break; }
    case 'barb': { forest(t); edgeForest(t); const k = ss(seg(u, 0, .8)); barbHorde(t, lerp(1900, 1100, k), 900, 8, .42, false); barbHorde(t, lerp(2200, 1300, k) , 960, 6, .48, false); snow(t); break; }
    case 'speech': { forest(t); ranks(t, -40, 920, 13, 2, .34); rider(lerp(700, 1300, u), 1060, .6, { t, gallop: t * 4, dir: 1, fig: { pose: { ...POSE.ride(), fa: [2.6, .2] }, mouth: mo(t, 'max', 'shout'), brow: -.6 } }); snow(t); break; }
    case 'charge': { push(960, 700, 1.04, Math.sin(t * 40) * 4, Math.cos(t * 33) * 3); forest(t); const k = (t - G.t0) * 240; barbHorde(t, 1300 - k * .4, 920, 9, .44, true); barbHorde(t, 1500 - k * .5, 990, 7, .5, true); snow(t, 200); break; }
    case 'wall': { const hit = Math.max(0, Math.sin((t - G.t0) * 5)); push(960, 700, 1.05, hit > .9 ? Math.sin(t * 70) * 10 : 0, 0); forest(t);
      for (let r = 1; r >= 0; r--) for (let i = 0; i < 6; i++) fig(160 + i * 130 + r * 50, 980 - r * 40, .5 - r * .05, { ...LEG, dir: 1, pose: POSE.block(), t, mouth: 'shout', brow: -1 });
      for (let i = 0; i < 6; i++) { const B = BARBS[i % 3]; fig(1060 + i * 140 - hit * 40, 990 - (i % 2) * 30, .5, { ...B, dir: -1, pose: i % 2 ? POSE.atk((t * 1.2 + i * .3) % 1) : POSE.stagger(), t, mouth: 'shout', brow: -1 }); }
      if (hit > .6) { spray(1040, 640, (hit - .6) / .4, 1, 22, .9, Math.floor(t * 5 / Math.PI)); } if (K >= 1) { pool(1300, 1010, 120); lie(1500, 1040, .44, { ...BARBS[1], eyes: 'closed' }, 1.52); } break; }
    case 'duel': { forest(t); for (let i = 0; i < 3; i++) lie(220 + i * 520, 1050, .4, { ...BARBS[i % 3], eyes: 'closed' }, i % 2 ? 1.52 : -1.52); pool(300, 1050, 100); pool(1300, 1050, 90);
      duel(t - G.t0, { ...MAXG, helm: 'legion', shield: 'scutum', shieldCol: '#a81c1c', bloody: K >= 1 }, BARBS[K % 3], 760, 1180, 1000, .62, { len: 1.6, m: [[.15, 'a'], [.7, 'b'], [1.1, 'a']] }); snow(t, 80); break; }
    case 'giant': { forest(t); const CH = { kit: 'barb', big: 1.3, skin: SK.ger, face: { hair: '#2a1a12', beard: '#3a2a1a', long: true, scar: true }, weapon: 'axe', shield: 'none', mouth: 'shout', brow: -1 };
      if (K === 0) { fig(lerp(1600, 1220, ss(lu)), 1000, .6, { ...CH, dir: -1, pose: POSE.walk(t * 6), t }); fig(720, 1000, .62, { ...MAXG, shield: 'scutum', pose: POSE.guard(), t, brow: -.8, bloody: true }); }
      else if (K === 1) { const k = lu; fig(1180, 1000, .6, { ...CH, dir: -1, pose: POSE.atk(clamp(k * 1.6, 0, 1)), t }); fig(760 + k * 160, 1000 + (k > .4 ? 40 : 0), .62, { ...MAXG, shield: 'scutum', pose: k < .5 ? POSE.guard() : POSE.thrust(clamp((k - .5) * 3, 0, 1)), t, brow: -1, mouth: 'shout', bloody: true }); if (k > .7) spray(1120, 560, (k - .7) / .3, 1, 26, 1.2, 9); }
      else { lie(1260, 1050, .6, { ...CH, eyes: 'closed', pose: null }, 1.52); pool(1230, 1050, 200); fig(820, 1000, .62, { ...MAXG, shield: 'scutum', pose: POSE.stand(), t, bloody: true, brow: -.3 }); barbHorde(t, lerp(1300, 2400, ss(lu)), 880, 6, .34, true, 1); } snow(t, 80); break; }
    case 'victory': { push(960, 700, lerp(1.0, 1.1, u)); forest(t); ranks(t, -40, 940, 13, 2, .36, { raise: true, shout: true }); fig(960, 1020, .66, { ...MAXG, pose: POSE.raise(), mouth: 'shout', bloody: true, t, brow: -.4 }); snow(t); break; }
    case 'tent': { tentIn(t, false); const id = BEATS[G.i][0], walk = id === 'l022' ? ss(seg(lu, 0, .8)) : 1; F(R(330, 860, 300, 150, 10), '#6a4428');
      fig(560, 1010, .66, { ...MAXG, helm: 'none', cloak: null, weapon: 'none', pose: POSE.sit(), t, mouth: mo(t, 'max'), brow: talking(t, 'max') ? .3 : -.1 });
      fig(lerp(1900, 1200, walk), 1010, .64, { ...AUR, dir: -1, pose: walk < 1 ? POSE.walk(t * 3) : (talking(t, 'aur') ? { ...POSE.stand(), na: [.9, .6] } : POSE.stand()), t, mouth: mo(t, 'aur', 'calm'), brow: .4 }); break; }
    case 'home': { seaHome(t, 'home'); fig(900, 990, .55, { ...LYD, pose: { ...POSE.stand(), na: [2.6, .3] }, t, mouth: 'smile', brow: .2 }); fig(1080 + Math.sin(t * 3) * 30, 995, .32, { kit: 'tunic', col: '#e8dcc0', face: { hair: '#3a2014', stubble: false }, pose: POSE.run(t * 8), t, mouth: 'smile' }); g.save(); g.globalAlpha = .25; F(R(0, 0, W, H), '#fff', 0); g.restore(); break; }
    case 'kom': { if (K === 0) { forest(t); const k = ss(seg(lu, 0, .8)); horse(lerp(1900, 1100, k), 1000, .5, { gallop: k < 1 ? t * 8 : null, dir: -1, col: '#efe8e0', blanket: '#5a1a6a' }); fig(lerp(1900, 1100, k) + 5, 1000 - 585 * .5 - (k < 1 ? Math.abs(Math.sin(t * 8)) * 17 : 0), .58, { ...KOM, dir: -1, pose: POSE.ride(), noShadow: true, hipAt: true, t }); for (let i = 0; i < 3; i++) fig(lerp(2100, 1400, k) + i * 140, 1000, .44, { ...PRAET, dir: -1, pose: k < 1 ? POSE.walk(t * 6 + i) : POSE.stand(), t }); snow(t); }
      else { tentIn(t, K === 2); push(960, 820, 1.5); fig(960, 1150, .66, { ...KOM, dir: -1, pose: POSE.stand(), t, mouth: K === 1 ? 'smirk' : 'grim', blinkT: t }); } break; }
    case 'night': { tentIn(t, true); bed(600, 1010); fig(560, 1010, .62, { ...AUR, pose: POSE.sit(), t, mouth: mo(t, 'aur', 'calm'), brow: .5, eyes: 'open' }); fig(1250, 1010, .64, { ...KOM, dir: -1, pose: K >= 2 ? { ...POSE.point(), na: [1.1, .8] } : POSE.stand(), t, mouth: mo(t, 'kom', K === 1 ? 'pain' : 'grim'), brow: K === 1 ? .8 : -.6, eyes: K === 1 ? 'wide' : 'open' }); break; }
    case 'cup': { tentIn(t, true); shade(.35, '20,0,0'); push(900, 700, 1.25, K === 1 ? Math.sin(t * 40) * 4 : 0, 0); const k = K === 0 ? ss(seg(lu, 0, .6)) : 1, fl = K === 1 ? Math.sin(t * 14) : 0;
      fig(lerp(560, 800, k), 1000, .66, { ...KOM, pose: k < 1 ? POSE.walk(t * 2) : { ...POSE.stand(), fa: [1.55, .25], na: [1.5, .3], lean: .08 }, t, mouth: 'grim', brow: -1 });
      fig(980, 1010, .64, { ...AUR, pose: { ...POSE.sit(), fa: [K === 1 ? 2.2 + fl * .5 : .4, .6], na: [K === 1 ? 2.4 - fl * .5 : .5, .6] }, t, mouth: K === 1 ? 'pain' : 'calm', eyes: K === 1 ? 'wide' : 'open', brow: .8, headTilt: K === 1 ? -.25 : 0 }); break; }
    case 'dead': { tentIn(t, true); shade(.25); bed(760, 1010); lie(760, 880, .5, { ...AUR, eyes: 'closed', mouth: 'calm', pose: null }, -1.52); fig(1250, 1010, .64, { ...KOM, dir: -1, pose: POSE.stand(), t, mouth: 'grim', brow: -.2, eyes: 'open' }); break; }
    case 'call': { tentIn(t, false); if (K === 2) { push(700, 900, 1.6); bed(700, 1010); lie(700, 880, .55, { ...AUR, eyes: 'closed', mouth: 'calm', neckMarks: true, pose: null }, -1.52); }
      else { throne(1300, 1010); fig(1300, 1010, .62, { ...KOM, dir: -1, pose: K === 5 ? { ...POSE.sit(), na: [1.5, .1] } : POSE.sit(), t, mouth: mo(t, 'kom', 'smirk'), brow: -.4 }); for (const x of [1560, 1720]) fig(x, 1010, .58, { ...PRAET, dir: -1, pose: POSE.stand(), t });
        const bound = K >= 6; fig(640, 1010, .64, { ...MAXG, helm: 'none', weapon: bound ? 'none' : 'gladius', bound, pose: bound ? { ...POSE.stand(), na: [.35, 1.2], fa: [.35, 1.2] } : POSE.stand(), t, mouth: mo(t, 'max'), brow: K === 6 ? .8 : -.6 }); if (K >= 5) for (const x of [440, 860]) fig(x, 1010, .58, { ...PRAET, dir: x < 640 ? 1 : -1, pose: K >= 6 ? { ...POSE.stand(), na: [1.3, .3] } : POSE.stand(), t }); } break; }
    case 'exec': { forest(t); shade(.2, '40,30,60'); if (K === 0) { const sp = t - G.t0; push(960, 700, 1.0, -sp * 20, 0); for (let i = 0; i < 3; i++) { horse(500 + i * 560 + sp * 30, 1000 - (i % 2) * 40, .42, { gallop: t * 6 + i, col: ['#3a2418', '#5a4030', '#2a2420'][i], blanket: '#4a1a4a' }); }
        horse(900 + sp * 30, 1040, .5, { gallop: t * 6 + 2, col: '#6a4a30', blanket: '#5a5a5a' }); fig(890 + sp * 30, 1040 - 585 * .5 - Math.abs(Math.sin(t * 6 + 2)) * 17, .58, { ...MAXG, helm: 'none', cloak: null, weapon: 'none', bound: true, pose: { ...POSE.ride(), fa: [.35, 1.2], na: [.35, 1.2] }, noShadow: true, hipAt: true, t, mouth: 'grim', brow: -.7 });
        for (let i = 0; i < 3; i++) fig(500 + i * 560 + sp * 30 - 5, 1000 - (i % 2) * 40 - 585 * .42 - Math.abs(Math.sin(t * 6 + i)) * 14, .5, { ...PRAET, shield: 'none', weapon: 'spear', pose: POSE.ride(), noShadow: true, hipAt: true, t }); }
      else { fig(860, 1000, .62, { ...MAXG, helm: 'none', cloak: null, weapon: 'none', bound: true, pose: { ...POSE.kneel(), fa: [-.4, -.5], na: [-.3, -.5] }, t, mouth: 'grim', brow: -.6, headTilt: .15 });
        fig(620, 1000, .6, { ...PRAET, shield: 'none', pose: POSE.thrust(.6), t, mouth: 'smirk' }); for (const x of [380, 1150, 1300, 1450, 1600]) fig(x, 1000 - (x % 3) * 10, .56, { ...PRAET, shield: 'none', dir: x < 860 ? 1 : -1, pose: POSE.stand(), t }); } snow(t, 70); break; }
    case 'escape': { forest(t); shade(.15, '40,30,60'); const dead = K === 0 ? 1 : Math.min(6, 1 + Math.floor(lu * 7)); for (let i = 0; i < dead; i++) { const x = [460, 1420, 300, 1600, 700, 1250][i]; lie(x, 1050 - (i % 2) * 18, .55, { ...PRAET, shield: 'none', eyes: 'closed' }, i % 2 ? 1.52 : -1.52); pool(x + 30, 1055, 100); }
      if (K === 0 || dead < 6) { push(960, 650, 1.06, Math.sin(t * 50) * 3, 0); duel((t - G.t0) * 1.6, { ...MAXG, helm: 'none', cloak: null, shield: 'none', mouth: 'shout' }, { ...PRAET, shield: 'none' }, 820, 1080, 1000, .62, { len: 1.0, m: [[.1, 'a'], [.55, 'a']] }); }
      else fig(1000, 1000, .64, { ...MAXG, helm: 'none', cloak: null, shield: 'none', bloody: true, pose: POSE.stand(), t, mouth: 'grim', brow: -.6, bloodFace: true }); snow(t, 70); break; }
    case 'wound': { forest(t); push(960, 760, 1.8); fig(960, 1100, .62, { ...MAXG, helm: 'none', cloak: null, weapon: 'none', pose: { ...POSE.stand(), na: [2.2, 1.9] }, t, mouth: 'pain', brow: .6, wounds: [[60, -300, 1.4]], sweat: true }); snow(t, 120); break; }
    case 'ride': { const night = K === 1, sp = (t - G.t0); skyG(night ? '#0c1028' : '#8ac0e8', night ? '#3a3a5a' : '#f4e8d0'); if (night) { F(E(1500, 220, 60, 60), '#f8f0d0', 0); } mountains(night ? '#2a2a3a' : '#7a8a9a', night ? '#2a3a2a' : '#8aa070', 650);
      P(R(0, 840, W, 240), night ? '#2a3424' : '#a8b070', 0); for (let i = 0; i < 8; i++) { const x = ((i * 300 - sp * 900) % (W + 300) + W + 300) % (W + 300) - 150; olive(x, 900, false, .7); }
      push(960, 700, K === 2 ? 1.3 : 1.0); rider(960, 1000, .55, { t, gallop: t * 10, fig: { helm: 'none', cloak: '#9a1418', mouth: mo(t, 'max', 'grim'), brow: .6, wounds: [[60, -300, 1]] } }); if (night) shade(.25); break; }
    case 'burnt': { seaHome(t, 'burnt'); const k = ss(seg(u, 0, .9)); fig(lerp(1500, 1050, k), 1000, .55, { ...MAXG, helm: 'none', cloak: '#6a1014', weapon: 'none', dir: -1, pose: k < 1 ? POSE.walk(t * 3) : POSE.stand(), t, mouth: 'grim', brow: .8, wounds: [[60, -300, 1]] }); break; }
    case 'graves': { seaHome(t, 'burnt'); shroud(1080, 975, 1); shroud(1340, 980, .62);
      if (K === 0) fig(1650, 1000, .6, { ...MAXG, helm: 'none', cloak: '#6a1014', weapon: 'none', dir: -1, pose: POSE.stand(), t, mouth: 'pain', brow: 1, eyes: 'wide', wounds: [[60, -300, 1]] });
      else fig(820, 1000, .6, { ...MAXG, helm: 'none', cloak: null, weapon: 'none', pose: { ...POSE.kneel(), na: [1.2, .8] }, t, mouth: 'pain', brow: 1, eyes: 'closed', headTilt: .35 }); break; }
    case 'faint': { seaHome(t, 'burnt'); shroud(1080, 975, 1); shroud(1340, 980, .62); const k = ss(seg(lu, .1, .5)); if (k < 1) { g.save(); g.translate(800, 985); g.rotate(-k * 1.5); fig(0, 0, .6, { ...MAXG, helm: 'none', cloak: null, weapon: 'none', pose: POSE.hurt(), t, eyes: 'closed', mouth: 'pain' }); g.restore(); }
      else lie(760, 985, .6, { ...MAXG, helm: 'none', cloak: null, weapon: 'none', eyes: 'closed', mouth: 'calm', wounds: [[60, -300, 1]] }, -1.52); pool(820, 995, 70); shade(ss(seg(lu, .5, 1)) * .7, '0,0,0'); break; }
    case 'slavers': { if (K < 2) { seaHome(t, 'burnt'); shroud(1080, 975, 1); shroud(1340, 980, .62); lie(760, 985, .6, { ...MAXG, helm: 'none', cloak: null, weapon: 'none', eyes: 'closed', mouth: 'calm' }, -1.52); for (const [x, c] of [[1500, '#5a3a2a'], [1680, '#3a4a5a']]) fig(x, 1000, .58, { kit: 'tunic', col: c, face: { hair: '#1a1a1a', beard: '#1a1a1a' }, dir: -1, pose: K === 1 ? POSE.point() : POSE.stand(), t, mouth: K === 1 ? 'smirk' : 'grim', weapon: 'rod' }); }
      else { cartScene(t); fig(960, 860, .56, { ...MAXS, pose: POSE.sit(), t, eyes: 'closed', mouth: 'calm', headTilt: .3 }); cartBars(); } break; }
    case 'market': { market(t); fig(820, 700, .44, { ...MAXS, pose: POSE.stand(), t, mouth: 'grim', brow: -.6 }); fig(1060, 700, .44, { kit: 'slave', skin: SK.dark, face: { hair: '#1a1a1a' }, collar: true, pose: POSE.stand(), t }); fig(560, 1030, .66, { ...TAV, dir: 1, pose: K === 1 ? POSE.point() : POSE.stand(), weapon: 'rod', t, mouth: mo(t, 'tav', 'smirk'), brow: -.3 }); break; }
    case 'school': { ludus(t); for (let i = 0; i < 2; i++) duel(t + i * .7, GLADS[i * 2], GLADS[i * 2 + 1], 1140 + i * 380 - 120, 1140 + i * 380 + 120, 900 - i * 30, .36, { len: 1.6, m: [[.1, 'a'], [.8, 'b']] }, { blood: false }); fig(520, 1010, .6, { ...MAXS, collar: false, pose: K === 1 ? POSE.sit() : POSE.stand(), t, mouth: 'grim', brow: -.5 }); break; }
    case 'hagen': { cell(t); fig(640, 990, .6, { ...MAXS, collar: false, pose: K >= 3 ? POSE.stand() : POSE.sit(), t, mouth: mo(t, 'max'), brow: -.4 }); fig(1200, 990, .6, { ...HAG, helm: 'none', dir: -1, pose: K === 2 ? POSE.point() : POSE.stand(), t, mouth: mo(t, 'hag', 'grim'), brow: -.8 }); break; }
    case 'spar': { ludus(t); if (K < 2) duel(t - G.t0, { ...MAXA, helm: 'none', shield: 'round', weapon: 'rod' }, { ...HAG, helm: 'none', shield: 'round', shieldCol: '#3a4a6a', weapon: 'rod' }, 760, 1180, 1000, .58, { len: 1.8, m: [[.15, 'b'], [.9, 'b'], [1.3, 'a']] }, { blood: false });
      else { lie(1180, 1050, .6, { ...HAG, helm: 'none', mouth: 'smile', eyes: 'open' }, 1.4); fig(860, 1000, .58, { ...MAXA, helm: 'none', shield: 'none', weapon: 'none', pose: { ...POSE.stand(), na: [1.3, .2] }, t, mouth: K === 3 ? 'smile' : 'grim' }); } break; }
    case 'arena1': { smallArena(t, true); if (K === 1) { push(960, 300, 1.6); fig(960, 720, .44, { ...TAV, pose: POSE.point(), t, mouth: mo(t, 'tav', 'smirk') }); } else { fig(700, 1010, .58, { ...MAXA, pose: POSE.guard(), t }); for (let i = 0; i < 5; i++) fig(1100 + i * 150, 1000 - (i % 2) * 40, .52, { ...GLADS[i], dir: -1, pose: POSE.walk(t * 4 + i), t }); } break; }
    case 'five': { smallArena(t, true); const n = [2, 4, 4][K] ?? 4; for (let i = 0; i < n; i++) { lie(300 + i * 360, 1050 - (i % 2) * 10, .45, { ...GLADS[i], eyes: 'closed' }, i % 2 ? 1.52 : -1.52); pool(330 + i * 360, 1055, 90); }
      if (K < 2) duel((t - G.t0) * 1.3, MAXA, GLADS[n], 780, 1120, 1000, .58, { len: 1.0, m: [[.1, 'a'], [.5, 'a']] }); else { fig(800, 1000, .58, { ...MAXA, pose: POSE.guard(), bloody: true, t }); fig(lerp(1200, 2100, ss(lu)), 1000, .52, { ...GLADS[4], weapon: 'none', shield: 'none', dir: 1, pose: POSE.run(t * 10), t }); } break; }
    case 'silent': { smallArena(t, K === 2 && lu > .5); for (let i = 0; i < 4; i++) { lie(300 + i * 400, 1050, .45, { ...GLADS[i], eyes: 'closed' }, i % 2 ? 1.52 : -1.52); pool(330 + i * 400, 1055, 90); }
      const thr = K === 2 ? ss(seg(lu, .1, .4)) : 0; fig(960, 1000, .62, { ...MAXA, helm: 'grill', bloody: true, pose: K === 1 ? POSE.raise2() : (thr > 0 ? POSE.thrust(thr) : POSE.stand()), weapon: thr >= 1 ? 'none' : 'gladius', t, mouth: K === 1 ? 'shout' : 'grim' });
      if (thr >= 1) { const k = seg(lu, .4, .7); if (k < 1) { g.save(); g.translate(lerp(1100, 1500, k), lerp(600, 380, k)); g.rotate(k * 12); F(L([[-60, -6], [60, -4], [80, 0], [60, 4], [-60, 6]]), '#d8dce4', 2.5); g.restore(); } } break; }
    case 'montage': { smallArena(t, true); if (K === 0) { duel((t - G.t0) * 1.2, { ...MAXA, bloody: true }, GLADS[Math.floor((t - G.t0) / 1.2) % 5], 760, 1150, 1000, .62, { len: 1.2, m: [[.1, 'a'], [.6, 'a']] }); title((10 + 10 * Math.min(1, Math.floor((t - G.t0) / 1.6))) + ' ПОБЕД', '0 ПОРАЖЕНИЙ', 1, 170, 90); }
      else { push(960, 600, 1.2); for (let i = 0; i < 3; i++) { lie(400 + i * 560, 1050, .5, { ...GLADS[i], eyes: 'closed' }, i % 2 ? 1.52 : -1.52); pool(430 + i * 560, 1055, 90); } fig(960, 1010, .66, { ...MAXA, helm: 'none', pose: POSE.raise2(), bloody: true, t, mouth: 'grim', brow: -.6 }); title('ИСПАНЕЦ', '', ss(seg(lu, .5, .7)), 200); } break; }
    case 'news': { cell(t); fig(1200, 990, .6, { ...TAV, dir: -1, pose: POSE.point(), t, mouth: mo(t, 'tav', 'smirk') }); fig(640, 990, .6, { ...MAXS, collar: false, pose: K === 2 ? POSE.stand() : POSE.sit(), headTilt: K === 2 ? -.15 : .25, t, mouth: 'grim', brow: -.7, eyes: 'open' }); fig(380, 990, .6, { ...HAG, helm: 'none', pose: POSE.stand(), t }); break; }
    case 'rome': { if (K === 0) { push(960, 540, lerp(1.0, 1.1, lu)); colExterior(t); } else { push(960, 520, 1.5); imperialBox(t); fig(960, 690, .38, { ...KOM, pose: { ...POSE.sit(), na: [1.6, 1.2] }, weapon: 'cup', t, mouth: 'smirk', brow: -.3 }); } break; }
    case 'battle': { colosseum(t, true); const k = ss(seg(u, 0, .5)); for (let i = 0; i < 6; i++) fig(lerp(1900, 1250, k) + i * 120, 1000 - (i % 2) * 40, .5, { ...PRAET, dir: -1, pose: k < 1 ? POSE.walk(t * 5 + i) : POSE.guard(), t }); for (let i = 0; i < 4; i++) fig(300 + i * 120, 990 - (i % 2) * 30, .5, { ...GLADS[i], pose: POSE.guard(), t }); fig(760, 1010, .56, { ...MAXA, helm: 'grill', pose: K === 2 ? POSE.raise() : POSE.guard(), t, mouth: mo(t, 'max', 'shout') }); break; }
    case 'shields': { const hit = Math.max(0, Math.sin((t - G.t0) * 4.5)); colosseum(t, true); push(960, 700, 1.05, hit > .9 ? Math.sin(t * 70) * 8 : 0, 0); for (let i = 0; i < 5; i++) fig(330 + i * 120, 1000 - (i % 2) * 30, .52, { ...GLADS[i % 5], shield: 'scutum', shieldCol: '#6a4a2a', pose: POSE.block(), t, mouth: 'shout' });
      fig(950, 1010, .56, { ...MAXA, shield: 'scutum', shieldCol: '#6a4a2a', pose: hit > .5 ? POSE.thrust(hit) : POSE.block(), bloody: true, t }); if (K === 2) fig(820, 1000, .58, { ...HAG, helm: 'none', weapon: 'hammer', shield: 'none', pose: POSE.atk((t * 1.3) % 1), mouth: 'shout', brow: -1, t });
      for (let i = 0; i < 4 - K; i++) fig(1180 + i * 140, 1000 - (i % 2) * 30, .5, { ...PRAET, dir: -1, pose: i === 0 && hit > .6 ? POSE.stagger() : POSE.atk((t + i * .3) % 1), t }); for (let i = 0; i < 2 + K * 2; i++) { lie(1300 + (i % 3) * 200, 1050 - Math.floor(i / 3) * 20, .44, { ...PRAET, eyes: 'closed' }, i % 2 ? 1.52 : -1.52); pool(1330 + (i % 3) * 200, 1055, 80); } if (hit > .6) spray(1120, 650, (hit - .6) / .4, 1, 20, .9, Math.floor(t)); break; }
    case 'crowd': { colosseum(t, true); push(960, 420, 1.7); for (let i = 0; i < 16; i++) { const x = 60 + i * 120, y = 470 + Math.sin(t * 7 + i) * 10; F(E(x, y, 26, 30), ['#c8906a', '#e8bc9c', '#9a6a48'][i % 3], 2); line([[x - 30, y + 30], [x - 50, y - 60 + Math.sin(t * 8 + i) * 20]], 12, '#c8906a'); line([[x + 30, y + 30], [x + 50, y - 60 + Math.cos(t * 8 + i) * 20]], 12, '#c8906a'); } break; }
    case 'meet': { if (K === 0) { push(960, 520, 1.5); imperialBox(t); fig(960, 690, .4, { ...KOM, pose: { ...POSE.sit(), na: [1.5, .1] }, t, mouth: 'grim', brow: -.6, eyes: 'wide' }); break; } colosseum(t, true); const off = K >= 2 && (K > 2 || lu > .4); fig(1220, 1010, .6, { ...KOM, dir: -1, pose: K === 4 ? { ...POSE.stand(), lean: -.12 } : POSE.stand(), t, mouth: mo(t, 'kom', K === 4 ? 'pain' : 'smirk'), brow: K === 4 ? .8 : -.4, eyes: K === 4 ? 'wide' : 'open' });
      for (const x of [1440, 1580]) fig(x, 1010, .56, { ...PRAET, dir: -1, pose: POSE.stand(), t }); fig(720, 1010, .6, { ...MAXA, helm: off ? 'none' : 'grill', shield: 'none', weapon: 'none', pose: K === 2 && lu < .6 ? { ...POSE.stand(), fa: [2.8, 1.2], na: [2.8, 1.2] } : POSE.stand(), t, mouth: mo(t, 'max'), brow: -.8, bloody: true }); break; }
    case 'chant': { if (K === 3) { colosseum(t, true); push(1150, 600, 1.7); fig(1220, 1010, .6, { ...KOM, dir: -1, pose: POSE.point(), t, mouth: mo(t, 'kom', 'grim'), brow: -.9 }); } else if (K === 1) { colosseum(t, true); push(960, 400, 1.6); title('ИСПАНЕЦ! ИСПАНЕЦ!', '', 1, 220, 100); }
      else { colosseum(t, true); fig(720, 1010, .6, { ...MAXA, helm: 'none', shield: 'none', weapon: 'none', pose: POSE.stand(), t, brow: -.8 }); fig(1220, 1010, .6, { ...KOM, dir: -1, pose: POSE.stand(), t, mouth: 'grim', brow: .4, eyes: 'wide', headTilt: -.2 }); for (const x of [1440, 1580]) fig(x, 1010, .56, { ...PRAET, dir: -1, pose: POSE.guard(), t }); } break; }
    case 'gai': { cell(t); fig(640, 990, .6, { ...MAXS, collar: false, pose: K === 2 ? POSE.stand() : POSE.sit(), t, mouth: mo(t, 'max'), brow: -.3 }); fig(1370, 990, .6, { ...GAI, dir: -1, pose: POSE.stand(), t, mouth: mo(t, 'gai', 'grim'), brow: .3 }); for (let i = 0; i < 6; i++) line([[1100 + i * 70, 300], [1100 + i * 70, 1080]], 14, '#3a3a44'); break; }
    case 'colossus': { colosseum(t, true); const CO = { kit: 'glad', big: 1.4, skin: '#b88060', helm: 'grill', helmCol: '#5a5a62', crest: '#1a1a1a', weapon: 'hammer', shield: 'none', manica: true, greave: true }; const k = ss(seg(u, 0, .5));
      fig(lerp(1700, 1250, k), 1000, .58, { ...CO, dir: -1, pose: k < 1 ? POSE.walk(t * 4) : POSE.guard(), t }); fig(700, 1010, .56, { ...MAXA, pose: POSE.guard(), t }); if (K === 1) for (const [x, d] of [[180, 1], [1760, -1]]) tiger(x, 920, .7, { dir: d, roar: Math.max(0, Math.sin(t * 3)), chain: [d > 0 ? -150 : -150, -100] }); break; }
    case 'colfight': { colosseum(t, true); const CO = { kit: 'glad', big: 1.4, skin: '#b88060', helm: 'grill', helmCol: '#5a5a62', crest: '#1a1a1a', weapon: 'hammer', shield: 'none', manica: true, greave: true };
      tiger(200, 920, .7, { dir: 1, lunge: K === 1 ? Math.max(0, Math.sin(lu * Math.PI)) : 0, roar: 1 }); tiger(1740, 920, .7, { dir: -1, roar: Math.max(0, Math.sin(t * 3)) });
      if (K === 0) { const k = lu; fig(1150, 1000, .58, { ...CO, dir: -1, pose: POSE.atk(clamp(k * 1.4, 0, 1)), t }); fig(800, 1010, .56, { ...MAXA, shield: k > .5 ? 'none' : 'oval', pose: POSE.block(), t, mouth: 'pain' }); if (k > .5) { F(L([[880, 620], [940, 600], [900, 760]]), '#6a4a2a'); F(L([[860, 700], [920, 760], [840, 860]]), '#6a4a2a'); } }
      else if (K === 1) { lie(560, 1040, .56, { ...MAXA, shield: 'none', mouth: 'pain' }, -1.4); fig(1150, 1000, .58, { ...CO, dir: -1, pose: POSE.guard(), t }); }
      else if (K === 2) { const k = lu; fig(1100, 1000 + (k > .5 ? 60 : 0), .58, { ...CO, dir: -1, pose: k > .5 ? POSE.hurt() : POSE.atk(.2), t, mouth: k > .5 ? 'pain' : 'grim' }); fig(lerp(600, 880, k), 1010, .56, { ...MAXA, shield: 'none', pose: POSE.thrust(k), bloody: k > .5, t, mouth: 'shout' }); if (k > .5) spray(1000, 600, (k - .5) / .5, 1, 26, 1.1, 4); }
      else { fig(1100, 1000, .58, { ...CO, dir: -1, pose: POSE.kneel(), t, mouth: 'pain', wounds: [[30, -260, 1.4]] }); pool(1080, 1010, 200); splats(1000, 1030, 14, 6); fig(820, 1010, .56, { ...MAXA, shield: 'none', pose: POSE.stand(), bloody: true, t }); } break; }
    case 'thumbs': { if (K === 0) { push(960, 520, 1.5); imperialBox(t); fig(960, 690, .38, { ...KOM, pose: { ...POSE.sit(), na: [1.5, 1.4] }, t, mouth: 'shout', brow: -1 }); title('ДОБЕЙ!', '', ss(seg(lu, .3, .45)), 380); }
      else { colosseum(t, K === 2); fig(1100, 1000, .58, { kit: 'glad', big: 1.4, skin: '#b88060', helm: 'grill', helmCol: '#5a5a62', crest: '#1a1a1a', dir: -1, pose: POSE.kneel(), t, wounds: [[30, -260, 1.4]] }); pool(1080, 1010, 200); fig(K === 1 ? lerp(820, 500, ss(lu)) : 500, 1010, .56, { ...MAXA, shield: 'none', dir: -1, pose: K === 1 ? POSE.walk(t * 4) : POSE.stand(), bloody: true, t }); } break; }
    case 'plan': { if (K < 2) { palace(t); fig(960, 1010, .66, { ...KOM, pose: K === 1 ? POSE.point() : { ...POSE.stand(), fa: [1.5, 1.4], na: [1.4, 1.4] }, t, mouth: mo(t, 'kom', 'shout'), brow: -1, eyes: 'wide' }); }
      else { armory(t); fig(900, 1010, .58, { kit: 'tunic', col: '#3a3a3a', face: { hair: '#1a1a1a' }, pose: POSE.carry(), weapon: 'gladius', blunt: true, t, mouth: 'grim', eyes: 'open' }); F(R(1100, 900, 300, 30, 6), '#6a4428'); if (lu > .5) line([[1200, 900], [1240, 880]], 4, '#fff'); } break; }
    case 'final': { colosseum(t, true); const KO = { ...KOM, cloak: '#5a1a6a', weapon: 'gladius', shield: 'none' }, MX = { ...MAXA, helm: 'none', shield: 'none', kit: 'glad', armorOff: K >= 3 };
      if (K === 0) { push(960, 600, lerp(1.0, 1.08, lu)); fig(700, 1010, .6, { ...MX, pose: POSE.guard(), t }); fig(1220, 1010, .6, { ...KO, dir: -1, pose: POSE.guard(), t, mouth: 'smirk' }); }
      else if (K === 1) { fig(700, 1010, .6, { ...MX, pose: POSE.stand(), t }); fig(1220, 1010, .6, { ...KO, dir: -1, pose: POSE.stand(), t, mouth: 'smirk' }); }
      else if (K === 2 || K === 3) { duel(t - G.t0, { ...MX, weapon: 'gladius' }, KO, 800, 1140, 1010, .6, { len: 1.6, m: [[.15, 'a'], [.8, 'b']] }, { blood: false, aBleeds: false }); if (K === 3) { const k = ss(seg(lu, .3, .7)); g.save(); g.translate(lerp(790, 700, k), lerp(720, 1000, k)); g.rotate(k * 1.4); F(L([[-60, -80], [60, -80], [70, 60], [-70, 60]]), grad(-60, 0, 60, 0, [[0, '#4a3020'], [.6, '#8a6040'], [1, '#5a3a24']]), 3); for (const y of [-40, 0, 40]) line([[-60, y], [64, y]], 3, '#3a2414'); g.restore(); } if (K === 2) { const k = (lu * 3) % 1; if (k > .3 && k < .5) for (let i = 0; i < 10; i++) { const an = i / 10 * TAU; line([[970 + Math.cos(an) * 20, 640 + Math.sin(an) * 20], [970 + Math.cos(an) * 80, 640 + Math.sin(an) * 80]], 4, '#fff6b0'); } } }
      else { duel(t - G.t0, KO, MX, 800, 1140, 1010, .6, { len: 2.4, m: [[.15, 'a']] }, { once: true }); } if (K === 5) { push(960, 400, 1.0); } break; }
    case 'turn': { colosseum(t, true); const KO = { ...KOM, weapon: 'gladius', shield: 'none' }, MX = { ...MAXA, helm: 'none', shield: 'none', wounds: [[50, -220, 1.2]] };
      if (K === 0) { push(960, 770, 1.7); fig(900, 1100, .6, { ...MX, pose: POSE.guard(), t, mouth: 'grim', brow: -1 }); sepia(.25); }
      else if (K === 1) { const k = lu; fig(820 + k * 120, 1010, .6, { ...MX, weapon: 'none', pose: k < .4 ? POSE.guard() : { ...POSE.thrust(1), fa: [1.6, 0] }, t, mouth: 'shout' }); fig(1180, 1010, .6, { ...KO, dir: -1, pose: k < .4 ? POSE.atk(k * 2) : { ...POSE.stand(), na: [1.6, .2], lean: -.1 }, t, mouth: k > .4 ? 'pain' : 'smirk' }); if (k < .4) { F(L([[700, 990], [800, 985], [810, 995], [700, 1000]]), '#d8dce4', 2); } }
      else if (K === 2) { const k = (lu * 2) % 1; fig(900, 1010, .6, { ...MX, weapon: 'none', pose: POSE.atk(k), t, mouth: 'shout' }); fig(1180 + k * 20, 1010, .6, { ...KO, weapon: 'none', dir: -1, pose: k > .5 ? POSE.stagger() : POSE.guard(), t, mouth: 'pain', bloodFace: lu > .5 }); F(L([[1300, 1000], [1420, 990], [1430, 1002], [1300, 1010]]), '#f0d070', 2); if (k > .5) spray(1130, 620, (k - .5) * 2, 1, 14, 1, Math.floor(lu * 2)); }
      else { lie(1200, 1050, .6, { ...KO, weapon: 'none', eyes: 'closed', bloodFace: true }, 1.52); pool(1150, 1055, 120); fig(820, 1010, .6, { ...MX, weapon: 'none', pose: POSE.stand(), t, mouth: 'grim', brow: -.4 }); } break; }
    case 'stop': { colosseum(t, true); const k = ss(seg(u, 0, .35)); lie(1200, 1050, .6, { ...KOM, weapon: 'none', eyes: 'closed', bloodFace: true }, 1.52); fig(820, 1010, .6, { ...MAXA, helm: 'none', shield: 'none', weapon: 'none', pose: POSE.stand(), t, wounds: [[50, -220, 1.2]] });
      for (let i = 0; i < 5; i++) fig(lerp(2100, 1450, k) + i * 110, 1000 - (i % 2) * 30, .54, { ...PRAET, weapon: 'none', shield: 'oval', dir: -1, pose: k < 1 ? POSE.run(t * 9 + i) : (K === 2 ? { ...POSE.stand(), fa: [.1, .2] } : POSE.guard()), t }); fig(K >= 1 ? 1350 : 2200, 1010, .58, { ...GAI, dir: -1, pose: K === 1 ? POSE.raise() : POSE.stand(), t, mouth: mo(t, 'gai', 'grim') }); break; }
    case 'free': { if (K < 2) { colosseum(t, true); fig(960, 1010, .62, { ...MAXA, helm: 'none', shield: 'none', weapon: 'none', pose: K === 1 ? POSE.point() : POSE.stand(), t, mouth: mo(t, 'max'), brow: -.2, wounds: [[50, -220, 1.2]] }); }
      else { colosseum(t, true); push(960, 600, 1.4); fig(960, 1060, .6, { ...HAG, helm: 'none', pose: POSE.raise2(), t, mouth: 'smile', collar: lu < .3 }); if (lu >= .3) { const k = seg(lu, .3, .8); F(R(lerp(1000, 1250, k) - 40, lerp(600, 1000, k * k), 80, 26, 8), '#5a5a62', 3); } } break; }
    case 'sea': { seaHome(t, 'sunset', true); grave(1050, 960, .9); grave(1290, 970, .6); if (K === 0) { const k = ss(seg(lu, 0, .9)); fig(lerp(1800, 1500, k), 1000, .55, { ...MAXS, collar: false, kit: 'tunic', col: '#8a7a5a', dir: -1, pose: k < 1 ? POSE.walk(t * 3) : POSE.stand(), t }); }
      else fig(830, 1000, .55, { ...MAXS, collar: false, kit: 'tunic', col: '#8a7a5a', pose: POSE.sit(), t, mouth: K >= 1 ? (talking(t, 'max') ? 'talk' : 'smile') : 'grim', brow: .3 }); break; }
    case 'fact': { g.fillStyle = '#1a140e'; g.fillRect(0, 0, W, H); F(R(660, 260, 600, 560, 24), grad(660, 0, 1260, 0, [[0, '#8a7a5a'], [.5, '#d8c8a0'], [1, '#9a8a6a']]), 6); g.save(); g.beginPath(); g.roundRect(680, 280, 560, 520, 18); g.clip(); g.fillStyle = '#3a2a1e'; g.fillRect(680, 280, 560, 520);
      fig(950, 1240, 1.15, { ...KOM, pose: POSE.stand(), mouth: K === 0 ? 'smirk' : 'grim', eyes: K === 1 ? 'closed' : 'open', noShadow: true }); g.restore(); sepia(.25);
      title(K === 0 ? 'КОММОД · 180–192' : '192 ГОД', '', ss(seg(lu, .1, .3)), 160, 80); break; }
    case 'choice': { seaHome(t, 'sunset', true); push(960, 700, lerp(1.0, 1.15, u)); grave(1050, 960, .9); grave(1290, 970, .6); fig(830, 1000, .55, { ...MAXS, collar: false, kit: 'tunic', col: '#8a7a5a', pose: POSE.sit(), t, mouth: 'smile' }); break; }
  }
  g.restore(); grade(t); hud(t);
}
// the documentary look: darker, a soft spotlight from above, a heavy vignette; a frame with labels and a progress line
function grade(t) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(178,172,188)'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(960, -100, 50, 960, 300, 900); gr.addColorStop(0, 'rgba(255,240,210,.16)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 14; i++) { const x = (hash(i * 11) * W + t * 6 * (hash(i) - .5) * 4) % W, y = hash(i * 17) * 500 + 40, r = 10 + hash(i * 5) * 26; g.globalAlpha = .05 + .04 * Math.sin(t + i); F(E(x, y, r, r), '#ffe8b0', 0); } g.restore(); vignette(.62); }
function hud(t) { const i = IDX[shotAt(t)]; let ch = '', n = 0; for (const k of Object.keys(CHT).map(Number).sort((a, b) => a - b)) if (k <= i) { ch = CHT[k]; n++; }
  g.save(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; for (const [x, y, dx, dy] of [[40, 40, 1, 1], [W - 40, 40, -1, 1], [40, H - 40, 1, -1], [W - 40, H - 40, -1, -1]]) { g.beginPath(); g.moveTo(x + dx * 60, y); g.lineTo(x, y); g.lineTo(x, y + dy * 60); g.stroke(); }
  g.font = '700 24px Rubik'; g.letterSpacing = '4px'; g.textBaseline = 'middle'; g.fillStyle = '#e8443c'; g.beginPath(); g.arc(76, 72, 7, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.8)'; g.textAlign = 'left'; g.fillText('ИСТОРИЯ', 94, 73);
  g.textAlign = 'right'; g.fillText('ГЕНЕРАЛ МАКСИМ', W - 76, 73); if (ch) { g.textAlign = 'left'; g.fillStyle = 'rgba(255,255,255,.55)'; g.font = '700 20px Rubik'; g.fillText(ch.replace(/^[IVX]+ · /, String(n).padStart(2, '0') + ' · '), 76, H - 70); }
  const T1 = b1(BEATS[BEATS.length - 1][1]); g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(76, H - 50, W - 152, 4); g.fillStyle = '#e0b030'; g.fillRect(76, H - 50, (W - 152) * clamp(t / T1, 0, 1), 4); g.letterSpacing = '0px'; g.restore(); }
const CAPY = t => .9;
function clock(t) { const s = shotAt(t), i = IDX[s], ct = CHT[i]; if (ct) { const a = ss(seg(t, b0(s), b0(s) + .4)) * (1 - ss(seg(t, b0(s) + 2.2, b0(s) + 2.8))); if (a > 0) { g.save(); g.globalAlpha = a; P(R(0, 60, W, 120), 'rgba(0,0,0,.55)', 0); g.font = '900 54px Rubik'; g.letterSpacing = '10px'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffd23a'; g.fillText(ct, 965, 122); g.letterSpacing = '0px'; g.restore(); } } }
function choice2(t) { const end = VO10().t + (DURS.v10 || 4) + .3, k = ss(seg(t, end, end + .8)); if (k <= 0) return; g.save(); g.globalAlpha = k; g.fillStyle = 'rgba(0,0,0,.65)'; g.fillRect(0, 0, W, H); title('КОНЕЦ', 'ПОДПИШИСЬ, ЧТОБЫ НЕ ПРОПУСТИТЬ НОВЫЕ ИСТОРИИ', 1, 480); g.restore(); }
function epEvents() {
  const ev = [], add = (b, f) => BEATS.forEach((x, i) => { if (BASE[i] === b) f(x[1], i); }), first = (b, f) => add(b, (s, i) => { if (BASE[i - 1] !== b) { let z = i; while (BASE[z + 1] === b) z++; f(s, b1(BEATS[z][1]) - b0(s)); } });
  first('pro', (s, d) => ev.push({ t: b0(s), type: 'crowd', d, chant: 0 })); add('title', s => ev.push({ t: b0(s) + .2, type: 'sting' }));
  for (const b of ['forest', 'legion', 'hero', 'barb', 'exec', 'escape', 'wound']) first(b, (s, d) => ev.push({ t: b0(s), type: 'wind', d }));
  first('charge', (s, d) => { ev.push({ t: b0(s), type: 'crowd', d, chant: 0 }); ev.push({ t: b0(s), type: 'steps', d, slow: false }); });
  for (const b of ['wall', 'duel', 'escape', 'five', 'shields', 'montage', 'colfight']) add(b, s => { for (let x = b0(s) + .45, n = 0; x < b1(s); x += b === 'wall' ? TAU / 5 : .8, n++) ev.push({ t: x, type: n % 3 === 2 ? 'hit' : 'clang' }); });
  add('giant', (s, i) => { if (BASE[i - 1] === 'giant' && BASE[i + 1] === 'giant') ev.push({ t: b0(s) + (b1(s) - b0(s)) * .75, type: 'hit' }); }); add('giant', (s, i) => { if (BASE[i + 1] !== 'giant') ev.push({ t: b0(s) + .2, type: 'thud' }); });
  first('victory', (s, d) => { ev.push({ t: b0(s), type: 'crowd', d, chant: 1 }); ev.push({ t: b0(s), type: 'sting' }); });
  add('cup', (s, i) => { if (BASE[i + 1] !== 'cup') ev.push({ t: b0(s) + (b1(s) - b0(s)) * .55, type: 'thud' }); }); first('dead', (s) => ev.push({ t: b0(s), type: 'sting' }));
  first('ride', (s, d) => { for (let x = b0(s); x < b0(s) + d; x += 1 / 3.2) ev.push({ t: x, type: 'thud' }); }); first('kom', (s) => ev.push({ t: b0(s), type: 'steps', d: 3 }));
  first('faint', (s) => ev.push({ t: b0(s) + .8, type: 'thud' })); first('graves', (s) => ev.push({ t: b0(s), type: 'sting' }));
  for (const b of ['arena1', 'five', 'silent', 'montage', 'rome', 'battle', 'shields', 'crowd', 'meet', 'chant', 'colossus', 'colfight', 'thumbs', 'final', 'turn', 'stop', 'free']) first(b, (s, d) => ev.push({ t: b0(s), type: 'crowd', d, chant: ['chant', 'crowd', 'montage', 'free'].includes(b) ? 1 : 0 }));
  add('turn', (s, i) => { if (BASE[i - 1] === 'turn') for (let x = b0(s) + .4; x < b1(s); x += .9) ev.push({ t: x, type: 'hit' }); }); add('final', (s, i) => { const k = i - IDX[BEATS.find((b, j) => BASE[j] === 'final')[1]]; if (k === 2 || k === 4) ev.push({ t: b0(s) + .5, type: 'hit' }); });
  first('spar', (s, d) => { for (let x = b0(s) + .4; x < b0(s) + d * .5; x += .9) ev.push({ t: x, type: 'click' }); }); first('colossus', (s) => ev.push({ t: b0(s), type: 'sting' }));
  for (const b of ['school', 'spar']) first(b, (s, d) => ev.push({ t: b0(s), type: 'beat', d, bpm: 110 }));
  return ev;
}
// ---------------------------------------------------------------- HUD: clock badge, captions, the choice
const span = v => { const i = VO.indexOf(v), nx = VO[i + 1]; let b = v.t + Math.max(1.4, (DURS[v.id] ?? 2.5) + .35); if (nx) b = Math.min(b, nx.t - .05); return [v.t - .05, b]; };
function rr(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function words(v) { const raw = v.text.split(' ').filter(w => /[\wа-яё]/i.test(w)); const ws = WORDS[v.id] || raw.map((w, i) => [w, i * .3]); let q = false;
  return ws.map(([w, st], i) => { const o = raw[i] || w, open = /«/.test(o), close = /»/.test(o); if (open) q = true; const col = (RED[v.id] || []).includes(o.toLowerCase().replace(/«/g, '')) ? '#ff3b3b' : q ? '#5ec8ff' : '#ffffff'; if (close) q = false; return { w: o.replace(/[«»]/g, '').toUpperCase(), st, col }; }); }
function captions(t) {
  const v = VO.find(v => t >= span(v)[0] && t < span(v)[1]); if (!v) return;
  const [a, b] = span(v), al = ss(seg(t, a, a + .06)) * (1 - ss(seg(t, b - .12, b))), ws = words(v), chunks = []; let cur = [];
  ws.forEach((x, i) => { cur.push(i); if (cur.length === 3 || /[.,:!?—]$/.test(x.w)) { chunks.push(cur); cur = []; } }); if (cur.length) chunks.push(cur);
  let k = 0; ws.forEach((x, i) => { if (t >= v.t + x.st - .05) k = i; }); const ch = chunks.find(c => c.includes(k)), c0 = v.t + ws[ch[0]].st - .05, pop = eo(seg(t, c0, c0 + .12));
  g.save(); g.globalAlpha = al; g.textBaseline = 'middle'; g.textAlign = 'left'; g.lineJoin = 'round'; const FS = 64; g.font = `900 ${FS}px Rubik`;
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
  clock(t); captions(t); if (t >= T.choice) choice2(t);
}
function events() {
  const ev = epEvents();
  ev.push({ t: VO10().t, type: 'pop' }, { t: VO10().t + OPTB(), type: 'pop' });
  VO.forEach(v => ev.push({ t: v.t, type: 'vo', id: v.id }));
  for (const [k, v] of Object.entries(BT)) ev.push({ t: v.t0, type: 'cue', name: k });
  return ev.sort((a, b) => a.t - b.t);
}
window.render = render; window.DUR = DUR; window.EV = events();
window.SUBS_CUES = VO.filter(v => true).map(v => { const [a, b] = span(v); return { t0: a, t1: b, text: v.text }; });
await document.fonts.load('900 96px Rubik'); await document.fonts.load('700 40px Rubik');
render(+(QS.get('t') ?? 5)); window.READY = true;
