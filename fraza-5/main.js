// «Одна фраза» №5 — skills: day 1 the guy explains his video rules to Claude, day 47 he is a wreck repeating the same; the mascot: «there are skills».
// A game screen: skill cards drop into slots and the mascot gears up; /my-video → done; «сделай скилл» → level up. Joke: «a skill for me?» — «Держи. Сделать домашку».
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length] — each shot carries one line
const BEATS = [['v1', 'day1', 4.8], ['v2', 'day47', 5.3], ['v3', 'cc', 2.2], ['v4', 'ask', 1.2], ['v5', 'rpg', 5.5], ['v6', 'go', 3.4], ['v7', 'cant', 1.8], ['v8', 'self', 3.5], ['v9', 'me', 2.1], ['v10', 'hw', 4.4]];
const RED = { v1: ['charon,', 'субтитры'], v2: ['charon…'], v3: ['скиллы?'], v4: ['чего?'], v5: ['прокачка', 'навсегда.'], v6: ['/my-video', 'готово.'], v8: ['сделай', 'скилл».', 'прокачаю.'], v9: ['скилл'], v10: ['сделать', 'домашку».'] };
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text])), SPK = Object.fromEntries(LINES.map(l => [l.id, l.voice || 'b']));
const BT = {}, VO = []; let END = 0; { let tc = 0;
  for (const [id, shot, minD] of BEATS) { const d = DURS[id] ?? 2, t0 = tc, t1 = t0 + Math.max(d + .25, minD || 0); BT[shot] = { t0, t1 }; VO.push({ id, t: t0 + .08, text: TEXT[id], who: SPK[id] }); tc = t1; } END = tc; }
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

// ---------------------------------------------------------------- the Claude Code mascot: an orange block with two little arms, four legs and two eyes
const talkOf = (t, who) => { for (const v of VO) if (v.who === who && t >= v.t && t < v.t + (DURS[v.id] ?? 2)) return .5 + .5 * Math.abs(Math.sin((t - v.t) * 13)) * (.6 + .4 * Math.sin((t - v.t) * 5.3)); return 0; };
const OL = '#2a1c22', ORG = '#d97757', ORGL = '#e8916f', ORGD = '#b85e42';
// ---------------------------------------------------------------- the desk, the laptop (seen from the back, no logo), the guy behind it
const DX = 540, DTOP = 1400, PGY = 1650, PS = 1.08;
function laptopBack(q, x, y, s, glow = 'rgba(140,200,255,.35)') {   // y = desk top
  q.save(); q.translate(x, y); q.scale(s, s);
  q.beginPath(); q.roundRect(-250, -20, 500, 26, 8); q.fillStyle = '#aab2bd'; q.fill(); q.lineWidth = 8; q.strokeStyle = OL; q.stroke();
  const gr = q.createLinearGradient(-230, -330, 230, -20); gr.addColorStop(0, '#e4e8ee'); gr.addColorStop(1, '#b8c0cb');
  q.beginPath(); q.roundRect(-230, -330, 460, 312, 24); q.fillStyle = gr; q.fill(); q.lineWidth = 8; q.stroke();
  q.fillStyle = 'rgba(255,255,255,.35)'; q.beginPath(); q.moveTo(-200, -310); q.lineTo(-120, -310); q.lineTo(-200, -200); q.closePath(); q.fill();
  q.restore(); PL.glow(q, x, y - 520, 300, glow);
}
// ---------------------------------------------------------------- the laptop screen, close: a terminal; lines are typed
const GREEN = '#3ae08a', RD = '#ff4a4a', AMB = '#ffb454';
function laptopScreen(t, dt, L, o = {}) {
  const x = 50, y = 300, w = 880, h = 880; g.save();
  g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 50; rr(x - 24, y - 24, w + 48, h + 60, 44); g.fillStyle = '#1a1c22'; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 6; g.strokeStyle = '#3a3e48'; g.stroke();
  rr(x, y, w, h, 26); g.save(); g.clip(); g.fillStyle = '#0d1117'; g.fillRect(x, y, w, h);
  g.fillStyle = '#161b24'; g.fillRect(x, y, w, 76); ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { g.beginPath(); g.arc(x + 44 + i * 38, y + 38, 11, 0, TAU); g.fillStyle = c; g.fill(); });
  g.font = `700 28px ${MONO}`; g.fillStyle = 'rgba(255,255,255,.55)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('claude code', x + w / 2 + 40, y + 39);
  if (o.border) { g.lineWidth = 10; g.strokeStyle = o.border; rr(x + 5, y + 5, w - 10, h - 10, 22); g.stroke(); }
  let ly = y + 150, last = null; g.textAlign = 'left';
  for (const l of L) { if (dt < l.at) continue; let s = l.s; const sz = l.sz || 52; if (l.typed) { const n = Math.floor((dt - l.at) * (l.cps || 30)); s = s.slice(0, n); last = { s, ly, sz }; }
    g.font = `800 ${sz}px ${MONO}`; g.globalAlpha = l.typed ? 1 : eo(seg(dt, l.at, l.at + .2)); g.fillStyle = l.c || '#e6edf3'; g.fillText(s, x + 46, ly); g.globalAlpha = 1; ly += l.gap ?? sz * 1.45; }
  if (last && Math.floor(dt * 2.4) % 2 === 0) { g.font = `800 ${last.sz}px ${MONO}`; g.fillStyle = '#e6edf3'; g.fillRect(x + 50 + g.measureText(last.s).width, last.ly - last.sz * .5, last.sz * .55, last.sz); }
  if (o.bar) { const { f, label } = o.bar, bx = x + 46, by = y + h - 90, bw = w - 92, col = f > .8 ? RD : f > .5 ? '#febc2e' : GREEN;
    g.font = `800 38px ${MONO}`; g.fillStyle = '#e6edf3'; g.fillText(label || 'лимит', bx, by - 40); g.textAlign = 'right'; g.fillStyle = col; g.fillText(Math.round(f * 100) + '%', bx + bw, by - 40); g.textAlign = 'left';
    rr(bx, by, bw, 38, 19); g.fillStyle = 'rgba(255,255,255,.1)'; g.fill(); rr(bx, by, Math.max(38, bw * f), 38, 19); g.fillStyle = col; g.fill(); }
  g.restore(); g.restore();
}
function closeBack(face, cx = 540) { soft(c => deskScene(c, 0, face, { noM: true }), cx, 1250, 1.6); screen(); g.fillStyle = 'rgba(6,8,20,.45)'; g.fillRect(0, 0, W, H); vignette(.6); }
function deskBand(y) { screen(); g.fillStyle = '#7a4e34'; g.fillRect(0, y, W, H - y); g.fillStyle = '#a06a46'; g.fillRect(0, y - 30, W, 34); g.strokeStyle = OL; g.lineWidth = 7; g.strokeRect(-10, y - 30, W + 20, 34);
  g.strokeStyle = 'rgba(0,0,0,.12)'; g.lineWidth = 4; for (let yy = y + 60; yy < H; yy += 70) { g.beginPath(); g.moveTo(0, yy); g.lineTo(W, yy); g.stroke(); } }
