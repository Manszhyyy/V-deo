// ---------------------------------------------------------------- «Лёгкие деньги» · серия 1 — all first person: real photos (Unsplash licence, see CREDITS) with
// handheld camera, grain and a cold grade; the phone screens (chats, camera, lock screen) are drawn in code. No corner frames, no HUD.
const PHN = ['bed', 'students', 'sneaker', 'block', 'kitchen', 'garages', 'palm', 'street', 'yard', 'car', 'tower', 'road', 'police', 'window'], PHO = {};
await Promise.all(PHN.map(n => new Promise(r => { const i = new Image(); i.onload = () => { PHO[n] = i; r(); }; i.onerror = () => r(); i.src = 'img/' + n + '.jpg'; })));
try { await document.fonts.load('500 40px Inter'); await document.fonts.load('600 40px Inter'); await document.fonts.load('200 40px Inter'); } catch (e) {}
const UI = 'Inter, Rubik, sans-serif';
function ui(txt, x, y, sz, col, wt = 500, al = 'left', ls = 0) { g.save(); g.font = `${wt} ${sz}px ${UI}`; g.textAlign = al; g.textBaseline = 'middle'; g.letterSpacing = ls + 'px'; g.fillStyle = col; g.fillText(txt, x, y); g.restore(); }
function rrf(x, y, w, h, r, col) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = col; g.fill(); }
// a photo, cover-fitted, zoom k around the focus (fx, fy) in 0..1 image units; returns a mapper from image units to the screen
function photo(n, k = 1.06, fx = .5, fy = .5, filt = '') {
  const im = PHO[n]; if (!im) { g.fillStyle = '#15171c'; g.fillRect(0, 0, W, H); return (u, v) => [u * W, v * H, 1]; }
  const sc = Math.max(W / im.width, H / im.height) * k, dw = im.width * sc, dh = im.height * sc, x = clamp(W / 2 - fx * dw, W - dw, 0), y = clamp(H / 2 - fy * dh, H - dh, 0);
  g.save(); if (filt) g.filter = filt; g.drawImage(im, x, y, dw, dh); g.restore(); return (u, v) => [x + u * dw, y + v * dh, sc * im.width / 1200];
}
function handheld(t, a = 1) { g.translate(W / 2, H / 2); g.rotate((Math.sin(t * 1.3) * .5 + Math.sin(t * 3.1) * .2) * .006 * a); g.translate(-W / 2 + (Math.sin(t * 1.7) * 8 + Math.sin(t * 4.3) * 2) * a, -H / 2 + (Math.cos(t * 1.5) * 8 + Math.sin(t * 3.7) * 2) * a); }
function walking(t, a = 1) { g.translate(Math.sin(t * 4.4) * 9 * a, Math.abs(Math.sin(t * 4.4)) * -16 * a); g.translate(W / 2, H / 2); g.rotate(Math.sin(t * 4.4) * .008 * a); g.translate(-W / 2, -H / 2); }
const GRN = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), d = x.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = hash(i * 1.618) * 255; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; } x.putImageData(d, 0, 0); return c; })();
function grain(t, a = .1) { const f = Math.floor(t * 24); g.save(); g.globalAlpha = a; g.globalCompositeOperation = 'overlay'; g.translate(-hash(f) * 256, -hash(f + 7) * 256); g.fillStyle = g.createPattern(GRN, 'repeat'); g.fillRect(0, 0, W + 256, H + 256); g.restore(); }
function look(col = 'rgba(30,60,90,.35)', v = .55) { g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = col; g.fillRect(0, 0, W, H); g.restore(); vignette(v); }
function flash(a, col = '255,255,255') { if (a > 0) { g.fillStyle = `rgba(${col},${a})`; g.fillRect(0, 0, W, H); } }
// ---- the little red «закладка» on a photo: red tape, a highlight, a soft contact shadow
function packet(x, y, s, rot = 0, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.save(); g.scale(s, s * .35); g.globalAlpha = a * .45; const sh = g.createRadialGradient(0, 70, 0, 0, 70, 60); sh.addColorStop(0, 'rgba(0,0,0,.8)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = sh; g.fillRect(-70, 0, 140, 140); g.restore();
  g.rotate(rot); g.scale(s, s); g.filter = 'blur(.6px)'; const gr = g.createLinearGradient(0, -22, 0, 22); gr.addColorStop(0, '#f0393f'); gr.addColorStop(.6, '#c0141c'); gr.addColorStop(1, '#7a0a10'); g.beginPath(); g.roundRect(-36, -22, 72, 44, 14); g.fillStyle = gr; g.fill();
  g.strokeStyle = 'rgba(90,0,6,.7)'; g.lineWidth = 4; for (const k of [-8, 8]) { g.beginPath(); g.moveTo(-34, k - 4); g.quadraticCurveTo(0, k + 3, 34, k - 6); g.stroke(); } g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(-12, -11, 14, 4, -.15, 0, TAU); g.fill(); g.filter = 'none'; g.restore(); }
// ---- phone screens, full frame (like a screen recording)
function statusBar(time = '23:47', col = '#fff') { ui(time, 80, 62, 34, col, 600); g.fillStyle = col; for (let i = 0; i < 4; i++) g.fillRect(842 + i * 15, 70 - i * 7, 10, 10 + i * 7); g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); g.roundRect(918, 48, 58, 28, 8); g.stroke(); g.fillRect(923, 53, 34, 18); g.fillRect(978, 56, 5, 12); }
function avatar(x, y, r, kind) { g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); if (kind === 'cat') { g.fillStyle = '#2a2d33'; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.fillStyle = '#050506'; g.beginPath(); g.ellipse(x, y + r * .25, r * .62, r * .55, 0, 0, TAU); g.fill();
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x + s * r * .58, y + r * .05); g.lineTo(x + s * r * .5, y - r * .62); g.lineTo(x + s * r * .12, y - r * .22); g.fill(); } for (const s of [-1, 1]) { g.fillStyle = '#e8c23a'; g.beginPath(); g.ellipse(x + s * r * .24, y + r * .12, r * .13, r * .09, 0, 0, TAU); g.fill(); g.fillStyle = '#000'; g.fillRect(x + s * r * .24 - r * .025, y + r * .04, r * .05, r * .16); g.fillStyle = '#050506'; } }
  else { g.fillStyle = '#5b6b7c'; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.fillStyle = '#c8d2dc'; g.beginPath(); g.arc(x, y - r * .18, r * .34, 0, TAU); g.fill(); g.beginPath(); g.ellipse(x, y + r * .72, r * .62, r * .5, 0, 0, TAU); g.fill(); } g.restore(); }
