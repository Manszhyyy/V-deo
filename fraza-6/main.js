// «Одна фраза» №6 · 3D — the free sprite-stacking skill: 4 pixel views -> a carved voxel volume -> slices stacked like a cake -> a spinning fake-3D sprite.
// A snowy night station built in three.js (stone arch tunnel, rails, a red carriage, lanterns, pines, falling snow); 2D paper-cutout cast cards in the 3D world.
// New Year version: a festive car with a fir tree on the roof, a decorated station (big tree, garlands, wreaths, presents), heavy snowfall; ends on a wide pull-back.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { makePost } from '/core/three/post.js';
import { person } from './src/person.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length] — each shot carries one line
const BEATS = [['v1', 'hook', 3.9], ['v2', 'repo', 5.3], ['v3', 'views', 3.2], ['v4', 'carve', 6.3], ['v5', 'spin', 4.8], [null, 'fin', 3.4]];
const RED = { v1: ['четыре', '3d.'], v2: ['бесплатный', 'stacking.'], v3: ['сверху,', 'сбоку,', 'спереди', 'сзади.'], v4: ['совпадают', 'торт.'], v5: ['стопкой', '3d'], v6: ['меня'], v7: ['квадратный.'] };
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text])), SPK = Object.fromEntries(LINES.map(l => [l.id, l.voice || 'b']));
const BT = {}, VO = []; let END = 0; { let tc = 0;
  for (const [id, shot, minD, dly = 0] of BEATS) { const d = id ? DURS[id] ?? 2 : 0, t0 = tc, t1 = t0 + Math.max(id ? dly + d + .25 : 0, minD || 0); BT[shot] = { t0, t1 }; if (id) VO.push({ id, t: t0 + .08 + dly, text: TEXT[id], who: SPK[id] }); tc = t1; } END = tc; }
const DUR = +END.toFixed(2);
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

// ================================================================ 3D: renderer, post, helpers
const SS = +(QS.get('ssaa') ?? 1.5);
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color('#141c44'); scene.fog = new THREE.FogExp2('#1c2756', .03);
const camera = new THREE.PerspectiveCamera(40, W / H, .1, 140);
const post = makePost(renderer, scene, camera, W, H, { ssaa: SS });
post.bloom.strength = .6; post.bloom.threshold = .92; post.bloom.radius = .55;
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: o.r ?? .75, metalness: o.m ?? 0, emissive: o.e ?? 0x000000, emissiveIntensity: o.ei ?? 1, map: o.map || null });
const GLOW = (c, k = 2.5) => { const m = new THREE.MeshBasicMaterial({ color: c }); m.color.multiplyScalar(k); return m; };
function mesh(geo, mat, x = 0, y = 0, z = 0, parent = scene, cast = true) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m; }
const RB = (w, h, d, r = .04, s = 3) => new RoundedBoxGeometry(w, h, d, s, Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4));
function canvasTex(w, h, draw, o = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; if (o.px) { tx.magFilter = THREE.NearestFilter; tx.minFilter = THREE.NearestFilter; tx.generateMipmaps = false; } return tx; }
const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ================================================================ the world: a snowy night station
// ---- snow ground and drifts
const snowTex = canvasTex(512, 512, (q, w, h) => { q.fillStyle = '#eef2fb'; q.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { const v = 205 + hash(i) * 45 | 0; q.fillStyle = `rgba(${v - 25},${v - 12},${v},.28)`; q.fillRect(hash(i + 1) * w, hash(i + 2) * h, 2 + hash(i + 3) * 3, 2); } });
snowTex.wrapS = snowTex.wrapT = THREE.RepeatWrapping; snowTex.repeat.set(16, 16);
const SNOW = new THREE.MeshStandardMaterial({ map: snowTex, roughness: .9, color: '#f2f5ff' });
const ground = mesh(new THREE.PlaneGeometry(140, 140), SNOW, 0, 0, 0, scene, false); ground.rotation.x = -Math.PI / 2;
for (let i = 0; i < 26; i++) { const d = mesh(new THREE.SphereGeometry(1, 20, 12), SNOW, -16 + hash(i * 3) * 34, 0, -16 + hash(i * 5) * 30, scene, false); d.scale.set(1 + hash(i) * 2.5, .25 + hash(i + 7) * .35, 1 + hash(i + 2) * 2); if (Math.abs(d.position.x + 3.2) < 2.2 || (d.position.x > -2.4 && d.position.x < 8.4 && d.position.z > -9.5 && d.position.z < 12.5)) d.visible = false; }
// ---- stone texture: blue-grey blocks with mortar and frost
const stoneTex = canvasTex(512, 512, (q, w, h) => { q.fillStyle = '#5c6378'; q.fillRect(0, 0, w, h); const rows = 6, rh = h / rows;
  for (let r = 0; r < rows; r++) { let x = -(r % 2) * 50; while (x < w) { const bw = 80 + hash(r * 31 + x) * 60, v = hash(r * 7 + x * .3); q.fillStyle = `hsl(${222 + v * 10},${10 + v * 8}%,${34 + v * 14}%)`; q.fillRect(x + 3, r * rh + 3, bw - 6, rh - 6);
    q.fillStyle = 'rgba(255,255,255,.10)'; q.fillRect(x + 3, r * rh + 3, bw - 6, 5); q.fillStyle = 'rgba(0,0,0,.18)'; q.fillRect(x + 3, r * rh + rh - 9, bw - 6, 6); x += bw; } }
  for (let i = 0; i < 900; i++) { q.fillStyle = `rgba(230,240,255,${.05 + hash(i) * .1})`; q.fillRect(hash(i + 3) * w, hash(i + 9) * h, 3, 3); } });