function topText(l1, l2, a, c2 = '#ffd23a') { if (a <= 0) return; g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  for (const [s, y, sz, col] of [[l1, 250, 70, '#fff'], [l2, 345, 96, c2]]) { g.font = `900 ${sz}px Rubik`; g.lineWidth = 16; g.strokeStyle = '#000'; g.strokeText(s, W / 2 - 60, y); g.fillStyle = col; g.fillText(s, W / 2 - 60, y); } g.restore(); }

// ---------------------------------------------------------------- the shots
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), D = b1(s) - b0(s), u = clamp(dt / D, 0, 1), O = [];
  const wide = (face, c0, c1, o = {}) => { cam(K(u, c0[0], c1[0]), K(u, c0[1], c1[1]), K(u, c0[2], c1[2]), t, .35); deskScene(g, t, face, o); grade(o.grade || 'rgba(30,50,120,.3)', .5); };
  const mClose = (e, o = {}) => { closeBack('neutral', 760); deskBand(1260); O.push(() => mascot(g, 470, 1270, 2.3 + .08 * u, t, e, o)); };
  const onScreen = (L, o = {}) => { closeBack('neutral', 470); deskBand(1300); O.push(() => { laptopScreen(t, dt, L, o); mascot(g, 860, 1318, .55, t, o.me || 'open', { look: -1 }); }); };
  const wt = (id, i) => WT(id, i) - b0(s), endV = id => wt(id, 0) + (DURS[id] ?? 2);
  switch (s) {
    case 'day1': wide('happy', [540, 1080, 1.75], [540, 1060, 1.85], { type: 1, look: .6, lookY: .5, me: 'open', grade: 'rgba(60,80,140,.18)' }); O.push(() => { hookTop(); dayTag('ДЕНЬ 1', '', ss(seg(dt, .15, .45)), '#7ad07a'); }); break;
    case 'day47': wide('tired', [540, 1080, 1.75], [540, 1040, 1.95], { type: 1, look: .6, lookY: .5, me: 'tired', notes: 1, mugs: 1, grade: 'rgba(10,20,70,.5)' }); O.push(() => { dayTag('ДЕНЬ 47', 'одно и то же…', ss(seg(dt, .5, .8)), '#ff6a5a'); timeLapse(dt); }); break;
    case 'cc': mClose(dt < .4 ? 'wide' : 'smug'); break;
    case 'ask': wide('shock', [540, 960, 2.3], [540, 950, 2.5], { look: .9, lookY: .2, me: 'smug', notes: 1, mugs: 1, grade: 'rgba(10,20,70,.4)' }); break;
    case 'rpg': rpgScene(t, dt, [wt('v5', 2), wt('v5', 6), wt('v5', 13)]); O.push(() => tag('КОМАНДА ДНЯ', 'СКИЛЛЫ', 70, 140, ss(seg(dt, .1, .4)), GREEN)); break;
    case 'go': wide('happy', [640, 1060, 1.75], [640, 1050, 1.82], { look: .2, lookY: .5, me: 'happy', type: dt < wt('v6', 2) }); O.push(() => { chip('> /my-video', 70, 300, ss(seg(dt, wt('v6', 1) - .1, wt('v6', 1) + .2)));
        phoneCard(() => readyVideo(t, dt, wt('v6', 2)), eo(seg(dt, wt('v6', 2) - .2, wt('v6', 2) + .25)), { cx: 770, top: 420, sc: .4, rot: .05 }); }); break;
    case 'cant': wide('worry', [540, 1000, 2.0], [540, 990, 2.12], { look: .9, lookY: .2, me: 'happy' }); break;
    case 'self': { const t0 = wt('v8', 1), t1 = wt('v8', 6); rpgScene(t, dt, [0, 0, 0], { slots: false, full: 1, hop: dt > t1 + .1 ? 1 : 0, face: dt > t1 ? 'happy' : 'open' });
      O.push(() => { const cf = 1 - ss(seg(dt, t1 - .3, t1)); skillCard(470, 470, 280, 360, '✍', 'НОВЫЙ', 'скилл', eo(seg(dt, t0, t0 + .3)) * cf, { k: .7 + .3 * eo(seg(dt, t0, t0 + .3)), rot: Math.sin(dt * 3) * .03 }); levelUp(dt, t1 - .2, t1 + .05, 31); }); break; }
    case 'me': wide('happy', [540, 1000, 2.0], [540, 985, 2.15], { look: .9, lookY: .2, me: 'smug', tilt: .12 }); break;
    case 'hw': { const t0 = wt('v10', 1), land = t0 + .35, e = endV('v10'); const face = dt < land ? 'happy' : dt < e + .5 ? 'shock' : 'tired';
      wide(face, [540, 990, 2.3], [540, 985, 2.42], { look: .9, lookY: .2, noM: true, grade: dt > land ? 'rgba(60,20,20,.25)' : 'rgba(30,50,120,.3)' });
      O.push(() => { const f = eo(seg(dt, t0 - .1, land)); if (f > 0) { const x = lerp(1250, 470, f), y = lerp(1300, 400, f); skillCard(x, y + Math.sin(dt * 2.5) * 8 * f, 340, 440, '📚', 'СДЕЛАТЬ', 'ДОМАШКУ', 1, { gold: 1, k: .5 + .3 * f, rot: (1 - f) * .8 + Math.sin(dt * 2) * .02, foot: '★ ЛЕГЕНДАРНЫЙ' }); burst(470, 400, clamp((dt - land) / .5, 0, 1)); }
        sticker('прокачали 0% игроков', 470, 620, ss(seg(dt, e + .15, e + .4)), '#fff', '#e8443c', .05, 42); }); break; }
    default: { screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  }
  return O;
}

