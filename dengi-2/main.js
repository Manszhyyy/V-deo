// «Лёгкие деньги» · Серия 2 (viewers chose А) — Арман blocks the «Куратор», snaps the SIM card and throws it away. Two quiet days… then the Куратор finds the new number,
// knows his school and his mum, demands a made-up «debt» — and calls his mum. Cautionary story; no how-to details; fictional people only; no real brands.
// Picture: flat illustrated 2D (natural proportions, big expressive eyes, clean outline), a moving camera with parallax; phone screens float over the scene as cards.
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

const EP = { title: 'ЛЁГКИЕ ДЕНЬГИ · СЕРИЯ 2', next: 'Серия 3 — по вашему выбору' };
const BEATS = [['v1', 'block', 5.0], ['v2', 'sim', 4.4], ['v3', 'newnum', 3.3], ['v4', 'calm', 3.6], ['v5', 'school', 4.3], ['v6', 'msg', 5.4], ['v7', 'smart', 3.9], ['v8', 'knows', 4.5],
  ['v9', 'debt', 4.2], ['v11', 'none', 3.6], ['v12', 'call', 4.8], ['v13', 'look', 4.1], ['v14', 'who', 3.0], ['v15', 'hide', 4.2], ['v10', 'choice']];
const CH = [['А', 'Рассказать маме и пойти в полицию', '#ff4a4a'], ['Б', 'Соврать маме и найти деньги самому', '#4ad0ff']];
const RED = { v1: ['заблокировал', 'куратора.'], v2: ['сломал', 'выкинул'], v3: ['новая', 'жизнь.'], v4: ['исчезла.', 'тихо.'], v5: ['смеялся'], v6: ['чёрный', 'кот.'], v8: ['школу.', 'маму.'],
  v11: ['двух.'], v12: ['незнакомый', 'номер.'], v13: ['посмотрела'], v15: ['мало.', 'спрячешься.'] };
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text]));
const BT = {}, VO = []; { let tc = 0;
  for (const [id, shot, minD] of BEATS) { const d = id ? (DURS[id] ?? 3) : 0, t0 = tc, t1 = t0 + Math.max(id ? d + .35 : 0, minD || 0); BT[shot] = { t0, t1 }; if (id) VO.push({ id, t: t0 + .1, text: TEXT[id] }); tc = t1; } }
const T = { choice: BT.choice.t0 };
const V10D = 2.6;   // the last line is only «Что мне делать?»; the two options are read from the cards
const DUR = +(BT.choice.t0 + V10D + 3.4).toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };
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
let CLOCK = '23:47';
function statusBar(time = CLOCK, col = '#fff') { ui(time, 80, 62, 34, col, 600); g.fillStyle = col; for (let i = 0; i < 4; i++) g.fillRect(842 + i * 15, 70 - i * 7, 10, 10 + i * 7); g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); g.roundRect(918, 48, 58, 28, 8); g.stroke(); g.fillRect(923, 53, 34, 18); g.fillRect(978, 56, 5, 12); }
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
  ls.forEach((s, i) => ui(s, x + 34, y + (m.img ? ih + 20 : 0) + 46 + i * 52, 38, '#fff', 500)); ui((m.time || CLOCK) + (m.me ? '  ✓✓' : ''), x + w - 26, y + h - 26, 24, m.me ? '#8fd4b4' : '#7d8fa3', 500, 'right'); g.restore(); return h; }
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
function faceShape(p, x, y, s) { p.save(); p.translate(x, y); p.scale(s * 1.7, s * 1.7); head(p, 0, 0, LOOKS.arman, { e: 'neutral' }); p.restore(); }   // the passport photo (shown pixelated)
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
function curtains(op) { g.save(); for (const sd of [-1, 1]) { const cw = lerp(560, 110, op), x0 = sd < 0 ? 0 : W - cw; const gr = g.createLinearGradient(x0, 0, x0 + cw, 0); const c1 = 'rgba(70,30,48,.98)', c2 = 'rgba(110,50,74,.97)';
  gr.addColorStop(0, sd < 0 ? c1 : c2); gr.addColorStop(1, sd < 0 ? c2 : c1); g.fillStyle = gr; g.fillRect(x0 - 20, -20, cw + 20, H + 40); g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 8; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(x0 + i * cw / 5, 0); g.lineTo(x0 + i * cw / 5, H); g.stroke(); }
  g.lineWidth = 10; g.strokeStyle = '#2a1c22'; g.beginPath(); g.moveTo(sd < 0 ? cw : x0, 0); g.lineTo(sd < 0 ? cw : x0, H); g.stroke(); } g.restore(); }
function winFrame() { g.save(); const fc = '#e8e4dc'; g.fillStyle = fc; g.fillRect(0, 0, W, 60); g.fillRect(0, H - 120, W, 120); g.fillRect(0, 0, 40, H); g.fillRect(W - 40, 0, 40, H); g.fillRect(250, 0, 30, H); g.fillRect(0, 640, 265, 30);
  g.strokeStyle = '#2a1c22'; g.lineWidth = 8; g.strokeRect(40, 60, 210, H - 180); g.strokeRect(280, 60, W - 320, H - 180);
  g.globalCompositeOperation = 'screen'; g.strokeStyle = 'rgba(160,190,255,.10)'; g.lineWidth = 80; g.beginPath(); g.moveTo(300, 900); g.lineTo(900, 200); g.stroke(); g.restore(); }

