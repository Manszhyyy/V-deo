// «Какая болезнь сегодня?» №1 — прозопагнозия: a day of a boy who cannot recognise faces, hour by hour; the faces around him are blank
// or fall apart like a puzzle. The format of the author's reference (a roulette, a day on a clock, effects, treatment, «what's next?»), our own 2D.
// Voice: Gemini TTS Puck. Facts: developmental prosopagnosia ≈2 % of people; no cure — people learn to recognise by voice, gait, hair, clothes.
import { person, head, LOOKS } from './src2d/person.js';
import { clamp, seg, ss, eio, eo, lerp, hash, TAU } from '/core/lib.js';
const BEATS = [['v1', 'roulette', 6.6], ['v2', 'mirror', 0], ['v3', 'mirror2', 0], ['v4', 'kitchen', 0], ['v5', 'class', 0], ['v6', 'class2', 0], ['v7', 'street', 0],
  ['v8', 'fact', 0], ['v9', 'brain', 0], ['v10', 'treat', 0], ['v11', 'night', 0], ['v12', 'next', 3.4]];
const W = 1080, H = 1920, QS = new URLSearchParams(location.search);
const J = async (u, d) => { try { return await (await fetch(u)).json(); } catch (e) { return d; } };
const DURS = await J('vo/dur.json', {}), WORDS = await J('vo/words.json', {}), LINES = await J('vo/lines.json', []);
const TEXT = Object.fromEntries(LINES.map(l => [l.id, l.text]));
const BT = {}, VO = []; let END = 0; { let tc = 0;
  for (const [id, shot, minD] of BEATS) { const d = DURS[id] ?? 2, t0 = tc, t1 = t0 + Math.max(d + .35, minD); BT[shot] = { t0, t1 }; VO.push({ id, t: t0 + .15, text: TEXT[id] }); tc = t1; } END = tc; }
const DUR = +END.toFixed(2);
const b0 = n => BT[n].t0, b1 = n => BT[n].t1;
const shotAt = t => { let s = BEATS[0][1]; for (const [, n] of BEATS) if (t >= BT[n].t0) s = n; return s; };
const cv = document.getElementById('ov'); let g = cv.getContext('2d');
// ---------------------------------------------------------------- helpers
const INK = '#2a1c22', RED = '#e5484d';
function bg(c1, c2) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function T(s, x, y, size, col = INK, a = 1, wt = 900) { if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a); g.font = `${wt} ${size}px Inter`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); g.restore(); }
function chip(s, x, y, size, bgc, col = '#fff', a = 1, rot = 0) { if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a); g.translate(x, y); g.rotate(rot); g.font = `900 ${size}px Inter`; const w = g.measureText(s).width + size * .9;
  g.fillStyle = bgc; g.beginPath(); g.roundRect(-w / 2, -size * .75, w, size * 1.5, size * .35); g.fill(); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 2); g.restore(); }