function chatHead(name, sub, kind) { g.fillStyle = '#0d141c'; g.fillRect(0, 0, W, H); const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#101a24'); bg.addColorStop(1, '#0a1016'); g.fillStyle = bg; g.fillRect(0, 210, W, H);
  g.fillStyle = '#17212b'; g.fillRect(0, 0, W, 210); statusBar(); g.strokeStyle = '#6ab3f3'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(66, 122); g.lineTo(46, 146); g.lineTo(66, 170); g.stroke();
  avatar(160, 146, 44, kind); ui(name, 228, 128, 38, '#fff', 600); ui(sub, 228, 170, 28, '#7d8fa3', 500); }
function inputBar(typed) { g.fillStyle = '#17212b'; g.fillRect(0, H - 170, W, 170); rrf(110, H - 140, 760, 86, 43, '#0f1820'); ui(typed || 'Сообщение', 150, H - 97, 34, typed ? '#fff' : '#61707f', 500);
  g.strokeStyle = '#7d8fa3'; g.lineWidth = 5; g.beginPath(); g.arc(60, H - 97, 18, .6, TAU - .6); g.stroke(); g.fillStyle = '#5aa0e6'; g.beginPath(); g.arc(970, H - 97, 44, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.roundRect(960, H - 122, 20, 36, 10); g.stroke(); g.beginPath(); g.arc(970, H - 98, 20, .2, Math.PI - .2); g.stroke(); }
const BUB_IN = '#1f2c3a', BUB_ME = '#2c5f4d';
function bubble(y, m, a) {   // m = { me, text ('\n' = new line), time, img: (x, y, w, h) => void, ih }
  g.font = `500 38px ${UI}`; const ls = m.text ? m.text.split('\n') : [], tw = Math.max(0, ...ls.map(s => g.measureText(s).width)), iw = m.img ? 520 : 0, ih = m.img ? (m.ih || 600) : 0;
  const w = Math.max(tw + 70, iw + 20, 220), h = (m.img ? ih + 20 : 0) + ls.length * 52 + (ls.length ? 64 : 34), x = m.me ? W - 36 - w : 36; if (a <= 0) return h;
  g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 30); rrf(x, y, w, h, 30, m.me ? BUB_ME : BUB_IN);
  if (m.img) { g.save(); g.beginPath(); g.roundRect(x + 10, y + 10, w - 20, ih, 22); g.clip(); m.img(x + 10, y + 10, w - 20, ih); g.restore(); }
  ls.forEach((s, i) => ui(s, x + 34, y + (m.img ? ih + 20 : 0) + 46 + i * 52, 38, '#fff', 500)); ui((m.time || '23:47') + (m.me ? '  ✓✓' : ''), x + w - 26, y + h - 26, 24, m.me ? '#8fd4b4' : '#7d8fa3', 500, 'right'); g.restore(); return h; }
function typing(y, t) { rrf(36, y, 150, 80, 30, BUB_IN); for (let i = 0; i < 3; i++) { g.fillStyle = `rgba(160,180,200,${.35 + .6 * Math.max(0, Math.sin(t * 7 - i * .9))})`; g.beginPath(); g.arc(80 + i * 32, y + 40, 9, 0, TAU); g.fill(); } }
function chat(dt, t, name, sub, kind, msgs, typed, k = 1) {   // msgs: [appearTime, message]; a typing bubble shows 0.7 s before each incoming one
  g.save(); g.translate(W / 2, H / 2); g.scale(k, k); g.translate(-W / 2, -H / 2); chatHead(name, sub, kind); let y = 250;
  for (const [at, m] of msgs) { const a = eo(seg(dt, at, at + .25)); if (a > 0) y += bubble(y, m, a) + 20; else if (!m.me && dt > at - .7) { typing(y, t); break; } else break; }
  inputBar(typed); g.restore(); glare(); }