// ---------------------------------------------------------------- the hero in his room (the same spot for all phone shots)
function armanBed(q, face, o = {}) {
  person(q, 330, 1430, 1, { pose: { sit: true, thighK: .22, legs: [[-.06, .06], [.06, -.06]], arms: o.arms || [[-.08, -.85], [-.55, -2.1]], armsFront: [1, 1], headTilt: o.tilt ?? .12, turn: o.turn ?? -.3 }, face, holdPhone: o.noPhone ? undefined : 1, screen: { lit: 1, rot: -.4, col: o.scr } });
  if (!o.noPhone) PL.glow(q, 330, 760, 280, o.glow || 'rgba(140,200,255,.38)');
}
function room(t, face, c0, c1, u, o = {}) {   // c0/c1 = [x, y, k] camera start/end
  cam(K(u, c0[0], c1[0]), K(u, c0[1], c1[1]), K(u, c0[2], c1[2]), t, o.sh ?? .4); PL.bedroom(g, { lamp: o.lamp ?? .8 }); armanBed(g, face, o);
  if (o.fg !== false) { const x = K(u, c0[0], c1[0]); screen(); g.save(); g.globalAlpha = .9; g.fillStyle = '#0c0a14'; g.beginPath(); g.ellipse(980 + (600 - x) * 1.2, 1900, 260, 180, 0, 0, 7); g.fill(); g.restore(); }   // a dark out-of-focus edge of the desk in front: parallax
  grade('rgba(30,50,120,.35)', .55);
}
const CHAT = {
  offer: [[.3, { text: 'Привет 👋' }], [2.1, { text: 'Есть лёгкая работа.\nКурьер.' }], [3.6, { text: 'От 50 000 ₸ в день 💸' }]],
  curator: [[.2, { me: 1, text: 'Здравствуйте, я по работе' }], [1.3, { text: 'Привет. Имена нам не нужны.' }], [2.4, { text: 'Делай, что скажу —\nи будешь при деньгах.' }]],
};
const SNAP = {};
function snapCanvas(name, w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d'); fn(q, w, h); SNAP[name] = c; return c; }
const selfieMsg = (x, y, w, h) => { if (SNAP.selfie) g.drawImage(SNAP.selfie, x, y, w, h); };

// the selfie: a 1080×1440 frame (scaled into w×h) — me on the bed, worried, holding the passport next to my face
function selfie(q, x0, y0, w, h, t = 0) {
  q.save(); q.beginPath(); q.rect(x0, y0, w, h); q.clip(); q.translate(x0, y0); q.scale(w / 1080, h / 1440);
  if (!SNAP.roomSoft) snapCanvas('roomSoft', 270, 360, (c) => { setCam(c, 520, 900, .25 * 1.0, 270, 360); PL.bedroom(c, { lamp: 1 }); });
  q.drawImage(SNAP.roomSoft, -40, -40, 1160, 1520); q.fillStyle = 'rgba(20,30,70,.25)'; q.fillRect(0, 0, 1080, 1440);
  const br = Math.sin(t * 1.3) * 6; person(q, 640, 2500 + br, 2.3, { pose: { arms: [[-1.2, 3.98], [.25, .1]], armsFront: [1, 0], headTilt: -.04 }, face: { e: 'worry' },
    holdItem: { hand: 0, under: true, draw: (c, pt) => passportPage(c, pt[0] + 8, pt[1] - 52, 150, -.06, 1) } });
  q.fillStyle = 'rgba(160,200,255,.12)'; q.fillRect(0, 0, 1080, 1440); q.restore();
}

// ---------------------------------------------------------------- classmates
const KIDS_BACK = [[260, 'kid4', 'happy', .3], [640, 'kid5', 'smirk', -.2], [1030, 'kid1', 'happy', .2], [1400, 'kid2', 'neutral', -.3]];
const KIDS_FRONT = [[250, 'kid3', 'happy', .4], [1180, 'kid1', 'smirk', -.4], [1500, 'kid2', 'happy', -.2]];
const SIT_LEGS = [[-.06, .06], [.06, -.06]], TK = .22;
function pupil(q, x, gy, s, look, e, turn, phone, t) {
  PL.chairBack(q, x, gy, s); const sway = Math.sin(t * 1.3 + x) * .04;
  person(q, x, gy, s, { look: LOOKS[look], pose: { sit: true, thighK: TK, legs: SIT_LEGS, arms: phone ? [[-.25, 2.45], [.3, -2.6]] : [[-.25, 2.45], [.25, -2.45]], armsFront: [1, 1], turn, headTilt: sway }, face: { e, look: turn * 2 }, holdPhone: phone ? 1 : undefined, screen: { lit: 1, rot: .2, col: '#ffe2f0' } });
  PL.schoolDesk(q, x, gy, s);
}
function classScene(q, t, armanFace = 'sad') {
  PL.classroom(q);
  for (const [x, lk, e, tn] of KIDS_BACK) pupil(q, x, 1300, .74, lk, e, tn, true, t);
  pupil(q, KIDS_FRONT[0][0], 1640, .95, KIDS_FRONT[0][1], KIDS_FRONT[0][2], KIDS_FRONT[0][3], true, t);
  PL.chairBack(q, 720, 1640, .95); person(q, 720, 1640, .95, { pose: { sit: true, thighK: TK, legs: SIT_LEGS, arms: [[-.25, 2.45], [.25, -2.45]], armsFront: [1, 1], headTilt: -.06 }, face: { e: armanFace, lookY: 1, look: -.3 } }); PL.schoolDesk(q, 720, 1640, .95);
  for (const [x, lk, e, tn] of KIDS_FRONT.slice(1)) pupil(q, x, 1640, .95, lk, e, tn, true, t);
}

// ---------------------------------------------------------------- episode 2 props: the SIM card (whole or snapped), the trash bin, the lock screen
function simCard(q, x, y, s, rot = 0, part = 0) {   // part: 0 whole, 1 left half, 2 right half
  q.save(); q.translate(x, y); q.rotate(rot); q.scale(s, s); q.beginPath();
  if (part === 0) { q.moveTo(-50, -66); q.lineTo(26, -66); q.lineTo(50, -42); q.lineTo(50, 66); q.lineTo(-50, 66); q.closePath(); }
  else if (part === 1) { q.moveTo(-50, -66); q.lineTo(-2, -66); q.lineTo(6, -30); q.lineTo(-6, 0); q.lineTo(8, 30); q.lineTo(-2, 66); q.lineTo(-50, 66); q.closePath(); }
  else { q.moveTo(-2, -66); q.lineTo(26, -66); q.lineTo(50, -42); q.lineTo(50, 66); q.lineTo(-2, 66); q.lineTo(8, 30); q.lineTo(-6, 0); q.lineTo(6, -30); q.closePath(); }
  q.fillStyle = '#f2f2f6'; q.fill(); q.lineWidth = 6; q.strokeStyle = '#2a1c22'; q.stroke(); q.save(); q.clip();
  q.beginPath(); q.roundRect(-30, -20, 60, 56, 8); q.fillStyle = '#e8c04a'; q.fill(); q.lineWidth = 4; q.stroke(); q.beginPath(); q.moveTo(-30, 8); q.lineTo(30, 8); q.moveTo(0, -20); q.lineTo(0, 36); q.stroke(); q.restore(); q.restore(); }
function trashBin(q, x, y, s = 1) {   // a green yard bin, seen from the front; (x, y) = bottom centre
  q.save(); q.translate(x, y); q.scale(s, s); q.fillStyle = 'rgba(0,0,0,.25)'; q.beginPath(); q.ellipse(0, 4, 130, 18, 0, 0, 7); q.fill();
  q.beginPath(); q.moveTo(-100, -260); q.lineTo(100, -260); q.lineTo(86, 0); q.lineTo(-86, 0); q.closePath(); q.fillStyle = '#2f6a4a'; q.fill(); q.lineWidth = 7; q.strokeStyle = '#1d1519'; q.stroke();
  q.strokeStyle = 'rgba(0,0,0,.25)'; q.lineWidth = 6; for (const xx of [-50, 0, 50]) { q.beginPath(); q.moveTo(xx, -230); q.lineTo(xx * .9, -30); q.stroke(); }
  q.beginPath(); q.roundRect(-116, -290, 232, 36, 10); q.fillStyle = '#245a3c'; q.fill(); q.lineWidth = 7; q.strokeStyle = '#1d1519'; q.stroke();
  q.fillStyle = '#eef3fb'; q.beginPath(); q.ellipse(0, -290, 110, 14, 0, Math.PI, 0); q.fill(); q.restore(); }
function lockScreen(time, date, nt) { const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#24345a'); bg.addColorStop(1, '#0c1220'); g.fillStyle = bg; g.fillRect(0, 0, W, H); statusBar(time);
  ui(date, W / 2, 330, 38, 'rgba(255,255,255,.85)', 500, 'center'); ui(time, W / 2, 480, 220, '#fff', 200, 'center'); if (nt) nt(); }
function callScreen(t, name, sub) { const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#3a2a3a'); bg.addColorStop(1, '#120c14'); g.fillStyle = bg; g.fillRect(0, 0, W, H); statusBar('20:41');
  const p = (t * 1.2) % 1; g.strokeStyle = `rgba(255,255,255,${.35 * (1 - p)})`; g.lineWidth = 6; g.beginPath(); g.arc(W / 2, 520, 130 + p * 90, 0, TAU); g.stroke();
  avatar(W / 2, 520, 130, 'num'); ui(name, W / 2, 760, 64, '#fff', 600, 'center'); ui(sub, W / 2, 840, 38, 'rgba(255,255,255,.7)', 500, 'center');
  for (const [x, col, rot] of [[290, '#e8443c', 2.35], [790, '#2fbf5a', 0]]) { g.fillStyle = col; g.beginPath(); g.arc(x, H - 330, 92, 0, TAU); g.fill(); g.save(); g.translate(x, H - 330); g.rotate(rot); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-40, -14, 80, 28, 14); g.fill(); g.restore(); }
  ui('Отклонить', 290, H - 200, 32, '#fff', 500, 'center'); ui('Ответить', 790, H - 200, 32, '#fff', 500, 'center'); }
