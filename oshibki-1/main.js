// «Ошибки в Claude Code» №1 — a morning tips short (vertical 1080×1920): the guy and Бит, his little helper bot, go through five beginner mistakes.
// Picture: the flat 2D story kit from «Лёгкие деньги» (src2d/); the tips come up on a terminal card. Two voices: the guy (Puck) and Бит (Kore).
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

const EP = { title: 'ОШИБКИ В CLAUDE CODE · №1' };
// [line, shot, min length] — each shot carries one line; the last line ('v10') is read over the end screen
const BEATS = [['v1', 'hook', 2.6], ['v2', 'bot', 2.8], ['v3', 'e1', 3], ['v4', 'e1fix', 3], ['v5', 'e1r', 2.6], ['v6', 'e2', 4], ['v7', 'e2r', 1.6], ['v8', 'e2b', 1.3],
  ['v9', 'e3', 3], ['v11', 'e3fix', 3], ['v12', 'e4', 4], ['v13', 'e4r', 2.2], ['v14', 'e5', 4], ['v15', 'e5fix', 3], ['v16', 'e5r', 2.2], ['v17', 'know', 1.9], ['v10', 'end']];
const RED = { v1: ['сломал!'], v2: ['пять', 'ошибок.'], v3: ['первая:', 'claude.md.'], v4: ['/init'], v5: ['зря?'], v6: ['вторая:', 'проверить.'], v7: ['мысли'], v8: ['файлы.'],
  v9: ['третья:', 'хуже.'], v11: ['/clear.', '/compact,'], v12: ['четвёртая:', 'shift+tab'], v13: ['план,'], v14: ['опасная:', 'украдут.'], v15: ['.env', '.gitignore.'], v16: ['ключ'], v17: ['знаю.'] };
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text])), SPK = Object.fromEntries(LINES.map(l => [l.id, l.voice || 'b']));
const BT = {}, VO = []; { let tc = 0;
  for (const [id, shot, minD] of BEATS) { const d = id ? (DURS[id] ?? 3) : 0, t0 = tc, t1 = t0 + Math.max(id ? d + .3 : 0, minD || 0); BT[shot] = { t0, t1 }; if (id) VO.push({ id, t: t0 + .1, text: TEXT[id], who: SPK[id] }); tc = t1; } }
const T = { end: BT.end.t0 };
const V10D = DURS.v10 ?? 5;
const DUR = +(BT.end.t0 + V10D + 2.6).toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
const MONO = '"JetBrains Mono", "DejaVu Sans Mono", monospace';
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
// ---------------------------------------------------------------- camera (2D): world → screen, with a soft handheld drift
function setCam(q, x, y, k, cw = W, ch = H) { q.setTransform(k, 0, 0, k, cw / 2 - x * k, ch / 2 - y * k); }
function cam(x, y, k, t = 0, sh = .5, q = g) { const dx = (Math.sin(t * 1.7) * 8 + Math.sin(t * 4.3) * 3) * sh, dy = (Math.cos(t * 1.5) * 8 + Math.sin(t * 3.7) * 3) * sh; setCam(q, x + dx / k, y + dy / k, k); }
const K = (u, a, b) => lerp(a, b, eio(clamp(u, 0, 1)));
const SC = document.createElement('canvas'); SC.width = W / 3; SC.height = H / 3; const SCG = SC.getContext('2d');
function soft(fn, x, y, k, f = 3) {   // draw a background out of focus: render it small, then scale it up
  SCG.setTransform(1, 0, 0, 1, 0, 0); SCG.clearRect(0, 0, SC.width, SC.height); setCam(SCG, x, y, k / f, W / f, H / f); fn(SCG);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingQuality = 'high'; g.drawImage(SC, 0, 0, W, H); g.restore(); }
function screen() { g.setTransform(1, 0, 0, 1, 0, 0); }
function grade(col, v = .5) { screen(); g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = col; g.fillRect(0, 0, W, H); g.restore(); vignette(v); }

// a frontal walk cycle: the body bobs, the stepping foot rises, the arms swing a little
function walk(ph, amp = 1) { const s = Math.sin(ph); return { bob: -Math.abs(s) * 16 * amp, lift: [Math.max(0, s) * amp, Math.max(0, -s) * amp], arms: [[-.1 + s * .07 * amp, -.12 - Math.max(0, -s) * .3 * amp], [.1 + s * .07 * amp, .12 + Math.max(0, s) * .3 * amp]] }; }

