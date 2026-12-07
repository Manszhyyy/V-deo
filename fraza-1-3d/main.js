// «Одна фраза» №1 · 3D — the same episode as fraza-1, as a 3D toy room (three.js): the guy at his desk, a laptop, the Claude Code mascot beside it.
// Voice, words, timing and the beat are the 2D episode's. 2D canvas on top (#ov) carries the captions, the hook text and the tags.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { makePost } from '/core/three/post.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';

const BEATS = [['v1', 'hook', 2.6], ['v2', 'cc', 2], ['v3', 'ask', 1.0], ['v4', 'ctx', 5], ['v5', 'clear', 2.4], ['v6', 'model', 2.6], ['v7', 'doubt', 1.5], ['v8', 'back', 2], ['v9', 'where', 1.3], ['v10', 'wait', 3.2]];
const RED = { v1: ['лимит', 'кончился!'], v2: ['весь', 'вчерашний'], v4: ['весь', 'разговор', 'быстрее', 'лимит.'], v5: ['/clear.'], v6: ['/model', 'полегче.'], v7: ['просто?'], v8: ['дольше.'], v9: ['молчал?'], v10: ['давай', 'ещё».'] };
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
const talkOf = (t, who) => { for (const v of VO) if (v.who === who && t >= v.t && t < v.t + (DURS[v.id] ?? 2)) return .5 + .5 * Math.abs(Math.sin((t - v.t) * 13)) * (.6 + .4 * Math.sin((t - v.t) * 5.3)); return 0; };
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

// ================================================================ 3D: renderer, post, materials
const SS = +(QS.get('ssaa') ?? 1.5);
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W, H);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('stage').appendChild(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color('#141029');
const camera = new THREE.PerspectiveCamera(42, W / H, .02, 30);
const post = makePost(renderer, scene, camera, W, H, { ssaa: SS, ao: QS.has('ao'), aoRadius: .2, aoAmt: .6 });
post.bloom.strength = .38; post.bloom.threshold = 1.05; post.bloom.radius = .5;
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: o.r ?? .62, metalness: o.m ?? 0, emissive: o.e ?? 0x000000, emissiveIntensity: o.ei ?? 1 });
const GLOW = (c, k = 2.5) => { const m = new THREE.MeshBasicMaterial({ color: c }); m.color.multiplyScalar(k); return m; };
function mesh(geo, mat, x = 0, y = 0, z = 0, parent = scene, cast = true) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m; }
const RB = (w, h, d, r = .02, s = 4) => new RoundedBoxGeometry(w, h, d, s, Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4));
const SPH = (r, ws = 32, hs = 24) => new THREE.SphereGeometry(r, ws, hs);
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx; }

// ================================================================ the room: wood floor, purple walls, a night window, shelf, plant, neon </>, fairy lights, LED strip
const floorTex = canvasTex(1024, 1024, (q, w, h) => { for (let i = 0; i < 16; i++) { q.fillStyle = `hsl(24, 34%, ${26 + hash(i) * 8}%)`; q.fillRect(0, i * 64, w, 64); q.fillStyle = 'rgba(0,0,0,.25)'; q.fillRect(0, i * 64, w, 3); q.fillRect(hash(i + 9) * w, i * 64, 3, 64); } });
floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping; floorTex.repeat.set(3, 3);
mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshStandardMaterial({ map: floorTex, roughness: .7 }), 0, 0, 0).rotation.x = -Math.PI / 2;
const wallTex = canvasTex(512, 512, (q, w, h) => { const gr = q.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#231d47'); gr.addColorStop(1, '#3a3170'); q.fillStyle = gr; q.fillRect(0, 0, w, h); q.fillStyle = 'rgba(255,255,255,.04)'; for (let x = 0; x < w; x += 64) q.fillRect(x, 0, 4, h); });
const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: .85 });
mesh(new THREE.PlaneGeometry(8, 3.4), wallMat, 0, 1.7, -1.6, scene, false);
const lw = mesh(new THREE.PlaneGeometry(6, 3.4), wallMat, -1.55, 1.7, 1.2, scene, false); lw.rotation.y = Math.PI / 2;
mesh(new THREE.BoxGeometry(8, .1, .04), M('#4a3a5e'), 0, .05, -1.58);   // skirting
// window with the night city (it glows)
const winTex = canvasTex(512, 680, (q, w, h) => { const sky = q.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#0b0e2c'); sky.addColorStop(1, '#3d2c63'); q.fillStyle = sky; q.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { q.fillStyle = `rgba(255,255,255,${.3 + .6 * hash(i * 3)})`; q.fillRect(hash(i) * w, hash(i + 40) * h * .45, 3, 3); }
  q.fillStyle = '#f6ebc8'; q.beginPath(); q.arc(400, 110, 46, 0, TAU); q.fill(); q.fillStyle = '#0b0e2c'; q.beginPath(); q.arc(382, 98, 42, 0, TAU); q.fill();
  for (let i = 0; i < 11; i++) { const bx = i * 48 - 10, bh = 200 + hash(i + 5) * 330; q.fillStyle = i % 2 ? '#14163a' : '#1c1e48'; q.fillRect(bx, h - bh, 52, bh);
    for (let wy = h - bh + 18; wy < h - 10; wy += 30) for (let wx = bx + 8; wx < bx + 46; wx += 15) if (hash(wx * 3 + wy) > .55) { q.fillStyle = hash(wx + wy) > .5 ? '#ffd27a' : '#8fd8ff'; q.fillRect(wx, wy, 7, 11); } } });