function profile(dt, blocked) {   // the Куратор's contact page with «Заблокировать»
  g.fillStyle = '#0d141c'; g.fillRect(0, 0, W, H); g.fillStyle = '#17212b'; g.fillRect(0, 0, W, 760); statusBar('00:12');
  avatar(W / 2, 360, 150, 'cat'); ui('Куратор', W / 2, 590, 64, '#fff', 600, 'center'); ui(blocked ? 'заблокирован' : 'был(а) недавно', W / 2, 660, 36, blocked ? '#ff6a6a' : '#7d8fa3', 500, 'center');
  const rows = [['Отправить сообщение', '#6ab3f3'], ['Без звука', '#6ab3f3'], ['Очистить историю', '#6ab3f3']]; rows.forEach(([s, c], i) => { rrf(40, 820 + i * 130, W - 80, 110, 24, '#17212b'); ui(s, 90, 875 + i * 130, 40, c, 500); });
  const press = ss(seg(dt, 1.3, 1.45)) * (1 - ss(seg(dt, 1.55, 1.75))); rrf(40, 1240, W - 80, 120, 24, blocked ? '#3a1a1e' : `rgba(${Math.round(23 + 120 * press)},33,43,1)`);
  ui(blocked ? '✓  Пользователь заблокирован' : 'Заблокировать', blocked ? 90 : W / 2, 1300, 44, '#ff5a5a', 700, blocked ? 'left' : 'center');
  if (!blocked && dt > .9) { const a = ss(seg(dt, .9, 1.2)) * (1 - ss(seg(dt, 1.6, 1.8))); g.fillStyle = `rgba(255,255,255,${.35 * a})`; g.beginPath(); g.arc(W / 2 + 140, 1310, 60 * (1 - .3 * press), 0, TAU); g.fill(); } }