// ---------------------------------------------------------------- a nicer look: the toy-like mascot and a cosy creator room (replaces mascot / desk / deskScene above)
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

// the room: deep purple wall, a night window, an LED strip, a neon </> sign, fairy lights, a shelf with books and a plant
function studio(q, t = 0) {
  q.fillStyle = (() => { const gr = q.createLinearGradient(0, 200, 0, 1500); gr.addColorStop(0, '#1b1838'); gr.addColorStop(1, '#2c2554'); return gr; })(); q.fillRect(-300, 0, 1800, 1600);
  q.fillStyle = 'rgba(255,255,255,.025)'; for (let x = -300; x < 1500; x += 120) q.fillRect(x, 0, 4, 1600);   // wall panels
  // window with the night city
  q.save(); q.beginPath(); q.roundRect(40, 380, 330, 640, 14); q.clip(); const sky = q.createLinearGradient(0, 380, 0, 1020); sky.addColorStop(0, '#0d1030'); sky.addColorStop(1, '#3a2a5e'); q.fillStyle = sky; q.fillRect(40, 380, 330, 640);
  q.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 22; i++) { q.globalAlpha = .3 + .5 * hash(i * 7); q.fillRect(40 + hash(i) * 330, 390 + hash(i + 50) * 250, 3, 3); } q.globalAlpha = 1;
  q.fillStyle = '#f4e9c8'; q.beginPath(); q.arc(300, 470, 34, 0, TAU); q.fill(); q.fillStyle = '#0d1030'; q.beginPath(); q.arc(286, 460, 30, 0, TAU); q.fill();   // moon
  for (let i = 0; i < 9; i++) { const bx = 30 + i * 40, bh = 160 + hash(i + 3) * 280; q.fillStyle = i % 2 ? '#141634' : '#1b1d42'; q.fillRect(bx, 1020 - bh, 44, bh);
    for (let wy = 1020 - bh + 16; wy < 1010; wy += 26) for (let wx = bx + 7; wx < bx + 38; wx += 13) if (hash(wx * 3 + wy) > .55) { q.fillStyle = hash(wx + wy) > .5 ? '#ffd27a' : '#8fd8ff'; q.fillRect(wx, wy, 6, 9); } }
  q.restore(); q.lineWidth = 16; q.strokeStyle = '#3d3566'; q.strokeRect(40, 380, 330, 640); q.lineWidth = 10; q.beginPath(); q.moveTo(205, 380); q.lineTo(205, 1020); q.moveTo(40, 700); q.lineTo(370, 700); q.stroke(); q.lineWidth = 6; q.strokeStyle = OL; q.strokeRect(32, 372, 346, 656);
  // fairy lights across the top
  q.strokeStyle = 'rgba(30,20,30,.8)'; q.lineWidth = 3; q.beginPath(); q.moveTo(-100, 330); q.quadraticCurveTo(550, 470, 1200, 320); q.stroke();
  for (let i = 0; i <= 18; i++) { const u = i / 18, xx = -100 + u * 1300, yy = (1 - u) * (1 - u) * 330 + 2 * u * (1 - u) * 470 + u * u * 320 + 10, tw = .7 + .3 * Math.sin(t * 3 + i * 1.7);
    const c = ['255,200,120', '255,140,190', '140,220,255'][i % 3]; const gl = q.createRadialGradient(xx, yy, 0, xx, yy, 36); gl.addColorStop(0, `rgba(${c},${.55 * tw})`); gl.addColorStop(1, `rgba(${c},0)`); q.fillStyle = gl; q.fillRect(xx - 36, yy - 36, 72, 72);
    q.fillStyle = `rgb(${c})`; q.beginPath(); q.arc(xx, yy, 7, 0, TAU); q.fill(); }
  // neon </> sign
  q.save(); q.font = '900 120px Rubik'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.shadowColor = '#4ae0ff'; q.shadowBlur = 40; q.fillStyle = '#bff4ff'; q.fillText('</>', 860, 620); q.shadowBlur = 15; q.fillText('</>', 860, 620); q.restore();
  // shelf with books, a plant and a small cube
  q.fillStyle = '#5a3a2c'; q.fillRect(660, 860, 420, 24); q.lineWidth = 5; q.strokeStyle = OL; q.strokeRect(660, 860, 420, 24);
  [['#e8574a', 40, 130], ['#f2c14e', 34, 112], ['#4aa8e8', 44, 140], ['#7ad07a', 30, 104], ['#b07ae8', 38, 124]].forEach(([c, w, h], i) => { const bx = 690 + i * 46; q.fillStyle = c; q.fillRect(bx, 860 - h, w, h); q.strokeRect(bx, 860 - h, w, h); q.fillStyle = 'rgba(255,255,255,.25)'; q.fillRect(bx + 6, 860 - h + 14, w - 12, 6); });
  q.fillStyle = '#c96a4c'; q.beginPath(); q.moveTo(950, 860); q.lineTo(1040, 860); q.lineTo(1030, 790); q.lineTo(960, 790); q.closePath(); q.fill(); q.stroke();
  for (let i = 0; i < 7; i++) { const an = -Math.PI / 2 + (i - 3) * .38; q.save(); q.translate(995, 790); q.rotate(an + Math.PI / 2); q.fillStyle = i % 2 ? '#3fae6a' : '#56c97f'; q.beginPath(); q.ellipse(0, -60, 18, 60, 0, 0, TAU); q.fill(); q.lineWidth = 4; q.stroke(); q.restore(); }
  // LED strip glow behind the desk
  const led = q.createLinearGradient(0, 1240, 0, 1400); led.addColorStop(0, 'rgba(155,107,255,0)'); led.addColorStop(1, 'rgba(155,107,255,.55)'); q.fillStyle = led; q.fillRect(-300, 1240, 1800, 160);
  q.fillStyle = '#d6c4ff'; q.fillRect(-300, 1392, 1800, 6);
  // a soft warm pool of light from the desk lamp
  const wl = q.createRadialGradient(170, 1250, 0, 170, 1250, 520); wl.addColorStop(0, 'rgba(255,190,110,.35)'); wl.addColorStop(1, 'rgba(255,190,110,0)'); q.fillStyle = wl; q.fillRect(-400, 700, 1100, 1100);
}
function gamerChair(q, x, gy, s) { q.save(); q.translate(x, gy); q.scale(s, s);
  q.beginPath(); q.roundRect(-150, -760, 300, 470, 70); q.fillStyle = '#1e1e2a'; q.fill(); q.lineWidth = 8; q.strokeStyle = OL; q.stroke();
  q.beginPath(); q.roundRect(-40, -740, 80, 430, 30); q.fillStyle = '#d97757'; q.fill(); q.lineWidth = 5; q.stroke();
  q.beginPath(); q.roundRect(-110, -720, 220, 80, 30); q.fillStyle = '#2c2c3a'; q.fill(); q.stroke(); q.restore(); }
