// «Гладиатор из Фракии» — an original 2D film (16:9) about a fictional Thracian slave who becomes a legend of the arena. No real people, no film characters.
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';


const EP = { title: 'ГЛАДИАТОР ИЗ ФРАКИИ', next: '' };
const BEATS = [["l001", "colpro_0", 4.75], ["l002", "colpro_1", 3.33], ["l003", "chains_2"], ["l004", "title_3", 3.82], ["l005", "village_4"], ["l006", "forge_5"], ["l007", "forge_6"], ["l008", "forge_7"], ["l009", "village_8"], ["l010", "soldiers_9"], ["l011", "soldiers_10"], ["l012", "soldiers_11"], ["l013", "soldiers_12"], ["l014", "fire_13"], ["l015", "fire_14"], ["l016", "cart_15"], ["l017", "cart_16"], ["l018", "cart_17"], ["l019", "cart_18"], ["l020", "market_19"], ["l021", "market_20"], ["l022", "market_21"], ["l023", "buyer_22"], ["l024", "buyer_23"], ["l025", "buyer_24"], ["l026", "school_25"], ["l027", "school_26"], ["l028", "kassius_27"], ["l029", "kassius_28"], ["l030", "training_29"], ["l031", "training_30"], ["l032", "falling_31"], ["l033", "falling_32"], ["l034", "training_33"], ["l035", "kassius_34"], ["l036", "night_35"], ["l037", "night_36"], ["l038", "night_37"], ["l039", "rudis_38", 3.87], ["l040", "rudis_39", 3.47], ["l041", "arena1_40"], ["l042", "arena1_41"], ["l043", "arena1_42"], ["l044", "net_43", 4.46], ["l045", "net_44", 5.29], ["l046", "net_45", 3.69], ["l047", "net_46", 4.96], ["l048", "win1_47", 5.22], ["l049", "thumb_48"], ["l050", "mercy_49"], ["l051", "mercy_50"], ["l052", "mercy_51"], ["l053", "school_52"], ["l054", "buyer_53"], ["l055", "beast_54", 4.36], ["l056", "beast_55", 3.05], ["l057", "beast_56", 4.51], ["l058", "beast_57", 4.53], ["l059", "beast_58", 5.24], ["l060", "beast_59", 4.42], ["l061", "night_60"], ["l062", "night_61"], ["l063", "night_62"], ["l064", "night_63"], ["l065", "escape_64"], ["l066", "escape_65"], ["l067", "kassius_66"], ["l068", "montage_67", 2.83], ["l069", "montage_68", 4.35], ["l070", "montage_69", 4.8], ["l071", "montage_70", 3.58], ["l072", "montage_71", 2.61], ["l073", "marcell_72"], ["l074", "marcell_73"], ["l075", "duo_74"], ["l076", "duo_75"], ["l077", "duo_76"], ["l078", "kassius_77"], ["l079", "kassius_78"], ["l080", "letter_79"], ["l081", "letter_80"], ["l082", "letter_81"], ["l083", "hug_82"], ["l084", "hug_83"], ["l085", "eaves_84"], ["l086", "eaves_85"], ["l087", "eaves_86"], ["l088", "sad_87"], ["l089", "sad_88"], ["l090", "sad_89"], ["l091", "sad_90"], ["l092", "sad_91"], ["l093", "road_92"], ["l094", "colosseum_93"], ["l095", "colosseum_94"], ["l096", "colosseum_95"], ["l097", "emperor_96"], ["l098", "friends_97", 5.6], ["l099", "friends_98", 3.96], ["l100", "friends_99", 5.56], ["l101", "friends_100", 5.61], ["l102", "friends_101", 4.79], ["l103", "drop_102", 4.14], ["l104", "drop_103", 3.78], ["l105", "drop_104", 4.51], ["l106", "emperor_105"], ["l107", "emperor_106"], ["l108", "gate_107", 2.7], ["l109", "gate_108", 5.01], ["l110", "gate_109", 5.4], ["l111", "mino_110", 5.18], ["l112", "mino_111", 4.5], ["l113", "mino_112", 3.8], ["l114", "brenn_113"], ["l115", "alone_114"], ["l116", "alone_115"], ["l117", "alone_116"], ["l118", "voice_117"], ["l119", "voice_118"], ["l120", "under_119", 4.01], ["l121", "under_120", 2.18], ["l122", "under_121", 3.37], ["l123", "under_122", 4.23], ["l124", "victory_123", 7.29], ["l125", "victory_124", 4.87], ["l126", "emperor_125"], ["l127", "emperor_126"], ["l128", "freedom_127"], ["l129", "freedom_128"], ["l130", "freedom_129"], ["l131", "freedom_130"], ["l132", "freedom_131"], ["l133", "freedom_132"], ["l134", "roadhome_133"], ["l135", "roadhome_134"], ["l136", "home_135"], ["l137", "home_136"], ["v10", "choice"]];
const CH = [['А', '', '#ff4a4a'], ['Б', '', '#4ad0ff']];
const RED = {};
const CHT = {"4": "ГЛАВА I · ФРАКИЯ", "15": "ГЛАВА II · РЫНОК", "25": "ГЛАВА III · ШКОЛА", "40": "ГЛАВА IV · ПЕРВЫЙ БОЙ", "52": "ГЛАВА V · ЗВЕРЬ", "60": "ГЛАВА VI · ПОБЕГ", "67": "ГЛАВА VII · СЛАВА", "79": "ГЛАВА VIII · ПИСЬМО", "84": "ГЛАВА IX · ПРЕДАТЕЛЬСТВО", "92": "ГЛАВА X · КОЛИЗЕЙ", "110": "ГЛАВА XI · МИНОТАВР", "125": "ГЛАВА XII · СВОБОДА", "133": "ЭПИЛОГ"};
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

