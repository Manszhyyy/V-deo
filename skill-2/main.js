// «Скилл недели» №1 — motion graphics (black, orange accents, UI cards, big titles): a free MIT skill set from GitHub
// (youtube-agent-skill) turns Claude into a YouTube producer: channel audit, titles, retention, what works in the niche.
// Ends with the comment-bait «Пиши КАНАЛ — пришлю скилл и инструкцию» (the author answers with the GitHub link).
import { person, head, LOOKS } from './src2d/person.js';
import * as PL from './src2d/places.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

// [line, shot, min length] — each shot carries one line
const BEATS = [['v1', 'hook', 3.0], ['v2', 'free', 3.2], ['v3', 'install', 3.0], ['v4', 'audit', 4.6], ['v5', 'title', 4.8], ['v6', 'retain', 4.4], ['v7', 'viral', 4.0], ['v8', 'cta', 5.2]];
const RED = { v1: ['youtube-канал.'], v2: ['бесплатный'], v3: ['«установи».'], v4: ['исправить'], v5: ['название'], v6: ['секунде'], v7: ['залетает'], v8: ['канал»'] };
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
// ---------------------------------------------------------------- «Скилл недели»: motion graphics on black, orange accents, UI cards
const ORG = '#ff8a4c', ORG2 = '#d97757', GREEN = '#3ae08a', RD = '#ff4a4a', MUT = 'rgba(255,255,255,.55)';
const WT = (id, i) => (VO.find(v => v.id === id)?.t ?? 0) + (WORDS[id]?.[i]?.[1] ?? 0);
const NOCAP = new Set();
function screen() { g.setTransform(1, 0, 0, 1, 0, 0); }
function bg(t) { screen(); g.fillStyle = '#060606'; g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(255,255,255,.07)'; for (let y = 30; y < H; y += 44) for (let x = 30; x < W; x += 44) { const d = Math.hypot(x - 540, y - 900) / 1100; if (d < 1) { g.globalAlpha = 1 - d; g.fillRect(x, y, 3, 3); } } g.globalAlpha = 1;
  glowAt(540 + Math.sin(t * .4) * 220, 1500, 900, 'rgba(217,119,87,.28)'); glowAt(540, 200, 700, 'rgba(255,138,76,.08)'); }
// a big centred title; the second line can sit in an orange pill
function title(l1, l2, y, a, o = {}) { if (a <= 0) return; screen(); g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 30); g.textAlign = 'center'; g.textBaseline = 'middle';
  if (l1) { g.font = `900 ${o.s1 || 74}px Rubik`; g.fillStyle = '#fff'; g.fillText(l1, W / 2, y); }
  if (l2) { g.font = `900 ${o.s2 || 74}px Rubik`; const w = g.measureText(l2).width; if (o.pill !== false) { rr(W / 2 - w / 2 - 28, y + 54, w + 56, 104, 26); g.fillStyle = ORG2; g.fill(); }
    g.fillStyle = o.pill === false ? ORG : '#fff'; g.fillText(l2, W / 2, y + 108); } g.restore(); }
function card(x, y, w, h, a = 1, o = {}) { g.save(); g.globalAlpha = a; g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 50; rr(x, y, w, h, o.r ?? 30); g.fillStyle = o.fill || '#111214'; g.fill(); g.shadowColor = 'transparent';
  g.lineWidth = 3; g.strokeStyle = o.stroke || 'rgba(255,255,255,.12)'; g.stroke(); g.restore(); }
function txt(s, x, y, sz, col = '#fff', wt = 800, al = 'left', font = 'Rubik') { g.font = `${wt} ${sz}px ${font}`; g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function spark(x, y, r, t) { g.save(); g.translate(x, y); g.rotate(t * .8); g.fillStyle = ORG; for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.ellipse(0, -r * .55, r * .16, r * .5, 0, 0, TAU); g.fill(); } g.restore(); }
function typed(s, dt, t0, cps = 28) { return s.slice(0, Math.max(0, Math.floor((dt - t0) * cps))); }
function caret(x, y, sz, dt) { if (Math.floor(dt * 2.4) % 2 === 0) { g.fillStyle = '#fff'; g.fillRect(x + 4, y - sz * .5, sz * .08, sz); } }
function inputBox(x, y, w, s, dt, t0, o = {}) { card(x, y, w, 120, 1, { r: 60, stroke: o.hot ? 'rgba(255,138,76,.7)' : undefined }); spark(x + 64, y + 60, 26, dt); const ty = typed(s, dt, t0, o.cps); g.font = `700 ${o.sz || 40}px Rubik`;
  txt(ty, x + 112, y + 60, o.sz || 40, '#fff', 700); if (ty.length < s.length) caret(x + 112 + g.measureText(ty).width, y + 60, o.sz || 40, dt);
  rr(x + w - 96, y + 24, 72, 72, 36); g.fillStyle = ty.length >= s.length ? ORG2 : '#2a2a2e'; g.fill(); txt('↑', x + w - 60, y + 62, 40, '#fff', 900, 'center'); }
