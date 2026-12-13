// «Квест» · серия 1 (стиль «Одной фразы»: человечек из person.js). Пятеро одноклассников на квесте «Последний пациент» в день рождения Дани.
// Голос из колонки: «Выйдет только один». Макс пропадает. Алина просит не бросать её, а Даня почему-то улыбается (в рюкзаке у него белая маска). Колонка: «Выбери, кто пропадёт следующим: Алина или Тимур».
// Все люди и квест выдуманные. Без крови: люди просто пропадают в темноте.
import { person, head, LOOKS } from './src2d/person.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length]
const BEATS = [['v1', 'hook', 3.0], ['v2', 'party', 4.6], ['v3', 'cast', 4.6], ['v4', 'speaker', 1.5], ['v5', 'voice', 2.4], ['v6', 'laugh', 2.0], ['v7', 'zero', 1.8], ['v8', 'check', 2.7], ['v9', 'gone', 2.8], ['v12', 'sleeve', 2.2], ['v13', 'smile', 2.9], ['v14', 'behind', 2.8], ['v15', 'rule', 7.8], ['v10', 'choice', 6.5]];
const RED = { v1: ['не', 'все.'], v2: ['захлопнулась.'], v3: ['алина.', 'тимур.', 'макс,', 'арман.'], v7: ['обнулился.'], v9: ['погас.', 'не', 'было.'], v13: ['улыбался.'], v14: ['ожила:'], v15: ['алина', 'тимур.', 'сам.'] };
const NOCAP = new Set(['v5']);
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text])), SPK = Object.fromEntries(LINES.map(l => [l.id, l.voice || 'n']));
const BT = {}, VO = []; let END = 0; { let tc = 0;
  for (const [id, shot, minD, dly = 0] of BEATS) { const d = DURS[id] ?? 2, t0 = tc, t1 = t0 + Math.max(dly + d + .2, minD || 0); BT[shot] = { t0, t1 }; VO.push({ id, t: t0 + .08 + dly, text: TEXT[id], who: SPK[id] }); tc = t1; } END = tc; }
const DUR = +END.toFixed(2);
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
function screen() { g.setTransform(1, 0, 0, 1, 0, 0); }
function grade(col, v = .5) { screen(); g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = col; g.fillRect(0, 0, W, H); g.restore(); vignette(v); }
function walk(ph, amp = 1) { const s = Math.sin(ph); return { bob: -Math.abs(s) * 16 * amp, lift: [Math.max(0, s) * amp, Math.max(0, -s) * amp], arms: [[-.1 + s * .07 * amp, -.12 - Math.max(0, -s) * .3 * amp], [.1 + s * .07 * amp, .12 + Math.max(0, s) * .3 * amp]] }; }
function run(ph) { const s = Math.sin(ph); return { bob: -Math.abs(s) * 30, lean: .12, lift: [Math.max(0, s) * 1.6, Math.max(0, -s) * 1.6], arms: [[-.5 + s * .5, -.9], [.5 + s * .5, .9]] }; }
function shake(t, k) { if (k > 0) g.translate((hash(Math.floor(t * 40)) - .5) * 34 * k, (hash(Math.floor(t * 40) + 9) - .5) * 34 * k); }
const flickOn = (t, rate = 14, p = .25) => hash(Math.floor(t * rate) * 7.3) > p;

// ---------------------------------------------------------------- the cast (the «Одна фраза» people; Арман is the channel's hero)
const ARM = LOOKS.arman;
const DAN = { skin: '#eec6a4', hair: '#7a4a24', hairStyle: 'short', top: '#c8323a', topStyle: 'hoodie', pants: '#2a2a34', shoe: '#f4f2ee', eye: '#3a2412', brow: '#6a3a1a' };
const ALI = { skin: '#f2d0b0', hair: '#2a1810', hairStyle: 'long', top: '#d86a9a', pants: '#3a3a5a', shoe: '#ffffff', fem: true, eye: '#4a2a18', brow: '#2a1810' };
const TMR = { skin: '#c8946a', hair: '#1a1414', hairStyle: 'cap', capCol: '#e0a020', top: '#e8b030', pants: '#34445e', shoe: '#ffffff', eye: '#2a1a10', brow: '#1a1414' };
const ERL = {   // Макс
   skin: '#d8a47a', hair: '#141010', hairStyle: 'short', top: '#2a2c34', topStyle: 'hoodie', pants: '#1c1c24', shoe: '#e8e8e8', eye: '#1a1210', brow: '#141010' };
const HOST = { skin: '#d8a888', hair: '#141010', hairStyle: 'short', top: '#16161c', pants: '#121216', shoe: '#0a0a0c', eye: '#1a1210', brow: '#141010' };
const headC = (x, y, s) => [x, y - 822 * s], headTop = (y, s) => y - 989 * s;
function hat(x, y, s, fl = 1) { const [hx] = headC(x, y, s), ty = headTop(y, s); g.save(); g.translate(hx + 14 * s * fl, ty + 40 * s); g.rotate(.16 * fl); g.scale(s, s);
  P(L([[-62, 0], [62, 0], [6, -180]]), '#ffd23a', 7); for (const k of [.3, .62]) P(L([[-62 * (1 - k), -180 * k], [62 * (1 - k) - 2, -180 * k], [60 * (1 - k - .14), -180 * (k + .14)], [-60 * (1 - k - .14), -180 * (k + .14)]]), '#e8443c', 0);
  P(L([[-62, 0], [62, 0], [6, -180]]), null, 7); P(E(6, -186, 22, 22), '#fff', 6); g.restore(); }