const MUMN = 'Айгерим';
const CHAT2 = {
  msg: [[2.3, { text: 'Привет, Арман 🙂' }]],
  smart: [[0, { text: 'Привет, Арман 🙂' }], [.25, { text: 'Номер сменил? Умный.' }], [1.9, { text: 'Но паспорт ты не сменишь.', img: selfieMsg, ih: 520 }]],
  knows: [[0, { text: 'Но паспорт ты не сменишь.', img: selfieMsg, ih: 520 }], [.3, { text: 'Школа № 48, 9 «Б».' }], [2.9, { text: `Маму зовут ${MUMN}, да? 🙂` }]],
};
function kitchenMum(t, o = {}) {   // mum at the kitchen table; o.call = phone at her ear, o.turn = head towards the door, o.e = her face
  const MP = { look: LOOKS.mum, pose: { sit: true, thighK: TK, legs: SIT_LEGS, arms: o.call ? [[-.22, 1.5], [2.0, -3.75]] : [[-.22, 1.5 + Math.sin(t * 1.6) * .05], [.22, -1.5]], armsFront: [1, 1], headTilt: o.call ? -.08 : .1, turn: o.turn ?? 0 },
    face: { e: o.e || 'tired', lookY: o.lookY ?? 1.3, look: o.look ?? 0 }, holdPhone: o.call ? 1 : undefined, screen: { lit: 1, rot: 0, col: '#ffe8d0' } };
  person(g, 800, 1560, 1.0, MP); PL.kitchenTable(g); person(g, 800, 1560, 1.0, { ...MP, armsOnly: true });
  if (o.ring !== undefined) { const r = o.ring; g.save(); g.translate(930, 1222); g.rotate(-.1 + Math.sin(t * 40) * .05 * r); rrf(-34, -16, 68, 32, 8, '#16161c'); g.fillStyle = r ? '#bfe0ff' : '#334'; g.fillRect(-28, -11, 56, 22); g.restore(); if (r) PL.glow(g, 930, 1222, 160, 'rgba(160,210,255,.55)'); }
}
function doorway(t, face) {   // me in the dark doorway on the right
  g.fillStyle = '#16121c'; g.fillRect(1140, 700, 300, 960); g.lineWidth = 8; g.strokeStyle = '#2a1c22'; g.strokeRect(1140, 700, 300, 960);
  person(g, 1290, 1680, .95, { pose: { arms: [[-.06, -.1], [.3, .9]], armsFront: [0, 1], headTilt: .05, turn: -.5 }, face });
  g.fillStyle = '#7a5a40'; g.fillRect(1400, 680, 60, 1000); g.lineWidth = 7; g.strokeStyle = '#2a1c22'; g.strokeRect(1400, 680, 60, 1000); }
function classClose(t, face, k0, k1, u, sh = .3) { const k = K(u, k0, k1); cam(720 + 240 / k, 975 - 240 / k, k, t, sh); classScene2(g, t, face); grade('rgba(255,230,190,.18)', .45); }
function classScene2(q, t, face) {   // the class, with my face set from outside
  PL.classroom(q);
  for (const [x, lk, e, tn] of KIDS_BACK) pupil(q, x, 1300, .74, lk, e, tn, true, t);
  pupil(q, KIDS_FRONT[0][0], 1640, .95, KIDS_FRONT[0][1], KIDS_FRONT[0][2], KIDS_FRONT[0][3], true, t);
  PL.chairBack(q, 720, 1640, .95); person(q, 720, 1640, .95, { pose: { sit: true, thighK: TK, legs: SIT_LEGS, arms: face.phone ? [[-.25, 2.45], [.3, -2.6]] : [[-.25, 2.45], [.25, -2.45]], armsFront: [1, 1], headTilt: face.tilt ?? -.06 }, face, holdPhone: face.phone ? 1 : undefined, screen: { lit: 1, rot: .2, col: '#cfe6ff' } }); PL.schoolDesk(q, 720, 1640, .95);
  for (const [x, lk, e, tn] of KIDS_FRONT.slice(1)) pupil(q, x, 1640, .95, lk, e, tn, true, t);
}