stoneTex.wrapS = stoneTex.wrapT = THREE.RepeatWrapping;
const STONE = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: .88, color: '#c9d0e4' });
const stoneTex2 = stoneTex.clone(); stoneTex2.needsUpdate = true; stoneTex2.repeat.set(.32, .32);
const STONE_W = new THREE.MeshStandardMaterial({ map: stoneTex2, roughness: .88, color: '#c6cde2' });
// ---- the tunnel portal: a stone wall with an arch, a protruding arch ring, a snow cap and icicles
const TX = -3.2, TZ = -10;   // track x, portal face z
{ const s = new THREE.Shape(); s.moveTo(-11, 0); s.lineTo(5, 0); s.lineTo(5, 8.4); s.lineTo(-11, 8.4); s.closePath();
  const hole = new THREE.Path(); hole.moveTo(TX - 1.9, 0); hole.lineTo(TX - 1.9, 2.7); hole.absarc(TX, 2.7, 1.9, Math.PI, 0, true); hole.lineTo(TX + 1.9, 0); hole.closePath(); s.holes.push(hole);
  const wall = mesh(new THREE.ExtrudeGeometry(s, { depth: 2, bevelEnabled: false }), STONE_W, 0, 0, TZ - 2); wall.castShadow = false;
  const ring = new THREE.Shape(); ring.moveTo(TX - 2.5, 0); ring.lineTo(TX - 2.5, 2.7); ring.absarc(TX, 2.7, 2.5, Math.PI, 0, true); ring.lineTo(TX + 2.5, 0); ring.lineTo(TX + 1.9, 0); ring.lineTo(TX + 1.9, 2.7); ring.absarc(TX, 2.7, 1.9, 0, Math.PI, false); ring.lineTo(TX - 1.9, 0); ring.closePath();
  mesh(new THREE.ExtrudeGeometry(ring, { depth: 2.25, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 2 }), new THREE.MeshStandardMaterial({ map: stoneTex2, roughness: .85, color: '#e0e4f0' }), 0, 0, TZ - 2.1);
  mesh(RB(16.4, .32, 2.5, .14), SNOW, -3, 8.5, TZ - 1, scene, false);   // snow cap
  for (let i = 0; i < 46; i++) { const len = .25 + hash(i * 9) * .75, x = -10.8 + i * .34 + hash(i) * .1; const ic = mesh(new THREE.ConeGeometry(.05 + hash(i + 4) * .04, len, 6), new THREE.MeshStandardMaterial({ color: '#dff0ff', roughness: .15, metalness: .1, transparent: true, opacity: .9 }), x, 8.34 - len / 2, TZ + .2, scene, false); ic.rotation.x = Math.PI; }
  // inside the tunnel: a dark barrel and a warm far glow
  const inner = mesh(new THREE.CylinderGeometry(1.9, 1.9, 14, 24, 1, true, 0, Math.PI), new THREE.MeshStandardMaterial({ color: '#1a1a24', roughness: 1, side: THREE.BackSide }), TX, 2.7, TZ - 9, scene, false); inner.rotation.set(Math.PI / 2, 0, Math.PI / 2);
  mesh(new THREE.BoxGeometry(3.8, 2.7, 14), new THREE.MeshStandardMaterial({ color: '#191922', roughness: 1, side: THREE.BackSide }), TX, 1.35, TZ - 9, scene, false);
  const farTex = canvasTex(256, 256, (q, w, h) => { const gr = q.createRadialGradient(w / 2, h * .6, 0, w / 2, h * .6, w * .55); gr.addColorStop(0, 'rgba(255,190,110,1)'); gr.addColorStop(1, 'rgba(255,150,60,0)'); q.fillStyle = gr; q.fillRect(0, 0, w, h); });
  const far = new THREE.MeshBasicMaterial({ map: farTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }); far.color.setScalar(1.6);
  mesh(new THREE.PlaneGeometry(3.6, 4.4), far, TX, 2.2, TZ - 15.5, scene, false);
  const tl = new THREE.PointLight('#ffae5c', 14, 12, 2); tl.position.set(TX, 2.4, TZ - 7); scene.add(tl);
  // a rocky snowy slope above and beside the portal
  for (let i = 0; i < 14; i++) { const r = mesh(new THREE.DodecahedronGeometry(1.6 + hash(i) * 2.2, 0), new THREE.MeshStandardMaterial({ color: '#4c5470', roughness: .95, flatShading: true }), -12 + i * 1.6 + hash(i * 2) * 1.2, 8.6 + hash(i + 3) * 2.4, TZ - 4.5 - hash(i + 5) * 3, scene, false); r.rotation.set(hash(i) * 3, hash(i + 1) * 3, 0);
    const cap = mesh(new THREE.SphereGeometry(1, 14, 8), SNOW, r.position.x, r.position.y + .9 + hash(i) * .6, r.position.z, scene, false); cap.scale.set(1.6 + hash(i) * 1.2, .5, 1.5); }
}
// ---- distant mountains and stars (painted backdrop)
{ const bt = canvasTex(2048, 640, (q, w, h) => { const sky = q.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#0d1336'); sky.addColorStop(1, '#2c3a74'); q.fillStyle = sky; q.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { q.fillStyle = `rgba(255,255,255,${.25 + hash(i * 3) * .7})`; q.fillRect(hash(i) * w, hash(i + 70) * h * .55, 2, 2); }
    for (const [base, col, amp, seed] of [[.62, '#3d4b86', .34, 1], [.78, '#2a3566', .26, 5]]) { q.fillStyle = col; q.beginPath(); q.moveTo(0, h); for (let x = 0; x <= w; x += 16) { const y = h * base - Math.abs(Math.sin(x * .004 + seed) * Math.sin(x * .0013 + seed * 2)) * h * amp; q.lineTo(x, y); } q.lineTo(w, h); q.fill();
      q.fillStyle = 'rgba(235,242,255,.55)'; for (let x = 0; x <= w; x += 16) { const y = h * base - Math.abs(Math.sin(x * .004 + seed) * Math.sin(x * .0013 + seed * 2)) * h * amp; if (y < h * (base - amp * .55)) q.fillRect(x, y, 16, 10); } } });
  const bm = new THREE.MeshBasicMaterial({ map: bt, fog: false }); bm.color.setScalar(.85); mesh(new THREE.PlaneGeometry(190, 60), bm, -6, 18, -60, scene, false); }
// ---- rails and sleepers along the track, out of the tunnel toward the camera
{ const RAIL = M('#7c8394', { r: .35, m: .7 }), WOOD = M('#3a2c26', { r: .9 });
  for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(.09, .12, 40), RAIL, TX + s * .72, .14, 4 - 20 + 2, scene, false);
  for (let z = TZ - 6; z < 18; z += .72) { mesh(new THREE.BoxGeometry(2.1, .08, .26), WOOD, TX, .05, z, scene, false); if (hash(z * 7) > .35) { const c = mesh(new THREE.BoxGeometry(2.1, .03, .2), SNOW, TX + (hash(z) - .5) * .3, .1, z, scene, false); c.scale.x = .5 + hash(z * 3) * .5; } } }
// ---- the platform: stone sides, snow on top
const PL = { x0: -2.3, x1: 8.6, z0: -9.6, z1: 13, y: .55 };
{ const w = PL.x1 - PL.x0, d = PL.z1 - PL.z0, st = stoneTex.clone(); st.needsUpdate = true; st.repeat.set(d / 3, .3);
  mesh(new THREE.BoxGeometry(w, PL.y, d), new THREE.MeshStandardMaterial({ map: st, roughness: .9, color: '#bcc4da' }), (PL.x0 + PL.x1) / 2, PL.y / 2, (PL.z0 + PL.z1) / 2);
  mesh(RB(w + .12, .08, d + .1, .04), SNOW, (PL.x0 + PL.x1) / 2, PL.y + .03, (PL.z0 + PL.z1) / 2, scene, false);
  mesh(new THREE.BoxGeometry(.18, .02, d), M('#d8b24a', { r: .6 }), PL.x0 + .3, PL.y + .075, (PL.z0 + PL.z1) / 2, scene, false); }   // yellow safety line
const PY = PL.y + .07;   // where the cast stands
// ---- twinkling bulbs (one instanced mesh for every garland, the tree and the arch)
const BULBS = [], BCOL = ['#ff4a5a', '#ffd24a', '#5ac8ff', '#7dff8a', '#ff8ad8'].map(c => new THREE.Color(c));
function bulb(x, y, z, ci) { BULBS.push([x, y, z, ci ?? BULBS.length % 5, hash(BULBS.length * 7.3) * TAU]); }
function garland(a, b, sag, n) { const pts = []; for (let i = 0; i <= n; i++) { const u = i / n, p = a.clone().lerp(b, u); p.y -= sag * 4 * u * (1 - u); pts.push(p); bulb(p.x, p.y - .05, p.z); }
  scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: '#16200f' }))); }
function wreath(x, y, z, ry, r = .28) { const G = new THREE.Group(); G.position.set(x, y, z); G.rotation.y = ry; scene.add(G);
  const t = mesh(new THREE.TorusGeometry(r, r * .34, 10, 28), M('#1f6a42', { r: .8 }), 0, 0, 0, G); for (let i = 0; i < 10; i++) { const an = i / 10 * TAU; mesh(new THREE.SphereGeometry(r * .09, 8, 6), M(i % 2 ? '#e8343e' : '#f2c14e', { r: .3, m: .4 }), Math.cos(an) * r, Math.sin(an) * r, r * .3, G, false); }
  for (const s2 of [-1, 1]) { const lp = mesh(new THREE.SphereGeometry(r * .3, 12, 8), M('#d8232f', { r: .45 }), s2 * r * .32, -r * .9, r * .3, G); lp.scale.set(1.3, .7, .5); }
  mesh(new THREE.BoxGeometry(r * .3, r * .3, r * .3), M('#d8232f'), 0, -r * .9, r * .32, G); return G; }