function glare() { g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, 'rgba(255,255,255,.05)'); gr.addColorStop(.4, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); }
// ---- the made-up passport (data page) and the selfie with it; the face is censored with a mosaic, documentary style
function mosaic(x, y, w, h, draw, cell = 26, ctx = g) { const c = document.createElement('canvas'), cw = Math.max(2, Math.round(w / cell)), ch = Math.max(2, Math.round(h / cell)); c.width = cw; c.height = ch; const q = c.getContext('2d'); q.scale(cw / w, ch / h); q.translate(-x, -y); draw(q); ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(c, x, y, w, h); ctx.restore(); }
function faceShape(q, cx, cy, s) {   // a hooded teenager's head in the dark room, only lit by the screen (it is always shown blurred or as a mosaic)
  q.fillStyle = '#20242c'; q.beginPath(); q.ellipse(cx, cy + 20 * s, 190 * s, 230 * s, 0, 0, TAU); q.fill(); const sk = q.createRadialGradient(cx - 20 * s, cy, 10 * s, cx, cy + 20 * s, 170 * s); sk.addColorStop(0, '#d9b39a'); sk.addColorStop(1, '#6a4c40');
  q.fillStyle = sk; q.beginPath(); q.ellipse(cx, cy + 30 * s, 118 * s, 156 * s, 0, 0, TAU); q.fill(); q.fillStyle = '#16120f'; q.beginPath(); q.ellipse(cx, cy - 90 * s, 128 * s, 70 * s, 0, 0, TAU); q.fill();
  q.fillStyle = '#3a2a24'; for (const sx of [-1, 1]) { q.beginPath(); q.ellipse(cx + sx * 44 * s, cy + 12 * s, 22 * s, 11 * s, 0, 0, TAU); q.fill(); } q.fillStyle = '#7a4a40'; q.beginPath(); q.ellipse(cx, cy + 104 * s, 34 * s, 10 * s, 0, 0, TAU); q.fill(); }
function passportPage(q, x, y, w, rot, censor = 1) {   // w = width of the data page; fictional data only
  const h = w * .7; q.save(); q.translate(x, y); q.rotate(rot); q.save(); q.shadowColor = 'rgba(0,0,0,.55)'; q.shadowBlur = 30; q.shadowOffsetY = 12; q.fillStyle = '#e9e3d2'; q.beginPath(); q.roundRect(-w / 2, -h / 2, w, h, w * .03); q.fill(); q.restore();
  const pg = q.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); pg.addColorStop(0, '#efe9da'); pg.addColorStop(.5, '#e2ecf0'); pg.addColorStop(1, '#ebe2d8'); q.fillStyle = pg; q.beginPath(); q.roundRect(-w / 2, -h / 2, w, h, w * .03); q.fill();
  q.save(); q.beginPath(); q.roundRect(-w / 2, -h / 2, w, h, w * .03); q.clip(); q.strokeStyle = 'rgba(90,130,170,.18)'; q.lineWidth = 1.5; for (let i = 0; i < 26; i++) { q.beginPath(); for (let k = 0; k <= 40; k++) { const px = -w / 2 + k * w / 40, py = -h / 2 + i * h / 24 + Math.sin(k * .5 + i * .7) * h * .02; k ? q.lineTo(px, py) : q.moveTo(px, py); } q.stroke(); }
  q.fillStyle = '#2b4f7a'; q.fillRect(-w / 2, -h / 2, w, h * .14); q.restore(); q.fillStyle = '#fff'; q.font = `700 ${w * .05}px ${UI}`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('ПАСПОРТ  ·  PASSPORT', 0, -h / 2 + h * .07);
  const fx = -w / 2 + w * .05, fy = -h / 2 + h * .2, fw = w * .27, fh = h * .5; q.fillStyle = '#c9d3da'; q.fillRect(fx, fy, fw, fh);
  if (censor) { const c = document.createElement('canvas'); c.width = 7; c.height = 9; const p = c.getContext('2d'); p.scale(7 / fw, 9 / fh); faceShape(p, fw / 2, fh * .45, fw / 420); q.save(); q.imageSmoothingEnabled = false; q.drawImage(c, fx, fy, fw, fh); q.restore(); }
  q.textAlign = 'left'; const tx = -w / 2 + w * .37, L1 = (lab, val, yy, sz = .062) => { q.fillStyle = '#6f7a86'; q.font = `600 ${w * .028}px ${UI}`; q.fillText(lab, tx, yy); q.fillStyle = '#1b222c'; q.font = `700 ${w * sz}px ${UI}`; q.fillText(val, tx, yy + w * .05); };
  L1('ФАМИЛИЯ / SURNAME', 'ТЕМИРОВ', -h / 2 + h * .24); L1('ИМЯ / NAME', 'АРМАН', -h / 2 + h * .42); L1('ДАТА РОЖДЕНИЯ', '12.03.2010', -h / 2 + h * .6, .05);
  q.fillStyle = '#5c5a52'; q.font = `500 ${w * .032}px monospace`; q.fillText('P<TEMIROV<<ARMAN<<<<<<<<<<<<<<<<<', -w / 2 + w * .05, h / 2 - h * .14); q.fillText('A00000000<0<<<1003120M<<<<<<<<<<', -w / 2 + w * .05, h / 2 - h * .06);
  const hl = q.createLinearGradient(-w / 2, 0, w / 2, 0); hl.addColorStop(.3, 'rgba(255,255,255,0)'); hl.addColorStop(.5, 'rgba(200,255,240,.22)'); hl.addColorStop(.7, 'rgba(255,255,255,0)'); q.fillStyle = hl; q.beginPath(); q.roundRect(-w / 2, -h / 2, w, h, w * .03); q.fill(); q.restore(); }