// ---------------------------------------------------------------- «Гладиатор из Фракии»: people
const ARIS = { hair: '#3a2418', mole: true }, BRENN = { hair: '#c8642a', beard: '#c8642a', skin: '#f0c8a8' }, KAS = { hair: '#9a9a9a', bald: false, scar: true, beard: '#8a8a8a', skin: '#d8a888', mean: true };
const MARC = { hair: '#2a2a2a', skin: '#e8b898', mean: false }, EMP = { hair: '#d8c8a0', skin: '#f0d0b0' }, RETI = { hair: '#1a1a1a', skin: '#a8724a' }, MINO = { skin: '#c89070', beard: '#1a1a1a' };
function sandal(x, y, s) { P(E(x, y, 40 * s, 16 * s), '#6a4428', 5 * s); line([[x - 20 * s, y - 30 * s], [x + 20 * s, y - 10 * s]], 4 * s, '#6a4428'); }
// a gladiator in side view (dir ±1): loincloth and belt, a greave, an arm guard on the sword arm; weapon: sword | trident | axe | spear | wood; shield: scutum | round | none; helm: murm | thraex | mino | none
function glad(x, yf, s, o = {}) {
  const d = o.dir || 1, sk = o.skin || SKIN, big = o.big ? 1.3 : 1, ph = o.walk, bob = ph != null ? Math.abs(Math.sin(ph)) * 8 : 0, atk = o.atk || 0, blk = o.block || 0, lean = o.lean || 0;
  const S2 = s * big; g.save(); g.translate(x, yf - bob * S2); g.scale(S2 * d, S2); g.rotate(lean);
  const legA = ph != null ? Math.sin(ph) * .35 : 0;
  for (const [sx, a] of [[-1, -legA], [1, legA]]) { g.save(); g.translate(sx * 40, -230); g.rotate(a); P(R(-30, 0, 60, 225, 26), sk, 6); if (o.greave !== false && sx === 1) P(R(-34, 110, 68, 110, 20), '#b8b8c4', 6); P(E(8, 222, 42, 16), '#6a4428', 6); g.restore(); }
  P(L([[-108, -270], [108, -270], [92, -150], [0, -118], [-92, -150]]), o.cloth || '#efe4cc'); P(R(-114, -300, 228, 44, 12), '#6a4428', 6); P(E(0, -278, 18, 16), '#e0b030', 4);
  P(L([[-96, -290], [-124, -420], [-90, -460], [90, -460], [124, -420], [96, -290]]), sk); if (!o.back) { line([[-46, -400], [0, -384, 46, -400]], 4); line([[0, -372], [0, -300]], 3); }
  if (o.galerus) P(L([[60, -470], [150, -520], [150, -400], [90, -420]]), '#b8b8c4', 6);
  if (o.tattoo) P(E(-40, -360, 22, 22), null, 5, '#2a2a4a');
  // the back arm (holding the weapon), drawn before the body's front details
  const hx = lerp(-70, 230, atk), hy = lerp(-300, -400, atk) - (o.raise ? 260 : 0); line([[-40, -430], [hx * .5 - 40, (hy - 430) / 2 + 40], [hx, hy]], 62, INK); line([[-40, -430], [hx * .5 - 40, (hy - 430) / 2 + 40], [hx, hy]], 48, sk);
  P(R(hx - 40, hy - 70, 80, 90, 20), '#b8b8c4', 5);   // the manica (arm guard)
  P(E(hx, hy, 32, 30), sk, 5); const wa = o.raise ? -1.2 : lerp(-.5, .15, atk);
  g.save(); g.translate(hx, hy); g.rotate(wa);
  if (o.weapon === 'trident') { line([[-200, 0], [260, 0]], 14, '#6a4428'); for (const yy of [-24, 0, 24]) line([[230, yy * .8], [300, yy]], 9, '#c8ccd4'); line([[230, -24], [230, 24]], 9, '#c8ccd4'); }
  else if (o.weapon === 'axe') { line([[-60, 0], [240, 0]], 18, '#5a3a22'); P(L([[200, -10], [260, -110], [300, -10]]), '#c8ccd4', 6); P(L([[200, 10], [260, 110], [300, 10]]), '#c8ccd4', 6); }
  else if (o.weapon === 'spear') { line([[-160, 0], [260, 0]], 12, '#6a4428'); P(L([[250, -16], [320, 0], [250, 16]]), '#c8ccd4', 5); }
  else if (o.weapon === 'wood') { line([[0, 0], [170, 0]], 26, '#8a5a32'); line([[-20, 0], [20, 0]], 34, '#5a3a22'); }
  else if (o.weapon !== 'none') { P(L([[10, -14], [170, -10], [200, 0], [170, 10], [10, 14]]), '#dce0e8', 5); line([[0, -26], [0, 26]], 12, '#c8a030'); line([[-30, 0], [0, 0]], 14, '#6a4428'); }
  g.restore();
  // the front arm with the shield / the net
  const sy = -330 - blk * 110, sxp = 70 + blk * 20; line([[40, -430], [sxp, sy]], 62, INK); line([[40, -430], [sxp, sy]], 48, sk);
  if (o.shield === 'scutum') { P(R(sxp - 60, sy - 190, 120, 340, 18), o.shieldCol || '#a8241c', 7); P(R(sxp - 48, sy - 178, 96, 316, 12), null, 5, '#e0b030'); P(E(sxp, sy - 20, 26, 26), '#e0b030', 5); if (o.crack) line([[sxp - 30, sy - 120], [sxp + 10, sy - 40], [sxp - 20, sy + 40]], 6, '#2a1a10'); }
  else if (o.shield === 'round') { P(E(sxp + 10, sy - 10, 110, 110), o.shieldCol || '#5a3a22', 7); P(E(sxp + 10, sy - 10, 86, 86), null, 5, '#c8a030'); P(E(sxp + 10, sy - 10, 26, 26), '#c8a030', 5); }
  else if (o.net) { g.save(); g.translate(sxp + 30, sy + 20); for (let i = -3; i <= 3; i++) { line([[i * 16, -40], [i * 22, 60]], 3, '#d8c8a0'); line([[-60, i * 14 + 10], [60, i * 16 + 14]], 3, '#d8c8a0'); } g.restore(); }
  else P(E(sxp, sy, 30, 30), sk, 5);
  g.restore();
  const hy0 = yf - (520 + bob) * S2, hx0 = x; head(hx0, hy0, S2, { ...o, turn: (o.turn ?? .7) * d, look: o.look || [d * .8, 0] }); helm(hx0, hy0, S2, o.helm, d, o.helmCol);
}
function helm(x, y, s, type, d = 1, col) {
  if (!type || type === 'none') return; g.save(); g.translate(x, y); g.scale(s * d, s); const M = col || '#b8b8c4';
  P(L([[-112, 0], [-118, -86, 0, -122], [118, -86, 112, 0], [90, -20], [-90, -20]]), M, 7); P(R(-150, -30, 300, 34, 16), M, 6);   // the bowl and the brim
  P(R(-118, -20, 34, 110, 14), M, 6);   // a cheek guard (the face stays visible)
  if (type === 'murm') P(L([[-40, -120], [10, -190], [120, -150], [60, -112]]), '#b8241c', 6);
  if (type === 'thraex') { P(L([[-20, -118], [40, -200], [70, -118]]), M, 6); P(L([[-20, -150], [-100, -200], [-60, -130]]), '#e8e4dc', 5); }
  if (type === 'mino') { for (const sx of [-1, 1]) P(L([[sx * 90, -80], [sx * 190, -160], [sx * 210, -260], [sx * 160, -170], [sx * 110, -110]]), '#efe4cc', 6); }
  g.restore();
}
// a legionary: red tunic, segmented armour, a helmet with a crest, a big shield and a spear
function legion(x, yf, s, o = {}) { const d = o.dir || 1, ph = o.walk, bob = ph != null ? Math.abs(Math.sin(ph)) * 8 : 0; g.save(); g.translate(x, yf - bob * s); g.scale(s * d, s);
  for (const sx of [-1, 1]) { P(R(sx * 40 - 30, -230, 60, 225, 26), SKIN, 6); sandal(sx * 40 + 8, -8, 1); } P(L([[-106, -260], [106, -260], [96, -170], [-96, -170]]), '#b8241c');
  P(L([[-100, -270], [-120, -430], [-86, -462], [86, -462], [120, -430], [100, -270]]), '#a8acb6'); for (let i = 0; i < 4; i++) line([[-110, -300 - i * 40], [110, -300 - i * 40]], 5, '#6a6e78');
  line([[30, -430], [140, -300]], 50, INK); line([[30, -430], [140, -300]], 38, SKIN); line([[140, -700], [140, 0]], 10, '#6a4428'); P(L([[130, -700], [140, -760], [150, -700]]), '#c8ccd4', 4);
  P(R(-40, -480, 130, 330, 16), '#a8241c', 7); P(E(25, -320, 22, 22), '#e0b030', 4); line([[-30, -320], [80, -320]], 6, '#e0b030'); g.restore();
  head(x, yf - (520 + bob) * s, s, { hair: '#2a1a14', turn: .6 * d, look: [d * .8, 0], mouth: 'flat', brow: -.4, ...(o.face || {}) }); helm(x, yf - (520 + bob) * s, s, 'murm', d, '#a8acb6');
  if (o.crest) { g.save(); g.translate(x, yf - (520 + bob) * s); g.scale(s, s); P(R(-120, -170, 240, 50, 20), '#b8241c', 5); g.restore(); } }