// ---- the festive carriage: glossy two-tone body, gold lining, warm windows, roof garland, wreath on the door, an end balcony
{ const TR = new THREE.Group(); TR.position.set(TX, 0, -5.4); scene.add(TR);
  const RED = new THREE.MeshPhysicalMaterial({ color: '#a51c27', roughness: .3, clearcoat: .85, clearcoatRoughness: .12 }), CREAM = new THREE.MeshPhysicalMaterial({ color: '#efe2c4', roughness: .4, clearcoat: .5 }), DK = M('#20232c', { r: .55 }), GOLD = M('#e3b04e', { r: .28, m: .8 });
  mesh(new THREE.BoxGeometry(2.0, .26, 7.2), DK, 0, .66, 0, TR);                                 // underframe
  mesh(RB(2.3, 1.18, 7.6, .12), RED, 0, 1.36, 0, TR); mesh(RB(2.3, .8, 7.6, .08), CREAM, 0, 2.32, 0, TR); mesh(RB(2.34, .12, 7.64, .05), RED, 0, 2.76, 0, TR);
  for (const y of [1.93, 2.71, .8]) mesh(new THREE.BoxGeometry(2.36, .045, 7.66), GOLD, 0, y, 0, TR, false);
  const roof = mesh(new THREE.CylinderGeometry(1.5, 1.5, 7.9, 32, 1, false, -Math.PI * .27, Math.PI * .54), DK, 0, 1.62, 0, TR); roof.rotation.x = Math.PI / 2; roof.rotation.y = Math.PI;
  const rs = mesh(new THREE.CylinderGeometry(1.52, 1.52, 7.7, 32, 1, false, -Math.PI * .2, Math.PI * .4), SNOW, 0, 1.64, 0, TR, false); rs.rotation.x = Math.PI / 2; rs.rotation.y = Math.PI;
  for (const z of [-2.4, 0, 2.4]) { mesh(new THREE.CylinderGeometry(.13, .15, .18, 12), DK, 0, 3.12, z, TR); mesh(new THREE.CylinderGeometry(.15, .15, .05, 12), SNOW, 0, 3.23, z, TR, false); }
  const winTex = canvasTex(256, 192, (q, w, h) => { const gr = q.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#fff0c4'); gr.addColorStop(1, '#ffb563'); q.fillStyle = gr; q.fillRect(0, 0, w, h);
    q.fillStyle = '#b8322f'; q.beginPath(); q.moveTo(0, 0); q.quadraticCurveTo(40, h * .5, 18, h); q.lineTo(0, h); q.fill(); q.beginPath(); q.moveTo(w, 0); q.quadraticCurveTo(w - 40, h * .5, w - 18, h); q.lineTo(w, h); q.fill();
    q.fillStyle = 'rgba(255,255,255,.45)'; q.fillRect(56, 12, 14, h * .55); q.fillStyle = 'rgba(90,40,20,.25)'; q.fillRect(0, h * .82, w, h * .18); });
  const winTex2 = canvasTex(256, 192, (q, w, h) => { q.drawImage(winTex.image, 0, 0); q.fillStyle = '#2f6b3c'; q.beginPath(); q.moveTo(128, 40); q.lineTo(170, 160); q.lineTo(86, 160); q.closePath(); q.fill(); for (const [x, y, c] of [[118, 110, '#ff4a5a'], [140, 130, '#ffd24a'], [128, 80, '#5ac8ff']]) { q.fillStyle = c; q.beginPath(); q.arc(x, y, 6, 0, TAU); q.fill(); } q.fillStyle = '#ffd24a'; q.beginPath(); q.arc(128, 38, 8, 0, TAU); q.fill(); });
  for (let i = 0; i < 5; i++) { const z = -3.0 + i * 1.32, wm = new THREE.MeshBasicMaterial({ map: i === 2 ? winTex2 : winTex }); wm.color.setScalar(1.5); mesh(new THREE.PlaneGeometry(.92, .6), wm, 1.155, 2.32, z, TR, false).rotation.y = Math.PI / 2; mesh(RB(.05, .7, 1.02, .02), GOLD, 1.16, 2.32, z, TR, false); }
  mesh(RB(.06, 1.7, .8, .03), new THREE.MeshPhysicalMaterial({ color: '#7c1420', roughness: .35, clearcoat: .8 }), 1.16, 1.75, 3.25, TR); mesh(RB(.07, 1.78, .88, .03), GOLD, 1.155, 1.75, 3.25, TR, false);
  wreath(TX + 1.24, 2.05, -5.4 + 3.25, Math.PI / 2, .22);
  mesh(new THREE.BoxGeometry(.5, .08, .7), DK, 1.3, .55, 3.25, TR); mesh(new THREE.BoxGeometry(.5, .08, .7), DK, 1.3, .3, 3.25, TR);   // steps
  mesh(new THREE.BoxGeometry(2.1, .1, .7), DK, 0, .8, 4.15, TR); for (let i = 0; i < 7; i++) mesh(new THREE.CylinderGeometry(.025, .025, .75, 8), GOLD, -1 + i * .333, 1.2, 4.45, TR, false);
  mesh(new THREE.BoxGeometry(2.1, .05, .05), GOLD, 0, 1.58, 4.45, TR, false);
  for (const z of [-2.6, -1.9, 1.9, 2.6]) for (const s2 of [-1, 1]) { mesh(new THREE.CylinderGeometry(.38, .38, .14, 24), M('#15161c', { r: .45, m: .6 }), s2 * .95, .42, z, TR).rotation.z = Math.PI / 2; mesh(new THREE.CylinderGeometry(.16, .16, .16, 16), GOLD, s2 * .96, .42, z, TR, false).rotation.z = Math.PI / 2; }
  for (const z of [-2.25, 2.25]) mesh(new THREE.BoxGeometry(2.0, .22, 1.2), DK, 0, .5, z, TR);
  mesh(new THREE.SphereGeometry(.11, 16, 12), GLOW('#ff5040', 3), .85, 1.1, 3.82, TR, false); mesh(new THREE.SphereGeometry(.11, 16, 12), GLOW('#ff5040', 3), -.85, 1.1, 3.82, TR, false);
  for (let i = 0; i < 30; i++) { const len = .12 + hash(i * 5) * .3; const ic = mesh(new THREE.ConeGeometry(.03, len, 5), new THREE.MeshStandardMaterial({ color: '#e4f3ff', roughness: .15, transparent: true, opacity: .9 }), 1.27, 2.8 - len / 2, -3.7 + i * .25, TR, false); ic.rotation.x = Math.PI; }
  for (let k = 0; k < 5; k++) garland(V(TX + 1.3, 2.95, -5.4 - 3.7 + k * 1.48), V(TX + 1.3, 2.95, -5.4 - 3.7 + (k + 1) * 1.48), .22, 7);
  const il = new THREE.PointLight('#ffb569', 9, 7, 2); il.position.set(TX + 1.6, 2.2, -5.4); scene.add(il); }
