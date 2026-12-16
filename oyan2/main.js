// «Qazaq edit» — the white editorial edit cut to the author's reference sound («Қазақстанда бірінші орында қазақ тұру керек» + the beat):
// framed photos on a white page, condensed Latin-Kazakh words on the beats, black-and-white past and colour today. No synthetic voice.
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
// 2D phone UI kit (chats, notifications, camera UI, titles) — from the previous «Лёгкие деньги» build; drawn on the overlay canvas `g` (swappable)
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
function textC(txt, x, y, size, col = '#fff', wt = 700) { g.font = `${wt} ${size}px Rubik`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(txt, x, y); }
const UI = 'Inter, Rubik, sans-serif';
function ui(txt, x, y, sz, col, wt = 500, al = 'left', ls = 0) { g.save(); g.font = `${wt} ${sz}px ${UI}`; g.textAlign = al; g.textBaseline = 'middle'; g.letterSpacing = ls + 'px'; g.fillStyle = col; g.fillText(txt, x, y); g.restore(); }
function rrf(x, y, w, h, r, col) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = col; g.fill(); }
function handheld(t, a = 1) { g.translate(W / 2, H / 2); g.rotate((Math.sin(t * 1.3) * .5 + Math.sin(t * 3.1) * .2) * .006 * a); g.translate(-W / 2 + (Math.sin(t * 1.7) * 8 + Math.sin(t * 4.3) * 2) * a, -H / 2 + (Math.cos(t * 1.5) * 8 + Math.sin(t * 3.7) * 2) * a); }
function walking(t, a = 1) { g.translate(Math.sin(t * 4.4) * 9 * a, Math.abs(Math.sin(t * 4.4)) * -16 * a); g.translate(W / 2, H / 2); g.rotate(Math.sin(t * 4.4) * .008 * a); g.translate(-W / 2, -H / 2); }
const GRN = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), d = x.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = hash(i * 1.618) * 255; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; } x.putImageData(d, 0, 0); return c; })();
function grain(t, a = .1) { const f = Math.floor(t * 24); g.save(); g.globalAlpha = a; g.globalCompositeOperation = 'overlay'; g.translate(-hash(f) * 256, -hash(f + 7) * 256); g.fillStyle = g.createPattern(GRN, 'repeat'); g.fillRect(0, 0, W + 256, H + 256); g.restore(); }
function look(col = 'rgba(30,60,90,.35)', v = .55) { g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = col; g.fillRect(0, 0, W, H); g.restore(); vignette(v); }
function flash(a, col = '255,255,255') { if (a > 0) { g.fillStyle = `rgba(${col},${a})`; g.fillRect(0, 0, W, H); } }
// ---- phone screens, full frame (like a screen recording)
function statusBar(time = '23:47', col = '#fff') { ui(time, 80, 62, 34, col, 600); g.fillStyle = col; for (let i = 0; i < 4; i++) g.fillRect(842 + i * 15, 70 - i * 7, 10, 10 + i * 7); g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); g.roundRect(918, 48, 58, 28, 8); g.stroke(); g.fillRect(923, 53, 34, 18); g.fillRect(978, 56, 5, 12); }
function avatar(x, y, r, kind) { g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); if (kind === 'ai') { const gr = g.createLinearGradient(x - r, y - r, x + r, y + r); gr.addColorStop(0, '#7a5cff'); gr.addColorStop(1, '#2ad0c8'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
    g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr2 = i % 2 ? r * .2 : r * .62; g.lineTo(x + Math.sin(a) * rr2, y - Math.cos(a) * rr2); } g.closePath(); g.fill(); }
  else if (kind === 'cafe') { g.fillStyle = '#6a4630'; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.fillStyle = '#f4e6d4'; g.beginPath(); g.roundRect(x - r * .4, y - r * .25, r * .7, r * .6, r * .12); g.fill(); g.strokeStyle = '#f4e6d4'; g.lineWidth = r * .1; g.beginPath(); g.arc(x + r * .32, y + r * .05, r * .16, -1.4, 1.4); g.stroke(); }
  else if (kind === 'cat') { g.fillStyle = '#2a2d33'; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.fillStyle = '#050506'; g.beginPath(); g.ellipse(x, y + r * .25, r * .62, r * .55, 0, 0, TAU); g.fill();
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
function rr(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
// ---------------------------------------------------------------- the edit — the same layout and cut times as the author's reference edit
// (boxes measured from it, in its 576×1024 coordinates; ×1.875 to 1080×1920), with the author's own photos and our own words.
const RED = '#e3262b', BLUE = '#1592e6', DARK = '#111', K = 1080 / 576;
const GAP = 14, M = 18;
const FULL = [[M, M, 1080 - 2 * M, 1920 - 2 * M]];
const TWO = [[M, M, 1080 - 2 * M, 935], [M, M + 935 + GAP, 1080 - 2 * M, 1920 - 2 * M - 935 - GAP]];
const THREE = (() => { const h = (1920 - 2 * M - 2 * GAP) / 3; return [0, 1, 2].map(i => [M, M + i * (h + GAP), 1080 - 2 * M, h]); })();
const FOUR = (() => { const w = (1080 - 2 * M - GAP) / 2, h = (1920 - 2 * M - GAP) / 2; return [[M, M, w, h], [M + w + GAP, M, w, h], [M, M + h + GAP, w, h], [M + w + GAP, M + h + GAP, w, h]]; })();
const SIDE = (() => { const w = (1080 - 2 * M - GAP) / 2; return [[M, M, w, 1920 - 2 * M], [M + w + GAP, M, w, 1920 - 2 * M]]; })();
const seam = (L, i) => L[i][1] + L[i][3] + GAP / 2;   // the y between two stacked frames
const PL2 = (L, list) => list.map(([img, colour = 1, at = 0], i) => ({ img, colour, at, r: L[i] }));
const T = (s, x, y, size, o = {}) => ({ s, x, y, size, ...o });   // in 1080×1920 px; o: col, at, until, align
const SEG = [
  { t0: 0, clip: TWO[0], box: PL2([null, TWO[1]], [[0], [16, 0]]).slice(1), txt: [T('QAZAQSTANDA', 540, seam(TWO, 0) - 70, 120, { col: '#5fc0ff', at: .06 }),
      T('birinshi orynda', 540, seam(TWO, 0) + 60, 84, { col: '#5fc0ff', at: .7 }), T('QAZAQ tyru kerek.', 540, seam(TWO, 0) + 160, 84, { col: '#fff', at: 1.4 })] },
  { t0: 2.88, box: PL2(FULL, [[1, 0]]) },
  { t0: 3.45, box: PL2(THREE, [[9], [6], [11]]), txt: [T('TÄUELSIZ', 540, seam(THREE, 0), 110, { col: '#5fc0ff' }), T('EL', 540, seam(THREE, 1), 110, { col: '#5fc0ff' })] },
  { t0: 4.01, box: PL2(THREE, [[16, 0], [4, 0], [5, 0]]), txt: [T('OYAN', 540, seam(THREE, 0), 120), T('QAZAQ!', 540, seam(THREE, 1), 120, { col: RED })] },
  { t0: 5.28, box: PL2(TWO, [[14], [12]]), txt: [T('35 JYL', 540, seam(TWO, 0), 130, { col: '#ffcf4a' })] },
  { t0: 5.88, box: PL2(FULL, [[6]]) },
  { t0: 6.48, box: PL2(THREE, [[12], [13], [2]]) },
  { t0: 7.41, box: PL2(FULL, [[9]]) },
  { t0: 7.75, box: PL2(FULL, [[10]]), txt: [T('ASTANA', 540, 300, 140, { col: '#fff' }), T('ELORDA', 540, 1620, 120, { col: '#5fc0ff', at: 8.3 })] },
  { t0: 9.01, box: PL2(THREE, [[11, 1, 9.61], [8, 1, 9.01], [7, 1, 9.51]]) },
  { t0: 10.21, box: PL2(THREE, [[6], [16], [14]]) },
  { t0: 12.71, box: PL2(FOUR, [[12], [13], [9], [11]]) },
  { t0: 13.35, box: PL2(SIDE, [[14], [5]]) },
  { t0: 13.91, box: PL2(TWO, [[3, 0], [5, 0]]), txt: [T('KÖZINDI ASH, OYAN QAZAQ,', 540, seam(TWO, 0) - 40, 70), T('KÖTER BASYNDY!', 540, seam(TWO, 0) + 40, 70, { col: RED }),
      T('16', 540, 1500, 170, { col: '#5fc0ff', at: 14.13, until: 14.38 }), T('16.12', 540, 1500, 170, { col: '#5fc0ff', at: 14.38, until: 14.63 }), T('16.12.1991', 540, 1500, 170, { col: '#5fc0ff', at: 14.63 })] },
  { t0: 15.15, box: PL2(FULL, [[5]]) },
  { t0: 16.38, box: PL2(FULL, [[13]]) },
  { t0: 17.31, box: PL2(TWO, [[3, 0], [1, 0]]), txt: [T('ALASH', 60, 140, 170, { align: 'l' }), T('ORDA', 1020, 1780, 170, { align: 'r', col: RED })] },
  { t0: 17.61, box: PL2(THREE, [[9], [16], [11]]), txt: [T('ASTANA', 540, seam(THREE, 0), 100), T('ALMATY', 540, seam(THREE, 1), 100)] },
  { t0: 18.21, box: PL2(FULL, [[6]]) },
  { t0: 18.88, box: PL2(FULL, [[12]]) },
  { t0: 19.48, box: PL2(THREE, [[3, 0], [1, 0], [5, 0]]), txt: [T('Ultqa qyzmet', 540, THREE[0][1] + THREE[0][3] - 80, 80), T('Bilimnen emes', 540, THREE[1][1] + THREE[1][3] - 80, 80), T('Minezden.', 540, THREE[2][1] + THREE[2][3] - 80, 96, { col: '#5fc0ff' })] },
  { t0: 20.28, box: PL2(FULL, [[15]]), txt: [T('Özge tildin bärin bil,', 540, 880, 96), T('öz tilindi qurmette!', 540, 1000, 96, { col: '#ffcf4a' })] },
  { t0: 22.55, black: true, txt: [T('Täuelsizdik küni', 540, 900, 110, { col: '#fff' }), T('qutty bolsyn!', 540, 1030, 110, { col: '#5fc0ff' })] },
];
const DUR = 27.86;
const CLIP = []; const clipLoads = Array.from({ length: 60 }, (_, i) => new Promise(r => { const im = new Image(); im.onload = () => { CLIP[i] = im; r(); }; im.onerror = r; im.src = `clip/${String(i + 1).padStart(3, '0')}.jpg`; }));
const IMG = {}; const loads = [...new Set(SEG.flatMap(s => (s.box || []).map(b => b.img)).filter(Boolean))].map(n => new Promise(r => { const im = new Image(); im.onload = () => { IMG[n] = im; r(); }; im.onerror = r; im.src = `imgfull/${String(n).padStart(2, '0')}.jpg`; }));
let NOWT = 0, SEG0 = 0;
const FOC = { 16: .88, 6: .35, 14: .5, 9: .45, 10: .5, 5: .3, 13: .5, 12: .35, 1: .6, 2: .62, 11: .55, 7: .3, 8: .5, 4: .5, 3: .45, 15: .5 };
function photo(b) { const im = IMG[b.img]; if (!im) return; const [x, y, w, h] = b.r, age = NOWT - Math.max(SEG0, b.at), z = 1.04 + .08 * Math.min(1, age / 2.5) + .06 * Math.max(0, 1 - age / .22);
  let sw = im.width / z, sh = sw * h / w; if (sh > im.height / z) { sh = im.height / z; sw = sh * w / h; }
  const drift = Math.sin(age * .6) * .04, sx = (im.width - sw) * clamp(.5 + drift, 0, 1), sy = (im.height - sh) * clamp((FOC[b.img] ?? .45) - drift * .5, 0, 1);
  g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; g.shadowOffsetY = 10; g.fillStyle = '#000'; g.fillRect(x, y, w, h); g.restore();
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.filter = b.colour ? 'saturate(1.35) contrast(1.12)' : 'grayscale(1) contrast(1.3) brightness(.9)'; g.drawImage(im, sx, sy, sw, sh, x, y, w, h); g.filter = 'none';
  const vg = g.createRadialGradient(x + w / 2, y + h / 2, Math.min(w, h) * .3, x + w / 2, y + h / 2, Math.max(w, h) * .75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = vg; g.fillRect(x, y, w, h); g.restore(); }
function text(o, t) { if (t < (o.at ?? -1) - .02 || (o.until && t >= o.until - .02)) return; g.save(); const sz = o.size; g.font = `900 ${sz}px Rubik`; const SX = .74;
  const tw = g.measureText(o.s).width * SX, ax = o.align === 'l' ? o.x : o.align === 'r' ? o.x - tw : o.x - tw / 2, pop = 1 + .15 * Math.max(0, 1 - (t - (o.at ?? SEG0)) / .15);
  g.translate(ax + tw / 2, o.y); g.scale(SX * pop, pop); g.translate(-tw / SX / 2, 0); g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = sz * .16; g.strokeStyle = 'rgba(0,0,0,.9)'; g.strokeText(o.s, 0, 0); g.fillStyle = o.col || '#fff'; g.fillText(o.s, 0, 0); g.restore(); }
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); t = Math.min(t, DUR - .01);
  let k = 0; SEG.forEach((s, j) => { if (t >= s.t0 - .01) k = j; }); const s = SEG[k];
  g.fillStyle = s.black ? '#000' : '#fff'; g.fillRect(0, 0, W, H); NOWT = t; SEG0 = s.t0;
  const hit = Math.max(0, 1 - (t - s.t0) / .18); if (k > 0 && !s.black && hit > 0) g.translate((hash(Math.floor(t * 60)) - .5) * 18 * hit, (hash(Math.floor(t * 60) + 7) - .5) * 18 * hit);
  if (s.clip) { const f = CLIP[Math.min(CLIP.length - 1, Math.floor(t * 24))]; const [x, y, w, h] = s.clip; if (f) { const sw = Math.min(f.width, f.height * w / h), sx = (f.width - sw) * .62; g.save(); g.filter = 'contrast(1.15) brightness(1.2) saturate(1.2)'; g.drawImage(f, sx, 0, sw, f.height, x, y, w, h); g.filter = 'none'; g.restore(); } }
  for (const b of s.box || []) if (t >= b.at - .01) photo(b);
  for (const o of s.txt || []) text(o, t);
  g.setTransform(1, 0, 0, 1, 0, 0); if (k > 0 && hit > .5) { g.fillStyle = `rgba(255,255,255,${(hit - .5) * .5})`; g.fillRect(0, 0, W, H); }
}
await Promise.all([...loads, ...clipLoads]); await document.fonts.load('900 96px Rubik'); await document.fonts.load('500 40px Rubik');
window.render = render; window.DUR = DUR; window.EV = [];
window.SUBS_CUES = [{ t0: 0, t1: 2.8, text: 'Қазақстанда бірінші орында қазақ тұру керек.' }];
render(+(QS.get('t') ?? 5)); window.READY = true;
