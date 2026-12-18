// «Итоги года» №1 — «Итоги 2026: школьник»: a year-in-review recap of a 14-year-old (Тимур) as bright cards with big numbers,
// the hero acting each card in the 2D story look. Voice: Gemini TTS Puck; an own lo-fi beat; ends with the A/B choice of the next episode.
import { person, head, LOOKS } from './src2d/person.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';
const BEATS = [['v1', 'hook', 3.0], ['v2', 'phone', 0], ['v3', 'word', 0], ['v4', 'shaurma', 0], ['v5', 'mom', 0], ['v6', 'hw', 0], ['v7', 'money', 0], ['v8', 'meet', 0], ['v9', 'motto', 0], ['v10', 'ab', 7.5]];
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text]));
const BT = {}, VO = []; let END = 0; { let tc = 0;
  for (const [id, shot, minD] of BEATS) { const d = DURS[id] ?? 2, t0 = tc, t1 = t0 + Math.max(d + .55, minD); BT[shot] = { t0, t1 }; VO.push({ id, t: t0 + .3, text: TEXT[id] }); tc = t1; } END = tc; }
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
// ================================================================ the cards: colour, label, big number, sub line, how the hero acts it
const CARDS = {
  hook:    { c: ['#1b1440', '#5b2bd6'], t: 'ИТОГИ', n: '2026', sub: 'школьник · Тимур, 14 лет' },
  phone:   { c: ['#4a1fb8', '#c13ad6'], t: 'В ТЕЛЕФОНЕ', n: 2847, unit: ' ч', sub: '= 118 дней · треть года' },
  word:    { c: ['#ff6a1a', '#ffb21a'], t: 'СЛОВО ГОДА', n: '«ЩА»', sub: 'сказано: бесконечно' },
  shaurma: { c: ['#0c8a4a', '#2fd07a'], t: 'ШАУРМЫ СЪЕДЕНО', n: 213, sub: 'в ряд — 64 метра' },
  mom:     { c: ['#1a5fd6', '#5ac8ff'], t: 'ФРАЗА МАМЫ ГОДА', n: '«Шапку надень!»', sub: '× 1 040 раз' },
  hw:      { c: ['#0a7c86', '#27d1c4'], t: 'ДОМАШКУ СДЕЛАЛ САМ', n: 4, unit: ' раза', sub: 'остальное — нейросеть' },
  money:   { c: ['#c98a00', '#ffd43b'], t: 'ДЕНЬГИ ЗА ГОД', n: 412000, unit: ' ₸', sub: '' },
  meet:    { c: ['#2a0a12', '#8a1a2a'], t: 'САМЫЙ СТРАШНЫЙ ДЕНЬ', n: 'Родительское\nсобрание', sub: 'мама вернулась… и молчала' },
  motto:   { c: ['#d6286a', '#ff7aa8'], t: 'ДЕВИЗ ГОДА', n: '«С понедельника\nначну»', sub: '' },
};
const ORDER = ['phone', 'word', 'shaurma', 'mom', 'hw', 'money', 'meet', 'motto'];
const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
function bg(c1, c2, t) { const gr = g.createLinearGradient(0, 0, W * .4, H); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.save(); g.globalAlpha = .12; g.fillStyle = '#fff'; for (let i = 0; i < 5; i++) { const r = 160 + hash(i) * 260; g.beginPath(); g.arc((hash(i + 3) * W + t * 12 * (i % 2 ? 1 : -1)) % (W + 400) - 200, hash(i + 7) * H, r, 0, TAU); g.fill(); } g.restore(); }
function txt(s, x, y, size, col = '#fff', a = 1, wt = 900, al = 'center') { if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a); g.font = `${wt} ${size}px Rubik, Inter`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = col;
  s.split('\n').forEach((l, i, arr) => { let fs = size; while (g.measureText(l).width > 960 && fs > 30) { fs -= 4; g.font = `${wt} ${fs}px Rubik, Inter`; } g.fillText(l, x, y + (i - (arr.length - 1) / 2) * size * 1.1); g.font = `${wt} ${size}px Rubik, Inter`; }); g.restore(); }