const LAMPS = [];
// ---- lanterns along the platform edge (warm pools of light)
const glowTex = canvasTex(128, 128, (q, w, h) => { const gr = q.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(255,214,150,1)'); gr.addColorStop(.25, 'rgba(255,170,80,.45)'); gr.addColorStop(1, 'rgba(255,140,40,0)'); q.fillStyle = gr; q.fillRect(0, 0, w, h); });
function lantern(x, z) { const G = new THREE.Group(); G.position.set(x, PY, z); scene.add(G); const IRON = M('#1d2130', { r: .5, m: .5 });
  mesh(new THREE.CylinderGeometry(.06, .09, 3.2, 12), IRON, 0, 1.6, 0, G); mesh(new THREE.CylinderGeometry(.16, .2, .2, 12), IRON, 0, .1, 0, G);
  mesh(RB(.4, .5, .4, .05), M('#ffd9a0', { e: '#ffb35c', ei: 2.2, r: .3 }), 0, 3.35, 0, G, false); mesh(new THREE.ConeGeometry(.34, .26, 4), IRON, 0, 3.72, 0, G).rotation.y = Math.PI / 4;
  mesh(new THREE.ConeGeometry(.3, .14, 4), SNOW, 0, 3.86, 0, G, false).rotation.y = Math.PI / 4;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: '#ffffff', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sp.scale.setScalar(2.4); sp.position.set(0, 3.35, 0); G.add(sp);
  const l = new THREE.PointLight('#ffb35c', 11, 9, 2); l.position.set(0, 3.2, 0); G.add(l); LAMPS.push({ l, sp }); }
lantern(-1.7, -6.5); lantern(-1.7, -.2); lantern(-1.7, 6.5); lantern(7.6, -3.2);
// ---- New Year: garlands between the lanterns, wreaths on the posts, lights on the arch, a big decorated tree, presents
garland(V(-1.7, PY + 3.12, -6.5), V(-1.7, PY + 3.12, -.2), .55, 16); garland(V(-1.7, PY + 3.12, -.2), V(-1.7, PY + 3.12, 6.5), .55, 16); garland(V(-1.7, PY + 3.12, -.2), V(7.6, PY + 3.12, -3.2), .9, 28);
for (const z of [-6.5, -.2, 6.5]) wreath(-1.62, PY + 2.25, z, Math.PI / 2, .24);
for (let i = 0; i <= 26; i++) { const an = Math.PI * i / 26; bulb(TX - Math.cos(an) * 2.66, 2.7 + Math.sin(an) * 2.66, TZ + .32); } for (let y = .3; y < 2.7; y += .2) { bulb(TX - 2.66, y, TZ + .32); bulb(TX + 2.66, y, TZ + .32); }
function xmasTree(x, z, h) { const G = new THREE.Group(); G.position.set(x, PY, z); scene.add(G); const GR = M('#1d5a40', { r: .8 });
  mesh(new THREE.CylinderGeometry(.16, .22, h * .14, 10), M('#4a3226'), 0, h * .07, 0, G);
  for (let i = 0; i < 5; i++) { const r = (1 - i * .18) * h * .3, y = h * (.12 + i * .15); mesh(new THREE.ConeGeometry(r, h * .3, 14), GR, 0, y + h * .15, 0, G); const c = mesh(new THREE.ConeGeometry(r * .78, h * .1, 14), SNOW, 0, y + h * .26, 0, G, false); c.scale.set(1, .6, 1); }
  const OC = ['#e3303c', '#f2c14e', '#d9dde8', '#3a7ce0', '#e3303c', '#f2c14e'];
  for (let i = 0; i < 44; i++) { const f = hash(i * 3.7), y = h * (.16 + .7 * f), r = (1 - f) * h * .28 + .08, an = hash(i * 9.1) * TAU; mesh(new THREE.SphereGeometry(.07 + hash(i) * .05, 14, 10), new THREE.MeshStandardMaterial({ color: OC[i % 6], roughness: .2, metalness: .6 }), Math.cos(an) * r, y, Math.sin(an) * r, G, false); }
  for (let i = 0; i < 110; i++) { const f = i / 110, y = h * (.14 + .74 * f), r = (1 - f) * h * .29 + .1, an = f * TAU * 6.5; bulb(x + Math.cos(an) * r, PY + y, z + Math.sin(an) * r); }
  const st = new THREE.Shape(); for (let i = 0; i < 10; i++) { const rr = i % 2 ? .13 : .3, an = Math.PI / 2 + i * Math.PI / 5; i ? st.lineTo(Math.cos(an) * rr, Math.sin(an) * rr) : st.moveTo(Math.cos(an) * rr, Math.sin(an) * rr); } st.closePath();
  const sm = new THREE.MeshStandardMaterial({ color: '#ffd24a', emissive: '#ffb020', emissiveIntensity: 2.2, roughness: .3, metalness: .4 }); const star = mesh(new THREE.ExtrudeGeometry(st, { depth: .08, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 1 }), sm, 0, h * .95, 0, G, false);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sp.scale.setScalar(1.8); sp.position.set(0, h * .96, .05); G.add(sp);
  const l = new THREE.PointLight('#ffd27a', 6, 7, 2); l.position.set(0, h * .8, 1.2); G.add(l); return star; }
const STAR = xmasTree(6.1, -5.9, 5.4);
function present(x, z, w, hh, col, rib, ry = 0) { const G = new THREE.Group(); G.position.set(x, PY, z); G.rotation.y = ry; scene.add(G); const m = M(col, { r: .55 }), rm = M(rib, { r: .3, m: .5 });
  mesh(RB(w, hh, w, .03), m, 0, hh / 2, 0, G); mesh(new THREE.BoxGeometry(w + .01, hh + .01, w * .16), rm, 0, hh / 2, 0, G, false); mesh(new THREE.BoxGeometry(w * .16, hh + .01, w + .01), rm, 0, hh / 2, 0, G, false);
  for (const s2 of [-1, 1]) { const lp = mesh(new THREE.SphereGeometry(w * .2, 12, 8), rm, s2 * w * .16, hh + w * .08, 0, G); lp.scale.set(1.2, .6, .6); lp.rotation.z = s2 * .4; } mesh(RB(w * .7, .03, w * .6, .015), SNOW, .03, hh + .015, -.05, G, false); }
present(1.6, -1.45, .5, .42, '#c8232f', '#f2c14e', .3); present(1.55, -.45, .34, .3, '#2a7a4c', '#f4f4f4', -.2); present(3.85, .35, .42, .36, '#3a6fd8', '#f2c14e', .5); present(3.5, -1.85, .58, .5, '#f2c14e', '#c8232f', -.4); present(1.95, .25, .28, .26, '#ffffff', '#c8232f', .8);
// ---- pines with snow on every tier
function pine(x, z, h) { const G = new THREE.Group(); G.position.set(x, 0, z); scene.add(G); const GR = M('#1e4a3c', { r: .85 });
  mesh(new THREE.CylinderGeometry(.1 * h / 4, .14 * h / 4, h * .25, 8), M('#3a2a24'), 0, h * .12, 0, G);
  for (let i = 0; i < 4; i++) { const r = (1.25 - i * .26) * h / 4, y = h * (.25 + i * .18); mesh(new THREE.ConeGeometry(r, h * .32, 9), GR, 0, y + h * .14, 0, G); const c = mesh(new THREE.ConeGeometry(r * .82, h * .12, 9), SNOW, 0, y + h * .23, 0, G, false); c.position.y += h * .06; } }
for (let i = 0; i < 24; i++) { const side = i % 2 ? 1 : -1, x = side > 0 ? 9.5 + hash(i) * 9 : -7 - hash(i) * 9, z = -14 + hash(i * 3) * 30; pine(x, z, 3.2 + hash(i + 5) * 3.6); }
// ---- a little station sign
{ const st = canvasTex(512, 220, (q, w, h) => { q.fillStyle = '#1d3d6e'; q.fillRect(0, 0, w, h); q.strokeStyle = '#e8eef8'; q.lineWidth = 10; q.strokeRect(8, 8, w - 16, h - 16); q.fillStyle = '#ffffff'; q.font = '900 78px Rubik'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = '900 60px Rubik'; q.fillText('С НОВЫМ', w / 2, h * .34); q.fillStyle = '#ffd24a'; q.fillText('ГОДОМ!', w / 2, h * .72); });
  const S = new THREE.Group(); S.position.set(8.3, PY, -8.9); S.rotation.y = -.5; scene.add(S); const IRON = M('#1d2130', { r: .5, m: .5 });
  for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(.05, .05, 2.6, 8), IRON, s * .9, 1.3, 0, S); mesh(new THREE.PlaneGeometry(2.2, .95), new THREE.MeshStandardMaterial({ map: st, roughness: .6, emissive: '#ffffff', emissiveMap: st, emissiveIntensity: .25 }), 0, 2.3, .04, S);
  mesh(RB(2.3, .1, .14, .04), SNOW, 0, 2.75, 0, S, false); }
// ---- light: cool moon key with shadows, soft sky fill
scene.add(new THREE.HemisphereLight('#7f95ff', '#dfe6ff', .55));
const moon = new THREE.DirectionalLight('#bccbff', 1.25); moon.position.set(-9, 15, 11); moon.target.position.set(2, 0, -2); moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048);
Object.assign(moon.shadow.camera, { left: -11, right: 12, top: 12, bottom: -10, near: 1, far: 50 }); moon.shadow.bias = -.0004; moon.shadow.normalBias = .03; scene.add(moon, moon.target);
const key = new THREE.PointLight('#ffe6c8', 5, 7, 2); key.position.set(2.2, 3.2, 3.2); scene.add(key);

