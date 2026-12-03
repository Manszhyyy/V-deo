// «Коммод» — a 2D documentary film (16:9) on the real history of emperor Commodus (Cassius Dio, Herodian, Historia Augusta). The look and all narration lines are our own.
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';


const EP = { title: 'КОММОД', next: '' };
const BEATS = [["l001", "pro_0", 5.87], ["l002", "pro_1", 5.38], ["l003", "pro2_2", 3.75], ["l004", "pro2_3", 5.05], ["l005", "title_4", 5.31], ["l006", "aurwrite_5", 3.15], ["l007", "aurwrite_6", 6.58], ["l008", "aurwrite_7", 3.99], ["l009", "twins_8", 3.36], ["l010", "twins_9", 6.43], ["l011", "twin2_10", 3.89], ["l012", "twin2_11", 4.79], ["l013", "lessons_12", 4.79], ["l014", "lessons_13", 3.1], ["l015", "games_14", 5.07], ["l016", "archery_15", 4.05], ["l017", "aurworry_16", 4.24], ["l018", "caesar_17", 5.02], ["l019", "danube_18", 3.11], ["l020", "danube_19", 4.42], ["l021", "raid_20", 4.82], ["l022", "aurwar_21", 4.86], ["l023", "tentwrite_22", 5.06], ["l024", "komcamp_23", 4.31], ["l025", "komcamp_24", 3.53], ["l026", "plague_25", 3.68], ["l027", "sick_26", 3.77], ["l028", "sick_27", 4.42], ["l029", "sick_28", 10.27], ["l030", "sun_29", 6.56], ["l031", "dead_30", 5.54], ["l032", "dead_31", 7.85], ["l033", "kom18_32", 5.46], ["l034", "council_33", 4.79], ["l035", "council_34", 8.04], ["l036", "peace_35", 6.67], ["l037", "triumph_36", 5.43], ["l038", "triumph_37", 5.05], ["l039", "feast_38", 6.47], ["l040", "sister_39", 5.54], ["l041", "sister_40", 4.92], ["l042", "sister_41", 3.94], ["l043", "tunnel_42", 6.54], ["l044", "tunnel_43", 4.83], ["l045", "grab_44", 6.67], ["l046", "grab_45", 6.16], ["l047", "exile_46", 4.94], ["l048", "senate_47", 7.1], ["l049", "senate_48", 4.78], ["l050", "perennis_49", 5.25], ["l051", "perennis_50", 4.59], ["l052", "march_51", 5.61], ["l053", "march_52", 5.14], ["l054", "cleander_53", 4.82], ["l055", "cleander_54", 5.83], ["l056", "cleander_55", 8.03], ["l057", "consuls_56", 5.89], ["l058", "hunger_57", 4.37], ["l059", "riot_58", 4.54], ["l060", "riot_59", 3.66], ["l061", "marcia_60", 5.55], ["l062", "marcia_61", 6.48], ["l063", "head_62", 4.09], ["l064", "head_63", 5.22], ["l065", "head_64", 7.09], ["l066", "herc_65", 3.53], ["l067", "herc_66", 4.6], ["l068", "herc2_67", 3.21], ["l069", "names_68", 5.99], ["l070", "names_69", 8.84], ["l071", "rename_70", 5.24], ["l072", "colossus_71", 4.43], ["l073", "colossus_72", 3.47], ["l074", "ludus_73", 4.29], ["l075", "ludus_74", 5.59], ["l076", "ludus_75", 6.9], ["l077", "games192_76", 5.14], ["l078", "games192_77", 5.84], ["l079", "bears_78", 3.48], ["l080", "bears_79", 5.3], ["l081", "ostrich_80", 6.57], ["l082", "ostrich_81", 5.11], ["l083", "beasts_82", 5.87], ["l084", "gladfight_83", 4.82], ["l085", "gladfight_84", 3.95], ["l086", "gladfight_85", 6.7], ["l087", "win_86", 4.09], ["l088", "pay_87", 6.43], ["l089", "senators_88", 3.5], ["l090", "chant_89", 5.96], ["l091", "dio_90", 4.97], ["l092", "ohead_91", 4.63], ["l093", "ohead_92", 7.53], ["l094", "ohead_93", 5.35], ["l095", "laurel_94", 4.72], ["l096", "laurel_95", 6.48], ["l097", "plan_96", 3.05], ["l098", "plan_97", 6.42], ["l099", "plan_98", 4.03], ["l100", "beg_99", 5.07], ["l101", "beg_100", 7.97], ["l102", "tablet_101", 3.7], ["l103", "tablet_102", 4.21], ["l104", "boy_103", 4.96], ["l105", "boy_104", 3.62], ["l106", "boy_105", 3.82], ["l107", "poison_106", 4.58], ["l108", "poison_107", 3.73], ["l109", "sickk_108", 4.21], ["l110", "sickk_109", 4.59], ["l111", "narc_110", 4.74], ["l112", "narc_111", 3.85], ["l113", "bath_112", 4.02], ["l114", "bath_113", 5.42], ["l115", "bath_114", 6.87], ["l116", "end31_115", 5.26], ["l117", "morning_116", 4.51], ["l118", "statues_117", 5.83], ["l119", "statues_118", 5.59], ["l120", "pertinax_119", 4.5], ["l121", "pertinax_120", 3.98], ["l122", "auction_121", 7.56], ["l123", "auction_122", 4.07], ["l124", "severus_123", 6.48], ["l125", "severus_124", 4.42], ["l126", "legacy_125", 6.15], ["l127", "film_126", 4.45], ["l128", "film_127", 5.48], ["l129", "endq_128", 7.42], ["v10", "choice", 3.04]];
const CH = [['А', '', '#ff4a4a'], ['Б', '', '#4ad0ff']];
const RED = {};
const CHT = {"5": "I · СЫН ФИЛОСОФА", "18": "II · ВОЙНА", "32": "III · ИМПЕРАТОР", "39": "IV · ЗАГОВОР", "49": "V · ФАВОРИТЫ", "65": "VI · ГЕРКУЛЕС", "73": "VII · АРЕНА", "96": "VIII · ПЛАН", "106": "IX · ПОСЛЕДНЯЯ НОЧЬ", "116": "X · ПОСЛЕ"};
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
  if (type === 'lion') {   // the Nemean lion's skin over the head: a mane round the face, the lion's brow, ears and eyes above the forehead
    F(() => { g.moveTo(-60, 70); g.bezierCurveTo(-120, 30, -124, -80, -60, -118); g.bezierCurveTo(-10, -146, 70, -140, 100, -84); g.quadraticCurveTo(110, -54, 92, -40); g.quadraticCurveTo(60, -66, 10, -62); g.quadraticCurveTo(-34, -56, -42, -10); g.quadraticCurveTo(-48, 40, -30, 84); g.closePath(); }, grad(-110, -60, 100, 0, [[0, '#7a4a1a'], [.6, '#b87a34'], [1, '#d8a050']]), 3);
    for (let i = 0; i < 7; i++) line([[-96 + i * 6, -60 + i * 20], [-72 + i * 4, -50 + i * 20]], 3, '#6a3a12');
    F(() => { g.moveTo(-20, -96); g.quadraticCurveTo(40, -124, 104, -82); g.quadraticCurveTo(118, -62, 100, -50); g.quadraticCurveTo(50, -74, -10, -70); g.closePath(); }, '#d8a050', 3);
    for (const ex of [-6, 52]) F(L([[ex - 16, -112], [ex, -140], [ex + 16, -114]]), '#b87a34', 2.5);
    F(E(36, -88, 7, 5), '#2a1a0a', 0); F(E(76, -82, 6, 5), '#2a1a0a', 0); F(E(106, -66, 10, 8), '#3a1a10', 2); return; }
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
  if (w === 'club') { F(L([[-40, -12], [200, -26], [260, -34], [290, 0], [260, 34], [200, 26], [-40, 12]]), grad(0, -30, 0, 30, [[0, '#a8743a'], [.5, '#7a4a22'], [1, '#4a2a12']]), 3); for (const k of [80, 150, 220]) F(E(k, -18 - k * .04, 8, 6), '#4a2a12', 0); }
  if (w === 'dagger') { F(L([[20, -7], [120, -5], [146, 0], [120, 5], [20, 7]]), grad(0, -7, 0, 7, [[0, '#f4f6fa'], [1, '#8a8e98']]), 2.5); F(R(10, -18, 12, 36, 4), '#c8a040', 2); F(R(-26, -7, 38, 14, 6), '#3a2a1a', 2); }
  if (w === 'bow') { g.rotate(-Math.PI / 2); line([[0, -150], [-40, -60, -40, 60], [0, 150]], 9, '#6a4428'); line([[0, -150], [0, 150]], 2.5, '#e8e0d0'); g.rotate(Math.PI / 2); F(R(-10, -4, 230, 8, 3), '#c8a070', 1.5); F(L([[220, -12], [256, 0], [220, 12]]), '#c8ccd6', 2); }
  if (w === 'scroll') { g.rotate(-(-a + Math.PI / 2 + (o.wAng || 0))); F(R(-60, -70, 120, 120, 6), '#efe2bc', 2.5); for (let i = 0; i < 5; i++) line([[-44, -50 + i * 20], [40 - (i % 2) * 20, -50 + i * 20]], 3, '#8a6a4a'); F(R(-70, -84, 140, 22, 10), '#c8a870', 2.5); F(R(-70, 42, 140, 22, 10), '#c8a870', 2.5); }
  if (w === 'tablet') { g.rotate(-(-a + Math.PI / 2 + (o.wAng || 0))); F(R(-56, -76, 112, 140, 8), '#7a5030', 2.5); F(R(-44, -64, 88, 116, 4), '#3a3a30', 0); for (let i = 0; i < 4; i++) line([[-34, -46 + i * 26], [30, -46 + i * 26]], 3, '#c8b890'); }
  if (w === 'head') { g.rotate(-(-a + Math.PI / 2 + (o.wAng || 0))); line([[0, -10], [-6, 60]], 12, '#5a4a4a'); F(E(0, -24, 22, 18), '#6a5a5a', 2.5); F(L([[18, -28], [52, -20], [18, -14]]), '#d8a040', 2); F(E(6, -30, 4, 4), '#111', 0); }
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
// the documentary look: darker, a soft spotlight from above, a heavy vignette; a frame with labels and a progress line
function grade(t) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(178,172,188)'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(960, -100, 50, 960, 300, 900); gr.addColorStop(0, 'rgba(255,240,210,.16)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 14; i++) { const x = (hash(i * 11) * W + t * 6 * (hash(i) - .5) * 4) % W, y = hash(i * 17) * 500 + 40, r = 10 + hash(i * 5) * 26; g.globalAlpha = .05 + .04 * Math.sin(t + i); F(E(x, y, r, r), '#ffe8b0', 0); } g.restore(); vignette(.62); }
function hud(t) { const i = IDX[shotAt(t)]; let ch = '', n = 0; for (const k of Object.keys(CHT).map(Number).sort((a, b) => a - b)) if (k <= i) { ch = CHT[k]; n++; }
  g.save(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; for (const [x, y, dx, dy] of [[40, 40, 1, 1], [W - 40, 40, -1, 1], [40, H - 40, 1, -1], [W - 40, H - 40, -1, -1]]) { g.beginPath(); g.moveTo(x + dx * 60, y); g.lineTo(x, y); g.lineTo(x, y + dy * 60); g.stroke(); }
  g.font = '700 24px Rubik'; g.letterSpacing = '4px'; g.textBaseline = 'middle'; g.fillStyle = '#e8443c'; g.beginPath(); g.arc(76, 72, 7, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.8)'; g.textAlign = 'left'; g.fillText('ИСТОРИЯ', 94, 73);
  g.textAlign = 'right'; g.fillText('КОММОД', W - 76, 73); if (ch) { g.textAlign = 'left'; g.fillStyle = 'rgba(255,255,255,.55)'; g.font = '700 20px Rubik'; g.fillText(ch.replace(/^[IVX]+ · /, String(n).padStart(2, '0') + ' · '), 76, H - 70); }
  const T1 = b1(BEATS[BEATS.length - 1][1]); g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(76, H - 50, W - 152, 4); g.fillStyle = '#e0b030'; g.fillRect(76, H - 50, (W - 152) * clamp(t / T1, 0, 1), 4); g.letterSpacing = '0px'; g.restore(); }
const CAPY = t => .9;
function clock(t) { const s = shotAt(t), i = IDX[s], ct = CHT[i]; if (ct) { const a = ss(seg(t, b0(s), b0(s) + .4)) * (1 - ss(seg(t, b0(s) + 2.2, b0(s) + 2.8))); if (a > 0) { g.save(); g.globalAlpha = a; P(R(0, 60, W, 120), 'rgba(0,0,0,.55)', 0); g.font = '900 54px Rubik'; g.letterSpacing = '10px'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffd23a'; g.fillText(ct, 965, 122); g.letterSpacing = '0px'; g.restore(); } } }
function choice2(t) { const end = VO10().t + (DURS.v10 || 4) + .3, k = ss(seg(t, end, end + .8)); if (k <= 0) return; g.save(); g.globalAlpha = k; g.fillStyle = 'rgba(0,0,0,.65)'; g.fillRect(0, 0, W, H); title('КОНЕЦ', 'ПОДПИШИСЬ, ЧТОБЫ НЕ ПРОПУСТИТЬ НОВЫЕ ИСТОРИИ', 1, 480); g.restore(); }
// ---------------------------------------------------------------- «Коммод»: people (real figures of 161–193 AD; the look is our own)
const AURF = { hair: '#d8d8d8', beard: '#d0d0d0', age: 1, wreath: true }, KOMF = { hair: '#d8b060', beard: '#c89a48', wreath: true }, KOMY = { hair: '#d8b060', stubble: false };
const AURG = { kit: 'general', cloak: '#5a1a6a', face: AURF, skin: SK.old, greave: true };
const KOMB = { kit: 'tunic', col: '#efe4cc', face: KOMY, skin: SK.pale }, KOMT = { kit: 'toga', face: { ...KOMY, wreath: true }, skin: SK.pale };
const KOMH = { kit: 'glad', helm: 'lion', cloak: '#b87a34', weapon: 'club', face: KOMF, skin: SK.pale, greave: false };
const KOMG = { kit: 'glad', helm: 'grill', crest: '#d8a020', helmCol: '#e8c860', shield: 'oval', shieldCol: '#c8a020', weapon: 'gladius', face: KOMF, skin: SK.pale, manica: true };
const KOMA = { ...KOMG, helm: 'none' };
const LUC = { kit: 'dress', col: '#6a2a5a', face: { fem: true, long: true, hair: '#c8a050' }, skin: SK.pale }, MAR = { kit: 'dress', col: '#9a2a2a', face: { fem: true, long: true, hair: '#2a1a12' }, skin: '#e8b898' };
const KVI = { kit: 'toga', face: { hair: '#2a1a12', stubble: true }, weapon: 'dagger' }, PER = { kit: 'praet', helm: 'none', face: { hair: '#3a2a1a', beard: '#3a2a1a', scar: true }, weapon: 'none', shield: 'none' };
const CLE = { kit: 'tunic', col: '#2a4a3a', face: { bald: true, hair: '#4a3a2a', beard: '#2a2a1a' }, skin: '#c8906a', big: 1.08 }, ECL = { kit: 'tunic', col: '#4a4a5a', face: { hair: '#5a5a5a', age: 1 } };
const LAET = { kit: 'praet', helm: 'none', face: { hair: '#1a1a1a', beard: '#1a1a1a' }, weapon: 'none', shield: 'none' }, NAR = { kit: 'glad', face: { hair: '#1a1a1a', stubble: true }, skin: '#c89070', big: 1.12, greave: false, weapon: 'none' };
const DIO = { kit: 'toga', face: { hair: '#2a2a2a', beard: '#2a2a2a', wreath: true } }, SEN = [{ kit: 'toga', face: { hair: '#8a8a8a', beard: '#9a9a9a', age: 1, wreath: true } }, { kit: 'toga', face: { bald: true, hair: '#5a4a3a', wreath: true }, skin: '#c8906a' }, { kit: 'toga', face: { hair: '#3a2a1a', wreath: true }, skin: SK.pale }, { kit: 'toga', face: { hair: '#d8d8d8', age: 1, wreath: true }, skin: SK.old }];
const TEACH = { kit: 'toga', face: { hair: '#e8e8e8', beard: '#e8e8e8', age: 1 }, skin: SK.old, weapon: 'scroll' }, PERT = { kit: 'general', cloak: '#5a1a6a', face: { hair: '#e0e0e0', beard: '#e0e0e0', age: 1, wreath: true }, skin: SK.old };
const SEV = { kit: 'general', cloak: '#5a1a6a', face: { hair: '#1a1a1a', beard: '#1a1a1a', wreath: true }, skin: SK.dark }, GEN = [{ kit: 'general', cloak: '#9a1418', face: { hair: '#6a6a6a', beard: '#7a7a7a', age: 1 } }, { kit: 'general', cloak: '#9a1418', face: { hair: '#2a1a12', scar: true } }, { kit: 'general', cloak: '#9a1418', face: { bald: true, hair: '#4a3a2a', beard: '#4a3a2a' }, skin: '#c8906a' }];
const PEOPLE = [{ kit: 'tunic', col: '#7a5a3a', face: { hair: '#2a1a12', beard: '#2a1a12' } }, { kit: 'dress', col: '#5a6a8a', face: { fem: true, long: true, hair: '#3a2014' } }, { kit: 'tunic', col: '#6a6a4a', face: { hair: '#8a6a3a' }, skin: SK.pale }, { kit: 'tunic', col: '#8a4a3a', face: { bald: true, hair: '#2a2a2a', beard: '#3a3a3a' }, skin: SK.dark }, { kit: 'dress', col: '#8a6a3a', face: { fem: true, long: true, hair: '#1a1a1a' }, skin: '#c8906a' }, { kit: 'tunic', col: '#4a5a6a', face: { hair: '#1a1a1a' }, skin: SK.dark }];
// ---------------------------------------------------------------- places and props
function study(t, lamp = true) { g.fillStyle = '#1c130f'; g.fillRect(0, 0, W, H); for (let i = 0; i < 4; i++) F(R(120 + i * 480, 80, 80, 780, 6), grad(120 + i * 480, 0, 200 + i * 480, 0, [[0, '#3a2a24'], [.6, '#6a5448'], [1, '#3a2a24']]), 0);
  F(R(1380, 180, 300, 260, 12), '#0c1430', 5); F(E(1600, 250, 30, 30), '#f8f0d0', 0); line([[1530, 180], [1530, 440]], 8, '#2a1c16'); line([[1380, 310], [1680, 310]], 8, '#2a1c16'); P(R(0, 860, W, 220), '#140d0a', 0);
  if (lamp) { glowAt(1180, 760, 520, 'rgba(255,170,70,.45)'); F(E(1180, 770, 10, 18), '#ffd070', 0); } }
function desk(x, y, w = 640) { F(R(x - w / 2, y, w, 34, 8), '#6a4428'); F(R(x - w / 2 + 20, y + 30, w - 40, 160, 4), '#4a2e1a'); F(E(x + w / 2 - 90, y - 10, 34, 12), '#c8a040', 3); F(E(x + w / 2 - 90, y - 26, 8, 16), '#ffd070', 0); }
function stool(x, y, s) { F(R(x - 90 * s, y - 230 * s, 180 * s, 26 * s, 8 * s), '#6a4428'); for (const d of [-1, 1]) F(R(x + d * 66 * s - 10 * s, y - 210 * s, 20 * s, 210 * s, 4), '#4a2e1a'); }
function scrollOpen(x, y, w, h, txt) { F(R(x - w / 2, y - h / 2, w, h, 8), grad(x - w / 2, 0, x + w / 2, 0, [[0, '#d8c8a0'], [.5, '#f4ead0'], [1, '#d8c8a0']])); F(R(x - w / 2 - 20, y - h / 2 - 14, 40, h + 28, 16), '#c8a870'); F(R(x + w / 2 - 20, y - h / 2 - 14, 40, h + 28, 16), '#c8a870');
  for (let i = 0; i < 7; i++) line([[x - w / 2 + 50, y - h / 2 + 50 + i * (h - 90) / 6], [x + w / 2 - 60 - (i % 3) * 40, y - h / 2 + 50 + i * (h - 90) / 6]], 4, '#7a5a3a'); if (txt) textC(txt, x, y - h / 2 - 50, 44, '#ffd23a', 900); }
function cradle(x, y, s, baby = true) { g.save(); g.translate(x, y); g.scale(s, s); F(L([[-150, -120], [150, -120], [120, 0], [-120, 0]]), '#8a5a32'); line([[-130, 10], [-100, 40, 100, 40], [130, 10]], 10, '#5a3a20'); F(R(-140, -150, 280, 40, 18), '#efe4cc');
  if (baby) { F(E(-40, -150, 44, 40), SK.pale, 3); F(E(-30, -158, 30, 10), '#d8b060', 0); line([[-50, -150], [-40, -146]], 3); line([[-24, -150], [-14, -146]], 3); } g.restore(); }
function shelfScrolls(x, y) { F(R(x, y, 420, 300, 6), '#4a2e1a'); for (let r = 0; r < 3; r++) { line([[x, y + 100 * r + 100], [x + 420, y + 100 * r + 100]], 6, '#2a1a10'); for (let i = 0; i < 6; i++) F(E(x + 40 + i * 66, y + 100 * r + 70, 26, 26), '#e8dab0', 3); } }
function target(x, y, s, hit) { g.save(); g.translate(x, y); g.scale(s, s); F(R(-10, 0, 20, 220, 4), '#5a3a20'); for (const [r, c] of [[110, '#f4ecdc'], [84, '#c8241c'], [58, '#f4ecdc'], [32, '#c8241c']]) F(E(0, -20, r, r), c, 4);
  if (hit) { F(R(-120, -26, 120, 10, 3), '#c8a070', 2); F(L([[-130, -36], [-100, -21], [-130, -6]]), '#e8e4dc', 2); } g.restore(); }
function chariot(x, y, s, t, col) { horse(x + 160 * s, y, s * .9, { gallop: t * 10, col: '#e8e0d4', blanket: col }); horse(x + 220 * s, y - 20 * s, s * .85, { gallop: t * 10 + 1, col: '#5a3a24', blanket: col }); g.save(); g.translate(x, y); g.scale(s, s);
  F(L([[-140, -200], [10, -200], [40, -60], [-140, -60]]), col); F(E(-60, -50, 70, 70), '#5a3a22', 6); for (let i = 0; i < 6; i++) line([[-60, -50], [-60 + Math.cos(t * 12 + i) * 64, -50 + Math.sin(t * 12 + i) * 64]], 4, '#3a2414'); F(E(-60, -50, 14, 14), '#c8a040', 3); g.restore();
  fig(x - 50 * s, y - 150 * s, s * .9, { kit: 'tunic', col, face: { hair: '#2a1a12' }, pose: { ...POSE.stand(), na: [1.2, .3], fa: [1.1, .3], lean: .15 }, t, noShadow: true }); }
function circus(t) { skyG('#8ac0e8', '#f4e8d0'); P(R(0, 200, W, 380), '#c8b490', 0); crowdRows(t, 250, 4, 34, .9, ['#8a5a4a', '#5a4a7a', '#9a7a3a', '#4a6a7a', '#7a3a3a'], true); P(R(0, 560, W, 40), '#6a5a48', 6); P(R(0, 600, W, 480), '#e0c088', 0);
  P(R(0, 760, W, 60), '#c8a878', 0); for (let i = 0; i < 3; i++) F(L([[300 + i * 640, 760], [320 + i * 640, 640], [340 + i * 640, 760]]), '#e8dcc0', 3); for (let i = 0; i < 30; i++) P(E((hash(i) * W - t * 400) % W + W, 900 + hash(i * 3) * 160, 40, 6), 'rgba(170,130,80,.35)', 0); }
function river(t, night) { forest(t, { night }); P(R(0, 800, W, 110), night ? '#2a3a5a' : '#5a7a9a', 0); for (let i = 0; i < 16; i++) P(E((hash(i) * W + t * 40) % W, 820 + hash(i * 2) * 80, 70, 5), 'rgba(255,255,255,.3)', 0); }
function chest(x, y, s, open = true) { g.save(); g.translate(x, y); g.scale(s, s); F(R(-120, -110, 240, 110, 8), '#6a4428'); F(R(-120, -60, 240, 14, 3), '#c8a040', 2.5); if (open) { F(L([[-120, -110], [-100, -200], [140, -200], [120, -110]]), '#7a5030'); for (let i = 0; i < 12; i++) F(E(-90 + (i % 6) * 36, -116 - Math.floor(i / 6) * 16, 22, 12), '#ffd23a', 2.5); } g.restore(); }
function coins(t, x, y, n, a = 1) { g.save(); g.globalAlpha = a; for (let i = 0; i < n; i++) { const k = (t * .8 + hash(i)) % 1; F(E(x + (hash(i * 3) - .5) * 260, y - 300 + k * 300, 18, 18 * Math.abs(Math.cos(t * 6 + i))), '#ffd23a', 2.5); } g.restore(); }
function curia(t) { g.fillStyle = '#2a2420'; g.fillRect(0, 0, W, H); F(R(0, 0, W, 520), grad(0, 0, 0, 520, [[0, '#4a4038'], [1, '#6a5e52']]), 0); for (let i = 0; i < 6; i++) F(R(120 + i * 340, 60, 70, 460, 6), grad(120 + i * 340, 0, 190 + i * 340, 0, [[0, '#8a8070'], [.6, '#d8d0c0'], [1, '#8a8070']]), 0);
  P(R(0, 520, W, 560), '#3a2e26', 0); for (let r = 0; r < 3; r++) F(R(-20, 560 + r * 120, W + 40, 40, 6), '#6a5444', 3); }
function senRows(t, y0, rows, n, sc, shout) { for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) { const x = (i + .5) * W / n + (r % 2) * W / n / 2, y = y0 + r * 120 * sc, b = shout ? Math.abs(Math.sin(t * 5 + i + r)) * 6 : 0, sk = [SK.old, SK.pale, '#c8906a', SK.hero][(i + r) % 4];
  F(R(x - 44 * sc, y - 10 * sc + b, 88 * sc, 90 * sc, 26 * sc), '#efe8da', 3); F(E(x, y - 40 * sc + b, 34 * sc, 36 * sc), sk, 3); F(E(x, y - 70 * sc + b, 30 * sc, 12 * sc), ['#9a9a9a', '#3a2a1a', '#d8d8d8', '#5a4a3a'][(i * 3 + r) % 4], 0); if (shout) F(E(x + 8 * sc, y - 26 * sc + b, 7 * sc, 9 * sc), '#3a0a0a', 0); } }
function corridor(t) { g.fillStyle = '#100c0c'; g.fillRect(0, 0, W, H); for (let i = 0; i < 5; i++) { const k = 1 - i * .17; F(() => { g.moveTo(960 - 900 * k, 1080); g.lineTo(960 - 900 * k, 540 - 360 * k); g.quadraticCurveTo(960, 540 - 700 * k, 960 + 900 * k, 540 - 360 * k); g.lineTo(960 + 900 * k, 1080); }, null, 10 * k, `rgba(90,70,60,${.5 + i * .1})`); }
  F(E(960, 600, 150, 240), '#f4dca0', 0); glowAt(960, 620, 420, 'rgba(255,220,150,.45)'); P(R(0, 900, W, 180), '#1a1412', 0); for (const x of [260, 1660]) { F(E(x, 420, 12, 22), '#ffb040', 0); glowAt(x, 430, 220, 'rgba(255,150,60,.4)'); } }
function island(t) { skyG('#6a90c0', '#e8eef4'); P(R(0, 560, W, 520), '#3a6a9a', 0); for (let i = 0; i < 20; i++) P(E((hash(i) * W + t * 20) % W, 600 + hash(i * 2) * 440, 70, 4), 'rgba(255,255,255,.3)', 0);
  F(L([[1100, 600], [1180, 360], [1300, 300], [1420, 330], [1560, 420], [1680, 600]]), grad(1100, 300, 1680, 600, [[0, '#7a6a5a'], [1, '#4a3e34']]), 4); F(L([[1220, 380], [1300, 330], [1380, 350], [1300, 380]]), '#5a7a3a', 0); }
function boat(x, y, s, t) { g.save(); g.translate(x, y + Math.sin(t * 2) * 6); g.scale(s, s); F(L([[-260, -40], [260, -40], [200, 40], [-200, 40]]), '#5a3a22'); line([[-200, -40], [-200, -10]], 5, '#3a2414'); g.restore(); }
function villaGate(t, night) { skyG(night ? '#2a2040' : '#c8a080', night ? '#6a4050' : '#f0d8b0'); P(R(0, 360, W, 520), '#d8c8a8', 0); for (let i = 0; i < 9; i++) F(R(i * 230 - 20, 300, 40, 560, 4), '#e8dcc0', 3); F(R(0, 280, W, 60), '#b89a70', 4);
  F(R(760, 420, 400, 460, 10), '#3a2a1e'); for (let i = 0; i < 6; i++) line([[790 + i * 68, 430], [790 + i * 68, 870]], 10, '#1a120c'); P(R(0, 860, W, 220), '#8a7a5a', 0); }
function mob(t, x0, y0, n, s, o = {}) { for (let i = 0; i < n; i++) { const P0 = PEOPLE[i % PEOPLE.length], x = x0 + i * 120 * s / .45 + Math.sin(i * 5) * 30, y = y0 + (i % 3) * 26; fig(x, y, s * (1 + (i % 3) * .05), { ...P0, dir: o.dir || 1, pose: o.cheer ? { ...POSE.raise(), na: [2.6 + Math.sin(t * 6 + i) * .3, .2] } : o.walk ? POSE.walk(t * 5 + i) : (o.fist ? POSE.raise() : POSE.stand()), t, mouth: o.mouth || (o.fist || o.cheer ? 'shout' : 'grim'), brow: o.fist ? -.8 : .2, noShadow: i % 2 === 1 }); } }
function pole(x, y, h) { line([[x, y], [x + 10, y - h]], 12, '#5a3a20'); F(E(x + 10, y - h - 20, 34, 32), '#5a4a3a', 3); F(L([[x - 20, y - h - 10], [x + 40, y - h - 10], [x + 30, y - h + 20], [x - 10, y - h + 20]]), '#6a5a4a', 3); }
function tablets(t, names, k) { g.fillStyle = '#1a1410'; g.fillRect(0, 0, W, H); for (let i = 0; i < 12; i++) { const c = i % 6, r = Math.floor(i / 6), x = 230 + c * 292, y = 300 + r * 330, a = clamp(k * 12 - i, 0, 1); g.save(); g.globalAlpha = .25 + .75 * a;
  F(R(x - 120, y - 120, 240, 240, 14), grad(x - 120, 0, x + 120, 0, [[0, '#8a7a5a'], [.5, '#e8dab0'], [1, '#9a8a6a']])); textC(names[i], x, y + 10, names[i].length > 11 ? 21 : names[i].length > 8 ? 26 : 36, '#3a2414', 900); textC(String(i + 1), x, y - 70, 26, '#7a5a3a', 900); g.restore(); } }
function colossusStatue(x, y, s, o = {}) { g.save(); g.translate(x, y); F(R(-200 * s, -40 * s, 400 * s, 60 * s, 6), '#8a8478'); g.restore(); fig(x, y - 40 * s, s, { kit: 'glad', skin: '#b8a888', face: o.head === 'old' ? { hair: '#8a8478', stubble: false } : { hair: '#9a9080', beard: '#9a9080' }, helm: o.lion ? 'lion' : 'none', cloak: o.lion ? '#a89878' : null, weapon: o.club ? 'club' : 'none', pose: { ...POSE.stand(), fa: [.3, .2] }, noShadow: true, headless: o.headless }); }
function platform(x, y, w) { F(R(x - w / 2, y, w, 30, 4), '#7a5030'); for (let i = 0; i < 6; i++) F(R(x - w / 2 + 20 + i * (w - 40) / 5, y + 20, 20, 1080 - y, 3), '#5a3a20'); line([[x - w / 2, y - 70], [x + w / 2, y - 70]], 8, '#5a3a20'); for (let i = 0; i < 9; i++) line([[x - w / 2 + i * w / 8, y], [x - w / 2 + i * w / 8, y - 70]], 6, '#5a3a20'); }
function bear(x, y, s, o = {}) { const d = o.dir || 1, ph = (o.walk || 0); g.save(); g.translate(x, y); g.scale(s * d, s); const C = '#6a4428';
  for (const [lx, a] of [[-90, Math.sin(ph) * .3], [-50, -Math.sin(ph) * .3], [70, -Math.sin(ph) * .3], [110, Math.sin(ph) * .3]]) { g.save(); g.translate(lx, -90); g.rotate(a); F(R(-24, 0, 48, 96, 18), shadeCol(C, -.2), 4); g.restore(); }
  F(E(0, -140, 160, 90), C, 5); F(E(150, -170, 70, 62), C, 5); F(E(120, -228, 20, 20), C, 4); F(E(176, -224, 20, 20), C, 4); F(E(206, -160, 30, 24), '#a87a4a', 4); F(E(222, -166, 10, 8), '#1a1a1a', 0); F(E(170, -186, 7, 8), '#1a1a1a', 0); g.restore(); }
function ostrich(x, y, s, o = {}) { const d = o.dir || 1, ph = o.run || 0; g.save(); g.translate(x, y); g.scale(s * d, s);
  for (const a of [Math.sin(ph) * .5, -Math.sin(ph) * .5]) { g.save(); g.translate(0, -170); g.rotate(a); line([[0, 0], [0, 170]], 9, '#d8a080'); line([[0, 170], [24, 172]], 7, '#d8a080'); g.restore(); }
  F(E(0, -200, 110, 70), '#2a2224', 4); F(L([[-100, -230], [-150, -260], [-120, -200]]), '#f4f0e8', 3); line([[70, -230], [100, -330], [96, -400]], 14, '#e0b8a0');
  if (!o.headless) { F(E(100, -410, 26, 20), '#e0b8a0', 3); F(L([[120, -414], [156, -404], [120, -398]]), '#d8a040', 2); F(E(104, -414, 5, 5), '#111', 0); } else F(E(97, -400, 10, 6), '#a8241c', 0); g.restore(); }
function elephant(x, y, s, d = 1) { g.save(); g.translate(x, y); g.scale(s * d, s); const C = '#8a8a90'; for (const lx of [-110, -50, 60, 120]) F(R(lx - 30, -150, 60, 150, 14), shadeCol(C, -.15), 4); F(E(0, -210, 190, 120), C, 5); F(E(170, -250, 90, 86), C, 5); F(E(110, -260, 60, 80), shadeCol(C, -.1), 4);
  line([[240, -230], [270, -120, 240, -40]], 34, C); line([[240, -230], [270, -120, 240, -40]], 3, OUT); F(L([[220, -210], [290, -190], [226, -196]]), '#f4f0e0', 2.5); F(E(190, -270, 8, 9), '#111', 0); g.restore(); }
function hippo(x, y, s, d = 1) { g.save(); g.translate(x, y); g.scale(s * d, s); const C = '#8a6a7a'; for (const lx of [-90, -40, 50, 100]) F(R(lx - 26, -80, 52, 80, 14), shadeCol(C, -.15), 4); F(E(0, -130, 170, 90), C, 5); F(R(120, -200, 150, 110, 46), C, 5); F(E(150, -210, 14, 16), C, 3); F(E(170, -180, 6, 6), '#111', 0); g.restore(); }
function rhino(x, y, s, d = 1) { g.save(); g.translate(x, y); g.scale(s * d, s); const C = '#9a9488'; for (const lx of [-90, -40, 50, 100]) F(R(lx - 26, -90, 52, 90, 14), shadeCol(C, -.15), 4); F(E(0, -140, 170, 86), C, 5); F(E(170, -150, 80, 56), C, 5); F(L([[220, -180], [270, -260], [250, -170]]), '#e8e0d0', 3); F(E(160, -176, 6, 6), '#111', 0); g.restore(); }
function giraffe(x, y, s, d = 1) { g.save(); g.translate(x, y); g.scale(s * d, s); const C = '#e0b050'; for (const lx of [-70, -30, 40, 80]) F(R(lx - 14, -260, 28, 260, 8), C, 4); F(E(0, -290, 130, 70), C, 5); F(L([[70, -320], [110, -620], [150, -610], [120, -310]]), C, 4); F(E(150, -630, 50, 30), C, 4);
  for (let i = 0; i < 10; i++) F(E(-90 + (i % 5) * 44, -310 + Math.floor(i / 5) * 40, 14, 12), '#8a5a22', 0); F(E(160, -640, 5, 5), '#111', 0); g.restore(); }
function bathHall(t) { g.fillStyle = '#1a2a30'; g.fillRect(0, 0, W, H); for (let i = 0; i < 5; i++) F(R(100 + i * 440, 60, 80, 700, 6), grad(100 + i * 440, 0, 180 + i * 440, 0, [[0, '#5a6a6a'], [.6, '#c8d0cc'], [1, '#5a6a6a']]), 0);
  P(R(0, 760, W, 320), '#3a4a50', 0); for (let i = 0; i < 24; i++) line([[i * 80, 760], [i * 80 - 120, 1080]], 2, 'rgba(255,255,255,.08)'); F(R(200, 820, 1100, 140, 20), '#2a6a8a', 4); for (let i = 0; i < 10; i++) P(E(260 + i * 110 + Math.sin(t + i) * 10, 860 + (i % 2) * 40, 40, 4), 'rgba(255,255,255,.3)', 0);
  for (const x of [520, 980]) { F(E(x, 470, 12, 22), '#ffb040', 0); glowAt(x, 480, 260, 'rgba(255,160,70,.35)'); } }
function steam(t, a = .25) { g.save(); for (let i = 0; i < 14; i++) { const k = (t * .12 + hash(i)) % 1; g.globalAlpha = a * Math.sin(k * Math.PI); F(E(200 + hash(i * 3) * 1500 + Math.sin(t + i) * 40, 900 - k * 600, 160, 70), '#e8f0f0', 0); } g.restore(); }
function frameP(t, F0, label, k, x = 960, w = 600) { F(R(x - w / 2, 230, w, 580, 24), grad(x - w / 2, 0, x + w / 2, 0, [[0, '#8a6a3a'], [.5, '#e8c870'], [1, '#8a6a3a']]), 6); g.save(); g.beginPath(); g.roundRect(x - w / 2 + 20, 250, w - 40, 540, 18); g.clip(); g.fillStyle = '#2a1e18'; g.fillRect(x - w / 2, 250, w, 540);
  fig(x - 10, 1240, 1.15, { ...F0, pose: POSE.stand(), mouth: 'grim', noShadow: true, t }); g.restore(); if (label) textC(label, x, 870, 40, '#ffd23a', 900); }
function emberRain(t, n = 30) { for (let i = 0; i < n; i++) { const k = (t * .3 + hash(i)) % 1; F(E(hash(i * 3) * W, k * H, 3, 3), `rgba(255,${160 + 60 * hash(i)},80,${.7 * (1 - k)})`, 0); } }
function petals(t) { for (let i = 0; i < 40; i++) { const k = (t * .25 + hash(i)) % 1; F(E((hash(i * 3) * W + Math.sin(t * 2 + i) * 40) % W, k * 900, 10, 6, t + i), ['#e84a5a', '#ffd23a', '#f4f0e8'][i % 3], 0); } }
function armourStand(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); F(R(-10, -520, 20, 520, 4), '#5a3a20'); F(L([[-110, -500], [110, -500], [90, -300], [-90, -300]]), grad(-110, 0, 110, 0, [[0, '#8a6a20'], [.6, '#f0d070'], [1, '#9a7a20']])); F(E(0, -600, 90, 90), '#e8c860', 4); F(E(30, -590, 30, 40), '#1a1a1e', 2); g.restore(); }
function lion(x, y, s, d = -1) { g.save(); g.translate(x, y); g.scale(s * d, s); const C = '#b8862e', M = '#8a5a1a'; F(R(-150, -60, 40, 60, 6), C); F(R(90, -60, 40, 60, 6), C); F(E(0, -110, 150, 70), C, 5); line([[-140, -120], [-200, -180], [-220, -150]], 10, C);
  F(E(130, -170, 90, 90), M, 5); F(E(150, -160, 56, 56), C, 4); F(E(196, -150, 18, 14), '#5a3a1a', 0); F(E(160, -178, 7, 8), '#1a1a1a', 0); g.restore(); }
function dioSeat(t, mouth, chew) { const x = 1420, y = 1010, s = .62; F(R(x - 160, y - 230 * s, 320, 40, 8), '#8a7a62', 4); F(R(x - 150, y - 230 * s + 36, 300, 230 * s - 36, 4), '#6a5a48', 3);
  fig(x, y, s, { ...DIO, dir: -1, pose: chew ? { ...POSE.sit(), na: [2.5, 1.2] } : { ...POSE.sit(), na: [1.3, .6] }, weapon: chew ? 'none' : 'tablet', t, mouth, brow: .4, look: [-.8, -.2] }); if (chew) F(E(x - 40, y - 470 * s, 14, 8, .5), '#3a8a3a', 2); }
// ---------------------------------------------------------------- shots
function scene(t) {
  const s = shotAt(t), G = grp(s), base = BASE[G.i], u = clamp(seg(t, G.t0, G.t1), 0, 1), lu = clamp(seg(t, b0(s), b1(s)), 0, 1), K = G.k; g.save();
  switch (base) {
    case 'pro': { if (K === 0) { push(960, 600, lerp(1.0, 1.12, u)); colosseum(t, false); const k = ss(seg(lu, 0, .8)); fig(lerp(-80, 760, k), 1010, .56, { ...KOMG, pose: k < 1 ? POSE.walk(t * 4) : POSE.stand(), t }); }
      else { colosseum(t, true); push(960, 380, 1.5); for (let i = 0; i < 16; i++) { const x = 60 + i * 120, up = ss(seg(lu, .1 + (i % 4) * .05, .5)), y = 520 - up * 50 + Math.sin(t * 7 + i) * 6 * up; F(E(x, y, 26, 30), ['#c8906a', '#e8bc9c', '#9a6a48'][i % 3], 2); F(R(x - 34, y + 24, 68, 90, 24), ['#8a5a4a', '#5a4a7a', '#9a7a3a', '#4a6a7a'][i % 4], 2); } } break; }
    case 'pro2': { colosseum(t, true); if (K === 0) { push(960, 560, 1.5); const off = lu > .45; fig(960, 1010, .62, { ...(off ? KOMA : KOMG), pose: off ? POSE.stand() : { ...POSE.stand(), fa: [2.6, 1.0], na: [2.6, 1.0] }, t, mouth: 'smirk', brow: -.3 }); if (off) glowAt(960, 560, 300, 'rgba(255,220,140,.3)', 1 - seg(lu, .45, .8)); }
      else { push(960, 600, lerp(1.1, 1.0, lu)); fig(960, 1010, .6, { ...KOMA, pose: POSE.raise(), t, mouth: 'smirk' }); title('КОММОД', '', ss(seg(lu, .45, .6)), 200, 110); } break; }
    case 'title': { colDark(t); shade(.45); title('КОММОД', 'ИМПЕРАТОР, КОТОРЫЙ ХОТЕЛ БЫТЬ ГЛАДИАТОРОМ', ss(seg(u, .05, .3)), 440); break; }
    case 'aurwrite': { study(t); if (K < 2) { stool(860, 1000, .64); fig(860, 1000, .64, { ...{ kit: 'toga', face: AURF, skin: SK.old }, pose: { ...POSE.sit(), na: [1.25, .5], fa: [1.1, .6] }, t, mouth: 'calm', brow: .3, look: [.6, .6] }); desk(1060, 820); F(R(960, 800, 200, 22, 4), '#efe2bc', 2); if (K === 1) { const k = (lu * 3) % 1; line([[1040 + k * 60, 798], [1060 + k * 60, 790]], 3, '#3a2a1a'); } }
      else { push(960, 540, lerp(1, 1.08, lu)); scrollOpen(960, 560, 900, 520, 'РАЗМЫШЛЕНИЯ'); title('', '', 0); } break; }
    case 'twins': { palace(t); cradle(760, 980, .9); cradle(1160, 980, .9); fig(500, 1010, .62, { kit: 'toga', face: { ...AURF, age: 0, hair: '#a8a8a8', beard: '#a8a8a8' }, skin: SK.old, pose: { ...POSE.stand(), na: [1.0, .4] }, t, mouth: 'smile', brow: .5, look: [.8, .5] });
      fig(1440, 1010, .6, { kit: 'dress', col: '#3a4a8a', face: { fem: true, long: true, hair: '#3a2014' }, skin: SK.pale, dir: -1, pose: POSE.stand(), t, mouth: 'smile', look: [-.8, .5] }); if (K === 1) ttl2(t, 'ПЕРВЫЙ СЫН ПРАВЯЩЕГО ИМПЕРАТОРА', ss(seg(lu, .2, .4))); break; }
    case 'twin2': { palace(t); shade(.45); if (K === 0) { cradle(760, 980, .9, false); shroud(760, 840, .35); fig(1100, 1010, .62, { kit: 'toga', face: { ...AURF, hair: '#a8a8a8', beard: '#a8a8a8' }, skin: SK.old, dir: -1, pose: { ...POSE.kneel(), na: [1.1, .8] }, t, mouth: 'pain', brow: .9, eyes: 'closed', headTilt: .3 }); }
      else { glowAt(960, 700, 500, 'rgba(255,200,120,.3)'); fig(960, 1010, .4, { ...KOMB, pose: POSE.stand(), t, mouth: 'calm', look: [.2, 0] }); title('', '', 0); } break; }
    case 'lessons': { palace(t); shelfScrolls(140, 300); shelfScrolls(1360, 300); stool(1020, 1000, .44); fig(1020, 1000, .44, { ...KOMB, pose: POSE.sit(), t, mouth: K === 1 ? 'shout' : 'calm', eyes: K === 1 && (lu * 2) % 1 > .3 ? 'closed' : 'open', brow: .4, headTilt: K === 1 ? .2 : 0 });
      fig(640, 1010, .6, { ...TEACH, pose: { ...POSE.stand(), na: [1.2, .3] }, t, mouth: 'talk', brow: .2 }); if (K === 1) { const k = (lu * 2) % 1; if (k > .3) textC('Z', 1100, 560 - k * 80, 40, 'rgba(255,255,255,.7)', 900); } break; }
    case 'games': { circus(t); const sp = (t - G.t0); for (let i = 0; i < 2; i++) chariot(((sp * 500 + i * 900) % 2600) - 500, 980 - i * 60, .5, t + i, i ? '#2a5aa8' : '#b8241c'); fig(1500, 1010, .44, { ...KOMB, dir: -1, pose: POSE.raise(), t, mouth: 'shout', brow: .5 }); break; }
    case 'archery': { ludus(t); target(1500, 820, 1.0, lu > .5); const k = seg(lu, .3, .5); fig(560, 1010, .5, { ...KOMB, col: '#e8dcc0', pose: { ...POSE.stand(), na: [1.55, 0], fa: [1.6, .05] }, weapon: lu < .3 ? 'bow' : 'bow', wAng: 0, t, mouth: 'smirk', brow: -.5 }); if (k > 0 && k < 1) { F(R(lerp(700, 1380, k), 640, 120, 8, 3), '#c8a070', 2); } break; }
    case 'aurworry': { palace(t); fig(560, 1010, .64, { kit: 'toga', face: AURF, skin: SK.old, pose: { ...POSE.stand(), fa: [.3, .5], na: [.2, .5] }, t, mouth: 'grim', brow: .7, look: [1, 0] }); duel(t - G.t0, { ...KOMB, kit: 'glad', face: KOMY, weapon: 'rod', shield: 'round' }, { kit: 'glad', helm: 'grill', weapon: 'rod', shield: 'round' }, 1180, 1480, 960, .44, { len: 1.6, m: [[.2, 'a'], [.9, 'b']] }, { blood: false }); break; }
    case 'caesar': { palace(t); throne(960, 1010); fig(960, 1010, .62, { kit: 'toga', face: AURF, skin: SK.old, pose: POSE.sit(), t, mouth: 'calm', brow: .3 }); fig(1240, 1010, .52, { ...KOMT, dir: -1, pose: POSE.stand(), t, mouth: 'smirk' }); for (const [i, x] of [[0, 300], [1, 480], [2, 1600]]) fig(x, 1010, .56, { ...SEN[i], dir: x < 960 ? 1 : -1, pose: { ...POSE.stand(), na: [1.6 + Math.sin(t * 9 + i) * .2, .6], fa: [1.6, .6] }, t, mouth: 'smile' }); ttl2(t, '177 ГОД · СОПРАВИТЕЛЬ', ss(seg(lu, .2, .4))); break; }
    case 'danube': { river(t); if (K === 0) { ranks(t, 60, 1010, 8, 2, .36); eagle(1500, 560, .6); } else { barbHorde(t, 300, 760, 10, .26, false, 1); push(960, 700, 1.0); } snow(t, 80); break; }
    case 'raid': { village(t, true); emberRain(t); barbHorde(t, lerp(500, 1100, lu), 1000, 4, .44, false, 1); fig(lerp(300, 1100, lu) - 160, 1000, .4, { ...PEOPLE[1], bound: true, pose: POSE.walk(t * 6), t, mouth: 'pain', brow: .9 }); break; }
    case 'aurwar': { forest(t); ranks(t, -80, 1010, 13, 2, .34, { walk: true }); horse(960, 1000, .5, { gallop: null, col: '#efe8e0', blanket: '#5a1a6a' }); fig(955, 1000 - 585 * .5, .58, { ...AURG, pose: POSE.ride(), noShadow: true, hipAt: true, t, mouth: 'grim', brow: .5 }); snow(t); break; }
    case 'tentwrite': { tentIn(t, true); stool(860, 1000, .62); fig(860, 1000, .62, { ...AURG, cloak: null, pose: { ...POSE.sit(), na: [1.25, .5], fa: [1.1, .6] }, t, mouth: 'calm', brow: .5, look: [.6, .6] }); desk(1060, 830, 500); F(R(980, 810, 180, 22, 4), '#efe2bc', 2); break; }
    case 'komcamp': { if (K === 0) { forest(t); ranks(t, -80, 1000, 13, 1, .32); fig(960, 1010, .56, { ...KOMT, cloak: '#5a1a6a', kit: 'general', face: KOMY, pose: { ...POSE.stand(), na: [.9, 1.6], fa: [.9, 1.6] }, t, mouth: 'pain', brow: .6 }); snow(t, 160); }
      else { forest(t, { night: true }); F(E(1100, 990, 90, 22), '#3a2a1a'); for (let i = 0; i < 5; i++) F(L([[1060 + i * 20, 990], [1080 + i * 20, 900 - 40 * Math.sin(t * 8 + i)], [1100 + i * 20, 990]]), i % 2 ? '#ff8a2a' : '#ffd23a', 0); glowAt(1100, 940, 400, 'rgba(255,150,60,.45)'); stool(820, 1000, .56); fig(820, 1000, .56, { ...KOMT, kit: 'general', cloak: '#5a1a6a', face: KOMY, pose: POSE.sit(), t, mouth: 'grim', brow: -.6, look: [1, .3] }); snow(t, 80); } break; }
    case 'plague': { tentIn(t, true); shade(.3, '20,40,20'); for (let i = 0; i < 4; i++) { F(R(160 + i * 430, 960, 360, 40, 10), '#6a5a3a'); lie(340 + i * 430, 960, .5, { ...LEG, helm: 'none', shield: 'none', weapon: 'none', eyes: i % 2 ? 'closed' : 'open', mouth: 'pain', sweat: true }, -1.52); } fig(1700, 1010, .58, { kit: 'tunic', col: '#5a5a4a', face: { hair: '#9a9a9a', age: 1, beard: '#9a9a9a' }, dir: -1, pose: { ...POSE.stand(), na: [1.2, .8] }, t, mouth: 'grim', brow: .8 }); break; }
    case 'sick': { tentIn(t, true); bed(800, 1010); lie(800, 880, .55, { kit: 'toga', face: AURF, skin: SK.old, eyes: K === 2 ? 'open' : 'closed', mouth: mo(t, 'aur', 'calm'), pose: null }, -1.52); for (const [i, x] of [[0, 1260], [3, 1440]]) fig(x, 1010, .58, { ...SEN[i], dir: -1, pose: { ...POSE.stand(), na: [2.1, 1.6] }, t, mouth: 'pain', brow: 1, eyes: 'closed', headTilt: .2 }); fig(260, 1010, .56, { ...KOM, face: { ...KOMY, wreath: false }, pose: POSE.stand(), t, mouth: 'grim', brow: -.2 }); break; }
    case 'sun': { tentIn(t, true); bed(800, 1010); lie(800, 880, .55, { kit: 'toga', face: AURF, skin: SK.old, eyes: 'open', mouth: 'calm', pose: null }, -1.52); fig(1340, 1010, .56, { ...LEG, shield: 'none', weapon: 'none', dir: -1, pose: POSE.stand(), t }); const k = ss(seg(lu, .55, 1)); if (k > 0) { glowAt(960, 1100, 1200, `rgba(255,190,90,${.5 * k})`); } break; }
    case 'dead': { tentIn(t, true); shade(.25); bed(760, 1010); shroud(760, 880, .9); fig(1250, 1010, .6, { ...KOM, face: { ...KOMY, wreath: false }, dir: -1, pose: POSE.stand(), t, mouth: 'grim', brow: -.2 }); if (K === 1) { sepia(.35); ttl2(t, 'ИЗ ЗОЛОТОГО ВЕКА — В ВЕК ЖЕЛЕЗА И РЖАВЧИНЫ', ss(seg(lu, .4, .6)), 180); } break; }
    case 'kom18': { tentIn(t, false); throne(960, 1010); push(960, 700, lerp(1.0, 1.25, lu)); fig(960, 1010, .62, { ...KOM, face: KOMY, pose: { ...POSE.sit(), na: [1.6, .1] }, t, mouth: 'smirk', brow: -.4 }); ttl2(t, 'ОТ БРИТАНИИ ДО ЕГИПТА', ss(seg(lu, .4, .6)), 170); break; }
    case 'council': { tentIn(t, false); throne(1300, 1010); fig(1300, 1010, .62, { ...KOM, face: KOMY, dir: -1, pose: K === 1 ? { ...POSE.sit(), na: [1.5, .1] } : POSE.sit(), t, mouth: mo(t, 'kom', 'smirk'), brow: -.4 }); GEN.forEach((G0, i) => fig(420 + i * 220, 1010, .58, { ...G0, pose: i === 1 && K === 0 ? { ...POSE.stand(), na: [1.3, .2] } : POSE.stand(), t, mouth: K === 0 && i === 1 ? 'talk' : 'grim', brow: .5 })); break; }
    case 'peace': { river(t); chest(1180, 1000, .8); barbHorde(t, 1360, 990, 3, .44, false); const k = ss(seg(lu, .3, 1)); horse(lerp(700, -300, k), 1000, .5, { gallop: k > 0 && k < 1 ? t * 8 : null, col: '#efe8e0', blanket: '#5a1a6a', dir: -1 }); fig(lerp(700, -300, k) + 5, 1000 - 585 * .5 - (k > 0 && k < 1 ? Math.abs(Math.sin(t * 8)) * 17 : 0), .58, { ...KOM, face: KOMY, dir: -1, pose: POSE.ride(), noShadow: true, hipAt: true, t }); snow(t, 60); break; }
    case 'triumph': { colExterior(t); petals(t); for (let i = 0; i < 2; i++) mob(t, -60 + i * 1360, 1040, 4, .4, { cheer: true }); const k = K === 0 ? ss(seg(lu, 0, .9)) : 1; chariot(lerp(-300, 900, k), 1000, .6, t * (k < 1 ? 1 : 0), '#c8a020'); fig(lerp(-300, 900, k) - 50 * .6, 1000 - 170 * .6, .5, { ...KOM, face: KOMY, pose: POSE.raise(), t, mouth: 'smile', noShadow: true }); break; }
    case 'feast': { palace(t); F(R(560, 880, 800, 40, 10), '#6a4428'); for (let i = 0; i < 6; i++) F(E(640 + i * 130, 866, 40, 20), ['#d8a040', '#a8241c', '#5a8a3a'][i % 3], 3); fig(960, 1010, .62, { ...KOM, face: KOMY, pose: { ...POSE.sit(), na: [1.8, .3] }, weapon: 'cup', t, mouth: 'smile', brow: .2 }); stool(960, 1010, .62); fig(960, 1010, .62, { ...KOM, face: KOMY, pose: { ...POSE.sit(), na: [1.8, .3] }, weapon: 'cup', t, mouth: 'smile', brow: .2 });
      fig(400, 1010, .52, { ...ECL, pose: POSE.carry(), t, mouth: 'grim' }); fig(1560, 1010, .54, { ...PER, dir: -1, pose: { ...POSE.stand(), na: [1.2, .3] }, weapon: 'scroll', t, mouth: 'smirk' }); break; }
    case 'sister': { palace(t); if (K === 0) { push(800, 600, 1.5); fig(820, 1010, .62, { ...LUC, pose: POSE.stand(), t, mouth: 'grim', brow: -.8, look: [1, 0] }); }
      else if (K === 1) { throne(1300, 1010); fig(1300, 1010, .62, { ...KOM, face: KOMY, dir: -1, pose: POSE.sit(), t, mouth: 'smirk' }); fig(760, 1010, .6, { ...LUC, pose: { ...POSE.kneel(), lean: .2 }, t, mouth: 'grim', brow: -.9 }); }
      else { shade(.5); glowAt(960, 700, 400, 'rgba(255,160,70,.4)'); F(E(960, 760, 10, 18), '#ffb040', 0); fig(760, 1010, .6, { ...LUC, pose: { ...POSE.stand(), na: [1.3, .3] }, t, mouth: 'talk', brow: -.8 }); fig(1100, 1010, .58, { ...KVI, weapon: 'none', dir: -1, pose: POSE.stand(), t, mouth: 'grim', brow: -.6 }); fig(1300, 1010, .58, { ...SEN[1], dir: -1, pose: POSE.stand(), t, mouth: 'grim', brow: -.6 }); } break; }
    case 'tunnel': { corridor(t); const k = ss(seg(u, 0, .4)); fig(lerp(1500, 1180, k), 1010, .6, { ...KOM, face: KOMF, dir: -1, pose: k < 1 ? POSE.walk(t * 3) : POSE.stand(), t, mouth: K === 1 ? 'pain' : 'grim', eyes: K === 1 ? 'wide' : 'open', brow: K === 1 ? .8 : -.2 }); for (const dx of [180, 320]) fig(lerp(1500, 1180, k) + dx, 1010, .56, { ...PRAET, dir: -1, pose: k < 1 ? POSE.walk(t * 3 + dx) : POSE.stand(), t });
      const kv = K === 0 ? ss(seg(lu, .5, 1)) : 1; fig(lerp(300, 780, kv), 1010, .6, { ...KVI, pose: K === 1 ? { ...POSE.raise(), na: [2.9, .3] } : POSE.walk(t * 4), t, mouth: mo(t, 'kvi', 'grim'), brow: -1 }); break; }
    case 'grab': { corridor(t); if (K === 0) { fig(1180, 1010, .6, { ...KOM, face: KOMF, dir: -1, pose: { ...POSE.stand(), lean: -.15 }, t, mouth: 'pain', eyes: 'wide', brow: .8 }); fig(840, 1010, .6, { ...KVI, weapon: lu < .5 ? 'dagger' : 'none', pose: { ...POSE.raise(), na: [2.9, .3] }, t, mouth: 'shout', brow: -1 }); fig(lerp(1100, 960, ss(lu)), 1010, .58, { ...PRAET, dir: -1, pose: POSE.thrust(.8), t }); fig(lerp(500, 700, ss(lu)), 1010, .58, { ...PRAET, pose: POSE.thrust(.8), t }); if (lu > .5) { const k = seg(lu, .5, .8); g.save(); g.translate(880, lerp(440, 990, k * k)); g.rotate(k * 9); F(L([[-40, -5], [50, -4], [64, 0], [50, 4], [-40, 5]]), '#d8dce4', 2); g.restore(); } }
      else { push(960, 520, 1.7); fig(960, 1010, .6, { ...KOM, face: KOMF, pose: POSE.stand(), t, mouth: 'grim', brow: -1, look: [1, 0] }); shade(.2, '40,0,0'); } break; }
    case 'exile': { island(t); boat(900 + lu * 120, 760, .9, t); fig(820 + lu * 120, 740, .4, { ...LUC, pose: POSE.sit(), t, mouth: 'grim', brow: .6, noShadow: true }); fig(1000 + lu * 120, 740, .38, { ...PRAET, shield: 'none', dir: -1, pose: POSE.sit(), t, noShadow: true }); break; }
    case 'senate': { curia(t); senRows(t, 620, 3, 10, 1.0, false); if (K === 0) { fig(960, 1050, .58, { ...KOM, face: KOMF, pose: POSE.point(), t, mouth: 'shout', brow: -1 }); }
      else { chest(1500, 1060, .8); fig(lerp(1300, 700, ss(lu)), 1050, .56, { ...SEN[0], bound: true, dir: -1, pose: POSE.walk(t * 3), t, mouth: 'pain', brow: .9 }); for (const dx of [-140, 140]) fig(lerp(1300, 700, ss(lu)) + dx, 1050, .56, { ...PRAET, dir: -1, pose: POSE.walk(t * 3 + dx), t }); } break; }
    case 'perennis': { palace(t); desk(860, 860, 560); fig(860, 1010, .62, { ...PER, pose: POSE.point(), t, mouth: 'shout', brow: -.8 }); for (let i = 0; i < 3; i++) F(R(640 + i * 120, 836, 90, 22, 4), '#efe2bc', 2); if (K === 1) { fig(1500, 1010, .54, { ...SEN[2], dir: -1, pose: POSE.stand(), t, mouth: 'grim', brow: -.8 }); fig(1680, 1010, .54, { ...LEG, dir: -1, pose: POSE.stand(), t, mouth: 'grim', brow: -.8 }); } else fig(1500, 1010, .5, { ...KOM, face: KOMF, dir: -1, pose: { ...POSE.stand(), na: [1.8, .3] }, weapon: 'cup', t, mouth: 'smile' }); break; }
    case 'march': { if (K === 0) { roadScene(t, false); const sp = (t - G.t0); ranks(t, -400 + sp * 60, 1000, 18, 3, .3, { walk: true }); ttl2(t, '1500 СОЛДАТ ИЗ БРИТАНИИ', ss(seg(lu, .2, .4))); }
      else { palace(t); fig(1300, 1010, .6, { ...KOM, face: KOMF, dir: -1, pose: POSE.point(), t, mouth: 'grim', brow: .5 }); const k = ss(seg(lu, .3, 1)); fig(lerp(800, 300, k), 1010, .6, { ...PER, bound: true, dir: -1, pose: POSE.walk(t * 4), t, mouth: 'pain', brow: .9 }); for (const dx of [-160, 160]) fig(lerp(800, 300, k) + dx, 1010, .56, { ...LEG, dir: -1, pose: POSE.walk(t * 4 + dx), t }); } break; }
    case 'cleander': { palace(t); desk(1100, 860, 520); chest(1250, 850, .5); coins(t, 1100, 850, K === 1 ? 8 : 3, .8); fig(1100, 1010, .62, { ...CLE, dir: -1, pose: K === 2 ? { ...POSE.stand(), na: [1.4, .2] } : POSE.stand(), t, mouth: mo(t, 'kle', 'smirk'), brow: -.4 });
      if (K === 0) { F(R(260, 300, 300, 120, 10), '#efe2bc', 4); textC('БЫВШИЙ РАБ', 410, 362, 36, '#a8241c', 900); } for (let i = 0; i < (K === 0 ? 1 : 3); i++) fig(700 - i * 180, 1010, .56, { ...SEN[i], pose: i === 0 ? { ...POSE.stand(), na: [1.4, .2] } : POSE.stand(), t, mouth: 'grim', brow: .3 }); break; }
    case 'consuls': { curia(t); const n = Math.min(25, Math.floor(seg(lu, .05, .85) * 25) + 1); for (let i = 0; i < n; i++) { const c = i % 9, r = Math.floor(i / 9); fig(200 + c * 190 + (r % 2) * 90, 640 + r * 190, .26, { ...SEN[i % 4], pose: POSE.stand(), t, noShadow: true, mouth: 'smirk' }); } title(n + ' КОНСУЛОВ', '190 ГОД', 1, 170, 90); break; }
    case 'hunger': { market(t); shade(.35); for (let i = 0; i < 6; i++) F(E(180 + i * 330, 690, 70, 20), '#6a5a3a'); mob(t, 160, 1020, 7, .4, { mouth: 'pain' }); break; }
    case 'riot': { villaGate(t, true); if (K === 0) { mob(t, 120, 1010, 9, .42, { fist: true }); for (let i = 0; i < 4; i++) { const x = 200 + i * 420; line([[x, 1000], [x + 20, 720]], 8, '#5a3a20'); F(L([[x + 4, 720], [x + 20, 650 - 20 * Math.sin(t * 9 + i)], [x + 36, 720]]), '#ffb040', 0); glowAt(x + 20, 700, 200, 'rgba(255,150,60,.5)'); } }
      else { mob(t, 120, 1010, 7, .42, { fist: true }); const k = (t - G.t0) * 300; for (let i = 0; i < 3; i++) { const x = 2100 - k + i * 260; horse(x, 1000, .44, { gallop: t * 9 + i, dir: -1, col: '#3a2418', blanket: '#4a1a4a' }); fig(x + 5, 1000 - 585 * .44 - Math.abs(Math.sin(t * 9 + i)) * 15, .5, { ...PRAET, shield: 'none', weapon: 'spear', dir: -1, pose: POSE.ride(), noShadow: true, hipAt: true, t }); } } break; }
    case 'marcia': { palace(t); fig(1300, 1010, .6, { ...KOM, face: KOMF, dir: -1, pose: { ...POSE.sit(), na: [1.8, .3] }, weapon: 'cup', t, mouth: K === 1 ? 'grim' : 'smile', brow: K === 1 ? .6 : .2 }); stool(1300, 1010, .6); fig(1300, 1010, .6, { ...KOM, face: KOMF, dir: -1, pose: { ...POSE.sit(), na: [1.8, .3] }, weapon: 'cup', t, mouth: K === 1 ? 'grim' : 'smile', brow: K === 1 ? .6 : .2 });
      const k = K === 0 ? ss(seg(lu, .4, 1)) : 1; fig(lerp(-100, 820, k), 1010, .58, { ...MAR, pose: k < 1 ? POSE.run(t * 8) : (talking(t, 'mar') ? { ...POSE.stand(), na: [1.3, .2] } : POSE.stand()), t, mouth: mo(t, 'mar', 'grim'), brow: .7 }); break; }
    case 'head': { if (K === 0) { palace(t); shade(.55); fig(860, 1010, .6, { ...CLE, pose: POSE.kneel(), t, mouth: 'pain', brow: 1, eyes: 'closed', headTilt: .3 }); fig(1120, 1010, .6, { ...PRAET, dir: -1, pose: lu < .6 ? POSE.raise() : POSE.atk(1), weapon: 'gladius', shield: 'none', t }); if (lu > .62) { g.save(); g.globalAlpha = 1 - seg(lu, .62, .9); F(R(0, 0, W, H), '#fff', 0); g.restore(); shade(seg(lu, .62, .7)); } }
      else if (K === 1) { villaGate(t, false); mob(t, 120, 1010, 9, .42, { cheer: true }); pole(1000, 1000, 420); }
      else { villaGate(t, false); F(R(820, 500, 440, 44, 6), '#d8c8a8', 4); for (const bx of [860, 1000, 1140, 1220]) F(L([[bx - 14, 544], [bx + 14, 544], [bx, 620]]), '#b89a70', 3); fig(1040, 520, .42, { ...KOM, face: KOMF, pose: POSE.raise(), t, mouth: 'smirk', noShadow: true }); mob(t, 80, 1010, 10, .4, { cheer: true }); for (let i = 0; i < 6; i++) { const k = (t * .6 + i / 6) % 1; F(E(900 + i * 50 + k * 200 * (i % 2 ? 1 : -1), 560 + k * 420, 22, 14), '#d8a050', 2); } } break; }
    case 'herc': { palace(t); if (K === 0) { push(960, 560, 1.5); fig(960, 1010, .62, { ...KOM, face: KOMF, pose: POSE.stand(), t, mouth: 'smirk', brow: -.4, look: [.2, -.3] }); }
      else { if ((lu * 5) % 1 < .12) { line([[1200, 0], [1150, 220], [1240, 260], [1180, 480]], 10, '#fff8c0'); glowAt(1180, 300, 600, 'rgba(255,250,200,.35)'); } fig(960, 1010, .64, { ...KOMH, pose: POSE.raise(), weapon: 'club', t, mouth: 'smirk', brow: -.4 }); ttl2(t, 'НОВЫЙ ГЕРКУЛЕС', ss(seg(lu, .3, .5))); } break; }
    case 'herc2': { palace(t); const k = ss(seg(lu, 0, .8)); fig(lerp(1600, 1000, k), 1010, .62, { ...KOMH, dir: -1, pose: k < 1 ? POSE.walk(t * 3) : POSE.stand(), t, mouth: 'smirk', brow: -.4 }); for (const [x, P0] of [[420, ECL], [620, PEOPLE[0]]]) fig(x, 1010, .54, { ...P0, pose: { ...POSE.kneel(), lean: .3 }, t, mouth: 'grim', brow: .6, headTilt: .3 }); break; }
    case 'names': { const NM = ['ЛУЦИЙ', 'ЭЛИЙ', 'АВРЕЛИЙ', 'КОММОД', 'АВГУСТ', 'ГЕРКУЛЕС', 'РИМСКИЙ', 'ПРЕВОСХОДЯЩИЙ', 'АМАЗОНСКИЙ', 'НЕПОБЕДИМЫЙ', 'СЧАСТЛИВЫЙ', 'БЛАГОЧЕСТИВЫЙ']; tablets(t, NM, K === 0 ? seg(lu, .1, .9) : 1); if (K === 1) { const i = Math.min(11, Math.floor(lu * 12)); const c = i % 6, r = Math.floor(i / 6); glowAt(230 + c * 292, 300 + r * 330, 200, 'rgba(255,210,90,.35)'); } title('12 МЕСЯЦЕВ — 12 ИМЁН', '', 1, 90, 60); break; }
    case 'rename': { colExterior(t); F(R(560, 300, 800, 200, 10), grad(560, 0, 1360, 0, [[0, '#8a7a5a'], [.5, '#e8dab0'], [1, '#9a8a6a']]), 6); const k = ss(seg(lu, .25, .45)); textC('ROMA', 960, 370, 80, '#3a2414', 900); if (k > 0) { line([[760, 372], [lerp(760, 1160, k), 372]], 10, '#a8241c'); } if (lu > .45) textC('COLONIA COMMODIANA', 960, 450, 48, '#a8241c', 900); mob(t, 260, 1010, 6, .4, {}); break; }
    case 'colossus': { colExterior(t); if (K === 0) { const k = ss(seg(lu, .2, .7)); colossusStatue(1200, 1060, 1.2, { headless: false, head: k < .5 ? 'old' : 'new' }); F(R(980, 200, 30, 860, 4), '#6a4428'); F(R(1400, 200, 30, 860, 4), '#6a4428'); for (let i = 0; i < 5; i++) line([[980, 260 + i * 160], [1430, 260 + i * 160]], 8, '#6a4428'); fig(1100, 420, .3, { ...PEOPLE[0], pose: POSE.carry(), t, noShadow: true }); }
      else { push(1200, 500, lerp(1.0, 1.08, lu)); colossusStatue(1200, 1060, 1.2, { lion: true, club: true }); lion(1520, 1010, .7); } mob(t, 120, 1030, 4, .36, {}); break; }
    case 'ludus': { ludus(t); if (K < 2) duel(t - G.t0, { ...KOMA, shield: 'round', weapon: 'rod' }, { kit: 'glad', helm: 'grill', crest: '#3a3a3a', shield: 'round', weapon: 'rod', skin: SK.dark }, 760, 1180, 1000, .58, { len: 1.8, m: [[.15, 'a'], [.9, 'b'], [1.3, 'a']] }, { blood: false });
      else { duel(t - G.t0, { ...KOMA, shield: 'round', weapon: 'rod' }, { kit: 'glad', helm: 'grill', crest: '#3a3a3a', shield: 'round', weapon: 'rod', skin: SK.dark }, 1000, 1380, 980, .5, { len: 1.8, m: [[.15, 'a'], [.9, 'b']] }, { blood: false }); for (let i = 0; i < 3; i++) fig(220 + i * 170, 1010, .56, { ...SEN[i], pose: { ...POSE.stand(), na: [2.2, 1.5] }, t, mouth: 'shout', brow: .9, eyes: 'wide' }); } break; }
    case 'games192': { if (K === 0) { colExterior(t); mob(t, -100 + ((t - G.t0) * 80) % 200, 1030, 12, .36, { walk: true }); } else { colosseum(t, true); push(960, 400, 1.3); ttl2(t, 'НОЯБРЬ 192 ГОДА · 14 ДНЕЙ ИГР', ss(seg(lu, .2, .4)), 170); } break; }
    case 'bears': { colosseum(t, true); platform(960, 520, 900); for (let i = 0; i < 4; i++) bear(300 + i * 400 + Math.sin(t + i) * 30, 1010 - (i % 2) * 30, .5, { walk: t * 4 + i, dir: i % 2 ? -1 : 1 }); fig(960, 520, .44, { ...KOMH, weapon: 'spear', pose: POSE.thrust((t * .8) % 1), t, mouth: 'smirk', noShadow: true }); if (K === 1) title('100 МЕДВЕДЕЙ', 'ЗА ОДИН ДЕНЬ', 1, 170, 90); break; }
    case 'ostrich': { colosseum(t, true); const sp = (t - G.t0); for (let i = 0; i < 3; i++) ostrich(((sp * 380 + i * 620) % 2300) - 200, 1000 - i * 30, .95, { run: t * 12 + i, headless: K === 1 && i === 1 }); fig(260, 1010, .56, { ...KOMH, weapon: 'bow', pose: { ...POSE.stand(), na: [1.55, 0], fa: [1.6, .05] }, t, mouth: 'smirk', brow: -.4 }); break; }
    case 'beasts': { colosseum(t, true); const k = seg(lu, 0, 1), sh = [[elephant, 360], [hippo, 820], [rhino, 1240], [giraffe, 1640]]; sh.forEach(([fn, x], i) => { const a = clamp(k * 5 - i, 0, 1); if (a > 0) { g.save(); g.globalAlpha = a; fn(x, 1010, i === 3 ? .5 : .55, i % 2 ? -1 : 1); g.restore(); } }); break; }
    case 'gladfight': { colosseum(t, true); const OPP = { kit: 'glad', helm: 'grill', crest: '#2a5a8a', shield: 'small', shieldCol: '#2a4a7a', weapon: K === 2 ? 'none' : 'gladius', skin: SK.dark };
      if (K < 2) duel(t - G.t0, KOMG, OPP, 800, 1140, 1010, .6, { len: 1.8, m: [[.2, 'a'], [1.0, 'a']] }, { blood: false }); else { fig(800, 1010, .6, { ...KOMG, pose: POSE.guard(), t }); fig(1150, 1010, .6, { ...OPP, dir: -1, pose: POSE.kneel(), t }); } if (K === 1) ttl2(t, 'ЛЕВША', ss(seg(lu, .2, .4))); break; }
    case 'win': { colosseum(t, true); push(960, 600, lerp(1, 1.1, lu)); fig(960, 1010, .62, { ...KOMA, shield: 'none', pose: POSE.raise2(), t, mouth: 'shout', brow: -.4 }); break; }
    case 'pay': { palace(t); chest(760, 1000, 1.0); chest(1160, 1000, 1.0); coins(t, 960, 880, 24); title('1 000 000', 'СЕСТЕРЦИЕВ ЗА ОДИН ВЫХОД', 1, 220, 120); break; }
    case 'senators': { colosseum(t, true); push(960, 420, 1.6); senRows(t, 380, 3, 9, 1.1, false); break; }
    case 'chant': { colosseum(t, true); push(960, 420, 1.6); senRows(t, 380, 3, 9, 1.1, true); break; }
    case 'dio': { colosseum(t, true); g.save(); push(960, 420, 1.4); senRows(t, 360, 2, 9, 1.0, false); g.restore(); dioSeat(t, 'grim'); ttl2(t, 'КАССИЙ ДИОН · ИСТОРИК', ss(seg(lu, .1, .3)), 170); break; }
    case 'ohead': { colosseum(t, true); if (K === 0) { senRows(t, 380, 2, 9, 1.0, false); const k = ss(seg(lu, 0, .9)); fig(lerp(300, 960, k), 1010, .6, { ...KOMA, shield: 'none', weapon: 'head', pose: k < 1 ? POSE.walk(t * 3) : POSE.stand(), t, mouth: 'smirk' }); }
      else if (K === 1) { push(960, 520, 1.6); fig(960, 1010, .6, { ...KOMA, shield: 'none', weapon: 'head', pose: { ...POSE.raise(), na: [2.3, .3] }, t, mouth: 'smirk', brow: -.6 }); } else { push(960, 420, 1.6); senRows(t, 380, 3, 9, 1.1, false); shade(.25); } break; }
    case 'laurel': { colosseum(t, true); push(960, 420, 1.6); senRows(t, 380, 3, 9, 1.1, false); if (K === 1) { g.restore(); g.save(); dioSeat(t, (t * 4) % 1 > .5 ? 'talk' : 'calm', true); } break; }
    case 'plan': { palace(t); shade(.35); if (K === 0) { fig(860, 1010, .62, { ...KOM, face: KOMF, pose: POSE.point(), t, mouth: 'smirk', brow: -.6 }); armourStand(1300, 1010, .62); }
      else if (K === 1) { fig(700, 1010, .58, { kit: 'toga', face: KOMF, skin: SK.pale, pose: POSE.stand(), t }); line([[960, 300], [960, 1080]], 6, '#ffd23a'); fig(1220, 1010, .58, { ...KOMG, pose: POSE.guard(), t }); line([[560, 340], [840, 620]], 12, '#c8241c'); line([[840, 340], [560, 620]], 12, '#c8241c'); }
      else { ludus(t); shade(.35); fig(960, 1010, .6, { ...KOMG, pose: POSE.walk(t * 3), t }); } break; }
    case 'beg': { palace(t); throne(1350, 1010); fig(1350, 1010, .6, { ...KOMH, dir: -1, pose: K === 1 ? { ...POSE.sit(), na: [1.6, .1] } : POSE.sit(), t, mouth: mo(t, 'kom', 'grim'), brow: -.9 }); for (const [x, P0] of [[560, MAR], [760, ECL], [940, LAET]]) fig(x, 1010, .56, { ...P0, pose: K === 0 ? { ...POSE.kneel(), na: [1.6, .6] } : POSE.kneel(), t, mouth: 'pain', brow: .9 }); break; }
    case 'tablet': { if (K === 0) { study(t); stool(860, 1000, .62); fig(860, 1000, .62, { ...KOM, face: KOMF, pose: { ...POSE.sit(), na: [1.25, .5], fa: [1.1, .6] }, t, mouth: 'grim', brow: -.8, look: [.6, .6] }); desk(1060, 830, 500); F(R(990, 800, 120, 30, 4), '#3a3a30', 2); }
      else { g.fillStyle = '#1a1410'; g.fillRect(0, 0, W, H); F(R(660, 200, 600, 680, 20), '#7a5030'); F(R(690, 230, 540, 620, 8), '#2e2e26', 0); const nm = ['МАРЦИЯ', 'ЭКЛЕКТ', 'ЛЕТ']; nm.forEach((n, i) => { const a = clamp(lu * 4 - i, 0, 1); if (a > 0) { g.save(); g.globalAlpha = a; textC(n, 960, 380 + i * 150, 72, '#e8dab0', 900); g.restore(); } }); } break; }
    case 'boy': { palace(t); if (K === 0) { const sp = (t - G.t0); fig(((sp * 420) % 2200) - 140, 1010, .34, { kit: 'tunic', col: '#e8dcc0', face: { hair: '#3a2014', stubble: false }, pose: POSE.run(t * 9), weapon: 'tablet', t, mouth: 'smile' }); }
      else { push(960, 560, K === 2 ? 1.6 : 1.3); fig(960, 1010, .62, { ...MAR, pose: { ...POSE.stand(), na: [1.4, .4] }, weapon: 'tablet', t, mouth: mo(t, 'mar', K === 1 ? 'pain' : 'grim'), eyes: K === 1 ? 'wide' : 'open', brow: K === 1 ? .9 : -.9 }); } break; }
    case 'poison': { palace(t); shade(.45); if (K === 0) { title('31 ДЕКАБРЯ 192 ГОДА', 'ВЕЧЕР', ss(seg(lu, .1, .3)), 400, 100); }
      else { fig(1240, 1010, .6, { ...KOMH, helm: 'none', cloak: null, kit: 'toga', dir: -1, pose: POSE.sit(), t, mouth: 'smile' }); stool(1240, 1010, .6); fig(1240, 1010, .6, { ...KOMH, helm: 'none', cloak: null, kit: 'toga', dir: -1, pose: lu > .6 ? { ...POSE.sit(), na: [1.8, .3] } : POSE.sit(), weapon: lu > .6 ? 'cup' : 'none', t, mouth: 'smile' }); fig(lerp(700, 960, ss(seg(lu, 0, .5))), 1010, .58, { ...MAR, pose: lu < .6 ? { ...POSE.stand(), na: [1.5, .2] } : POSE.stand(), weapon: lu < .6 ? 'cup' : 'none', t, mouth: 'grim', brow: -.6 }); } break; }
    case 'sickk': { palace(t); shade(.4, '20,40,10'); if (K === 0) fig(960, 1010, .6, { kit: 'toga', face: KOMF, skin: SK.pale, pose: POSE.hurt(), t, mouth: 'pain', brow: 1, eyes: 'closed', sweat: true });
      else { fig(1200, 1010, .6, { kit: 'toga', face: KOMF, skin: SK.pale, dir: -1, pose: POSE.point(), t, mouth: 'shout', brow: -1, eyes: 'wide' }); for (const [x, P0] of [[500, MAR], [680, ECL]]) fig(x, 1010, .56, { ...P0, pose: { ...POSE.stand(), lean: -.1 }, t, mouth: 'pain', brow: .9, eyes: 'wide' }); } break; }
    case 'narc': { if (K === 0) { ludus(t); duel(t - G.t0, { ...NAR }, { ...KOMA, shield: 'none', weapon: 'none' }, 820, 1140, 1010, .58, { len: 1.6, m: [[.2, 'a'], [.9, 'b']] }, { blood: false }); }
      else { palace(t); shade(.5); glowAt(960, 700, 420, 'rgba(255,160,70,.4)'); fig(1180, 1010, .62, { ...NAR, dir: -1, pose: POSE.stand(), t, mouth: 'grim', brow: -.8 }); fig(760, 1010, .56, { ...LAET, pose: { ...POSE.stand(), na: [1.3, .2] }, t, mouth: 'talk', brow: -.4 }); fig(560, 1010, .56, { ...MAR, pose: POSE.stand(), t, mouth: 'grim' }); } break; }
    case 'bath': { bathHall(t); if (K === 0) { lie(760, 820, .5, { kit: 'glad', face: KOMF, skin: SK.pale, eyes: 'closed', mouth: 'pain', sweat: true, pose: null }, -1.52); steam(t); }
      else if (K === 1) { lie(760, 820, .5, { kit: 'glad', face: KOMF, skin: SK.pale, eyes: 'open', mouth: 'grim', pose: null }, -1.52); const k = ss(seg(lu, 0, .7)); fig(lerp(1800, 1100, k), 1010, .62, { ...NAR, dir: -1, pose: k < 1 ? POSE.walk(t * 3) : POSE.stand(), t, mouth: 'grim', brow: -1 }); steam(t); }
      else { steam(t, .5); const sh = Math.sin(t * 30) * (1 - lu) * 10; g.save(); g.globalAlpha = .85; g.filter = 'brightness(0.15)'; fig(900 + sh, 1010, .62, { ...NAR, pose: { ...POSE.stand(), na: [1.3, .8], fa: [1.2, .9], lean: .15 }, t }); g.restore(); shade(ss(seg(lu, .5, 1)) * .8, '0,0,0'); } break; }
    case 'end31': { g.fillStyle = '#1a140e'; g.fillRect(0, 0, W, H); frameP(t, { ...KOM, face: KOMF }, 'КОММОД · 161–192', 1); sepia(.25); break; }
    case 'morning': { curia(t); glowAt(960, 200, 900, 'rgba(255,220,150,.3)'); senRows(t, 620, 3, 10, 1.0, true); break; }
    case 'statues': { colExterior(t); if (K === 0) { const k = ss(seg(lu, .2, .8)); g.save(); g.translate(1100, 1030); g.rotate(k * 1.3); g.translate(-1100, -1030); colossusStatue(1100, 1030, .8, { lion: true, club: true }); g.restore(); line([[1100, 600 + k * 200], [700, 1000]], 5, '#c8a070'); mob(t, 260, 1030, 5, .42, { fist: true }); }
      else { F(R(460, 300, 1000, 320, 10), grad(460, 0, 1460, 0, [[0, '#8a7a5a'], [.5, '#e8dab0'], [1, '#9a8a6a']]), 6); textC('IMP · CAES · L · AELIVS', 960, 400, 54, '#3a2414', 900); const k = ss(seg(lu, .2, .7)); textC('AVRELIVS · COMMODVS', 960, 500, 54, `rgba(58,36,20,${1 - k})`, 900); for (let i = 0; i < 12 * k; i++) F(E(620 + hash(i) * 680, 500 + (hash(i * 3) - .5) * 60, 30, 18), '#c8b890', 0); } break; }
    case 'pertinax': { palace(t); throne(960, 1010); if (K === 0) fig(960, 1010, .62, { ...PERT, pose: POSE.sit(), t, mouth: 'grim', brow: .3 }); else { fig(960, 1010, .62, { ...PERT, pose: { ...POSE.stand(), lean: -.15 }, t, mouth: 'pain', eyes: 'wide', brow: .9 }); for (const x of [600, 1320]) fig(x, 1010, .58, { ...PRAET, dir: x < 960 ? 1 : -1, pose: POSE.thrust(.7), t }); shade(.3, '40,0,0'); } break; }
    case 'auction': { if (K === 0) { colExterior(t); F(R(660, 260, 600, 140, 10), '#efe2bc', 5); textC('ТРОН ПРОДАЁТСЯ', 960, 330, 56, '#a8241c', 900); fig(960, 1010, .58, { ...PRAET, pose: POSE.raise(), t, mouth: 'shout' }); for (const [i, x] of [[0, 400], [2, 1500]]) { fig(x, 1010, .56, { ...SEN[i], dir: x < 960 ? 1 : -1, pose: POSE.raise(), t, mouth: 'shout' }); } coins(t, 960, 700, 6, .7); }
      else { g.fillStyle = '#1a1410'; g.fillRect(0, 0, W, H); const P5 = [PERT, { kit: 'toga', face: { hair: '#5a4a3a', beard: '#5a4a3a', wreath: true } }, { kit: 'general', cloak: '#5a1a6a', face: { hair: '#1a1a1a', beard: '#1a1a1a', wreath: true }, skin: SK.dark }, { kit: 'general', cloak: '#5a1a6a', face: { hair: '#c8a060', wreath: true } }, SEV];
        P5.forEach((P0, i) => { const a = clamp(lu * 6 - i, 0, 1); if (a <= 0) return; g.save(); g.globalAlpha = a; const x = 260 + i * 350; F(R(x - 150, 300, 300, 400, 16), '#8a6a3a', 5); g.save(); g.beginPath(); g.roundRect(x - 140, 310, 280, 380, 12); g.clip(); fig(x, 900, .75, { ...P0, pose: POSE.stand(), noShadow: true, t }); g.restore(); g.restore(); }); title('193 · ГОД ПЯТИ ИМПЕРАТОРОВ', '', 1, 170, 70); } break; }
    case 'severus': { palace(t); if (K === 0) { colossusStatue(1300, 1010, .62, { lion: true, club: true }); fig(760, 1010, .62, { ...SEV, pose: POSE.point(), t, mouth: 'smirk', brow: -.3 }); }
      else { glowAt(960, 500, 600, 'rgba(255,220,120,.35)'); rays(t, 'rgba(255,220,140,.06)'); colossusStatue(960, 1010, .7, { lion: true, club: true }); } break; }
    case 'legacy': { push(960, 540, lerp(1.0, 1.1, lu)); colExterior(t); shade(.35, '60,20,10'); glowAt(1500, 400, 700, 'rgba(255,150,70,.4)'); break; }
    case 'film': { g.fillStyle = '#0c0a0a'; g.fillRect(0, 0, W, H); if (K === 0) { F(R(360, 160, 1200, 680, 10), '#202024', 6); g.save(); g.beginPath(); g.rect(380, 180, 1160, 640); g.clip(); colosseum(t, true); g.restore(); for (let i = 0; i < 8; i++) F(R(360 + i * 160, 860, 80, 40, 6), '#2a2a2e', 3); }
      else { g.save(); g.beginPath(); g.rect(0, 0, 960, H); g.clip(); colosseum(t, true); fig(480, 1010, .56, { ...KOMG, pose: POSE.guard(), t }); line([[200, 300], [760, 860]], 18, '#c8241c'); line([[760, 300], [200, 860]], 18, '#c8241c'); g.restore(); g.save(); g.beginPath(); g.rect(960, 0, 960, H); g.clip(); g.translate(480, 0); bathHall(t); steam(t); g.restore(); line([[960, 0], [960, H]], 8, '#ffd23a'); textC('НА САМОМ ДЕЛЕ', 1440, 200, 52, '#ffd23a', 900); } break; }
    case 'endq': { g.fillStyle = '#1a140e'; g.fillRect(0, 0, W, H); frameP(t, { kit: 'toga', face: AURF, skin: SK.old }, 'МАРК АВРЕЛИЙ', 1, 600, 480); frameP(t, { ...KOMH }, 'КОММОД', 1, 1320, 480); textC('?', 960, 520, 120, '#ffd23a', 900); break; }
    case 'choice': { push(960, 600, lerp(1.0, 1.12, u)); colDark(t); fig(960, 1010, .56, { ...KOMG, dir: -1, pose: POSE.stand(), t }); break; }
  }
  g.restore(); grade(t); hud(t);
}
function epEvents() {
  const ev = [], add = (b, f) => BEATS.forEach((x, i) => { if (BASE[i] === b) f(x[1], i); }), first = (b, f) => add(b, (s, i) => { if (BASE[i - 1] !== b) { let z = i; while (BASE[z + 1] === b) z++; f(s, b1(BEATS[z][1]) - b0(s)); } });
  for (const b of ['pro', 'pro2', 'games', 'triumph', 'games192', 'bears', 'ostrich', 'beasts', 'gladfight', 'win', 'senators', 'ohead', 'riot', 'head', 'chant']) first(b, (s, d) => ev.push({ t: b0(s), type: 'crowd', d, chant: ['chant', 'win', 'triumph', 'head'].includes(b) ? 1 : 0 }));
  for (const b of ['title', 'dead', 'tunnel', 'herc', 'tablet', 'bath', 'end31', 'colossus']) first(b, s => ev.push({ t: b0(s) + .15, type: 'sting' }));
  for (const b of ['danube', 'raid', 'aurwar', 'komcamp', 'peace']) first(b, (s, d) => ev.push({ t: b0(s), type: 'wind', d }));
  for (const b of ['aurworry', 'ludus', 'gladfight', 'narc']) add(b, s => { for (let x = b0(s) + .4; x < b1(s); x += .8) ev.push({ t: x, type: 'clang' }); });
  add('grab', (s, i) => { if (BASE[i - 1] !== 'grab') ev.push({ t: b0(s) + .3, type: 'hit' }, { t: b0(s) + (b1(s) - b0(s)) * .6, type: 'clang' }); });
  add('head', (s, i) => { if (BASE[i - 1] !== 'head') ev.push({ t: b0(s) + (b1(s) - b0(s)) * .62, type: 'hit' }); });
  first('march', (s, d) => ev.push({ t: b0(s), type: 'steps', d: d * .5, slow: true })); first('tunnel', (s) => ev.push({ t: b0(s), type: 'steps', d: 2.5, slow: true }));
  first('consuls', (s, d) => { for (let x = b0(s) + .2; x < b0(s) + d * .85; x += d * .8 / 25) ev.push({ t: x, type: 'pop' }); }); first('names', (s, d) => { for (let x = b0(s) + .3; x < b0(s) + d * .45; x += d * .4 / 12) ev.push({ t: x, type: 'click' }); });
  first('pay', (s, d) => { for (let x = b0(s); x < b0(s) + d; x += .12) ev.push({ t: x, type: 'click' }); }); first('statues', (s) => ev.push({ t: b0(s) + 1.6, type: 'thud' }));
  add('herc', (s, i) => { if (BASE[i - 1] === 'herc') ev.push({ t: b0(s) + .1, type: 'hit' }); }); first('poison', (s) => ev.push({ t: b0(s), type: 'heart', d: 4 })); first('bath', (s, d) => ev.push({ t: b0(s) + d * .6, type: 'heart', d: 3 }));
  add('rename', (s) => ev.push({ t: b0(s) + (b1(s) - b0(s)) * .3, type: 'thud' })); first('auction', (s, d) => ev.push({ t: b0(s), type: 'crowd', d: d * .5, chant: 0 }));
  for (const b of ['lessons', 'archery']) first(b, (s, d) => ev.push({ t: b0(s), type: 'beat', d, bpm: 96 }));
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