const winMat = new THREE.MeshBasicMaterial({ map: winTex }); winMat.color.setScalar(1.15);
mesh(new THREE.PlaneGeometry(.9, 1.2), winMat, -.85, 1.6, -1.585, scene, false);
const frameM = M('#4b4278'); for (const [x, y, w, h] of [[-.85, 2.22, 1.0, .06], [-.85, .98, 1.0, .06], [-1.33, 1.6, .06, 1.3], [-.37, 1.6, .06, 1.3], [-.85, 1.6, .03, 1.2], [-.85, 1.75, .9, .03]]) mesh(new THREE.BoxGeometry(w, h, .05), frameM, x, y, -1.57);
// neon </>
const neonTex = canvasTex(512, 256, (q, w, h) => { q.font = '900 200px Rubik, sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.shadowColor = '#4ae0ff'; q.shadowBlur = 30; q.fillStyle = '#c6f6ff'; q.fillText('</>', w / 2, h / 2 + 10); q.shadowBlur = 0; q.fillText('</>', w / 2, h / 2 + 10); });
const neonMat = new THREE.MeshBasicMaterial({ map: neonTex, transparent: true, depthWrite: false }); neonMat.color.setScalar(2.2);
mesh(new THREE.PlaneGeometry(.62, .31), neonMat, .42, 2.0, -1.585, scene, false);
const neonL = new THREE.PointLight('#4ad6ff', .9, 1.6, 2); neonL.position.set(.42, 2.0, -1.4); scene.add(neonL);
// shelf, books, a plant
mesh(RB(.9, .035, .24, .01), M('#5a3a2c'), .9, 1.42, -1.47);
[['#e8574a', .05, .26], ['#f2c14e', .045, .22], ['#4aa8e8', .055, .28], ['#7ad07a', .04, .2], ['#b07ae8', .05, .25], ['#ff9d5c', .045, .23]].forEach(([c, w, h], i) => mesh(RB(w, h, .17, .008), M(c, { r: .5 }), .55 + i * .062, 1.4375 + h / 2, -1.47));
mesh(new THREE.CylinderGeometry(.07, .055, .12, 24), M('#c96a4c'), 1.18, 1.4975, -1.47);
for (let i = 0; i < 9; i++) { const lf = mesh(SPH(.05, 16, 12), M(i % 2 ? '#3fae6a' : '#56c97f', { r: .5 }), 1.18, 1.6, -1.47); const an = (i / 9) * TAU; lf.scale.set(.45, 1.5, .45); lf.position.x += Math.cos(an) * .05; lf.position.z += Math.sin(an) * .04; lf.rotation.z = Math.cos(an) * .7; lf.rotation.x = Math.sin(an) * .5; lf.position.y += .02; }
// fairy lights across the back wall
const FAIRY = []; { const cols = ['#ffc878', '#ff8cbe', '#8cdcff']; const wire = []; for (let i = 0; i <= 22; i++) { const u = i / 22, x = -1.5 + u * 3.2, y = 2.62 - Math.sin(u * Math.PI) * .32; wire.push(new THREE.Vector3(x, y, -1.56));
    if (i % 1 === 0) { const m = mesh(SPH(.022, 12, 10), GLOW(cols[i % 3], 3), x, y - .03, -1.55, scene, false); FAIRY.push(m); } }
  scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(wire), new THREE.LineBasicMaterial({ color: '#1a1320' }))); }