// ---------------------------------------------------------------- the shots (each returns overlay drawers, run in screen space after the picture)
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), D = b1(s) - b0(s), u = clamp(dt / D, 0, 1), O = [];
  CLOCK = ['msg', 'smart', 'knows', 'debt'].includes(s) ? '11:24' : s === 'call' ? '20:41' : '23:47';
  switch (s) {
    case 'block': {   // «Вы выбрали А»: on the bed at night I open his profile and press «Заблокировать»
      room(t, { e: 'determined', lookY: 1, look: .4 }, [620, 920, 1.25], [590, 880, 1.38], u, { lamp: .5 });
      O.push(() => { phoneCard(() => profile(dt - 1.3, dt > 2.9), eo(seg(dt, 1.1, 1.5)));
        tag('СЕРИЯ 2', 'ВЫ ВЫБРАЛИ А', 70, 250, ss(seg(dt, 0, .3)) * (1 - ss(seg(dt, 1.0, 1.25))), '#ff4a4a');
        if (dt > 2.9) stamp('ЗАБЛОКИРОВАН', 470, 1250, '#ff3b3b', ss(seg(dt, 2.9, 3.2)), 70); });
      break; }
    case 'sim': {
      if (dt < 2.0) {   // close-up: the SIM card in my fingers… snap
        soft(c => { PL.bedroom(c, { lamp: .6 }); }, 520, 900, 1.6); grade('rgba(30,50,120,.35)', .6);
        const sn = eo(seg(dt, 1.0, 1.35)), sh = dt < 1.0 ? Math.sin(t * 50) * 3 * seg(dt, .5, 1.0) : 0;
        O.push(() => { g.save(); g.translate(sh, 0);
          for (const sd of [-1, 1]) { const ang = sd * (-.25 * sn); g.save(); g.translate(470 + sd * 230, 960 + 40 * sn); g.rotate(sd * .5 + ang); g.fillStyle = '#eec3a0'; g.strokeStyle = '#1d1519'; g.lineWidth = 9;
            g.beginPath(); g.ellipse(0, 0, 70, 120, 0, 0, TAU); g.fill(); g.stroke(); g.fillStyle = '#e8b896'; g.beginPath(); g.ellipse(-sd * 10, -60, 40, 34, 0, 0, TAU); g.fill(); g.restore(); }
          if (sn <= 0) simCard(g, 470, 940, 2.6, 0, 0); else { simCard(g, 470 - 30 * sn, 940 + 30 * sn, 2.6, -.35 * sn, 1); simCard(g, 470 + 30 * sn, 940 + 30 * sn, 2.6, .35 * sn, 2); }
          g.restore(); flash(.5 * (1 - ss(seg(dt, 1.0, 1.25))) * (dt > 1.0 ? 1 : 0)); });
      } else {   // the yard: I drop the two halves into the bin by our entrance
        const d = dt - 2.0; cam(K(d / 2.3, 1060, 1110), K(d / 2.3, 1200, 1240), K(d / 2.3, 1.5, 1.65), t, .3); PL.yard(g, {}); trashBin(g, 1000, 1440, .62);
        person(g, 1230, 1470, .62, { pose: { arms: [[-lerp(1.3, 1.5, ss(seg(d, .3, .6))), .2], [.12, .1]], armsFront: [1, 0], headTilt: .12, turn: -.3 }, face: { e: 'determined', look: -1, lookY: 1 } });
        for (const [k, dx] of [[1, -14], [2, 18]]) { const f = seg(d, .55 + k * .1, .95 + k * .1); if (f < 1) simCard(g, 975 + dx * .5 + dx * f, lerp(1060, 1290, f * f), .3, f * 3 * (k === 1 ? -1 : 1), k); }
        grade('rgba(20,30,90,.4)', .55); }
      break; }
    case 'newnum': {   // a new SIM, a new number
      room(t, { e: 'happy', lookY: 1, look: .4 }, [620, 900, 1.3], [600, 880, 1.36], u, { lamp: .9, glow: 'rgba(160,220,255,.4)' });
      O.push(() => phoneCard(() => lockScreen('10:05', 'среда, 10 декабря', () => notif(700, 'Настройки', 'Новая SIM-карта', '+7 7•• ••• •• 52  ·  активна', eo(seg(dt, .3, .6)), '#4a8a5a')), eo(seg(dt, 0, .45))));
      break; }
    case 'calm': {   // two quiet days: from my window the yard is empty — no car
      const k = seg(dt, 0, D); cam(K(k, 1150, 1220), K(k, 1250, 1300), K(k, 1.2, 1.35), t, .25); PL.yard(g, {}); grade('rgba(20,30,90,.35)', .45);
      O.push(() => { winFrame(); curtains(1); const a = ss(seg(dt, .2, .5)) * (1 - ss(seg(dt, 1.6, 1.8))), b = ss(seg(dt, 1.8, 2.1));
        bigCard('ДЕНЬ 1', '', 980, '#fff', a, 110, 540); bigCard('ДЕНЬ 2', '', 980, '#fff', b, 110, 540); });
      break; }
    case 'school': {   // back to normal: I laugh with the boys at break
      cam(K(u, 900, 760), K(u, 1250, 1300), K(u, 1.15, 1.45), t, .3); classScene2(g, t, { e: dt < 1.4 ? 'neutral' : 'happy', look: -.6, tilt: dt > 1.4 ? Math.sin(t * 9) * .04 : -.06 }); grade('rgba(255,230,190,.2)', .35);
      break; }
    case 'msg': {   // day three, in class: a message on the new number. A black cat avatar.
      classClose(t, { e: dt < 3.2 ? 'neutral' : 'shock', look: .3, lookY: 1, phone: 1 }, 1.5, 1.8, u);
      O.push(() => { tag('ДЕНЬ 3', 'НОВЫЙ НОМЕР', 70, 250, ss(seg(dt, .1, .4)) * (1 - ss(seg(dt, 1.6, 1.9))));
        if (dt > 1.6) phoneCard(() => chat(dt, t, 'Неизвестный', 'в сети', 'cat', CHAT2.msg, ''), eo(seg(dt, 1.6, 2.0)), { rot: -.03 });
        if (dt > 3.3) { tint('rgba(120,0,0,A)', .18 * ss(seg(dt, 3.3, 3.6))); } });
      break; }
    case 'smart': case 'knows': {   // he found the new number; he knows my school and mum
      classClose(t, { e: 'scared', look: .3, lookY: 1, phone: 1, sweat: s === 'knows' ? 1 : 0 }, s === 'smart' ? 1.8 : 1.9, s === 'smart' ? 1.9 : 2.1, u, s === 'knows' ? .8 : .4);
      O.push(() => { const sh = s === 'knows' ? Math.sin(t * 26) * 3 : 0; g.save(); g.translate(sh, 0); phoneCard(() => chat(dt, t, 'Неизвестный', 'в сети', 'cat', CHAT2[s], ''), 1, { rot: -.03 }); g.restore();
        tint('rgba(120,0,0,A)', .16 + .06 * Math.sin(t * 7)); });
      break; }
    case 'debt': {   // «you owe us for the shift you skipped: 200 000. Deadline — Friday»
      soft(c => classScene2(c, t, { e: 'scared', phone: 1 }), 740, 1300, 1.9);
      O.push(() => { tint('rgba(70,0,0,A)', .55); vignette(.8); avatar(470, 520, 120, 'cat'); bigCard('200 000 ₸', 'срок — пятница', 900, '#ff3a3a', ss(seg(dt, .5, .9)), 150, 470);
        bigText('ДОЛГ', 1210, 90, '#fff', ss(seg(dt, 1.2, 1.5)), dt % .7 < .1 ? dt : 0); });
      break; }
    case 'none': {   // at home on the bed: all I have is pocket change
      cam(K(u, 420, 384), K(u, 640, 600), K(u, 1.22, 1.4), t, .3); PL.bedroom(g, { lamp: .5 });
      person(g, 330, 1430, 1, { pose: { sit: true, thighK: .22, legs: [[-.06, .06], [.06, -.06]], arms: [[-.25, 3.0], [.25, -3.0]], armsFront: [1, 1], headTilt: .05 + Math.sin(t * 1.2) * .03, lean: .02 }, face: { e: 'sad', lookY: .8, look: -.2 } });
      grade('rgba(30,50,120,.4)', .6);
      O.push(() => { bigCard('200 000 ₸', 'нужно', 470, '#ff3a3a', ss(seg(dt, .1, .4)), 110); bigCard('1 850 ₸', 'у меня', 760, '#fff', ss(seg(dt, 1.4, 1.7)), 110); });
      break; }
    case 'call': {   // evening, the kitchen: mum's phone rings — an unknown number
      const k = seg(dt, 0, D); cam(K(k, 1100, 900), K(k, 1000, 1100), K(k, 1.3, 1.35), t, .3); PL.kitchen(g); doorway(t, { e: 'worry', look: -1.2, lookY: .6 });
      kitchenMum(t, { e: 'tired', ring: dt > .4 && dt < 4.4 ? 1 : 0, look: .6, lookY: 1.4 }); grade('rgba(255,170,90,.18)', .55);
      O.push(() => notif(230, 'Телефон · мама', 'Неизвестный номер', 'входящий вызов…', eo(seg(dt, 1.4, 1.8)) * (1 - ss(seg(dt, 4.2, 4.5))), '#2fbf5a'));
      break; }
    case 'look': {   // she listens for a long time… then slowly looks at me
      cam(K(u, 820, 800), K(u, 1180, 1120), K(u, 1.6, 2.0), t, .25); PL.kitchen(g); doorway(t, { e: 'scared', look: -1.2, lookY: .6 });
      const tr = ss(seg(dt, 1.6, 2.8)); kitchenMum(t, { call: 1, e: dt < 1.6 ? 'worry' : 'shock', turn: tr * .5, look: tr * 1.4, lookY: lerp(.4, 0, tr) }); grade('rgba(255,170,90,.16)', .6);
      break; }
    case 'who': {   // «Арман… кто такой Куратор?» — me in the doorway, caught
      cam(1290, K(u, 1160, 1130), K(u, 2.3, 2.6), t, .4); PL.kitchen(g); kitchenMum(t, { call: 1, e: 'shock', turn: .5, look: 1.4 }); doorway(t, { e: 'scared', look: -1.4, lookY: .2, sweat: 1 });
      grade('rgba(255,150,90,.16)', .7); O.push(() => tint('rgba(120,0,0,A)', .1 + .05 * Math.sin(t * 6)));
      break; }
    case 'hide': {   // from my window: the car with tinted windows is back
      const k = seg(dt, 0, D); cam(K(k, 1150, 1240), K(k, 1250, 1330), K(k, 1.15, 1.7), t, .3); PL.yard(g, {}); PL.car(g, 1250, 1460, .9, { exhaust: t * 3 });
      grade('rgba(20,30,90,.4)', .5); O.push(() => { winFrame(); curtains(ss(seg(dt, .1, .8))); tint('rgba(120,0,10,A)', .12 * ss(seg(dt, .8, 1.4))); });
      break; }
    default: { screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  }
  return O;
}
let ZOOM = null;