// a man in a tunic or a toga (Кассий, Марцелл, a trader, the emperor, a senator): arms down, crossed, raised or pointing
function robe(x, yf, s, o = {}) { const fat = o.fat ? 1.35 : 1; g.save(); g.translate(x, yf); g.scale(s, s);
  for (const sx of [-1, 1]) { P(R(sx * 40 - 28, -200, 56, 195, 24), o.skin || SKIN, 6); sandal(sx * 40 + 6, -8, 1); }
  P(L([[-110 * fat, -170], [-118 * fat, -420], [-86, -462], [86, -462], [118 * fat, -420], [110 * fat, -170]]), o.col || '#efe8d8'); if (o.stripe) line([[-70, -455], [-90 * fat, -175]], 22, o.stripe);
  if (o.belt) P(R(-112 * fat, -300, 224 * fat, 30, 10), '#6a4428', 5); if (o.cape) P(L([[80, -460], [150, -440], [170, -160], [100, -170]]), o.cape, 6);
  g.restore(); const A = (sx, tx, ty) => { line([[x + sx * 110 * fat * s, yf - 420 * s], [tx, ty]], 56 * s, INK); line([[x + sx * 110 * fat * s, yf - 420 * s], [tx, ty]], 44 * s, o.col || '#efe8d8'); P(E(tx, ty, 26 * s, 26 * s), o.skin || SKIN, 5); };
  if (o.cross) { line([[x - 100 * s, yf - 330 * s], [x + 100 * s, yf - 310 * s]], 60 * s, INK); line([[x - 100 * s, yf - 330 * s], [x + 100 * s, yf - 310 * s]], 48 * s, o.col || '#efe8d8'); }
  else { A(-1, x - 140 * s * fat, yf - (o.raiseL ? 760 : 220) * s); A(1, o.point ? x + 300 * s : x + 140 * s * fat, o.point ? yf - 520 * s : yf - (o.raise ? 760 : 220) * s); if (o.ring) P(E(x + 140 * s * fat, yf - 220 * s, 10 * s, 10 * s), '#ffd23a', 0); }
  head(x, yf - 520 * s, s, { turn: o.turn || 0, look: o.look || [0, 0], mouth: o.mouth || 'flat', brow: o.brow ?? 0, ...(o.face || {}) });
  if (o.wreath) { g.save(); g.translate(x, yf - 520 * s); g.scale(s, s); for (let i = -5; i <= 5; i++) P(E(i * 18, -96 + Math.abs(i) * 6, 14, 8, i * .2), '#3a8a3a', 0); g.restore(); } }
function lion(x, y, s, o = {}) { const d = o.dir || 1, p = o.pounce || 0; g.save(); g.translate(x, y - p * 120 * s); g.scale(s * d, s); g.rotate(-p * .3); const C = '#d8a050';
  line([[-200, -120], [-300, -200], [-320, -120]], 16, C); for (const [lx, a] of [[-150, p * .6], [-110, -p * .4], [110, -p * .8], [150, p * .3]]) { g.save(); g.translate(lx, -100); g.rotate(a); P(R(-22, 0, 44, 110, 18), C, 5); g.restore(); }
  P(E(0, -150, 210, 90), C, 7); P(E(190, -210, 110, 110), '#8a4a1e', 7); P(E(210, -205, 70, 66), C, 6); P(E(240, -225, 10, 10), '#1a1a1a', 0); P(E(268, -190, 18, 12), '#3a1a10', 0);
  if (o.roar) { P(E(250, -170, 30, 22 * o.roar), '#5a1010', 4); } g.restore(); }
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
// ---------------------------------------------------------------- shots: each beat is «base_index»; a group = consecutive beats with the same base
const BASE = BEATS.map(b => b[1].replace(/_\d+$/, '')), IDX = Object.fromEntries(BEATS.map((b, i) => [b[1], i]));
function grp(s) { const i = IDX[s], b = BASE[i]; let a = i, z = i; while (a > 0 && BASE[a - 1] === b) a--; while (z < BASE.length - 1 && BASE[z + 1] === b) z++; return { t0: b0(BEATS[a][1]), t1: b1(BEATS[z][1]), k: i - a, n: z - a + 1, i }; }
const VOICE = id => (LINES.find(l => l.id === id) || {}).voice;
const talking = (t, who) => { const v = VO.find(v => t >= v.t && t < v.t + (DURS[v.id] || 0)); return !!v && VOICE(v.id) === who; };
const mouthOf = (t, who, rest = 'flat') => talking(t, who) ? (Math.sin(t * 19) > -.1 ? 'o' : 'flat') : rest;
function title(txt, sub, a, y = 300) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = '900 120px Rubik'; g.lineWidth = 18; g.strokeStyle = '#000'; g.strokeText(txt, 960, y); g.fillStyle = '#ffd23a'; g.fillText(txt, 960, y);
  if (sub) { g.font = '900 50px Rubik'; g.lineWidth = 10; g.strokeText(sub, 960, y + 100); g.fillStyle = '#fff'; g.fillText(sub, 960, y + 100); } g.restore(); }
function lying(x, y, s, o, rot = -1.5) { g.save(); g.translate(x, y); g.rotate(rot); glad(0, 0, s, o); g.restore(); }
function fightPair(t, A, B, ax, bx, yf, s, seq) { const dt = t % seq.len; let a = 0, b = 0, ha = 0, hb = 0; for (const [st, who] of seq.m) { const k = (dt - st) / .45; if (k > 0 && k < 1) { const v = Math.sin(Math.PI * k); if (who === 'a') { a = v; if (v > .8) hb = 1; } else { b = v; if (v > .8) ha = 1; } } }
  glad(bx - hb * 20, yf, s, { ...B, dir: -1, atk: b, block: a * .8, lean: hb * .08 }); glad(ax + ha * -20, yf, s, { ...A, dir: 1, atk: a, block: b * .8, lean: -ha * .08 });
  if (a > .85 || b > .85) { const ix = (ax + bx) / 2, iy = yf - 420 * s; for (let i = 0; i < 8; i++) { const an = i / 8 * TAU; line([[ix + Math.cos(an) * 30, iy + Math.sin(an) * 30], [ix + Math.cos(an) * 90, iy + Math.sin(an) * 90]], 6, '#ffd23a'); } } }