// LED strip glow behind the desk
mesh(new THREE.BoxGeometry(4, .02, .02), GLOW('#b48cff', 3), 0, .78, -1.585, scene, false);
const ledTex = canvasTex(8, 256, (q, w, h) => { const gr = q.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(160,110,255,0)'); gr.addColorStop(1, 'rgba(160,110,255,.7)'); q.fillStyle = gr; q.fillRect(0, 0, w, h); });
mesh(new THREE.PlaneGeometry(4, .5), new THREE.MeshBasicMaterial({ map: ledTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), 0, .55, -1.583, scene, false);
const ledL = new THREE.PointLight('#a07aff', 1.4, 2.2, 2); ledL.position.set(0, .8, -1.45); scene.add(ledL);

// ================================================================ the desk, laptop (no logo), mug, lamp
const DY = .75;
mesh(RB(1.75, .05, .82, .012), M('#b07a50', { r: .55 }), 0, DY - .025, -.1);
for (const [x, z] of [[-.82, -.46], [.82, -.46], [-.82, .26], [.82, .26]]) mesh(new THREE.BoxGeometry(.05, DY - .05, .05), M('#2a2230'), x, (DY - .05) / 2, z);
const SILVER = M('#aeb5c0', { r: .38, m: .5 });
const LAP = new THREE.Group(); LAP.position.set(-.05, DY, -.1); scene.add(LAP);
mesh(RB(.34, .016, .23, .006), SILVER, 0, .008, 0, LAP);
mesh(new THREE.PlaneGeometry(.3, .11), M('#1b1d24', { r: .8 }), 0, .0165, -.035, LAP).rotation.x = -Math.PI / 2;   // keyboard
const LID = new THREE.Group(); LID.position.set(0, .016, .113); LID.rotation.x = .26; LAP.add(LID);
mesh(RB(.34, .23, .012, .006), SILVER, 0, .115, 0, LID);
const SCR = document.createElement('canvas'); SCR.width = 1024; SCR.height = 660; const sq = SCR.getContext('2d');
const scrTex = new THREE.CanvasTexture(SCR); scrTex.colorSpace = THREE.SRGBColorSpace; scrTex.anisotropy = 8;
const scrMat = new THREE.MeshBasicMaterial({ map: scrTex }); scrMat.color.setScalar(.82);
const scrMesh = mesh(new THREE.PlaneGeometry(.31, .2), scrMat, 0, .118, -.0066, LID, false); scrMesh.rotation.y = Math.PI;
const scrL = new THREE.PointLight('#9cd0ff', .55, 1.1, 2); scrL.position.set(-.05, .9, -.32); scene.add(scrL);
// mug with the mascot's colour band
const MUG = new THREE.Group(); MUG.position.set(-.42, DY, .12); scene.add(MUG);
mesh(new THREE.CylinderGeometry(.04, .036, .095, 28), M('#f4f0ea', { r: .35 }), 0, .0475, 0, MUG); mesh(new THREE.CylinderGeometry(.0405, .0405, .02, 28), M('#d97757'), 0, .06, 0, MUG);
mesh(new THREE.TorusGeometry(.024, .007, 10, 20, Math.PI * 1.2), M('#f4f0ea', { r: .35 }), .045, .05, 0, MUG).rotation.z = -Math.PI * .6;
// desk lamp with a warm spot
const LAMP = new THREE.Group(); LAMP.position.set(-.68, DY, -.32); scene.add(LAMP); const LM = M('#2a2a36', { r: .4, m: .3 });
mesh(new THREE.CylinderGeometry(.07, .08, .02, 28), LM, 0, .01, 0, LAMP);
const a1 = mesh(new THREE.CylinderGeometry(.012, .012, .34, 12), LM, .03, .18, 0, LAMP); a1.rotation.z = -.2;
const a2 = mesh(new THREE.CylinderGeometry(.012, .012, .26, 12), LM, .16, .4, .02, LAMP); a2.rotation.z = -1.1;
const head = mesh(new THREE.ConeGeometry(.07, .1, 24, 1, true), LM, .27, .42, .04, LAMP); head.rotation.z = 2.3;
mesh(SPH(.025), GLOW('#ffd9a0', 4), .28, .4, .04, LAMP, false);
const spot = new THREE.SpotLight('#ffbe7a', 3, 2.2, .6, .6, 1.6); spot.position.set(-.4, DY + .4, -.28); spot.target.position.set(-.45, DY, .1); spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -.0005; scene.add(spot, spot.target);
// light: soft purple sky fill, a cool moon key from the window side, a warm front fill for the faces
scene.add(new THREE.HemisphereLight('#8a7cff', '#3a2228', .55));
const moon = new THREE.DirectionalLight('#a9b8ff', 1.1); moon.position.set(-2.2, 3, 1.4); moon.target.position.set(0, .8, -.3); moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048);
Object.assign(moon.shadow.camera, { left: -2, right: 2, top: 2, bottom: -1, near: .5, far: 8 }); moon.shadow.bias = -.0004; moon.shadow.normalBias = .02; scene.add(moon, moon.target);
const fill = new THREE.PointLight('#ffd2b0', 2.6, 5, 2); fill.position.set(.6, 1.6, 1.4); scene.add(fill);
const mKey = new THREE.PointLight('#fff0e0', 1.3, 1.6, 2); mKey.position.set(.62, 1.12, .55); scene.add(mKey);

// ================================================================ the guy: a toy figure with a big head, hoodie, gaming chair
const SKIN = M('#f2c4a0', { r: .55 }), HOOD = M('#3352b0', { r: .7 }), HAIR = M('#2a2132', { r: .6 }), INK3 = M('#1a1116', { r: .4 }), WHITE = M('#ffffff', { r: .3 });
const GUY = new THREE.Group(); GUY.position.set(-.05, 0, -.66); scene.add(GUY);
mesh(RB(.52, .7, .09, .08), M('#1e1e2a', { r: .6 }), 0, 1.02, -.2, GUY); mesh(RB(.13, .64, .092, .05), M('#d97757'), 0, 1.02, -.198, GUY);   // chair back
mesh(RB(.5, .08, .46, .04), M('#1e1e2a'), 0, .5, 0, GUY);
mesh(RB(.4, .44, .26, .11), HOOD, 0, .93, 0, GUY);   // torso
mesh(RB(.3, .06, .2, .03), M('#2a4596', { r: .7 }), 0, 1.13, -.04, GUY);   // hood collar
for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(.006, .006, .12, 8), M('#b8c0d4'), s * .04, 1.06, .13, GUY);
const ARMS = [-1, 1].map(s => { const up = new THREE.Group(); up.position.set(s * .2, 1.05, 0); GUY.add(up);
  const u = mesh(new THREE.CapsuleGeometry(.055, .18, 6, 16), HOOD, 0, -.12, 0, up); const fore = new THREE.Group(); fore.position.set(0, -.24, 0); up.add(fore);
  mesh(new THREE.CapsuleGeometry(.05, .2, 6, 16), HOOD, 0, 0, .12, fore).rotation.x = Math.PI / 2; const hand = mesh(SPH(.048), SKIN, 0, 0, .27, fore);
  up.rotation.x = -.25; up.rotation.z = s * .12; fore.rotation.y = -s * .35; return { up, fore, hand, s }; });
const HEAD = new THREE.Group(); HEAD.position.set(0, 1.33, .02); GUY.add(HEAD);
mesh(SPH(.175, 48, 36), SKIN, 0, 0, 0, HEAD).scale.set(1.04, .96, .95);
for (const s of [-1, 1]) mesh(SPH(.035), SKIN, s * .175, -.01, -.01, HEAD);
const hairCap = mesh(new THREE.SphereGeometry(.186, 48, 24, 0, TAU, 0, 1.25), HAIR, 0, .01, -.012, HEAD); hairCap.rotation.x = -.35;
for (let i = 0; i < 6; i++) { const f = mesh(SPH(.05, 16, 12), HAIR, -.11 + i * .044, .12 - Math.abs(i - 2.5) * .006, .12, HEAD); f.scale.set(1.1, .7, .7); f.rotation.z = (i - 2.5) * .25; }
const EYES = [-1, 1].map(s => { const e = new THREE.Group(); e.position.set(s * .066, .0, .148); HEAD.add(e);
  const w = mesh(SPH(.045, 24, 16), WHITE, 0, 0, 0, e, false); w.scale.set(1, 1.15, .55);
  const p = mesh(SPH(.028, 20, 14), INK3, 0, -.004, .018, e, false); p.scale.set(1, 1.2, .5); const hl = mesh(SPH(.009, 10, 8), GLOW('#ffffff', 1.4), .012, .012, .033, e, false);
  const lid = mesh(new THREE.SphereGeometry(.047, 24, 12, 0, TAU, 0, Math.PI / 2), SKIN, 0, 0, 0, e, false); lid.scale.set(1.04, 1.2, .62); lid.visible = false;
  const brow = mesh(RB(.07, .016, .014, .007), HAIR, 0, .07, .012, e); return { e, w, p, hl, lid, brow, s }; });
const MOUTH = new THREE.Group(); MOUTH.position.set(0, -.085, .155); HEAD.add(MOUTH);
const mOpen = mesh(SPH(.03, 20, 14), M('#5a1820', { r: .5 }), 0, 0, 0, MOUTH, false); mOpen.scale.set(1, .5, .35);
const mSmile = mesh(new THREE.TorusGeometry(.03, .006, 8, 20, Math.PI), INK3, 0, .012, 0, MOUTH, false); mSmile.rotation.z = Math.PI;
const mFlat = mesh(RB(.045, .009, .008, .004), INK3, 0, 0, 0, MOUTH, false);
for (const s of [-1, 1]) { const b = mesh(new THREE.CircleGeometry(.022, 20), new THREE.MeshBasicMaterial({ color: '#ff8a9a', transparent: true, opacity: .45 }), s * .1, -.055, .152, HEAD, false); b.rotation.y = s * .45; }
function guyFace(e, t) {
  const talk = talkOf(t, 'h'), blink = ((t + 1.1) % 3.6) < .12;
  const BR = { angry: [-.35, .06], worry: [.35, .085], shock: [.15, .09], happy: [.1, .08], neutral: [0, .07] }[e] || [0, .07];
  for (const E of EYES) { E.brow.rotation.z = BR[0] * -E.s; E.brow.position.y = BR[1]; const k = e === 'shock' ? 1.18 : 1; E.e.scale.setScalar(k);
    E.lid.visible = blink || e === 'angry'; E.lid.rotation.x = blink ? .0 : -.9; E.lid.scale.y = blink ? 1.25 : 1.2; }
  mOpen.visible = talk > 0 || e === 'shock'; mOpen.scale.set(e === 'shock' && !talk ? .7 : 1, talk > 0 ? .35 + .9 * talk : 1.0, .35);
  mSmile.visible = !mOpen.visible && e === 'happy'; mFlat.visible = !mOpen.visible && !mSmile.visible; mFlat.rotation.z = e === 'angry' ? .08 : e === 'worry' ? -.1 : 0;
}

// ================================================================ the Claude Code mascot: an orange block, 2 little arms, 4 legs, 2 eyes
const ORG = M('#e27b55', { r: .42 }), ORGD = M('#b45a3e', { r: .5 }), DARK = M('#1a0f12', { r: .3 });
const MAS = new THREE.Group(); MAS.position.set(.43, DY, .03); MAS.rotation.y = -.3; scene.add(MAS);
const MB = new THREE.Group(); MAS.add(MB);
for (const x of [-.08, -.028, .028, .08]) mesh(RB(.03, .05, .032, .01), ORGD, x, .025, 0, MB);
const BODY = new THREE.Group(); BODY.position.y = .05; MB.add(BODY);
mesh(RB(.23, .155, .16, .035, 6), ORG, 0, .0775, 0, BODY);
const MARMS = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * .118, .07, 0); BODY.add(a); mesh(RB(.05, .036, .06, .014), ORGD, s * .02, 0, 0, a); return a; });
const MEYES = [-1, 1].map(s => { const e = new THREE.Group(); e.position.set(s * .048, .088, .081); BODY.add(e); const b = mesh(RB(.028, .05, .012, .01), DARK, 0, 0, 0, e, false);
  mesh(SPH(.0055, 10, 8), GLOW('#ffffff', 1.5), .006, .013, .007, e, false); mesh(SPH(.0028, 8, 6), GLOW('#ffffff', 1.5), -.006, -.012, .007, e, false);
  const arc = mesh(new THREE.TorusGeometry(.014, .0045, 8, 16, Math.PI), DARK, 0, -.004, .002, e, false); arc.visible = false; return { e, b, arc, s }; });
