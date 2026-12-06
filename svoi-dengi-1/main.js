// «Свои деньги» · Серия 1 — a true-story series (vertical 1080×1920): a 14-year-old in 8th grade, his dad bought him an expensive tablet, and he wants to earn the money back himself —
// at night he makes websites with an AI. Zero orders so far. The real sites (docs/cafe, docs/barber, docs/menu) are shown as screenshots in img/. No real brands: «планшет», generic «нейросеть».
// Picture: the flat 2D story-animation kit from «Лёгкие деньги» (src2d/), a moving camera; phone/tablet screens float over the scene as cards.
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

const EP = { title: 'СВОИ ДЕНЬГИ · СЕРИЯ 1', next: 'Серия 2 — по вашему выбору' };
const BEATS = [['v0', 'hook', 2.6], ['v1', 'school', 3.6], ['v2', 'gift', 3.6], ['v3', 'decide', 4.2], ['v4', 'day', 3.6], ['v5', 'night', 5.0], ['v6', 'cafe', 5.6], ['v7', 'sites', 7.0],
  ['v8', 'problem', 3.2], ['v9', 'zero', 3.6], ['v11', 'wrote', 3.8], ['v12', 'step', 4.4], ['v10', 'choice']];
const CH = [['А', 'Пойти в кафе лично', '#ff4a4a'], ['Б', 'Снять видео про сайт', '#4ad0ff']];
const RED = { v0: ['папе', 'планшет.', 'ноль.'], v1: ['четырнадцать,', 'денег'], v2: ['дорогой', 'планшет.'], v3: ['верну', 'тенге.'], v4: ['школа,', 'тренировка.'], v5: ['нейросетью', 'сайты.'],
  v6: ['кофейня.', 'тап.'], v7: ['барбершоп', 'меню,'], v8: ['проблема.'], v9: ['ноль.', 'ноль', 'тенге.'], v11: ['трём', 'молчат.'], v12: ['не', 'сдаюсь.', 'настоящие'] };
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text]));
const BT = {}, VO = []; { let tc = 0;
  for (const [id, shot, minD] of BEATS) { const d = id ? (DURS[id] ?? 3) : 0, t0 = tc, t1 = t0 + Math.max(id ? d + .35 : 0, minD || 0); BT[shot] = { t0, t1 }; if (id) VO.push({ id, t: t0 + .1, text: TEXT[id] }); tc = t1; } }
const T = { choice: BT.choice.t0 };
const V10D = DURS.v10 ?? 9;   // the last line reads both options
const DUR = +(BT.choice.t0 + V10D + 3.0).toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
// the real site screenshots
const IMG = {}; await Promise.all(['cafe', 'cafe2', 'barber', 'barber2', 'menu'].map(n => new Promise(r => { const i = new Image(); i.onload = () => { IMG[n] = i; r(); }; i.onerror = r; i.src = `img/${n}.jpg`; })));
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
function curtains(op) { g.save(); for (const sd of [-1, 1]) { const cw = lerp(560, 110, op), x0 = sd < 0 ? 0 : W - cw; const gr = g.createLinearGradient(x0, 0, x0 + cw, 0); const c1 = 'rgba(70,30,48,.98)', c2 = 'rgba(110,50,74,.97)';
  gr.addColorStop(0, sd < 0 ? c1 : c2); gr.addColorStop(1, sd < 0 ? c2 : c1); g.fillStyle = gr; g.fillRect(x0 - 20, -20, cw + 20, H + 40); g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 8; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(x0 + i * cw / 5, 0); g.lineTo(x0 + i * cw / 5, H); g.stroke(); }
  g.lineWidth = 10; g.strokeStyle = '#2a1c22'; g.beginPath(); g.moveTo(sd < 0 ? cw : x0, 0); g.lineTo(sd < 0 ? cw : x0, H); g.stroke(); } g.restore(); }
