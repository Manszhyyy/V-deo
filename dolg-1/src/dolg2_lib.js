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