// ---------------------------------------------------------------- overlays in the reference style: floating phone cards, title tags
const PC = document.createElement('canvas'); PC.width = W; PC.height = H; const PCG = PC.getContext('2d');
function onPhone(fn) { const g0 = g; g = PCG; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.save(); fn(); g.restore(); g = g0; return PC; }
function phoneCard(fn, a, o = {}) {   // a phone floating next to the hero; its screen is drawn by fn() at full 1080×1920
  if (a <= 0) return; const src = onPhone(fn), sc = o.sc ?? .5, cw = W * sc, ch = H * sc, cx = o.cx ?? 655, top = o.top ?? 215;
  g.save(); g.globalAlpha = Math.min(1, a * 1.4); g.translate(cx, top + ch / 2 + (1 - a) * 160); g.rotate((o.rot ?? .03) * (1 + (1 - a) * 2)); const k = .9 + .1 * a; g.scale(k, k);
  g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 60; g.shadowOffsetY = 26; rr(-cw / 2 - 16, -ch / 2 - 16, cw + 32, ch + 32, 64); g.fillStyle = '#0c0c10'; g.fill(); g.shadowColor = 'transparent';
  g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.18)'; g.stroke();
  rr(-cw / 2, -ch / 2, cw, ch, 50); g.save(); g.clip(); g.drawImage(src, -cw / 2, -ch / 2, cw, ch);
  const gl = g.createLinearGradient(-cw / 2, -ch / 2, cw / 2, ch / 2); gl.addColorStop(0, 'rgba(255,255,255,.10)'); gl.addColorStop(.35, 'rgba(255,255,255,0)'); g.fillStyle = gl; g.fillRect(-cw / 2, -ch / 2, cw, ch); g.restore();
  rr(-55, -ch / 2 + 14, 110, 28, 14); g.fillStyle = '#000'; g.fill(); g.restore();
}
function tag(label, title, x, y, a, col = '#ffd23a') {   // the navy title panel: small label, big title
  if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x - 30 * (1 - a), y); g.font = '900 64px Rubik'; const tw = g.measureText(title).width; const w = Math.max(tw + 70, 300);
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 30; rr(0, 0, w, 150, 22); g.fillStyle = 'rgba(16,24,46,.94)'; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.12)'; g.stroke();
  g.fillStyle = col; for (let i = 0; i < 3; i++) g.fillRect(36 + i * 26, 30, 18, 6); g.font = '600 26px monospace'; g.fillStyle = 'rgba(255,255,255,.75)'; g.textBaseline = 'middle'; g.fillText(label, 36, 58);
  g.font = '900 64px Rubik'; g.fillStyle = '#fff'; g.fillText(title, 34, 108); g.restore();
}
function bigCard(txt, sub, y, col, a, sz = 150, x = 470) {   // a big number/title on a dark panel
  if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a * 1.3); const k = .8 + .2 * eo(a); g.translate(x, y); g.scale(k, k);
  g.font = `900 ${sz}px Rubik`; const tw = g.measureText(txt).width, w = Math.max(tw + 100, 520), h = sub ? sz + 110 : sz + 60;
  g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 40; rr(-w / 2, -h / 2, w, h, 28); g.fillStyle = 'rgba(16,24,46,.94)'; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.14)'; g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(txt, 0, sub ? -28 : 6); if (sub) { g.font = '600 40px Rubik'; g.fillStyle = 'rgba(255,255,255,.85)'; g.fillText(sub, 0, h / 2 - 46); } g.restore();
}
function tint(col, a) { if (a > 0) { screen(); g.fillStyle = col.replace('A', a); g.fillRect(0, 0, W, H); } }
// ---------------------------------------------------------------- the hero in his room, with the tablet (we see its back; its light is on his face)
function heroBed(q, face, o = {}) {
  person(q, 330, 1430, 1, { pose: { sit: true, thighK: .22, legs: [[-.06, .06], [.06, -.06]], arms: o.arms || [[-.08, -.85], [-.3, -1.65]], armsFront: [1, 1], headTilt: o.tilt ?? .16, turn: o.turn ?? -.3 }, face, holdPhone: 1, screen: { tablet: 1, rot: .25 } });
  PL.glow(q, 330, 720, 320, o.glow || 'rgba(140,200,255,.38)');
}
function room(t, face, c0, c1, u, o = {}) {   // c0/c1 = [x, y, k] camera start/end
  cam(K(u, c0[0], c1[0]), K(u, c0[1], c1[1]), K(u, c0[2], c1[2]), t, o.sh ?? .4); PL.bedroom(g, { lamp: o.lamp ?? .8 }); heroBed(g, face, o);
  if (o.fg !== false) { const x = K(u, c0[0], c1[0]); screen(); g.save(); g.globalAlpha = .9; g.fillStyle = '#0c0a14'; g.beginPath(); g.ellipse(980 + (600 - x) * 1.2, 1900, 260, 180, 0, 0, 7); g.fill(); g.restore(); }
  grade(o.grade || 'rgba(30,50,120,.35)', .55);
}