const app = (t, at, d = .18) => clamp((t - at) / d, 0, 1);
const pop = (t, at) => { const a = app(t, at, .2); return a < 1 ? .6 + .4 * eo(a) + Math.sin(a * Math.PI) * .15 : 1; };
const blink = t => (t % 3.2) < .12;
// a person whose face the hero cannot read: the face is wiped smooth (blank) or its parts drift apart (scramble)
function faceless(x, y, s, mode, t, look, o = {}) {
  person(g, x, y, s, { look, pose: o.pose || {}, face: { e: 'neutral', look: 0, lookY: .2 }, flip: o.flip });
  const L = { ...LOOKS.arman, ...look }, cx = x, cy = y - 805 * s;
  g.save(); g.fillStyle = L.skin; g.beginPath(); g.ellipse(cx, cy + 5 * s, 78 * s, 72 * s, 0, 0, TAU); g.fill();
  if (mode === 'scramble') {   // eyes, nose and mouth leave their places and orbit the empty face, jittering — the brain cannot hold them together
    const k = o.k ?? 1, j = n => (hash(n + Math.floor(t * 14)) - .5) * 8 * s * k, spin = t * 1.6;
    const parts = [[-34, -8, 'eye', 0], [34, -8, 'eye', 1.6], [0, 26, 'nose', 3.3], [0, 60, 'mouth', 4.7]];
    for (const [px, py, kind, ph] of parts) { const R = 95 * k, X = cx + (px * (1 - k) + Math.cos(spin + ph) * R) * s + j(px), Y = cy + (py * (1 - k) + Math.sin(spin + ph) * R * .8) * s + j(py + 3), r = Math.sin(t * 4 + ph) * .9 * k, z = 1.35;
      g.save(); g.translate(X, Y); g.rotate(r); g.scale(z, z); g.fillStyle = INK; g.strokeStyle = INK; g.lineWidth = 7 * s; g.lineCap = 'round';
      if (kind === 'eye') { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 0, 20 * s, 22 * s, 0, 0, TAU); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(3 * s, 2 * s, 10 * s, 0, TAU); g.fill(); }
      else if (kind === 'nose') { g.beginPath(); g.moveTo(-6 * s, -18 * s); g.quadraticCurveTo(14 * s, 8 * s, -8 * s, 12 * s); g.stroke(); }
      else { g.fillStyle = '#5a1f1f'; g.beginPath(); g.moveTo(-26 * s, 0); g.quadraticCurveTo(0, 22 * s, 26 * s, 0); g.closePath(); g.fill(); g.stroke(); }
      g.restore(); } }
  else { g.globalAlpha = .18; g.fillStyle = '#000'; g.beginPath(); g.ellipse(cx + 30 * s, cy + 20 * s, 30 * s, 50 * s, 0, 0, TAU); g.fill(); }
  g.restore(); }
function hero(x, y, s, e, o = {}) { person(g, x, y, s, { look: LOOKS.arman, pose: o.pose || {}, face: { e: blink(o.t ?? 0) ? 'tired' : e, look: o.look ?? 0, lookY: o.lookY ?? .2 }, flip: o.flip }); }
// top UI: the day bar and the clock
function dayBar(clock, frac, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.roundRect(240, 170, 600, 30, 15); g.fill();
  const gr = g.createLinearGradient(240, 0, 840, 0); gr.addColorStop(0, '#ffb347'); gr.addColorStop(1, '#e5484d'); g.fillStyle = gr; g.beginPath(); g.roundRect(240, 170, 600 * frac, 30, 15); g.fill();
  g.fillStyle = INK; g.beginPath(); g.roundRect(440, 225, 200, 76, 20); g.fill(); g.restore(); T(clock, 540, 264, 52, '#fff', a, 800); }
function glitch(x, y, w, h, amt, t) { if (amt <= 0) return; const f = Math.floor(t * 16);
  for (let i = 0; i < 9; i++) { if (hash(i * 7 + f) > .55 * amt + .3) continue; const sy = y + hash(i + f * 3) * h, sh = 20 + hash(i * 5 + f) * 90, dx = (hash(i * 11 + f) - .5) * 120 * amt;
    g.drawImage(cv, x, sy, w, sh, x + dx, sy, w, sh); }
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = .35 * amt; g.drawImage(cv, x, y, w, h, x + 10 * amt, y, w, h); g.restore();
  g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = .25 * amt; g.fillStyle = (f % 2) ? 'rgba(255,60,80,1)' : 'rgba(60,120,255,1)'; g.fillRect(x, y + hash(f) * h, w, 6 + hash(f + 1) * 30); g.restore(); }
// ---------------------------------------------------------------- places
function bathroom(t, dim = 0) { bg(dim ? '#3a4a66' : '#cfe8f7', dim ? '#1e2638' : '#a9d3ee'); g.save(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; for (let x = 0; x < W; x += 90) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y < H; y += 90) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } g.restore();
  g.fillStyle = dim ? '#c9d3e6' : '#fff'; g.beginPath(); g.roundRect(200, 1420, 680, 120, 30); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke(); }
function mirror(x, y, w, h, draw) { g.save(); g.fillStyle = '#e9eef5'; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.roundRect(x - 20, y - 20, w + 40, h + 40, 40); g.fill(); g.stroke();
  g.beginPath(); g.roundRect(x, y, w, h, 28); g.clip(); const gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, '#dff3ff'); gr.addColorStop(1, '#9ccbe8'); g.fillStyle = gr; g.fillRect(x, y, w, h); draw();
  g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(x + w * .15, y); g.lineTo(x + w * .35, y); g.lineTo(x + w * .05, y + h); g.lineTo(x - w * .15, y + h); g.fill(); g.restore(); }