function desk(q) { q.save(); const gr = q.createLinearGradient(0, DTOP, 0, DTOP + 600); gr.addColorStop(0, '#6e4630'); gr.addColorStop(1, '#3e2618'); q.fillStyle = gr; q.fillRect(-300, DTOP + 30, 2200, 1000);
  q.beginPath(); q.rect(-300, DTOP - 8, 2200, 42); const tg = q.createLinearGradient(0, DTOP - 8, 0, DTOP + 34); tg.addColorStop(0, '#c08458'); tg.addColorStop(1, '#94603e'); q.fillStyle = tg; q.fill(); q.lineWidth = 7; q.strokeStyle = OL; q.stroke();
  q.strokeStyle = 'rgba(0,0,0,.14)'; q.lineWidth = 3; for (let yy = DTOP + 80; yy < DTOP + 700; yy += 64) { q.beginPath(); q.moveTo(-300, yy); q.bezierCurveTo(300, yy + 10, 700, yy - 10, 2200, yy); q.stroke(); } q.restore(); }
function deskProps(q, t) {
  // lamp
  q.save(); q.lineWidth = 7; q.strokeStyle = OL; q.fillStyle = '#2a2a36'; q.beginPath(); q.ellipse(170, DTOP - 6, 70, 16, 0, 0, TAU); q.fill(); q.stroke();
  q.strokeStyle = '#2a2a36'; q.lineWidth = 16; q.beginPath(); q.moveTo(170, DTOP - 14); q.lineTo(140, DTOP - 190); q.lineTo(230, DTOP - 300); q.stroke();
  q.fillStyle = '#2a2a36'; q.beginPath(); q.moveTo(200, DTOP - 330); q.lineTo(300, DTOP - 300); q.lineTo(270, DTOP - 240); q.closePath(); q.fill(); q.lineWidth = 6; q.strokeStyle = OL; q.stroke();
  q.globalCompositeOperation = 'lighter'; const cone = q.createLinearGradient(270, DTOP - 260, 330, DTOP); cone.addColorStop(0, 'rgba(255,200,120,.35)'); cone.addColorStop(1, 'rgba(255,200,120,0)'); q.fillStyle = cone; q.beginPath(); q.moveTo(255, DTOP - 255); q.lineTo(300, DTOP - 280); q.lineTo(470, DTOP); q.lineTo(200, DTOP); q.closePath(); q.fill(); q.restore();
  // mug with steam
  q.save(); q.lineWidth = 6; q.strokeStyle = OL; q.fillStyle = '#f4f0ea'; q.beginPath(); q.roundRect(690, DTOP - 92, 66, 86, 10); q.fill(); q.stroke(); q.beginPath(); q.arc(762, DTOP - 52, 18, -1.2, 1.2); q.stroke();
  q.fillStyle = '#d97757'; q.fillRect(694, DTOP - 66, 58, 14);
  q.strokeStyle = 'rgba(255,255,255,.35)'; q.lineWidth = 5; for (let i = 0; i < 2; i++) { const ph = t * 2 + i * 2; q.beginPath(); q.moveTo(712 + i * 20, DTOP - 100); q.bezierCurveTo(700 + i * 20 + Math.sin(ph) * 12, DTOP - 130, 724 + i * 20 - Math.sin(ph) * 12, DTOP - 160, 712 + i * 20, DTOP - 190); q.stroke(); } q.restore();
}
function deskScene(q, t, face, o = {}) {
  studio(q, t); if (o.notes) stickies(q, t);
  gamerChair(q, DX, PGY, PS);
  const ty = o.type ? Math.sin(t * 16) * .05 : 0;
  person(q, DX, PGY, PS, { pose: { sit: true, thighK: .22, legs: [[-.06, .06], [.06, -.06]], arms: [[-.25 + ty, 2.45], [.25 - ty, -2.45]], armsFront: [1, 1], headTilt: o.tilt ?? .04, turn: o.turn ?? .15 }, face: { e: face, look: o.look ?? .6, lookY: o.lookY ?? .5 } });
  desk(q); deskProps(q, t); if (o.mugs) mugPile(q); laptopBack(q, DX - 40, DTOP, .62, o.glow);
  if (!o.noM) mascot(q, DX + 340, DTOP + 22, .62, t, o.me || 'open', { look: -1 });
}
// ---------------------------------------------------------------- №5: day 1 / day 47, the game screen with skill cards, the phone with a ready video, level up, the homework card
const WT = (id, i) => (VO.find(v => v.id === id)?.t ?? 0) + (WORDS[id]?.[i]?.[1] ?? 0);
function hookTop() { screen(); g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; for (const [s1, y, sz, col] of [['ОБЪЯСНЯЕШЬ CLAUDE', 172, 64, '#fff'], ['ОДНО И ТО ЖЕ?', 244, 80, '#ffd23a']]) { g.font = `900 ${sz}px Rubik`; g.lineWidth = 16; g.strokeStyle = '#000'; g.strokeText(s1, W / 2 - 60, y); g.fillStyle = col; g.fillText(s1, W / 2 - 60, y); } g.restore(); }
function mug(q, x, y, s, c = '#d97757') { q.save(); q.translate(x, y); q.scale(s, s); q.lineWidth = 6; q.strokeStyle = OL; q.fillStyle = '#f4f0ea'; q.beginPath(); q.roundRect(-33, -86, 66, 86, 10); q.fill(); q.stroke(); q.beginPath(); q.arc(39, -46, 18, -1.2, 1.2); q.stroke(); q.fillStyle = c; q.fillRect(-29, -60, 58, 14); q.restore(); }
function mugPile(q) {   // day 47: empty mugs everywhere
  const C = ['#d97757', '#4aa8e8', '#7ad07a', '#f2c14e', '#b07ae8'];
  [[270, 0], [335, 0], [400, 0], [302, -80], [367, -80], [335, -160]].forEach(([x, dy], i) => mug(q, x, DTOP + dy, .9, C[i % 5]));
  [[690, 0], [755, 0], [820, 0], [722, -80], [787, -80]].forEach(([x, dy], i) => mug(q, x, DTOP + dy, .9, C[(i + 2) % 5])); }