function thumb(x, y, w, h, seed, t) { rr(x, y, w, h, 18); g.save(); g.clip(); const c = [['#3a1e5a', '#ff6a8a'], ['#1e3a5a', '#4ac8ff'], ['#4a2a12', '#ffb03a'], ['#123a2a', '#3ae08a'], ['#3a1212', '#ff5a5a'], ['#2a2a3a', '#b08aff']][seed % 6];
  const gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, c[0]); gr.addColorStop(1, c[1]); g.fillStyle = gr; g.fillRect(x, y, w, h);
  g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(x + w * .32, y + h * .55, h * .2, 0, TAU); g.fill(); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x + w * .55, y + h * .3, w * .35, h * .12); g.fillRect(x + w * .55, y + h * .5, w * .25, h * .12); g.restore();
  g.save(); g.translate(x + w / 2, y + h / 2); g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.arc(0, 0, h * .16, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-h * .05, -h * .08); g.lineTo(h * .09, 0); g.lineTo(-h * .05, h * .08); g.closePath(); g.fill(); g.restore(); }
const fmtK = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace('.', ',') + ' тыс.' : String(Math.round(n));

// ---------------------------------------------------------------- the shots
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), D = b1(s) - b0(s), u = clamp(dt / D, 0, 1), O = [], inA = eo(seg(dt, 0, .35));
  bg(t);
  switch (s) {
    case 'hook': { title('Claude ведёт', 'твой YouTube', 330, 1, { s2: 80 });
      [-1, 0, 1].forEach((k, i) => { const a = eo(seg(dt, .15 + i * .15, .55 + i * .15)); if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(540 + k * 330, 980 + Math.abs(k) * 40 + (1 - a) * 160); g.rotate(k * .12 + Math.sin(t * 1.2 + i) * .02);
        card(-150, -230, 300, 460, 1, { r: 26 }); thumb(-130, -210, 260, 300, i + 2, t); const v = 1200 + (48000 - 1200) * eio(clamp((dt - .6) / 2, 0, 1)) * (1 - i * .25);
        txt('▶ ' + fmtK(v * (i === 1 ? 1 : .6)), -120, 130, 34, '#fff', 800); g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(-120, 170, 240, 8); g.fillStyle = ORG; g.fillRect(-120, 170, 240 * clamp((dt - .4) / 2, 0, 1), 8); g.restore(); });
      line([[120, 720], [540, 760, 960, 720]], 4, 'rgba(255,255,255,.35)'); break; }
    case 'free': { title('бесплатный', 'скилл', 300, inA, { pill: true });
      const a = eo(seg(dt, .1, .45)); g.save(); g.translate(0, (1 - a) * 80); card(90, 640, 900, 400, a, { r: 34 });
      g.globalAlpha = a; rr(140, 690, 110, 110, 24); g.fillStyle = '#1f1f24'; g.fill(); txt('</>', 195, 747, 44, ORG, 900, 'center');
      txt('youtube-agent-skill', 280, 722, 46, '#fff', 900, 'left', MONO); txt('Claude как продюсер канала', 280, 780, 32, MUT, 700);
      [['MIT', '#2a2a30', '#fff'], ['бесплатно', 'rgba(58,224,138,.18)', GREEN], ['11 навыков', 'rgba(255,138,76,.18)', ORG]].forEach(([b, bgc, c], i) => { const x0 = 140 + [0, 130, 340][i]; rr(x0, 850, [110, 190, 220][i], 60, 30); g.fillStyle = bgc; g.fill(); txt(b, x0 + [55, 95, 110][i], 881, 30, c, 800, 'center'); });
      const f = clamp((dt - .8) / 1.6, 0, 1); txt('установка', 140, 960, 32, MUT, 700); txt(f < 1 ? Math.round(f * 100) + '%' : '≈ 1 мин ✓', 940, 960, 32, f < 1 ? '#fff' : GREEN, 800, 'right');
      rr(140, 990, 800, 22, 11); g.fillStyle = 'rgba(255,255,255,.1)'; g.fill(); rr(140, 990, Math.max(22, 800 * f), 22, 11); g.fillStyle = f < 1 ? ORG : GREEN; g.fill(); g.restore(); break; }
    case 'install': { title('шаг 1', 'ссылка', 300, inA, { pill: false, s2: 74 });
      inputBox(60, 680, 960, 'установи скилл по ссылке 🔗', dt, .15, { sz: 40, cps: 26 });
      const a = eo(seg(dt, 1.7, 2.0)); if (a > 0) { g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 40); card(160, 860, 760, 260, 1, { stroke: 'rgba(58,224,138,.5)' }); spark(230, 930, 26, t);
        txt('Скилл установлен', 280, 930, 44, '#fff', 900); txt('✓ разбор канала   ✓ названия', 230, 1010, 32, GREEN, 700); txt('✓ удержание   ✓ тренды ниши', 230, 1060, 32, GREEN, 700); g.restore(); } break; }
    case 'audit': { title('разбор', 'канала', 300, inA);
      inputBox(60, 600, 960, 'разбери мой канал', dt, .1, { sz: 42, cps: 22 });
      const a = eo(seg(dt, 1.2, 1.5)); if (a > 0) { g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 50); card(90, 770, 900, 520, 1); txt('Что исправить первым', 140, 830, 40, '#fff', 900);
        [['Две темы на одном канале', 'зрители не понимают, о чём ты'], ['Слабые первые 2 секунды', 'листают, не досмотрев'], ['Названия обрезаются', 'не видно главного слова']].forEach(([h, p], i) => {
          const b = eo(seg(dt, 1.6 + i * .45, 1.9 + i * .45)); if (b <= 0) return; g.save(); g.globalAlpha = a * b; g.translate((1 - b) * 40, 0); const y = 920 + i * 125;
          rr(140, y - 34, 68, 68, 20); g.fillStyle = i === 0 ? ORG2 : '#24242a'; g.fill(); txt(String(i + 1), 174, y + 2, 38, '#fff', 900, 'center'); txt(h, 236, y - 12, 36, '#fff', 800); txt(p, 236, y + 32, 28, MUT, 600); g.restore(); }); g.restore(); } break; }
    case 'title': { title('название', 'ролика', 300, inA);
      const a = eo(seg(dt, .1, .45)); g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 60); card(90, 620, 900, 640, 1); thumb(130, 660, 820, 300, 4, t);
      const T = 'Сказал ИИ «на экране» — он нарисовал барана 🐑', ty = typed(T, dt, .6, 24); g.font = '800 38px Rubik'; const words = ty.split(' '); let line_ = '', y = 1020; for (const w of words) { const test = line_ ? line_ + ' ' + w : w; if (g.measureText(test).width > 800) { txt(line_, 140, y, 38, '#fff', 800); line_ = w; y += 52; } else line_ = test; } txt(line_, 140, y, 38, '#fff', 800);
      const done = ty.length >= T.length, n = Math.min(T.length, ty.length); rr(140, 1150, 380, 64, 32); g.fillStyle = done ? 'rgba(58,224,138,.18)' : 'rgba(255,255,255,.08)'; g.fill();
      txt(`${n} / 60 ${done ? '✓ не обрежется' : ''}`, 160, 1183, 30, done ? GREEN : MUT, 800); g.restore(); break; }
    case 'retain': { title('где уходят', 'зрители', 300, inA);
      const a = eo(seg(dt, .1, .45)); g.save(); g.globalAlpha = a; card(90, 620, 900, 640, 1); txt('Удержание', 140, 680, 36, '#fff', 900); txt('0:00', 150, 1045, 26, MUT, 700); txt('0:30', 930, 1045, 26, MUT, 700, 'right');
      const f = clamp((dt - .3) / 1.6, 0, 1), cx = x => 150 + x * 780, cy = v => 1010 - v * 290, curve = x => x < .16 ? 1 - x * 2.6 : .58 - (x - .16) * .25;
      g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 2; for (let k = 0; k <= 4; k++) { g.beginPath(); g.moveTo(150, cy(k / 4)); g.lineTo(930, cy(k / 4)); g.stroke(); }
      g.beginPath(); for (let x = 0; x <= f; x += .01) { const px = cx(x), py = cy(curve(x)); x ? g.lineTo(px, py) : g.moveTo(px, py); } g.lineWidth = 8; g.strokeStyle = ORG; g.stroke();
      const m = eo(seg(dt, 1.8, 2.1)); if (m > 0) { g.globalAlpha = a * m; g.beginPath(); g.arc(cx(.16), cy(curve(.16)), 18 + 6 * Math.sin(t * 8), 0, TAU); g.fillStyle = RD; g.fill(); rr(cx(.16) + 30, cy(curve(.16)) - 100, 340, 76, 20); g.fillStyle = 'rgba(255,74,74,.18)'; g.fill(); txt('0:05 — уходят здесь', cx(.16) + 50, cy(curve(.16)) - 62, 30, RD, 800); }
      const tip = eo(seg(dt, 2.6, 2.9)); if (tip > 0) { g.globalAlpha = a * tip; rr(140, 1100, 800, 90, 22); g.fillStyle = 'rgba(58,224,138,.14)'; g.fill(); txt('💡 покажи результат в первую секунду', 165, 1145, 30, GREEN, 800); } g.restore(); break; }
    case 'viral': { title('что залетает', 'в твоей нише', 300, inA, { s2: 66 });
      [['×14', 0], ['×9', 1], ['×6', 2], ['×4', 3], ['×3', 4], ['×2', 5]].forEach(([b, i]) => { const a = eo(seg(dt, .1 + i * .1, .45 + i * .1)); if (a <= 0) return; const x = 90 + (i % 2) * 460, y = 640 + Math.floor(i / 2) * 230, hot = i === 0 && dt > 1.6;
        g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 50); card(x, y, 440, 210, 1, { r: 24, stroke: hot ? 'rgba(255,138,76,.9)' : undefined }); thumb(x + 14, y + 14, 200, 182, i, t); rr(x + 236, y + 30, 160, 70, 35); g.fillStyle = i < 2 ? ORG2 : '#24242a'; g.fill(); txt(b, x + 316, y + 66, 40, '#fff', 900, 'center');
        txt('просмотров', x + 236, y + 130, 26, MUT, 700); txt('выше обычного', x + 236, y + 164, 26, MUT, 700); g.restore(); });
      const r = eo(seg(dt, 1.8, 2.1)); if (r > 0) { g.save(); g.globalAlpha = r; rr(140, 1300, 800, 76, 38); g.fillStyle = 'rgba(255,138,76,.2)'; g.fill(); txt('🔥 №1: результат в первую секунду', 540, 1339, 32, ORG, 800, 'center'); g.restore(); } break; }
    case 'cta': { const a = eo(seg(dt, 0, .3)); screen(); g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 150px Rubik'; g.fillStyle = ORG; g.shadowColor = 'rgba(255,138,76,.6)'; g.shadowBlur = 40; g.fillText('«КАНАЛ»', W / 2, 420); g.shadowBlur = 0;
      g.font = '900 56px Rubik'; g.fillStyle = 'rgba(255,255,255,.8)'; g.fillText('в комментариях', W / 2, 540); g.restore();
      const b = eo(seg(dt, .3, .6)); g.save(); g.globalAlpha = b; g.translate(0, (1 - b) * 60); card(90, 700, 900, 560, 1); txt('Комментарии', 140, 760, 36, '#fff', 900);
      g.beginPath(); g.arc(170, 870, 40, 0, TAU); g.fillStyle = '#3a3a44'; g.fill(); const ty = typed('КАНАЛ', dt, .7, 8); txt(ty, 235, 870, 46, '#fff', 900); if (ty.length < 5) caret(235 + (g.font = '900 46px Rubik', g.measureText(ty).width), 870, 46, dt);
      const h = eo(seg(dt, 1.5, 1.8)); if (h > 0) { g.save(); g.globalAlpha = b * h; txt('♥', 920, 870, 52, RD, 900, 'center'); g.restore(); }
      const r = eo(seg(dt, 2.0, 2.4)); if (r > 0) { g.save(); g.globalAlpha = b * r; g.translate((1 - r) * 40, 0); g.beginPath(); g.arc(250, 1010, 36, 0, TAU); g.fillStyle = ORG2; g.fill(); txt('BY', 250, 1012, 26, '#fff', 900, 'center');
        rr(310, 960, 620, 200, 28); g.fillStyle = '#1c1d22'; g.fill(); txt('держи скилл и инструкцию 👇', 340, 1010, 32, '#fff', 800); txt('github.com/…/youtube-agent-skill', 340, 1070, 28, ORG, 700, 'left', MONO); txt('🔗 инструкция по установке', 340, 1120, 28, MUT, 700); g.restore(); } g.restore(); break; }
    default: { screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  }
  return O;
}
// ---------------------------------------------------------------- captions (two words at a time, key words orange)
const CAPY = .735;
const span = v => { const i = VO.indexOf(v), nx = VO[i + 1]; let b = v.t + Math.max(.9, (DURS[v.id] ?? 2.5) + .3); if (nx) b = Math.min(b, nx.t - .04); return [v.t - .05, b]; };
function words(v) { const raw = v.text.split(' ').filter(w => /[\wа-яё]/i.test(w)); const ws = WORDS[v.id] || raw.map((w, i) => [w, i * .3]);
  return ws.map(([w, st], i) => { const o = raw[i] || w; const col = (RED[v.id] || []).includes(o.toLowerCase().replace(/[«]/g, '')) ? ORG : '#ffffff'; return { w: o.replace(/[«»]/g, ''), st, col }; }); }