const pop = (t, at, d = .25) => { const k = clamp((t - at) / d, 0, 1); return { a: k, s: k < 1 ? .6 + .4 * eo(k) + Math.sin(k * Math.PI) * .12 : 1 }; };
function popTxt(s, x, y, size, col, t, at) { const p = pop(t, at); if (p.a <= 0) return; g.save(); g.translate(x, y); g.scale(p.s, p.s); txt(s, 0, 0, size, col, p.a); g.restore(); }
function hero(x, y, s, o = {}) { person(g, x, y, s, { look: LOOKS.arman, ...o }); }
const blink = t => ((t * 1.0) % 3.3) < .12;
// ---- props
function phoneBig(x, y, k, t) { g.save(); g.translate(x, y); g.rotate(-.08); g.fillStyle = '#16161c'; g.beginPath(); g.roundRect(-70, -130, 140, 260, 24); g.fill(); g.strokeStyle = '#2a1c22'; g.lineWidth = 7; g.stroke();
  const gr = g.createLinearGradient(0, -110, 0, 110); gr.addColorStop(0, '#ff5aa0'); gr.addColorStop(1, '#5a7aff'); g.fillStyle = gr; g.beginPath(); g.roundRect(-58, -112, 116, 224, 14); g.fill();
  g.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 4; i++) { g.beginPath(); g.roundRect(-46, -96 + ((i * 60 - t * 120) % 240 + 240) % 240, 92, 44, 8); g.fill(); } g.restore(); }
