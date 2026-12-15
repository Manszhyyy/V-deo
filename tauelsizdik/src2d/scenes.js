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
const HERO = {
  khan: { skin: '#d8a47e', hair: '#1a1214', hairStyle: 'short', top: '#8a1e22', pants: '#2a1a1a', shoe: '#2a1a14', eye: '#2a1a10', brow: '#1a1214', age: 1 },
  batyr: { skin: '#c8946e', hair: '#1a1214', hairStyle: 'short', top: '#5a6470', pants: '#2a2a30', shoe: '#2a1a14', eye: '#2a1a10', brow: '#1a1214', age: 1 },
  alash: { skin: '#e0b08c', hair: '#1a1416', hairStyle: 'short', top: '#2a2a32', topStyle: 'cardigan', under: '#f2efe8', pants: '#22222a', shoe: '#1a1a1e', eye: '#2a1a10', brow: '#1a1416', age: 1 },
  young: { skin: '#e2b48e', hair: '#141016', hairStyle: 'swept', top: '#3a3430', topStyle: 'cardigan', under: '#c8c0b0', pants: '#22222a', shoe: '#1a1a1e', eye: '#2a1a10', brow: '#141016' },
};
const FACES = {}; const faceLoads = ['bokeikhan', 'baitursynuly', 'dulatuly', 'ryskulbekov', 'kerey', 'zhanibek', 'bogenbay', 'kabanbay', 'raiymbek'].map(n => new Promise(r => { const im = new Image(); im.onload = () => { FACES[n] = im; r(); }; im.onerror = r; im.src = 'faces/' + n + '.jpg'; }));
function bust(q, x, y, s, o) {   // (x, y) = head centre
  const fy = y + (o.pose?.sit ? 652 : 822) * s, L = HERO[o.kind]; person(q, x, fy, s, { look: { ...L, ...(o.look || {}) }, flip: o.flip, pose: o.pose || { arms: [[-.1, -.05], [.1, .05]], turn: o.turn ?? .12 }, face: { e: o.e || 'determined', look: o.lk ?? .2 }, noShadow: true });
  const S = v => v * s; q.save(); q.translate(x, y); q.lineJoin = 'round'; q.lineCap = 'round'; q.strokeStyle = OL; q.lineWidth = S(7);
  const ph = o.photo && FACES[o.photo];
  if (ph) { q.save(); q.beginPath(); q.ellipse(0, S(22), S(140), S(175), 0, 0, TAU); q.clip(); q.drawImage(ph, S(-140), S(-153), S(280), S(350)); q.restore();   // the real face
    q.beginPath(); q.ellipse(0, S(22), S(140), S(175), 0, 0, TAU); q.lineWidth = S(7); q.stroke(); }
  if (o.beard && !ph) { q.fillStyle = o.beardCol || '#2a1e1a'; q.beginPath(); q.moveTo(S(-118), S(40)); q.quadraticCurveTo(S(-100), S(o.beard === 'long' ? 260 : 190), 0, S(o.beard === 'long' ? 290 : 205)); q.quadraticCurveTo(S(100), S(o.beard === 'long' ? 260 : 190), S(118), S(40));
    q.quadraticCurveTo(S(60), S(130), 0, S(128)); q.quadraticCurveTo(S(-60), S(130), S(-118), S(40)); q.fill(); q.stroke(); }
  if (o.mous && !ph) { q.fillStyle = o.beardCol || '#2a1e1a'; for (const sd of [-1, 1]) { q.beginPath(); q.moveTo(S(sd * 4), S(88)); q.quadraticCurveTo(S(sd * 40), S(70), S(sd * 72), S(104)); q.quadraticCurveTo(S(sd * 38), S(96), S(sd * 4), S(102)); q.closePath(); q.fill(); q.lineWidth = S(4); q.stroke(); } q.lineWidth = S(7); }
  if (o.glasses && !ph) { q.lineWidth = S(6); q.strokeStyle = '#1a1416'; for (const sd of [-1, 1]) { q.beginPath(); q.arc(S(sd * 52 + 14), S(18), S(36), 0, TAU); q.stroke(); } q.beginPath(); q.moveTo(S(-2), S(14)); q.lineTo(S(30), S(14)); q.stroke(); q.lineWidth = S(7); }
  if (o.hat === 'khan') {   // a tall khan's hat: fur band, red crown with gold lines, owl feathers (үкі) on top
    q.fillStyle = '#b02a2a'; q.beginPath(); q.moveTo(S(-130), S(-120)); q.quadraticCurveTo(S(-140), S(-330), 0, S(-380)); q.quadraticCurveTo(S(140), S(-330), S(130), S(-120)); q.closePath(); q.fill(); q.stroke();
    q.strokeStyle = GOLD; q.lineWidth = S(6); for (const k of [-.5, 0, .5]) { q.beginPath(); q.moveTo(S(k * 220), S(-140)); q.quadraticCurveTo(S(k * 120), S(-300), 0, S(-372)); q.stroke(); } q.strokeStyle = OL; q.lineWidth = S(7);
    q.fillStyle = '#7a5a3a'; q.beginPath(); q.roundRect(S(-178), S(-200), S(356), S(100), S(46)); q.fill(); q.stroke(); q.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 9; i++) { q.beginPath(); q.ellipse(S(-150 + i * 37), S(-158), S(10), S(26), 0, 0, TAU); q.fill(); }
    for (const [dx, a] of [[-14, -.35], [0, 0], [14, .35]]) { q.save(); q.translate(S(dx), S(-372)); q.rotate(a); q.fillStyle = '#f2eee6'; q.beginPath(); q.ellipse(0, S(-50), S(16), S(54), 0, 0, TAU); q.fill(); q.lineWidth = S(4); q.stroke(); q.restore(); } }
  if (o.hat === 'dulyga') {   // a pointed steel helmet with a chainmail neck guard
    q.fillStyle = '#7a8494'; if (!ph) for (const sd of [-1, 1]) { q.beginPath(); q.moveTo(S(sd * 150), S(-110)); q.quadraticCurveTo(S(sd * 190), S(60), S(sd * 150), S(170)); q.lineTo(S(sd * 105), S(150)); q.lineTo(S(sd * 120), S(-80)); q.closePath(); q.fill(); q.stroke(); }
    q.fillStyle = '#a8b2c0'; q.beginPath(); q.moveTo(S(-172), S(-90)); q.quadraticCurveTo(S(-170), S(-300), 0, S(-400)); q.quadraticCurveTo(S(170), S(-300), S(172), S(-90)); q.closePath(); q.fill(); q.stroke();
    q.fillStyle = 'rgba(255,255,255,.35)'; q.beginPath(); q.ellipse(S(-70), S(-230), S(26), S(70), -.4, 0, TAU); q.fill();
    q.fillStyle = GOLD; q.beginPath(); q.roundRect(S(-176), S(-130), S(352), S(46), S(14)); q.fill(); q.stroke(); if (!ph) { q.fillStyle = '#8a96a6'; q.beginPath(); q.roundRect(S(-10), S(-120), S(20), S(150), S(8)); q.fill(); q.stroke(); } }
  if (o.hat === 'cap') { q.fillStyle = '#1e1e26'; q.beginPath(); q.ellipse(0, S(-150), S(165), S(70), 0, Math.PI, TAU); q.fill(); q.stroke(); q.beginPath(); q.roundRect(S(-170), S(-160), S(340), S(26), S(12)); q.fill(); q.stroke(); }
  if (o.tie) { q.fillStyle = '#6a1e2a'; q.beginPath(); q.moveTo(S(-16), S(250)); q.lineTo(S(16), S(250)); q.lineTo(S(22), S(420)); q.lineTo(0, S(450)); q.lineTo(S(-22), S(420)); q.closePath(); q.fill(); q.stroke(); }
  q.restore(); }