const MM = mesh(RB(.036, .022, .01, .006), M('#4a141a'), 0, .045, .081, BODY, false);
for (const s of [-1, 1]) mesh(new THREE.CircleGeometry(.013, 18), new THREE.MeshBasicMaterial({ color: '#ff8ea0', transparent: true, opacity: .5 }), s * .085, .055, .0812, BODY, false);
function mascotPose(t, e, o = {}) {
  const talk = talkOf(t, 'b'), blink = e !== 'happy' && e !== 'wink' && ((t + .4) % 3.2) < .12;
  BODY.scale.set(1 + .03 * talk, 1 - .05 * talk, 1); MB.position.y = (o.hop ? Math.abs(Math.sin(t * 8)) * .02 : 0) + Math.sin(t * 2.3) * .002;
  const wave = talk > 0 ? Math.sin(t * 9) * .35 : o.wave ? Math.sin(t * 7) * .6 : 0; MARMS[0].rotation.z = -wave; MARMS[1].rotation.z = wave;
  for (const E of MEYES) { const shut = blink || (e === 'wink' && E.s > 0); E.arc.visible = e === 'happy' && !shut; E.b.visible = !E.arc.visible;
    const k = e === 'wide' ? 1.25 : 1; E.e.scale.set(k, shut ? .14 : e === 'smug' ? .5 : k, 1); E.e.position.y = .088 - (e === 'smug' ? .01 : 0); }
  MM.visible = talk > 0 || e === 'wide'; MM.scale.set(1, talk > 0 ? .5 + 1.2 * talk : .9, 1);
  MAS.rotation.y = -.3 + (o.face ?? 0);
}