function shaurma(x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = '#f3d9a4'; g.strokeStyle = '#2a1c22'; g.lineWidth = 6;
  g.beginPath(); g.roundRect(-30, -80, 60, 160, 28); g.fill(); g.stroke(); g.fillStyle = '#c0392b'; g.beginPath(); g.ellipse(0, -78, 24, 12, 0, 0, TAU); g.fill(); g.fillStyle = '#3aa655'; g.beginPath(); g.ellipse(-8, -84, 10, 7, 0, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(160,110,40,.6)'; g.lineWidth = 4; for (let i = -40; i < 70; i += 30) { g.beginPath(); g.moveTo(-28, i); g.lineTo(28, i + 16); g.stroke(); } g.restore(); }
function hat(x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = '#2a1c22'; g.lineWidth = 6; g.fillStyle = '#e63946'; g.beginPath(); g.moveTo(-90, 20); g.quadraticCurveTo(-90, -90, 0, -95); g.quadraticCurveTo(90, -90, 90, 20); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-98, 0, 196, 40, 18); g.fill(); g.stroke(); g.beginPath(); g.arc(0, -105, 28, 0, TAU); g.fill(); g.stroke(); g.restore(); }
function robot(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = '#2a1c22'; g.lineWidth = 6; g.fillStyle = '#cfd8e3'; g.beginPath(); g.roundRect(-90, -100, 180, 150, 30); g.fill(); g.stroke();
  g.fillStyle = '#16212e'; g.beginPath(); g.roundRect(-70, -80, 140, 80, 18); g.fill(); g.fillStyle = '#5ff2ff'; for (const ex of [-30, 30]) { g.beginPath(); g.arc(ex, -42, blink(t) ? 3 : 12, 0, TAU); g.fill(); }
  g.beginPath(); g.moveTo(0, -100); g.lineTo(0, -135); g.stroke(); g.fillStyle = '#ff4f7b'; g.beginPath(); g.arc(0, -140, 10, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = '#cfd8e3'; g.beginPath(); g.roundRect(-70, 50, 140, 120, 20); g.fill(); g.stroke();
  const w = Math.sin(t * 18) * 10; g.save(); g.translate(80, 90); g.rotate(-.6 + w * .02); g.fillStyle = '#cfd8e3'; g.beginPath(); g.roundRect(0, -12, 90, 24, 12); g.fill(); g.stroke(); g.fillStyle = '#ffd23f'; g.fillRect(84, -6, 40, 12); g.restore(); g.restore(); }
function notebook(x, y, t) { g.save(); g.translate(x, y); g.rotate(.05); g.fillStyle = '#fff'; g.strokeStyle = '#2a1c22'; g.lineWidth = 6; g.beginPath(); g.roundRect(-150, -100, 300, 200, 10); g.fill(); g.stroke();
  g.strokeStyle = '#9fc4ff'; g.lineWidth = 3; for (let i = -70; i < 100; i += 28) { g.beginPath(); g.moveTo(-140, i); g.lineTo(140, i); g.stroke(); }
  g.fillStyle = '#2b4f86'; g.font = '700 34px Rubik'; const n = Math.floor((t * 6) % 14); for (let i = 0; i < Math.min(5, n); i++) g.fillText(['2+2=4', 'x = 7', '√49 = 7', 'S = ab', 'v = s/t'][i], -120, -60 + i * 28); g.restore(); }
function donut(x, y, r, t) { const parts = [[.6, '#ff6b6b', 'Шаурма'], [.3, '#7c5cff', 'Донаты'], [.1, '#2a2a3a', 'Потерял']]; let a0 = -Math.PI / 2; const k = clamp(t, 0, 1);
  parts.forEach(([p, c, l], i) => { const a1 = a0 + p * TAU * k; g.beginPath(); g.arc(x, y, r, a0, a1); g.arc(x, y, r * .55, a1, a0, true); g.closePath(); g.fillStyle = c; g.fill(); g.lineWidth = 6; g.strokeStyle = '#2a1c22'; g.stroke();
    const am = (a0 + a1) / 2; if (k > .9) { txt(`${l} ${Math.round(p * 100)}%`, x + Math.cos(am) * (r + 120), y + Math.sin(am) * (r + 40), 40, '#1a1a1a', (k - .9) * 10, 900); } a0 = a1; }); }
function door(x, y, open, t) { g.save(); g.translate(x, y); g.fillStyle = '#1a0a0e'; g.fillRect(-150, -420, 300, 420); const gl = g.createLinearGradient(0, -420, 0, 0); gl.addColorStop(0, 'rgba(255,220,150,.9)'); gl.addColorStop(1, 'rgba(255,180,100,.6)');
  g.fillStyle = gl; g.fillRect(-150, -420, 300 * open, 420); g.fillStyle = '#5a2a1a'; g.strokeStyle = '#2a1c22'; g.lineWidth = 6; g.beginPath(); g.rect(-150 + 300 * open, -420, 300 * (1 - open) + 4, 420); g.fill(); g.stroke();
  if (open > .3) { g.fillStyle = '#0a0406'; g.beginPath(); g.ellipse(-150 + 300 * open * .55, -300, 50, 60, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-150 + 300 * open * .55 - 90, 0); g.quadraticCurveTo(-150 + 300 * open * .55, -320, -150 + 300 * open * .55 + 90, 0); g.fill(); }
  g.restore(); }
function calendar(x, y, t) { const flips = Math.floor(t * 2.2), k = (t * 2.2) % 1; const days = ['ПОНЕДЕЛЬНИК', 'ПОНЕДЕЛЬНИК', 'ПОНЕДЕЛЬНИК', 'ПОНЕДЕЛЬНИК'];
  g.save(); g.translate(x, y); g.fillStyle = '#fff'; g.strokeStyle = '#2a1c22'; g.lineWidth = 7; g.beginPath(); g.roundRect(-220, -180, 440, 340, 24); g.fill(); g.stroke(); g.fillStyle = '#e63946'; g.beginPath(); g.roundRect(-220, -180, 440, 90, [24, 24, 0, 0]); g.fill(); g.stroke();
  txt(days[flips % 4], 0, -135, 46, '#fff'); txt(String(1 + (flips * 7) % 28), 0, 20, 150, '#1a1a1a'); g.restore(); }
// ---- per-card scene
function card(s, t) {
  const C = CARDS[s], lt = t - b0(s), u = clamp(lt / (b1(s) - b0(s)), 0, 1);
  bg(C.c[0], C.c[1], t);
  // header pill + counter
  g.save(); g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.roundRect(250, 190, 580, 70, 35); g.fill(); g.restore(); txt('ИТОГИ 2026 · ШКОЛЬНИК', 540, 226, 34, '#fff', 1, 700);
  const idx = ORDER.indexOf(s); if (idx >= 0) txt(`${idx + 1} / ${ORDER.length}`, 540, 300, 30, 'rgba(255,255,255,.75)', 1, 700);
  // title + number
  popTxt(C.t, 540, 400, 66, '#fff', t, b0(s) + .05);
  const vt = VO.find(v => v.id === BEATS.find(b => b[1] === s)[0]).t, nAt = vt + (s === 'phone' || s === 'shaurma' || s === 'money' || s === 'hw' ? .9 : 1.2);
  if (typeof C.n === 'number') { const k = eo(clamp((t - nAt) / .9, 0, 1)); if (t > nAt - .05) { g.save(); const p = pop(t, nAt, .2); g.translate(540, 590); g.scale(p.s, p.s); txt(fmt(C.n * k) + (C.unit || ''), 0, 0, 190, '#fff', p.a); g.restore(); } }
  else popTxt(C.n, 540, 600, C.n.length > 12 ? 92 : 190, '#fff', t, nAt);
  if (C.sub) popTxt(C.sub, 540, s === 'meet' || s === 'motto' ? 790 : 760, 48, 'rgba(255,255,255,.92)', t, nAt + .8);
  const fy = 1690, sc = .78, f = (e, o = {}) => ({ e: blink(t) ? 'tired' : e, look: o.look ?? 0, lookY: o.lookY ?? .2 });
  if (s === 'hook') {
    for (let i = 0; i < 60; i++) { const y = ((hash(i) * H + lt * (180 + hash(i + 9) * 220)) % (H + 100)) - 50, x = hash(i + 1) * W; g.save(); g.translate(x, y); g.rotate(lt * 3 + i); g.fillStyle = ['#ffd23f', '#ff5aa0', '#5ac8ff', '#7dffb0'][i % 4]; g.fillRect(-10, -5, 20, 10); g.restore(); }
    const wave = Math.sin(t * 9) * .25; hero(540, fy, sc, { pose: { arms: [[-.15, -.05], [2.5 + wave, .6]], armsFront: [0, 1], headTilt: .06, bob: Math.abs(Math.sin(t * 4)) * -8 }, face: f('happy') });
    popTxt('ГОТОВ?', 540, 900, 80, '#ffd23f', t, b0(s) + 1.9); }
  else if (s === 'phone') { hero(470, fy, sc, { pose: { arms: [[-.12, -.05], [.2, -1.9]], armsFront: [0, 1], headTilt: .22, turn: .2 }, face: f('tired', { look: .5, lookY: .7 }) }); phoneBig(650, 1260, 1, t);
    const k = eo(clamp((t - nAt - .9) / .6, 0, 1)); if (k > 0) { g.save(); g.translate(880, 1000); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 90, -Math.PI / 2, -Math.PI / 2 + TAU / 3 * k); g.closePath(); g.fillStyle = '#ffd23f'; g.fill(); g.beginPath(); g.arc(0, 0, 90, 0, TAU); g.strokeStyle = '#fff'; g.lineWidth = 6; g.stroke(); g.restore(); txt('1/3 года', 880, 1130, 34, '#fff', k); } }
  else if (s === 'word') { const sp = .5 + .5 * Math.sin(t * 7); hero(540, fy, sc, { pose: { arms: [[-.3, -.2], [.3, .2]], headTilt: -.05 + sp * .04 }, face: { e: sp > .5 ? 'smirk' : 'neutral', look: 0, lookY: .2, talk: sp } });
    for (let i = 0; i < 5; i++) { const a = clamp((t - nAt - .4 - i * .25) / .2, 0, 1); if (a <= 0) continue; const x = [210, 870, 180, 900, 540][i], y = [1000, 1060, 1260, 1300, 920][i]; g.save(); g.globalAlpha = a; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(x - 90, y - 50, 180, 100, 40); g.fill(); g.restore(); txt('ща', x, y, 58, '#ff6a1a', a); } }
  else if (s === 'shaurma') { hero(300, fy, sc, { pose: { arms: [[-.12, -.05], [-.9, -1.4]], armsFront: [0, 1], headTilt: .1, turn: .3 }, face: f('happy') }); shaurma(360, 1180, .9, -.3);
    const k = clamp((t - nAt - .8) / 1.6, 0, 1); for (let i = 0; i < 14; i++) if (i / 14 < k) shaurma(560 + i * 42 - k * 200, 1520, .55, Math.PI / 2);
    if (k > .3) { g.save(); g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.moveTo(520, 1600); g.lineTo(1060, 1600); g.stroke(); g.restore(); txt('→ 64 м →', 790, 1640, 40, '#fff', (k - .3) * 3); } }
  else if (s === 'mom') { const hk = eo(clamp((t - nAt - .6) / .8, 0, 1)); person(g, 280, fy, sc, { look: LOOKS.mum, pose: { arms: [[-.12, -.05], [-1.6, -.1]], armsFront: [0, 1], headTilt: -.05, turn: .3 }, face: { e: 'angry', look: .6, lookY: .3, talk: .5 + .5 * Math.sin(t * 14) } });
    hero(780, fy, sc, { flip: true, pose: { arms: [[-.6, 1.4], [.6, -1.4]], headTilt: .1 }, face: f('tired', { look: -.5 }) });
    hat(lerp(330, 780, hk), lerp(1050, 905 - 40, hk), .72);
    for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc((hash(i) * W + Math.sin(t + i) * 20), (hash(i + 5) * H + lt * 120) % H, 4 + hash(i) * 6, 0, TAU); g.fill(); } }
  else if (s === 'hw') { hero(270, fy, sc, { pose: { sit: false, arms: [[-.12, -.05], [.12, .06]], headTilt: .1, turn: .3 }, face: f('smirk', { look: .6 }) }); robot(760, 1300, 1, t); notebook(760, 1560, lt);
    const k = clamp((t - nAt - .6) / .6, 0, 1); if (k > 0) { g.save(); g.globalAlpha = k; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(80, 900, 380, 150, 30); g.fill(); g.fillStyle = '#0a7c86'; g.beginPath(); g.roundRect(80, 900, 380 * .02 + 30, 150, 30); g.fill(); g.restore(); txt('САМ: 4', 270, 975, 54, '#0a7c86', k);
      g.save(); g.globalAlpha = k; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(560, 900, 420, 150, 30); g.fill(); g.restore(); txt('ИИ: 196', 770, 975, 54, '#ff4f7b', k); } }
  else if (s === 'money') { const dk = clamp((t - nAt - 1.4) / 1.2, 0, 1); donut(540, 1020, 200, dk); hero(540, fy + 90, .6, { pose: { arms: [[-.6, 1.4], [.6, -1.4]], headTilt: .1 }, face: f(dk > .8 ? 'shock' : 'worry') }); }
  else if (s === 'meet') { const op = eo(clamp((t - nAt - 1.0) / 1.0, 0, 1)); door(760, fy - 40, op, t); hero(300, fy, sc, { pose: { arms: [[-.5, -1.8], [.5, 1.8]], armsFront: [1, 1], headTilt: .05, bob: Math.sin(t * 40) * 3 }, face: f(op > .2 ? 'scared' : 'worry', { look: .6 }) });
    g.save(); g.globalAlpha = .35 * op; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.restore(); }
  else if (s === 'motto') { calendar(720, 1180, lt); hero(280, fy, sc, { pose: { arms: [[-.12, -.05], [2.3, .4]], armsFront: [0, 1], headTilt: -.06 }, face: f('determined') }); }
}
function abCard(t) { const lt = t - b0('ab'); bg('#141029', '#3a2a8a', t);
  txt('ЧЬИ ИТОГИ', 540, 470, 86, '#fff', clamp(lt / .3, 0, 1)); txt('СЛЕДУЮЩИЕ?', 540, 570, 86, '#ffd23f', clamp((lt - .2) / .3, 0, 1));
  const cardAB = (y, L, s, col, at) => { const p = pop(t, b0('ab') + at); if (p.a <= 0) return; g.save(); g.translate(540, y + 95); g.scale(p.s, p.s); g.translate(-540, -y - 95); g.globalAlpha = p.a; g.fillStyle = col; g.beginPath(); g.roundRect(110, y, 860, 190, 40); g.fill();
    g.restore(); txt(L, 220, y + 97, 110, '#fff', p.a); txt(s, 600, y + 97, 70, '#fff', p.a); };
  cardAB(700, 'А', 'ИТОГИ МАМЫ', '#ff5aa0', 1.2); cardAB(930, 'Б', 'ИТОГИ УЧИТЕЛЯ', '#2a9d8f', 2.0);
  txt('Пиши в комментах 👇', 540, 1230, 56, '#fff', clamp((lt - 3.4) / .4, 0, 1), 700); txt('и свои итоги тоже 😏', 540, 1310, 46, 'rgba(255,255,255,.8)', clamp((lt - 4.4) / .4, 0, 1), 700); }