function selfieView(q, x, y, w, h) {   // what the front camera sees: the dark room behind, me in a hood (mosaic face), the passport held up next to my face
  q.save(); q.beginPath(); q.rect(x, y, w, h); q.clip(); const im = PHO.bed; if (im) { q.filter = 'blur(14px) brightness(.55)'; const sc = Math.max(w / im.width, h / im.height) * 1.1; q.drawImage(im, x + w / 2 - im.width * sc / 2, y + h / 2 - im.height * sc / 2, im.width * sc, im.height * sc); q.filter = 'none'; } else { q.fillStyle = '#14161c'; q.fillRect(x, y, w, h); }
  const s = w / 1080; q.fillStyle = '#23262e'; q.beginPath(); q.ellipse(x + w * .42, y + h * 1.02, 470 * s, 420 * s, 0, 0, TAU); q.fill();   // the hoodie shoulders
  q.save(); q.filter = `blur(${5 * s}px)`; faceShape(q, x + w * .4, y + h * .42, 1.25 * s); q.restore();
  mosaic(x + w * .4 - 190 * s, y + h * .42 - 210 * s, 380 * s, 440 * s, p => faceShape(p, x + w * .4, y + h * .42, 1.25 * s), 34 * s, q);
  const gl = q.createRadialGradient(x + w * .5, y + h * .3, 0, x + w * .5, y + h * .3, w * .9); gl.addColorStop(0, 'rgba(140,190,255,.18)'); gl.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = gl; q.fillRect(x, y, w, h);
  passportPage(q, x + w * .7, y + h * .66, w * .56, -.12);
  q.fillStyle = '#c99a7c'; q.save(); q.filter = `blur(${1.5 * s}px)`; q.translate(x + w * .47, y + h * .74); q.rotate(-.5); q.beginPath(); q.roundRect(-40 * s, -95 * s, 80 * s, 190 * s, 40 * s); q.fill(); q.restore(); q.restore(); }
let SELF = null; function selfieImg() { if (!SELF) { SELF = document.createElement('canvas'); SELF.width = 540; SELF.height = 720; selfieView(SELF.getContext('2d'), 0, 0, 540, 720); } return SELF; }
const selfieMsg = (x, y, w, h) => g.drawImage(selfieImg(), x, y, w, h);
// ---- the phone camera: viewfinder + controls
function cameraUI(t, shut, mode = 'ФОТО', thumb) { g.fillStyle = 'rgba(0,0,0,.92)'; g.fillRect(0, 0, W, 190); g.fillRect(0, H - 400, W, 400); statusBar('23:52');
  g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.moveTo(84, 130); g.lineTo(70, 156); g.lineTo(90, 156); g.lineTo(76, 182); g.stroke();
  ui('ВИДЕО', W / 2 - 150, H - 340, 30, '#bbb', 600, 'center', 2); ui(mode, W / 2, H - 340, 30, '#ffd23a', 700, 'center', 2); ui('ПОРТРЕТ', W / 2 + 170, H - 340, 30, '#bbb', 600, 'center', 2);
  const pr = 1 - .12 * shut; g.strokeStyle = '#fff'; g.lineWidth = 8; g.beginPath(); g.arc(W / 2, H - 190, 74, 0, TAU); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(W / 2, H - 190, 60 * pr, 0, TAU); g.fill();
  rrf(120, H - 240, 100, 100, 18, '#333'); if (thumb) { g.save(); g.beginPath(); g.roundRect(120, H - 240, 100, 100, 18); g.clip(); thumb(120, H - 240, 100, 100); g.restore(); }
  g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.arc(W - 170, H - 190, 50, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.arc(W - 170, H - 190, 22, .3, Math.PI * 1.6); g.stroke(); }
function focusBox(x, y, r, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.strokeStyle = '#ffd23a'; g.lineWidth = 4; g.strokeRect(x - r, y - r, 2 * r, 2 * r); for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) { g.beginPath(); g.moveTo(x + dx * r, y + dy * r); g.lineTo(x + dx * (r + 16), y + dy * (r + 16)); g.stroke(); } g.restore(); }
// ---- titles
function lowerThird(a, l1, l2) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = '#e8443c'; g.fillRect(90, 330, 8, 120); ui(l1, 124, 364, 56, '#fff', 700); ui(l2, 124, 424, 34, 'rgba(255,255,255,.75)', 500); g.restore(); }
function bigText(txt, y, sz, col, a, glitch) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `900 ${sz}px Rubik`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.letterSpacing = '4px'; const dx = glitch ? (hash(Math.floor(glitch * 20)) - .5) * 18 : 0;
  g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 30; g.fillStyle = col; g.fillText(txt, W / 2 - 40 + dx, y); if (glitch && dx) { g.globalAlpha = a * .5; g.fillStyle = '#00e0ff'; g.fillText(txt, W / 2 - 46 + dx, y); } g.restore(); }
function stamp(txt, x, y, col, a, sz = 64) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(-.06); g.scale(1.5 - .5 * a, 1.5 - .5 * a); g.font = `900 ${sz}px Rubik`; g.letterSpacing = '6px'; const w = g.measureText(txt).width + 60;
  g.strokeStyle = col; g.lineWidth = 8; g.strokeRect(-w / 2, -sz * .75, w, sz * 1.5); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 0, 4); g.restore(); }