function figure(x, gy, s, o, a) {   // a hero in the scene: cartoon body, the real face on the head, a small name tag
  if (a <= 0) return; screen(); g.save(); g.globalAlpha = Math.min(1, a * 1.4); g.translate(0, (1 - eo(Math.min(1, a))) * 90); const hy = gy - (o.pose?.sit ? 652 : 822) * s;
  PL.glow(g, x, hy + 200 * s, 420 * s, o.glow || 'rgba(255,210,150,.35)'); bust(g, x, hy, s, o);
  g.font = '800 30px Rubik'; const nm = o.name + (o.sub ? ' ' + o.sub : ''), w = g.measureText(nm).width + 34, ty = hy + 250 * s;
  rr(x - w / 2, ty, w, 50, 25); g.fillStyle = 'rgba(16,12,8,.85)'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#c99a3a'; g.stroke();
  g.fillStyle = '#ffe9a8'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(nm, x, ty + 26); g.restore(); }
function medal(cx, cy, R, o, a, name, sub) {   // a gold round frame with a portrait and a name plate
  if (a <= 0) return; screen(); g.save(); g.globalAlpha = Math.min(1, a * 1.3); const k = .7 + .3 * eo(a); g.translate(cx, cy + (1 - a) * 40); g.scale(k, k);
  g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 40; g.beginPath(); g.arc(0, 0, R + 14, 0, TAU); g.fillStyle = '#c99a3a'; g.fill(); g.shadowColor = 'transparent';
  g.lineWidth = 4; g.strokeStyle = '#ffe9a8'; g.beginPath(); g.arc(0, 0, R + 7, 0, TAU); g.stroke();
  g.save(); g.beginPath(); g.arc(0, 0, R, 0, TAU); g.clip(); const bg = g.createRadialGradient(0, -R * .3, 0, 0, 0, R * 1.2); bg.addColorStop(0, o.bg0 || '#f4e2bc'); bg.addColorStop(1, o.bg1 || '#b8905a'); g.fillStyle = bg; g.fillRect(-R, -R, 2 * R, 2 * R);
  { const tall = o.hat === 'khan' || o.hat === 'dulyga'; bust(g, 0, tall ? R * .36 : R * .02, tall ? R / 285 : R / 250, o); } g.restore();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = `900 ${Math.round(R * .24)}px Rubik`; const w = Math.max(g.measureText(name).width + 40, R * 1.6);
  rr(-w / 2, R + 22, w, sub ? R * .62 : R * .38, 16); g.fillStyle = 'rgba(16,12,8,.9)'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#c99a3a'; g.stroke();
  g.fillStyle = '#ffe9a8'; g.fillText(name, 0, R + 22 + R * .19); if (sub) { g.font = `700 ${Math.round(R * .17)}px Rubik`; g.fillStyle = '#e8dcc8'; g.fillText(sub, 0, R + 22 + R * .45); } g.restore(); }