function stickies(q, t) {   // day 47: sticky notes with the same rules all over the wall
  const N = [[330, 720, -.12, 'голос\nCharon!'], [770, 700, .1, 'субтитры\nВНИЗУ'], [320, 930, .08, 'А / Б\nв конце'], [770, 920, -.09, 'НЕ\nЗАБУДЬ!!'], [440, 620, .05, 'Charon'], [650, 610, -.06, 'внизу!!!']];
  N.forEach(([x, y, r, txt], i) => { q.save(); q.translate(x, y + Math.sin(t * 2 + i) * 2); q.rotate(r); q.fillStyle = ['#ffe36e', '#ffb3c7', '#9fe0ff'][i % 3]; q.shadowColor = 'rgba(0,0,0,.35)'; q.shadowBlur = 12; q.shadowOffsetY = 6; q.fillRect(-70, -64, 140, 128); q.shadowColor = 'transparent';
    q.fillStyle = 'rgba(0,0,0,.08)'; q.fillRect(-70, -64, 140, 18); q.fillStyle = '#2a1c22'; q.font = '700 26px Rubik'; q.textAlign = 'center'; q.textBaseline = 'middle'; txt.split('\n').forEach((l, j, A) => q.fillText(l, 0, 6 + (j - (A.length - 1) / 2) * 32)); q.restore(); }); }
function dayTag(txt, sub, a, col) { if (a <= 0) return; screen(); g.save(); g.globalAlpha = a; g.translate(70 - 40 * (1 - a), 330); g.rotate(-.04); g.font = '900 96px Rubik'; const w = g.measureText(txt).width + 70;
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 30; rr(0, 0, w, 150, 24); g.fillStyle = col; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 6; g.strokeStyle = '#0a0a10'; g.stroke();
  g.fillStyle = '#0a0a10'; g.textBaseline = 'middle'; g.fillText(txt, 35, 80); if (sub) { g.font = '700 30px Rubik'; g.fillStyle = '#fff'; g.lineWidth = 8; g.strokeStyle = '#0a0a10'; g.strokeText(sub, 6, 186); g.fillText(sub, 6, 186); } g.restore(); }
function timeLapse(dt) {   // a spinning clock + flicker for the jump from day 1 to day 47
  const k = 1 - ss(seg(dt, .35, .7)); if (k <= 0) return; screen(); g.save(); g.fillStyle = `rgba(255,255,255,${.25 * k * (Math.floor(dt * 30) % 2)})`; g.fillRect(0, 0, W, H);
  g.globalAlpha = k; g.translate(470, 760); g.fillStyle = '#f6f1e7'; g.beginPath(); g.arc(0, 0, 200, 0, TAU); g.fill(); g.lineWidth = 16; g.strokeStyle = '#0a0a10'; g.stroke();
  for (let i = 0; i < 12; i++) { g.save(); g.rotate(i * TAU / 12); g.fillStyle = '#0a0a10'; g.fillRect(-5, -180, 10, 30); g.restore(); }
  g.lineCap = 'round'; g.lineWidth = 14; g.save(); g.rotate(dt * 40); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -150); g.stroke(); g.restore(); g.save(); g.rotate(dt * 4); g.lineWidth = 18; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -100); g.stroke(); g.restore(); g.restore(); }