// ---- falling snow (deterministic in t)
const NS = 7000, snowPos = new Float32Array(NS * 3), SEED = [];
for (let i = 0; i < NS; i++) SEED.push([-12 + hash(i * 1.3) * 26, hash(i * 2.7) * 12, -14 + hash(i * 3.1) * 24, .5 + hash(i * 4.3) * .6]);
const flakeTex = canvasTex(64, 64, (q, w, h) => { const gr = q.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.5, 'rgba(255,255,255,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = gr; q.fillRect(0, 0, w, h); });
const snowGeo = new THREE.BufferGeometry(); snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
scene.add(new THREE.Points(snowGeo, new THREE.PointsMaterial({ size: .085, map: flakeTex, transparent: true, depthWrite: false, color: '#ffffff', opacity: .95 })));
const NB = 600, bigPos = new Float32Array(NB * 3), BSEED = []; for (let i = 0; i < NB; i++) BSEED.push([-1.5 + hash(i * 5.1) * 10, hash(i * 6.3) * 7, 1 + hash(i * 7.7) * 8, .6 + hash(i * 8.9) * .5]);
const bigGeo = new THREE.BufferGeometry(); bigGeo.setAttribute('position', new THREE.BufferAttribute(bigPos, 3)); scene.add(new THREE.Points(bigGeo, new THREE.PointsMaterial({ size: .1, map: flakeTex, transparent: true, depthWrite: false, color: '#ffffff', opacity: .85 })));
function snowfall(t) { for (let i = 0; i < NB; i++) { const [x, y, z, v] = BSEED[i]; bigPos[i * 3] = x + Math.sin(t * .8 + i) * .35; bigPos[i * 3 + 1] = ((y - t * v) % 7 + 7) % 7; bigPos[i * 3 + 2] = z + Math.cos(t * .6 + i) * .25; } bigGeo.attributes.position.needsUpdate = true;
  for (let i = 0; i < NS; i++) { const [x, y, z, v] = SEED[i]; snowPos[i * 3] = x + Math.sin(t * .7 + i) * .25; snowPos[i * 3 + 1] = ((y - t * v) % 12 + 12) % 12; snowPos[i * 3 + 2] = z + Math.cos(t * .5 + i * .7) * .2; } snowGeo.attributes.position.needsUpdate = true; }

// ================================================================ the pedestal and the voxel stacks made by the skill
const PED = V(2.7, PY, -.6);
mesh(new THREE.CylinderGeometry(1.0, 1.1, .5, 32), STONE, PED.x, PY + .25, PED.z); mesh(new THREE.CylinderGeometry(1.06, 1.06, .08, 32), SNOW, PED.x, PY + .52, PED.z, scene, false);
const TOP = PY + .56;
async function voxelStack(src, n, s) {   // a slice strip (n slices, ground first) -> one instanced voxel per opaque pixel
  const img = await loadImg(src), w = img.width / n, h = img.height, c = document.createElement('canvas'); c.width = img.width; c.height = h; const q = c.getContext('2d'); q.drawImage(img, 0, 0); const px = q.getImageData(0, 0, img.width, h).data, V3 = [];
  for (let i = 0; i < n; i++) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = (y * img.width + i * w + x) * 4; if (px[k + 3] > 128) V3.push([x - w / 2 + .5, i, y - h / 2 + .5, px[k], px[k + 1], px[k + 2]]); }
  const geo = new THREE.BoxGeometry(s, s, s), mat = new THREE.MeshStandardMaterial({ roughness: .6 }), inst = new THREE.InstancedMesh(geo, mat, V3.length);
  const col = new THREE.Color(); V3.forEach((v, i) => { col.setRGB(v[3] / 255, v[4] / 255, v[5] / 255, THREE.SRGBColorSpace); inst.setColorAt(i, col); });
  inst.castShadow = true; inst.receiveShadow = true; const G = new THREE.Group(); G.add(inst); scene.add(G); const dm = new THREE.Object3D();
  function set(o = {}) { const spread = o.spread || 0, grow = o.grow ?? 1, conv = o.conv ?? 1;
    V3.forEach((v, i) => { const k = clamp((grow * (n + 3) - v[1]) / 3, 0, 1), sc = eo(k) * conv; dm.position.set(v[0] * s, (v[1] + .5) * s + v[1] * spread * s * 1.5, v[2] * s); dm.scale.setScalar(Math.max(1e-4, sc)); dm.updateMatrix(); inst.setMatrixAt(i, dm.matrix); });
    inst.instanceMatrix.needsUpdate = true; }
  return { G, set, n, s, h: n * s };
}
const CAR = await voxelStack('img/car4_slices.png', 68, .0215); CAR.G.position.set(PED.x, TOP, PED.z);
// the four view cards (paper cut-outs with the pixel drawings)
const viewsImg = await loadImg('img/car4_views.png'); const VN = ['СВЕРХУ', 'СБОКУ', 'СПЕРЕДИ', 'СЗАДИ'], VC = [0, 1, 2, 3];
const CARDS = VC.map((ci, i) => { const tx = canvasTex(320, 380, (q, w, h) => { q.fillStyle = '#fbf8f1'; q.beginPath(); q.roundRect(0, 0, w, h, 26); q.fill(); q.fillStyle = '#e9eef8'; q.fillRect(22, 22, w - 44, w - 44);
    q.imageSmoothingEnabled = false; q.drawImage(viewsImg, ci * 96, 0, 96, 88, 30, 30 + (w - 60) * (1 - 88 / 96) / 2, w - 60, (w - 60) * 88 / 96); q.fillStyle = '#1b1f2e'; q.font = '900 46px Rubik'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(VN[i], w / 2, h - 32); }, { px: true });
  const m = new THREE.MeshStandardMaterial({ map: tx, roughness: .8, side: THREE.DoubleSide, emissive: '#ffffff', emissiveMap: tx, emissiveIntensity: .22 });
  const c = mesh(new THREE.PlaneGeometry(.84, 1.0), m, 0, 0, 0, scene, true); c.visible = false; return c; });
// big golden "3D" in the snow behind the pedestal
const font = await new FontLoader().loadAsync('/node_modules/three/examples/fonts/helvetiker_bold.typeface.json');
const TXT = new THREE.Group(); TXT.position.set(PED.x - .4, PY + 1.25, -4.6); scene.add(TXT);
mesh(new THREE.BoxGeometry(3.6, 1.25, 1.3), STONE, PED.x - .35, PY + .625, -4.55); mesh(RB(3.75, .14, 1.42, .06), SNOW, PED.x - .35, PY + 1.3, -4.55, scene, false);
{ const tg = new TextGeometry('3D', { font, size: 1.7, depth: .55, curveSegments: 8, bevelEnabled: true, bevelThickness: .06, bevelSize: .05, bevelSegments: 3 }); tg.computeBoundingBox(); tg.translate(-(tg.boundingBox.max.x + tg.boundingBox.min.x) / 2, 0, 0);
  const t = mesh(tg, new THREE.MeshStandardMaterial({ color: '#f2b632', roughness: .32, metalness: .55, emissive: '#5a3a00', emissiveIntensity: .5 }), 0, 0, 0, TXT); t.rotation.y = .12;
  mesh(RB(2.9, .06, .9, .03), SNOW, .05, 1.72, .05, TXT, false); }

const BI = new THREE.InstancedMesh(new THREE.SphereGeometry(.05, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' }), BULBS.length);
{ const dm = new THREE.Object3D(); BULBS.forEach((b, i) => { dm.position.set(b[0], b[1], b[2]); dm.updateMatrix(); BI.setMatrixAt(i, dm.matrix); BI.setColorAt(i, BCOL[b[3]]); }); scene.add(BI); }
const TWC = new THREE.Color(); function twinkle(t) { BULBS.forEach((b, i) => { TWC.copy(BCOL[b[3]]).multiplyScalar(2.0 + 1.8 * Math.max(0, Math.sin(t * 2.6 + b[4]))); BI.setColorAt(i, TWC); }); BI.instanceColor.needsUpdate = true; }
// ================================================================ the cast: 2D paper cut-out cards in the 3D world
const talkOf = (t, who) => { for (const v of VO) if (v.who === who && t >= v.t && t < v.t + (DURS[v.id] ?? 2)) return .5 + .5 * Math.abs(Math.sin((t - v.t) * 13)) * (.6 + .4 * Math.sin((t - v.t) * 5.3)); return 0; };
const OL = '#2a1c22';
const BRN = '#3a1f18';
function mascot(q, x, y, s, t, e = 'open', o = {}) {   // (x, y) = where its feet stand; s = size (1 ≈ 220 px wide)
  const talk = talkOf(t, 'b'), blink = e !== 'happy' && e !== 'wink' && ((t + .4) % 3.2) < .12, hop = o.hop ? Math.abs(Math.sin(t * 8)) * 22 * s : 0;
  const bw = 220 * s, bh = 150 * s, lh = 38 * s, sq = 1 - .05 * talk, br = 20 * s, ex3 = 12 * s;
  q.save(); q.translate(x, y); q.lineJoin = 'round'; q.lineCap = 'round';
  const sh = q.createRadialGradient(0, 4 * s, 0, 0, 4 * s, bw * .7); sh.addColorStop(0, 'rgba(0,0,0,.45)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = sh; q.beginPath(); q.ellipse(0, 4 * s, bw * .7, 20 * s, 0, 0, TAU); q.fill();
  q.translate(0, -hop);
  const blk = (bx, by, w, h, r, c1, c2, lw = 5) => { const gr = q.createLinearGradient(0, by, 0, by + h); gr.addColorStop(0, c1); gr.addColorStop(1, c2); q.beginPath(); q.roundRect(bx, by, w, h, r); q.fillStyle = gr; q.fill(); q.lineWidth = lw * s; q.strokeStyle = BRN; q.stroke(); };
  for (const lx of [-.36, -.13, .13, .36]) blk(lx * bw - 13 * s, -lh - 6 * s, 26 * s, lh + 6 * s, 8 * s, '#c96a4c', '#9a4a34');   // 4 legs
  const top = -lh - bh * sq;
  const wave = talk > 0 ? Math.sin(t * 9) * 10 * s : o.waveArm ? Math.sin(t * 7) * 16 * s : 0;
  blk(-bw / 2 - 30 * s, top + bh * sq * .4 + wave, 36 * s, 30 * s, 10 * s, '#d97757', '#a8533a'); blk(bw / 2 - 6 * s, top + bh * sq * .4 - wave, 36 * s, 30 * s, 10 * s, '#d97757', '#a8533a');   // 2 arms
  q.beginPath(); q.roundRect(-bw / 2 + ex3, top + ex3, bw, bh * sq, br); q.fillStyle = '#8f4330'; q.fill(); q.lineWidth = 5 * s; q.strokeStyle = BRN; q.stroke();   // toy depth (back side)
  const gr = q.createLinearGradient(0, top, 0, top + bh * sq); gr.addColorStop(0, '#f0a07c'); gr.addColorStop(.45, '#df7d5a'); gr.addColorStop(1, '#bf5f41');
  q.beginPath(); q.roundRect(-bw / 2, top, bw, bh * sq, br); q.fillStyle = gr; q.fill(); q.lineWidth = 5.5 * s; q.strokeStyle = BRN; q.stroke();   // body
  q.save(); q.beginPath(); q.roundRect(-bw / 2, top, bw, bh * sq, br); q.clip();
  q.fillStyle = 'rgba(255,255,255,.28)'; q.beginPath(); q.ellipse(-bw * .22, top + bh * .16, bw * .26, bh * .1, -.15, 0, TAU); q.fill();   // gloss
  q.fillStyle = 'rgba(255,255,255,.5)'; q.beginPath(); q.ellipse(-bw * .36, top + bh * .14, bw * .04, bh * .035, 0, 0, TAU); q.fill();
  q.strokeStyle = 'rgba(150,200,255,.55)'; q.lineWidth = 7 * s; q.beginPath(); q.moveTo(-bw / 2 + 5 * s, top + br); q.lineTo(-bw / 2 + 5 * s, top + bh * sq - br); q.stroke();   // cool rim light from the screen
  q.restore();
  const ey = top + bh * sq * .44, ex = 44 * s, ew = 24 * s, eh = 42 * s; q.fillStyle = '#1a0f12'; q.strokeStyle = '#1a0f12'; q.lineWidth = 9 * s;
  for (const sd of [-1, 1]) { const shut = blink || (e === 'wink' && sd > 0), cx = sd * ex + (o.look || 0) * 6 * s;
    if (shut) { q.beginPath(); q.moveTo(cx - ew * .6, ey + eh * .25); q.quadraticCurveTo(cx, ey + eh * .45, cx + ew * .6, ey + eh * .25); q.stroke(); continue; }
    if (e === 'happy') { q.beginPath(); q.moveTo(cx - ew * .7, ey + eh * .2); q.quadraticCurveTo(cx, ey - eh * .35, cx + ew * .7, ey + eh * .2); q.stroke(); continue; }
    const k = e === 'wide' ? 1.22 : 1, hh = e === 'smug' ? eh * .55 : eh * k, yy = e === 'smug' ? ey : ey - hh / 2;
    q.beginPath(); q.roundRect(cx - ew * k / 2, yy, ew * k, hh, 9 * s); q.fill();
    q.fillStyle = '#fff'; q.beginPath(); q.arc(cx + ew * .14, yy + hh * .26, 5.5 * s, 0, TAU); q.fill(); q.beginPath(); q.arc(cx - ew * .18, yy + hh * .62, 2.6 * s, 0, TAU); q.fill(); q.fillStyle = '#1a0f12';
    if (e === 'smug') { q.fillStyle = '#e48a66'; q.fillRect(cx - ew * .7, yy - 12 * s, ew * 1.4, 12 * s); q.strokeStyle = '#1a0f12'; q.lineWidth = 5 * s; q.beginPath(); q.moveTo(cx - ew * .65, yy); q.lineTo(cx + ew * .65, yy); q.stroke(); q.lineWidth = 9 * s; q.fillStyle = '#1a0f12'; } }
  q.fillStyle = 'rgba(255,110,130,.45)'; for (const sd of [-1, 1]) { q.beginPath(); q.ellipse(sd * 74 * s, ey + 30 * s, 15 * s, 8 * s, 0, 0, TAU); q.fill(); }   // cheeks
  const my = ey + 34 * s;
  if (talk > 0) { const mh = (8 + 16 * talk) * s; q.beginPath(); q.roundRect(-15 * s, my, 30 * s, mh, 10 * s); q.fillStyle = '#4a141a'; q.fill(); q.save(); q.clip(); q.fillStyle = '#e8687a'; q.beginPath(); q.ellipse(0, my + mh, 12 * s, 7 * s, 0, 0, TAU); q.fill(); q.restore(); }
  else if (e === 'wide') { q.beginPath(); q.ellipse(0, my + 6 * s, 9 * s, 11 * s, 0, 0, TAU); q.fillStyle = '#4a141a'; q.fill(); }
  else if (e === 'happy' || e === 'wink' || e === 'smug') { q.strokeStyle = '#1a0f12'; q.lineWidth = 5 * s; q.beginPath(); if (e === 'smug' || e === 'wink') { q.moveTo(-10 * s, my + 4 * s); q.quadraticCurveTo(4 * s, my + 10 * s, 14 * s, my); } else q.arc(0, my - 4 * s, 12 * s, Math.PI * .15, Math.PI * .85); q.stroke(); }
  q.restore();
}
function cardOf(w, h, mh, draw) {   // a cut-out card mh metres tall; draw(q, t) repaints it every frame
  const c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d'), tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const mat = new THREE.MeshStandardMaterial({ map: tx, alphaTest: .5, roughness: 1, side: THREE.DoubleSide, emissive: '#ffffff', emissiveMap: tx, emissiveIntensity: .32 });
  const geo = new THREE.PlaneGeometry(mh * w / h, mh); geo.translate(0, mh / 2, 0); const m = new THREE.Mesh(geo, mat); m.castShadow = true;
  m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tx, alphaTest: .5 }); scene.add(m);
  const blob = new THREE.Mesh(new THREE.CircleGeometry(mh * .22, 24), new THREE.MeshBasicMaterial({ color: '#0a0c1a', transparent: true, opacity: .35, depthWrite: false })); blob.rotation.x = -Math.PI / 2; scene.add(blob);
  return { m, blob, paint(t, ...a) { q.clearRect(0, 0, w, h); draw(q, t, ...a); tx.needsUpdate = true; }, place(x, y, z) { m.position.set(x, y, z); blob.position.set(x, y + .012, z); m.rotation.y = Math.atan2(camera.position.x - x, camera.position.z - z); } };
}
// the guy: our 2D person, drawn on the card with a white paper margin
const GUY = cardOf(640, 1400, 1.82, (q, t, face, o = {}) => { q.save(); q.shadowColor = '#ffffff'; q.shadowBlur = 0;
  for (const [dx, dy] of [[-7, 0], [7, 0], [0, -7], [0, 7], [-5, -5], [5, 5], [-5, 5], [5, -5]]) { q.save(); q.translate(dx, dy); q.filter = 'brightness(0) invert(1)'; drawGuy(q, t, face, o); q.restore(); }
  q.filter = 'none'; drawGuy(q, t, face, o); q.restore(); });
function drawGuy(q, t, face, o) { const talk = talkOf(t, 'h'), br = Math.sin(t * 2.1) * 4;
  person(q, 320, 1388, 1.12, { pose: { bob: br, arms: o.arms || [[-.14 + Math.sin(t * 1.7) * .03, -.08], [.14 - Math.sin(t * 1.5) * .03, .08]], headTilt: o.tilt ?? Math.sin(t * .9) * .04, turn: o.turn ?? .1 }, face: { e: face, look: o.look ?? .3, lookY: o.lookY ?? 0, talk } }); }
const MAS = cardOf(520, 420, .62, (q, t, e, o = {}) => { for (const [dx, dy] of [[-6, 0], [6, 0], [0, -6], [0, 6]]) { q.save(); q.translate(dx, dy); q.filter = 'brightness(0) invert(1)'; mascot(q, 260, 400, 1.55, t, e, o); q.restore(); } q.filter = 'none'; mascot(q, 260, 400, 1.55, t, e, o); });
// the repo board: a screen on a stand next to the mascot
const REPO = new THREE.Group(); REPO.position.set(5.2, PY, -2.4); REPO.rotation.y = -.55; scene.add(REPO);
const repoC = document.createElement('canvas'); repoC.width = 900; repoC.height = 600; const rq = repoC.getContext('2d'), repoTx = new THREE.CanvasTexture(repoC); repoTx.colorSpace = THREE.SRGBColorSpace;
{ const IRON = M('#1d2130', { r: .5, m: .5 }); for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(.04, .05, 1.5, 8), IRON, s * .7, .75, 0, REPO); mesh(RB(1.92, 1.32, .1, .05), M('#16181f', { r: .4 }), 0, 1.95, 0, REPO);
  const sm = new THREE.MeshBasicMaterial({ map: repoTx }); sm.color.setScalar(1.15); mesh(new THREE.PlaneGeometry(1.8, 1.2), sm, 0, 1.95, .056, REPO, false); mesh(RB(1.98, .1, .2, .04), SNOW, 0, 2.63, 0, REPO, false); }
function drawRepo(dt) { const q = rq, w = 900, h = 600; q.fillStyle = '#0d1117'; q.fillRect(0, 0, w, h); q.textBaseline = 'middle'; q.textAlign = 'left';
  q.font = '700 60px Rubik'; q.fillStyle = '#58a6ff'; q.fillText('sprite-stacking', 50, 80); q.strokeStyle = '#30363d'; q.lineWidth = 3; q.beginPath(); q.roundRect(50, 130, 420, 54, 27); q.stroke(); q.font = '600 30px Rubik'; q.fillStyle = '#8b949e'; q.fillText('Public · MIT · бесплатно', 74, 158);
  q.font = '500 38px Rubik'; q.fillStyle = '#e6edf3'; q.fillText('4 pixel art views →', 50, 250); q.fillText('fake-3D sprites you can spin', 50, 300);
  const n = Math.round(2100 * eo(seg(dt, .4, 2.6))); q.fillStyle = '#21262d'; q.beginPath(); q.roundRect(50, 360, 380, 104, 24); q.fill(); q.font = '900 54px Rubik'; q.fillStyle = '#e3b341'; q.fillText('★', 80, 414); q.fillStyle = '#e6edf3'; q.fillText(n >= 1000 ? (n / 1000).toFixed(1) + 'K' : String(n), 146, 414);
  q.font = '600 32px Rubik'; q.fillStyle = '#8b949e'; q.fillText('за 3 недели', 460, 414); q.fillStyle = 'rgba(217,119,87,.2)'; q.beginPath(); q.roundRect(50, 500, 360, 64, 18); q.fill(); q.font = '800 34px Rubik'; q.fillStyle = '#ffb08a'; q.fillText('Claude Code skill', 76, 533); repoTx.needsUpdate = true; }

// ================================================================ shots: camera paths [pos0, pos1, look0, look1, fov], focus on the look point
const CAMS = {
  hook: [V(8.5, 6.4, 11.5), V(2.9, 2.7, 7.6), V(1.4, 1.6, -3), V(1.85, 1.45, 0), 40],
  repo: [V(8.2, 2.1, 3.6), V(7.5, 1.95, 2.8), V(4.6, 1.55, -2.0), V(4.7, 1.6, -2.1), 40],
  views: [V(2.72, 2.2, 7.6), V(2.7, 2.15, 7.0), V(2.7, 2.05, 1.0), V(2.7, 2.05, 1.0), 40],
  carve: [V(7.4, 3.3, 4.2), V(4.4, 3.1, 5.8), V(2.7, 1.55, -.6), V(2.7, 2.0, -.6), 40],
  spin: [V(5.3, 2.0, 4.0), V(.9, 2.1, 3.9), V(2.7, 1.3, -.8), V(2.6, 1.55, -1.8), 40],
  fin: [V(4.6, 2.1, 4.8), V(9.6, 5.8, 12.6), V(2.7, 1.3, -.8), V(2.2, 1.9, -3.6), 40],
};
function setCam(t, s, u) { const [p0, p1, l0, l1, fov] = CAMS[s], k = eio(u); camera.position.lerpVectors(p0, p1, k); const look = l0.clone().lerp(l1, k);
  camera.position.x += Math.sin(t * 1.1) * .012; camera.position.y += Math.cos(t * .9) * .01; camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(look);
  post.dof.focus = camera.position.distanceTo(look); post.dof.aper = s === 'hook' ? 30 : 46; post.dof.maxCoc = 14; }

// ================================================================ acting per shot
const WT = (id, i) => (VO.find(v => v.id === id)?.t ?? 0) + (WORDS[id]?.[i]?.[1] ?? 0);
const CARD_ROW = i => V(2.17 + (i % 2) * 1.06, 2.9 - Math.floor(i / 2) * 1.12, 1.0);
function act(t, s, dt) {
  snowfall(t); twinkle(t); STAR.rotation.y = Math.sin(t * .8) * .4; const wt = (id, i) => WT(id, i) - b0(s);
  LAMPS.forEach((L, i) => { const f = 1 + .04 * Math.sin(t * 9 + i * 2) + .03 * Math.sin(t * 23 + i); L.l.intensity = 11 * f; L.sp.material.opacity = .85 * f; });
  // the car: spin speed and build state per shot
  const spinA = t * (s === 'spin' ? 2.4 : .55); CAR.G.rotation.y = spinA;
  let grow = 1, spread = 0, conv = 1;
  if (s === 'carve') { const tb = .9; grow = clamp((dt - tb) / 1.7, 0, 1); spread = ss(seg(dt, wt('v4', 14) - .2, wt('v4', 14) + .6)) * (1 - ss(seg(dt, 5.6, 6.2))) ; CAR.G.rotation.y = .6 + dt * .25; }
  if (s === 'spin') spread = (1 - ss(seg(dt, 0, .5))) * .0;
  if (s === 'views') grow = 0;
  CAR.set({ grow, spread, conv });
  // view cards: in the hook they fan in front of the guy, in views they stand in a row, in carve they fly into the pedestal
  CARDS.forEach((c, i) => { c.visible = false; let p = null, sc = 1, a = 1;
    if (s === 'hook') { const k = eo(seg(dt, .05 + i * .12, .45 + i * .12)) * (1 - ss(seg(dt, 2.4, 2.9))); if (k > 0) { p = V(.55 + i * .62, 2.35 + Math.sin(t * 2 + i) * .05 + (1 - k) * .8, 2.0); sc = .7 * k; } }
    if (s === 'views') { const k = eo(seg(dt, wt('v3', i + 2) - .2, wt('v3', i + 2) + .15)); if (k > 0) { p = CARD_ROW(i); p.y += Math.sin(t * 2.2 + i) * .04 + (1 - k) * 1.2; sc = k; } }
    if (s === 'carve') { const k = eio(seg(dt, .1, 1.0)); if (k < 1) { p = CARD_ROW(i).lerp(V(PED.x, TOP + .6, PED.z), k); sc = 1 - k * .85; } }
    if (p) { c.visible = true; c.position.copy(p); c.scale.setScalar(sc); c.rotation.set(0, Math.atan2(camera.position.x - p.x, camera.position.z - p.z) + Math.sin(t * 1.6 + i) * .06, Math.sin(t * 1.3 + i) * .04); } });
  // the voxel guy: only in the end shot, grows bottom-up on «можно», then spins
  // big 3D letters rise out of the snow on the word «3D» and stay
  const tk = s === 'spin' ? eo(seg(dt, wt('v5', 6) - .15, wt('v5', 6) + .45)) : (b0(s) > b0('spin') ? 1 : 0); TXT.visible = tk > 0; TXT.scale.set(1, Math.max(.001, tk), 1); TXT.position.y = PY + 1.32 - (1 - tk) * .2;
  // repo board rises in the repo shot and stays
  const rk = s === 'repo' ? eo(seg(dt, .1, .7)) : (b0(s) > b0('repo') ? 1 : 0); REPO.visible = rk > 0; REPO.position.y = PY - (1 - rk) * 2.6; if (rk > 0) drawRepo(s === 'repo' ? dt : 9);
  // the cast
  const face = { hook: 'happy', repo: 'happy', views: 'neutral', carve: 'shock', spin: 'happy', fin: 'happy' }[s];
  GUY.paint(t, face, { look: .6, arms: s === 'hook' ? [[-.14, -.06], [-.9 + Math.sin(t * 3) * .1, -.6]] : null }); GUY.place(1.0, PY, 1.1);
  const me = { hook: 'open', repo: dt < .3 ? 'wide' : 'happy', carve: 'open', spin: 'happy', fin: 'wink' }[s] || 'open';
  MAS.paint(t, me, { hop: s === 'spin' && dt > wt('v5', 6) && dt < wt('v5', 6) + .8, waveArm: s === 'repo' }); MAS.place(4.1, PY, -1.2);
}

// ================================================================ the 2D overlay: hook text, tag, captions, a white flick on cuts
function tag(label, title, x, y, a, col = '#ffd23a') { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x - 30 * (1 - a), y); g.font = '900 64px Rubik'; const tw = g.measureText(title).width; const w = Math.max(tw + 70, 300);
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 30; rr(0, 0, w, 150, 22); g.fillStyle = 'rgba(16,24,46,.94)'; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.12)'; g.stroke();
  g.fillStyle = col; for (let i = 0; i < 3; i++) g.fillRect(36 + i * 26, 30, 18, 6); g.font = '600 26px monospace'; g.fillStyle = 'rgba(255,255,255,.75)'; g.textBaseline = 'middle'; g.fillText(label, 36, 58); g.font = '900 64px Rubik'; g.fillStyle = '#fff'; g.fillText(title, 34, 108); g.restore(); }
