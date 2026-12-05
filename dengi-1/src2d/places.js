// «Лёгкие деньги» — 2D illustrated backgrounds (flat colour, soft gradients, light pools). Each draws a full 1080×1920 frame in world units; the caller sets the camera transform.
const OLc = '#2a1c22';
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
export function kitchenTable(q) {   // drawn in front of the people sitting at it
  box(q, 470, 1300, 26, 300, '#8a6a4a', 4, 6); box(q, 1104, 1300, 26, 300, '#8a6a4a', 4, 6);
  q.beginPath(); q.moveTo(430, 1280); q.lineTo(1170, 1280); q.lineTo(1180, 1500); for (let i = 0; i <= 8; i++) q.lineTo(1180 - i * 94.4, 1500 + (i % 2 ? 14 : 0)); q.closePath(); q.fillStyle = '#c86a5a'; q.fill(); q.lineWidth = 7; q.strokeStyle = OLc; q.stroke();
  q.strokeStyle = 'rgba(255,255,255,.35)'; q.lineWidth = 6; for (let x = 470; x < 1170; x += 70) { q.beginPath(); q.moveTo(x, 1286); q.lineTo(x + (x - 800) * .02, 1496); q.stroke(); } for (let y = 1330; y < 1500; y += 60) { q.beginPath(); q.moveTo(434, y); q.lineTo(1174, y); q.stroke(); }
  box(q, 440, 1260, 720, 40, '#e8e0d0', 8, 7);
  for (let i = 0; i < 7; i++) { q.save(); q.translate(620 + hh(i) * 260, 1250 + hh(i + 3) * 8); q.rotate((hh(i + 5) - .5) * .8); box(q, -44, -14, 88, 28, i % 2 ? '#7ac08a' : '#e89aa8', 3, 4); q.restore(); }
  box(q, 960, 1220, 50, 44, '#f4f4f4', 8, 5); box(q, 860, 1244, 70, 14, '#ffffff', 2, 3);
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
  q.beginPath(); q.moveTo(-280, -40); q.quadraticCurveTo(-290, -120, -230, -130); q.lineTo(-150, -140); q.quadraticCurveTo(-110, -240, -40, -246); q.lineTo(120, -246); q.quadraticCurveTo(180, -240, 210, -150); q.lineTo(260, -140); q.quadraticCurveTo(300, -120, 290, -40); q.closePath(); q.fillStyle = '#14161c'; q.fill(); q.lineWidth = 7; q.strokeStyle = OLc; q.stroke();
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