function notif(y, app, title, body, a, icon = '#5aa0e6') { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * -80); rrf(40, y, W - 80, 170, 40, 'rgba(36,38,46,.86)'); rrf(72, y + 36, 64, 64, 16, icon);
  ui(app, 160, y + 50, 28, '#aab', 500); ui('сейчас', W - 80, y + 50, 26, '#889', 500, 'right'); ui(title, 160, y + 92, 34, '#fff', 600); ui(body, 160, y + 134, 32, '#dde', 500); g.restore(); }
// ---------------------------------------------------------------- shots
function scene(t) {
  const s = shotAt(t), u = clamp(seg(t, b0(s), b1(s)), 0, 1), dt = t - b0(s); g.save();
  switch (s) {
    case 'intro': { handheld(t, .6); photo('bed', lerp(1.08, 1.2, u), .62, .55, 'brightness(.8) saturate(.85)'); look('rgba(20,50,90,.4)', .7);
      lowerThird(ss(seg(dt, .3, .7)) * (1 - ss(seg(dt, 2.8, 3.1))), 'Арман, 16 лет', 'Астана');
      bigText('ЛЁГКИЕ', 820, 150, '#fff', ss(seg(dt, 3.0, 3.3))); bigText('ДЕНЬГИ', 980, 150, '#3aff8a', ss(seg(dt, 3.2, 3.5)), dt % .8 < .12 ? dt : 0); break; }
    case 'shoes': { if (dt < 1.8) { handheld(t, .8); photo('students', lerp(1.0, 1.05, dt / 1.8), lerp(.42, .55, dt / 1.8), .6, 'saturate(.9)'); look('rgba(40,60,80,.3)', .5); }
      else { const k = ss(seg(dt, 1.8, 2.4)); handheld(t, .5); const m = photo('sneaker', lerp(1.25, 1.06, k), .45, .4, 'saturate(.85) brightness(.95)'); tape(m); look('rgba(40,40,60,.3)', .55); } break; }
    case 'mom': { if (dt < 1.9) { handheld(t, .5); photo('block', lerp(1.1, 1.35, dt / 1.9), .6, .45, 'saturate(.9)'); look('rgba(10,30,70,.4)', .6); }
      else { handheld(t, .5); photo('kitchen', lerp(1.06, 1.16, seg(dt, 1.9, 4)), .5, .55, 'saturate(.8) brightness(.9)'); look('rgba(60,40,20,.25)', .6); } break; }
    case 'offer': chat(dt, t, '+7 7•• ••• •• 18', 'не в контактах', 'num', [[.3, { text: 'Привет 👋' }], [2.1, { text: 'Есть лёгкая работа.\nКурьер.' }], [3.6, { text: 'От 50 000 ₸ в день 💸' }]], '', lerp(1, 1.03, u)); break;
    case 'think': { handheld(t, .4); photo('window', lerp(1.08, 1.18, u), .45, .5, 'brightness(.6) saturate(.8)'); g.fillStyle = 'rgba(20,60,140,.25)'; g.fillRect(0, 0, W, H); glowAt(540, 1500, 700, 'rgba(110,180,255,.35)'); look('rgba(20,40,90,.4)', .8);
      const k = ss(seg(dt, .3, .8)); bigText('50 000 ₸', 640, 170, '#3aff8a', k); if (k > 0) ui('в день', W / 2 - 40, 760, 46, `rgba(255,255,255,${.8 * k})`, 600, 'center');
      stamp('ЗАКЛАДКИ', W / 2 - 40, 960, '#ff3b3b', ss(seg(dt, 1.3, 1.6)), 80); break; }
    case 'curator': chat(dt, t, 'Куратор', 'был(а) недавно', 'cat', [[.2, { me: 1, text: 'Здравствуйте, я по работе' }], [1.3, { text: 'Привет. Имена нам не нужны.' }], [2.4, { text: 'Делай, что скажу —\nи будешь при деньгах.' }]], '', lerp(1, 1.03, u)); break;
    case 'passport': { if (dt < 1.7) chat(dt + 3, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Делай, что скажу —\nи будешь при деньгах.' }], [3.2, { text: 'Для начала — селфи\nс паспортом в руке.' }], [3.9, { text: 'Для безопасности.' }]], '');
      else if (dt < 4.2) { const d = dt - 1.7, sh = ss(seg(d, 1.5, 1.6)) * (1 - ss(seg(d, 1.6, 1.9))); g.save(); handheld(t, .7); selfieView(g, -20, 150, W + 40, H - 520); g.restore(); cameraUI(t, sh, 'ФОТО', d > 1.7 ? selfieMsg : null); flash(sh * .95); }
      else chat(dt - 4.2 + 5, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Для начала — селфи\nс паспортом в руке.' }], [0, { text: 'Для безопасности.' }], [5.1, { me: 1, img: selfieMsg, ih: 640 }]], ''); break; }
    case 'mistake': { const k = ss(seg(dt, 0, .5)); chat(9, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Для безопасности.' }], [0, { me: 1, img: selfieMsg, ih: 640, time: '23:53' }], [0, { text: 'Принято 👍' }]], '', lerp(1, 1.12, k));
      g.fillStyle = `rgba(90,0,0,${.5 * ss(seg(dt, .5, .9))})`; g.fillRect(0, 0, W, H); bigText('ОШИБКА №1', 1000, 130, '#ff3a3a', ss(seg(dt, .6, .9)), dt % .6 < .1 ? dt : 0); break; }
    case 'garages': { walking(t, .9); const m = photo('garages', lerp(1.12, 1.45, u), .47, .62, 'saturate(.85) brightness(.92)'); const [px, py] = m(.4, .74); packet(px, py, lerp(.45, .65, u), .2); glowAt(px, py, 70, `rgba(255,40,40,${.25 + .15 * Math.sin(t * 5)})`);
      look('rgba(30,50,80,.35)', .6); g.restore(); g.save(); notif(220, 'Сообщения · Куратор', 'Куратор', 'Гаражи за школой. Третий ряд.', ss(seg(dt, .3, .6)) * (1 - ss(seg(dt, 3.0, 3.4))), '#2a2d33'); break; }
    case 'bundle': { const sh = Math.sin(t * 43) * 7, sv = Math.cos(t * 37) * 5; g.translate(sh, sv); const m = photo('palm', lerp(1.15, 1.3, u), .52, .62, 'saturate(.75) brightness(.85) hue-rotate(-8deg)'); const [px, py, sc] = m(.52, .7);
      packet(px, py, 1.5, -.15); look('rgba(30,40,60,.4)', .75); g.restore(); g.save(); g.fillStyle = 'rgba(0,0,0,.2)'; for (let i = 0; i < 3; i++) g.fillRect(0, (t * 900 + i * 640) % H, W, 5); break; }
    case 'paranoia': {
      if (dt < 3.1) { walking(t, .8); photo('street', lerp(1.1, 1.25, dt / 3.1), .5, .5, 'saturate(.8)'); const p = .5 + .5 * Math.sin(t * 8); g.fillStyle = `rgba(150,0,0,${.1 + .1 * p})`; g.fillRect(0, 0, W, H); look('rgba(60,20,20,.35)', .9); }
      else if (dt < 4.4) { const d = dt - 3.1; walking(t, 1 - ss(seg(d, .9, 1.3))); photo('yard', lerp(1.08, 1.6, ss(seg(d, 0, 1.3))), lerp(.5, .32, ss(seg(d, 0, 1.3))), lerp(.55, .82, ss(seg(d, .2, 1.3))), 'saturate(.85)'); look('rgba(30,50,80,.35)', .6); }
      else if (dt < 5.0) { const d = dt - 4.4; handheld(t, .9); g.translate(0, -60 * ss(seg(d, 0, .3))); const m = photo('yard', lerp(1.6, 2.6, ss(seg(d, 0, .35))), lerp(.32, .31, ss(seg(d, 0, .35))), lerp(.82, .86, ss(seg(d, 0, .35))), 'saturate(.85)'); const [px, py] = m(.322, .885), drop = eo(seg(d, .2, .42));   // I squat by the birch and put it down in the snow
        packet(px, py - (1 - drop) * 140, .85, .2, seg(d, .15, .25)); look('rgba(30,50,80,.35)', .65); }
      else { const d = dt - 5.0, sh = ss(seg(d, .9, 1.0)) * (1 - ss(seg(d, 1.0, 1.3))); const view = () => { const m = photo('yard', 2.6, .31, .86, 'saturate(.85)'); const [a, b] = m(.322, .885); packet(a, b, .85, .2); return [a, b]; };
        g.save(); handheld(t, .5); g.translate(0, -260); const [px, py] = view(); g.restore();
        focusBox(px, py - 260, lerp(150, 100, ss(seg(d, .2, .5))), seg(d, .15, .3)); cameraUI(t, sh, 'ФОТО', d > 1.1 ? (x, y, w, h) => { g.save(); g.translate(x, y); g.scale(w / W, h / H); g.translate(0, -260); view(); g.restore(); } : null); flash(sh * .9); }
      break; }
    case 'paid': { photo('tower', 1.1, .5, .4, 'blur(10px) brightness(.5) saturate(.7)'); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(0, 0, W, H); statusBar('21:14');
      ui('пятница, 5 декабря', W / 2, 330, 38, 'rgba(255,255,255,.85)', 500, 'center'); ui('21:14', W / 2, 480, 220, '#fff', 200, 'center');
      const k = eo(seg(dt, .3, .65)); notif(700, 'Банк', 'Пополнение карты', '+50 000 ₸  ·  от: неизвестно', k, '#1f9a5a'); glowAt(W / 2, 790, 500, `rgba(60,255,140,${.18 * k})`); glare(); break; }
    case 'easy': chat(dt, t, 'Куратор', 'в сети', 'cat', [[.2, { text: 'Видишь? 😉' }], [.8, { text: 'Лёгкие деньги.' }], [2.2, { text: 'Завтра — 10 адресов.' }]], '', lerp(1, 1.03, u)); break;
    case 'threat': { const typed = dt < 2.0 ? 'Я больше не буду'.slice(0, Math.floor(clamp((dt - .3) * 9, 0, 16))) : '', shake = dt > 2.4 ? Math.sin(t * 30) * 4 : 0; g.translate(shake, 0);
      chat(dt + 10, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Завтра — 10 адресов.' }], [12.4, { text: '', img: selfieMsg, ih: 560 }], [14.2, { text: 'Мкр. Самал, д. 7, подъезд 2, кв. 34.\nМама дома? 🙂' }]], typed);
      if (dt > 2.4) { g.fillStyle = `rgba(120,0,0,${.18 + .08 * Math.sin(t * 8)})`; g.fillRect(0, 0, W, H); } break; }
    case 'noway': { handheld(t, .4); photo('tower', lerp(1.1, 1.22, u), .5, .35, 'brightness(.5) saturate(.4)'); g.fillStyle = 'rgba(60,0,0,.45)'; g.fillRect(0, 0, W, H); look('rgba(80,0,0,.4)', .9);
      avatar(W / 2 - 40, 560, 130, 'cat'); bigText('ТЕПЕРЬ ТЫ С НАМИ.', 860, 78, '#fff', ss(seg(dt, .1, .4))); bigText('УЙТИ НЕЛЬЗЯ.', 980, 100, '#ff3a3a', ss(seg(dt, .7, 1.0)), dt % .7 < .1 ? dt : 0); break; }
    case 'window': { handheld(t, .6); photo('car', lerp(1.1, 1.3, ss(seg(dt, .6, 3.2))), .5, .55, 'saturate(.75) brightness(.9)'); look('rgba(20,40,70,.4)', .7);
      const op = ss(seg(dt, .1, .9)); g.save(); g.filter = 'blur(6px)'; for (const sd of [-1, 1]) { const cw = lerp(560, 150, op), x0 = sd < 0 ? 0 : W - cw; const gr = g.createLinearGradient(x0, 0, x0 + cw, 0); const c1 = 'rgba(40,44,60,.97)', c2 = 'rgba(70,76,96,.95)';
        gr.addColorStop(0, sd < 0 ? c1 : c2); gr.addColorStop(1, sd < 0 ? c2 : c1); g.fillStyle = gr; g.fillRect(x0 - 20, -20, cw + 20, H + 40); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 6; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(x0 + i * cw / 5, 0); g.lineTo(x0 + i * cw / 5, H); g.stroke(); } } g.restore(); break; }
    case 'choice': { g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H); break; }
  }
  g.restore(); if (s !== 'choice') grain(t, .12);
}
function tape(m) {   // grey duct tape wrapped twice round the toe of my worn sneaker (screen points of the final framing, mapped through the photo so they follow the zoom)
  const Q = (X, Y) => m((X + 147) / 1526, Y / 2035), k = m(1, 0)[2] / m(1, 0)[2];
  for (const [L, C, Rr, th, sd] of [[[24, 430], [470, 286], [926, 392], 128, 1], [[36, 566], [490, 452], [906, 528], 116, 2]]) {
    const [lx, ly] = Q(...L), [cx, cy] = Q(...C), [rx, ry] = Q(...Rr), [lx2, ly2] = Q(L[0], L[1] + th), [cx2, cy2] = Q(C[0], C[1] + th), [rx2, ry2] = Q(Rr[0], Rr[1] + th);
    const path = () => { g.beginPath(); g.moveTo(lx, ly); g.quadraticCurveTo(cx, cy, rx, ry); for (let i = 1; i <= 6; i++) g.lineTo(rx + (hash(i * 3 + sd) - .5) * 14, ry + (ry2 - ry) * i / 6); g.quadraticCurveTo(cx2, cy2, lx2, ly2); for (let i = 5; i >= 1; i--) g.lineTo(lx + (hash(i * 7 + sd) - .5) * 14, ly + (ly2 - ly) * i / 6); g.closePath(); };
    g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 14; g.shadowOffsetY = 6; path(); const gr = g.createLinearGradient(lx, 0, rx, 0); gr.addColorStop(0, '#55595e'); gr.addColorStop(.18, '#8f9499'); gr.addColorStop(.5, '#b4b8bc'); gr.addColorStop(.82, '#8f9499'); gr.addColorStop(1, '#4e5257'); g.fillStyle = gr; g.fill(); g.restore();
    g.save(); path(); g.clip(); g.globalAlpha = .22; g.strokeStyle = 'rgba(60,62,66,.5)'; g.lineWidth = 1; for (let k = 0; k < 18; k++) { const f = k / 18; g.beginPath(); g.moveTo(lerp(lx, lx2, f), lerp(ly, ly2, f)); g.quadraticCurveTo(lerp(cx, cx2, f), lerp(cy, cy2, f), lerp(rx, rx2, f), lerp(ry, ry2, f)); g.stroke(); }   // the cloth weave
    g.globalAlpha = 1; g.strokeStyle = 'rgba(40,40,44,.16)'; g.lineWidth = 5; for (let i = 0; i < 3; i++) { const f = .12 + .76 * hash(i * 11 + sd), x0 = lerp(lx, rx, f), y0 = lerp(ly, ry, f) - 30 * Math.sin(f * Math.PI); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + (hash(i) - .5) * 30, y0 + th * .9); g.stroke(); }   // wrinkles
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(70,55,40,${.15 + .25 * hash(i * 5 + sd)})`; const f = hash(i * 13 + sd), x0 = lerp(lx, rx, f), y0 = lerp(ly, ry, f) - 30 * Math.sin(f * Math.PI) + hash(i * 17) * th; g.beginPath(); g.arc(x0, y0, 1.5 + hash(i) * 4, 0, TAU); g.fill(); }   // dirt
    const hl = g.createLinearGradient(0, cy, 0, cy2); hl.addColorStop(0, 'rgba(255,255,255,.25)'); hl.addColorStop(.3, 'rgba(255,255,255,0)'); g.fillStyle = hl; g.fillRect(lx - 20, Math.min(cy, ry, ly) - 40, rx - lx + 40, th + 120); g.restore(); } }
function skyV(c1, c2, c3) { g.fillStyle = grad(0, 0, 0, H, c3 ? [[0, c1], [.45, c2], [1, c3]] : [[0, c1], [1, c2]]); g.fillRect(0, 0, W, H); }
const CAPY = t => .7;   // above the bottom UI of TikTok / Shorts / Reels
function clock(t) {}   // no frame, no HUD in this series
function photoRect(n, x, y, w, h, fx = .5, fy = .5, filt = '') { const im = PHO[n]; if (!im) return; const sc = Math.max(w / im.width, h / im.height), dw = im.width * sc, dh = im.height * sc; g.save(); if (filt) g.filter = filt; g.drawImage(im, clamp(x + w / 2 - fx * dw, x + w - dw, x), clamp(y + h / 2 - fy * dh, y + h - dh, y), dw, dh); g.restore(); }
function cardA(t, x, y, w, h) { photoRect('police', x, y, w, h - 100, .5, .45, 'saturate(1.1)'); g.fillStyle = '#05060a'; g.fillRect(x, y + h - 110, w, 110); }   // А: tell mum and go to the police
function cardB(t, x, y, w, h) { photoRect('road', x, y, w, h, .5, .4, 'brightness(1.05)'); }   // Б: go out on the «shift» — the snowy night street
function choice2(t) {
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 70px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('ЧТО МНЕ ДЕЛАТЬ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('ЧТО МНЕ ДЕЛАТЬ?', W / 2 - 70, 250); g.restore();
  const C = [['А', 'РАССКАЗАТЬ МАМЕ И В ПОЛИЦИЮ', '#e8443c', cardA], ['Б', 'ВЫЙТИ НА СМЕНУ', '#2a7ae8', cardB]];
  C.forEach(([Lt, txt, col, draw], i) => { const t0 = VO10().t + [0, OPTB()][i], uu = eo(seg(t, t0, t0 + .4)); if (uu <= 0) return; const x = 80, y = 320 + i * 600, w = W - 220, h = 570;
    g.save(); g.globalAlpha = uu; g.translate(0, 40 * (1 - uu)); rr(x, y, w, h, 34); g.save(); g.clip(); draw(t, x, y, w, h); g.restore();
    rr(x, y, w, h, 34); g.lineWidth = 9; g.strokeStyle = '#000'; g.stroke(); rr(x, y + h - 130, w, 130, 0); g.save(); g.clip(); g.fillStyle = 'rgba(8,8,14,.85)'; g.fillRect(x, y + h - 130, w, 130); g.restore();
    g.beginPath(); g.arc(x + 80, y + h - 65, 46, 0, TAU); g.fillStyle = col; g.fill(); g.lineWidth = 6; g.strokeStyle = '#000'; g.stroke(); g.font = '900 60px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; const mL = g.measureText(Lt); g.fillText(Lt, x + 80, y + h - 65 + (mL.actualBoundingBoxAscent - mL.actualBoundingBoxDescent) / 2 - (mL.actualBoundingBoxAscent + mL.actualBoundingBoxDescent) / 2 + mL.actualBoundingBoxDescent);
    g.font = `900 ${txt.length > 22 ? 32 : 38}px Rubik`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(txt, x + 150, y + h - 65); g.textAlign = 'center'; g.restore(); });
  const fk = ss(seg(t, VO10().t + (DURS.v10 ?? 4.5) + .2, VO10().t + (DURS.v10 ?? 4.5) + .7)); g.save(); g.globalAlpha = fk; g.font = '900 46px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000';
  g.strokeText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.fillStyle = '#ffd23a'; g.fillText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.restore();
}
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: at('intro', 3.0), type: 'sting' }); for (const o of [.3, 2.1, 2.9, 3.7]) ev.push({ t: at('offer', o), type: 'pop' }); ev.push({ t: at('think', 1.3), type: 'hit' });
  for (const o of [.3, 1.4, 2.4]) ev.push({ t: at('curator', o), type: 'pop' }); ev.push({ t: at('curator', 2.9), type: 'sting' }); ev.push({ t: at('passport', .2), type: 'pop' }); ev.push({ t: at('passport', .9), type: 'pop' }); ev.push({ t: at('passport', 3.2), type: 'click' }); ev.push({ t: at('passport', 4.3), type: 'pop' });
  ev.push({ t: at('mistake', .6), type: 'hit' }); ev.push({ t: at('garages', .3), type: 'pop' }); ev.push({ t: at('garages', 0), type: 'steps', d: b1('garages') - b0('garages'), slow: 1 }); ev.push({ t: at('bundle', 0), type: 'heart', d: b1('paranoia') - b0('bundle') });
  ev.push({ t: at('paranoia', 1.4), type: 'creak', d: 1.4 }); ev.push({ t: at('paranoia', 3.1), type: 'steps', d: 1.2, slow: 1 }); ev.push({ t: at('paranoia', 4.7), type: 'pop' }); ev.push({ t: at('paranoia', 5.9), type: 'click' }); ev.push({ t: at('paid', .3), type: 'pop' }); for (const o of [.2, .7, 2.2]) ev.push({ t: at('easy', o), type: 'pop' });
  for (let x = at('threat', .3); x < at('threat', 2.0); x += .11) ev.push({ t: x, type: 'click' }); ev.push({ t: at('threat', 2.4), type: 'sting' }); ev.push({ t: at('threat', 2.5), type: 'heart', d: b1('noway') - at('threat', 2.5) }); ev.push({ t: at('threat', 4.2), type: 'pop' });
  ev.push({ t: at('noway', .8), type: 'hit' }); ev.push({ t: at('window', .1), type: 'creak', d: .8 }); ev.push({ t: at('window', 1.0), type: 'sting' });
  return ev;
}