function winFrame() { g.save(); const fc = '#e8e4dc'; g.fillStyle = fc; g.fillRect(0, 0, W, 60); g.fillRect(0, H - 120, W, 120); g.fillRect(0, 0, 40, H); g.fillRect(W - 40, 0, 40, H); g.fillRect(250, 0, 30, H); g.fillRect(0, 640, 265, 30);
  g.strokeStyle = '#2a1c22'; g.lineWidth = 8; g.strokeRect(40, 60, 210, H - 180); g.strokeRect(280, 60, W - 320, H - 180);
  g.globalCompositeOperation = 'screen'; g.strokeStyle = 'rgba(160,190,255,.10)'; g.lineWidth = 80; g.beginPath(); g.moveTo(300, 900); g.lineTo(900, 200); g.stroke(); g.restore(); }

// ---------------------------------------------------------------- the hero in his room (the same spot for all phone shots)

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
const SNAP = {};
function snapCanvas(name, w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d'); fn(q, w, h); SNAP[name] = c; return c; }

// ---------------------------------------------------------------- classmates
const KIDS_BACK = [[260, 'kid4', 'happy', .3], [640, 'kid5', 'smirk', -.2], [1030, 'kid1', 'neutral', .2], [1400, 'kid2', 'neutral', -.3]];
const KIDS_FRONT = [[250, 'kid3', 'neutral', .4], [1180, 'kid1', 'happy', -.4], [1500, 'kid2', 'neutral', -.2]];
const SIT_LEGS = [[-.06, .06], [.06, -.06]], TK = .22;
function pupil(q, x, gy, s, look, e, turn, t, write) {
  PL.chairBack(q, x, gy, s); const sway = Math.sin(t * 1.3 + x) * .04, wr = write ? Math.sin(t * 9 + x) * .06 : 0;
  person(q, x, gy, s, { look: LOOKS[look], pose: { sit: true, thighK: TK, legs: SIT_LEGS, arms: [[-.25, 2.45], [.25 + wr, -2.45]], armsFront: [1, 1], turn, headTilt: sway + (write ? .12 : 0) }, face: { e, look: turn * 2, lookY: write ? 1.2 : 0 } });
  PL.schoolDesk(q, x, gy, s);
}
function classScene(q, t, heroFace = 'neutral') {
  PL.classroom(q);
  for (const [x, lk, e, tn] of KIDS_BACK) pupil(q, x, 1300, .74, lk, e, tn, t, true);
  pupil(q, KIDS_FRONT[0][0], 1640, .95, KIDS_FRONT[0][1], KIDS_FRONT[0][2], KIDS_FRONT[0][3], t, true);
  const wr = Math.sin(t * 9) * .06;
  PL.chairBack(q, 720, 1640, .95); person(q, 720, 1640, .95, { pose: { sit: true, thighK: TK, legs: SIT_LEGS, arms: [[-.25, 2.45], [.25 + wr, -2.45]], armsFront: [1, 1], headTilt: .1 }, face: { e: heroFace, lookY: 1.1, look: -.2 } }); PL.schoolDesk(q, 720, 1640, .95);
  for (const [x, lk, e, tn] of KIDS_FRONT.slice(1)) pupil(q, x, 1640, .95, lk, e, tn, t, false);
}
// a white box with a tablet drawn on it (no logo)
function tabletBox(q, x, y, s = 1, rot = 0) { q.save(); q.translate(x, y); q.rotate(rot); q.scale(s, s);
  q.beginPath(); q.roundRect(-110, -80, 220, 160, 10); q.fillStyle = '#f4f4f6'; q.fill(); q.lineWidth = 7; q.strokeStyle = '#2a1c22'; q.stroke();
  q.beginPath(); q.roundRect(-62, -58, 124, 116, 10); q.fillStyle = '#20222a'; q.fill(); q.lineWidth = 4; q.stroke();
  const gr = q.createLinearGradient(-54, -50, 54, 50); gr.addColorStop(0, '#7a5cff'); gr.addColorStop(1, '#2ad0c8'); q.beginPath(); q.roundRect(-54, -50, 108, 100, 6); q.fillStyle = gr; q.fill();
  q.fillStyle = 'rgba(255,255,255,.6)'; q.fillRect(-110, -6, 220, 12); q.restore(); }
// a site screenshot filling the 1080×1920 "screen"; y = scroll in screen px
function site(name, y = 0, a = 1) { const im = IMG[name]; if (!im || a <= 0) return; g.save(); g.globalAlpha = a; const h = W * im.height / im.width; g.drawImage(im, 0, -y, W, h); g.restore(); }
function tapDot(x, y, a) { if (a <= 0) return; g.save(); g.globalAlpha = a * (1 - a * .4); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(x, y, 40 + 30 * a, 0, TAU); g.fill(); g.restore(); }
// the chats list: three cafés, my message read, nobody answers
function chatList(dt, t) {
  g.fillStyle = '#0e151d'; g.fillRect(0, 0, W, H); g.fillStyle = '#17212b'; g.fillRect(0, 0, W, 230); statusBar('20:41'); ui('Чаты', 70, 160, 54, '#fff', 700);
  const rows = [['Кофейня у парка', '19:40'], ['Кафе на углу', '19:52'], ['Пекарня и кофе', '20:05']];
  rows.forEach(([nm, tm], i) => { const a = eo(seg(dt, .2 + i * .45, .5 + i * .45)); if (a <= 0) return; const y = 270 + i * 200; g.save(); g.globalAlpha = a; g.translate((1 - a) * 60, 0);
    avatar(120, y + 90, 64, 'cafe'); ui(nm, 220, y + 60, 40, '#fff', 600); ui('Вы: Здравствуйте! Я делаю сайты…', 220, y + 118, 32, '#8a9bab', 500); ui(tm, W - 60, y + 60, 28, '#7d8fa3', 500, 'right'); ui('✓✓', W - 60, y + 118, 30, '#5aa0e6', 600, 'right');
    g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(220, y + 190, W - 220, 2); g.restore(); });
  const k = ss(seg(dt, 2.0, 2.4)); if (k > 0) { g.save(); g.globalAlpha = k; ui('прочитано · без ответа', W / 2, 980, 34, '#ff8a7a', 600, 'center', 1); g.restore(); }
  glare(); }
// the small counter at the top: what I have earned so far
function counter(a) { if (a <= 0) return; g.save(); g.globalAlpha = a; rr(60, 160, 430, 84, 20); g.fillStyle = 'rgba(16,24,46,.9)'; g.fill(); g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.14)'; g.stroke();
  ui('ЗАРАБОТАНО', 92, 202, 28, 'rgba(255,255,255,.7)', 700, 'left', 2); ui('0 ₸', 460, 202, 46, '#ffd23a', 800, 'right'); g.restore(); }

