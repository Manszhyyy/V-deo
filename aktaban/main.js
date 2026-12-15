// «Семей» — the Semipalatinsk test site: 456 nuclear explosions (1949–1989), people taken out of their houses, sick children, secrecy;
// the people rise in 1989 («Невада — Семей», over a million signatures) and the site is closed on 29.08.1991. Narrator: Gemini TTS Charon.
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length] — each shot carries one line
const BEATS = [['v1', 'hook', 5.8], ['v2', 'test', 4.6], ['v3', 'aul', 4.4], ['v4', 'sick', 4.0], ['v5', 'secret', 3.2], ['v6', 'rise', 2.8], ['v7', 'move', 4.8],
  ['v8', 'closed', 4.4], ['v9', 'won', 4.0], ['v10', 'un', 4.8], ['v11', 'end', 4.4]];
const RED = { v1: ['ядерные', 'бомбы.'], v2: ['первый', 'взрыв'], v3: ['не', 'спрашивали.'], v4: ['больными.'], v5: ['тишина.'], v6: ['поднялся.'], v7: ['миллиона'], v8: ['навсегда.'],
  v9: ['без', 'выстрела.'], v10: ['весь', 'мир'], v11: ['семея?'] };
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text])), TR = Object.fromEntries(LINES.filter(l => l.tr).map(l => [l.id, l.tr])), SPK = Object.fromEntries(LINES.map(l => [l.id, l.voice || 'n']));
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

function topText(l1, l2, a, c2 = '#ffd23a') { if (a <= 0) return; g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  for (const [s, y, sz, col] of [[l1, 250, 70, '#fff'], [l2, 345, 96, c2]]) { g.font = `900 ${sz}px Rubik`; g.lineWidth = 16; g.strokeStyle = '#000'; g.strokeText(s, W / 2 - 60, y); g.fillStyle = col; g.fillText(s, W / 2 - 60, y); } g.restore(); }

// ---------------------------------------------------------------- «Тәуелсіздік»: people, silhouettes, history plates, the flag
const OL = '#2a1c22', GOLD = '#ffcf4a', SKY = '#00afca';
const WT = (id, i) => (VO.find(v => v.id === id)?.t ?? 0) + (WORDS[id]?.[i]?.[1] ?? 0);
const talking = (t, id) => { const v = VO.find(v => v.id === id); return v && t >= v.t && t < v.t + (DURS[id] ?? 2); };
// the grandmother: grey hair under a white kerchief, a warm cardigan
const APA = { ...LOOKS.wom2, hair: '#b8b4b0', hairStyle: 'short', top: '#7a3a4a', under: '#e8dcc8', brow: '#9a948e' };
function kerchief(q, x, y, s, tilt = 0, sit = 0) {   // drawn over the head of a person standing/sitting with feet at (x, y)
  const hc = y - (822 - (sit ? 170 : 0)) * s; q.save(); q.translate(x, hc + 34 * s); q.rotate(tilt); q.scale(.8, .8); q.lineJoin = 'round';
  q.beginPath(); q.moveTo(-178 * s, 150 * s); q.bezierCurveTo(-200 * s, -40 * s, -120 * s, -175 * s, 0, -178 * s); q.bezierCurveTo(120 * s, -175 * s, 200 * s, -40 * s, 178 * s, 150 * s);
  q.quadraticCurveTo(150 * s, 60 * s, 132 * s, 10 * s); q.quadraticCurveTo(0, -270 * s, -132 * s, 10 * s); q.quadraticCurveTo(-150 * s, 60 * s, -178 * s, 150 * s); q.closePath();
  q.fillStyle = '#f6f2ea'; q.fill(); q.lineWidth = 8 * s; q.strokeStyle = OL; q.stroke();
  q.strokeStyle = 'rgba(200,170,120,.55)'; q.lineWidth = 6 * s; q.beginPath(); q.moveTo(-155 * s, 80 * s); q.quadraticCurveTo(0, -300 * s, 155 * s, 80 * s); q.stroke();   // a thin pattern line
  q.restore(); }