// ---------------------------------------------------------------- Бит: a small hovering helper bot (our own character), drawn in screen space
const talkOf = (t, who) => { for (const v of VO) if (v.who === who && t >= v.t && t < v.t + (DURS[v.id] ?? 2)) return .5 + .5 * Math.abs(Math.sin((t - v.t) * 13)) * (.6 + .4 * Math.sin((t - v.t) * 5.3)); return 0; };
function bot(x, y, r, t, e = 'neutral', a = 1) {
  if (a <= 0 || r <= 0) return; const OL = '#1c1424', by = y + Math.sin(t * 2.4) * r * .07, talk = talkOf(t, 'b'), blink = ((t + 1.3) % 3.1) < .12;
  g.save(); g.globalAlpha = Math.min(1, a * 1.3); g.translate(x, by); const k = .6 + .4 * eo(a); g.scale(k, k); g.lineJoin = 'round';
  g.save(); g.globalAlpha *= .45; g.fillStyle = 'rgba(90,230,255,.6)'; g.beginPath(); g.ellipse(0, r * 1.55 - (by - y), r * .75, r * .15, 0, 0, TAU); g.fill(); g.restore();   // hover light below
  g.lineWidth = r * .08; g.strokeStyle = OL; g.beginPath(); g.moveTo(0, -r * .9); g.quadraticCurveTo(r * .2, -r * 1.2, r * .08, -r * 1.42); g.stroke();   // antenna
  g.beginPath(); g.arc(r * .08, -r * 1.5, r * .14, 0, TAU); g.fillStyle = e === 'alarm' ? '#ff4a4a' : '#5ff2d0'; g.fill(); g.lineWidth = r * .06; g.stroke();
  for (const s of [-1, 1]) { g.beginPath(); g.roundRect(s > 0 ? r * .9 : -r * 1.14, -r * .3, r * .24, r * .56, r * .1); g.fillStyle = '#8fa6bf'; g.fill(); g.lineWidth = r * .06; g.stroke(); }   // ear pods
  const gr = g.createLinearGradient(0, -r, 0, r); gr.addColorStop(0, '#f4f8fc'); gr.addColorStop(1, '#c2d1e2');
  g.beginPath(); g.roundRect(-r, -r * .95, r * 2, r * 1.8, r * .6); g.fillStyle = gr; g.fill(); g.lineWidth = r * .09; g.stroke();   // head
  g.beginPath(); g.roundRect(-r * .74, -r * .66, r * 1.48, r * 1.08, r * .38); g.fillStyle = '#111a2b'; g.fill(); g.lineWidth = r * .05; g.stroke();   // face screen
  const C = e === 'alarm' ? '#ff6a6a' : '#6ff0ff'; g.fillStyle = C; g.strokeStyle = C; g.shadowColor = C; g.shadowBlur = r * .25; g.lineWidth = r * .09; g.lineCap = 'round';
  for (const s of [-1, 1]) { const ex = s * r * .34, ey = -r * .2;
    if (blink && e !== 'happy') { g.beginPath(); g.moveTo(ex - r * .12, ey); g.lineTo(ex + r * .12, ey); g.stroke(); continue; }
    if (e === 'happy') { g.beginPath(); g.arc(ex, ey + r * .06, r * .13, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); continue; }
    if (e === 'smug' || (e === 'smirk' && s > 0)) { g.beginPath(); g.moveTo(ex - r * .13, ey); g.lineTo(ex + r * .13, ey); g.stroke(); g.beginPath(); g.ellipse(ex, ey + r * .03, r * .12, r * .07, 0, 0, Math.PI); g.fill(); continue; }
    const big = e === 'alarm' ? 1.3 : 1; g.beginPath(); g.roundRect(ex - r * .09 * big, ey - r * .14 * big, r * .18 * big, r * .28 * big, r * .09); g.fill(); }
  const my = r * .2;   // mouth: open while Бит speaks
  if (talk > 0) { g.beginPath(); g.ellipse(0, my, r * .17, r * (.04 + .1 * talk), 0, 0, TAU); g.fill(); }
  else if (e === 'alarm') { g.beginPath(); g.ellipse(0, my, r * .1, r * .1, 0, 0, TAU); g.stroke(); }
  else { g.beginPath(); if (e === 'smug' || e === 'smirk') { g.moveTo(-r * .14, my); g.quadraticCurveTo(r * .04, my + r * .1, r * .2, my - r * .07); } else g.arc(0, my - r * .1, r * .18, Math.PI * .2, Math.PI * .8); g.stroke(); }
  g.shadowBlur = 0; g.fillStyle = 'rgba(255,120,150,.45)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * r * .62, r * .5, r * .13, r * .07, 0, 0, TAU); g.fill(); }   // cheeks
  g.restore();
}