function mask(x, y, s) { const [hx, hy] = headC(x, y, s); g.save(); g.translate(hx, hy + 6 * s); g.scale(s, s);
  P(() => { g.moveTo(-96, 110); g.bezierCurveTo(-130, -40, -96, -140, 0, -140); g.bezierCurveTo(96, -140, 130, -40, 96, 110); g.lineTo(64, 86); g.lineTo(32, 112); g.lineTo(0, 86); g.lineTo(-32, 112); g.lineTo(-64, 86); g.closePath(); }, '#f2f2f6', 7);
  P(E(-36, -16, 22, 30), '#111', 0); P(E(36, -16, 22, 30), '#111', 0); P(E(0, 50, 12, 16), '#111', 0); g.restore(); }
// a flashlight held in the hand; the beam goes along the forearm
const torch = (a = .2, len = 1500) => ({ hand: 1, draw(q, h, ang) { q.save(); q.translate(h[0], h[1]); q.rotate(ang);
  q.save(); q.globalCompositeOperation = 'lighter'; q.globalAlpha = a; q.fillStyle = '#fff4c8'; q.beginPath(); q.moveTo(40, -16); q.lineTo(len, -len * .3); q.lineTo(len, len * .3); q.lineTo(40, 16); q.closePath(); q.fill(); q.restore();
  q.fillStyle = '#2a2a30'; q.strokeStyle = '#1d1519'; q.lineWidth = 6; q.beginPath(); q.roundRect(-30, -16, 70, 32, 8); q.fill(); q.stroke(); q.fillStyle = '#fff4c8'; q.fillRect(36, -12, 8, 24); q.restore(); } });
const who = (K0, x, y, s, o = {}) => { person(g, x, y, s, { look: K0, ...o }); if (K0 === DAN) hat(x, y, s, o.flip ? -1 : 1); if (K0 === HOST) mask(x, y, s); };
function tag(x, y, s, name, trait, col, a) { if (a <= 0) return; const ty = headTop(y, s) - 70; g.save(); g.globalAlpha = a; g.translate(x, ty + (1 - a) * 30);
  g.font = '900 54px Rubik'; const w = Math.max(g.measureText(name).width, 200) + 60; P(R(-w / 2, -50, w, 100, 22), 'rgba(8,8,12,.88)', 6, col); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(name, 0, -8);
  g.font = '700 28px Rubik'; g.fillStyle = '#fff'; g.fillText(trait, 0, 30); g.restore(); }
function dark(cx, cy, r, a = .88) { screen(); const gr = g.createRadialGradient(cx, cy, r * .22, cx, cy, r); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); }

// ---------------------------------------------------------------- places
function lobby(t) { g.fillStyle = '#3a2420'; g.fillRect(-300, -300, W + 600, H + 600); for (let i = -3; i < 15; i++) P(R(i * 96, -300, 8, 1800), 'rgba(0,0,0,.16)', 0); glowAt(540, 560, 800, 'rgba(255,170,90,.32)');
  P(R(-300, 1480, W + 600, 800), '#4a3026', 0); for (let i = 0; i < 9; i++) P(R(-300, 1480 + i * 70, W + 600, 3), 'rgba(0,0,0,.22)', 0);
  P(R(380, 560, 320, 920, 12), '#1a1210', 7); P(R(400, 580, 280, 900, 8), '#5a3628', 5); P(R(470, 680, 140, 120, 8), '#120c0a', 5); P(E(650, 1050, 16, 16), '#c8a040', 5);
  P(R(150, 330, 780, 140, 18), '#140808', 7); g.save(); g.font = '900 56px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ff4a3a'; g.shadowColor = '#ff2020'; g.shadowBlur = 30; g.fillText('ПОСЛЕДНИЙ ПАЦИЕНТ', 540, 402); g.restore();
  for (const [bx, by, c, ph] of [[100, 640, '#e8443c', 0], [220, 580, '#ffd23a', 1], [970, 640, '#3a8ae8', 2], [860, 570, '#e8443c', 3]]) { const yy = by + Math.sin(t * 1.4 + ph) * 10; line([[bx, yy + 62], [bx + 8, yy + 340]], 3, 'rgba(255,255,255,.5)'); P(E(bx, yy, 54, 64), c, 6); P(E(bx - 16, yy - 22, 10, 16), 'rgba(255,255,255,.5)', 0); } }
function cake(x, y, t) { P(R(x - 240, y, 480, 28, 8), '#6a4430', 6); P(R(x - 210, y + 28, 24, 200, 4), '#3a2418', 5); P(R(x + 186, y + 28, 24, 200, 4), '#3a2418', 5);
  P(R(x - 130, y - 120, 260, 120, 20), '#f8e6d6', 7); P(R(x - 130, y - 120, 260, 38, 16), '#e86a8a', 0); P(R(x - 130, y - 120, 260, 120, 20), null, 7);
  for (let i = 0; i < 5; i++) { const cx = x - 84 + i * 42; P(R(cx - 6, y - 172, 12, 54, 4), ['#3a8ae8', '#ffd23a', '#e8443c', '#4ac86a', '#3a8ae8'][i], 4); P(E(cx + Math.sin(t * 9 + i) * 2, y - 190, 8, 15), '#ffc83a', 0); glowAt(cx, y - 190, 44, 'rgba(255,200,80,.6)'); } }