function medals(list, t0, dt) { const n = list.length, R = n === 3 ? 128 : n === 2 ? 150 : 165, xs = n === 3 ? [180, 470, 760] : n === 2 ? [290, 650] : [470];
  list.forEach((m, i) => medal(xs[i], 760, R, m, eo(seg(dt, t0 + i * .25, t0 + i * .25 + .45)), m.name, m.sub)); }
// ---------------------------------------------------------------- the shots
function shot(t) {
  const s0 = shotAt(t), s = s0.split('_')[0], G0 = b0(s), G1 = BEATS.filter(([, n]) => n.split('_')[0] === s).reduce((m, [, n]) => Math.max(m, b1(n)), 0), dt = t - G0, D = G1 - G0, u = clamp(dt / D, 0, 1), O = [];
  const kit = (c0, c1, morning) => { cam(K(u, c0[0], c1[0]), K(u, c0[1], c1[1]), K(u, c0[2], c1[2]), t, .3); PL.kitchen(g);
    if (morning) { g.save(); g.beginPath(); g.rect(120, 300, 360, 420); g.clip(); const sk = g.createLinearGradient(0, 300, 0, 720); sk.addColorStop(0, '#8fd0ff'); sk.addColorStop(1, '#ffe2b0'); g.fillStyle = sk; g.fillRect(120, 300, 360, 420);
      g.fillStyle = '#fff6d0'; g.beginPath(); g.arc(380, 420, 50, 0, TAU); g.fill(); g.fillStyle = '#c8d4e4'; for (let i = 0; i < 4; i++) g.fillRect(130 + i * 90, 560 - hash(i) * 120, 70, 300); g.restore(); g.fillStyle = '#f0ece0'; g.fillRect(292, 290, 14, 440); PL.glow(g, 300, 520, 500, 'rgba(255,230,170,.35)'); } };
  switch (s) {
    case 'yard': { screen(); g.fillStyle = '#0b1232'; g.fillRect(0, 0, W, H); cam(K(u, 740, 770), 700, K(u, 1.18, 1.24), t, .4); PL.yard(g);
      const tf1 = talking(t, 'f1'), tf2 = talking(t, 'f2'), ta = talking(t, 'a0');
      person(g, 520, 1500, .95, { look: LOOKS.kid2, pose: { arms: tf1 ? [[-.1, -.1], [.5, -1.9 + Math.sin(t * 7) * .2]] : [[-.1, -.1], [.3, -1.5]], turn: .35 }, face: { e: tf1 ? 'smirk' : 'happy', look: .5 } });
      person(g, 1010, 1500, .95, { look: LOOKS.kid3, flip: true, pose: { arms: tf2 ? [[-.2, -.4], [.7, -1.2]] : [[-.15, -.05], [.15, .05]], turn: .3 }, face: { e: tf2 ? 'happy' : 'smirk', look: -.6 } });
      person(g, 770, 1520, 1.0, { pose: { arms: ta ? [[-.4, -.6], [.4, -1.6]] : [[-.1, -.2], [.4, -1.6]], turn: -.15 }, face: { e: 'happy', look: tf1 ? -.6 : tf2 ? .6 : 0 } });
      grade('rgba(30,50,120,.3)', .5); snowfall(t, 50, .7);
      O.push(() => { topText('ОН ЗАБЫЛ,', 'КТО ОН', 1);
        for (const [id, x, tl] of [['f1', 330, 1], ['a0', 540, 1], ['f2', 700, -1]]) { const v = VO.find(v => v.id === id), a = eo(seg(t, v.t - .05, v.t + .2)) * (1 - ss(seg(t, v.t + (DURS[id] ?? 1.5) + .02, v.t + (DURS[id] ?? 1.5) + .16))); sayB(TEXT[id], '', x, 480, a, tl, .8); } }); break; }
    case 'home': { kit([1000, 1060, 1.2], [960, 1050, 1.24]);
      apa(g, 760, 1560, 1.0, { pose: { sit: true, thighK: .22, arms: [[-.22, 1.5], [.22, -1.5]], armsFront: [1, 1], turn: .3 }, face: { e: dt > .9 ? 'happy' : 'neutral', look: .6 } }); PL.kitchenTable(g); apa(g, 760, 1560, 1.0, { armsOnly: true, pose: { sit: true, thighK: .22, arms: [[-.22, 1.5], [.22, -1.5]], armsFront: [1, 1], turn: .3 } });
      const x = K(clamp(dt / 1.2, 0, 1), 1560, 1200); person(g, x, 1560, 1.0, { flip: true, pose: { ...walk(t * 7, dt < 1.2 ? 1 : 0), turn: .3 }, face: { e: 'happy', look: -.6 } }); grade('rgba(255,170,90,.18)', .45);
      O.push(() => sayB(TEXT.h1, '', 700, 470, eo(seg(t, VO.find(v => v.id === 'h1').t - .05, VO.find(v => v.id === 'h1').t + .2)), -1)); break; }
    case 'ask': { kit([900, 1060, 1.22], [900, 1040, 1.28]); const tk = talking(t, 'g1');
      person(g, 1180, 1560, 1.0, { flip: true, pose: { arms: [[-.1, -.1], [.1, .1]], turn: .3 }, face: { e: 'neutral', look: -.8 } });
      apa(g, 760, 1560, 1.0, { pose: { sit: true, thighK: .22, legs: [[-1.45, 1.5], [-1.4, 1.45]], arms: [[-.22, 1.5], [.5, -1.2 + (tk ? Math.sin(t * 6) * .15 : 0)]], armsFront: [1, 1], turn: .3, headTilt: -.06 }, face: { e: 'happy' } });
      PL.kitchenTable(g); apa(g, 760, 1560, 1.0, { armsOnly: true, pose: { sit: true, thighK: .22, arms: [[-.22, 1.5], [.5, -1.2 + (tk ? Math.sin(t * 6) * .15 : 0)]], armsFront: [1, 1], turn: .3 } });
      grade('rgba(255,170,90,.18)', .45); O.push(() => sayB('Балам, ертең қандай мереке?', '(Сынок, какой завтра праздник?)', 520, 470, eo(seg(dt, .1, .4)), 1)); break; }
    case 'shame': { cam(K(u, 1150, 1170), K(u, 760, 740), K(u, 2.0, 2.25), t, .25); PL.kitchen(g);
      apa(g, 760, 1560, 1.0, { pose: { sit: true, thighK: .22, arms: [[-.22, 1.5], [.22, -1.5]], armsFront: [1, 1], turn: .3 }, face: { e: 'neutral' } });
      person(g, 1180, 1560, 1.0, { flip: true, pose: { arms: [[-.05, -.1], [.05, .1]], headTilt: .12, turn: .3 }, face: { e: dt < 1 ? 'shock' : 'sad', look: -.5, lookY: .6 } }); grade('rgba(40,50,120,.25)', .6); break; }
    case 'night': room(t, { e: 'worry', look: .4, lookY: .6 }, [560, 1000, 1.25], [450, 900, 1.5], u, { grade: 'rgba(20,40,120,.4)', glow: 'rgba(255,210,140,.45)' }); break;
    case 'h1465': { skyGrad([[0, '#2a1a40'], [.45, '#e8784a'], [.62, '#ffc070'], [.63, '#5a3a2a'], [1, '#2a1a14']]); glowAt(640, 1180, 520, 'rgba(255,200,120,.55)');
      g.fillStyle = '#ffe0a0'; g.beginPath(); g.arc(640, 1190, 120, 0, TAU); g.fill(); hills(1220, '#4a2a22', 40, .004, t * 10); hills(1290, '#2a1812', 30, .006, t * 30);
      sil(q => { const off = -300 + dt * 110; for (const [x, y, sc, ph, fl] of [[off + 80, 1560, .62, 0, 1], [off + 380, 1600, .7, 1.3, 0], [off + 700, 1530, .55, 2.1, 0], [off - 220, 1620, .74, .7, 1]]) rider(q, x, y, sc, t * 6 + ph, { spear: 1, flag: fl });
        yurt(q, 900 - dt * 20, 1300, .5); yurt(q, 1040 - dt * 20, 1300, .36); }, '#120a08');
      oldFilm(t); O.push(() => { const fa = k => eo(seg(dt, 1.2 + k * .3, 1.8 + k * .3)); figure(320, 1640, .78, { kind: 'khan', hat: 'khan', photo: 'kerey', name: 'Керей хан', pose: { arms: [[-.1, -.1], [.25, -.4]], turn: .2 } }, fa(0)); figure(690, 1640, .78, { kind: 'khan', hat: 'khan', photo: 'zhanibek', look: { top: '#1e3a6a' }, name: 'Жәнібек хан', pose: { arms: [[-.25, .4], [.1, .1]], turn: -.2 } }, fa(1)); plate('1465', 'Қазақ хандығы', eo(seg(dt, .05, .5))); }); break; }
    case 'h1723': { const dawn = ss(seg(t, WT('v5', 10) - .2, WT('v5', 10) + 1.0));
      skyGrad([[0, '#1a0608'], [.5, '#8a1a14'], [.66, '#d84a2a'], [.67, '#2a0e0a'], [1, '#120606']]); g.save(); g.globalAlpha = dawn; skyGrad([[0, '#20184a'], [.5, '#d86a3a'], [.66, '#ffc070'], [.67, '#3a1e14'], [1, '#1a0e0a']]); g.restore();
      for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(40,10,10,.35)'; g.beginPath(); g.ellipse((i * 260 + t * 40) % 1400 - 160, 700 + hash(i) * 300, 260, 90, 0, 0, TAU); g.fill(); }   // smoke
      hills(1300, '#1e0a08', 50, .005);
      sil(q => { if (dawn < .5) { for (let i = 0; i < 7; i++) person(q, 1100 - ((dt * 90 + i * 170) % 1300), 1560 + hash(i) * 60, .5 + hash(i + 2) * .15, { pose: { lean: -.25, ...walk(t * 5 + i, 1) }, flip: true, noShadow: true }); }
        else { const k = eo(clamp((dawn - .5) * 2, 0, 1)); for (const [x, sc] of [[150, .6], [330, .7], [540, .82], [760, .7], [940, .6]]) batyr(q, x, 1640 + (1 - k) * 200, sc, { flag: x === 540, t }); } }, '#0a0404');
      oldFilm(t, .12); O.push(() => { plate('1723', 'Ақтабан шұбырынды', eo(seg(dt, .05, .5)), '#ff8a5a'); const tb = WT('v5', 10) - b0('h1723'), fa = k => eo(seg(dt, tb + .2 + k * .25, tb + .8 + k * .25)); [['bogenbay', 'Бөгенбай', 200], ['kabanbay', 'Қабанбай', 470], ['raiymbek', 'Райымбек', 740]].forEach(([ph, nm, x], k) => figure(x, 1560, .64, { kind: 'batyr', hat: 'dulyga', photo: ph, name: nm, glow: 'rgba(255,170,110,.4)', pose: { arms: [[-.15, -.1], [.15, .1]], turn: (k - 1) * .2 } }, fa(k))); }); break; }
    case 'h1917': { cam(540, 960, K(u, 1.0, 1.08), t, .2);
      skyGrad([[0, '#2a1e14'], [1, '#4a3424']]); g.fillStyle = '#3a2a1c'; g.fillRect(120, 380, 380, 520); g.fillStyle = '#1a2440'; g.fillRect(140, 400, 340, 480); g.fillStyle = '#e8d8b0'; g.beginPath(); g.arc(400, 480, 30, 0, TAU); g.fill();
      g.fillStyle = '#5a4030'; g.fillRect(-100, 1330, 1300, 40); g.fillStyle = '#3a2818'; g.fillRect(-100, 1370, 1300, 700); PL.glow(g, 640, 1180, 600, 'rgba(255,190,110,.55)');

      g.save(); g.translate(560, 1300); g.rotate(-.05); g.fillStyle = '#f0e2c0'; g.fillRect(-150, -40, 300, 50); g.fillStyle = '#2a1a10'; g.font = '900 34px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('АЛАШ', 0, -14); g.restore();
      g.fillStyle = '#c8a060'; g.fillRect(740, 1240, 30, 90); g.fillStyle = '#ffe0a0'; g.beginPath(); g.ellipse(755, 1230, 24, 34, 0, 0, TAU); g.fill(); PL.glow(g, 755, 1230, 160, 'rgba(255,220,140,.6)');   // oil lamp
      screen(); oldFilm(t, .3); vignette(.6); O.push(() => { plate('1917', 'Алаш-Орда', eo(seg(dt, .05, .5))); const fa = k => eo(seg(dt, .9 + k * .3, 1.5 + k * .3)); figure(250, 1560, .8, { kind: 'alash', tie: 1, photo: 'baitursynuly', name: 'Ахмет', sub: 'Байтұрсынұлы', pose: { sit: true, arms: [[-.2, 1.4], [.2, -1.4]], armsFront: [1, 1], turn: .3 } }, fa(1)); figure(830, 1560, .8, { kind: 'alash', tie: 1, photo: 'dulatuly', flip: true, name: 'Міржақып', sub: 'Дулатұлы', pose: { sit: true, arms: [[-.2, 1.4], [.4, -1.6]], armsFront: [1, 1], turn: .3 } }, fa(2)); figure(540, 1620, .82, { kind: 'alash', tie: 1, photo: 'bokeikhan', name: 'Әлихан', sub: 'Бөкейхан', pose: { arms: [[-.1, .1], [.5, -1.9]], turn: 0 } }, fa(0)); }); break; }
    case 'h1986': { skyGrad([[0, '#050814'], [.6, '#1a2448'], [.61, '#c8d0e0'], [1, '#8a94b0']]);
      for (const x of [150, 540, 930]) { g.fillStyle = '#0a0c18'; g.fillRect(x - 8, 700, 16, 460); glowAt(x, 700, 220, 'rgba(255,220,160,.55)'); g.fillStyle = '#ffe8c0'; g.beginPath(); g.arc(x, 700, 18, 0, TAU); g.fill(); }
      g.fillStyle = '#141a30'; g.fillRect(260, 820, 560, 340); g.fillStyle = '#1e2644'; for (let i = 0; i < 6; i++) g.fillRect(300 + i * 90, 860, 50, 260);   // a building at the end of the square
      sil(q => { for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const x = -40 + i * 140 + (r % 2) * 70 + hash(i * 3 + r) * 30, sc = .42 + r * .14 + hash(i + r * 9) * .05; person(q, x, 1280 + r * 170, sc, { look: { hairStyle: hash(i + r) > .5 ? 'long' : 'short', fem: hash(i + r) > .5 }, pose: { arms: i % 4 === 1 && r === 1 ? [[-.1, 0], [.6, -2.4]] : [[-.1, -.05], [.1, .05]], headTilt: 0 }, noShadow: true }); } }, '#06070e');
      snowfall(t, 90, .85); O.push(() => { plate('1986', 'Желтоқсан', eo(seg(dt, .05, .5)), '#bfe4ff'); figure(470, 1700, .72, { kind: 'young', photo: 'ryskulbekov', name: 'Қайрат', sub: 'Рысқұлбеков', glow: 'rgba(190,220,255,.35)', pose: { arms: [[-.1, -.05], [.1, .05]], turn: 0 } }, eo(seg(dt, .9, 1.5))); }); break; }
    case 'h1991': { const rise = eo(clamp(dt / 2.4, 0, 1)); skyGrad([[0, '#0a3a70'], [.5, '#3a8ad0'], [.72, '#ffd890'], [.73, '#c8a060'], [1, '#6a5030']]); glowAt(540, 1380, 700, 'rgba(255,220,140,.6)');
      g.fillStyle = '#fff1c0'; g.beginPath(); g.arc(540, 1390, 150, 0, TAU); g.fill(); hills(1400, '#7a6040', 30, .004); hills(1480, '#4a3a24', 24, .007);
      g.fillStyle = '#e8e8f0'; g.fillRect(250, 640, 16, 1000); g.fillStyle = GOLD; g.beginPath(); g.arc(258, 630, 18, 0, TAU); g.fill();
      flag(266, 660 + (1 - rise) * 700, 640, t);
      O.push(() => { plate('16.12.1991', 'Тәуелсіздік', eo(seg(dt, .3, .8)), '#fff');
        const b = eo(seg(dt, 2.8, 3.3)); if (b > 0) { g.save(); g.globalAlpha = b; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 120px Rubik'; g.lineWidth = 14; g.lineJoin = 'round'; g.strokeStyle = 'rgba(0,40,80,.8)'; g.strokeText('35 ЖЫЛ', 470, 1180); g.fillStyle = GOLD; g.fillText('35 ЖЫЛ', 470, 1180); g.restore(); } }); break; }
    case 'morning': { kit([1000, 1080, 1.15], [880, 1060, 1.25], true);
      apa(g, 760, 1560, 1.0, { pose: { sit: true, thighK: .22, arms: [[-.22, 1.5], [.22, -1.5]], armsFront: [1, 1], turn: .3 }, face: { e: 'neutral', look: .2 } }); PL.kitchenTable(g); apa(g, 760, 1560, 1.0, { armsOnly: true, pose: { sit: true, thighK: .22, arms: [[-.22, 1.5], [.22, -1.5]], armsFront: [1, 1], turn: .3 } });
      const x = K(clamp(dt / 1.4, 0, 1), 1500, 1200); person(g, x, 1560, 1.0, { flip: true, pose: { ...walk(t * 7, dt < 1.4 ? 1 : 0), turn: .3 }, face: { e: 'determined', look: -.6 } }); grade('rgba(255,200,120,.15)', .4); break; }
    case 'say': { kit([980, 1000, 1.45], [960, 980, 1.55], true);
      apa(g, 760, 1560, 1.0, { pose: { sit: true, thighK: .22, arms: [[-.22, 1.5], [.22, -1.5]], armsFront: [1, 1], turn: .3 }, face: { e: dt > 1.4 ? 'cry' : 'shock', look: .4 } }); PL.kitchenTable(g);
      person(g, 1180, 1560, 1.0, { flip: true, pose: { arms: [[-.1, -.1], [.1, .1]], turn: .3, headTilt: -.04 }, face: { e: 'happy', look: -.6 } }); grade('rgba(255,200,120,.15)', .4);
      O.push(() => sayB('Тәуелсіздік күні құтты болсын, әже!', '(С Днём Независимости, бабушка!)', 470, 520, eo(seg(dt, .1, .4)), 1)); break; }
    case 'hug': { kit([900, 1020, 1.5], [880, 1000, 1.62], true); const HP = { arms: [[.7, .6], [.45, .7]], armsFront: [1, 1], lean: .1, headTilt: .22, turn: .1 };
      person(g, 960, 1560, 1.0, { flip: true, pose: HP, face: { e: 'happy' } });
      apa(g, 760, 1560, 1.0, { pose: { sit: true, thighK: .22, arms: [[-.22, 1.5], [.6, -2.0]], armsFront: [1, 1], turn: .3, headTilt: .14 }, face: { e: 'happy' } }); PL.kitchenTable(g);
      person(g, 960, 1560, 1.0, { flip: true, armsOnly: true, pose: HP }); grade('rgba(255,190,110,.2)', .45); glowAt(800, 800, 500, 'rgba(255,210,150,.25)'); break; }
    case 'end': { skyGrad([[0, '#062a4a'], [1, '#0a5a80']]); glowAt(540, 700, 700, 'rgba(0,175,202,.4)'); flag(220, 360, 500, t, eo(seg(dt, 0, .4)));
      O.push(() => { const a = eo(seg(dt, .2, .6)), b = eo(seg(dt, WT('v11', 4) - b0(s) - .1, WT('v11', 4) - b0(s) + .3)); g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
        g.globalAlpha = a; g.font = '900 64px Rubik'; g.fillStyle = '#fff'; g.fillText('А ТЫ ЗНАЕШЬ', 470, 780); g.font = '900 86px Rubik'; g.fillStyle = GOLD; g.fillText('СВОЮ ИСТОРИЮ?', 470, 880);
        g.globalAlpha = b; g.font = '800 50px Rubik'; g.fillStyle = '#fff'; g.fillText('Напиши, откуда твой род 👇', 470, 1010);
        g.globalAlpha = a * .85; g.font = '800 40px Rubik'; g.fillStyle = '#bfe8f2'; g.fillText('Тәуелсіздік күні құтты болсын!', 470, 1120); g.restore(); }); break; }
    default: { screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  }
  return O;
}
// ---------------------------------------------------------------- captions: 2 words, heavy; key words yellow; Kazakh lines are in the bubbles, no captions
const CAPY = .735, NOCAP = new Set(['g1', 'a1', 'f1', 'a0', 'f2', 'h1']);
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
  ev.push({ t: 0, type: 'sting' }); for (const id of ['f1', 'a0', 'f2']) ev.push({ t: VO.find(v => v.id === id).t - .05, type: 'pop' }); ev.push({ t: at('home', .1), type: 'pop' });
  ev.push({ t: at('ask', .1), type: 'pop' }); ev.push({ t: at('shame', .1), type: 'hit' });
  for (const s of ['h1465', 'h1723', 'h1917', 'h1986', 'h1991']) ev.push({ t: at(s, .05), type: 'hit' });
  ev.push({ t: at('say', .1), type: 'pop' }); ev.push({ t: at('h1991', 2.8), type: 'ding' });
  return ev;
}
function events() {
  const ev = epEvents();
  VO.forEach(v => ev.push({ t: v.t, type: 'vo', id: v.id }));
  for (const [k, v] of Object.entries(BT)) ev.push({ t: v.t0, type: 'cue', name: k });
  return ev.sort((a, b) => a.t - b.t);
}
await Promise.all(faceLoads); await document.fonts.load('900 96px Rubik'); await document.fonts.load('700 40px Rubik');
window.render = render; window.DUR = DUR; window.EV = events();
window.SUBS_CUES = VO.map(v => { const [a, b] = span(v); return { t0: a, t1: b, text: v.text }; });
render(+(QS.get('t') ?? 5)); window.READY = true;