// ---------------------------------------------------------------- the terminal card where the tips show up
// L = [{ at, s, c, typed, sz, gap }] — typed lines appear letter by letter
function termCard(a, L, dt, o = {}) {
  if (a <= 0) return; const x = o.x ?? 60, y = o.y ?? 450, w = o.w ?? 830, h = o.h ?? 720;
  g.save(); g.globalAlpha = Math.min(1, a * 1.4); g.translate(0, (1 - a) * 120);
  g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 50; g.shadowOffsetY = 20; rr(x, y, w, h, 34); g.fillStyle = '#0d1117'; g.fill(); g.shadowColor = 'transparent';
  g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.16)'; g.stroke();
  g.save(); rr(x, y, w, h, 34); g.clip(); g.fillStyle = '#161b24'; g.fillRect(x, y, w, 84);
  ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { g.beginPath(); g.arc(x + 46 + i * 40, y + 42, 12, 0, TAU); g.fillStyle = c; g.fill(); });
  g.font = `700 30px ${MONO}`; g.fillStyle = 'rgba(255,255,255,.55)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.title || 'claude code', x + w / 2 + 40, y + 43);
  let ly = y + 150, last = null; g.textAlign = 'left';
  for (const l of L) { if (dt < l.at) continue; let s = l.s; if (l.typed) { const n = Math.floor((dt - l.at) * 30); s = s.slice(0, n); last = { s, ly, sz: l.sz || 52, done: n >= l.s.length }; }
    g.font = `800 ${l.sz || 52}px ${MONO}`; const ap = l.typed ? 1 : eo(seg(dt, l.at, l.at + .2)); g.globalAlpha = Math.min(1, a * 1.4) * ap; g.fillStyle = l.c || '#e6edf3'; g.fillText(s, x + 44, ly); g.globalAlpha = Math.min(1, a * 1.4);
    if (l.box) { g.font = `800 ${l.sz || 52}px ${MONO}`; const tw = g.measureText(l.s).width; g.lineWidth = 4; g.strokeStyle = l.box; rr(x + 30, ly - (l.sz || 52) * .8, tw + 30, (l.sz || 52) * 1.6, 12); g.stroke(); }
    ly += l.gap ?? 80; }
  if (last && Math.floor(dt * 2.4) % 2 === 0) { g.font = `800 ${last.sz}px ${MONO}`; g.fillStyle = '#e6edf3'; g.fillRect(x + 48 + g.measureText(last.s).width, last.ly - last.sz * .5, last.sz * .55, last.sz); }
  if (o.extra) o.extra(x, y, w, h);
  g.restore(); g.restore();
}
// the room behind the card: soft and dark, the hero still there
function backRoom(t, face) { soft(c => { PL.bedroom(c, { lamp: .6 }); heroBed(c, face); }, 520, 900, 1.25); screen(); g.fillStyle = 'rgba(6,8,20,.6)'; g.fillRect(0, 0, W, H); vignette(.6); }
const TIPS = [['НЕТ CLAUDE.MD'], ['«СДЕЛАЙ КРАСИВО»'], ['ОДИН ЧАТ НА ВСЁ'], ['СРАЗУ В КОД'], ['КЛЮЧИ В КОДЕ']];
const GREEN = '#3ae08a', RD = '#ff4a4a';
function bar(x, y, w, f, col, label) { rr(x, y, w, 34, 17); g.fillStyle = 'rgba(255,255,255,.1)'; g.fill(); rr(x, y, Math.max(34, w * f), 34, 17); g.fillStyle = col; g.fill();
  g.font = `800 34px ${MONO}`; g.fillStyle = '#e6edf3'; g.textBaseline = 'middle'; g.fillText(label, x, y - 36); g.textAlign = 'right'; g.fillStyle = col; g.fillText(Math.round(f * 100) + '%', x + w, y - 36); g.textAlign = 'left'; }