function ward(t, lit = 1) { g.fillStyle = '#26332e'; g.fillRect(-300, -300, W + 600, H + 600); P(R(-300, 760, W + 600, 720), '#33433c', 0); for (let r = 0; r < 10; r++) line([[-300, 760 + r * 72], [W + 300, 760 + r * 72]], 2, 'rgba(0,0,0,.25)'); for (let i = -3; i < 18; i++) line([[i * 80, 760], [i * 80, 1480]], 2, 'rgba(0,0,0,.2)');
  P(R(-300, 1480, W + 600, 800), '#1a221e', 0); for (let i = 0; i < 8; i++) P(R(-300, 1480 + i * 80, W + 600, 3), 'rgba(0,0,0,.3)', 0);
  P(R(-40, 1250, 380, 60, 8), '#c8c8c0', 6); line([[-40, 1140], [-40, 1490]], 10, '#6a6a72'); line([[340, 1200], [340, 1490]], 10, '#6a6a72'); line([[-40, 1330], [340, 1330]], 8, '#6a6a72');
  P(R(800, 420, 280, 1060, 6), '#8aa898', 6); for (let i = 1; i < 6; i++) line([[800 + i * 46, 430], [800 + i * 46, 1470]], 4, 'rgba(0,0,0,.18)'); line([[780, 410], [1100, 410]], 8, '#6a6a72');
  P(R(130, 440, 280, 300, 8), '#1a2420', 6); textC('ПАЛАТА 7', 270, 500, 42, '#ff4a4a', 900); P(R(160, 550, 220, 160, 4), '#0c1210', 4);
  speaker(540, 300, .8, t, 0); if (lit > 0) { g.save(); g.globalAlpha = lit; glowAt(540, 260, 860, 'rgba(210,255,225,.26)'); g.restore(); } g.save(); g.fillStyle = `rgba(4,8,6,${.6 * (1 - lit)})`; g.fillRect(-300, -300, W + 600, H + 600); g.restore(); }
function speaker(x, y, s, t, red) { g.save(); g.translate(x, y); g.scale(s, s); P(E(0, 0, 110, 110), '#2a2a30', 8); P(E(0, 0, 86, 86), '#1a1a1e', 4);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 10; i++) P(E(Math.cos(i * .628 + r) * (18 + r * 20), Math.sin(i * .628 + r) * (18 + r * 20), 6, 6), '#08080a', 0);
  if (red > 0) { P(E(0, 0, 14, 14), '#ff2a2a', 0); glowAt(0, 0, 260, `rgba(255,30,30,${.5 * red})`); } g.restore(); }
function corridor(t, lamps = 1) { const bx0 = 380, bx1 = 700, by0 = 700, by1 = 1180;
  g.fillStyle = '#141816'; g.fillRect(-300, -300, W + 600, H + 600);
  P(L([[-300, -300], [W + 300, -300], [bx1, by0], [bx0, by0]]), '#1a201e', 0); P(L([[-300, -300], [bx0, by0], [bx0, by1], [-300, H + 300]]), '#24322c', 0); P(L([[W + 300, -300], [bx1, by0], [bx1, by1], [W + 300, H + 300]]), '#1f2b26', 0);
  P(L([[-300, H + 300], [bx0, by1], [bx1, by1], [W + 300, H + 300]]), '#151917', 0); for (let i = 1; i < 7; i++) { const k = i / 7; line([[lerp(-300, bx0, k), lerp(H + 300, by1, k)], [lerp(W + 300, bx1, k), lerp(H + 300, by1, k)]], 2, 'rgba(255,255,255,.05)'); }
  P(R(bx0, by0, bx1 - bx0, by1 - by0), '#10140f', 0); P(R(490, 880, 100, 300, 4), '#050605', 4);
  for (const sd of [0, 1]) { const ex = sd ? W + 300 : -300, bx = sd ? bx1 : bx0;
    for (const [k1, k2] of [[.25, .4], [.6, .7]]) { const Pq = k => [lerp(ex, bx, k), lerp(H + 300, by1, k), lerp(-300, by0, k)]; const [x1, b1_, t1] = Pq(k1), [x2, b2_, t2] = Pq(k2);
      P(L([[x1, b1_], [x1, lerp(b1_, t1, .58)], [x2, lerp(b2_, t2, .58)], [x2, b2_]]), '#0a0c0b', 5); } }
  for (const k of [.22, .52, .8]) { const y = lerp(-300, by0, k) + 14, w = lerp(320, 70, k); P(R(540 - w / 2, y - 8, w, 16, 6), lamps > 0 ? '#e8f4ec' : '#3a3e3c', 4); if (lamps > 0) { g.save(); g.globalAlpha = lamps; glowAt(540, y + 40, w * 1.6, 'rgba(200,255,220,.3)'); g.restore(); } }
  g.save(); g.fillStyle = `rgba(2,4,3,${.55 * (1 - lamps)})`; g.fillRect(-300, -300, W + 600, H + 600); g.restore(); }