const G_ARIS = { ...ARIS, helm: 'murm', shield: 'scutum', weapon: 'sword' }, G_BRENN = { ...BRENN, big: true, helm: 'thraex', shield: 'round', shieldCol: '#2a4a8a', weapon: 'sword' };
const G_RETI = { ...RETI, galerus: true, net: true, weapon: 'trident', shield: 'none', greave: false }, G_MINO = { ...MINO, big: true, helm: 'mino', helmCol: '#6a6a72', shield: 'round', shieldCol: '#3a2a22', weapon: 'axe', mean: true, brow: -.5 };
function scene(t) {
  const s = shotAt(t), G = grp(s), base = BASE[G.i], u = clamp(seg(t, G.t0, G.t1), 0, 1), lu = clamp(seg(t, b0(s), b1(s)), 0, 1); g.save();
  switch (base) {
    case 'colpro': { push(960, 700, lerp(1.0, 1.1, u)); colosseum(t, true); fightPair(t, G_ARIS, G_MINO, 740, 1180, 1000, .6, { len: 1.6, m: [[.1, 'a'], [.7, 'b'], [1.1, 'a']] }); break; }
    case 'chains': { g.fillStyle = '#16121a'; g.fillRect(0, 0, W, H); glowAt(960, 540, 700, 'rgba(255,200,120,.2)'); for (const sx of [-1, 1]) { P(R(960 + sx * 170 - 90, 420, 180, 160, 50), SKIN, 7); P(R(960 + sx * 170 - 100, 560, 200, 60, 10), '#5a5a62', 6); }
      for (let i = 0; i < 9; i++) P(E(960 + (i - 4) * 38, 600 + Math.sin(i) * 10, 18, 14), null, 6, '#7a7a82'); const n = Math.round(200 * ss(seg(u, .2, .7))); for (let i = 0; i < Math.min(12, n / 16); i++) P(E(960 + (i % 4 - 1.5) * 70, 860 - Math.floor(i / 4) * 22, 34, 12), '#e0b030', 4); title(n + ' МОНЕТ', '', ss(seg(u, .2, .4)), 200); break; }
    case 'title': { colosseum(t, false, true); shade(.5); title('ГЛАДИАТОР ИЗ ФРАКИИ', 'ИСТОРИЯ РАБА, КОТОРЫЙ СТАЛ ЛЕГЕНДОЙ', ss(seg(u, .05, .3)), 460); break; }
    case 'village': { push(960, 700, lerp(1.0, 1.05, u)); village(t, false); robe(760, 1000, .85, { col: '#8a7a5a', belt: true, face: { hair: '#6a6a6a', beard: '#8a8a8a' }, look: [.5, 0] }); robe(1000, 1000, .8, { col: '#a88a60', belt: true, face: { ...ARIS, turn: G.k === 4 ? .9 : .3 }, look: [G.k === 4 ? 1 : -.4, -.2] }); break; }
    case 'forge': { const h = Math.max(0, Math.sin(t * 5)); forge(t, h > .9 ? 1 : 0); robe(1250, 1000, .9, { col: '#6a5a4a', belt: true, face: { hair: '#6a6a6a', beard: '#8a8a8a' }, look: [-.6, 0], mouth: G.k === 2 ? mouthOf(t, 'n') : 'smile' });
      robe(640, 1000, .9, { col: '#8a6a4a', belt: true, face: { ...ARIS, turn: .5 }, look: [.6, .4], raise: h < .5, brow: -.3 }); const hx = 640 + 140 * .9, hy = 1000 - (h < .5 ? 760 : 220) * .9; line([[hx, hy], [hx + 60, hy - 40]], 14, '#5a3a22'); P(R(hx + 40, hy - 80, 70, 50, 8), '#4a4a52', 5); break; }
    case 'soldiers': { village(t, false); const k = ss(seg(u, 0, .45)); for (let i = 0; i < 4; i++) legion(lerp(2300, 1320, k) + i * 170, 1000, .78, { dir: -1, walk: k < 1 ? t * 6 + i : null, crest: i === 0 });
      const fx = G.k === 3 ? lerp(760, 880, ss(seg(lu, 0, .5))) : 760; robe(fx, 1000, .85, { col: '#8a7a5a', belt: true, face: { hair: '#6a6a6a', beard: '#8a8a8a' }, look: [1, 0], brow: .3 }); robe(G.k === 3 ? 640 : 1000, 1000, .8, { col: '#a88a60', belt: true, face: ARIS, look: [1, 0], brow: .6, mouth: 'o' });
      if (G.k === 2) { g.save(); g.translate(1180, 1000 - 520 * .78 - 120); textC('', 0, 0, 10); g.restore(); } break; }
    case 'fire': { push(960, 700, 1.04, Math.sin(t * 30) * 3, 0); village(t, true); legion(1200, 1000, .78, { dir: -1, crest: true }); legion(1380, 1000, .78, { dir: -1 }); g.save(); g.translate(780, 940); g.rotate(-1.4); robe(0, 0, .8, { col: '#8a7a5a', face: { hair: '#6a6a6a', beard: '#8a8a8a', closed: true } }); g.restore();
      robe(1020, 1000, .8, { col: '#a88a60', face: ARIS, look: [.8, -.2], brow: .9, mouth: 'o' }); break; }
    case 'cart': { cartScene(t); const bt = talking(t, 'bre'); robe(760, 900, .8, { col: '#8a6a4a', face: { ...ARIS, turn: .4 }, look: [.6, G.k === 0 ? .5 : 0], brow: .5 }); robe(1150, 900, .95, { col: '#5a4a3a', fat: true, face: { ...BRENN, turn: -.4 }, look: [-.6, 0], mouth: mouthOf(t, 'bre', 'smile') });
      if (G.k === 3) { const k = ss(seg(lu, .2, .6)); P(E(lerp(1050, 880, k), 760, 40, 28), '#7a5a3a', 5); } cartBars(); break; }
    case 'market': { market(t); robe(960, 660, .7, { col: '#8a6a4a', face: ARIS, look: [0, .3], brow: .6 }); robe(1180, 660, .78, { col: '#5a4a3a', fat: true, face: BRENN, look: [-.3, 0], brow: -.3 }); robe(700, 1000, .9, { col: '#2a5a8a', belt: true, point: true, face: { hair: '#1a1a1a', must: '#1a1a1a' }, look: [.6, -.3], mouth: G.k === 2 ? 'o' : 'smile' }); break; }
    case 'buyer': { market(t); robe(960, 660, .7, { col: '#8a6a4a', face: ARIS, look: [-.4, .3], brow: .6 }); robe(1180, 660, .78, { col: '#5a4a3a', fat: true, face: BRENN, look: [-.6, 0], brow: -.3 });
      robe(560, 1040, 1.0, { col: '#f4ecdc', stripe: '#7a2a7a', fat: true, raise: true, ring: true, face: MARC, look: [.6, -.3], mouth: mouthOf(t, 'mar', 'smile') }); break; }
    case 'school': { ludus(t); for (let i = 0; i < 3; i++) glad(1300 + i * 200, 900, .55, { dir: i % 2 ? -1 : 1, weapon: 'wood', shield: 'round', atk: Math.max(0, Math.sin(t * 5 + i * 2)), look: [i % 2 ? -.8 : .8, 0] });
      robe(560, 1000, .85, { col: '#8a6a4a', face: ARIS, look: [.6, -.2] }); robe(780, 1000, .95, { col: '#5a4a3a', fat: true, face: BRENN, look: [.4, -.2] }); break; }
    case 'kassius': { ludus(t); push(960, 700, lerp(1.0, 1.06, u)); robe(980, 1080, 1.25, { col: '#6a4a32', belt: true, cross: !talking(t, 'kas'), point: talking(t, 'kas'), face: KAS, look: [0, 0], mouth: mouthOf(t, 'kas'), brow: -.6 }); break; }
    case 'training': { ludus(t); const a = Math.max(0, Math.sin(t * 7)); P(R(1180, 560, 70, 440, 14), '#7a5030', 7); glad(900 + a * 30, 1000, .82, { ...ARIS, dir: 1, weapon: 'wood', shield: 'round', atk: a, look: [.8, 0], brow: -.5, mouth: 'flat' }); if (a > .9) for (let i = 0; i < 6; i++) P(E(1180, 760 + (i - 3) * 20, 8, 4), '#e8c890', 0);
      robe(1620, 1000, .85, { col: '#6a4a32', belt: true, cross: true, face: KAS, look: [-.6, 0], mouth: 'flat' }); break; }
    case 'falling': { ludus(t); lying(820, 935, .82, { ...ARIS, weapon: 'wood', shield: 'round', mouth: 'o', brow: .8, sweat: true }, -1.45); robe(1240, 1000, .9, { col: '#6a4a32', belt: true, point: talking(t, 'kas'), face: KAS, look: [-.6, .4], mouth: mouthOf(t, 'kas'), brow: -.6 }); break; }
    case 'night': { cell(t); robe(620, 980, .8, { col: '#8a6a4a', face: ARIS, look: [.6, 0], brow: .3, mouth: mouthOf(t, 'ari') }); robe(920, 980, .92, { col: '#5a4a3a', fat: true, face: BRENN, look: [-.6, 0], mouth: mouthOf(t, 'bre', 'flat'), brow: .2 });
      const krix = G.n === 4 && G.k <= 2 || (G.n === 4 && G.k === 3); if (VO.find(v => v.id === BEATS[G.i][0]) && /Крикс|бежим|Свобода|сбегу/.test((LINES.find(l => l.id === BEATS[G.i][0]) || {}).text || '')) { robe(1560, 980, .82, { col: '#3a3a3a', face: { hair: '#1a1a1a', scar: true, beard: '#1a1a1a' }, look: [-.8, 0], mouth: 'flat', brow: -.5 }); } break; }
    case 'rudis': { g.fillStyle = '#0c0c14'; g.fillRect(0, 0, W, H); glowAt(960, 520, 600, 'rgba(255,220,140,.45)'); g.save(); g.translate(960, 540); g.rotate(-.6 + Math.sin(t) * .05); line([[-320, 0], [260, 0]], 46, '#8a5a32'); line([[-380, 0], [-300, 0]], 60, '#5a3a22'); line([[-300, -70], [-300, 70]], 30, '#5a3a22'); g.restore(); title('РУДИС', 'ДЕРЕВЯННЫЙ МЕЧ СВОБОДЫ', ss(seg(u, .1, .3)), 200); break; }
    case 'arena1': { smallArena(t, true); push(960, 700, lerp(1.0, 1.08, u)); glad(700, 1000, .82, { ...G_ARIS, dir: 1, look: [.8, 0], brow: .4, mouth: 'flat', sweat: G.k === 1 }); if (G.k >= 2) glad(1250, 1000, .82, { ...G_RETI, dir: -1, mouth: 'smile', brow: -.4 }); break; }
    case 'net': { smallArena(t, true); const k = G.k; if (k === 0) { glad(760, 1000, .82, { ...G_ARIS, dir: 1, brow: -.3 }); glad(lerp(1300, 1150, (Math.sin(t * 2) + 1) / 2), 1000, .82, { ...G_RETI, dir: -1, walk: t * 5, mouth: 'smile' }); }
      else { lying(760, 935, .82, { ...G_ARIS, mouth: 'o', brow: .8 }, -1.45); g.save(); g.globalAlpha = .9; for (let i = -6; i <= 6; i++) { line([[560 + i * 30, 880], [600 + i * 34, 1010]], 4, '#d8c8a0'); line([[480, 900 + i * 9], [980, 920 + i * 8]], 4, '#d8c8a0'); } g.restore(); glad(1120, 1000, .82, { ...G_RETI, net: false, dir: -1, atk: k === 1 ? Math.max(0, Math.sin(t * 6)) : .3, mouth: 'smile' }); if (k === 3) { shade(.2, '60,20,0'); } } break; }
    case 'win1': { smallArena(t, true); const k = clamp(lu * 1.6, 0, 1); push(960, 700, 1.05 + .08 * Math.sin(Math.PI * k), k > .4 && k < .55 ? 8 * Math.sin(t * 60) : 0, 0); glad(lerp(760, 960, k), 1000, .82, { ...G_ARIS, dir: 1, atk: Math.sin(Math.PI * clamp(k * 1.5, 0, 1)), block: k, brow: -.6 });
      if (k < .5) glad(1150, 1000, .82, { ...G_RETI, net: false, dir: -1 }); else lying(1250, 935, .82, { ...G_RETI, net: false, mouth: 'o', closed: true }, 1.45); break; }
    case 'thumb': { smallArena(t, true); push(960, 400, 1.6); for (let i = 0; i < 14; i++) { const x = 100 + i * 135, y = 520 + Math.sin(t * 5 + i) * 8; line([[x, y + 60], [x, y - 20]], 22, '#c89070'); P(R(x - 22, y + 30, 44, 50, 12), '#c89070', 4); line([[x, y + 70], [x, y + 140]], 8, '#c89070'); } title('ДОБЕЙ!', '', ss(seg(u, .2, .35)), 200); break; }
    case 'mercy': { smallArena(t, G.k === 2); lying(1150, 935, .82, { ...G_RETI, net: false, mouth: 'o', brow: .8 }, 1.45); glad(800, 1000, .82, { ...G_ARIS, dir: 1, atk: lerp(.4, 0, ss(seg(u, .3, .6))), weapon: 'sword', look: [.8, .6], brow: .3 }); break; }
    case 'beast': { smallArena(t, true); const k = G.k; P(R(1580, 560, 260, 300, 10), '#2a1e14', 7); for (let i = 0; i < 5; i++) line([[1600 + i * 55, 560], [1600 + i * 55, 860]], 10, '#5a5a62');
      const p = k === 2 || k === 3 ? Math.max(0, Math.sin(t * 4)) : 0, lx = k >= 4 ? lerp(1100, 1700, ss(seg(lu, 0, .9))) : 1150; lion(lx, 1000, .9, { dir: k >= 4 ? 1 : -1, pounce: p, roar: k === 0 ? 1 : 0 });
      glad(720, 1000, .82, { ...ARIS, helm: 'murm', shield: 'round', weapon: 'spear', dir: 1, block: p, atk: k === 3 ? .6 : .2, crack: k >= 2, brow: -.5 }); if (k >= 2) for (let i = 0; i < 3; i++) line([[820, 640 + i * 24], [900, 660 + i * 24]], 6, '#3a2a1a'); break; }
    case 'escape': { if (G.k === 0) { gateNight(t); const k = ss(seg(lu, 0, .7)); for (let i = 0; i < 3; i++) robe(lerp(400, 820, k) + i * 90, 1000, .7, { col: '#3a3a3a', face: { hair: '#1a1a1a' }, look: [1, 0], mouth: 'o' }); legion(1150, 1000, .78, { dir: -1, crest: true }); legion(1320, 1000, .78, { dir: -1 }); }
      else { ludus(t); robe(1260, 1000, .9, { col: '#6a4a32', belt: true, cross: true, face: KAS, look: [-.6, 0], brow: -.2 }); robe(640, 1000, .85, { col: '#8a6a4a', face: ARIS, look: [.6, 0] }); robe(860, 1000, .95, { col: '#5a4a3a', fat: true, face: BRENN, look: [.6, 0] }); } break; }
    case 'montage': { smallArena(t, true); const k = G.k, opp = [{ ...RETI, helm: 'thraex', shield: 'round', weapon: 'sword' }, { ...RETI, helm: 'murm', shield: 'scutum', shieldCol: '#2a6a3a' }, { skin: '#6a4028', hair: '#1a1a1a', big: true, helm: 'none', shield: 'round', weapon: 'spear' }, { ...RETI, helm: 'thraex', shield: 'round' }, { ...RETI }][k % 5];
      fightPair(t, G_ARIS, opp, 700, 1200, 1000, .82, { len: 1.4, m: [[.1, 'a'], [.6, 'b'], [1.0, 'a']] }); const wins = [5, 10, 15, 15, 15][k]; title(wins + ' ПОБЕД', '0 ПОРАЖЕНИЙ', 1, 170); break; }
    case 'marcell': { villa(t); robe(960, 1040, 1.15, { col: '#f4ecdc', stripe: '#7a2a7a', fat: true, raise: true, ring: true, face: MARC, look: [0, 0], mouth: mouthOf(t, 'mar', 'smile') }); break; }
    case 'duo': { ludus(t); skyG('rgba(0,0,0,0)', 'rgba(0,0,0,0)'); shade(.25, '120,50,0'); fightPair(t, { ...ARIS, weapon: 'wood', shield: 'round' }, { ...BRENN, big: true, weapon: 'wood', shield: 'round', shieldCol: '#2a4a8a' }, 650, 1130, 1000, .78, { len: 1.6, m: [[.1, 'a'], [.7, 'b'], [1.2, 'a']] });
      if (G.k >= 1) robe(1600, 1000, .85, { col: '#6a4a32', belt: true, point: talking(t, 'kas'), face: KAS, look: [-.6, .3], mouth: mouthOf(t, 'kas'), brow: -.4 }); break; }
    case 'letter': { ludus(t); robe(1180, 1000, .9, { col: '#b8241c', cape: '#7a1a14', point: true, face: { hair: '#2a1a14' }, look: [-.6, 0], mouth: 'flat' }); g.save(); g.translate(1460, 600); P(R(-50, -90, 100, 180, 20), '#efe4cc', 5); P(E(0, 80, 28, 28), '#b8241c', 5); g.restore();
      robe(560, 1000, .85, { col: '#8a6a4a', face: ARIS, look: [.6, 0], mouth: G.k === 2 ? 'o' : 'flat' }); robe(780, 1000, .95, { col: '#5a4a3a', fat: true, face: BRENN, look: [.6, 0], mouth: G.k === 2 ? 'smile' : 'flat' }); if (G.k === 2) title('СВОБОДА', '', ss(seg(lu, .3, .5)), 220); break; }
    case 'hug': { ludus(t); robe(880, 1000, .9, { col: '#8a6a4a', face: { ...ARIS, closed: true }, mouth: 'smile', turn: .5 }); robe(1040, 1000, 1.0, { col: '#5a4a3a', fat: true, face: { ...BRENN }, mouth: mouthOf(t, 'bre', 'smile'), turn: -.5 }); break; }
    case 'eaves': { villa(t); robe(1060, 1040, 1.0, { col: '#f4ecdc', stripe: '#7a2a7a', fat: true, ring: true, face: MARC, look: [.4, .4], mouth: mouthOf(t, 'mar', 'smile') }); robe(1400, 1040, 1.0, { col: '#f4ecdc', stripe: '#b8241c', face: { hair: '#8a8a8a' }, look: [-.6, .4], mouth: 'smile' });
      P(R(0, 0, 380, H, 0), '#140c0e', 0); P(R(370, 0, 16, H, 0), '#2a1a1a', 0); head(360, 560, 1.0, { ...ARIS, turn: .8, look: [1, 0], brow: .7, mouth: 'o' }); break; }
    case 'sad': { cell(t); robe(1300, 1000, .9, { col: '#8a6a4a', face: { ...ARIS, turn: .6 }, look: [.4, -.6], brow: .7, mouth: 'flat' }); robe(620, 980, .92, { col: '#5a4a3a', fat: true, face: BRENN, look: [.6, 0], mouth: mouthOf(t, 'bre'), brow: .4 }); break; }
    case 'road': { roadScene(t, false); const x = lerp(200, 1000, u); P(R(x - 200, 760, 400, 200, 10), '#5a3a22', 8); for (let i = 0; i < 6; i++) line([[x - 180 + i * 72, 770], [x - 180 + i * 72, 950]], 10, '#3a2a1a'); for (const wx of [x - 120, x + 120]) P(E(wx, 980, 50, 50), '#4a3020', 6); P(R(1500, 840, 120, 70, 8), '#d8d0c0', 5); textC('ROMA', 1560, 878, 34, '#4a3a2a', 900); break; }
    case 'colosseum': { const k = G.k; if (k === 0) { push(960, 540, lerp(1.0, 1.1, lu)); colExterior(t); } else if (k === 1) { g.fillStyle = '#1a1416'; g.fillRect(0, 0, W, H); for (let i = 0; i < 5; i++) { P(R(200 + i * 340, 300, 220, 500, 100), '#0c0a0c', 0); for (let j = 0; j < 4; j++) line([[230 + i * 340 + j * 50, 420], [230 + i * 340 + j * 50, 800]], 8, '#3a3a40'); P(E(140 + i * 340, 360, 16, 28), '#ff9a3a', 0); glowAt(140 + i * 340, 360, 200, 'rgba(255,150,60,.4)'); } P(R(0, 800, W, 280), '#100c0e', 0); }
      else { push(960, 600, lerp(1.0, 1.06, lu)); colosseum(t, true); } break; }
    case 'emperor': { imperialBox(t); const up = /поднимается|поднимает|Вы отказываетесь/.test((LINES.find(l => l.id === BEATS[G.i][0]) || {}).text || ''); robe(960, up ? 640 : 680, .62, { col: '#7a2a7a', stripe: '#ffd23a', wreath: true, face: EMP, look: [0, .3], mouth: mouthOf(t, 'emp'), raise: /большой палец/.test((LINES.find(l => l.id === BEATS[G.i][0]) || {}).text || ''), point: talking(t, 'emp') });
      for (const x of [720, 1200]) legion(x, 640, .5, { dir: x < 960 ? 1 : -1 }); break; }
    case 'friends': { colosseum(t, true); push(960, 700, 1.04); fightPair(t, G_ARIS, G_BRENN, 700, 1220, 1000, .82, { len: 1.5, m: [[.1, 'a'], [.55, 'b'], [1.0, 'a']] }); break; }
    case 'drop': { colosseum(t, false); const k = G.k; glad(760, 1000, .82, { ...G_ARIS, dir: 1, weapon: k >= 0 ? 'none' : 'sword', look: [.8, .3], brow: .5 }); glad(1150, 1000, .82, { ...G_BRENN, dir: -1, weapon: k >= 1 ? 'none' : 'sword', look: [-.8, .3], brow: .5 });
      for (let i = 0; i <= Math.min(1, k); i++) { const x = i ? 1060 : 860; P(L([[x - 90, 990], [x + 90, 980], [x + 100, 990], [x - 90, 1000]]), '#dce0e8', 4); } if (k === 2) shade(.25); break; }
    case 'gate': { colosseum(t, false, true); const op = ss(seg(u, 0, .4)); P(R(760, 380, 400, 620, 0), '#0a0a0c', 0); P(R(760, 380 - op * 400, 400, 620, 0), '#5a4a3a', 6); for (let i = 0; i < 6; i++) line([[780 + i * 72, 380 - op * 400], [780 + i * 72, 1000 - op * 400]], 12, '#3a3a40');
      if (G.k >= 1) { const k2 = ss(seg(u, .3, 1)); g.save(); g.globalAlpha = .4 + .6 * k2; glad(960, lerp(960, 1010, k2), lerp(.7, .9, k2), { ...G_MINO, dir: -1, walk: t * 4 }); g.restore(); } title(G.k === 1 ? 'МИНОТАВР' : '', G.k === 1 ? '100 ПОБЕД' : '', ss(seg(lu, .4, .6)), 200); break; }
    case 'mino': { colosseum(t, true, true); const k = G.k; if (k < 2) { glad(560, 1000, .8, { ...G_ARIS, dir: 1, brow: -.6 }); glad(800, 1000, .8, { ...G_BRENN, dir: 1, brow: -.6 }); glad(1350, 1000, .8, { ...G_MINO, dir: -1, walk: t * 3 }); }
      else { const a = ss(seg(lu, .1, .5)); glad(560, 1000, .8, { ...G_ARIS, dir: 1 }); glad(840, 1000, .8, { ...G_BRENN, dir: 1, block: 1, shield: a > .9 ? 'none' : 'round' }); glad(1150, 1000, .8, { ...G_MINO, dir: -1, atk: a, raise: a < .6 }); if (a > .9) for (let i = 0; i < 7; i++) P(L([[900 + i * 30, 620], [920 + i * 30, 600 + i * 40], [940 + i * 30, 640]]), '#2a4a8a', 3); } break; }
    case 'brenn': { colosseum(t, true, true); lying(820, 935, .8, { ...G_BRENN, shield: 'none', weapon: 'none', mouth: 'o', brow: .8 }, -1.4); P(E(780, 700, 30, 30), 'rgba(190,20,30,.8)', 0); glad(600, 1000, .8, { ...G_ARIS, dir: 1, brow: .6, mouth: 'o' }); glad(1350, 1000, .8, { ...G_MINO, dir: -1 }); break; }
    case 'alone': { colosseum(t, true, true); const k = G.k, ax = lerp(800, 380, ss(seg(u, 0, 1))); glad(ax, 1000, .82, { ...G_ARIS, dir: 1, crack: k >= 2, block: Math.max(0, Math.sin(t * 6)), sweat: true, brow: .7, mouth: 'o' }); glad(ax + 500, 1000, .86, { ...G_MINO, dir: -1, walk: t * 3, atk: Math.max(0, Math.sin(t * 6 + 1.5)) }); break; }
    case 'voice': { colosseum(t, false, true); shade(.5); push(960, 520, 1.2); head(960, 560, 2.2, { ...ARIS, look: [0, 0], brow: .7, mouth: 'flat', sweat: true }); helm(960, 560, 2.2, 'murm', 1); g.setTransform(1, 0, 0, 1, 0, 0);
      if (G.k === 1 || talking(t, 'kas')) { g.save(); g.globalAlpha = .45; head(1500, 420, 1.6, { ...KAS, look: [-.6, 0], mouth: mouthOf(t, 'kas') }); g.restore(); title('ЩИТ ВВЕРХ — БЕЙ НИЖЕ!', '', ss(seg(lu, .1, .3)), 900); } break; }
    case 'under': { colosseum(t, true, true); const k = G.k; push(960, 700, 1.08);
      if (k === 0) { glad(640, 1000, .82, { ...G_ARIS, dir: 1, crack: true, brow: -.6 }); glad(1080, 1000, .86, { ...G_MINO, dir: -1, block: 1, raise: true }); }
      else if (k === 1) { const d = ss(seg(lu, 0, .6)); g.save(); g.translate(lerp(640, 900, d), 1000); g.rotate(d * .5); glad(0, 0, .82, { ...G_ARIS, dir: 1, crack: true, brow: -.8 }); g.restore(); glad(1080, 1000, .86, { ...G_MINO, dir: -1, block: 1, raise: true }); }
      else if (k === 2) { glad(860, 1000, .82, { ...G_ARIS, dir: 1, atk: Math.sin(Math.PI * ss(seg(lu, 0, .5))), brow: -.8 }); g.save(); g.translate(1080, 1000); g.rotate(-.25 * ss(seg(lu, .3, .6))); g.translate(-1080, -1000); glad(1080, 1000 + 120 * ss(seg(lu, .3, .6)), .86, { ...G_MINO, dir: -1, mouth: 'o' }); g.restore(); }
      else { const b = ss(seg(lu, 0, .3)), f = ss(seg(lu, .3, .8)); glad(900 + b * 60, 1000, .82, { ...G_ARIS, dir: 1, block: b, brow: -.8 }); if (f < .5) glad(1100, 1120, .86, { ...G_MINO, dir: -1, mouth: 'o' }); else lying(1260, 935, .86, { ...G_MINO, closed: true, mouth: 'o' }, 1.45); if (b > .9 && f < .3) { g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-200, -200, W + 400, H + 400); } } break; }
    case 'victory': { colosseum(t, true); push(960, 700, lerp(1.0, 1.08, u)); glad(900, 1000, .86, { ...G_ARIS, dir: 1, raise: true, mouth: 'smile', brow: .2 }); lying(1150, 935, .8, { ...G_MINO, closed: true }, 1.45);
      for (let i = 0; i < 60; i++) { const x = hash(i) * W, y = ((t - G.t0) * (200 + 200 * hash(i * 3)) + hash(i * 5) * 600 - 200) % (H + 100); P(E(x, y, 8, 5, t * 3 + i), ['#e8443c', '#ffd23a', '#fff'][i % 3], 0); } break; }
    case 'freedom': { const k = G.k; if (k < 3) { imperialBox(t); robe(960, 680, .62, { col: '#7a2a7a', stripe: '#ffd23a', wreath: true, face: EMP, look: [0, .3], mouth: 'smile' }); glad(960, 1060, .6, { ...ARIS, helm: 'none', shield: 'none', weapon: 'wood', raise: k >= 1, dir: 1, mouth: 'smile', look: [0, -.6] }); }
      else { colosseum(t, true); glad(760, 1000, .82, { ...ARIS, helm: 'none', shield: 'none', weapon: 'wood', dir: 1, raise: k >= 5, mouth: mouthOf(t, 'ari', 'smile'), look: [.8, 0] }); glad(1100, 1000, .82, { ...BRENN, big: true, helm: 'none', shield: 'none', weapon: k >= 4 ? 'wood' : 'none', raise: k >= 5, dir: -1, mouth: 'smile', brow: .3, look: [-.8, 0] }); if (k === 6) { robe(1600, 1000, .7, { col: '#f4ecdc', stripe: '#7a2a7a', fat: true, face: MARC, mouth: 'o', brow: .8 }); } } break; }
    case 'roadhome': { roadScene(t, true); const k = ss(seg(u, .3, 1)); robe(lerp(900, 600, k), 1000, .8, { col: '#8a6a4a', face: { ...ARIS, turn: .3 }, look: [-.4, 0], mouth: 'smile' }); robe(lerp(1040, 1400, k), 1000, .92, { col: '#5a4a3a', fat: true, face: { ...BRENN, turn: -.3 }, look: [.4, 0], mouth: 'smile' }); P(R(950, 760, 20, 240, 4), '#5a3a22', 4); P(L([[850, 780], [940, 780], [940, 830], [850, 830], [820, 805]]), '#c8a878', 4); P(L([[980, 800], [1070, 800], [1100, 825], [1070, 850], [980, 850]]), '#c8a878', 4); break; }
    case 'home': { village(t, false); if (G.k === 0) { robe(860, 1000, .82, { col: '#8a6a4a', face: { ...ARIS, closed: true }, mouth: 'smile' }); mum(1020, 1000 - 520 * .8, .8, { mouth: 'smile' }); } else { forge(t, Math.max(0, Math.sin(t * 5)) > .9 ? 1 : 0); robe(700, 1000, .9, { col: '#8a6a4a', belt: true, face: ARIS, look: [.6, .4], raise: Math.sin(t * 5) < .5, mouth: 'smile' }); } break; }
    case 'choice': { forge(t, Math.max(0, Math.sin(t * 4)) > .9 ? 1 : 0); push(830, 760, lerp(1.0, 1.3, u)); break; }
  }
  g.restore();
}
const CAPY = t => .9;
function clock(t) { const s = shotAt(t), i = IDX[s], ct = CHT[i]; if (ct) { const a = ss(seg(t, b0(s), b0(s) + .4)) * (1 - ss(seg(t, b0(s) + 2.2, b0(s) + 2.8))); if (a > 0) { g.save(); g.globalAlpha = a; P(R(0, 60, W, 120), 'rgba(0,0,0,.55)', 0); g.font = '900 54px Rubik'; g.letterSpacing = '10px'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffd23a'; g.fillText(ct, 965, 122); g.letterSpacing = '0px'; g.restore(); } } }
function choice2(t) { const end = VO10().t + (DURS.v10 || 4) + .3, k = ss(seg(t, end, end + .8)); if (k <= 0) return; g.save(); g.globalAlpha = k; g.fillStyle = 'rgba(0,0,0,.65)'; g.fillRect(0, 0, W, H); title('КОНЕЦ', 'ПОДПИШИСЬ, ЧТОБЫ НЕ ПРОПУСТИТЬ НОВЫЕ ИСТОРИИ', 1, 480); g.restore(); }
function epEvents() {
  const ev = [], add = (b, f) => BEATS.forEach((x, i) => { if (BASE[i] === b) f(x[1], i); });
  add('colpro', s => ev.push({ t: b0(s), type: 'crowd', d: b1(s) - b0(s), chant: 1 })); add('title', s => ev.push({ t: b0(s) + .2, type: 'sting' }));
  add('forge', s => { for (let x = b0(s) + .3; x < b1(s); x += TAU / 5) ev.push({ t: x, type: 'click' }); }); add('fire', s => ev.push({ t: b0(s) + .3, type: 'thud' }));
  add('soldiers', (s, i) => { if (BASE[i - 1] !== 'soldiers') ev.push({ t: b0(s), type: 'steps', d: 3, slow: true }); });
  for (const b of ['arena1', 'net', 'win1', 'thumb', 'mercy', 'beast', 'montage', 'friends', 'drop', 'gate', 'mino', 'brenn', 'alone', 'under', 'victory', 'freedom']) add(b, (s, i) => { if (BASE[i - 1] !== b) { let z = i; while (BASE[z + 1] === b) z++; if (!['drop'].includes(b)) ev.push({ t: b0(s), type: 'crowd', d: b1(BEATS[z][1]) - b0(s), chant: ['victory', 'freedom', 'thumb', 'montage'].includes(b) ? 1 : 0 }); } });
  add('win1', s => ev.push({ t: b0(s) + .5, type: 'hit' })); add('under', (s, i) => { if (BASE[i - 1] === 'under') ev.push({ t: b0(s) + .25, type: 'thud' }); }); add('gate', (s, i) => { if (BASE[i - 1] !== 'gate') ev.push({ t: b0(s) + .2, type: 'creak', d: 2.0 }); }); add('mino', (s, i) => { if (BASE[i + 1] !== 'mino') ev.push({ t: b0(s) + .6, type: 'hit' }); });
  add('friends', s => { for (let x = b0(s) + .25; x < b1(s); x += .5) ev.push({ t: x, type: 'thud' }); }); add('montage', s => { for (let x = b0(s) + .25; x < b1(s); x += .45) ev.push({ t: x, type: 'thud' }); }); add('beast', (s, i) => { if (BASE[i - 1] !== 'beast') ev.push({ t: b0(s) + .3, type: 'sting' }); });
  add('victory', (s, i) => { if (BASE[i - 1] !== 'victory') ev.push({ t: b0(s), type: 'sting' }); }); add('choice', s => { for (let x = b0(s) + .3; x < b1(s) + 2; x += TAU / 4) ev.push({ t: x, type: 'click' }); });
  for (const b of ['training', 'montage', 'duo']) add(b, (s, i) => { if (BASE[i - 1] !== b) { let z = i; while (BASE[z + 1] === b) z++; ev.push({ t: b0(s), type: 'beat', d: b1(BEATS[z][1]) - b0(s), bpm: 120 }); } });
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