// ---------------------------------------------------------------- the shots (each returns overlay drawers, run in screen space after the picture)
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), D = b1(s) - b0(s), u = clamp(dt / D, 0, 1), O = [];
  if (s !== 'hook' && s !== 'school' && s !== 'gift') O.push(() => counter(ss(seg(t, b0('decide') + .4, b0('decide') + .8))));
  switch (s) {
    case 'hook': {   // night, my room: the only light is the tablet; the title comes up
      room(t, { e: 'determined', lookY: 1, look: .4 }, [430, 860, 1.5], [460, 900, 1.25], u, { lamp: .25, glow: 'rgba(150,120,255,.45)' });
      O.push(() => { const ta = ss(seg(dt, .3, .6)); if (ta > 0) { g.fillStyle = `rgba(6,8,20,${.4 * ta})`; g.fillRect(0, 0, W, H); }
        bigText('СВОИ', 300, 150, '#fff', ta); bigText('ДЕНЬГИ', 450, 150, '#ffd23a', ss(seg(dt, .5, .8))); ui('РЕАЛЬНАЯ ИСТОРИЯ · СЕРИЯ 1', W / 2 - 40, 545, 34, 'rgba(255,255,255,.8)', 700, 'center', 4 * ss(seg(dt, .9, 1.2))); });
      break; }
    case 'school': {   // the class: everyone writes; the camera finds me
      cam(K(u, 1150, 760), K(u, 1170, 1250), K(u, 1.1, 1.45), t, .3); classScene(g, t, 'neutral'); grade('rgba(255,230,190,.2)', .35);
      O.push(() => tag('ЭТО Я', '14 ЛЕТ · 8 КЛАСС', 70, 300, ss(seg(dt, .3, .6))));
      break; }
    case 'gift': {   // the kitchen: dad hands me a box with a tablet
      cam(K(u, 900, 960), K(u, 1080, 1120), K(u, 1.2, 1.32), t, .3); PL.kitchen(g);
      const rx = Math.sin(dt * 2) * .03;
      person(g, 1190, 1700, 1.02, { look: LOOKS.dad, flip: true, pose: { arms: [[-.1, -.1], [1.0 + rx, .55]], armsFront: [0, 1], headTilt: .04 }, face: { e: 'happy', look: 1 } });
      person(g, 720, 1700, .9, { pose: { arms: [[-.1, -.1], [1.05, .5]], armsFront: [0, 1], headTilt: -.05 }, face: { e: dt < 1.2 ? 'shock' : 'happy', look: 1, lookY: .4 } });
      tabletBox(g, 960, 1150, .9, -.04);
      grade('rgba(255,170,90,.18)', .5); O.push(() => tag('ПАПА', 'ПОДАРИЛ ПЛАНШЕТ', 70, 300, ss(seg(dt, .3, .6))));
      break; }
    case 'decide': {   // on the bed with the tablet: I decide to earn it back
      room(t, { e: 'determined', lookY: 1, look: .4 }, [480, 930, 1.2], [440, 880, 1.36], u, { lamp: .8 });
      O.push(() => bigCard('ЦЕЛЬ', 'заработать самому', 1170, '#ffd23a', ss(seg(dt, .9, 1.3)), 120));
      break; }
    case 'day': {   // the day: lessons, then training in the yard
      const half = D * .48;
      if (dt < half) { cam(720, K(dt / half, 1230, 1250), K(dt / half, 1.35, 1.45), t, .3); classScene(g, t, 'determined'); grade('rgba(255,230,190,.2)', .35);
        O.push(() => tag('ДНЁМ', 'ШКОЛА · УРОКИ', 70, 300, ss(seg(dt, .1, .3)))); }
      else { const d = dt - half, k = clamp(d / (D - half), 0, 1); cam(K(k, 860, 820), K(k, 1250, 1330), K(k, 1.15, 1.35), t, .6); PL.yard(g, {});
        person(g, lerp(700, 780, k), lerp(1330, 1520, k), lerp(.55, .78, k), { pose: walk(d * 11, 1.3), face: { e: 'determined', look: 0 } });
        grade('rgba(255,150,120,.16)', .5); O.push(() => tag('ПОТОМ', 'ТРЕНИРОВКА', 70, 300, ss(seg(d, .05, .25)))); }
      break; }
    case 'night': {   // evening: the tablet and the AI — a chat where I ask for a site
      room(t, { e: 'smirk', lookY: 1, look: .4 }, [620, 900, 1.25], [600, 880, 1.36], u, { lamp: .6, glow: 'rgba(150,120,255,.45)' });
      O.push(() => phoneCard(() => chat(dt, t, 'Нейросеть', 'в сети', 'ai', [[.3, { me: 1, text: 'Сделай сайт для кофейни.\nТёмный, дорогой, с меню.' }], [2.0, { text: 'Готово ✨ Вот первая версия.' }], [3.4, { me: 1, text: 'Добавь заказ в один тап' }]], ''), eo(seg(dt, 0, .45)), { top: 330 }));
      break; }
    case 'cafe': case 'sites': {   // my real sites, on the tablet screen
      soft(c => { PL.bedroom(c, { lamp: .5 }); heroBed(c, { e: 'happy', lookY: 1, look: .4 }); }, 600, 900, 1.3);
      screen(); g.fillStyle = 'rgba(6,8,20,.55)'; g.fillRect(0, 0, W, H);
      const ws = WORDS.v7 || [], ia = ws.findIndex((w, j) => j > 0 && w[0] === 'А'), split = s === 'sites' ? (ia > 0 ? ws[ia][1] + .1 : D / 2) : D * .55;
      const label = s === 'cafe' ? ['САЙТ №1', 'КОФЕЙНЯ'] : dt < split ? ['САЙТ №2', 'БАРБЕРШОП'] : ['САЙТ №3', 'QR-МЕНЮ'];
      O.push(() => { phoneCard(() => {
          if (s === 'cafe') { const f = ss(seg(dt, split - .2, split + .2)); site('cafe', 0, 1); site('cafe2', 0, f); tapDot(260, 1335, seg(dt, split - .6, split - .2) * (1 - f)); }
          else { const f = ss(seg(dt, split - .2, split + .2)), d2 = clamp(dt / split, 0, 1); site('barber', K(d2, 0, 0), 1 - f); site('barber2', 0, ss(seg(dt, split * .55, split * .75)) * (1 - f)); site('menu', K(seg(dt, split, D), 0, 0), f); }
          glare(); }, eo(seg(dt, 0, .4)), { top: 440, cx: 470, rot: .02 });
        const la = ss(seg(dt, .15, .45)), lb = s === 'sites' ? ss(seg(dt, split, split + .3)) : 1;
        tag(label[0], label[1], 70, 270, s === 'sites' && dt >= split ? lb : la); });
      break; }
    case 'problem': {   // it looks cool … but
      room(t, { e: 'worry', lookY: 1, look: .4 }, [440, 880, 1.3], [420, 860, 1.5], u, { lamp: .45 });
      break; }
    case 'zero': {   // zero orders, zero tenge
      soft(c => { PL.bedroom(c, { lamp: .4 }); heroBed(c, { e: 'sad', lookY: 1, look: .4 }); }, 580, 860, 1.5);
      O.push(() => { tint('rgba(40,0,10,A)', .5); vignette(.75); bigCard('0 ₸', 'заработано', 800, '#ff4a4a', ss(seg(dt, .2, .5)), 170); stamp('ЗАКАЗОВ: 0', 470, 1130, '#ff4a4a', ss(seg(dt, 1.0, 1.3)), 70); });
      break; }
    case 'wrote': {   // I wrote to three cafés — read, no answer
      room(t, { e: 'worry', lookY: 1, look: .4 }, [620, 900, 1.28], [600, 880, 1.38], u, { lamp: .5 });
      O.push(() => phoneCard(() => chatList(dt, t), eo(seg(dt, 0, .45)), { top: 330 }));
      break; }
    case 'step': {   // morning: I go out again, step by step
      const k = clamp(dt / D, 0, 1); cam(K(k, 860, 830), K(k, 1240, 1320), K(k, 1.15, 1.4), t, .4); PL.yard(g, {});
      person(g, lerp(690, 760, k), lerp(1330, 1500, k), lerp(.55, .75, k), { pose: walk(dt * 7.2, .9), face: { e: 'determined', look: 0 } });
      grade('rgba(255,170,130,.28)', .45);
      O.push(() => bigText('НЕ СДАЮСЬ', 1110, 120, '#fff', ss(seg(dt, 1.6, 2.0))));
      break; }
    default: { screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  }
  return O;
}
let ZOOM = null;