function timerPanel(txt, col, glitch, t) { P(R(110, 560, 860, 400, 30), '#08080a', 9, '#3a0a0a'); g.save(); g.font = '900 230px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const dx = glitch ? (hash(Math.floor(t * 30)) - .5) * 44 : 0; if (glitch) { g.fillStyle = 'rgba(40,220,255,.6)'; g.fillText(txt, 540 - dx - 8, 770); } g.fillStyle = col; g.shadowColor = col; g.shadowBlur = 44; g.fillText(txt, 540 + dx, 770); g.restore(); }
function radioBig(x, y, s, t, noise, txt) { g.save(); g.translate(x, y); g.scale(s, s); line([[90, -300], [110, -560]], 22, '#1a1a1e'); P(E(110, -566, 18, 18), '#1a1a1e', 0);
  P(R(-170, -320, 340, 620, 50), '#2e3036', 9); P(R(-130, -270, 260, 250, 26), '#14161a', 6); for (let r = 0; r < 7; r++) for (let i = 0; i < 7; i++) P(E(-96 + i * 32, -240 + r * 32, 8, 8), '#060708', 0);
  P(R(-120, 20, 240, 110, 14), '#0e2a18', 6); const on = Math.sin(t * 10) > -.2; P(E(120, -290, 15, 15), on ? '#4aff7a' : '#14341e', 4); if (on) glowAt(120, -290, 50, 'rgba(74,255,122,.7)');
  if (txt) { g.save(); g.font = '900 34px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#4aff7a'; g.shadowColor = '#4aff7a'; g.shadowBlur = 12; g.fillText(txt, 0, 76); g.restore(); }
  else for (let i = 0; i < (noise ? 26 : 0); i++) P(R(-104 + hash(i + Math.floor(t * 20) * 3) * 200, 34 + hash(i * 5 + Math.floor(t * 20)) * 84, 6, 4), '#4aff7a', 0);
  P(R(-150, 170, 300, 90, 20), '#22242a', 5); for (let i = 0; i < 3; i++) P(E(-80 + i * 80, 215, 26, 26), '#3a3c42', 5); g.restore(); }
function rings(x, y, r0, span, t, col, n = 4) { for (let i = 0; i < n; i++) { const r = r0 + ((t * 300 + i * span / n) % span); g.save(); g.globalAlpha = Math.max(0, 1 - (r - r0) / span) * .8; P(E(x, y, r, r), null, 9, col); g.restore(); } }
function title(l1, l2, a, c2 = '#ff3b3b', y = 250) { if (a <= 0) return; screen(); g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  for (const [s, yy, sz, col] of [[l1, y, 70, '#fff'], [l2, y + 100, 100, c2]]) { if (!s) continue; g.font = `900 ${sz}px Rubik`; g.lineWidth = 16; g.strokeStyle = '#000'; g.strokeText(s, W / 2 - 60, yy); g.fillStyle = col; g.fillText(s, W / 2 - 60, yy); } g.restore(); }
function portrait(K0, x, y, w, h, t, e, bg) { g.save(); g.beginPath(); g.roundRect(x, y, w, h, 30); g.clip(); g.fillStyle = bg; g.fillRect(x, y, w, h); glowAt(x + w / 2, y + h * .4, w * .7, 'rgba(255,255,255,.12)');
  who(K0, x + w / 2, y + h + 600, 1.25, { face: { e, look: 0 }, pose: { arms: [[-.1, -.1], [.1, .1]] } }); g.restore(); g.save(); g.beginPath(); g.roundRect(x, y, w, h, 30); g.lineWidth = 9; g.strokeStyle = '#000'; g.stroke(); g.restore(); }

// ---------------------------------------------------------------- the shots
const WT = (id, i) => (VO.find(v => v.id === id)?.t ?? 0) + (WORDS[id]?.[i]?.[1] ?? 0);
function backpack(x, y, s, fl = 1, peek = 1) { g.save(); g.translate(x + 150 * s * fl, y - 560 * s); g.scale(s * fl, s); line([[-60, -150], [-20, 20]], 16, '#1a1a1e');
  P(R(-40, 0, 170, 220, 30), '#2a3a2a', 7); P(R(-30, 10, 150, 60, 20), '#3a4a3a', 5);
  if (peek > 0) { g.save(); g.translate(46, 10); g.rotate(-.25); g.globalAlpha = peek; P(() => { g.moveTo(-50, 40); g.bezierCurveTo(-64, -30, -46, -70, 0, -70); g.bezierCurveTo(46, -70, 64, -30, 50, 40); g.closePath(); }, '#f2f2f6', 6); P(E(-18, -24, 10, 14), '#111', 0); P(E(18, -24, 10, 14), '#111', 0); g.restore(); } g.restore(); }
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), D = b1(s) - b0(s), u = clamp(dt / D, 0, 1), O = [];
  const wt = (id, i) => WT(id, i) - b0(s);
  switch (s) {
    case 'hook': { cam(540, 1000, K(u, 1.0, 1.18), t, .3); g.fillStyle = '#040506'; g.fillRect(-300, -300, W + 600, H + 600); const on = flickOn(t, 10, .3), sw = Math.sin(t * 2.4) * .14;
      g.save(); g.translate(540, 360); g.rotate(sw); line([[0, -500], [0, 0]], 5, '#3a3a3e'); P(L([[-70, 0], [70, 0], [42, -48], [-42, -48]]), '#2a2a2e', 5); if (on) { P(E(0, 12, 30, 18), '#fff4c8', 0); beam([[-56, 12], [56, 12], [560, 1500], [-560, 1500]], '#fff4c8', .17); } g.restore();
      [[130, TMR], [330, ALI], [540, ARM], [750, DAN], [950, ERL]].forEach(([x, K0]) => who(K0, x, 1640, .62, { flip: x > 540, face: { e: 'worry', look: 0 } }));
      screen(); g.fillStyle = `rgba(0,0,0,${on ? .45 : .8})`; g.fillRect(0, 0, W, H); O.push(() => title('ПОШЛИ НА КВЕСТ.', 'ВЫШЛИ НЕ ВСЕ', ss(seg(dt, .05, .25)), '#ff3b3b', 330)); break; }
    case 'party': { const ph = dt < wt('v2', 6) - .1 ? 0 : dt < wt('v2', 8) - .1 ? 1 : 2;
      if (ph === 0) { cam(540, 1040, K(u * 1.6, 1.0, 1.12), t, .35); lobby(t);
        [[120, TMR, 'happy'], [320, ALI, 'happy'], [540, DAN, 'happy'], [760, ARM, 'happy'], [960, ERL, 'smirk']].forEach(([x, K0, e], i) => { const j = Math.abs(Math.sin(t * 7 + i * 1.3));
          who(K0, x, 1700, .66, { flip: x > 540, face: { e, look: 0 }, pose: K0 === DAN ? { bob: -j * 26, arms: [[-.1, -.1], [2.7, .2]] } : K0 === ERL ? {} : { bob: -j * 22, arms: [[-.6 - j * .3, -1.5], [.6 + j * .3, 1.5]], armsFront: [1, 1] } }); });
        cake(540, 1560, t); tag(540, 1700, .66, 'ДАНЯ', 'именинник', '#ff6a5a', ss(seg(dt, wt('v2', 0), wt('v2', 0) + .25)) * (1 - ss(seg(dt, wt('v2', 3) - .2, wt('v2', 3)))));
        const fl = seg(dt, wt('v2', 3) - .1, wt('v2', 3) + .25); if (fl > 0 && fl < 1) { screen(); flash(Math.sin(fl * Math.PI) * .85); } }
      else if (ph === 1) { cam(540, 1100, 1.25 + (dt - wt('v2', 6)) * .05, t, .3); lobby(t); g.fillStyle = 'rgba(10,4,4,.35)'; g.fillRect(-300, -300, W + 600, H + 600);
        who(HOST, 360, 1760, .9, { face: { e: 'neutral' }, pose: { arms: [[-.1, -.1], [1.2, .3]], armsFront: [0, 1] } }); P(R(560, 1150, 230, 140, 10), '#3a2a20', 7);
        for (let i = 0; i < 4; i++) { const k = clamp((dt - wt('v2', 6) - i * .16) / .35, 0, 1); if (k <= 0 || k >= 1) continue; P(R(lerp(1100, 640 + i * 30, k) - 26, lerp(900, 1160, k) - 160 * Math.sin(k * Math.PI), 52, 90, 10), '#14141a', 5); } }
      else { const k = clamp((dt - wt('v2', 8) + .1) / .16, 0, 1); screen(); g.fillStyle = '#0c0808'; g.fillRect(0, 0, W, H); shake(t, k >= 1 ? Math.max(0, 1 - (dt - wt('v2', 8) - .06) / .45) : 0);
        P(R(220, 300, 640, 1300, 12), '#050303', 7); glowAt(540, 950, 560, `rgba(255,170,90,${.45 * (1 - k)})`); P(R(220, 300, 640 * lerp(.12, 1, k), 1300, 12), '#5a3628', 8); P(E(220 + 640 * lerp(.12, 1, k) - 64, 980, 20, 20), '#c8a040', 5); } break; }
    case 'cast': { const T4 = [wt('v3', 0), wt('v3', 2), wt('v3', 4), wt('v3', 9)].map(x => x - .1), i = T4.filter(x => dt >= x).length - 1, F = [[320, ALI, 'АЛИНА', 'трусиха', '#ff8ac0'], [120, TMR, 'ТИМУР', 'шутник', '#ffd23a'], [960, ERL, 'МАКС', 'не боится ничего', '#7ab0ff'], [760, ARM, 'АРМАН', 'это я', '#7ad8ff']];
      const fx = i < 0 ? 540 : F[i][0], k = i < 0 ? 1 : ss(clamp((dt - T4[i]) / .35, 0, 1)), px = i < 1 ? 540 : F[i - 1][0]; cam(lerp(px, fx, k), 1180, 1.45, t, .3); lobby(t);
      const GEST = { [ALI.top]: { arms: [[-.5, -1.7], [.5, 1.7]], armsFront: [1, 1] }, [TMR.top]: { arms: [[-.1, -.1], [2.4, .4 + Math.sin(t * 12) * .2]], headTilt: Math.sin(t * 14) * .05 }, [ERL.top]: { arms: [[-.7, -1.9], [.7, 1.9]], armsFront: [1, 1] }, [ARM.top]: { arms: [[-.1, -.1], [2.6, .5 + Math.sin(t * 10) * .4]] } };
      [[120, TMR], [320, ALI], [540, DAN], [760, ARM], [960, ERL]].forEach(([x, K0]) => { const on = i >= 0 && F[i][1] === K0; who(K0, x, 1700, .66, { flip: x > 540, face: { e: K0 === ALI ? 'scared' : K0 === TMR ? 'happy' : K0 === ERL ? 'smirk' : K0 === DAN ? 'happy' : 'neutral', look: 0 }, pose: on ? GEST[K0.top] : {} }); });
      if (i >= 0) tag(F[i][0], 1700, .66, F[i][2], F[i][3], F[i][4], ss(clamp((dt - T4[i]) / .25, 0, 1))); break; }
    case 'speaker': { const on = flickOn(t, 12, .35); cam(540, K(u, 1150, 760), K(u, 1.0, 1.25), t, .3); ward(t, on ? 1 : .15); const back = ss(clamp(dt / .5, 0, 1)) * 30;
      [[150, TMR], [330, ALI], [540, ARM], [740, DAN], [930, ERL]].forEach(([x, K0]) => who(K0, x, 1700 - back, .6, { flip: x > 540, face: { e: K0 === DAN ? 'neutral' : 'scared', look: 0, lookY: -.8 } })); break; }
    case 'voice': { screen(); g.fillStyle = '#080404'; g.fillRect(0, 0, W, H); shake(t, .3); push(540, 820, 1 + u * .1); rings(540, 820, 300, 520, dt, '#ff3a3a'); speaker(540, 820, 2.6, t, 1);
      O.push(() => { const a = ss(seg(dt, .05, .2)), gl = Math.sin(t * 30) > .3; screen(); g.save(); g.globalAlpha = a; g.font = '900 100px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 18; g.strokeStyle = '#000';
        for (const [txt, y] of [['ВЫЙДЕТ', 1300], ['ТОЛЬКО ОДИН', 1420]]) { const dx = gl ? (hash(Math.floor(t * 30) + y) - .5) * 30 : 0; g.strokeText(txt, 470 + dx, y); if (gl) { g.fillStyle = 'rgba(40,220,255,.7)'; g.fillText(txt, 462 - dx, y); } g.fillStyle = '#ff3b3b'; g.fillText(txt, 470 + dx, y); } g.restore(); }); break; }
    case 'laugh': { cam(540, 980, 1.35 + dt * .05, t, .5); ward(t, 1); who(TMR, 470, 1780, 1.0, { face: { e: Math.sin(t * 14) > 0 ? 'happy' : 'smirk', look: 0, lookY: -.6 }, pose: { bob: -Math.abs(Math.sin(t * 12)) * 14, arms: [[-.1, -.1], [2.4, .4]], headTilt: Math.sin(t * 16) * .06 } }); break; }
    case 'zero': { screen(); g.fillStyle = '#050304'; g.fillRect(0, 0, W, H); const z = dt > wt('v7', 3) - .15, left = z ? 0 : 3598 - Math.floor(dt * 1800); shake(t, z ? .3 : 0);
      timerPanel(z ? '00:00' : ((n => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`)(Math.max(0, left))), z ? '#ff0a2a' : '#ff2a2a', !z, t); if (z && Math.sin(t * 16) > 0) glowAt(540, 770, 760, 'rgba(255,0,30,.32)'); break; }
    case 'check': { const go = wt('v8', 2) - .1;
      if (dt < go) { cam(540, 880, 1.6, t, .4); ward(t, .8); who(ERL, 540, 1740, 1.0, { face: { e: 'determined', look: 0 }, pose: { arms: [[-.1, -.1], [1.3, -.4]], armsFront: [0, 1], headTilt: Math.sin(t * 9) * .03 }, holdItem: torch(.14, 700) }); }
      else { const k = ss(clamp((dt - go) / 2.2, 0, 1)); cam(540, 1000, 1.0 + k * .08, t, .3); corridor(t, 1); const sc = lerp(.8, .42, k), y = lerp(1800, 1330, k);
        who(ERL, 540, y, sc, { face: { e: 'determined', look: 0 }, pose: { ...walk((dt - go) * 7, .9), arms: [[-.1, -.1], [2.0, .2]], armsFront: [0, 1] }, holdItem: torch(.18, 1200) }); } break; }
    case 'gone': { const off = wt('v9', 1) - .05, back = wt('v9', 4) - .1, lit = dt < off || (dt > back && (dt - back > .25 || flickOn(t, 20, .5)));
      cam(540, 1150, 1.0 + u * .12, t, .25); corridor(t, lit ? 1 : 0); if (dt < off) who(ERL, 540, 1330, .42, { face: { e: 'determined' }, pose: { arms: [[-.1, -.1], [2.0, .2]], armsFront: [0, 1] }, holdItem: torch(.18, 1200) });
      if (!lit) { screen(); g.fillStyle = 'rgba(0,0,0,.96)'; g.fillRect(0, 0, W, H); }
      else if (dt > back) { g.save(); g.translate(560, 1560); g.rotate(-.22 + Math.sin(dt * 2) * .04); P(R(-56, -18, 100, 36, 9), '#2a2a30', 6); P(R(40, -22, 20, 44, 5), '#5a5a62', 4); g.restore(); beam([[610, 1545], [610, 1570], [1300, 1480], [1300, 1700]], '#fff4c8', .2); } break; }
    case 'sleeve': { cam(560, 920, 1.55 + u * .08, t, .5); corridor(t, 0);
      who(ARM, 640, 1760, .95, { face: { e: 'worry', look: -1 }, pose: { arms: [[-.5, -.4], [1.1, .2]], armsFront: [0, 1] }, holdItem: torch(.2, 1100) });
      who(ALI, 380, 1760, .9, { face: { e: 'cry', look: 1 }, pose: { arms: [[-.3, -.8], [1.25, .35]], armsFront: [1, 1], headTilt: .06 + Math.sin(t * 20) * .015, lean: .06 } }); dark(560, 900, 900, .75); break; }
    case 'smile': { const tw = wt('v13', 4) - .1;
      if (dt < tw) { cam(540, 860, 1.7, t, .4); corridor(t, .25); who(TMR, 540, 1760, 1.0, { face: { e: 'sad', look: 0, lookY: .5 }, pose: { arms: [[-.2, -.3], [.2, .3]] } }); dark(540, 900, 900, .6); }
      else { const k = ss(clamp((dt - wt('v13', 6) + .1) / .5, 0, 1)); cam(lerp(560, 660, k), lerp(880, 1120, k), lerp(1.6, 2.2, k), t, .3); corridor(t, 0);
        who(DAN, 540, 1760, 1.0, { face: { e: 'smirk', look: 0 }, pose: { arms: [[-.1, -.1], [.1, .1]] } }); backpack(540, 1760, 1.0, 1, 1); glowAt(540, 1000, 520, 'rgba(255,40,40,.22)'); dark(lerp(560, 660, k), lerp(880, 1120, k), 900, .7); } break; }
    case 'behind': { const turn = wt('v14', 1) - .1, sc0 = wt('v14', 2), sc1 = sc0 + .4, up = wt('v14', 5) - .1; cam(540, 1000, 1.25, t, .4); corridor(t, 0);
      const flipped = dt > turn, mk = dt > sc0 && dt < sc1 ? 1 : 0; if (mk) { g.save(); g.globalAlpha = .95; who(HOST, 250, 1700, .85, { face: { e: 'neutral' } }); g.restore(); }
      who(ARM, 620, 1760, .95, { flip: !flipped, face: { e: dt > up ? 'scared' : 'worry', look: 0, lookY: dt > up ? -1 : 0 }, pose: { arms: [[-.1, -.1], [1.0, .2]], armsFront: [0, 1] }, holdItem: torch(.2, 1100) });
      if (dt > up) speaker(540, 420, 1.0, t, ss(clamp((dt - up) / .4, 0, 1))); dark(dt > up ? 540 : 620, dt > up ? 700 : 1000, 950, .78); if (mk) { screen(); shake(t, .5); } break; }
    case 'rule': { const ta = wt('v15', 4) - .1, tb = wt('v15', 6) - .1, tc = wt('v15', 7) - .1; screen(); g.fillStyle = '#0a0404'; g.fillRect(0, 0, W, H); shake(t, dt > tc ? .3 : .12);
      rings(540, 330, 120, 300, dt, '#ff3a3a', 3); speaker(540, 330, 1.1, t, 1);
      const A = eo(seg(dt, ta, ta + .3)), B = eo(seg(dt, tb, tb + .3));
      if (A > 0) { g.save(); g.globalAlpha = A; g.translate(0, (1 - A) * 80); portrait(ALI, 70, 560, 440, 620, t, 'cry', '#3a1424'); textC('АЛИНА', 290, 1240, 64, '#ff8ac0', 900); g.restore(); }
      if (B > 0) { g.save(); g.globalAlpha = B; g.translate(0, (1 - B) * 80); portrait(TMR, 570, 560, 440, 620, t, 'scared', '#2a2410'); textC('ТИМУР', 790, 1240, 64, '#ffd23a', 900); g.restore(); }
      if (A > 0 && B > 0) { const v = ss(seg(dt, tb + .3, tb + .6)); g.save(); g.globalAlpha = v; P(E(540, 870, 70, 70), '#ff3b3b', 8); textC('ИЛИ', 540, 874, 40, '#fff', 900); g.restore(); }
      if (dt > tc) { const r = .25 + .15 * Math.sin(t * 10); g.fillStyle = `rgba(160,0,0,${r})`; g.fillRect(0, 0, W, H); } break; }
    case 'choice': { screen(); g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H); O.push(() => choiceScreen(t, dt)); break; }
    default: { screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  }
  return O;
}
// ---------------------------------------------------------------- the end: whom to choose (cards inside the safe zone)
function choiceScreen(t, dt) { screen(); const v = VO.find(x => x.id === 'v10'), t0 = v.t - b0('choice');
  g.save(); g.font = '900 72px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('КОГО МНЕ ВЫБРАТЬ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('КОГО МНЕ ВЫБРАТЬ?', W / 2 - 70, 250); g.restore();
  const C = [['А', 'АЛИНА', '#e8443c', ALI, 'scared', '#3a1424'], ['Б', 'ТИМУР', '#2a7ae8', TMR, 'shock', '#2a2410']];
  C.forEach(([Lt, txt, col, K0, e, bg], i) => { const ti = t0 + [0, (WORDS.v10?.[3]?.[1] ?? 1.6) - .1][i], uu = eo(seg(dt, ti, ti + .35)); if (uu <= 0) return; const x = 80, y = 340 + i * 600, w = W - 220, h = 560;
    g.save(); g.globalAlpha = uu; g.translate(0, 40 * (1 - uu)); g.save(); g.beginPath(); g.roundRect(x, y, w, h, 34); g.clip(); g.fillStyle = bg; g.fillRect(x, y, w, h); glowAt(x + w / 2, y + 220, 340, 'rgba(255,255,255,.12)');
    who(K0, x + w / 2, y + h + 760, 1.3, { face: { e, look: 0 } }); g.fillStyle = 'rgba(8,8,14,.88)'; g.fillRect(x, y + h - 130, w, 130); g.restore();
    g.beginPath(); g.roundRect(x, y, w, h, 34); g.lineWidth = 9; g.strokeStyle = '#000'; g.stroke(); g.beginPath(); g.arc(x + 80, y + h - 65, 46, 0, TAU); g.fillStyle = col; g.fill(); g.lineWidth = 6; g.stroke();
    g.font = '900 60px Rubik'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff'; const m = g.measureText(Lt); g.fillText(Lt, x + 80, y + h - 65 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
    g.font = '900 54px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(txt, x + 150, y + h - 65); g.restore(); });
  const fk = ss(seg(dt, t0 + (DURS.v10 ?? 3.4) + .1, t0 + (DURS.v10 ?? 3.4) + .5)); g.save(); g.globalAlpha = fk; g.font = '900 50px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000';
  g.strokeText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1580); g.fillStyle = '#ffd23a'; g.fillText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1580); g.restore(); }
// ---------------------------------------------------------------- the counter — the series' signature: how many are left
function counter(t) { if (t >= b0('choice')) return; const sw = WT('v9', 5) - .1, n = t < sw ? 5 : 4, k = clamp((t - sw) / .6, 0, 1), pulse = n === 4 ? 1 + Math.sin(k * Math.PI) * .3 : 1;
  screen(); g.save(); g.translate(470, 175); g.scale(pulse, pulse); P(R(-200, -40, 400, 80, 40), 'rgba(8,8,12,.82)', 5, n === 4 && k < 1 ? '#ff3a3a' : 'rgba(255,255,255,.45)');
  g.font = '900 36px Rubik'; g.textBaseline = 'middle'; g.textAlign = 'right'; g.fillStyle = '#fff'; g.fillText('ОСТАЛОСЬ:', 76, 2); g.textAlign = 'left'; g.font = '900 50px Rubik'; g.fillStyle = '#ff3b3b'; g.fillText(String(n), 98, 2); g.restore(); }

// ---------------------------------------------------------------- captions (the «Одна фраза» look: two words at a time, key words yellow)
const CAPY = .735;
const span = v => { const i = VO.indexOf(v), nx = VO[i + 1]; let b = v.t + Math.max(.9, (DURS[v.id] ?? 2.5) + .3); if (nx) b = Math.min(b, nx.t - .04); return [v.t - .05, b]; };
function words(v) { const raw = v.text.split(' ').filter(w => /[\wа-яё]/i.test(w)); const ws = WORDS[v.id] || raw.map((w, i) => [w, i * .3]); let q = false;
  return ws.map(([w, st], i) => { const o = raw[i] || w; if (/«/.test(o)) q = true; const base = { t: '#ffd23a', m: '#8ab8ff', a: '#ff9ac8', s: '#ff5a5a' }[v.who] || (q ? '#7ad8ff' : '#ffffff'); const col = (RED[v.id] || []).includes(o.toLowerCase().replace(/[«]/g, '')) ? '#ffe23a' : base; if (/»/.test(o)) q = false; return { w: o.replace(/[«»]/g, ''), st, col }; }); }
function captions(t) {
  const v = VO.find(v => t >= span(v)[0] && t < span(v)[1]); if (!v || NOCAP.has(v.id) || v.id === 'v10') return;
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
  const O = shot(Math.min(t, DUR - .01)); if (shotAt(t) !== 'choice') grade('rgba(40,20,60,.25)', .6); O.forEach(f => { screen(); g.save(); f(); g.restore(); }); grain(t, .06);
  screen(); for (const c of CUTS()) { const d = t - c; if (d > -.05 && d < .08) { g.fillStyle = `rgba(255,255,255,${.16 * (1 - Math.abs(d - .015) / .065)})`; g.fillRect(0, 0, W, H); } }
  counter(t); captions(t);
}
const CUTS = (() => { let c = null; return () => c || (c = BEATS.slice(1).map(([, n]) => b0(n))); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: 0, type: 'sting' }); ev.push({ t: 0, type: 'flicker', d: b1('hook') });
  ev.push({ t: WT('v2', 3) - .1, type: 'pop' }); for (let i = 0; i < 4; i++) ev.push({ t: WT('v2', 6) + i * .16 + .3, type: 'click' }); ev.push({ t: WT('v2', 8) + .06, type: 'thud' });
  for (const j of [0, 2, 4, 9]) ev.push({ t: WT('v3', j) - .1, type: 'pop' });
  ev.push({ t: at('speaker'), type: 'flicker', d: b1('speaker') - b0('speaker') }); ev.push({ t: at('voice', .02), type: 'hit' });
  ev.push({ t: WT('v7', 3) - .15, type: 'sting' }); ev.push({ t: WT('v8', 2), type: 'steps', d: b1('check') - WT('v8', 2), slow: true }); ev.push({ t: WT('v9', 1) - .05, type: 'thud' });
  ev.push({ t: WT('v9', 5) - .1, type: 'hit' }); ev.push({ t: WT('v9', 5) - .1, type: 'heart', d: b1('rule') - WT('v9', 5) });
  ev.push({ t: WT('v9', 4), type: 'flicker', d: .5 }); ev.push({ t: WT('v13', 6) - .1, type: 'sting' }); ev.push({ t: WT('v14', 2), type: 'hit' }); ev.push({ t: WT('v14', 5) - .1, type: 'sting' });
  ev.push({ t: WT('v15', 4) - .1, type: 'pop' }); ev.push({ t: WT('v15', 6) - .1, type: 'pop' }); ev.push({ t: WT('v15', 7) - .1, type: 'sting' }); ev.push({ t: at('choice'), type: 'hit' });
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