// the choice cards and the selfie, drawn once
function makeSnaps() {
  snapCanvas('selfie', 540, 720, (q) => selfie(q, 0, 0, 540, 720, 0));
  snapCanvas('cardA', 920, 440, (q, w, h) => {   // А: tell mum everything and go to the police — the kitchen, mum and me, a police badge
    const g0 = g; g = q; setCam(q, 860, 1180, .5, w, h); PL.kitchen(q); kitchenMum(0, { e: 'sad', look: 1.2, lookY: .4, turn: .3 });
    person(q, 1180, 1640, .95, { pose: { arms: [[-.1, -.1], [.1, .1]], headTilt: .12, turn: -.4 }, face: { e: 'cry', look: -1, lookY: 1 } });
    q.setTransform(1, 0, 0, 1, 0, 0); q.save(); q.translate(140, 120); q.beginPath(); q.moveTo(0, -80); q.lineTo(70, -50); q.lineTo(60, 40); q.quadraticCurveTo(0, 90, -60, 40); q.lineTo(-70, -50); q.closePath();
    q.fillStyle = '#2a4aa8'; q.fill(); q.lineWidth = 8; q.strokeStyle = '#0a0a14'; q.stroke(); q.fillStyle = '#ffd23a'; q.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 16 : 36, a = i * Math.PI / 5 - Math.PI / 2; q.lineTo(Math.cos(a) * r, Math.sin(a) * r); } q.closePath(); q.fill(); q.restore(); g = g0; });
  snapCanvas('cardB', 920, 440, (q, w, h) => {   // Б: lie to mum and find the money myself — alone on the night street, the black car behind
    const P = { cx: -4.3, cz: 0, F: 520, hy: 150, vx: 460, camH: 1.6 }; PL.street(q, P, 0);
    const pc = PL.pj(P, -1.6, 0, 12); PL.car(q, pc[0], pc[1], 1.45 * P.F / 12 / 250, { lights: 1 });
    const pa = PL.pj(P, -4.4, .12, 4.2); person(q, pa[0], pa[1], PL.personScale(P, 4.2), { pose: walk(1.2, .8), face: { e: 'worry', look: -.5 } });
    q.font = '900 64px Rubik'; q.textAlign = 'center'; q.lineWidth = 12; q.strokeStyle = '#000'; q.lineJoin = 'round'; q.strokeText('200 000 ₸', 680, 110); q.fillStyle = '#ff3a3a'; q.fillText('200 000 ₸', 680, 110); });
}
function cardA(t, x, y, w, h) { if (SNAP.cardA) g.drawImage(SNAP.cardA, x, y, w, h); g.fillStyle = `rgba(40,90,255,${.1 + .08 * Math.sin(t * 9)})`; g.fillRect(x, y, w, h); }
function cardB(t, x, y, w, h) { if (SNAP.cardB) g.drawImage(SNAP.cardB, x, y, w, h); }
function choice2(t) {
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 70px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('ЧТО МНЕ ДЕЛАТЬ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('ЧТО МНЕ ДЕЛАТЬ?', W / 2 - 70, 250); g.restore();
  const C = [['А', 'РАССКАЗАТЬ МАМЕ И В ПОЛИЦИЮ', '#e8443c', cardA], ['Б', 'СОВРАТЬ И НАЙТИ ДЕНЬГИ САМОМУ', '#2a7ae8', cardB]];
  C.forEach(([Lt, txt, col, draw], i) => { const t0 = VO10().t + [0, OPTB()][i], uu = eo(seg(t, t0, t0 + .4)); if (uu <= 0) return; const x = 80, y = 320 + i * 600, w = W - 220, h = 570;
    g.save(); g.globalAlpha = uu; g.translate(0, 40 * (1 - uu)); rr(x, y, w, h, 34); g.save(); g.clip(); draw(t, x, y, w, h); g.restore();
    rr(x, y, w, h, 34); g.lineWidth = 9; g.strokeStyle = '#000'; g.stroke(); rr(x, y + h - 130, w, 130, 0); g.save(); g.clip(); g.fillStyle = 'rgba(8,8,14,.85)'; g.fillRect(x, y + h - 130, w, 130); g.restore();
    g.beginPath(); g.arc(x + 80, y + h - 65, 46, 0, TAU); g.fillStyle = col; g.fill(); g.lineWidth = 6; g.strokeStyle = '#000'; g.stroke(); g.font = '900 60px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; const mL = g.measureText(Lt); g.fillText(Lt, x + 80, y + h - 65 + (mL.actualBoundingBoxAscent - mL.actualBoundingBoxDescent) / 2);
    g.font = `900 ${txt.length > 22 ? 32 : 38}px Rubik`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(txt, x + 150, y + h - 65); g.textAlign = 'center'; g.restore(); });
  const fk = ss(seg(t, VO10().t + V10D + .2, VO10().t + V10D + .7)); g.save(); g.globalAlpha = fk; g.font = '900 46px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000';
  g.strokeText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.fillStyle = '#ffd23a'; g.fillText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.restore();
}

// ---------------------------------------------------------------- captions in the reference style: 2 words, heavy white, the key word yellow
const CAPY = .735;
const span = v => { const i = VO.indexOf(v), nx = VO[i + 1]; let b = v.t + Math.max(1.4, (DURS[v.id] ?? 2.5) + .35); if (nx) b = Math.min(b, nx.t - .05); return [v.t - .05, b]; };
function words(v) { const raw = v.text.split(' ').filter(w => /[\wа-яё]/i.test(w)); const ws = WORDS[v.id] || raw.map((w, i) => [w, i * .3]); let q = false;
  return ws.map(([w, st], i) => { const o = raw[i] || w, open = /«/.test(o), close = /»/.test(o); if (open) q = true; const col = (RED[v.id] || []).includes(o.toLowerCase().replace(/«/g, '')) ? '#ffd23a' : q ? '#8fdcff' : '#ffffff'; if (close) q = false; return { w: o.replace(/[«»]/g, ''), st, col }; }); }
function captions(t) {
  const v = VO.find(v => v.id !== 'v10' && t >= span(v)[0] && t < span(v)[1]); if (!v) return;
  const [a, b] = span(v), al = ss(seg(t, a, a + .06)) * (1 - ss(seg(t, b - .12, b))), ws = words(v), chunks = []; let cur = [];
  ws.forEach((x, i) => { cur.push(i); if (cur.length === 2 || /[.,:!?—…]$/.test(x.w)) { chunks.push(cur); cur = []; } }); if (cur.length) chunks.push(cur);
  let k = 0; ws.forEach((x, i) => { if (t >= v.t + x.st - .05) k = i; }); const ch = chunks.find(c => c.includes(k)), c0 = v.t + ws[ch[0]].st - .05, pop = eo(seg(t, c0, c0 + .1));
  g.save(); g.globalAlpha = al; g.textBaseline = 'middle'; g.textAlign = 'left'; g.lineJoin = 'round'; const FS = 92; g.font = `900 ${FS}px Rubik`;
  const items = ch.map(i => ws[i]), sp = FS * .28, wd = items.map(x => g.measureText(x.w).width), tot = wd.reduce((p, q) => p + q, 0) + sp * (items.length - 1);
  const sc = Math.min(1, (W - 260) / tot) * (.8 + .2 * pop); g.translate(470, H * CAPY); g.scale(sc, sc); let x = -tot / 2;
  items.forEach((it, j) => { g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.lineWidth = 16; g.strokeStyle = '#0a0a10'; g.strokeText(it.w, x, 0); g.shadowColor = 'transparent'; g.fillStyle = it.col; g.fillText(it.w, x, 0); x += wd[j] + sp; });
  g.restore();
}
const VO10 = () => VO.find(v => v.id === 'v10');
const OPTB = () => { const w = WORDS.v10 || []; const i = w.findIndex((x, j) => j > 0 && /^Вариант/.test(x[0])); return i > 0 ? w[i][1] : 1.2; };

// ---------------------------------------------------------------- frame
const FR = document.createElement('canvas'); FR.width = W; FR.height = H; const FRG = FR.getContext('2d');
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < T.choice) { ZOOM = null; const O = shot(t);
    if (ZOOM) { FRG.setTransform(1, 0, 0, 1, 0, 0); FRG.clearRect(0, 0, W, H); FRG.drawImage(cv, 0, 0); screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); setCam(g, ZOOM.x, ZOOM.y, ZOOM.k); g.drawImage(FR, 0, 0); }
    O.forEach(f => { screen(); g.save(); f(); g.restore(); }); grain(t, .05); }
  screen();
  if (t < .25) { g.fillStyle = `rgba(0,0,0,${1 - t / .25})`; g.fillRect(0, 0, W, H); }
  for (const c of CUTS()) { const d = t - c; if (d > -.06 && d < .1) { g.fillStyle = `rgba(255,255,255,${.22 * (1 - Math.abs(d - .02) / .08)})`; g.fillRect(0, 0, W, H); } }   // a white flick on each cut, like a whip-pan
  if (t >= T.choice) choice2(t); else captions(t);
}
const CUTS = (() => { let c = null; return () => c || (c = [...BEATS.slice(1).map(([, n]) => b0(n)), b0('sim') + 2.0]); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: at('block', .1), type: 'sting' }, { t: at('block', 1.7), type: 'click' }, { t: at('block', 2.0), type: 'hit' });
  ev.push({ t: at('sim', 1.0), type: 'snap' }, { t: at('sim', 2.0), type: 'steps', d: .5, slow: 1 }, { t: at('sim', 2.0 + 1.0), type: 'thud' }, { t: at('sim', 2.0 + 1.1), type: 'thud' });
  ev.push({ t: at('newnum', .3), type: 'pop' }); ev.push({ t: at('school', 1.4), type: 'laugh', d: 2.6 }); ev.push({ t: at('school', 0), type: 'crowd', d: b1('school') - b0('school') + 1.5 });
  ev.push({ t: at('msg', 1.4), type: 'buzz', d: .6 }, { t: at('msg', 2.3), type: 'pop' }, { t: at('msg', 3.3), type: 'sting' });
  ev.push({ t: at('smart', .25), type: 'pop' }, { t: at('smart', 1.9), type: 'pop' }, { t: at('smart', 0), type: 'heart', d: b1('debt') - b0('smart') });
  ev.push({ t: at('knows', .3), type: 'pop' }, { t: at('knows', 2.9), type: 'pop' }, { t: at('knows', 3.0), type: 'sting' });
  ev.push({ t: at('debt', .5), type: 'hit' }); ev.push({ t: at('call', .4), type: 'phonering', d: 4.0 }); ev.push({ t: at('look', 1.6), type: 'sting' }); ev.push({ t: at('who', .1), type: 'hit' });
  ev.push({ t: at('hide', .1), type: 'creak', d: .8 }, { t: at('hide', .9), type: 'sting' });
  for (const c of CUTS()) ev.push({ t: c - .12, type: 'whoosh' });
  return ev;
}
function events() {
  const ev = epEvents();
  ev.push({ t: VO10().t, type: 'pop' }, { t: VO10().t + OPTB(), type: 'pop' });
  VO.forEach(v => ev.push({ t: v.t, type: 'vo', id: v.id }));
  for (const [k, v] of Object.entries(BT)) ev.push({ t: v.t0, type: 'cue', name: k });
  return ev.sort((a, b) => a.t - b.t);
}
await document.fonts.load('900 96px Rubik'); await document.fonts.load('700 40px Rubik'); await document.fonts.load('600 40px Inter');
makeSnaps();
window.render = render; window.DUR = DUR; window.EV = events();
window.SUBS_CUES = VO.filter(v => v.id !== 'v10').map(v => { const [a, b] = span(v); return { t0: a, t1: b, text: v.text }; });
render(+(QS.get('t') ?? 5)); window.READY = true;