function topText(l1, l2, a, c2 = '#ffd23a') { if (a <= 0) return; g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  for (const [s1, y, sz0, col] of [[l1, 190, 76, '#fff'], [l2, 290, 104, c2]]) { let sz = sz0; g.font = `900 ${sz}px Rubik`; const mw = g.measureText(s1).width; if (mw > W - 200) { sz = sz0 * (W - 200) / mw; g.font = `900 ${sz}px Rubik`; } g.lineWidth = 18 * sz / sz0; g.strokeStyle = '#000'; g.strokeText(s1, W / 2 - 60, y); g.fillStyle = col; g.fillText(s1, W / 2 - 60, y); } g.restore(); }
const CAPY = .735;
const span = v => { const i = VO.indexOf(v), nx = VO[i + 1]; let b = v.t + Math.max(.9, (DURS[v.id] ?? 2.5) + .3); if (nx) b = Math.min(b, nx.t - .04); return [v.t - .05, b]; };
function words(v) { const raw = v.text.split(' ').filter(w => /[\wа-яё]/i.test(w)); const ws = WORDS[v.id] || raw.map((w, i) => [w, i * .3]); const base = v.who === 'b' ? '#ffcf8a' : '#ffffff';
  return ws.map(([w, st], i) => { const o = raw[i] || w; const col = (RED[v.id] || []).includes(o.toLowerCase().replace(/[«]/g, '')) ? '#ffe23a' : base; return { w: o.replace(/[«»]/g, ''), st, col }; }); }