function render(t) {
  t = clamp(t, 0, DUR - .01); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const s = shotAt(t), lt = t - b0(s), sl = lt < .22 ? (1 - eo(lt / .22)) * W * .35 : 0;   // each card slides in from the right
  g.save(); g.translate(sl, 0); if (s === 'ab') abCard(t); else card(s, t); g.restore();
  if (lt < .22 && s !== 'hook') { g.fillStyle = `rgba(255,255,255,${(1 - lt / .22) * .35})`; g.fillRect(0, 0, W, H); }
}
// sound events: a whoosh on each card, ticks while a number counts, a ding when it lands, a door creak, a gasp of silence
const EV = []; for (const v of VO) EV.push({ t: +v.t.toFixed(3), type: 'vo', id: v.id });
for (const [, s] of BEATS) EV.push({ t: +b0(s).toFixed(3), type: 'whoosh' });
for (const s of ['phone', 'shaurma', 'money', 'hw']) { const vt = VO.find(v => v.id === BEATS.find(b => b[1] === s)[0]).t; EV.push({ t: +(vt + .9).toFixed(3), type: 'count', d: .9 }, { t: +(vt + 1.8).toFixed(3), type: 'ding' }); }
for (const s of ['word', 'mom', 'meet', 'motto']) { const vt = VO.find(v => v.id === BEATS.find(b => b[1] === s)[0]).t; EV.push({ t: +(vt + 1.2).toFixed(3), type: 'pop' }); }
{ const vt = VO.find(v => v.id === 'v8').t; EV.push({ t: +(vt + 2.2).toFixed(3), type: 'creak' }, { t: +(vt + 2.2).toFixed(3), type: 'duck', d: 2.4 }); }
await document.fonts.load('900 66px Rubik'); await document.fonts.load('700 34px Rubik');
window.render = render; window.DUR = DUR; window.EV = EV;
window.SUBS_CUES = VO.map(v => ({ t0: v.t, t1: v.t + (DURS[v.id] ?? 2), text: v.text }));
render(+(QS.get('t') ?? 2)); window.READY = true;
