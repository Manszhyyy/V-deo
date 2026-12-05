// «Лёгкие деньги» · Серия 1 — 2D «animated true story» version (vertical 1080×1920). A fictional 16-year-old, Арман, needs money, answers a «courier» ad, sends a selfie with his passport,
// picks up one bundle and gets paid — then the «Куратор» threatens him with his own passport and home. No how-to details; fictional people only; no real brands.
// Picture: flat illustrated 2D (natural proportions, big expressive eyes, clean outline), a moving camera with parallax; phone screens float over the scene as cards.
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

const EP = { title: 'ЛЁГКИЕ ДЕНЬГИ · СЕРИЯ 1', next: 'Серия 2 — по вашему выбору' };
const BEATS = [['', 'hook', 2.4], ['v1', 'intro', 4.9], ['v2', 'shoes', 3.7], ['v3', 'mom', 3.8], ['v4', 'offer', 5.3], ['v5', 'think', 4.7], ['v6', 'curator', 4.4], ['v7', 'passport', 5.5], ['v8', 'mistake', 2.6],
  ['v9', 'garages', 4.5], ['v11', 'bundle', 2.9], ['v12', 'paranoia', 6.8], ['v13', 'paid', 3.2], ['v14', 'easy', 3.9], ['v15', 'threat', 6.2], ['v16', 'noway', 2.4], ['v17', 'window', 3.4], ['v10', 'choice']];
const CH = [['А', 'Заблокировать Куратора и сменить номер', '#ff4a4a'], ['Б', 'Выйти на смену', '#4ad0ff']];
const RED = { v1: ['деньги.'], v2: ['скотчем.'], v3: ['двух', 'работах.'], v4: ['пятьдесят', 'тысяч'], v5: ['пятьдесят', 'тысяч…'], v6: ['куратор.'], v7: ['селфи', 'паспортом'], v8: ['первая', 'ошибка.'],
  v9: ['свёрток.'], v11: ['закладки.', 'тряслись'], v12: ['полицейским.'], v13: ['деньги.'], v14: ['десять', 'адресов».'], v15: ['селфи', 'паспортом.', 'адрес.'], v16: ['уйти', 'нельзя».'], v17: ['тёмными', 'стёклами.'] };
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

