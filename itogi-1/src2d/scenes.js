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