function apa(q, x, y, s, o = {}) { person(q, x, y, s, { look: APA, ...o }); if (!o.armsOnly) kerchief(q, x + 14 * s, y, s, (o.pose?.headTilt || 0) * .6, o.pose?.sit); }
// a speech bubble: the Kazakh line big, the translation small under it
function sayB(main, sub, x, y, a, tail = 1, sc = 1) { if (a <= 0) return; screen(); g.save(); g.globalAlpha = Math.min(1, a * 1.3); const k = (.85 + .15 * eo(a)) * sc; g.translate(x, y); g.scale(k, k);
  g.font = '900 54px Rubik'; const w = Math.max(g.measureText(main).width, (g.font = '700 34px Rubik', g.measureText(sub).width)) + 80, h = sub ? 170 : 120, fw = Math.min(1, 900 / w); g.scale(fw, fw);
  g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 30; rr(-w / 2, -h / 2, w, h, 40); g.fillStyle = '#fffdf8'; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 6; g.strokeStyle = OL; g.stroke();
  g.beginPath(); g.moveTo(tail * 30, h / 2 - 4); g.lineTo(tail * 80, h / 2 + 60); g.lineTo(tail * 90, h / 2 - 4); g.closePath(); g.fillStyle = '#fffdf8'; g.fill(); g.stroke(); g.fillRect(tail * 26 - (tail < 0 ? 68 : 0), h / 2 - 10, 70, 10);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 54px Rubik'; g.fillStyle = '#1a1420'; g.fillText(main, 0, sub ? -22 : 2); if (sub) { g.font = '700 34px Rubik'; g.fillStyle = '#7a6a70'; g.fillText(sub, 0, 44); } g.restore(); }
function msgB(txt, x, y, a, right) { if (a <= 0) return; screen(); g.save(); g.globalAlpha = a; g.translate(x, y + (1 - a) * 30); g.font = '800 46px Rubik'; const w = g.measureText(txt).width + 64;
  rr(right ? -w : 0, -40, w, 80, 30); g.fillStyle = right ? '#3a7ae8' : '#2a2c36'; g.fill(); g.fillStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(txt, (right ? -w : 0) + 30, 2); g.restore(); }

// ---------------------------------------------------------------- silhouettes: draw people/horses on a side canvas, then fill them with one colour
const SIL = document.createElement('canvas'); SIL.width = W; SIL.height = H; const SG = SIL.getContext('2d');
function sil(fn, col, a = 1) { SG.setTransform(1, 0, 0, 1, 0, 0); SG.clearRect(0, 0, W, H); SG.globalCompositeOperation = 'source-over'; SG.setTransform(g.getTransform()); fn(SG);
  SG.setTransform(1, 0, 0, 1, 0, 0); SG.globalCompositeOperation = 'source-in'; SG.fillStyle = col; SG.fillRect(0, 0, W, H); SG.globalCompositeOperation = 'source-over';
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a; g.drawImage(SIL, 0, 0); g.restore(); }
function horse(q, x, y, s, ph = 0, run = 1) {   // side view facing right, (x, y) = ground under the belly
  q.save(); q.translate(x, y); q.scale(s, s); q.lineCap = 'round'; q.lineJoin = 'round'; q.fillStyle = q.strokeStyle = '#000';
  const bob = Math.abs(Math.sin(ph)) * 10 * run; q.translate(0, -bob);
  q.beginPath(); q.ellipse(0, -300, 175, 78, 0, 0, TAU); q.fill();
  q.beginPath(); q.moveTo(110, -340); q.lineTo(205, -480); q.lineTo(250, -470); q.lineTo(175, -290); q.closePath(); q.fill();   // neck
  q.beginPath(); q.ellipse(262, -446, 70, 32, .65, 0, TAU); q.fill(); q.beginPath(); q.moveTo(212, -500); q.lineTo(222, -540); q.lineTo(236, -496); q.fill();   // head, ear
  q.lineWidth = 22; q.beginPath(); q.moveTo(120, -480); q.quadraticCurveTo(150, -420, 110, -360); q.stroke();   // mane
  q.lineWidth = 26; q.beginPath(); q.moveTo(-170, -320); q.quadraticCurveTo(-240, -280 + Math.sin(ph * 2) * 20, -230, -160); q.stroke();   // tail
  q.lineWidth = 26; for (const [lx, o] of [[-120, 0], [-90, Math.PI], [110, Math.PI * .5], [140, Math.PI * 1.5]]) { const a1 = Math.sin(ph + o) * .45 * run, a2 = Math.max(0, Math.sin(ph + o + 1)) * .9 * run;
    const kx = lx + Math.sin(a1) * 120, ky = -250 + Math.cos(a1) * 120; q.beginPath(); q.moveTo(lx, -260); q.lineTo(kx, ky); q.lineTo(kx - Math.sin(a2) * 120, ky + Math.cos(a2) * 120); q.stroke(); }
  q.restore(); }
function rider(q, x, y, s, ph, o = {}) {   // a horseman (a rider on a horse) facing right; o.spear, o.flag
  horse(q, x, y, s, ph, o.run ?? 1); const bob = Math.abs(Math.sin(ph)) * 10 * (o.run ?? 1) * s, hipY = y - 360 * s - bob, ps = s * .78;
  person(q, x - 20 * s, hipY + 300 * ps, ps, { pose: { sit: true, legs: [[.25, -.1], [.35, -.2]], arms: [[.55, -.9], [.25, -.5]], turn: .4 }, face: { e: 'determined' }, noShadow: true });
  const hy = hipY - 519 * ps; q.save(); q.fillStyle = '#000'; q.beginPath(); q.moveTo(x - 20 * s - 130 * ps, hy + 70 * ps); q.lineTo(x - 20 * s, hy - 120 * ps); q.lineTo(x - 20 * s + 130 * ps, hy + 70 * ps); q.closePath(); q.fill(); q.restore();   // pointed helmet
  if (o.spear) { q.save(); q.lineWidth = 12 * s; q.strokeStyle = '#000'; q.beginPath(); q.moveTo(x + 60 * s, hipY + 60 * s); q.lineTo(x + 150 * s, hipY - 700 * s); q.stroke(); q.fillStyle = '#000'; q.beginPath(); q.moveTo(x + 150 * s, hipY - 780 * s); q.lineTo(x + 170 * s, hipY - 690 * s); q.lineTo(x + 132 * s, hipY - 695 * s); q.fill();
    if (o.flag) { q.beginPath(); q.moveTo(x + 147 * s, hipY - 680 * s); q.quadraticCurveTo(x + 290 * s, hipY - 640 * s + Math.sin(ph * 2) * 20 * s, x + 380 * s, hipY - 610 * s); q.lineTo(x + 140 * s, hipY - 560 * s); q.closePath(); q.fill(); } q.restore(); } }
function batyr(q, x, y, s, o = {}) {   // a standing warrior: pointed helmet, spear, round shield
  person(q, x, y, s, { pose: { arms: [[-.25, -.2], [.5, -1.9]], legs: [[.12, 0], [-.12, 0]], turn: o.turn ?? 0 }, face: { e: 'determined' }, noShadow: true });
  const hy = y - 990 * s; q.save(); q.fillStyle = q.strokeStyle = '#000'; q.beginPath(); q.moveTo(x - 160 * s, hy + 80 * s); q.lineTo(x, hy - 150 * s); q.lineTo(x + 160 * s, hy + 80 * s); q.closePath(); q.fill();
  q.lineWidth = 16 * s; q.beginPath(); q.moveTo(x + 250 * s, y); q.lineTo(x + 250 * s, y - 1500 * s); q.stroke(); q.beginPath(); q.moveTo(x + 250 * s, y - 1620 * s); q.lineTo(x + 280 * s, y - 1480 * s); q.lineTo(x + 220 * s, y - 1480 * s); q.fill();
  if (o.flag) { const w = Math.sin(o.t * 3) * 30 * s; q.beginPath(); q.moveTo(x + 250 * s, y - 1470 * s); q.quadraticCurveTo(x + 480 * s, y - 1420 * s + w, x + 650 * s, y - 1380 * s + w); q.lineTo(x + 250 * s, y - 1250 * s); q.closePath(); q.fill(); }
  q.beginPath(); q.arc(x - 150 * s, y - 520 * s, 150 * s, 0, TAU); q.fill(); q.restore(); }
function yurt(q, x, y, s) { q.save(); q.translate(x, y); q.scale(s, s); q.fillStyle = '#000'; q.beginPath(); q.moveTo(-260, 0); q.lineTo(-260, -170); q.quadraticCurveTo(-200, -330, 0, -360); q.quadraticCurveTo(200, -330, 260, -170); q.lineTo(260, 0); q.closePath(); q.fill(); q.restore(); }
// a history plate: big year, a Kazakh name under it, and a «● ТАРИХ» mark
function plate(year, name, a, col = GOLD) { if (a <= 0) return; screen(); g.save(); g.globalAlpha = Math.min(1, a * 1.4); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const k = 1.08 - .08 * eo(a); g.translate(470, 330); g.font = '900 190px Rubik'; const fit = Math.min(1, 860 / g.measureText(year).width); g.scale(k * fit, k * fit); g.lineWidth = 18; g.strokeStyle = 'rgba(0,0,0,.75)'; g.strokeText(year, 0, 0); g.fillStyle = col; g.fillText(year, 0, 0);
  g.font = `900 ${54 / fit}px Rubik`; g.lineWidth = 12; g.strokeText(name, 0, 130 / fit); g.fillStyle = '#fff'; g.fillText(name, 0, 130 / fit); g.restore();
  g.save(); g.globalAlpha = a * .9; g.font = '800 30px Rubik'; g.fillStyle = '#ff4a4a'; g.beginPath(); g.arc(178, 190, 10, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.fillText('ТАРИХ', 200, 191); g.restore(); }
function oldFilm(t, a = .18) { screen(); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(200,160,100,${a})`; g.fillRect(0, 0, W, H); g.restore();
  g.save(); g.globalAlpha = .12; g.fillStyle = '#fff'; for (let i = 0; i < 3; i++) { const x = hash(Math.floor(t * 12) * 7 + i) * W; g.fillRect(x, 0, 2, H); } g.restore(); }
function skyGrad(stops) { screen(); const gr = g.createLinearGradient(0, 0, 0, H); stops.forEach(([o, c]) => gr.addColorStop(o, c)); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function hills(y, col, amp, f, off = 0) { g.fillStyle = col; g.beginPath(); g.moveTo(-200, H + 50); for (let x = -200; x <= W + 200; x += 20) g.lineTo(x, y - amp * (Math.sin((x + off) * f) * .6 + Math.sin((x + off) * f * 2.3 + 1) * .4)); g.lineTo(W + 200, H + 50); g.closePath(); g.fill(); }
function snowfall(t, n = 70, a = .8) { screen(); g.save(); g.fillStyle = `rgba(255,255,255,${a})`; for (let i = 0; i < n; i++) { const sp = 60 + hash(i) * 90, x = (hash(i + 3) * W + Math.sin(t + i) * 30) % W, y = (hash(i + 7) * H + t * sp) % H; g.beginPath(); g.arc(x, y, 2 + hash(i + 1) * 4, 0, TAU); g.fill(); } g.restore(); }

// ---------------------------------------------------------------- the flag of Kazakhstan (sky blue, golden sun with rays, a steppe eagle, the ornament band), waving
const FC = document.createElement('canvas'); FC.width = 600; FC.height = 300; { const q = FC.getContext('2d');
  q.fillStyle = SKY; q.fillRect(0, 0, 600, 300); q.fillStyle = q.strokeStyle = GOLD;
  const cx = 320, cy = 120; q.beginPath(); q.arc(cx, cy, 44, 0, TAU); q.fill();
  for (let i = 0; i < 32; i++) { const a = i / 32 * TAU; q.beginPath(); q.moveTo(cx + Math.cos(a - .05) * 54, cy + Math.sin(a - .05) * 54); q.lineTo(cx + Math.cos(a) * 82, cy + Math.sin(a) * 82); q.lineTo(cx + Math.cos(a + .05) * 54, cy + Math.sin(a + .05) * 54); q.closePath(); q.fill(); }
  q.beginPath(); q.moveTo(cx, 200); for (const sd of [-1, 1]) { q.moveTo(cx, 205); q.quadraticCurveTo(cx + sd * 60, 168, cx + sd * 150, 176); q.quadraticCurveTo(cx + sd * 110, 196, cx + sd * 125, 204); q.quadraticCurveTo(cx + sd * 80, 206, cx + sd * 95, 216); q.quadraticCurveTo(cx + sd * 50, 222, cx, 228); } q.fill();   // eagle wings
  q.beginPath(); q.ellipse(cx, 214, 14, 22, 0, 0, TAU); q.fill(); q.beginPath(); q.arc(cx + 10, 190, 9, 0, TAU); q.fill();
  q.lineWidth = 5; for (let y = 10; y < 300; y += 46) { q.beginPath(); q.moveTo(40, y + 36); q.bezierCurveTo(14, y + 30, 14, y + 6, 34, y + 6); q.bezierCurveTo(48, y + 6, 48, y + 20, 38, y + 20); q.moveTo(40, y + 36); q.bezierCurveTo(66, y + 30, 66, y + 6, 46, y + 6); q.bezierCurveTo(32, y + 6, 32, y + 20, 42, y + 20); q.stroke(); } }
function flag(x, y, w, t, a = 1) {   // (x, y) = top of the pole side; waves in vertical strips
  if (a <= 0) return; const h = w / 2, n = 40; g.save(); g.globalAlpha = a;
  for (let i = 0; i < n; i++) { const u = i / n, dy = Math.sin(u * 5 - t * 3.2) * 22 * u * w / 600, sh = 1 - .12 * Math.cos(u * 5 - t * 3.2) * u;
    g.drawImage(FC, u * 600, 0, 600 / n + 1, 300, x + u * w, y + dy, w / n + 1.5, h); g.fillStyle = `rgba(0,0,0,${Math.max(0, .14 * (1 - sh) * 8)})`; g.fillRect(x + u * w, y + dy, w / n + 1.5, h); }
  g.restore(); }


// ---------------------------------------------------------------- portraits of the heroes (drawn in our style — there are no photos of the khans and batyrs)
// ---------------------------------------------------------------- Семей: the cloud, the aul, the family, papers, the crowd with posters
function mushroom(x, y, s, k, t) {   // (x, y) = ground point; k = growth 0..1
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(s, s); const h = 380 + 520 * eo(k), cw = 140 + 260 * eo(k);
  glowAt(0, -40, 520 * k + 100, `rgba(255,170,90,${.55 * (1 - k * .4)})`);
  g.fillStyle = '#8a6a5a'; g.beginPath(); g.moveTo(-70, 0); g.quadraticCurveTo(-30, -h * .5, -60, -h); g.lineTo(60, -h); g.quadraticCurveTo(30, -h * .5, 70, 0); g.closePath(); g.fill();   // stem
  const gr = g.createLinearGradient(0, -h - cw * .6, 0, -h + cw * .4); gr.addColorStop(0, '#c8a896'); gr.addColorStop(.6, '#9a6e5a'); gr.addColorStop(1, '#ff9a4a');
  for (let i = 0; i < 11; i++) { const a = i / 11 * TAU, r = cw * (.55 + .12 * Math.sin(i * 2.3 + t * .8)); g.fillStyle = gr; g.beginPath(); g.arc(Math.cos(a) * cw * .62, -h + Math.sin(a) * cw * .28, r * .55, 0, TAU); g.fill(); }
  g.fillStyle = gr; g.beginPath(); g.ellipse(0, -h, cw, cw * .5, 0, 0, TAU); g.fill();
  g.fillStyle = 'rgba(255,190,110,.75)'; g.beginPath(); g.ellipse(0, -h + cw * .25, cw * .7, cw * .18, 0, 0, TAU); g.fill();   // hot underside
  g.strokeStyle = 'rgba(220,200,190,.7)'; g.lineWidth = 24; g.beginPath(); g.ellipse(0, -h * .55, cw * .75, cw * .12, 0, 0, TAU); g.stroke();   // ring
  g.fillStyle = 'rgba(160,130,110,.6)'; g.beginPath(); g.ellipse(0, -10, 260 + 300 * k, 50, 0, 0, TAU); g.fill();   // dust
  g.restore(); }
function steppe(sky, ground = ['#6a5a3a', '#3a3020']) { skyGrad(sky); hills(1250, ground[0], 26, .004); hills(1330, ground[1], 18, .007); }
function house(q, x, y, s, lit) {   // a small white mud-brick house of the aul
  q.save(); q.translate(x, y); q.scale(s, s); q.lineJoin = 'round'; q.strokeStyle = '#2a1c22'; q.lineWidth = 7;
  q.fillStyle = '#e8dcc4'; q.beginPath(); q.rect(-160, -200, 320, 200); q.fill(); q.stroke(); q.fillStyle = '#b8a888'; q.beginPath(); q.moveTo(-180, -196); q.lineTo(180, -196); q.lineTo(170, -230); q.lineTo(-170, -230); q.closePath(); q.fill(); q.stroke();
  q.fillStyle = lit ? '#ffd890' : '#4a5a6a'; q.fillRect(-110, -150, 70, 60); q.strokeRect(-110, -150, 70, 60); q.fillStyle = '#7a5a3a'; q.fillRect(40, -130, 70, 130); q.strokeRect(40, -130, 70, 130); q.restore(); }
const LK = { dad: { ...LOOKS.dad, top: '#5a4a3a', hairStyle: 'cap', capCol: '#3a3a40' }, mum: { ...LOOKS.mum, top: '#3a5a6a', hair: '#2a1a14', hairStyle: 'short' }, kid: { ...LOOKS.kid2, top: '#8a3a2a', topStyle: 'shirt', skin: '#d8a47e' } };
function family(x, gy, s, e, look = .8) {   // dad, mum (kerchief), the kid, the grandmother — in a row, looking to the right
  const P = { arms: [[-.1, -.05], [.1, .05]], turn: .35 };
  person(g, x, gy, s, { look: LK.dad, pose: P, face: { e, look } });
  person(g, x + 230 * s, gy, s * .96, { look: LK.mum, pose: P, face: { e, look } }); kerchief(g, x + 230 * s + 14 * s, gy, s * .96 * .97);
  apa(g, x + 460 * s, gy, s * .9, { pose: P, face: { e, look } });
  person(g, x + 650 * s, gy, s * .66, { look: LK.kid, pose: { arms: [[-.4, -.3], [.1, .05]], turn: .4 }, face: { e: e === 'scared' ? 'shock' : e, look } }); }
function poster(x, y, txt, col, rot, s = 1) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = '#5a4030'; g.fillRect(-6, 0, 12, 230); g.fillStyle = '#fffaf0'; g.strokeStyle = '#2a1c22'; g.lineWidth = 5;
  g.fillRect(-120, -110, 240, 120); g.strokeRect(-120, -110, 240, 120); g.font = '900 34px Rubik'; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; txt.split('\n').forEach((l, i, a) => g.fillText(l, 0, -50 + (i - (a.length - 1) / 2) * 40)); g.restore(); }
function stampT(txt, x, y, a, rot = -.12, col = '#d8232a') { if (a <= 0) return; screen(); g.save(); g.globalAlpha = Math.min(1, a * 1.5); const k = 1.6 - .6 * eo(Math.min(1, a)); g.translate(x, y); g.rotate(rot); g.scale(k, k);
  g.font = '900 110px Rubik'; const w = g.measureText(txt).width + 60; g.lineWidth = 12; g.strokeStyle = col; rr(-w / 2, -80, w, 160, 18); g.stroke(); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 0, 6); g.restore(); }
function bigLine(l1, l2, y, a, c2 = GOLD) { if (a <= 0) return; screen(); g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  for (const [s, yy, sz, col] of [[l1, y, 66, '#fff'], [l2, y + 92, 92, c2]]) { if (!s) continue; g.font = `900 ${sz}px Rubik`; const fit = Math.min(1, 880 / g.measureText(s).width); g.save(); g.translate(470, yy); g.scale(fit, fit); g.lineWidth = 16; g.strokeStyle = '#000'; g.strokeText(s, 0, 0); g.fillStyle = col; g.fillText(s, 0, 0); g.restore(); } g.restore(); }
function shake(a) { if (a > 0) g.translate((Math.random() - .5) * 26 * a, (Math.random() - .5) * 26 * a); }

// ---------------------------------------------------------------- the shots
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), D = b1(s) - b0(s), u = clamp(dt / D, 0, 1), O = [];
  switch (s) {
    case 'hook': { steppe([[0, '#1a1030'], [.45, '#8a3a4a'], [.62, '#ff9a5a'], [.63, '#6a5a3a'], [1, '#3a3020']]);
      mushroom(700, 1250, .75, clamp(.35 + dt / 5, 0, 1), t);
      person(g, 300, 1700, .78, { look: LK.kid, pose: { arms: [[-.1, -.05], [.1, .05]], turn: .5 }, face: { e: 'shock', look: 1, lookY: -.3 } });
      grade('rgba(255,120,60,.12)', .5);
      O.push(() => { const n = WT('v1', 8), p = ss(seg(t, n - .05, n + .25)) * (1 - ss(seg(t, n + .3, n + .7))); bigLine('В НАШЕЙ СТЕПИ', '456 ВЗРЫВОВ', 250, 1, p > 0 ? '#ff5a3a' : GOLD); }); break; }
    case 'test': { const fl = 1 - ss(seg(dt, .35, 1.1)), k = clamp((dt - .3) / 3.2, 0, 1); shake(ss(seg(dt, .3, .5)) * (1 - ss(seg(dt, .8, 2))));
      steppe([[0, '#3a2030'], [.5, '#c86a4a'], [.62, '#ffb070'], [.63, '#7a6a4a'], [1, '#4a3a24']]); mushroom(540, 1300, 1.0, k, t);
      g.strokeStyle = 'rgba(255,230,200,.5)'; g.lineWidth = 10; g.beginPath(); g.ellipse(540, 1300, 120 + 900 * eo(clamp((dt - .3) / 1.5, 0, 1)), 40 + 200 * eo(clamp((dt - .3) / 1.5, 0, 1)), 0, 0, TAU); g.stroke();
      if (dt > .3) { screen(); g.fillStyle = `rgba(255,250,235,${fl})`; g.fillRect(0, 0, W, H); }
      O.push(() => plate('29.08.1949', 'Семей', eo(seg(dt, 1.0, 1.5)))); break; }
    case 'aul': { const boom = WT('v3', 4) - b0('aul'), sh = ss(seg(dt, boom, boom + .2)) * (1 - ss(seg(dt, boom + .6, boom + 1.6))); shake(sh * .7);
      steppe([[0, '#3a3a5a'], [.55, '#b0907a'], [.63, '#e8c8a0'], [.64, '#8a7a5a'], [1, '#5a4a34']]); mushroom(860, 1220, .38, clamp((dt - boom) / 3, 0, 1), t);
      house(g, 160, 1360, .8, 0); house(g, 520, 1330, .7, 0); house(g, 980, 1370, .85, 0);
      family(150, 1760, .74, dt > boom ? 'scared' : 'worry', .9); grade('rgba(200,140,90,.15)', .5); break; }
    case 'sick': { const crack = ss(seg(dt, 0, .6)), baby = WT('v4', 4) - b0('sick'); shake((1 - ss(seg(dt, .2, 1.2))) * .5);
      skyGrad([[0, '#3a3440'], [1, '#2a2430']]); g.fillStyle = '#4a4250'; g.fillRect(0, 1380, W, 600);
      g.fillStyle = '#6a7a8a'; g.fillRect(640, 360, 300, 380); g.strokeStyle = '#2a1c22'; g.lineWidth = 10; g.strokeRect(640, 360, 300, 380); g.beginPath(); g.moveTo(790, 360); g.lineTo(790, 740); g.stroke();
      g.strokeStyle = '#1a1418'; g.lineWidth = 5; g.beginPath(); g.moveTo(120, 300); g.lineTo(120 + 90 * crack, 300 + 160 * crack); g.lineTo(80 + 140 * crack, 300 + 330 * crack); g.moveTo(560, 200); g.lineTo(560 - 60 * crack, 200 + 220 * crack); g.stroke();   // cracks in the wall
      const P = { arms: [[-.1, -.05], [.75, -.55]], turn: .35, headTilt: .15 }, MX = 330, MY = 1760, MS = 1.0;
      person(g, MX, MY, MS, { look: LK.mum, pose: P, face: { e: dt > baby ? 'cry' : 'worry', look: .8, lookY: .9 } }); kerchief(g, MX + 14 * MS, MY, MS * .97, .1);
      g.save(); g.translate(700, 1560); g.lineJoin = 'round'; g.strokeStyle = '#2a1c22'; g.lineWidth = 7;   // the бесік (cradle) with the baby
      g.fillStyle = '#9a5a2a'; g.beginPath(); g.moveTo(-230, 120); g.quadraticCurveTo(0, 190, 230, 120); g.lineTo(230, 140); g.quadraticCurveTo(0, 215, -230, 140); g.closePath(); g.fill(); g.stroke();   // rockers
      g.fillStyle = '#b8743a'; g.beginPath(); g.roundRect(-190, -40, 380, 150, 24); g.fill(); g.stroke(); g.fillStyle = '#e8c070'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(-140 + i * 70, 35, 16, 0, TAU); g.fill(); }
      g.lineWidth = 16; g.strokeStyle = '#8a4a1e'; g.beginPath(); g.moveTo(-170, -30); g.quadraticCurveTo(0, -260, 170, -30); g.stroke(); g.lineWidth = 7; g.strokeStyle = '#2a1c22';
      g.fillStyle = '#f4f0ea'; g.beginPath(); g.ellipse(10, -40, 170, 46, 0, 0, TAU); g.fill(); g.stroke(); g.fillStyle = '#e8b896'; g.beginPath(); g.arc(-110, -64, 46, 0, TAU); g.fill(); g.stroke();
      g.lineWidth = 4; g.beginPath(); g.moveTo(-128, -66); g.lineTo(-116, -66); g.moveTo(-104, -66); g.lineTo(-92, -66); g.stroke(); g.restore();
      grade('rgba(60,70,110,.3)', .65); break; }
    case 'secret': { skyGrad([[0, '#0c0a0e'], [1, '#1a1418']]); glowAt(540, 1000, 600, 'rgba(255,200,120,.25)');
      g.save(); g.translate(540, 1000); g.rotate(-.05); g.fillStyle = '#c8a870'; rr(-330, -230, 660, 460, 14); g.fill(); g.strokeStyle = '#5a4020'; g.lineWidth = 6; g.stroke();
      g.fillStyle = '#2a1a10'; g.font = '800 40px Rubik'; g.textAlign = 'center'; g.fillText('ДЕЛО № 1949—1989', 0, -120); g.font = '600 30px Rubik'; g.fillText('Семипалатинский полигон', 0, -60);
      for (let i = 0; i < 4; i++) { g.fillStyle = '#1a1010'; g.fillRect(-250, 10 + i * 46, 500 - (i % 2) * 120, 26); } g.restore();
      O.push(() => { stampT('СЕКРЕТНО', 540, 1020, eo(seg(dt, .3, .55))); bigLine('', '40 ЛЕТ — ТИШИНА', 330, eo(seg(t, WT('v5', 5) - .1, WT('v5', 5) + .3)), '#fff'); }); break; }
    case 'rise': { steppe([[0, '#2a3a6a'], [.5, '#e8a070'], [.62, '#ffe0a0'], [.63, '#8a7a50'], [1, '#5a4a30']]); glowAt(540, 1240, 700, 'rgba(255,220,150,.5)');
      const L = [LK.dad, LOOKS.wom1, LOOKS.man3, LOOKS.kid4, LOOKS.man2, LOOKS.mum, LOOKS.kid5], k = eo(clamp(dt / 2, 0, 1));
      L.forEach((lk, i) => { const x = 90 + i * 150, sc = .62 + (i % 2) * .05; person(g, x, 1700 + (1 - k) * 60 - (i % 2) * 30, sc, { look: lk, pose: { ...walk(t * 5 + i, 1 - k), turn: 0 }, face: { e: 'determined' } }); });
      O.push(() => plate('1989', 'Халық көтерілді', eo(seg(dt, .05, .5)))); break; }
    case 'move': { steppe([[0, '#3a5a8a'], [.6, '#a8c8e0'], [.61, '#8a8a60'], [1, '#5a5a3a']]);
      const crowd = [[120, 1720, .6, LOOKS.man1], [300, 1690, .58, LOOKS.wom1], [480, 1730, .62, LK.dad], [660, 1700, .6, LOOKS.wom2], [840, 1720, .6, LOOKS.man3], [990, 1700, .56, LOOKS.kid4]];
      crowd.forEach(([x, y, sc, lk], i) => { person(g, x, y, sc, { look: lk, pose: { arms: i % 2 ? [[-.1, -.05], [.4, -2.4]] : [[-.4, 2.4], [.1, .05]], turn: 0 }, face: { e: 'determined' } }); });
      poster(330, 860, 'ПОЛИГОН\nЖАБЫЛСЫН!', '#c8202a', -.08, .9); poster(700, 880, 'НЕТ\nВЗРЫВАМ!', '#1a3a8a', .07, .9);
      O.push(() => { plate('', 'Невада — Семей', eo(seg(dt, .05, .5)));
        const c0 = WT('v7', 6) - b0('move'), n = Math.round(1000000 * eo(clamp((dt - c0) / 1.4, 0, 1))); if (dt > c0 - .3) { g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 96px Rubik'; g.lineWidth = 14; g.lineJoin = 'round';
          const tx = n.toLocaleString('ru-RU').replace(/\s/g, ' ') + (n >= 1000000 ? '+' : ''); g.strokeStyle = '#000'; g.strokeText(tx, 470, 600); g.fillStyle = '#fff'; g.fillText(tx, 470, 600); g.font = '800 44px Rubik'; g.strokeText('подписей', 470, 680); g.fillText('подписей', 470, 680); g.restore(); } }); break; }
    case 'closed': { steppe([[0, '#2a5a9a'], [.5, '#88c0e8'], [.62, '#fff0c8'], [.63, '#a89a60'], [1, '#6a6038']]); glowAt(540, 1240, 600, 'rgba(255,240,190,.5)');
      g.strokeStyle = '#3a3a3a'; g.lineWidth = 6; for (let x = -20; x < W + 40; x += 120) { g.beginPath(); g.moveTo(x, 1500); g.lineTo(x, 1260); g.stroke(); } for (const y of [1300, 1360, 1420]) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 6); g.stroke(); }   // the fence
      g.fillStyle = '#e8e0c8'; g.fillRect(300, 1080, 480, 150); g.strokeStyle = '#2a1c22'; g.lineWidth = 6; g.strokeRect(300, 1080, 480, 150); g.font = '900 52px Rubik'; g.fillStyle = '#2a1c22'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ПОЛИГОН', 540, 1155);
      O.push(() => { plate('29.08.1991', 'Полигон жабылды', eo(seg(dt, .05, .5)), '#fff'); stampT('ЗАКРЫТ', 540, 1160, eo(seg(t, WT('v8', 10) - .15, WT('v8', 10) + .1)), -.14); }); break; }
    case 'won': { steppe([[0, '#1a5aa0'], [.5, '#70b8e8'], [.62, '#fff0c0'], [.63, '#8ab060'], [1, '#4a7a34']], ['#7aa050', '#4a7a30']);
      g.fillStyle = '#e8e8f0'; g.fillRect(560, 500, 14, 900); flag(574, 520, 400, t);
      family(120, 1760, .72, 'happy', .3); grade('rgba(255,220,150,.12)', .4); break; }
    case 'un': { skyGrad([[0, '#06264a'], [1, '#0a4a7a']]); glowAt(540, 980, 600, 'rgba(120,200,255,.35)');
      g.save(); g.translate(540, 1000); g.rotate(t * .1); g.fillStyle = '#1e6aa8'; g.beginPath(); g.arc(0, 0, 300, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 4;
      for (let i = -2; i <= 2; i++) { g.beginPath(); g.ellipse(0, 0, 300 * Math.cos(i * .35), 300, 0, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(-300 * Math.cos(i * .5), i * 110); g.lineTo(300 * Math.cos(i * .5), i * 110); g.stroke(); }
      g.fillStyle = '#4ab07a'; for (const [x, y, rx, ry] of [[-90, -80, 110, 70], [80, 40, 90, 120], [-140, 110, 60, 50], [150, -120, 70, 40]]) { g.beginPath(); g.ellipse(x, y, rx, ry, .4, 0, TAU); g.fill(); } g.restore();
      O.push(() => { bigLine('29 АВГУСТА', 'ДЕНЬ ПРОТИВ', 280, eo(seg(dt, .1, .5)), '#7fd8ff'); bigLine('', 'ЯДЕРНЫХ ИСПЫТАНИЙ', 470, eo(seg(dt, .3, .7)), '#7fd8ff'); }); break; }
    case 'end': { steppe([[0, '#1a1030'], [.5, '#5a3a6a'], [.62, '#e88a5a'], [.63, '#4a3a2a'], [1, '#2a2018']]);
      O.push(() => { const a = eo(seg(dt, .1, .5)); bigLine('А У ТЕБЯ ЕСТЬ РОДНЫЕ', 'ИЗ СЕМЕЯ?', 760, a); g.save(); g.globalAlpha = eo(seg(dt, .9, 1.3)); g.textAlign = 'center'; g.font = '800 50px Rubik'; g.fillStyle = '#fff'; g.fillText('Напиши в комментариях 👇', 470, 1020); g.restore(); }); break; }
    default: { screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  }
  return O;
}
// ---------------------------------------------------------------- captions: 2 words, heavy; key words yellow; Kazakh lines are in the bubbles, no captions
const CAPY = .735, NOCAP = new Set();
const span = v => { const i = VO.indexOf(v), nx = VO[i + 1]; let b = v.t + Math.max(.9, (DURS[v.id] ?? 2.5) + .3); if (nx) b = Math.min(b, nx.t - .04); return [v.t - .05, b]; };
function words(v) { const raw = v.text.split(' ').filter(w => /[\wа-яёәіңғүұқөһ]/i.test(w)); const ws = WORDS[v.id] || raw.map((w, i) => [w, i * .3]);
  return ws.map(([w, st], i) => { const o = raw[i] || w; const col = (RED[v.id] || []).includes(o.toLowerCase().replace(/[«]/g, '')) ? '#ffe23a' : '#ffffff'; return { w: o.replace(/[«»]/g, ''), st, col }; }); }
function captions(t) {
  const v = VO.find(v => t >= span(v)[0] && t < span(v)[1]); if (!v || NOCAP.has(v.id) || shotAt(t) === 'end') return;
  const [a, b] = span(v), al = ss(seg(t, a, a + .06)) * (1 - ss(seg(t, b - .1, b))), ws = words(v), chunks = []; let cur = [];
  ws.forEach((x, i) => { cur.push(i); if (cur.length === 2 || /[.,:!?—…]$/.test(x.w)) { chunks.push(cur); cur = []; } }); if (cur.length) chunks.push(cur);
  let k = 0; ws.forEach((x, i) => { if (t >= v.t + x.st - .05) k = i; }); const ch = chunks.find(c => c.includes(k)), c0 = v.t + ws[ch[0]].st - .05, pop = eo(seg(t, c0, c0 + .1));
  g.save(); g.globalAlpha = al; g.textBaseline = 'middle'; g.textAlign = 'left'; g.lineJoin = 'round'; const FS = 96; g.font = `900 ${FS}px Rubik`;
  const items = ch.map(i => ws[i]), sp = FS * .28, wd = items.map(x => g.measureText(x.w).width), tot = wd.reduce((p, q) => p + q, 0) + sp * (items.length - 1);
  const sc = Math.min(1, (W - 260) / tot) * (.8 + .2 * pop); g.translate(470, H * CAPY); g.scale(sc, sc); let x = -tot / 2;
  items.forEach((it, j) => { g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.lineWidth = 16; g.strokeStyle = '#0a0a10'; g.strokeText(it.w, x, 0); g.shadowColor = 'transparent'; g.fillStyle = it.col; g.fillText(it.w, x, 0); x += wd[j] + sp; });
  g.restore();
  if (TR[v.id]) { g.save(); g.globalAlpha = al * .95; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = '800 38px Rubik'; const ws2 = TR[v.id].split(' '), lines = ['']; for (const w of ws2) { const tst = (lines[lines.length - 1] + ' ' + w).trim(); if (g.measureText(tst).width > 820 && lines[lines.length - 1]) lines.push(w); else lines[lines.length - 1] = tst; }
    lines.forEach((ln, i) => { const y = H * CAPY + 100 + i * 50; g.lineWidth = 9; g.strokeStyle = 'rgba(0,0,0,.85)'; g.strokeText(ln, 470, y); g.fillStyle = '#d8ecf2'; g.fillText(ln, 470, y); }); g.restore(); }
}
// ---------------------------------------------------------------- frame
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const O = shot(Math.min(t, DUR - .01)); O.forEach(f => { screen(); g.save(); f(); g.restore(); }); screen(); vignette(.3); grain(t, .05);
  for (const c of CUTS()) { const d = t - c; if (d > -.05 && d < .08) { g.fillStyle = `rgba(255,255,255,${.07 * (1 - Math.abs(d - .015) / .065)})`; g.fillRect(0, 0, W, H); } }
  const fe = ss(seg(t, DUR - .6, DUR)); if (fe > 0) { g.fillStyle = `rgba(0,0,0,${fe})`; g.fillRect(0, 0, W, H); }
  captions(t);
}
const CUTS = (() => { let c = null; return () => c || (c = BEATS.slice(1).filter(([, n]) => !n.includes('_')).map(([, n]) => b0(n))); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: 0, type: 'blast', k: .5 }); ev.push({ t: WT('v1', 8), type: 'hit' });
  ev.push({ t: at('test', .3), type: 'blast', k: 1 }); ev.push({ t: WT('v3', 4), type: 'blast', k: .6 }); ev.push({ t: at('sick', .05), type: 'blast', k: .3 });
  ev.push({ t: at('secret', .35), type: 'hit' }); for (const s of ['rise', 'move', 'closed']) ev.push({ t: at(s, .05), type: 'hit' });
  ev.push({ t: WT('v8', 9) - .05, type: 'hit' }); ev.push({ t: at('won', .1), type: 'ding' });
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