// ---------------------------------------------------------------- the shots (each returns overlay drawers, run in screen space after the picture)
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), D = b1(s) - b0(s), u = clamp(dt / D, 0, 1), O = [];
  switch (s) {
    case 'hook': case 'window': {   // from my window: the black car with tinted windows at my entrance (the episode starts and ends on it)
      const fromWin = s === 'hook' || dt > 1.5;
      if (!fromWin) {   // outside, looking in: me behind the glass, pulling the curtain aside
        const k = K(dt / 1.5, 1.0, 1.12); cam(540, 900, k, t, .3);
        PL.facadeWindow(g, 230, 380, 620, 980, () => { g.fillStyle = '#141a34'; g.fillRect(200, 360, 700, 1020); PL.glow(g, 760, 760, 500, 'rgba(255,180,100,.25)');
          person(g, 560, 1980, 1.3, { pose: { arms: [[-2.45, -.35], [.2, .3]], armsFront: [1, 0] }, face: { e: 'scared', lookY: 1.2, look: .4 } });
          g.save(); g.beginPath(); g.moveTo(230, 380); g.lineTo(380, 380); g.quadraticCurveTo(330, 900, 400, 1360); g.lineTo(230, 1360); g.closePath(); g.fillStyle = '#6a3048'; g.fill(); g.lineWidth = 8; g.strokeStyle = '#2a1c22'; g.stroke(); g.restore(); });
        grade('rgba(30,40,110,.4)', .6);
      } else { const k = s === 'hook' ? u : seg(dt, 1.5, D); cam(K(k, 1150, 1240), K(k, 1250, 1330), K(k, 1.15, 1.7), t, .3); PL.yard(g, {}); PL.car(g, 1250, 1460, .9, { exhaust: t * 3 });
        grade('rgba(20,30,90,.4)', .5); }
      if (s === 'hook') O.push(() => { winFrame(); tint('rgba(120,0,10,A)', .12 + .06 * Math.sin(t * 6)); notif(230, 'Сообщения · Куратор', 'Куратор', 'Мама дома? 🙂', eo(seg(dt, .35, .7)), '#2a2d33');
        bigCard('ЗА 3 ДНЯ ДО ЭТОГО', '', 980, '#fff', ss(seg(dt, 1.6, 1.9)), 64, 540); });
      else O.push(() => { if (fromWin) { winFrame(); curtains(ss(seg(dt, 1.5, 2.2))); tint('rgba(120,0,10,A)', .1 * ss(seg(dt, 2, 2.6))); } });
      break; }
    case 'intro': {   // night, my room: the camera drifts from the window down onto me on the bed with the phone
      room(t, { e: dt < 3 ? 'neutral' : 'tired', lookY: 1, look: .4 }, [1000, 820, 1.0], [600, 888, 1.3], u, { lamp: .9 });
      O.push(() => { tag('ГЕРОЙ', 'АРМАН, 16 ЛЕТ', 70, 250, ss(seg(dt, .3, .6)) * (1 - ss(seg(dt, 2.6, 2.9))));
        const ta = ss(seg(dt, 3.0, 3.25)); if (ta > 0) { g.fillStyle = `rgba(6,8,20,${.45 * ta})`; g.fillRect(0, 0, W, H); }
        bigText('ЛЁГКИЕ', 820, 150, '#fff', ta); bigText('ДЕНЬГИ', 980, 150, '#ffd23a', ss(seg(dt, 3.15, 3.4))); });
      break; }
    case 'shoes': {   // the class: everyone shows off new phones … then my taped sneakers under the desk
      if (dt < 1.8) cam(K(dt / 1.8, 1150, 760), 1170, 1.12, t, .3); else cam(720, K(seg(dt, 1.8, D), 1600, 1615), K(seg(dt, 1.8, D), 2.2, 2.45), t, .3);
      classScene(g, t); grade('rgba(255,230,190,.2)', .35);
      O.push(() => { if (dt > 2.1) tag('МОИ КРОССОВКИ', 'СКОТЧ', 70, 250, ss(seg(dt, 2.1, 2.4))); });
      break; }
    case 'mom': {   // mum works two jobs: late at night she counts the bills in the kitchen; I watch from the doorway
      if (dt < 1.5) { const k = eio(dt / 1.5), wx = 453.6 + 32, wy = 1008 + 33;
        cam(lerp(540, wx, k), lerp(1100, wy, k), lerp(1.0, 3.6, k * k), t, .2);
        g.fillStyle = '#0b1232'; g.fillRect(-200, -200, 1500, 2400); for (let i = 0; i < 50; i++) { g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.arc(hash(i) * 1080, hash(i + 9) * 300, 2, 0, 7); g.fill(); }
        PL.block(g, 0, 1700, 1080, 12, 5, .12); PL.snowGround(g, 1700, 1080);
        g.fillStyle = '#ffd890'; g.fillRect(453.6, 1008, 64.8, 66); PL.glow(g, wx, wy, 160, 'rgba(255,200,120,.6)'); g.fillStyle = '#3a2a30'; g.beginPath(); g.arc(wx + 4, wy + 6, 10, 0, 7); g.fill(); g.fillRect(wx - 10, wy + 14, 28, 20);
        g.lineWidth = 4; g.strokeStyle = '#2a1c22'; g.strokeRect(453.6, 1008, 64.8, 66); grade('rgba(20,30,90,.35)', .5); }
      else { const k = seg(dt, 1.5, D); cam(K(k, 1130, 840), K(k, 1000, 1060), K(k, 1.3, 1.22), t, .3); PL.kitchen(g);
        g.fillStyle = '#16121c'; g.fillRect(1140, 700, 300, 960); g.lineWidth = 8; g.strokeStyle = '#2a1c22'; g.strokeRect(1140, 700, 300, 960);
        person(g, 1290, 1680, .95, { pose: { arms: [[-.06, -.1], [.3, .9]], armsFront: [0, 1], headTilt: .05, turn: -.5 }, face: { e: 'sad', look: -1.2, lookY: .6 } });
        g.fillStyle = '#7a5a40'; g.fillRect(1400, 680, 60, 1000); g.lineWidth = 7; g.strokeStyle = '#2a1c22'; g.strokeRect(1400, 680, 60, 1000);
        const MP = { look: LOOKS.mum, pose: { sit: true, thighK: TK, legs: SIT_LEGS, arms: [[-.22, 1.5 + Math.sin(t * 1.6) * .05], [.22, -1.5]], armsFront: [1, 1], headTilt: .1 + Math.sin(t * 2) * .02 }, face: { e: 'tired', lookY: 1.3 } };
        person(g, 800, 1560, 1.0, MP); PL.kitchenTable(g); person(g, 800, 1560, 1.0, { ...MP, armsOnly: true });
        grade('rgba(255,170,90,.18)', .55); O.push(() => tag('МАМА', '2 РАБОТЫ', 70, 250, ss(seg(dt, 1.8, 2.1)))); }
      break; }
    case 'offer': case 'curator': case 'easy': case 'paid': {   // on the bed at night, the phone lights up — its screen floats up as a card
      const face = { offer: { e: 'neutral' }, curator: { e: 'worry' }, easy: { e: 'smirk' }, paid: { e: dt < 1 ? 'shock' : 'happy' } }[s]; face.lookY = 1; face.look = .4;
      const C = { offer: [[640, 930, 1.2], [600, 888, 1.32]], curator: [[560, 860, 1.4], [610, 900, 1.3]], easy: [[600, 900, 1.25], [590, 880, 1.36]], paid: [[620, 900, 1.3], [600, 870, 1.42]] }[s];
      room(t, face, C[0], C[1], u, { lamp: s === 'curator' ? .3 : .8, glow: s === 'paid' ? 'rgba(120,255,170,.4)' : undefined, scr: s === 'paid' ? '#c8ffd8' : undefined });
      const a = eo(seg(dt, 0, .45));
      if (s === 'offer') O.push(() => phoneCard(() => chat(dt, t, '+7 7•• ••• •• 18', 'не в контактах', 'num', CHAT.offer, ''), a));
      if (s === 'curator') O.push(() => phoneCard(() => chat(dt, t, 'Куратор', 'был(а) недавно', 'cat', CHAT.curator, ''), a, { rot: -.03 }));
      if (s === 'easy') O.push(() => phoneCard(() => chat(dt, t, 'Куратор', 'в сети', 'cat', [[.2, { text: 'Видишь? 😉' }], [.8, { text: 'Лёгкие деньги.' }], [2.2, { text: 'Завтра — 10 адресов.' }]], ''), a, { rot: .02 }));
      if (s === 'paid') O.push(() => { phoneCard(() => { const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#24345a'); bg.addColorStop(1, '#0c1220'); g.fillStyle = bg; g.fillRect(0, 0, W, H); statusBar('21:14');
          ui('пятница, 5 декабря', W / 2, 330, 38, 'rgba(255,255,255,.85)', 500, 'center'); ui('21:14', W / 2, 480, 220, '#fff', 200, 'center');
          const kk = eo(seg(dt, .3, .65)); notif(700, 'Банк', 'Пополнение карты', '+50 000 ₸  ·  от: неизвестно', kk, '#1f9a5a'); }, a);
        glowAt(650, 700, 600, `rgba(60,255,140,${.12 * eo(seg(dt, .3, .65))})`); });
      break; }
    case 'think': {   // I know what «courier» means. But fifty thousand…
      cam(K(u, 420, 384), K(u, 640, 600), K(u, 1.22, 1.4), t, .3); PL.bedroom(g, { lamp: .5 });
      person(g, 330, 1430, 1, { pose: { sit: true, thighK: .22, legs: [[-.06, .06], [.06, -.06]], arms: [[-.25, 3.0], [.25, -3.0]], armsFront: [1, 1], headTilt: .05 + Math.sin(t * 1.2) * .03, lean: .02 }, face: { e: 'worry', lookY: .8, look: -.2 } });
      grade('rgba(30,50,120,.4)', .6);
      O.push(() => { bigCard('50 000 ₸', 'в день', 560, '#3aff8a', ss(seg(dt, .3, .7)));  });
      break; }
    case 'passport': {
      if (dt < 1.7 || dt >= 4.2) { room(t, { e: 'worry', lookY: 1, look: .4 }, [620, 900, 1.28], [590, 870, 1.4], u, { lamp: .6 });
        if (dt < 1.7) O.push(() => phoneCard(() => chat(dt + 3, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Делай, что скажу —\nи будешь при деньгах.' }], [3.2, { text: 'Для начала — селфи\nс паспортом в руке.' }], [3.9, { text: 'Для безопасности.' }]], ''), eo(seg(dt, 0, .4))));
        else O.push(() => phoneCard(() => chat(dt - 4.2 + 5, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Для начала — селфи\nс паспортом в руке.' }], [0, { text: 'Для безопасности.' }], [5.1, { me: 1, img: selfieMsg, ih: 640 }]], ''), 1)); }
      else { const d = dt - 1.7, shut = ss(seg(d, 1.5, 1.6)) * (1 - ss(seg(d, 1.6, 1.9))); screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
        const sx = Math.sin(t * 2.1) * 10, sy = Math.cos(t * 1.7) * 10; selfie(g, -20 + sx, 120 + sy, 1120, 1493, t);
        O.push(() => { cameraUI(t, shut, 'ФОТО', d > 1.7 ? selfieMsg : null); flash(shut * .95); }); }
      break; }
    case 'mistake': { room(t, { e: 'scared', lookY: 1, look: .4 }, [600, 880, 1.38], [580, 860, 1.5], u, { lamp: .5 });
      O.push(() => { phoneCard(() => chat(9, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Для безопасности.' }], [0, { me: 1, img: selfieMsg, ih: 640, time: '23:53' }], [0, { text: 'Принято 👍' }]], ''), 1, { sc: lerp(.5, .53, ss(seg(dt, 0, .5))) });
        tint('rgba(90,0,0,A)', .45 * ss(seg(dt, .5, .9))); bigText('ОШИБКА №1', 1270, 120, '#ff3a3a', ss(seg(dt, .6, .9)), dt % .6 < .1 ? dt : 0); });
      break; }
    case 'garages': {   // the old garages at dusk: I walk towards the camera between the rows, then the camera finds the red bundle in the snow
      const wk = Math.min(1, dt / 3.0), P = { cx: K(u, .3, -.2), cz: lerp(-3, 1.5, wk), F: 900, hy: 820, vx: 540, camH: 1.5 };
      screen(); PL.garages(g, P); const Za = P.cz + lerp(9, 5.6, wk), Xa = -.2, pa = PL.pj(P, Xa, 0, Za), BZ = P.cz + 5.6 - .2 + (1 - wk) * 0, bz = Za - .6;
      const pb = PL.pj(P, -2.0, .05, 1.5 + 5.6 - 1.2); if (pb) PL.bundle(g, pb[0], pb[1] - 6, pb[2] / 900 * 1.8, .3);
      person(g, pa[0], pa[1], PL.personScale(P, Za), { pose: dt < 3.0 ? walk(dt * 7.2, .9) : { arms: [[-.1, -.1], [.12, .1]], headTilt: .1 }, face: { e: 'worry', look: dt < 3 ? Math.sin(dt * 2) * .8 : -1, lookY: dt < 3 ? 0 : 1 } });
      if (dt > 2.9) { const k = eio(seg(dt, 2.9, D)); const fx = pb ? pb[0] : 400, fy = pb ? pb[1] : 1500; ZOOM = { x: lerp(540, fx, k), y: lerp(960, fy - 60, k), k: lerp(1, 3.2, k) }; }
      grade('rgba(255,150,120,.18)', .45);
      O.push(() => notif(220, 'Сообщения · Куратор', 'Куратор', 'Гаражи на окраине. Третий ряд.', ss(seg(dt, .3, .6)) * (1 - ss(seg(dt, 2.8, 3.2))), '#2a2d33'));
      break; }
    case 'bundle': {   // the bundle in my hand: it shakes
      const P = { cx: -.4, cz: 1.5, F: 900, hy: 820, vx: 540, camH: 1.5 }; screen(); SCG.setTransform(1, 0, 0, 1, 0, 0); SCG.save(); SCG.scale(1 / 3, 1 / 3); PL.garages(SCG, P); SCG.restore(); g.drawImage(SC, 0, 0, W, H);
      const tr = Math.sin(t * 41) * .05 + Math.sin(t * 27) * .035, jx = Math.sin(t * 23) * 8, jy = Math.cos(t * 31) * 8; g.save(); g.translate(jx, jy);
      person(g, 540, 2350, 2.0, { pose: { arms: [[-.08, -.1], [.4 + tr, -2.2 + tr * 1.5]], armsFront: [0, 1], headTilt: .14 + tr * .3 }, face: { e: 'scared', lookY: 1.3, look: -.2, sweat: 1 },
        holdItem: { hand: 1, draw: (c, pt) => PL.bundle(c, pt[0] - 10, pt[1] - 8, 1.25, .35 + tr) } }); g.restore();
      grade('rgba(255,140,110,.16)', .6); O.push(() => { tint('rgba(0,0,0,A)', .12); tint('rgba(150,0,0,A)', .35 * (1 - ss(seg(dt, .2, .9)))); stamp('ЗАКЛАДКИ', 470, 330, '#ff3b3b', ss(seg(dt, .1, .4)), 90); });
      break; }
    case 'paranoia': {
      if (dt < 3.1) {   // the street: every passer-by looks like a policeman, every car follows me
        const P = { cx: -3.0 + Math.sin(dt) * .1, cz: -dt * 1.25, F: 900, hy: 760, vx: 540, camH: 1.6 }, Za = P.cz + 3.3, Xa = -4.4; screen(); PL.street(g, P, t);
        const on = Math.floor(t * 6) % 2 ? 1 : -1, cs = z => 1.5 * P.F / (z - P.cz) / 270, look = X => clamp((Xa - X) * .5, -1.4, 1.4);
        const man = (X, Z, lk, o = {}) => [Z, () => { const p = PL.pj(P, X, .12, Z); if (p) person(g, p[0], p[1], PL.personScale(P, Z), { look: LOOKS[lk], ...o, face: { e: o.e || 'neutral', look: look(X), lookY: o.lookY || 0 }, pose: { turn: look(X) * .35, ...(o.pose || {}) } }); }];
        const zw = 27 - dt * 1.3, zm = Za + 6.5, zc = Za + 9.5 - dt * .5;
        const items = [
          [21, () => { const p = PL.pj(P, 1.8, 0, 21); PL.carFront(g, p[0], p[1], cs(21), { col: '#e8ecf4', police: on, lights: 1 }); }],
          man(3.7, 19, 'cop', { pose: { arms: [[-.1, -.1], [.3, 1.2]], armsFront: [0, 1] } }),
          [11, () => { const p = PL.pj(P, 2.3, 0, 11); PL.carFront(g, p[0], p[1], cs(11), { col: '#7a2a2a', lights: 0 }); }],
          man(4.3, 18, 'man2', { e: 'angry', pose: { arms: [[-.1, -.1], [.15, .2]] } }), man(5.0, 19.5, 'wom2', { e: 'worry' }),
          man(5.4, 23, 'kid1', { e: 'neutral', holdPhone: 1, screen: { lit: 1 }, pose: { arms: [[-.1, -.1], [-.3, -2.3]], armsFront: [0, 1] } }),
          man(4.6, zw, 'wom1', { pose: walk(dt * 7, .8) }), man(5.4, zw + 6, 'kid5', { pose: walk(dt * 7 + 2, .8) }),
          man(-5.7, zm, 'man3', { e: 'neutral', pose: walk(dt * 7.4 + 1.5, .9) }), man(-3.7, Za + 11, 'kid4', { e: 'neutral', pose: walk(dt * 7.4 + .7, .8) }),
          man(-6.1, 8.5, 'man1', { holdPhone: 1, screen: { lit: 1 }, lookY: .3, pose: { arms: [[-.1, -.1], [-.3, -2.3]], armsFront: [0, 1] } }),
          man(-6.0, 15, 'man2', { e: 'neutral' }),
          [zc, () => { const p = PL.pj(P, -1.5, 0, zc); PL.carFront(g, p[0], p[1], cs(zc), { lights: 1, beam: 1 }); }],
          [Za, () => { const p = PL.pj(P, Xa, .12, Za); person(g, p[0], p[1], PL.personScale(P, Za), { pose: { ...walk(dt * 7.4, .9), turn: Math.sin(dt * 2.4) * .7 }, face: { e: 'scared', look: Math.sin(dt * 2.4) * 1.4 } }); }]];
        items.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
        grade('rgba(40,30,110,.35)', .55); O.push(() => tint('rgba(150,0,0,A)', .07 + .07 * (.5 + .5 * Math.sin(t * 8)))); }
      else if (dt < 5.0) {   // into our yard: I walk to the birch, squat down and leave it in the snow (one continuous shot)
        const d = dt - 3.1, k = Math.min(1, d / 1.1), u2 = d / 1.9; cam(K(u2, 860, 930), K(u2, 1220, 1335), K(u2, 1.2, 1.7), t, .3); PL.yard(g, {});
        const sq = ss(seg(d, 1.15, 1.45)), r = ss(seg(d, 1.4, 1.6)), rel = d > 1.62, hipY = lerp(-470, -290, sq), tk = clamp((-255 - hipY) / 215, .16, 1);
        if (rel) { const f = eo(seg(d, 1.62, 1.72)); PL.bundle(g, 860, lerp(1360, 1440, f), .5, .4 + f * .3); }
        const wp = walk(d * 7, .9 * (1 - ss(seg(d, .95, 1.15))));
        person(g, lerp(560, 1010, k), lerp(1300, 1460, k), lerp(.5, .66, k), { pose: sq > 0 ? { hipY: lerp(-470, -262, sq), thighKs: [1, lerp(1, .3, sq)], shinKs: [lerp(1, .06, sq), 1], noShoe: [sq > .7, 0], legs: [[lerp(.02, -.08, sq), 0], [lerp(-.02, .14, sq), lerp(0, -.14, sq)]], arms: [[lerp(-.1, -.5, r), lerp(-.1, -.05, r)], [.15, .25]], armsFront: [1, 0], headTilt: .1 * sq, lean: -.06 * sq } : wp,
          face: { e: sq > 0 ? 'scared' : 'worry', look: -.6 - .4 * sq, lookY: 1.2 * sq }, holdItem: !rel ? { hand: 0, draw: (c, pt) => PL.bundle(c, pt[0], pt[1], .8, .3) } : undefined });
        grade('rgba(20,30,90,.4)', .55); }
      else {   // … and take a photo of it
        const d = dt - 5.0, shut = ss(seg(d, .9, 1.0)) * (1 - ss(seg(d, 1.0, 1.3))); cam(860, K(d / 1.5, 1412, 1422), 3.6, t, .7); PL.yard(g, {}); PL.bundle(g, 860, 1440, .5, .7);
        grade('rgba(20,30,90,.35)', .5);
        O.push(() => { focusBox(546, 1020, lerp(150, 100, ss(seg(d, .2, .5))), seg(d, .15, .3)); cameraUI(t, shut, 'ФОТО', null); flash(shut * .9); }); }
      break; }
    case 'threat': {   // I type «I won't do it any more» … and he sends my own selfie and my address
      room(t, { e: dt < 2.4 ? 'worry' : 'scared', lookY: 1, look: .4, sweat: dt > 2.4 ? 1 : 0 }, [640, 920, 1.25], [590, 860, 1.45], u, { lamp: .4, sh: dt > 2.4 ? 1.2 : .4 });
      const typed = dt < 2.0 ? 'Я больше не буду'.slice(0, Math.floor(clamp((dt - .3) * 9, 0, 16))) : '';
      O.push(() => { const sh = dt > 2.4 ? Math.sin(t * 30) * 4 : 0; g.save(); g.translate(sh, 0); phoneCard(() => chat(dt + 10, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Завтра — 10 адресов.' }], [12.4, { text: '', img: selfieMsg, ih: 560 }], [14.2, { text: 'Мкр. Самал, д. 7, подъезд 2, кв. 34.\nМама дома? 🙂' }]], typed), 1); g.restore();
        if (dt > 2.4) tint('rgba(120,0,0,A)', .16 + .08 * Math.sin(t * 8)); });
      break; }
    case 'noway': { soft(c => { PL.yard(c, {}); PL.car(c, 1250, 1460, .9, {}); }, K(u, 1150, 1250), K(u, 1200, 1330), K(u, 1.2, 1.5));
      O.push(() => { tint('rgba(70,0,0,A)', .55); vignette(.8); avatar(470, 560, 130, 'cat'); bigText('ТЕПЕРЬ ТЫ С НАМИ.', 860, 78, '#fff', ss(seg(dt, .1, .4))); bigText('УЙТИ НЕЛЬЗЯ.', 980, 100, '#ff3a3a', ss(seg(dt, .7, 1.0)), dt % .7 < .1 ? dt : 0); });
      break; }
    default: { screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  }
  return O;
}
let ZOOM = null;

// the choice cards and the selfie, drawn once
function makeSnaps() {
  snapCanvas('selfie', 540, 720, (q) => selfie(q, 0, 0, 540, 720, 0));
  snapCanvas('cardA', 920, 440, (q, w, h) => {   // А: block the Куратор and change the number — me on the bed, determined, a new SIM card
    setCam(q, 560, 980, .62, w, h); PL.bedroom(q, { lamp: 1 }); armanBed(q, { e: 'determined', lookY: 1, look: .4 });
    q.setTransform(1, 0, 0, 1, 0, 0); const g0 = g; g = q; avatar(640, 190, 92, 'cat'); g = g0;
    q.lineWidth = 18; q.strokeStyle = '#ff3a3a'; q.beginPath(); q.arc(640, 190, 104, 0, TAU); q.stroke(); q.beginPath(); q.moveTo(640 - 74, 190 + 74); q.lineTo(640 + 74, 190 - 74); q.stroke();
    q.save(); q.translate(835, 230); q.rotate(.18); q.beginPath(); q.moveTo(-50, -66); q.lineTo(26, -66); q.lineTo(50, -42); q.lineTo(50, 66); q.lineTo(-50, 66); q.closePath(); q.fillStyle = '#f2f2f6'; q.fill(); q.lineWidth = 6; q.strokeStyle = '#2a1c22'; q.stroke();
    q.beginPath(); q.roundRect(-30, -20, 60, 56, 8); q.fillStyle = '#e8c04a'; q.fill(); q.lineWidth = 4; q.stroke(); q.beginPath(); q.moveTo(-30, 8); q.lineTo(30, 8); q.moveTo(0, -20); q.lineTo(0, 36); q.stroke(); q.restore();
    q.font = '900 34px Rubik'; q.textAlign = 'center'; q.fillStyle = '#fff'; q.lineWidth = 8; q.strokeStyle = '#000'; q.strokeText('ЗАБЛОКИРОВАН', 620, 345, 260); q.fillText('ЗАБЛОКИРОВАН', 620, 345, 260); });
  snapCanvas('cardB', 920, 440, (q, w, h) => {   // Б: go out on the «shift» — alone on the night street, the black car behind
    const P = { cx: -4.3, cz: 0, F: 520, hy: 150, vx: 460, camH: 1.6 }; PL.street(q, P, 0);
    const pc = PL.pj(P, -1.6, 0, 12); PL.car(q, pc[0], pc[1], 1.45 * P.F / 12 / 250, { lights: 1 });
    const pa = PL.pj(P, -4.4, .12, 4.2); person(q, pa[0], pa[1], PL.personScale(P, 4.2), { pose: walk(1.2, .8), face: { e: 'worry', look: -.5 } }); });
}
function cardA(t, x, y, w, h) { if (SNAP.cardA) g.drawImage(SNAP.cardA, x, y, w, h); g.fillStyle = `rgba(40,90,255,${.1 + .08 * Math.sin(t * 9)})`; g.fillRect(x, y, w, h); }
function cardB(t, x, y, w, h) { if (SNAP.cardB) g.drawImage(SNAP.cardB, x, y, w, h); }
function choice2(t) {
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 70px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('ЧТО МНЕ ДЕЛАТЬ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('ЧТО МНЕ ДЕЛАТЬ?', W / 2 - 70, 250); g.restore();
  const C = [['А', 'ЗАБЛОКИРОВАТЬ И СМЕНИТЬ НОМЕР', '#e8443c', cardA], ['Б', 'ВЫЙТИ НА СМЕНУ', '#2a7ae8', cardB]];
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
const CUTS = (() => { let c = null; return () => c || (c = [...BEATS.slice(1).map(([, n]) => b0(n)), b0('shoes') + 1.8, b0('mom') + 1.5, b0('passport') + 1.7, b0('passport') + 4.2, b0('paranoia') + 3.1, b0('paranoia') + 5.0, b0('window') + 1.5]); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: at('hook', .35), type: 'pop' }, { t: at('hook', .4), type: 'sting' }, { t: at('hook', 1.6), type: 'hit' });
  ev.push({ t: at('intro', 3.0), type: 'sting' }); for (const o of [.3, 2.1, 3.6]) ev.push({ t: at('offer', o), type: 'pop' }); 
  for (const o of [.2, 1.3, 2.4]) ev.push({ t: at('curator', o), type: 'pop' }); ev.push({ t: at('curator', 2.9), type: 'sting' }); ev.push({ t: at('passport', .2), type: 'pop' }); ev.push({ t: at('passport', .9), type: 'pop' }); ev.push({ t: at('passport', 3.2), type: 'click' }); ev.push({ t: at('passport', 4.3), type: 'pop' });
  ev.push({ t: at('mistake', .6), type: 'hit' }); ev.push({ t: at('garages', .3), type: 'pop' }); ev.push({ t: at('garages', 0), type: 'steps', d: 3.0, slow: 1 }); ev.push({ t: at('bundle', .12), type: 'hit' }); ev.push({ t: at('bundle', 0), type: 'heart', d: b1('paranoia') - b0('bundle') });
  ev.push({ t: at('paranoia', 0), type: 'steps', d: 3.0 }); ev.push({ t: at('paranoia', 3.1), type: 'steps', d: 1.2, slow: 1 }); ev.push({ t: at('paranoia', 5.9), type: 'click' }); ev.push({ t: at('paid', .3), type: 'pop' }); for (const o of [.2, .8, 2.2]) ev.push({ t: at('easy', o), type: 'pop' });
  for (let x = at('threat', .3); x < at('threat', 2.0); x += .11) ev.push({ t: x, type: 'click' }); ev.push({ t: at('threat', 2.4), type: 'sting' }); ev.push({ t: at('threat', 2.5), type: 'heart', d: b1('noway') - at('threat', 2.5) }); ev.push({ t: at('threat', 4.2), type: 'pop' });
  ev.push({ t: at('noway', .8), type: 'hit' }); ev.push({ t: at('window', 1.5), type: 'creak', d: .8 }); ev.push({ t: at('window', 2.0), type: 'sting' });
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