function kitchen() { bg('#fff1c9', '#ffd98a'); g.fillStyle = '#f5b86a'; g.fillRect(0, 1350, W, 600); g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(80, 1100, 420, 260, 20); g.fill(); g.stroke();
  g.fillStyle = '#3a3a44'; for (const x of [170, 330]) { g.beginPath(); g.ellipse(x, 1120, 60, 14, 0, 0, TAU); g.fill(); } }
function classroom() { bg('#e9e2ff', '#c9bff7'); g.fillStyle = '#2f5a46'; g.strokeStyle = '#7a5a3a'; g.lineWidth = 14; g.beginPath(); g.roundRect(140, 360, 800, 300, 12); g.fill(); g.stroke(); }
function street() { bg('#d9f6e8', '#a6e3c7'); g.fillStyle = '#cfd6de'; g.fillRect(0, 1500, W, 420); g.fillStyle = '#b8c0c8'; for (let x = -40; x < W; x += 160) g.fillRect(x, 1500, 80, 420);
  for (const [x, h, c] of [[60, 520, '#f7c6a5'], [300, 700, '#b9d7f2'], [600, 600, '#f4e3a1'], [860, 760, '#d4c1f0']]) { g.fillStyle = c; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.rect(x, 1500 - h, 220, h); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.7)'; for (let wy = 1500 - h + 40; wy < 1440; wy += 110) for (let wx = x + 30; wx < x + 200; wx += 80) g.fillRect(wx, wy, 44, 60); } }
// ---------------------------------------------------------------- the roulette of diseases
const DIS = ['АЛЛЕРГИЯ', 'МИГРЕНЬ', 'НАРКОЛЕПСИЯ', 'АНГИНА', 'ПРОЗОПАГНОЗИЯ', 'ЛУНАТИЗМ', 'АСТМА', 'ГАСТРИТ'];
function roulette(t, stopAt, spin, title) {
  T(title, 540, 330, 66, INK, 1); const cw = 440, k = DIS.indexOf('ПРОЗОПАГНОЗИЯ');
  const pos = stopAt == null ? t * 9 : (() => { const u = clamp(t / stopAt, 0, 1); return k + 16 - 16 * (1 - eo(u)) ** 2.2 * 1 - 16 * (1 - (1 - eo(u)) ** 2.2) + 16 * eo(u) * 0; })();
  const p = stopAt == null ? pos : lerp(k + 16, k + 16 + 0, 0) - 16 * (1 - eo(clamp(t / stopAt, 0, 1)));
  for (let i = -3; i <= 3; i++) { const idx = Math.round(p) + i, frac = p - Math.round(p), x = 540 + (i - frac) * cw * .82, d = Math.abs(i - frac), sc = 1 - Math.min(.35, d * .18), name = DIS[((idx % DIS.length) + DIS.length) % DIS.length];
    g.save(); g.translate(x, 820); g.scale(sc, sc); g.globalAlpha = 1 - Math.min(.7, d * .3); if (spin) g.filter = 'blur(6px)';
    g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.roundRect(-cw / 2 + 20, -230, cw - 40, 460, 34); g.fill(); g.stroke();
    g.fillStyle = ['#ffe1e1', '#e1f0ff', '#e8ffe1', '#fff5d6'][((idx % 4) + 4) % 4]; g.beginPath(); g.roundRect(-cw / 2 + 50, -200, cw - 100, 300, 24); g.fill();
    g.font = '900 120px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText(['🤧', '🤕', '😴', '🤒', '🫥', '🌙', '😮‍💨', '🤢'][((idx % 8) + 8) % 8], 0, -50);
    g.font = '900 38px Inter'; let fs = 38; while (g.measureText(name).width > cw - 90) { fs -= 2; g.font = `900 ${fs}px Inter`; } g.fillText(name, 0, 160); g.restore(); }
  if (stopAt != null && t > stopAt) { const a = app(t, stopAt, .15); g.save(); g.globalAlpha = a; g.strokeStyle = RED; g.lineWidth = 14; g.beginPath(); g.roundRect(540 - cw / 2 + 4, 574, cw - 8, 492, 40); g.stroke(); g.restore(); chip('ПРОЗОПАГНОЗИЯ', 540, 1160, 64, RED, '#fff', a); } }
// ---------------------------------------------------------------- the shots
function shot(t) {
  const s = shotAt(t), lt = t - b0(s), D = b1(s) - b0(s), u = clamp(lt / D, 0, 1), V = id => VO.find(v => v.id === id).t, WT = (id, i) => V(id) + (WORDS[id]?.[i]?.s ?? 0);
  switch (s) {
    case 'roulette': bg('#fde7f0', '#f6c9dc'); roulette(lt, WT('v1', 3) - b0(s) + .1, false, 'КАКАЯ БОЛЕЗНЬ СЕГОДНЯ?');
      if (t > WT('v1', 5)) { const a = app(t, WT('v1', 5)); faceless(540, 1880, .5, 'scramble', t, LOOKS.arman, { k: a }); chip('НЕ УЗНАЁТ ЛИЦА', 540, 1330, 46, INK, '#fff', a); } break;
    case 'mirror': bathroom(t); dayBar('07:00', .1); mirror(300, 420, 480, 640, () => faceless(540, 1560, .95, lt > 1.2 ? 'scramble' : 'blank', t, LOOKS.arman, { k: clamp((lt - 1.2) / 1.5, 0, 1) }));
      glitch(280, 400, 520, 680, clamp((lt - 1.2) / .6, 0, 1) * (.6 + .4 * Math.sin(t * 9)), t); hero(540, 1820, .62, 'worry', { t, look: 0, lookY: -.3 }); chip('ЭТО КТО?', 820, 470, 44, RED, '#fff', app(t, b0(s) + 1.6), .08); break;
    case 'mirror2': bathroom(t); dayBar('07:02', .12); mirror(140, 380, 800, 1050, () => faceless(540, 2350, 2.0, 'scramble', t, LOOKS.arman, { k: .7 + .3 * Math.sin(t * 2) }));
      glitch(120, 360, 840, 1090, .7 + .3 * Math.sin(t * 7), t); chip('ЭТО Я?', 540, 1560, 60, INK, '#fff', app(t, b0(s) + .6)); break;
    case 'kitchen': kitchen(); dayBar('08:10', .2); faceless(330, 1780, .85, 'blank', t, LOOKS.mum); hero(800, 1800, .78, 'worry', { t, look: -.6, flip: true });
      chip('?', 330, 900, 80, RED, '#fff', app(t, WT('v4', 4))); chip('ГОЛОС ✓', 640, 760, 40, '#2fa36b', '#fff', app(t, WT('v4', 6)), -.05); chip('ХАЛАТ ✓', 640, 850, 40, '#2fa36b', '#fff', app(t, WT('v4', 8)), .04);
      chip('МАМА', 330, 1010, 56, INK, '#fff', app(t, WT('v4', 10))); break;
    case 'class': case 'class2': { classroom(); dayBar(s === 'class' ? '09:00' : '13:40', s === 'class' ? .3 : .5); const pack = s === 'class' ? '#e5484d' : '#2fa36b';
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const x = 220 + c * 320, y = 1100 + r * 330, sc = .33, i = r * 3 + c, friend = i === 4;
        if (friend) { g.fillStyle = pack; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(x - 95, y - 250, 60, 110, 14); g.fill(); g.stroke(); }
        faceless(x, y, sc, 'blank', t + i, { ...LOOKS.arman, top: ['#5a7ad8', '#3a8a6a', '#8a4ab8'][i % 3] });
        if (friend && s === 'class') { g.save(); g.strokeStyle = RED; g.lineWidth = 8; g.beginPath(); g.arc(x - 65, y - 195, 80, 0, TAU); g.stroke(); g.restore(); } }
      if (s === 'class') chip('ДРУГ = КРАСНЫЙ РЮКЗАК', 540, 720, 46, RED, '#fff', app(t, WT('v5', 11)));
      else { chip('НОВЫЙ РЮКЗАК', 540, 720, 46, '#2fa36b', '#fff', app(t, WT('v6', 3))); if (t > WT('v6', 7)) { const a = app(t, WT('v6', 7), .12); g.save(); g.translate(540, 1420); g.rotate(-.12); g.scale(2 - a, 2 - a); g.globalAlpha = a; g.strokeStyle = RED; g.lineWidth = 12; g.strokeRect(-330, -80, 660, 160); T('ДРУГА НЕТ', 0, 4, 100, RED); g.restore(); } }
      break; }
    case 'street': street(); dayBar('16:20', .62); { const wave = Math.sin(t * 9) * .3; faceless(330, 1760, .8, 'blank', t, LOOKS.man3, { pose: { arms: [[-.12, -.05], [2.6 + wave, .5]] } }); }
      hero(800, 1780, .78, 'worry', { t, look: -.6, flip: true }); chip('ПОМАХАТЬ?', 780, 820, 44, '#2fa36b', '#fff', app(t, WT('v7', 6)), -.05); chip('А ВДРУГ ЧУЖОЙ?', 780, 920, 44, RED, '#fff', app(t, WT('v7', 9)), .05); chip('А ТЫ БЫ ПОМАХАЛ? 👇', 540, 470, 48, '#ffd23f', INK, app(t, WT('v7', 9) + .4)); break;
    case 'fact': bg('#fff0f3', '#ffd1dc'); T('ПРИМЕРНО', 540, 420, 60, INK, app(t, b0(s))); T('2 ИЗ 100', 540, 540, 150, RED, app(t, b0(s) + .2));
      for (let i = 0; i < 100; i++) { const c = i % 10, r = Math.floor(i / 10), x = 230 + c * 69, y = 760 + r * 69, hot = i === 34 || i === 77, a = app(t, b0(s) + .4 + i * .01, .1);
        g.save(); g.globalAlpha = a; g.fillStyle = hot ? RED : '#c9b8c0'; g.beginPath(); g.arc(x, y - 14, 14, 0, TAU); g.fill(); g.beginPath(); g.roundRect(x - 16, y + 2, 32, 26, 10); g.fill(); g.restore(); }
      chip('МНОГИЕ НЕ ЗНАЮТ', 540, 1560, 50, INK, '#fff', app(t, WT('v8', 9))); break;
    case 'brain': bg('#efe6ff', '#d5c4ff'); { const k = .5 + .5 * Math.sin(lt * 1.4); faceless(540, 2050, 1.55, 'scramble', t, LOOKS.arman, { k: .4 + .6 * clamp(lt / 1.5, 0, 1) }); glitch(0, 500, W, 1100, .5 + .3 * Math.sin(t * 6), t); }
      chip('ГЛАЗА', 230, 520, 44, INK, '#fff', app(t, WT('v9', 8)), -.08); chip('НОС', 540, 470, 44, INK, '#fff', app(t, WT('v9', 9)), .05); chip('РОТ', 850, 520, 44, INK, '#fff', app(t, WT('v9', 11)), -.04);
      chip('ПАЗЛ БЕЗ КАРТИНКИ', 540, 300, 52, RED, '#fff', app(t, WT('v9', 13))); break;
    case 'treat': bg('#e2f7ee', '#b7ead3'); { const a0 = app(t, b0(s) + .1); g.save(); g.globalAlpha = a0; g.translate(540, 520); g.rotate(-.3); g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.roundRect(-150, -60, 300, 120, 60); g.fill(); g.stroke(); g.restore();
        g.save(); g.globalAlpha = a0; g.strokeStyle = RED; g.lineWidth = 16; g.beginPath(); g.moveTo(380, 380); g.lineTo(700, 660); g.stroke(); g.restore(); T('ТАБЛЕТКИ НЕТ', 540, 760, 70, RED, a0);
        [['ГОЛОС', '🗣️', 5], ['ПОХОДКА', '🚶', 9], ['ПРИЧЁСКА', '💇', 11]].forEach(([l, e, wi], i) => { const a = app(t, WT('v10', wi)), y = 1000 + i * 230; g.save(); g.globalAlpha = a; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(200, y - 90, 680, 180, 40); g.fill(); g.restore();
          T(e, 330, y, 100, INK, a, 400); T(l, 600, y, 64, INK, a); T('✓', 800, y, 80, '#2fa36b', a); }); } break;
    case 'night': bathroom(t, 1); dayBar('22:00', .95); mirror(300, 420, 480, 640, () => faceless(540, 1560, .95, 'blank', t, LOOKS.arman));
      { const wave = Math.sin(t * 7) * .3; hero(540, 1820, .62, 'smirk', { t, lookY: -.3, pose: { arms: [[-.12, -.05], [2.5 + wave, .5]] } }); } chip('ПРИВЕТ, НЕЗНАКОМЕЦ', 540, 330, 50, INK, '#fff', app(t, WT('v11', 8))); break;
    case 'next': bg('#fde7f0', '#f6c9dc'); roulette(lt, null, true, 'ЧТО ДАЛЬШЕ?'); chip('ПИШИ В КОММЕНТАРИЯХ 👇', 540, 1250, 54, INK, '#fff', app(t, b0(s) + .3)); break;
  }
}
// ---------------------------------------------------------------- captions: three words at a time, the current one red
function captions(t) {
  const v = VO.slice().reverse().find(v => t >= v.t - .05); if (!v || t > v.t + (DURS[v.id] ?? 2) + .2) return; const ws = WORDS[v.id] || []; if (!ws.length) return;
  const rel = t - v.t; let k = 0; ws.forEach((w, i) => { if (rel >= w.s - .03) k = i; }); const g0 = Math.floor(k / 3) * 3, grp = ws.slice(g0, g0 + 3);
  g.save(); g.font = '900 64px Inter'; g.textBaseline = 'middle'; const sp = 18, wd = grp.map(w => g.measureText(w.w.toUpperCase().replace(/[«»]/g, '')).width), tot = wd.reduce((a, b) => a + b, 0) + sp * (grp.length - 1);
  const sc = Math.min(1, 940 / tot); g.translate(540, 1690); g.scale(sc, sc); g.fillStyle = INK; g.beginPath(); g.roundRect(-tot / 2 - 26, -54, tot + 52, 108, 26); g.fill();
  let x = -tot / 2; grp.forEach((w, j) => { g.fillStyle = g0 + j === k ? '#ffd23f' : '#fff'; g.textAlign = 'left'; g.fillText(w.w.toUpperCase().replace(/[«»]/g, ''), x, 4); x += wd[j] + sp; }); g.restore(); }