// ================================================================ the laptop screen (a canvas texture): terminal lines, typed
const GREEN = '#3ae08a', RD = '#ff4a4a', AMB = '#ffb454';
function drawScreen(L, dt, o = {}) {
  const q = sq, w = SCR.width, h = SCR.height; q.fillStyle = '#0d1117'; q.fillRect(0, 0, w, h);
  q.fillStyle = '#161b24'; q.fillRect(0, 0, w, 70); ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { q.beginPath(); q.arc(40 + i * 36, 35, 11, 0, TAU); q.fillStyle = c; q.fill(); });
  q.font = `700 26px ${MONO}`; q.fillStyle = 'rgba(255,255,255,.55)'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('claude code', w / 2, 36);
  if (o.border) { q.lineWidth = 12; q.strokeStyle = o.border; q.strokeRect(6, 6, w - 12, h - 12); }
  let ly = 130, last = null; q.textAlign = 'left';
  for (const l of L) { if (dt < l.at) continue; let s = l.s; const sz = l.sz || 50; if (l.typed) { const n = Math.floor((dt - l.at) * (l.cps || 30)); s = s.slice(0, n); last = { s, ly, sz }; }
    q.font = `800 ${sz}px ${MONO}`; q.globalAlpha = l.typed ? 1 : eo(seg(dt, l.at, l.at + .2)); q.fillStyle = l.c || '#e6edf3'; q.fillText(s, 40, ly); q.globalAlpha = 1; ly += l.gap ?? sz * 1.32; }
  if (last && Math.floor(dt * 2.4) % 2 === 0) { q.font = `800 ${last.sz}px ${MONO}`; q.fillStyle = '#e6edf3'; q.fillRect(44 + q.measureText(last.s).width, last.ly - last.sz * .5, last.sz * .55, last.sz); }
  if (o.bar) { const f = o.bar, bx = 40, by = h - 70, bw = w - 80, col = f > .8 ? RD : f > .5 ? '#febc2e' : GREEN; q.font = `800 34px ${MONO}`; q.fillStyle = '#e6edf3'; q.fillText('лимит', bx, by - 34); q.textAlign = 'right'; q.fillStyle = col; q.fillText(Math.round(f * 100) + '%', bx + bw, by - 34); q.textAlign = 'left';
    q.beginPath(); q.roundRect(bx, by, bw, 34, 17); q.fillStyle = 'rgba(255,255,255,.1)'; q.fill(); q.beginPath(); q.roundRect(bx, by, Math.max(34, bw * f), 34, 17); q.fillStyle = col; q.fill(); }
  scrTex.needsUpdate = true;
}
const MSGS = ['сделай меню', 'ну давай ещё', 'исправь кнопку', 'ну давай ещё', 'а теперь игру', 'ну давай ещё'];
function screenFor(s, dt) {
  if (s === 'hook') return drawScreen([{ at: 0, s: '> ну давай ещё', c: '#e6edf3' }, { at: .5, s: '✗ лимит исчерпан', c: RD, sz: 58 }, { at: .8, s: '  попробуй позже', c: RD }], dt, { border: 'rgba(255,74,74,.8)' });
  if (s === 'ctx') return drawScreen([{ at: .05, s: 'вчера, 14:02', c: '#8b949e', sz: 34, gap: 52 }, ...MSGS.map((m, i) => ({ at: .3 + i * .4, s: '> ' + m, c: i % 2 ? '#e6edf3' : '#aab4c0', sz: 46, gap: 54 })), { at: 3.2, s: '…и всё это — заново', c: AMB, sz: 46 }], dt, { bar: lerp(.3, .97, eio(seg(dt, .4, 5))), border: dt > 4 ? 'rgba(255,74,74,.7)' : null });
  if (s === 'clear') return drawScreen([{ at: .1, s: '> /clear', typed: 1, sz: 70 }, { at: .8, s: '✓ новый чат', c: GREEN, sz: 56 }, { at: 1.1, s: '  старое не тащим', c: GREEN, sz: 46 }], dt, { bar: dt < .8 ? .97 : .04 });
  if (s === 'model') return drawScreen([{ at: .1, s: '> /model', typed: 1, sz: 70 }, { at: 1.0, s: '  умнее — для сложного', c: '#8b949e', sz: 42 }, { at: 1.4, s: '▸ полегче — для простого', c: GREEN, sz: 42 }, { at: 2.0, s: '✓ лимит тратится медленнее', c: GREEN, sz: 38 }], dt, { bar: .04 });
  if (s === 'cc' || s === 'ask') return drawScreen([{ at: 0, s: '✗ лимит исчерпан', c: RD, sz: 58 }], 9, { border: 'rgba(255,74,74,.6)' });
  return drawScreen([{ at: 0, s: '> /clear', sz: 50 }, { at: 0, s: '✓ лимит: 4%', c: GREEN, sz: 56 }], 9, { bar: .04 });
}