function captions(t) {
  const v = VO.find(v => t >= span(v)[0] && t < span(v)[1]); if (!v || NOCAP.has(v.id)) return;
  const [a, b] = span(v), al = ss(seg(t, a, a + .06)) * (1 - ss(seg(t, b - .1, b))), ws = words(v), chunks = []; let cur = [];
  ws.forEach((x, i) => { cur.push(i); if (cur.length === 2 || /[.,:!?—…]$/.test(x.w)) { chunks.push(cur); cur = []; } }); if (cur.length) chunks.push(cur);
  let k = 0; ws.forEach((x, i) => { if (t >= v.t + x.st - .05) k = i; }); const ch = chunks.find(c => c.includes(k)), c0 = v.t + ws[ch[0]].st - .05, pop = eo(seg(t, c0, c0 + .1));
  g.save(); g.globalAlpha = al; g.textBaseline = 'middle'; g.textAlign = 'left'; g.lineJoin = 'round'; const FS = 88; g.font = `900 ${FS}px Rubik`;
  const items = ch.map(i => ws[i]), sp = FS * .28, wd = items.map(x => g.measureText(x.w).width), tot = wd.reduce((p, q) => p + q, 0) + sp * (items.length - 1);
  const sc = Math.min(1, (W - 260) / tot) * (.8 + .2 * pop); g.translate(470, H * CAPY); g.scale(sc, sc); let x = -tot / 2;
  items.forEach((it, j) => { g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.lineWidth = 16; g.strokeStyle = '#0a0a10'; g.strokeText(it.w, x, 0); g.shadowColor = 'transparent'; g.fillStyle = it.col; g.fillText(it.w, x, 0); x += wd[j] + sp; });
  g.restore();
}
// ---------------------------------------------------------------- frame
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const O = shot(Math.min(t, DUR - .01)); O.forEach(f => { screen(); g.save(); f(); g.restore(); }); screen(); vignette(.35); grain(t, .05);
  for (const c of CUTS()) { const d = t - c; if (d > -.05 && d < .08) { g.fillStyle = `rgba(255,255,255,${.12 * (1 - Math.abs(d - .015) / .065)})`; g.fillRect(0, 0, W, H); } }
  captions(t);
}
const CUTS = (() => { let c = null; return () => c || (c = BEATS.slice(1).map(([, n]) => b0(n))); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: 0, type: 'sting' }); for (let i = 0; i < 3; i++) ev.push({ t: .15 + i * .15, type: 'pop' });
  ev.push({ t: at('free', .1), type: 'pop' }); ev.push({ t: at('free', 2.4), type: 'ding' });
  for (let x = at('install', .15); x < at('install', 1.5); x += .07) ev.push({ t: x, type: 'click' }); ev.push({ t: at('install', 1.7), type: 'ding' });
  for (let x = at('audit', .1); x < at('audit', .9); x += .07) ev.push({ t: x, type: 'click' }); for (let i = 0; i < 3; i++) ev.push({ t: at('audit', 1.6 + i * .45), type: 'pop' });
  for (let x = at('title', .6); x < at('title', 2.4); x += .08) ev.push({ t: x, type: 'click' }); ev.push({ t: at('title', 2.5), type: 'ding' });
  ev.push({ t: at('retain', 1.8), type: 'hit' }); ev.push({ t: at('retain', 2.6), type: 'pop' });
  for (let i = 0; i < 6; i++) ev.push({ t: at('viral', .1 + i * .1), type: 'pop' }); ev.push({ t: at('viral', 1.6), type: 'ding' });
  ev.push({ t: at('cta', .05), type: 'hit' }); for (let x = at('cta', .7); x < at('cta', 1.4); x += .12) ev.push({ t: x, type: 'click' }); ev.push({ t: at('cta', 1.5), type: 'pop' }); ev.push({ t: at('cta', 2.0), type: 'ding' });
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