// the choice cards, drawn once
function makeSnaps() {
  snapCanvas('cardA', 920, 440, (q, w, h) => {   // А: go to a café in person and show the site on the tablet
    const P = { cx: -4.0, cz: 0, F: 520, hy: 150, vx: 460, camH: 1.6 }; PL.street(q, P, 0);
    const pf = PL.pj(P, -5.2, 2.4, 6); q.font = '900 46px Rubik'; q.textAlign = 'center'; q.fillStyle = '#ffd890'; q.shadowColor = '#ffb040'; q.shadowBlur = 30; q.fillText('КАФЕ', pf[0], pf[1]); q.shadowBlur = 0;
    const pm = PL.pj(P, -3.0, .12, 4.6); person(q, pm[0], pm[1], PL.personScale(P, 4.6), { look: LOOKS.man2, flip: true, face: { e: 'smirk', look: 1, lookY: .6 }, pose: { arms: [[-.1, -.1], [.15, .2]] } });
    const pa = PL.pj(P, -4.6, .12, 4.2); person(q, pa[0], pa[1], PL.personScale(P, 4.2), { pose: { arms: [[-.1, -.1], [1.1, .4]], armsFront: [0, 1] }, face: { e: 'happy', look: 1 }, holdPhone: 1, screen: { tablet: 1, lit: 1, col: '#2a2a30', rot: -.2 } });
    q.fillStyle = 'rgba(255,190,120,.12)'; q.fillRect(0, 0, w, h); });
  snapCanvas('cardB', 920, 440, (q, w, h) => {   // Б: film a video about my site and wait for clients
    setCam(q, 560, 980, .62, w, h); PL.bedroom(q, { lamp: 1 }); heroBed(q, { e: 'happy', lookY: 1, look: .4 });
    q.setTransform(1, 0, 0, 1, 0, 0); q.fillStyle = '#ff3030'; q.beginPath(); q.arc(600, 120, 26, 0, TAU); q.fill(); q.font = '900 56px Rubik'; q.fillStyle = '#fff'; q.lineWidth = 8; q.strokeStyle = '#000'; q.textBaseline = 'middle'; q.strokeText('REC', 640, 122); q.fillText('REC', 640, 122);
    q.save(); q.translate(720, 290); q.beginPath(); q.roundRect(-90, -55, 130, 110, 16); q.fillStyle = '#f2f2f6'; q.fill(); q.lineWidth = 6; q.strokeStyle = '#2a1c22'; q.stroke(); q.beginPath(); q.moveTo(40, -20); q.lineTo(100, -50); q.lineTo(100, 50); q.lineTo(40, 20); q.closePath(); q.fill(); q.stroke(); q.restore(); });
}
function cardA(t, x, y, w, h) { if (SNAP.cardA) g.drawImage(SNAP.cardA, x, y, w, h); }
function cardB(t, x, y, w, h) { if (SNAP.cardB) g.drawImage(SNAP.cardB, x, y, w, h); }
function choice2(t) {
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 64px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('ЧТО ДЕЛАТЬ ДАЛЬШЕ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('ЧТО ДЕЛАТЬ ДАЛЬШЕ?', W / 2 - 70, 250); g.restore();
  const C = [['А', 'ПОЙТИ В КАФЕ ЛИЧНО', '#e8443c', cardA], ['Б', 'СНЯТЬ ВИДЕО ПРО САЙТ', '#2a7ae8', cardB]];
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
const CUTS = (() => { let c = null; return () => c || (c = [...BEATS.slice(1).map(([, n]) => b0(n)), b0('day') + (b1('day') - b0('day')) * .48]); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: at('hook', .3), type: 'sting' }); ev.push({ t: at('gift', .3), type: 'pop' });
  ev.push({ t: at('decide', .9), type: 'hit' }); ev.push({ t: at('day', 0), type: 'beat', d: b1('day') - b0('day') + .4, bpm: 124 }); ev.push({ t: at('day', (b1('day') - b0('day')) * .48), type: 'steps', d: (b1('day') - b0('day')) * .52 });
  for (const o of [.3, 2.0, 3.4]) ev.push({ t: at('night', o), type: 'pop' }); for (let x = at('night', .05); x < at('night', .3); x += .06) ev.push({ t: x, type: 'click' });
  ev.push({ t: at('cafe', .2), type: 'pop' }); ev.push({ t: at('sites', .2), type: 'pop' });
  ev.push({ t: at('zero', .2), type: 'hit' }); ev.push({ t: at('zero', 1.0), type: 'thud' });
  for (const o of [.2, .65, 1.1]) ev.push({ t: at('wrote', o), type: 'pop' }); ev.push({ t: at('step', 0), type: 'steps', d: b1('step') - b0('step') });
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