// ================================================================ cameras per shot: [pos, look, fov]; a slow push and a faint hand-held drift
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const SCREEN_C = V(-.05, DY + .016 + .115 * Math.cos(.26), -.1 + .113 + .115 * Math.sin(.26));
const CAMS = {
  wide: [V(.62, 1.42, 1.5), V(.66, 1.38, 1.36), V(.02, .98, -.38), 44],
  mas: [V(.22, .95, .82), V(.24, .94, .74), V(.42, .85, .03), 32],
  guy: [V(.22, 1.32, .95), V(.2, 1.31, .86), V(-.05, 1.17, -.62), 27],
  guyW: [V(.45, 1.36, .95), V(.43, 1.35, .88), V(-.05, 1.08, -.55), 38],
  scr: [V(-.05, .965, -.64), V(-.05, .96, -.6), SCREEN_C, 48],
};
const SHOTCAM = { hook: 'wide', cc: 'mas', ask: 'guy', ctx: 'scr', clear: 'scr', model: 'scr', doubt: 'guy', back: 'mas', where: 'guyW', wait: 'mas' };
function setCam(t, s, u) { const [p0, p1, look, fov] = CAMS[SHOTCAM[s]]; const k = eio(u); camera.position.lerpVectors(p0, p1, k);
  camera.position.x += Math.sin(t * 1.3) * .004; camera.position.y += Math.cos(t * 1.1) * .003; camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(look);
  post.dof.focus = camera.position.distanceTo(look); post.dof.aper = SHOTCAM[s] === 'scr' ? .4 : SHOTCAM[s] === 'mas' ? 1.6 : 1.0; post.dof.maxCoc = 22; }