// ---------------------------------------------------------------- the shots (each returns overlay drawers, run in screen space after the picture)
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), D = b1(s) - b0(s), u = clamp(dt / D, 0, 1), O = [];
  const tipTag = (n, fix) => O.push(() => tag(fix ? 'КАК НАДО' : `ОШИБКА №${n}`, fix ? fix : TIPS[n - 1][0], 70, 260, ss(seg(dt, .1, .4)), fix ? GREEN : n === 5 ? RD : '#ffd23a'));
  const smallBot = (e = 'neutral') => O.push(() => bot(905, 335, 50, t, e, 1));
  switch (s) {
    case 'hook': {   // the guy at night, the tablet throws errors at him
      room(t, { e: 'angry', lookY: 1, look: .4 }, [450, 880, 1.45], [430, 860, 1.6], u, { lamp: .35, glow: 'rgba(255,90,90,.45)' });
      O.push(() => { tint('rgba(60,0,10,A)', .25 * (.5 + .5 * Math.sin(t * 9)));
        bigText('5 ОШИБОК', 300, 140, '#fff', ss(seg(dt, .15, .45))); bigText('В CLAUDE CODE', 440, 96, '#ffd23a', ss(seg(dt, .4, .7)));
        ['ОШИБКА', 'НЕ РАБОТАЕТ', 'ОШИБКА'].forEach((w, i) => stamp(w, 790 + (i % 2) * 20, 960 + i * 140, RD, ss(seg(dt, .5 + i * .35, .7 + i * .35)), 44)); });
      break; }
    case 'bot': {   // Бит pops up next to him
      room(t, { e: 'worry', lookY: .2, look: 1 }, [520, 900, 1.3], [540, 900, 1.3], u, { lamp: .5, fg: false });
      O.push(() => bot(770, 830, 150, t, dt < .6 ? 'happy' : 'smirk', eo(seg(dt, 0, .35)))); break; }
    case 'e1': case 'e1fix': {
      backRoom(t, { e: 'neutral', lookY: 1, look: .4 }); tipTag(1, s === 'e1fix' ? '/INIT' : null); smallBot(s === 'e1' ? 'neutral' : 'happy');
      const L = s === 'e1' ? [{ at: .3, s: '> продолжи сайт', c: '#e6edf3', typed: 1 }, { at: 1.4, s: 'Какой сайт? Расскажи', c: '#ffb86b' }, { at: 1.9, s: 'о проекте с нуля…', c: '#ffb86b' }, { at: 3.0, s: 'CLAUDE.md — не найден', c: RD, gap: 80 }]
        : [{ at: .1, s: '> /init', c: '#e6edf3', typed: 1, box: GREEN }, { at: .9, s: 'Читаю проект…', c: '#8b949e' }, { at: 1.6, s: '✓ CLAUDE.md создан', c: GREEN }, { at: 2.2, s: '  что за проект,', c: '#e6edf3' }, { at: 2.5, s: '  как запускать,', c: '#e6edf3' }, { at: 2.8, s: '  твои правила', c: '#e6edf3' }];
      O.push(() => termCard(s === 'e1' ? eo(seg(dt, 0, .35)) : 1, L, dt)); break; }
    case 'e1r': case 'e4r': case 'e5r': {   // the guy reacts; Бит beside him
      const face = s === 'e1r' ? 'sad' : s === 'e4r' ? 'happy' : 'shock';
      room(t, { e: face, lookY: .3, look: 1 }, [470, 860, 1.55], [480, 850, 1.65], u, { lamp: .6, fg: false, glow: s === 'e5r' ? 'rgba(255,90,90,.4)' : undefined });
      O.push(() => bot(850, 900, 100, t, s === 'e5r' ? 'smug' : s === 'e4r' ? 'happy' : 'neutral', 1)); break; }
    case 'e2': {
      backRoom(t, { e: 'neutral', lookY: 1, look: .4 }); tipTag(2); smallBot('smirk');
      const fixAt = (WORDS.v6 || []).find(w => /^Пиши/.test(w[0]))?.[1] ?? 2.4;
      O.push(() => termCard(eo(seg(dt, 0, .35)), [{ at: .3, s: '> сделай красиво', typed: 1, box: dt < fixAt ? RD : null }, { at: 1.3, s: '…а что именно? 🤔', c: '#ffb86b' },
        { at: fixAt, s: '> Главная кофейни:', c: GREEN }, { at: fixAt + .3, s: '  тёмный фон, меню', c: GREEN }, { at: fixAt + .6, s: '  на 6 блюд, кнопка', c: GREEN }, { at: fixAt + .9, s: '  «Заказать». Проверь', c: GREEN }, { at: fixAt + 1.2, s: '  на телефоне.', c: GREEN }], dt)); break; }
    case 'e2r': room(t, { e: 'smirk', lookY: .3, look: 1 }, [450, 850, 1.7], [460, 850, 1.75], u, { lamp: .6, fg: false }); break;
    case 'e2b': case 'know': {   // Бит close up
      soft(c => { PL.bedroom(c, { lamp: .6 }); heroBed(c, { e: s === 'know' ? 'shock' : 'neutral', lookY: .3, look: 1 }); }, 640, 900, 1.5); screen(); g.fillStyle = 'rgba(6,8,20,.45)'; g.fillRect(0, 0, W, H); vignette(.6);
      O.push(() => bot(500, 860, 250 + 20 * u, t, s === 'know' ? 'smug' : 'smirk', 1)); break; }
    case 'e3': case 'e3fix': {
      backRoom(t, { e: s === 'e3' ? 'tired' : 'happy', lookY: 1, look: .4 }); tipTag(3, s === 'e3fix' ? '/CLEAR · /COMPACT' : null); smallBot(s === 'e3' ? 'alarm' : 'happy');
      const clr = (WORDS.v11 || [])[2]?.[1] ?? 1, cmp = (WORDS.v11 || [])[5]?.[1] ?? 3;
      const f = s === 'e3' ? lerp(.35, .97, eio(seg(dt, .4, 2.6))) : dt < clr + .3 ? .97 : .03;
      const L = s === 'e3' ? [{ at: .3, s: 'сайт → игра → домашка', c: '#e6edf3' }, { at: .9, s: '→ опять сайт → …', c: '#e6edf3' }, { at: 2.6, s: 'ответы всё хуже 😵', c: RD }]
        : [{ at: clr - .2, s: '> /clear', typed: 1, box: GREEN }, { at: clr + .5, s: '✓ новый чат', c: GREEN }, { at: cmp - .2, s: '> /compact', typed: 1, box: GREEN }, { at: cmp + .5, s: '✓ разговор сжат', c: GREEN }];
      O.push(() => termCard(s === 'e3' ? eo(seg(dt, 0, .35)) : 1, L, dt, { extra: (x, y, w, h) => bar(x + 44, y + h - 90, w - 88, f, f > .8 ? RD : f > .5 ? '#febc2e' : GREEN, 'память чата') })); break; }
    case 'e4': {
      backRoom(t, { e: 'neutral', lookY: 1, look: .4 }); tipTag(4); smallBot('happy');
      const st = (WORDS.v12 || []).find(w => /^Нажми/.test(w[0]))?.[1] ?? 2.5;
      O.push(() => { termCard(eo(seg(dt, 0, .35)), [{ at: .3, s: '> сделай всё сразу', typed: 1, box: dt < st ? RD : null }, { at: 1.2, s: '✗ сломал 12 файлов', c: RD },
        { at: st + .9, s: '≡ режим плана', c: '#7aa2ff', box: '#7aa2ff' }, { at: st + 1.5, s: '1. Разметка страницы', c: '#e6edf3' }, { at: st + 1.8, s: '2. Меню и цены', c: '#e6edf3' }, { at: st + 2.1, s: '3. Кнопка заказа', c: '#e6edf3' }, { at: st + 2.5, s: 'Начинаем? [да]', c: GREEN }], dt);
        const ka = ss(seg(dt, st, st + .2)) * (1 - ss(seg(dt, st + 1.6, st + 1.9))); if (ka > 0) { g.save(); g.globalAlpha = ka; ['SHIFT', 'TAB'].forEach((k, i) => { const kx = 250 + i * 300, ky = 1290; rr(kx, ky, 250, 110, 22); g.fillStyle = '#e8ecf2'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#1c1424'; g.stroke(); textC(k, kx + 125, ky + 58, 54, '#1c1424', 900); }); textC('×2', 870, 1345, 64, '#ffd23a', 900); g.restore(); } });
      break; }
    case 'e5': case 'e5fix': {
      backRoom(t, { e: s === 'e5' ? 'scared' : 'neutral', lookY: 1, look: .4 }); tipTag(5, s === 'e5fix' ? '.ENV + .GITIGNORE' : null); smallBot(s === 'e5' ? 'alarm' : 'happy');
      const gh = (WORDS.v14 || []).find(w => /^Выложишь/.test(w[0]))?.[1] ?? 3.5;
      const L = s === 'e5' ? [{ at: .3, s: 'app.js', c: '#8b949e' }, { at: .6, s: 'const KEY =', c: '#e6edf3' }, { at: .9, s: '  "sk-••••••••••"', c: RD, box: RD }, { at: gh, s: '> git push', typed: 1 }, { at: gh + .9, s: '⚠ ключ в открытом коде', c: RD }]
        : [{ at: .2, s: '.env', c: '#8b949e' }, { at: .5, s: 'KEY=••••••••••', c: GREEN }, { at: 1.4, s: '.gitignore', c: '#8b949e' }, { at: 1.7, s: '.env   ✓ не уйдёт в GitHub', c: GREEN, sz: 40 }];
      O.push(() => { termCard(s === 'e5' ? eo(seg(dt, 0, .35)) : 1, L, dt); if (s === 'e5') { tint('rgba(80,0,10,A)', .3 * ss(seg(dt, gh + .9, gh + 1.2))); stamp('КЛЮЧ УКРАДУТ', 470, 1270, RD, ss(seg(dt, gh + 1.0, gh + 1.3)), 62); } });
      break; }
    default: { screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  }
  return O;
}

// ---------------------------------------------------------------- the end screen: which mistake did you make?
function endScreen(t) {
  const k = ss(seg(t, T.end, T.end + .4)), v = VO.find(v => v.id === 'v10'); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = '900 72px Rubik'; g.lineWidth = 14; g.strokeStyle = '#000';
  for (const [s, y, c] of [['КАКУЮ ОШИБКУ', 250, '#fff'], ['ДЕЛАЛ ТЫ?', 340, '#ffd23a']]) { g.strokeText(s, W / 2 - 70, y); g.fillStyle = c; g.fillText(s, W / 2 - 70, y); } g.restore();
  TIPS.forEach(([txt], i) => { const a = eo(seg(t, T.end + .3 + i * .18, T.end + .6 + i * .18)); if (a <= 0) return; const y = 470 + i * 180; g.save(); g.globalAlpha = a; g.translate(-60 * (1 - a), 0);
    rr(80, y, W - 220, 150, 30); g.fillStyle = 'rgba(22,28,48,.95)'; g.fill(); g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.12)'; g.stroke();
    g.beginPath(); g.arc(165, y + 75, 50, 0, TAU); g.fillStyle = i === 4 ? RD : '#ffd23a'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#000'; g.stroke(); textC(String(i + 1), 165, y + 79, 64, '#111', 900);
    g.font = '900 52px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(txt, 250, y + 78); g.restore(); });
  bot(800, 1440, 80, t, 'happy', ss(seg(t, T.end + 1.2, T.end + 1.6)));
  const fk = ss(seg(t, T.end + 1.4, T.end + 1.9)); g.save(); g.globalAlpha = fk; g.font = '900 54px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000';
  g.strokeText('ПИШИ НОМЕР 👇', W / 2 - 150, 1440); g.fillStyle = '#ffd23a'; g.fillText('ПИШИ НОМЕР 👇', W / 2 - 150, 1440); g.restore();
}

// ---------------------------------------------------------------- captions: 2 words, heavy; the guy in white, Бит in light blue, key words yellow
const CAPY = .735;
const span = v => { const i = VO.indexOf(v), nx = VO[i + 1]; let b = v.t + Math.max(1.0, (DURS[v.id] ?? 2.5) + .3); if (nx) b = Math.min(b, nx.t - .05); return [v.t - .05, b]; };
function words(v) { const raw = v.text.split(' ').filter(w => /[\wа-яё]/i.test(w)); const ws = WORDS[v.id] || raw.map((w, i) => [w, i * .3]); const base = v.who === 'b' ? '#8fdcff' : '#ffffff';
  return ws.map(([w, st], i) => { const o = raw[i] || w; const col = (RED[v.id] || []).includes(o.toLowerCase().replace(/[«»]/g, '')) ? '#ffd23a' : base; return { w: o, st, col }; }); }
function captions(t) {
  const v = VO.find(v => v.id !== 'v10' && t >= span(v)[0] && t < span(v)[1]); if (!v) return;
  const [a, b] = span(v), al = ss(seg(t, a, a + .06)) * (1 - ss(seg(t, b - .12, b))), ws = words(v), chunks = []; let cur = [];
  ws.forEach((x, i) => { cur.push(i); if (cur.length === 2 || /[.,:!?—…»]$/.test(x.w)) { chunks.push(cur); cur = []; } }); if (cur.length) chunks.push(cur);
  let k = 0; ws.forEach((x, i) => { if (t >= v.t + x.st - .05) k = i; }); const ch = chunks.find(c => c.includes(k)), c0 = v.t + ws[ch[0]].st - .05, pop = eo(seg(t, c0, c0 + .1));
  g.save(); g.globalAlpha = al; g.textBaseline = 'middle'; g.textAlign = 'left'; g.lineJoin = 'round'; const FS = 92; g.font = `900 ${FS}px Rubik`;
  const items = ch.map(i => ws[i]), sp = FS * .28, wd = items.map(x => g.measureText(x.w).width), tot = wd.reduce((p, q) => p + q, 0) + sp * (items.length - 1);
  const sc = Math.min(1, (W - 260) / tot) * (.8 + .2 * pop); g.translate(470, H * CAPY); g.scale(sc, sc); let x = -tot / 2;
  items.forEach((it, j) => { g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.lineWidth = 16; g.strokeStyle = '#0a0a10'; g.strokeText(it.w, x, 0); g.shadowColor = 'transparent'; g.fillStyle = it.col; g.fillText(it.w, x, 0); x += wd[j] + sp; });
  g.restore();
}

// ---------------------------------------------------------------- frame
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < T.end) { const O = shot(t); O.forEach(f => { screen(); g.save(); f(); g.restore(); }); grain(t, .05); }
  screen();
  if (t < .2) { g.fillStyle = `rgba(0,0,0,${1 - t / .2})`; g.fillRect(0, 0, W, H); }
  for (const c of CUTS()) { const d = t - c; if (d > -.06 && d < .1) { g.fillStyle = `rgba(255,255,255,${.2 * (1 - Math.abs(d - .02) / .08)})`; g.fillRect(0, 0, W, H); } }
  if (t >= T.end) endScreen(t); else captions(t);
}
const FIX = new Set(['e1fix', 'e3fix', 'e5fix']);   // same card continues: no flash there
const CUTS = (() => { let c = null; return () => c || (c = BEATS.slice(1).filter(([, n]) => !FIX.has(n)).map(([, n]) => b0(n))); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: at('hook', .15), type: 'sting' }); for (const i of [0, 1, 2]) ev.push({ t: at('hook', .55 + i * .35), type: 'hit' });
  ev.push({ t: at('bot', .05), type: 'pop' });
  for (const s of ['e1', 'e2', 'e3', 'e4', 'e5']) { ev.push({ t: at(s, .1), type: 'pop' }); for (let x = at(s, .3); x < at(s, .9); x += .07) ev.push({ t: x, type: 'click' }); }
  for (const s of ['e1fix', 'e3fix', 'e5fix']) ev.push({ t: at(s, .1), type: 'pop' });
  ev.push({ t: at('e2b', .05), type: 'pop' }); ev.push({ t: at('know', .05), type: 'thud' });
  const gh = (WORDS.v14 || []).find(w => /^Выложишь/.test(w[0]))?.[1] ?? 3.5; ev.push({ t: at('e5', gh + 1.0), type: 'hit' });
  for (const c of CUTS()) ev.push({ t: c - .12, type: 'whoosh' });
  return ev;
}
function events() {
  const ev = epEvents();
  for (let i = 0; i < 5; i++) ev.push({ t: T.end + .3 + i * .18, type: 'pop' });
  VO.forEach(v => ev.push({ t: v.t, type: 'vo', id: v.id }));
  for (const [k, v] of Object.entries(BT)) ev.push({ t: v.t0, type: 'cue', name: k });
  return ev.sort((a, b) => a.t - b.t);
}
await document.fonts.load('900 96px Rubik'); await document.fonts.load('700 40px Rubik');
window.render = render; window.DUR = DUR; window.EV = events();
window.SUBS_CUES = VO.filter(v => v.id !== 'v10').map(v => { const [a, b] = span(v); return { t0: a, t1: b, text: v.text }; });
render(+(QS.get('t') ?? 5)); window.READY = true;
