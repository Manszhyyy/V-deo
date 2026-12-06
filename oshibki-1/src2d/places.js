// «Лёгкие деньги» — 2D illustrated backgrounds (flat colour, soft gradients, light pools). Each draws a full 1080×1920 frame in world units; the caller sets the camera transform.
const OLc = '#2a1c22';
const md = (n, m) => ((n % m) + m) % m;
const hh = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function G(q, x0, y0, x1, y1, stops) { const g = q.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function RG(q, x, y, r, stops) { const g = q.createRadialGradient(x, y, 0, x, y, r); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function box(q, x, y, w, h, fill, r = 0, ol = 6) { q.beginPath(); r ? q.roundRect(x, y, w, h, r) : q.rect(x, y, w, h); q.fillStyle = fill; q.fill(); if (ol) { q.lineWidth = ol; q.strokeStyle = OLc; q.stroke(); } }
export function glow(q, x, y, r, col, a = 1) { q.save(); q.globalCompositeOperation = 'lighter'; q.globalAlpha = a; q.fillStyle = RG(q, x, y, r, [[0, col], [1, 'rgba(0,0,0,0)']]); q.fillRect(x - r, y - r, 2 * r, 2 * r); q.restore(); }
export function nightCity(q, x, y, w, h, seed = 1) {   // what a window shows at night: sky, moon, panel blocks with lit windows, snow on the roofs
  q.fillStyle = G(q, 0, y, 0, y + h, [[0, '#0d1638'], [1, '#2c3c78']]); q.fillRect(x, y, w, h);
  q.fillStyle = '#f6f1d8'; q.beginPath(); q.arc(x + w * .75, y + h * .18, w * .07, 0, 7); q.fill(); glow(q, x + w * .75, y + h * .18, w * .3, 'rgba(200,210,255,.25)');
  for (let i = 0; i < 6; i++) { const bw = w * (.2 + hh(seed + i) * .12), bx = x + i * w * .19 - w * .05, by = y + h * (.35 + hh(seed + i * 3) * .25); q.fillStyle = i % 2 ? '#1a2350' : '#212c5e'; q.fillRect(bx, by, bw, h); q.fillStyle = '#e8eef8'; q.fillRect(bx, by - 6, bw, 8);
    for (let r = 0; r < 12; r++) for (let c = 0; c < 4; c++) if (hh(seed * 7 + i * 31 + r * 5 + c) < .3) { q.fillStyle = hh(i + r + c) < .5 ? '#ffcf7a' : '#ffe0a0'; q.fillRect(bx + 10 + c * bw / 4.4, by + 18 + r * 34, bw / 8, 18); } }
  for (let i = 0; i < 40; i++) { q.fillStyle = 'rgba(255,255,255,.7)'; q.beginPath(); q.arc(x + hh(i * 3 + seed) * w, y + hh(i * 7 + seed) * h, 2 + hh(i) * 3, 0, 7); q.fill(); }
}
// ---------------------------------------------------------------- my bedroom at night (W 1600 × H 1920 world, so the camera can pan)
export function bedroom(q, o = {}) {
  const lamp = o.lamp ?? 1;
  q.fillStyle = G(q, 0, 0, 0, 1400, [[0, '#2a3466'], [1, '#3a4680']]); q.fillRect(0, 0, 1600, 1400);   // wall
  q.fillStyle = 'rgba(255,255,255,.035)'; for (let x = 0; x < 1600; x += 80) q.fillRect(x, 0, 40, 1400);   // wallpaper stripes
  q.fillStyle = G(q, 0, 1400, 0, 1920, [[0, '#4a3640'], [1, '#2c2028']]); q.fillRect(0, 1400, 1600, 520);   // floor
  q.strokeStyle = 'rgba(0,0,0,.25)'; q.lineWidth = 4; for (let y = 1440; y < 1920; y += 60) { q.beginPath(); q.moveTo(0, y); q.lineTo(1600, y); q.stroke(); }
  box(q, 0, 1380, 1600, 30, '#5a4650', 0, 5);   // skirting
  // window with the night outside, curtains
  q.save(); q.beginPath(); q.rect(840, 280, 520, 640); q.clip(); nightCity(q, 840, 280, 520, 640, 3); q.restore();
  box(q, 830, 270, 540, 660, 'rgba(0,0,0,0)', 8, 14); q.fillStyle = '#e8e4dc'; q.fillRect(1092, 270, 16, 660); q.fillRect(830, 590, 540, 14); box(q, 800, 920, 600, 34, '#e8e4dc', 6, 6);
  glow(q, 1100, 600, 700, 'rgba(110,140,255,.12)');
  for (const sd of [-1, 1]) { const cx = sd < 0 ? 790 : 1410; q.beginPath(); q.moveTo(cx - 70, 230); q.quadraticCurveTo(cx + sd * 30, 600, cx - 60 * sd + 10, 1000); q.lineTo(cx + 70 * sd, 1000); q.quadraticCurveTo(cx + 80 * sd, 600, cx + 70, 230); q.closePath(); q.fillStyle = '#5a2a3e'; q.fill(); q.lineWidth = 6; q.strokeStyle = OLc; q.stroke(); }
  box(q, 680, 214, 860, 22, '#2a2a30', 8, 5);
  // poster + shelf with books
  box(q, 170, 300, 300, 420, '#141428', 6, 7); q.fillStyle = '#ff5a3a'; q.beginPath(); q.arc(320, 470, 90, 0, 7); q.fill(); q.fillStyle = '#ffd23a'; q.fillRect(210, 620, 220, 26); q.fillRect(250, 660, 140, 16);
  box(q, 120, 800, 420, 24, '#8a6048', 4, 6); for (let i = 0; i < 9; i++) box(q, 140 + i * 40, 700 - (i % 3) * 14, 34, 100 + (i % 3) * 14, ['#c23b3b', '#2a6ab8', '#e8c040', '#3a8a5a', '#8a4ab8'][i % 5], 3, 5);
  // desk with a lamp on the right
  box(q, 1250, 1120, 340, 30, '#9a7050', 6, 6); box(q, 1270, 1150, 26, 260, '#7a5038', 4, 5); box(q, 1550, 1150, 26, 260, '#7a5038', 4, 5);
  q.save(); q.lineWidth = 10; q.strokeStyle = OLc; q.beginPath(); q.moveTo(1500, 1120); q.lineTo(1470, 990); q.lineTo(1420, 950); q.stroke(); q.lineWidth = 6; q.strokeStyle = '#3a3a44'; q.stroke(); q.restore();
  q.beginPath(); q.moveTo(1370, 980); q.lineTo(1450, 920); q.lineTo(1480, 960); q.lineTo(1400, 1010); q.closePath(); q.fillStyle = '#e8a040'; q.fill(); q.lineWidth = 6; q.strokeStyle = OLc; q.stroke();
  if (lamp) { glow(q, 1420, 1060, 420, `rgba(255,180,90,${.35 * lamp})`); q.fillStyle = `rgba(255,200,120,${.18 * lamp})`; q.beginPath(); q.moveTo(1380, 1000); q.lineTo(1260, 1120); q.lineTo(1560, 1120); q.lineTo(1470, 970); q.closePath(); q.fill(); }
  box(q, 1300, 1060, 120, 60, '#2a5a4a', 10, 5);   // school bag on the desk
  // bed along the left
  box(q, 40, 980, 60, 460, '#6e4b3b', 10, 7);   // headboard
  box(q, 60, 1180, 760, 150, '#7a5444', 14, 7);   // frame
  box(q, 70, 1120, 740, 90, '#e8e4dc', 30, 7);   // mattress
  box(q, 90, 1060, 220, 90, '#f6f2ea', 40, 7);   // pillow
  q.beginPath(); q.moveTo(330, 1110); q.bezierCurveTo(420, 1080, 600, 1130, 820, 1110); q.lineTo(830, 1250); q.bezierCurveTo(600, 1270, 420, 1240, 320, 1260); q.closePath(); q.fillStyle = '#3a6a8a'; q.fill(); q.lineWidth = 7; q.strokeStyle = OLc; q.stroke();   // blanket
  q.strokeStyle = 'rgba(0,0,0,.2)'; q.lineWidth = 5; for (const xx of [480, 640]) { q.beginPath(); q.moveTo(xx, 1110); q.quadraticCurveTo(xx + 20, 1180, xx - 10, 1250); q.stroke(); }
  // rug
  q.beginPath(); q.ellipse(700, 1640, 420, 110, 0, 0, 7); q.fillStyle = '#8a3a4a'; q.fill(); q.lineWidth = 6; q.strokeStyle = OLc; q.stroke(); q.beginPath(); q.ellipse(700, 1640, 340, 80, 0, 0, 7); q.strokeStyle = '#c86a6a'; q.lineWidth = 6; q.stroke();
}
// ---------------------------------------------------------------- the kitchen at night (W 1600)
export function kitchen(q, o = {}) {
  q.fillStyle = G(q, 0, 0, 0, 1400, [[0, '#7a6448'], [1, '#a88a60']]); q.fillRect(0, 0, 1600, 1400);
  q.fillStyle = '#d8e4dc'; q.fillRect(0, 760, 1600, 380); q.strokeStyle = '#b8c8bc'; q.lineWidth = 3; for (let x = 0; x < 1600; x += 60) { q.beginPath(); q.moveTo(x, 760); q.lineTo(x, 1140); q.stroke(); } for (let y = 760; y < 1140; y += 60) { q.beginPath(); q.moveTo(0, y); q.lineTo(1600, y); q.stroke(); }
  q.fillStyle = G(q, 0, 1400, 0, 1920, [[0, '#7a5a40'], [1, '#4a3424']]); q.fillRect(0, 1400, 1600, 520);
  q.save(); q.beginPath(); q.rect(120, 300, 360, 420); q.clip(); nightCity(q, 120, 300, 360, 420, 9); q.restore(); box(q, 110, 290, 380, 440, 'rgba(0,0,0,0)', 6, 12); q.fillStyle = '#f0ece0'; q.fillRect(292, 290, 14, 440); box(q, 90, 720, 420, 26, '#f0ece0', 4, 6);
  box(q, 620, 380, 900, 300, '#f0ece0', 10, 7); for (let i = 0; i < 3; i++) box(q, 650 + i * 290, 410, 260, 240, '#e6e0d0', 8, 5);   // upper cabinets
  box(q, 620, 1140, 900, 260, '#f0ece0', 10, 7); box(q, 610, 1120, 920, 34, '#9a7050', 6, 6); for (let i = 0; i < 3; i++) box(q, 650 + i * 290, 1180, 260, 190, '#e6e0d0', 8, 5);
  box(q, 1180, 1050, 140, 70, '#c8402a', 20, 6); box(q, 1220, 1030, 60, 24, '#2a2a2a', 6, 5);   // kettle
  box(q, 1380, 760, 180, 640, '#f4f4f0', 26, 7); q.fillStyle = OLc; q.fillRect(1400, 980, 140, 6); box(q, 1520, 840, 14, 90, '#9a9a9a', 6, 4);   // fridge
  // the hanging lamp and its warm pool
  q.lineWidth = 6; q.strokeStyle = OLc; q.beginPath(); q.moveTo(800, 0); q.lineTo(800, 520); q.stroke();
  q.beginPath(); q.moveTo(700, 640); q.quadraticCurveTo(800, 500, 900, 640); q.closePath(); q.fillStyle = '#c8602a'; q.fill(); q.lineWidth = 7; q.stroke(); q.fillStyle = '#ffe2a8'; q.beginPath(); q.ellipse(800, 640, 60, 16, 0, 0, 7); q.fill();
  glow(q, 800, 760, 700, 'rgba(255,190,110,.4)'); q.fillStyle = 'rgba(255,210,140,.14)'; q.beginPath(); q.moveTo(740, 640); q.lineTo(420, 1500); q.lineTo(1180, 1500); q.lineTo(860, 640); q.closePath(); q.fill();
}
function PL_cupSteam(q) { q.strokeStyle = 'rgba(255,255,255,.4)'; q.lineWidth = 5; q.beginPath(); q.moveTo(1030, 1176); q.quadraticCurveTo(1018, 1150, 1036, 1130); q.stroke(); }
export function kitchenTable(q) {   // drawn in front of the people sitting at it
  box(q, 470, 1300, 26, 300, '#8a6a4a', 4, 6); box(q, 1104, 1300, 26, 300, '#8a6a4a', 4, 6);
  q.beginPath(); q.moveTo(430, 1280); q.lineTo(1170, 1280); q.lineTo(1180, 1500); for (let i = 0; i <= 8; i++) q.lineTo(1180 - i * 94.4, 1500 + (i % 2 ? 14 : 0)); q.closePath(); q.fillStyle = '#c86a5a'; q.fill(); q.lineWidth = 7; q.strokeStyle = OLc; q.stroke();
  q.strokeStyle = 'rgba(255,255,255,.35)'; q.lineWidth = 6; for (let x = 470; x < 1170; x += 70) { q.beginPath(); q.moveTo(x, 1286); q.lineTo(x + (x - 800) * .02, 1496); q.stroke(); } for (let y = 1330; y < 1500; y += 60) { q.beginPath(); q.moveTo(434, y); q.lineTo(1174, y); q.stroke(); }
  q.beginPath(); q.moveTo(470, 1185); q.lineTo(1130, 1185); q.lineTo(1160, 1262); q.lineTo(440, 1262); q.closePath(); q.fillStyle = '#d8786a'; q.fill(); q.lineWidth = 6; q.strokeStyle = OLc; q.stroke();   // the table top seen from above
  q.strokeStyle = 'rgba(255,255,255,.3)'; q.lineWidth = 5; for (let x = 500; x < 1120; x += 70) { q.beginPath(); q.moveTo(x, 1188); q.lineTo(x + (x - 800) * .1, 1258); q.stroke(); }
  box(q, 440, 1260, 720, 40, '#e8e0d0', 8, 7);
  for (let i = 0; i < 7; i++) { q.save(); q.translate(640 + hh(i) * 240, 1222 + hh(i + 3) * 22); q.rotate((hh(i + 5) - .5) * .8); box(q, -44, -14, 88, 28, i % 2 ? '#7ac08a' : '#e89aa8', 3, 4); q.restore(); }
  box(q, 1010, 1186, 54, 50, '#f4f4f4', 10, 5); PL_cupSteam(q);
}
// ---------------------------------------------------------------- panel block facade (flat front), used by the yard, the street and the garages
export function block(q, x, y, w, floors, seed = 1, lit = .35, night = true) {
  const fh = 120, h = floors * fh, bays = Math.round(w / 110), bw = w / bays;
  q.fillStyle = night ? '#3a4470' : '#d8cfc2'; q.fillRect(x, y - h, w, h);
  q.strokeStyle = night ? 'rgba(0,0,0,.25)' : 'rgba(120,100,90,.35)'; q.lineWidth = 3; for (let f = 1; f < floors; f++) { q.beginPath(); q.moveTo(x, y - f * fh); q.lineTo(x + w, y - f * fh); q.stroke(); } for (let b = 1; b < bays; b++) { q.beginPath(); q.moveTo(x + b * bw, y - h); q.lineTo(x + b * bw, y); q.stroke(); }
  for (let f = 0; f < floors; f++) for (let b = 0; b < bays; b++) { const on = hh(seed * 13 + f * 7 + b * 3) < lit, wx = x + b * bw + bw * .2, wy = y - (f + 1) * fh + 28;
    q.fillStyle = on ? (hh(f + b + seed) < .5 ? '#ffcf7a' : '#ffe2a8') : (night ? '#1a2148' : '#6a88b0'); q.fillRect(wx, wy, bw * .6, 66); if (on && night) glow(q, wx + bw * .3, wy + 33, 90, 'rgba(255,190,100,.18)');
    q.fillStyle = night ? 'rgba(255,255,255,.12)' : 'rgba(255,255,255,.6)'; q.fillRect(wx + bw * .29, wy, 5, 66); q.lineWidth = 4; q.strokeStyle = 'rgba(20,16,30,.6)'; q.strokeRect(wx, wy, bw * .6, 66); }
  q.fillStyle = '#eef3fb'; q.fillRect(x - 8, y - h - 14, w + 16, 16); q.lineWidth = 5; q.strokeStyle = OLc; q.strokeRect(x, y - h, w, h);
}
export function snowGround(q, y, w = 1800, night = true) { q.fillStyle = G(q, 0, y, 0, y + 600, night ? [[0, '#aab8e0'], [1, '#7a88c0']] : [[0, '#f4f6fb'], [1, '#d8e0f0']]); q.fillRect(-100, y, w + 200, 900);
  q.fillStyle = night ? 'rgba(255,255,255,.18)' : 'rgba(255,255,255,.7)'; for (let i = 0; i < 9; i++) { q.beginPath(); q.ellipse(hh(i) * w, y + 40 + hh(i + 4) * 500, 160 + hh(i + 2) * 200, 26, 0, 0, 7); q.fill(); } }
export function birch(q, x, y, h = 900, seed = 1) { q.save(); q.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const yy = y - h * (.45 + i * .07), sd = i % 2 ? 1 : -1, L = 120 + hh(seed + i) * 140; q.lineWidth = 12; q.strokeStyle = OLc; q.beginPath(); q.moveTo(x, yy); q.quadraticCurveTo(x + sd * L * .5, yy - 40, x + sd * L, yy - 110); q.stroke(); q.lineWidth = 6; q.strokeStyle = '#4a3a3a'; q.stroke(); }
  q.beginPath(); q.moveTo(x - 26, y); q.lineTo(x - 14, y - h); q.lineTo(x + 14, y - h); q.lineTo(x + 26, y); q.closePath(); q.fillStyle = '#f2efe8'; q.fill(); q.lineWidth = 6; q.strokeStyle = OLc; q.stroke();
  q.fillStyle = '#2a2428'; for (let i = 0; i < 14; i++) { const yy = y - hh(seed * 3 + i) * h; q.fillRect(x - 20 + hh(i + seed) * 16, yy, 14 + hh(i * 2) * 14, 5); } q.restore(); }
export function streetLamp(q, x, y, on = 1) { q.lineWidth = 14; q.strokeStyle = OLc; q.beginPath(); q.moveTo(x, y); q.lineTo(x, y - 700); q.quadraticCurveTo(x, y - 760, x + 80, y - 760); q.stroke(); q.lineWidth = 8; q.strokeStyle = '#4a5060'; q.stroke();
  box(q, x + 50, y - 776, 90, 26, '#4a5060', 8, 5); if (on) { glow(q, x + 95, y - 740, 360, 'rgba(255,190,110,.4)'); q.fillStyle = 'rgba(255,200,120,.12)'; q.beginPath(); q.moveTo(x + 60, y - 750); q.lineTo(x - 140, y + 40); q.lineTo(x + 330, y + 40); q.lineTo(x + 130, y - 750); q.closePath(); q.fill(); } }
export function car(q, x, y, s = 1, o = {}) {   // a black car with tinted windows, seen from the front three-quarter
  q.save(); q.translate(x, y); q.scale(s, s);
  q.fillStyle = 'rgba(0,0,0,.3)'; q.beginPath(); q.ellipse(0, 6, 300, 30, 0, 0, 7); q.fill();
  q.beginPath(); q.moveTo(-280, -40); q.quadraticCurveTo(-290, -120, -230, -130); q.lineTo(-150, -140); q.quadraticCurveTo(-110, -240, -40, -246); q.lineTo(120, -246); q.quadraticCurveTo(180, -240, 210, -150); q.lineTo(260, -140); q.quadraticCurveTo(300, -120, 290, -40); q.closePath(); q.fillStyle = o.col || '#14161c'; q.fill(); q.lineWidth = 7; q.strokeStyle = OLc; q.stroke();
  if (o.police) { q.fillStyle = '#1e3a8a'; q.fillRect(-280, -96, 570, 34); q.fillStyle = '#fff'; q.font = '900 26px Rubik'; q.textAlign = 'center'; q.fillText('ПОЛИЦИЯ', 0, -72);
    const on = o.police > 0; box(q, -60, -270, 56, 26, on ? '#ff3030' : '#601010', 6, 4); box(q, 4, -270, 56, 26, on ? '#300a40' : '#2a6aff', 6, 4); glow(q, on ? -32 : 32, -256, 340, on ? 'rgba(255,40,40,.55)' : 'rgba(40,100,255,.6)'); }
  q.beginPath(); q.moveTo(-130, -146); q.quadraticCurveTo(-96, -226, -36, -230); q.lineTo(110, -230); q.quadraticCurveTo(164, -226, 190, -150); q.closePath(); q.fillStyle = '#05070c'; q.fill(); q.strokeStyle = '#3a4050'; q.lineWidth = 4; q.stroke(); q.strokeStyle = 'rgba(120,140,200,.25)'; q.lineWidth = 10; q.beginPath(); q.moveTo(-60, -214); q.lineTo(-100, -160); q.stroke();
  q.fillStyle = 'rgba(255,255,255,.08)'; q.fillRect(-270, -110, 550, 10);
  for (const sx of [-180, 180]) { q.beginPath(); q.arc(sx, -30, 52, 0, 7); q.fillStyle = '#0a0a0a'; q.fill(); q.lineWidth = 6; q.strokeStyle = OLc; q.stroke(); q.beginPath(); q.arc(sx, -30, 24, 0, 7); q.fillStyle = '#5a5a60'; q.fill(); }
  const hl = o.lights ?? 1; for (const sx of [-230, 230]) { box(q, sx - 34, -112, 68, 26, hl ? '#fff4d8' : '#888', 10, 4); if (hl) glow(q, sx, -100, 220, 'rgba(255,240,200,.5)'); }
  if (o.exhaust) { q.fillStyle = 'rgba(220,226,240,.25)'; for (let i = 0; i < 4; i++) { q.beginPath(); q.arc(320 + i * 40 + Math.sin(o.exhaust + i) * 10, -30 - i * 30, 30 + i * 12, 0, 7); q.fill(); } }
  q.restore(); }
// ---------------------------------------------------------------- our yard at night (W 1800): panel blocks, a birch, a bench, a lamp
export function yard(q, o = {}) {
  q.fillStyle = G(q, 0, 0, 0, 1100, [[0, '#0b1232'], [1, '#2a3670']]); q.fillRect(-100, 0, 2000, 1300);
  for (let i = 0; i < 50; i++) { q.fillStyle = 'rgba(255,255,255,.6)'; q.beginPath(); q.arc(hh(i) * 1800, hh(i + 9) * 600, 1.5 + hh(i + 3) * 2, 0, 7); q.fill(); }
  block(q, -60, 1150, 900, 9, 3, .4); block(q, 980, 1150, 880, 9, 7, .35);
  for (const ex of [200, 560, 1180, 1540]) { box(q, ex, 1000, 120, 150, '#4a3a30', 6, 6); box(q, ex - 30, 980, 180, 24, '#bdb6aa', 4, 5); glow(q, ex + 60, 990, 100, 'rgba(255,210,150,.4)'); }
  snowGround(q, 1150);
  birch(q, 820, 1420, 1000, 3); streetLamp(q, 1300, 1380, o.lamp ?? 1);
  box(q, 360, 1380, 260, 18, '#7a4a2e', 4, 5); box(q, 380, 1398, 14, 50, '#2a2a2e', 2, 4); box(q, 586, 1398, 14, 50, '#2a2a2e', 2, 4); box(q, 360, 1330, 260, 16, '#7a4a2e', 4, 5); box(q, 360, 1372, 260, 10, '#eef3fb', 4, 0);
}

// ---------------------------------------------------------------- a small wrapped bundle (no details), drawn centred at (x, y)
export function bundle(q, x, y, s = 1, rot = 0) { q.save(); q.translate(x, y); q.rotate(rot); q.scale(s, s);
  q.beginPath(); q.roundRect(-46, -30, 92, 60, 14); q.fillStyle = '#b8323a'; q.fill(); q.lineWidth = 7; q.strokeStyle = OLc; q.stroke();
  q.fillStyle = '#1e1a1e'; q.fillRect(-12, -30, 24, 60); q.fillRect(-46, -6, 92, 12); q.fillStyle = 'rgba(255,255,255,.3)'; q.fillRect(-36, -22, 22, 6); q.restore(); }
// ---------------------------------------------------------------- the classroom by day (W 1600)
export function classroom(q) {
  q.fillStyle = G(q, 0, 0, 0, 1400, [[0, '#efe6cf'], [1, '#e2d6b8']]); q.fillRect(0, 0, 1600, 1400);
  q.fillStyle = '#88b49a'; q.fillRect(0, 1000, 1600, 400); box(q, 0, 990, 1600, 20, '#5e8a70', 0, 5);
  box(q, 330, 300, 760, 440, '#2e5a48', 10, 12); box(q, 320, 740, 780, 22, '#8a6a4a', 4, 6);
  q.fillStyle = 'rgba(255,255,255,.85)'; q.font = '700 54px Rubik'; q.textAlign = 'left'; q.fillText('12 декабря', 380, 390); q.fillText('Алгебра', 380, 470); q.font = '700 46px Rubik'; q.fillText('x² + 5x − 6 = 0', 400, 590);
  q.strokeStyle = 'rgba(255,255,255,.12)'; q.lineWidth = 30; q.beginPath(); q.moveTo(700, 320); q.quadraticCurveTo(900, 500, 1060, 420); q.stroke();
  for (const wx of [1200, 1430]) { q.save(); q.beginPath(); q.rect(wx, 260, 180, 520); q.clip(); q.fillStyle = G(q, 0, 260, 0, 780, [[0, '#8ac4f0'], [1, '#d4ecff']]); q.fillRect(wx, 260, 180, 520); q.fillStyle = '#f4f8ff'; q.beginPath(); q.ellipse(wx + 60, 360, 70, 26, 0, 0, 7); q.fill(); q.fillStyle = '#c8d0e0'; q.fillRect(wx, 640, 180, 140); q.restore(); box(q, wx - 10, 250, 200, 540, 'rgba(0,0,0,0)', 6, 12); q.fillStyle = '#f4f0e8'; q.fillRect(wx + 84, 250, 12, 540); box(q, wx - 24, 780, 228, 22, '#f4f0e8', 4, 5);
    q.fillStyle = 'rgba(255,250,220,.16)'; q.beginPath(); q.moveTo(wx, 260); q.lineTo(wx + 180, 260); q.lineTo(wx - 200, 1400); q.lineTo(wx - 520, 1400); q.closePath(); q.fill(); }
  box(q, 80, 260, 160, 200, '#ffffff', 4, 6); q.fillStyle = '#3a6ab8'; q.beginPath(); q.arc(160, 340, 50, 0, 7); q.fill(); q.fillStyle = '#4aa86a'; q.beginPath(); q.ellipse(150, 330, 22, 30, .4, 0, 7); q.fill();
  q.fillStyle = G(q, 0, 1400, 0, 1920, [[0, '#c8b49a'], [1, '#a8927a']]); q.fillRect(0, 1400, 1600, 1000); q.strokeStyle = 'rgba(0,0,0,.08)'; q.lineWidth = 3; for (let x = -800; x < 1600; x += 90) { q.beginPath(); q.moveTo(x, 1920); q.lineTo(x + 500, 1400); q.stroke(); }
}
export function chairBack(q, x, gy, s) { q.save(); q.translate(x, gy); q.scale(s, s); box(q, -110, -560, 220, 150, '#6a7a8a', 16, 7); box(q, -96, -420, 14, 420, '#4a5460', 4, 5); box(q, 82, -420, 14, 420, '#4a5460', 4, 5); q.restore(); }
export function schoolDesk(q, x, gy, s, w = 520) {   // in front of a sitting pupil: top at hip height, a front panel hides the knees
  q.save(); q.translate(x, gy); q.scale(s, s); box(q, -w / 2 + 20, -300, 18, 300, '#5a6470', 4, 5); box(q, w / 2 - 38, -300, 18, 300, '#5a6470', 4, 5);
  box(q, -w / 2 + 10, -320, w - 20, 190, '#d8c49a', 6, 7); q.fillStyle = 'rgba(0,0,0,.1)'; q.fillRect(-w / 2 + 14, -170, w - 28, 36); box(q, -w / 2, -350, w, 34, '#e8d6ae', 8, 7); q.restore(); }
// ---------------------------------------------------------------- one-point perspective helper: P = { cx, cz, F, hy, vx, camH }
export const pj = (P, X, Y, Z) => { const z = Z - P.cz; return z < .2 ? null : [P.vx + (X - P.cx) * P.F / z, P.hy + (P.camH - Y) * P.F / z, P.F / z]; };
function quad3(q, P, pts, fill, ol = 5) { const sp = pts.map(p => pj(P, ...p)); if (sp.some(v => !v)) return; q.beginPath(); q.moveTo(sp[0][0], sp[0][1]); for (const v of sp.slice(1)) q.lineTo(v[0], v[1]); q.closePath(); q.fillStyle = fill; q.fill(); if (ol) { q.lineWidth = ol; q.strokeStyle = OLc; q.stroke(); } }
export const personScale = (P, Z) => 1.72 * P.F / (Z - P.cz) / 955;
// the old garages at the edge of town, dusk: two rows facing a snowy track
export function garages(q, P) {
  q.fillStyle = G(q, 0, 0, 0, P.hy + 40, [[0, '#2e2e6a'], [.55, '#c06a78'], [1, '#ffc890']]); q.fillRect(-50, -50, 1200, P.hy + 100);
  glow(q, P.vx + 160, P.hy - 30, 420, 'rgba(255,170,110,.45)'); q.fillStyle = '#ffe2b0'; q.beginPath(); q.arc(P.vx + 160, P.hy - 20, 44, 0, 7); q.fill();
  for (let i = 0; i < 9; i++) { const bx = P.vx - 600 + i * 150 + hh(i) * 40, bh = 60 + hh(i + 3) * 70; q.fillStyle = '#4a3a62'; q.fillRect(bx, P.hy - bh, 110, bh + 4); }
  q.fillStyle = G(q, 0, P.hy, 0, 1920, [[0, '#d8c8d8'], [1, '#f4ecf0']]); q.fillRect(-50, P.hy, 1200, 2000);
  quad3(q, P, [[-1.4, 0, P.cz + .5], [1.4, 0, P.cz + .5], [1.4, 0, 90], [-1.4, 0, 90]], '#c8b8c8', 0);
  for (const tx of [-.7, .7]) quad3(q, P, [[tx - .12, 0, P.cz + .5], [tx + .12, 0, P.cz + .5], [tx + .12, 0, 90], [tx - .12, 0, 90]], 'rgba(150,130,150,.6)', 0);
  const doors = ['#7a5a4a', '#5a6a7a', '#8a4a3a', '#6a6a5a', '#4a5a6a', '#7a6a4a', '#8a5a5a', '#5a5a6a'];
  for (let i = 14; i >= -3; i--) { const z0 = 2 + i * 4, z1 = z0 + 4; if (z1 < P.cz + .4) continue;
    for (const sd of [-1, 1]) { const X = sd * 3.2, a = Math.max(z0, P.cz + .4);
      quad3(q, P, [[X, 0, a], [X, 0, z1], [X, 2.6, z1], [X, 2.6, a]], sd < 0 ? '#9a8a8a' : '#a89090', 4);
      quad3(q, P, [[X, 0, Math.max(z0 + .4, a)], [X, 0, z1 - .4], [X, 2.1, z1 - .4], [X, 2.1, Math.max(z0 + .4, a)]], doors[md(i * 3 + (sd > 0 ? 1 : 0), 8)], 4);
      for (let k = 1; k < 6; k++) { const zz = z0 + .4 + k * .53; if (zz < a) continue; const p0 = pj(P, X, 0, zz), p1 = pj(P, X, 2.1, zz); if (p0 && p1) { q.strokeStyle = 'rgba(0,0,0,.18)'; q.lineWidth = Math.max(1, 3 * p0[2] / 300); q.beginPath(); q.moveTo(p0[0], p0[1]); q.lineTo(p1[0], p1[1]); q.stroke(); } }
      quad3(q, P, [[X, 2.6, a], [X, 2.6, z1], [X - sd * .3, 2.75, z1], [X - sd * .3, 2.75, a]], '#f4f0f4', 3);
      quad3(q, P, [[X, 0, a], [X, 0, z1], [X - sd * .5, 0, z1], [X - sd * .5, .35, a]], '#ffffff', 0); } }
}
// a night street: blocks with shops on both sides, sidewalks, the road, lamps
export function street(q, P, t = 0) {
  q.fillStyle = G(q, 0, 0, 0, P.hy, [[0, '#070b24'], [1, '#26285a']]); q.fillRect(-50, -50, 1200, P.hy + 60);
  q.fillStyle = G(q, 0, P.hy, 0, 1920, [[0, '#2a2a40'], [1, '#3a3a52']]); q.fillRect(-50, P.hy, 1200, 2000);
  quad3(q, P, [[-3, 0, P.cz + .3], [3, 0, P.cz + .3], [3, 0, 120], [-3, 0, 120]], '#22222e', 0);
  for (let z = -20; z < 120; z += 6) if (z + 3 > P.cz + .3) quad3(q, P, [[-.08, .01, Math.max(z, P.cz + .3)], [.08, .01, Math.max(z, P.cz + .3)], [.08, .01, z + 3], [-.08, .01, z + 3]], '#d8d8c8', 0);
  for (const sd of [-1, 1]) { quad3(q, P, [[sd * 3, .12, P.cz + .3], [sd * 3.15, .12, P.cz + .3], [sd * 3.15, .12, 120], [sd * 3, .12, 120]], '#8a8aa0', 0);
    quad3(q, P, [[sd * 3.15, .12, P.cz + .3], [sd * 6.5, .12, P.cz + .3], [sd * 6.5, .12, 120], [sd * 3.15, .12, 120]], '#5a5a74', 0);
    quad3(q, P, [[sd * 3.05, .12, P.cz + .3], [sd * 3.5, .45, P.cz + .3], [sd * 3.5, .45, 120], [sd * 3.05, .12, 120]], '#c8d0e8', 0); }
  const SH = ['ПРОДУКТЫ', 'АПТЕКА', 'ЦВЕТЫ', '24 ЧАСА', 'ОБУВЬ', 'КОФЕ'];
  for (let i = 9; i >= -2; i--) { const z0 = 3 + i * 12, z1 = z0 + 11.4; if (z1 < P.cz + .4) continue;
    for (const sd of [-1, 1]) { const X = sd * 6.5, a = Math.max(z0, P.cz + .4), fl = 5 + (i % 3);
      quad3(q, P, [[X, 0, a], [X, 0, z1], [X, fl * 3, z1], [X, fl * 3, a]], ['#34406e', '#3e3a64', '#2e3a5e'][md(i + (sd > 0), 3)], 4);
      for (let f = 1; f < fl; f++) for (let b = 0; b < 4; b++) { const za = z0 + .9 + b * 2.7, zb = za + 1.5; if (za < a) continue; const on = hh(i * 9 + f * 3 + b + (sd > 0 ? 50 : 0)) < .4;
        quad3(q, P, [[X, f * 3 + .8, za], [X, f * 3 + .8, zb], [X, f * 3 + 2.2, zb], [X, f * 3 + 2.2, za]], on ? '#ffcf7a' : '#1a2048', 0); }
      const za = Math.max(z0 + 1, a), zb = z1 - 1; if (zb > za) { quad3(q, P, [[X, .1, za], [X, .1, zb], [X, 2.4, zb], [X, 2.4, za]], '#ffe8b8', 4);
        quad3(q, P, [[X, 2.5, za], [X, 2.5, zb], [X, 3.1, zb], [X, 3.1, za]], ['#c83a4a', '#2a9a6a', '#d87a2a'][md(i + (sd > 0), 3)], 3);
        const zm = (za + zb) / 2, hw = Math.min(2.2, (zb - za) / 2 - .2), a0 = pj(P, X, 3.05, zm - hw), a1 = pj(P, X, 3.05, zm + hw), a2 = pj(P, X, 2.55, zm - hw);
        if (a0 && a1 && a2 && a0[2] > 12) { q.save(); q.transform((a1[0] - a0[0]) / 500, (a1[1] - a0[1]) / 500, (a2[0] - a0[0]) / 100, (a2[1] - a0[1]) / 100, a0[0], a0[1]); q.fillStyle = '#fff'; q.font = '900 74px Rubik'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(SH[md(i * 2 + (sd > 0), 6)], 250, 54, 470); q.restore(); }
        const pg = pj(P, X - sd * .2, 1.2, (za + zb) / 2); if (pg) glow(q, pg[0], pg[1], pg[2] * 3, 'rgba(255,210,140,.22)'); } } }
  for (let z = -22; z < 110; z += 14) for (const sd of [-1, 1]) { if (z < P.cz + .5) continue; const b = pj(P, sd * 3.3, 0, z), tp = pj(P, sd * 3.3, 5.2, z), hd = pj(P, sd * 2.6, 5.2, z); if (!b) continue;
    q.strokeStyle = OLc; q.lineWidth = Math.max(2, b[2] * .14); q.beginPath(); q.moveTo(b[0], b[1]); q.lineTo(tp[0], tp[1]); q.lineTo(hd[0], hd[1]); q.stroke();
    glow(q, hd[0], hd[1], b[2] * 3, 'rgba(255,200,120,.5)'); const g0 = pj(P, sd * 2.6, 0, z); q.fillStyle = 'rgba(255,200,120,.10)'; q.beginPath(); q.ellipse(g0[0], g0[1], b[2] * 2.4, b[2] * .5, 0, 0, 7); q.fill(); }
}
// the outside of our block, close: one window with the room behind it (fn draws what is inside, clipped to the glass)
export function facadeWindow(q, x, y, w, h, inside, night = true) {
  q.fillStyle = night ? '#3a4470' : '#cfc6b8'; q.fillRect(-100, -100, 1300, 2200); q.strokeStyle = 'rgba(0,0,0,.25)'; q.lineWidth = 6; for (let yy = y - 600; yy < 2200; yy += 520) { q.beginPath(); q.moveTo(-100, yy); q.lineTo(1300, yy); q.stroke(); } for (let xx = x - 700; xx < 1300; xx += 700) { q.beginPath(); q.moveTo(xx, -100); q.lineTo(xx, 2200); q.stroke(); }
  q.save(); q.beginPath(); q.rect(x, y, w, h); q.clip(); inside(); q.restore();
  q.save(); q.beginPath(); q.rect(x, y, w, h); q.clip(); q.strokeStyle = 'rgba(200,220,255,.16)'; q.lineWidth = 60; q.beginPath(); q.moveTo(x - 50, y + h * .6); q.lineTo(x + w * .6, y - 50); q.stroke(); q.lineWidth = 24; q.beginPath(); q.moveTo(x + w * .2, y + h + 30); q.lineTo(x + w + 30, y + h * .2); q.stroke(); q.restore();
  box(q, x - 20, y - 20, w + 40, h + 40, 'rgba(0,0,0,0)', 0, 40); q.lineWidth = 30; q.strokeStyle = '#eceae4'; q.strokeRect(x - 6, y - 6, w + 12, h + 12); q.fillStyle = '#eceae4'; q.fillRect(x + w / 2 - 14, y, 28, h);
  box(q, x - 60, y + h + 10, w + 120, 40, '#d8d4cc', 6, 6); q.fillStyle = '#f6f8fc'; q.beginPath(); q.moveTo(x - 60, y + h + 12); q.quadraticCurveTo(x + w / 2, y + h - 30, x + w + 60, y + h + 12); q.closePath(); q.fill();
}

// a car seen straight from the front (driving towards the camera); (x, y) = the middle of the ground line
export function carFront(q, x, y, s = 1, o = {}) {
  q.save(); q.translate(x, y); q.scale(s, s); const col = o.col || '#14161c';
  q.fillStyle = 'rgba(0,0,0,.35)'; q.beginPath(); q.ellipse(0, 4, 250, 26, 0, 0, 7); q.fill();
  for (const sx of [-1, 1]) box(q, sx * 200 - 30, -70, 60, 74, '#0a0a0c', 14, 6);
  q.beginPath(); q.moveTo(-230, -40); q.lineTo(-236, -130); q.quadraticCurveTo(-230, -160, -190, -166); q.lineTo(-150, -250); q.quadraticCurveTo(0, -270, 150, -250); q.lineTo(190, -166); q.quadraticCurveTo(230, -160, 236, -130); q.lineTo(230, -40); q.closePath();
  q.fillStyle = col; q.fill(); q.lineWidth = 7; q.strokeStyle = OLc; q.stroke();
  q.beginPath(); q.moveTo(-170, -172); q.lineTo(-136, -238); q.quadraticCurveTo(0, -254, 136, -238); q.lineTo(170, -172); q.closePath(); q.fillStyle = o.police ? '#1a2238' : '#06080e'; q.fill(); q.lineWidth = 5; q.stroke();
  q.strokeStyle = 'rgba(140,160,220,.25)'; q.lineWidth = 10; q.beginPath(); q.moveTo(-90, -232); q.lineTo(-120, -184); q.stroke();
  box(q, -90, -120, 180, 46, '#1a1a20', 8, 5); q.strokeStyle = 'rgba(255,255,255,.18)'; q.lineWidth = 3; for (let i = 1; i < 4; i++) { q.beginPath(); q.moveTo(-90, -120 + i * 11.5); q.lineTo(90, -120 + i * 11.5); q.stroke(); }
  box(q, -240, -62, 480, 30, o.police ? '#e8ecf4' : '#22242c', 10, 6); box(q, -50, -58, 100, 22, '#f0f0e8', 3, 3);
  const hl = o.lights ?? 1; for (const sx of [-1, 1]) { box(q, sx * 165 - 42, -128, 84, 38, hl ? '#fff6dc' : '#888', 14, 5); if (hl) glow(q, sx * 165, -110, 260, 'rgba(255,244,210,.55)'); }
  if (o.police) { q.fillStyle = '#1e3a8a'; q.fillRect(-236, -160, 472, 24); q.fillStyle = '#fff'; q.font = '900 22px Rubik'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('ПОЛИЦИЯ', 0, -148);
    const on = o.police > 0; box(q, -70, -290, 66, 30, on ? '#ff3030' : '#601010', 8, 5); box(q, 4, -290, 66, 30, on ? '#300a40' : '#2a6aff', 8, 5); glow(q, on ? -36 : 36, -275, 380, on ? 'rgba(255,40,40,.55)' : 'rgba(40,100,255,.6)'); }
  if (hl && o.beam) { q.save(); q.globalCompositeOperation = 'lighter'; q.fillStyle = 'rgba(255,240,200,.10)'; q.beginPath(); q.moveTo(-200, -100); q.lineTo(200, -100); q.lineTo(700, 300); q.lineTo(-700, 300); q.closePath(); q.fill(); q.restore(); }
  q.restore(); }