// ================================================================ acting per shot
function act(t, s, dt) {
  const FACE = { hook: 'angry', cc: 'worry', ask: 'neutral', doubt: 'shock', back: 'happy', where: 'angry', wait: 'shock', ctx: 'neutral', clear: 'neutral', model: 'neutral' }[s];
  guyFace(FACE, t); HEAD.visible = SHOTCAM[s] !== 'scr';
  const toM = s === 'hook' ? 0 : (talkOf(t, 'b') > 0 || ['cc', 'ask', 'doubt', 'back', 'where', 'wait'].includes(s)) ? 1 : 0;
  HEAD.rotation.y = lerp(0, .5, toM) + Math.sin(t * .9) * .03; HEAD.rotation.x = lerp(.22, .05, toM); HEAD.rotation.z = Math.sin(t * .7) * .03 + (s === 'where' ? -.08 : 0);
  const typing = s === 'hook' || SHOTCAM[s] === 'scr' ? 1 : 0;
  for (const A of ARMS) { A.up.rotation.x = -.25 + typing * Math.sin(t * 16 + A.s) * .04; A.hand.position.y = typing * Math.abs(Math.sin(t * 15 + A.s * 1.3)) * .012; }
  if (s === 'where') { ARMS[1].up.rotation.x = -.9 + Math.sin(t * 5) * .1; ARMS[1].up.rotation.z = .5; } else { ARMS[1].up.rotation.z = .12; }
  const ME = { hook: 'wide', cc: dt < .4 ? 'wide' : 'smug', back: 'happy', wait: dt > (DURS.v10 ?? 2) + .1 ? 'wink' : 'smug', where: 'smug', doubt: 'happy' }[s] || 'open';
  mascotPose(t, ME, { wave: s === 'back', hop: s === 'back' && dt < .5, face: SHOTCAM[s] === 'mas' ? .25 : 0 });
  FAIRY.forEach((m, i) => m.material.color.set(['#ffc878', '#ff8cbe', '#8cdcff'][i % 3]).multiplyScalar(2 + 1.2 * Math.sin(t * 3 + i * 1.7)));
  screenFor(s, dt);
  spot.intensity = 3; scrL.color.set(s === 'hook' ? '#ff7a7a' : '#9cd0ff');
}