function captions(t) {
  const v = VO.find(v => t >= span(v)[0] && t < span(v)[1]); if (!v) return;
  const [a, b] = span(v), al = ss(seg(t, a, a + .06)) * (1 - ss(seg(t, b - .1, b))), ws = words(v), chunks = []; let cur = [];
  ws.forEach((x, i) => { cur.push(i); if (cur.length === 2 || /[.,:!?—…]$/.test(x.w)) { chunks.push(cur); cur = []; } }); if (cur.length) chunks.push(cur);
  let k = 0; ws.forEach((x, i) => { if (t >= v.t + x.st - .05) k = i; }); const ch = chunks.find(c => c.includes(k)), c0 = v.t + ws[ch[0]].st - .05, pop = eo(seg(t, c0, c0 + .1));
  g.save(); g.globalAlpha = al; g.textBaseline = 'middle'; g.textAlign = 'left'; g.lineJoin = 'round'; const FS = 96; g.font = `900 ${FS}px Rubik`;
  const items = ch.map(i => ws[i]), sp = FS * .28, wd = items.map(x => g.measureText(x.w).width), tot = wd.reduce((p, q) => p + q, 0) + sp * (items.length - 1);
  const sc = Math.min(1, (W - 260) / tot) * (.8 + .2 * pop); g.translate(470, H * CAPY); g.scale(sc, sc); let x = -tot / 2;
  items.forEach((it, j) => { g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.lineWidth = 16; g.strokeStyle = '#0a0a10'; g.strokeText(it.w, x, 0); g.shadowColor = 'transparent'; g.fillStyle = it.col; g.fillText(it.w, x, 0); x += wd[j] + sp; });
  g.restore();
}
function render(t) {
  t = Math.min(t, DUR - .01); const s = shotAt(t), dt = t - b0(s), u = clamp(dt / (b1(s) - b0(s)), 0, 1);
  setCam(t, s, u); act(t, s, dt); post.composer.render();
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (s === 'hook') topText('4 КАРТИНКИ', '→ 3D', 1);
  if (s === 'repo') tag('СКИЛЛ ДНЯ', 'SPRITE STACKING', 70, 150, ss(seg(dt, .3, .6)), '#4ae0ff');
  for (const c of CUTS()) { const d = t - c; if (d > -.05 && d < .08) { g.fillStyle = `rgba(255,255,255,${.12 * (1 - Math.abs(d - .015) / .065)})`; g.fillRect(0, 0, W, H); } }
  captions(t);
}
const CUTS = (() => { let c = null; return () => c || (c = BEATS.slice(1).map(([, n]) => b0(n))); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: 0, type: 'sting' }); for (let i = 0; i < 4; i++) ev.push({ t: at('hook', .1 + i * .12), type: 'pop' });
  ev.push({ t: at('repo', .15), type: 'whoosh' }); ev.push({ t: at('repo', 2.6), type: 'ding' });
  for (let i = 0; i < 4; i++) ev.push({ t: WT('v3', i + 2) - .15, type: 'pop' });
  ev.push({ t: at('carve', .1), type: 'whoosh' }); ev.push({ t: at('carve', 1.0), type: 'hit' }); ev.push({ t: WT('v4', 14) - .1, type: 'whoosh' });
  ev.push({ t: at('spin', .05), type: 'whoosh' }); ev.push({ t: WT('v5', 6), type: 'hit' }); ev.push({ t: WT('v5', 6) + .1, type: 'ding' });
  ev.push({ t: at('fin', .5), type: 'ding' });
  for (const c of CUTS()) ev.push({ t: c - .1, type: 'whoosh' });
  return ev;
}
function events() { const ev = epEvents(); VO.forEach(v => ev.push({ t: v.t, type: 'vo', id: v.id })); for (const [k, v] of Object.entries(BT)) ev.push({ t: v.t0, type: 'cue', name: k }); return ev.sort((a, b) => a.t - b.t); }
await document.fonts.load('900 96px Rubik'); await document.fonts.load('700 40px Rubik');
const T0 = +(QS.get('t0') ?? 0);   // render only a tail: ?t0=<seconds> shifts time (for re-rendering the last shot)
window.render = t => render(t + T0); window.DUR = DUR - T0; window.EV = events();
window.SUBS_CUES = VO.map(v => { const [a, b] = span(v); return { t0: a, t1: b, text: v.text }; });
render(+(QS.get('t') ?? 5)); window.READY = true;