// ---- the game screen
function gameBg(t) { screen(); const gr = g.createRadialGradient(470, 900, 50, 470, 900, 1200); gr.addColorStop(0, '#2b2260'); gr.addColorStop(1, '#0a0820'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(140,120,255,.12)'; g.lineWidth = 2; for (let x = -40 + (t * 20) % 80; x < W; x += 80) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = (t * 20) % 80; y < H; y += 80) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  for (let i = 0; i < 24; i++) { const x = hash(i) * W, y = (hash(i + 9) * H - t * 40 * (.5 + hash(i + 3))) % H; g.fillStyle = `rgba(255,220,120,${.25 + .4 * hash(i + 5)})`; g.beginPath(); g.arc(x, y < 0 ? y + H : y, 3 + 3 * hash(i + 1), 0, TAU); g.fill(); }
  g.save(); g.translate(470, 1200); g.scale(1, .25); const pg = g.createRadialGradient(0, 0, 0, 0, 0, 330); pg.addColorStop(0, 'rgba(160,130,255,.7)'); pg.addColorStop(1, 'rgba(160,130,255,0)'); g.fillStyle = pg; g.beginPath(); g.arc(0, 0, 330, 0, TAU); g.fill(); g.lineWidth = 10; g.strokeStyle = '#a08cff'; g.beginPath(); g.arc(0, 0, 250, 0, TAU); g.stroke(); g.restore(); }
const GEAR = [['🎙', 'ГОЛОС', 'Charon', 'mic'], ['💬', 'СУБТИТРЫ', 'внизу', 'shades'], ['🅰🅱', 'ВЫБОР', 'А или Б', 'crown']];
function skillCard(x, y, w, h, ic, t1, t2, a, o = {}) { if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a * 1.5); g.translate(x, y); g.rotate(o.rot || 0); const k = o.k ?? 1; g.scale(k, k);
  const gold = o.gold, c1 = gold ? '#ffd23a' : '#7a5cff'; g.shadowColor = gold ? 'rgba(255,200,60,.8)' : 'rgba(120,90,255,.7)'; g.shadowBlur = gold ? 60 : 30; rr(-w / 2, -h / 2, w, h, 22); g.fillStyle = gold ? '#3a2a10' : '#1a1640'; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = gold ? 10 : 7; g.strokeStyle = c1; g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${h * .24}px sans-serif`; g.fillStyle = '#fff'; g.fillText(ic, 0, -h * .2); let fs = h * .12; g.font = `900 ${fs}px Rubik`; const mw = g.measureText(t1).width; if (mw > w - 36) { fs *= (w - 36) / mw; g.font = `900 ${fs}px Rubik`; } g.fillStyle = c1; g.fillText(t1, 0, h * .1);
  if (t2) { g.font = `700 ${h * .075}px Rubik`; g.fillStyle = 'rgba(255,255,255,.85)'; g.fillText(t2, 0, h * .25); } if (o.foot) { g.font = `700 ${h * .055}px Rubik`; g.fillStyle = 'rgba(255,255,255,.6)'; g.fillText(o.foot, 0, h * .4); } g.restore(); }
function slot(x, y, w, h) { screen(); g.save(); g.setLineDash([16, 12]); g.lineWidth = 5; g.strokeStyle = 'rgba(200,190,255,.35)'; rr(x - w / 2, y - h / 2, w, h, 22); g.stroke(); g.restore(); }
function burst(x, y, k, col = '255,210,58') { if (k <= 0 || k >= 1) return; screen(); g.save(); g.globalAlpha = 1 - k; g.strokeStyle = `rgb(${col})`; g.lineWidth = 8; g.lineCap = 'round'; for (let i = 0; i < 10; i++) { const a = i * TAU / 10, r0 = 40 + 120 * k, r1 = r0 + 50; g.beginPath(); g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); g.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); g.stroke(); } g.restore(); }
function gear(q, x, y, s, G) {   // equipment on the mascot: headset with a mic, sunglasses, a crown (0..1 each = pop-in)
  const bw = 220 * s, bh = 150 * s, lh = 38 * s, top = -lh - bh, ey = top + bh * .44, pop = v => v <= 0 ? 0 : 1 + .25 * Math.sin(Math.PI * clamp(v * 1.4, 0, 1)) * (v < .7 ? 1 : 0);
  q.save(); q.translate(x, y); q.lineJoin = 'round'; q.lineCap = 'round';
  if (G.mic > 0) { const k = pop(G.mic); q.save(); q.translate(0, top); q.scale(k, k); q.lineWidth = 16 * s; q.strokeStyle = '#1e1e2a'; q.beginPath(); q.arc(0, bh * .3, bw * .56, Math.PI * 1.08, Math.PI * 1.92); q.stroke();
    for (const sd of [-1, 1]) { q.beginPath(); q.roundRect(sd * bw * .56 - 22 * s, bh * .22, 44 * s, 70 * s, 16 * s); q.fillStyle = '#2c2c3a'; q.fill(); q.lineWidth = 5 * s; q.strokeStyle = BRN; q.stroke(); q.fillStyle = '#d97757'; q.fillRect(sd * bw * .56 - 8 * s, bh * .32, 16 * s, 40 * s); }
    q.lineWidth = 8 * s; q.strokeStyle = '#1e1e2a'; q.beginPath(); q.moveTo(-bw * .56, bh * .6); q.quadraticCurveTo(-bw * .5, bh * .95, -bw * .18, bh * .88); q.stroke(); q.fillStyle = '#1e1e2a'; q.beginPath(); q.ellipse(-bw * .16, bh * .88, 16 * s, 12 * s, 0, 0, TAU); q.fill(); q.restore(); }
  if (G.shades > 0) { const k = pop(G.shades); q.save(); q.translate(0, ey); q.scale(k, k); q.fillStyle = '#0d0d14'; for (const sd of [-1, 1]) { q.beginPath(); q.roundRect(sd * 44 * s - 38 * s, -24 * s, 76 * s, 46 * s, 14 * s); q.fill(); }
    q.fillRect(-10 * s, -14 * s, 20 * s, 8 * s); q.fillStyle = 'rgba(255,255,255,.55)'; for (const sd of [-1, 1]) { q.beginPath(); q.moveTo(sd * 44 * s - 26 * s, -14 * s); q.lineTo(sd * 44 * s - 10 * s, -14 * s); q.lineTo(sd * 44 * s - 24 * s, 8 * s); q.closePath(); q.fill(); } q.restore(); }
  if (G.crown > 0) { const k = pop(G.crown); q.save(); q.translate(0, top - 6 * s); q.scale(k, k); q.beginPath(); q.moveTo(-60 * s, 0); q.lineTo(-70 * s, -70 * s); q.lineTo(-30 * s, -36 * s); q.lineTo(0, -84 * s); q.lineTo(30 * s, -36 * s); q.lineTo(70 * s, -70 * s); q.lineTo(60 * s, 0); q.closePath();
    const cg = q.createLinearGradient(0, -84 * s, 0, 0); cg.addColorStop(0, '#ffe680'); cg.addColorStop(1, '#e0a020'); q.fillStyle = cg; q.fill(); q.lineWidth = 5 * s; q.strokeStyle = BRN; q.stroke(); for (const cx of [-34, 0, 34]) { q.fillStyle = cx ? '#4ae0ff' : '#ff4a6a'; q.beginPath(); q.arc(cx * s, -16 * s, 8 * s, 0, TAU); q.fill(); } q.restore(); }
  q.restore(); }
const SLOTX = [200, 470, 740], SLOTY = 470, CW = 230, CH = 300, MX = 470, MY = 1190, MS = 1.55;
function rpgScene(t, dt, times, o = {}) {   // times[i] = when card i lands in its slot
  gameBg(t); const G = {};
  times.forEach((t0, i) => { const [ic, t1, t2, key] = GEAR[i]; G[key] = clamp((dt - t0 - .2) / .5, 0, 1); });
  screen(); mascot(g, MX, MY, MS, t, o.face || (dt > times[0] + .3 ? 'happy' : 'open'), { hop: o.hop }); gear(g, MX, MY - (o.hop ? Math.abs(Math.sin(t * 8)) * 22 * MS : 0), MS, o.full ? { mic: 1, shades: 1, crown: 1 } : G);
  if (o.slots !== false) times.forEach((t0, i) => { const [ic, t1, t2] = GEAR[i], x = SLOTX[i]; slot(x, SLOTY, CW, CH); const f = eo(seg(dt, t0 - .35, t0)); if (f <= 0) return;
    skillCard(x, lerp(H + 200, SLOTY, f), CW, CH, ic, t1, t2, 1, { rot: (1 - f) * (i - 1) * .5 }); burst(x, SLOTY, clamp((dt - t0) / .4, 0, 1)); burst(MX, MY - 200, clamp((dt - t0 - .2) / .5, 0, 1), '160,140,255'); }); }
function levelUp(dt, t0, t1, from = 30) {   // a game-like badge: LVL n → n+1, an XP bar fills
  const k = eo(seg(dt, t0 - .1, t0 + .25)); if (k <= 0) return; const up = ss(seg(dt, t1 - .05, t1 + .2)), x = 470, y = 470;
  screen(); g.save(); g.globalAlpha = k; g.translate(x, y); g.scale(.85 + .15 * k + .08 * Math.sin(Math.PI * up), .85 + .15 * k + .08 * Math.sin(Math.PI * up));
  if (up > 0) { g.save(); g.globalAlpha = k * .6 * up; g.rotate(dt * .4); for (let i = 0; i < 12; i++) { g.rotate(TAU / 12); g.fillStyle = 'rgba(255,210,58,.35)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(-40, -520); g.lineTo(40, -520); g.closePath(); g.fill(); } g.restore(); }
  g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 40; rr(-300, -150, 600, 300, 34); g.fillStyle = 'rgba(16,24,46,.96)'; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 8; g.strokeStyle = '#ffd23a'; g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 48px Rubik'; g.fillStyle = 'rgba(255,255,255,.8)'; g.fillText('УРОВЕНЬ', 0, -92);
  g.font = '900 150px Rubik'; g.fillStyle = up > .5 ? '#ffd23a' : '#fff'; g.fillText(String(up > .5 ? from + 1 : from), 0, 6);
  const f = up > .5 ? .08 : clamp((dt - t0) / Math.max(.2, t1 - t0), 0, 1) * .98; rr(-240, 100, 480, 26, 13); g.fillStyle = 'rgba(255,255,255,.12)'; g.fill(); rr(-240, 100, Math.max(26, 480 * f), 26, 13); g.fillStyle = GREEN; g.fill();
  if (up > 0) { g.globalAlpha = k * up; g.font = '900 44px Rubik'; g.fillStyle = GREEN; g.lineWidth = 10; g.strokeStyle = '#0a0a10'; g.strokeText('LEVEL UP!', 0, 200 + (1 - up) * 20); g.fillText('LEVEL UP!', 0, 200 + (1 - up) * 20); }
  g.restore(); }
// ---- the phone with a finished video
function readyVideo(t, dt, t0) { g.fillStyle = '#0b0f1c'; g.fillRect(0, 0, W, H); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1b1838'); gr.addColorStop(1, '#3a1f40'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.fillStyle = '#e8443c'; g.beginPath(); g.arc(110, 200, 18, 0, TAU); g.fill(); ui('ИСТОРИЯ', 145, 200, 44, '#fff', 800, 'left', 4);
  mascot(g, 540, 1180, 2.4, t, 'happy', { waveArm: 1 }); gear(g, 540, 1180, 2.4, { mic: 1, shades: 1, crown: 1 });
  g.font = '900 110px Rubik'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 22; g.strokeStyle = '#000'; g.strokeText('А ИЛИ Б?', 540, 1440); g.fillStyle = '#ffe23a'; g.fillText('А ИЛИ Б?', 540, 1440);
  rr(80, 1640, 920, 16, 8); g.fillStyle = 'rgba(255,255,255,.25)'; g.fill(); rr(80, 1640, 920 * clamp((dt - t0) / 1.2, 0, 1), 16, 8); g.fillStyle = '#e8443c'; g.fill();
  const k = ss(seg(dt, t0 + 1.1, t0 + 1.4)); if (k > 0) { g.save(); g.globalAlpha = k; g.translate(540, 700); g.scale(.8 + .2 * k, .8 + .2 * k); rr(-330, -90, 660, 180, 40); g.fillStyle = 'rgba(26,170,90,.96)'; g.fill(); g.font = '900 96px Rubik'; g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.fillText('✓ ГОТОВО', 0, 8); g.restore(); } }
function chip(txt, x, y, a, col = GREEN) { if (a <= 0) return; screen(); g.save(); g.globalAlpha = a; g.font = `800 48px ${MONO}`; const w = g.measureText(txt).width + 60; g.translate(x - 30 * (1 - a), y); rr(0, 0, w, 90, 20); g.fillStyle = 'rgba(13,17,23,.95)'; g.fill(); g.lineWidth = 4; g.strokeStyle = col; g.stroke(); g.fillStyle = col; g.textBaseline = 'middle'; g.fillText(txt, 30, 48); g.restore(); }
function sticker(txt, x, y, a, col = '#fff', bg = '#e8443c', rot = -.06, sz = 44) { if (a <= 0) return; screen(); g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot); const k = 1.4 - .4 * eo(a); g.scale(k, k); g.font = `900 ${sz}px Rubik`; const w = g.measureText(txt).width + 50;
  rr(-w / 2, -sz * .85, w, sz * 1.7, 18); g.fillStyle = bg; g.fill(); g.lineWidth = 6; g.strokeStyle = '#0a0a10'; g.stroke(); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 0, 3); g.restore(); }
// ---------------------------------------------------------------- captions: 2 words, heavy; the guy white, Claude Code amber, key words yellow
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

// ---------------------------------------------------------------- frame (no fade-in: the first frame must already hook)
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const O = shot(Math.min(t, DUR - .01)); O.forEach(f => { screen(); g.save(); f(); g.restore(); }); grain(t, .05);
  screen();
  for (const c of CUTS()) { const d = t - c; if (d > -.05 && d < .08) { g.fillStyle = `rgba(255,255,255,${.16 * (1 - Math.abs(d - .015) / .065)})`; g.fillRect(0, 0, W, H); } }
  captions(t);
}
const CUTS = (() => { let c = null; return () => c || (c = BEATS.slice(1).filter(([, n]) => n !== 'day47').map(([, n]) => b0(n))); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  const WTs = (id, i) => WT(id, i);
  ev.push({ t: 0, type: 'sting' }); ev.push({ t: at('day1', .2), type: 'pop' });
  ev.push({ t: at('day47', 0), type: 'whoosh' }); ev.push({ t: at('day47', .55), type: 'hit' });
  ev.push({ t: at('cc', .02), type: 'hit' }); ev.push({ t: at('ask', .05), type: 'pop' });
  for (const i of [2, 6, 13]) { ev.push({ t: WTs('v5', i) - .3, type: 'whoosh' }); ev.push({ t: WTs('v5', i), type: 'pop' }); ev.push({ t: WTs('v5', i) + .25, type: 'ding' }); }
  ev.push({ t: WTs('v6', 1), type: 'pop' }); ev.push({ t: WTs('v6', 2), type: 'whoosh' }); ev.push({ t: WTs('v6', 2) + 1.15, type: 'ding' });
  ev.push({ t: WTs('v8', 1), type: 'pop' }); ev.push({ t: WTs('v8', 6), type: 'ding' });
  ev.push({ t: WTs('v10', 1) - .1, type: 'whoosh' }); ev.push({ t: WTs('v10', 1) + .35, type: 'hit' }); ev.push({ t: WTs('v10', 0) + (DURS.v10 ?? 2) + .15, type: 'pop' });
  for (const c of CUTS()) ev.push({ t: c - .1, type: 'whoosh' });
  return ev;
}
function events() {
  const ev = epEvents();
  VO.forEach(v => ev.push({ t: v.t, type: 'vo', id: v.id }));
  for (const [k, v] of Object.entries(BT)) ev.push({ t: v.t0, type: 'cue', name: k });
  return ev.sort((a, b) => a.t - b.t);
}
await document.fonts.load('900 96px Rubik'); await document.fonts.load('700 40px Rubik');
window.render = render; window.DUR = DUR; window.EV = events();
window.SUBS_CUES = VO.map(v => { const [a, b] = span(v); return { t0: a, t1: b, text: v.text }; });
render(+(QS.get('t') ?? 5)); window.READY = true;