function render(t) {
  t = clamp(t, 0, DUR - .01); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const s = shotAt(t), lt = t - b0(s), sl = lt < .2 && s !== 'roulette' ? (1 - eo(lt / .2)) * 120 : 0; g.save(); g.translate(sl, 0); shot(t); g.restore();
  if (lt < .1 && s !== 'roulette') { g.fillStyle = `rgba(255,255,255,${.5 * (1 - lt / .1)})`; g.fillRect(0, 0, W, H); }
  captions(t);
}
const EV = []; for (const v of VO) EV.push({ t: +v.t.toFixed(3), type: 'vo', id: v.id });
for (const [, s] of BEATS) EV.push({ t: +b0(s).toFixed(3), type: 'whoosh' });
EV.push({ t: 0, type: 'spin', d: +((VO[0].t + (WORDS.v1?.[3]?.s ?? 1.6)) + .1).toFixed(3) }, { t: +(b0('next')).toFixed(3), type: 'spin', d: 2.8 });
EV.push({ t: +(VO.find(v => v.id === 'v6').t + (WORDS.v6?.[7]?.s ?? 2.5)).toFixed(3), type: 'stamp' });
for (const s of ['mirror', 'mirror2', 'brain']) EV.push({ t: +(b0(s) + (s === 'mirror' ? 1.2 : .1)).toFixed(3), type: 'glitch', d: s === 'mirror' ? 2.2 : 3.0 });
await document.fonts.load('900 64px Inter');
window.render = render; window.DUR = DUR; window.EV = EV;
window.SUBS_CUES = VO.map(v => ({ t0: v.t, t1: v.t + (DURS[v.id] ?? 2), text: v.text }));
render(+(QS.get('t') ?? 8)); window.READY = true;