// ================================================================ the 2D overlay: hook text, tags, captions, a white flick on cuts
function tag(label, title, x, y, a, col = '#ffd23a') {   // the navy title panel: small label, big title
  if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(x - 30 * (1 - a), y); g.font = '900 64px Rubik'; const tw = g.measureText(title).width; const w = Math.max(tw + 70, 300);
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 30; rr(0, 0, w, 150, 22); g.fillStyle = 'rgba(16,24,46,.94)'; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.12)'; g.stroke();
  g.fillStyle = col; for (let i = 0; i < 3; i++) g.fillRect(36 + i * 26, 30, 18, 6); g.font = '600 26px monospace'; g.fillStyle = 'rgba(255,255,255,.75)'; g.textBaseline = 'middle'; g.fillText(label, 36, 58);
  g.font = '900 64px Rubik'; g.fillStyle = '#fff'; g.fillText(title, 34, 108); g.restore();
}
function topText(l1, l2, a, c2 = '#ffd23a') { if (a <= 0) return; g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  for (const [s, y, sz, col] of [[l1, 250, 70, '#fff'], [l2, 345, 96, c2]]) { g.font = `900 ${sz}px Rubik`; g.lineWidth = 16; g.strokeStyle = '#000'; g.strokeText(s, W / 2 - 60, y); g.fillStyle = col; g.fillText(s, W / 2 - 60, y); } g.restore(); }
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

function render(t) {
  t = Math.min(t, DUR - .01); const s = shotAt(t), dt = t - b0(s), u = clamp(dt / (b1(s) - b0(s)), 0, 1);
  act(t, s, dt); setCam(t, s, u); post.composer.render();
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (s === 'hook') topText('ЛИМИТ КОНЧАЕТСЯ', 'ЗА ЧАС?', 1);
  if (s === 'clear') tag('КОМАНДА ДНЯ', '/CLEAR', 70, 150, ss(seg(dt, .3, .6)), GREEN);
  for (const c of CUTS()) { const d = t - c; if (d > -.05 && d < .08) { g.fillStyle = `rgba(255,255,255,${.14 * (1 - Math.abs(d - .015) / .065)})`; g.fillRect(0, 0, W, H); } }
  captions(t);
}
const CUTS = (() => { let c = null; return () => c || (c = BEATS.slice(1).filter(([, n]) => n !== 'model').map(([, n]) => b0(n))); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: 0, type: 'sting' }); ev.push({ t: at('hook', .4), type: 'hit' });
  ev.push({ t: at('cc', .02), type: 'pop' });
  for (let i = 0; i < 6; i++) ev.push({ t: at('ctx', .3 + i * .4), type: 'pop' }); ev.push({ t: at('ctx', 4.0), type: 'hit' });
  for (let x = at('clear', .1); x < at('clear', .5); x += .065) ev.push({ t: x, type: 'click' }); ev.push({ t: at('clear', .8), type: 'ding' });
  for (let x = at('model', .1); x < at('model', .5); x += .065) ev.push({ t: x, type: 'click' }); ev.push({ t: at('model', 1.4), type: 'ding' });
  ev.push({ t: at('wait', (DURS.v10 ?? 2) + .1), type: 'pop' });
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
