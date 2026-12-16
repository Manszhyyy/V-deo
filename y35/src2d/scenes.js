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
// ---------------------------------------------------------------- «35 жыл»: the year counter, the growing city, the event cards
const EVT = { 1991: ['Тәуелсіздік', 'Независимость', 'flag'], 1992: ['Көк ту · БҰҰ', 'Флаг, герб и ООН', 'flag'], 1993: ['Теңге', 'Своя валюта', 'coin'], 1995: ['Ата Заң', 'Конституция', 'book'],
  1997: ['Жаңа елорда', 'Новая столица', 'pin'], 1998: ['Астана', 'Город получил имя', 'pin'], 2000: ['Олимпиада: 3 алтын', 'Сидней: 3 золота', 'medal'], 2002: ['Бәйтерек', 'Монумент «Байтерек»', 'tower'],
  2006: ['Әнұран', 'Гимн «Менің Қазақстаным»', 'note'], 2010: ['ЕҚЫҰ төрағасы', 'Председатель ОБСЕ', 'globe'], 2011: ['Азия ойындары', 'Зимние Азиатские игры', 'torch'],
  2014: ['Ұлттық музей', 'Национальный музей', 'museum'], 2017: ['ЭКСПО-2017', 'Выставка в Астане', 'sphere'], 2022: ['Бас мешіт', 'Главная мечеть Астаны', 'dome'],
  2024: ['Көшпенділер ойындары', 'Игры кочевников', 'horse'], 2026: ['35 жыл', '35 лет независимости', 'flag'] };
function icon(kind, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = '#1a2a3a'; g.lineWidth = 6;
  const C = (c) => { g.fillStyle = c; };
  if (kind === 'flag') { C('#e8e8f0'); g.fillRect(-70, -60, 8, 130); g.drawImage(FC, -62, -60, 130, 65); }
  if (kind === 'coin') { C(GOLD); g.beginPath(); g.arc(0, 0, 58, 0, TAU); g.fill(); g.stroke(); C('#8a5a10'); g.font = '900 64px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('₸', 0, 4); }
  if (kind === 'book') { C('#1e5a8a'); rr(-50, -62, 100, 124, 10); g.fill(); g.stroke(); C(GOLD); g.beginPath(); g.arc(0, -8, 22, 0, TAU); g.fill(); g.fillRect(-30, 30, 60, 6); }
  if (kind === 'pin') { C('#e84a3a'); g.beginPath(); g.arc(0, -20, 40, Math.PI, 0); g.lineTo(0, 60); g.closePath(); g.fill(); g.stroke(); C('#fff'); g.beginPath(); g.arc(0, -20, 15, 0, TAU); g.fill(); }
  if (kind === 'medal') { for (const dx of [-46, 0, 46]) { C('#c83a3a'); g.fillRect(dx - 10, -60, 20, 40); C(GOLD); g.beginPath(); g.arc(dx, 0, 24, 0, TAU); g.fill(); g.stroke(); } }
  if (kind === 'tower') { C('#e8e8f0'); g.beginPath(); g.moveTo(-14, 70); g.lineTo(-6, -20); g.lineTo(6, -20); g.lineTo(14, 70); g.closePath(); g.fill(); g.stroke(); C(GOLD); g.beginPath(); g.arc(0, -40, 26, 0, TAU); g.fill(); g.stroke(); }
  if (kind === 'note') { C('#1a2a3a'); g.beginPath(); g.ellipse(-24, 40, 20, 14, -.4, 0, TAU); g.fill(); g.beginPath(); g.ellipse(30, 30, 20, 14, -.4, 0, TAU); g.fill(); g.lineWidth = 8; g.beginPath(); g.moveTo(-6, 36); g.lineTo(-6, -50); g.lineTo(48, -60); g.lineTo(48, 26); g.stroke(); }
  if (kind === 'globe') { C('#3a8ad0'); g.beginPath(); g.arc(0, 0, 58, 0, TAU); g.fill(); g.stroke(); g.lineWidth = 4; g.beginPath(); g.ellipse(0, 0, 26, 58, 0, 0, TAU); g.moveTo(-58, 0); g.lineTo(58, 0); g.stroke(); }
  if (kind === 'torch') { C('#c8a050'); g.beginPath(); g.moveTo(-14, -10); g.lineTo(14, -10); g.lineTo(6, 70); g.lineTo(-6, 70); g.closePath(); g.fill(); g.stroke(); C('#ff8a2a'); g.beginPath(); g.moveTo(0, -70 + Math.sin(t * 12) * 6); g.quadraticCurveTo(30, -30, 0, -12); g.quadraticCurveTo(-30, -30, 0, -70 + Math.sin(t * 12) * 6); g.fill(); }
  if (kind === 'museum') { C('#3a7ab8'); g.beginPath(); g.arc(0, -20, 40, Math.PI, 0); g.fill(); g.stroke(); C('#e8e8f0'); g.fillRect(-60, -20, 120, 70); g.strokeRect(-60, -20, 120, 70); C('#1a2a3a'); for (const dx of [-36, -12, 12, 36]) g.fillRect(dx - 4, -10, 8, 50); }
  if (kind === 'sphere') { const gr = g.createRadialGradient(-18, -18, 4, 0, 0, 60); gr.addColorStop(0, '#d8f0ff'); gr.addColorStop(1, '#3a7ab8'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 58, 0, TAU); g.fill(); g.stroke(); }
  if (kind === 'dome') { C('#e8e8f0'); g.fillRect(-56, 0, 112, 50); g.strokeRect(-56, 0, 112, 50); C('#2a8ad0'); g.beginPath(); g.arc(0, 0, 40, Math.PI, 0); g.fill(); g.stroke(); C('#e8e8f0'); for (const dx of [-70, 70]) { g.fillRect(dx - 6, -60, 12, 110); g.strokeRect(dx - 6, -60, 12, 110); } }
  if (kind === 'horse') { horse(g, 0, 60, .26, t * 8, 1); }
  g.restore(); }
// the city: buildings appear year by year; landmarks in their years
function city(y, k) {   // y = year index 0..35 (fractional), k = 0..1 growth of the last one
  const B = []; for (let i = 0; i < 26; i++) B.push({ x: 60 + hash(i * 3.1) * 960, w: 60 + hash(i + 7) * 70, h: 160 + hash(i + 11) * 340, at: 3 + i * 1.2, c: ['#9ab4d0', '#b8c8d8', '#7a96b8', '#c8d4e0'][i % 4] });
  B.sort((a, b) => b.h - a.h);
  for (const b of B) { const g0 = clamp((y - b.at) / .6, 0, 1); if (g0 <= 0) continue; const h = b.h * eo(g0); g.fillStyle = b.c; g.fillRect(b.x, 1320 - h, b.w, h); g.fillStyle = 'rgba(255,255,255,.35)'; for (let wy = 1320 - h + 16; wy < 1300; wy += 34) for (let wx = b.x + 10; wx < b.x + b.w - 14; wx += 22) g.fillRect(wx, wy, 10, 16); }
  const lm = (yr, fn) => { const g0 = clamp((y - (yr - 1991)) / .6, 0, 1); if (g0 > 0) { g.save(); g.translate(0, (1 - eo(g0)) * 300); fn(); g.restore(); } };
  lm(2002, () => { g.fillStyle = '#f2f2f6'; g.beginPath(); g.moveTo(520, 1320); g.lineTo(536, 860); g.lineTo(556, 860); g.lineTo(572, 1320); g.closePath(); g.fill(); g.fillStyle = GOLD; g.beginPath(); g.arc(546, 820, 46, 0, TAU); g.fill(); glowAt(546, 820, 120, 'rgba(255,210,90,.5)'); });
  lm(2014, () => { g.fillStyle = '#3a7ab8'; g.beginPath(); g.arc(250, 1180, 70, Math.PI, 0); g.fill(); g.fillStyle = '#e8eef4'; g.fillRect(150, 1180, 200, 140); });
  lm(2017, () => { const gr = g.createRadialGradient(780, 1090, 10, 800, 1110, 110); gr.addColorStop(0, '#e8f6ff'); gr.addColorStop(1, '#3a7ab8'); g.fillStyle = gr; g.beginPath(); g.arc(800, 1110, 100, 0, TAU); g.fill(); g.fillStyle = '#8aa0b8'; g.fillRect(760, 1200, 80, 120); });
  lm(2022, () => { g.fillStyle = '#eef2f6'; g.fillRect(900, 1230, 160, 90); g.fillStyle = '#2a8ad0'; g.beginPath(); g.arc(980, 1230, 56, Math.PI, 0); g.fill(); g.fillStyle = '#eef2f6'; for (const x of [895, 1060]) g.fillRect(x - 8, 1080, 16, 240); });
}
function card(yr, a) { if (a <= 0 || !EVT[yr]) return; const [kz, ru, ic] = EVT[yr]; screen(); g.save(); g.globalAlpha = Math.min(1, a * 1.6); const k = .82 + .18 * eo(Math.min(1, a)); g.translate(470, 640); g.scale(k, k);
  g.font = '900 54px Rubik'; const w = Math.max(560, g.measureText(kz).width + 220); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 40; rr(-w / 2, -95, w, 190, 34); g.fillStyle = 'rgba(255,255,255,.96)'; g.fill(); g.shadowColor = 'transparent';
  g.lineWidth = 4; g.strokeStyle = SKY; g.stroke(); icon(ic, -w / 2 + 95, 0, .95, 0); g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#0a2a4a'; g.fillText(kz, -w / 2 + 180, -20); g.font = '700 32px Rubik'; g.fillStyle = '#5a6a7a'; g.fillText(ru, -w / 2 + 182, 34); g.restore(); }

// ---------------------------------------------------------------- the shots
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), O = [];
  const T0 = b0('years'), yf = clamp(t - T0, 0, 35.999), yi = Math.floor(yf), yr = 1991 + yi, ph = yf - yi;
  const day = clamp(yf / 30, 0, 1), mix = (a, b2) => { const A = parseInt(a.slice(1), 16), B2 = parseInt(b2.slice(1), 16); const c = i => Math.round(((A >> i) & 255) * (1 - day) + ((B2 >> i) & 255) * day); return `rgb(${c(16)},${c(8)},${c(0)})`; };
  skyGrad([[0, mix('#1a1040', '#1a6ac0')], [.5, mix('#c86a5a', '#7ac0ee')], [.66, mix('#ffc890', '#e8f4ff')], [.67, '#8a9a60'], [1, '#4a6a34']]);
  glowAt(540, 1240, 700, `rgba(255,220,150,${.5 - day * .3})`); city(s === 'intro' ? 0 : s === 'end' ? 36 : yf, ph);
  hills(1330, '#6a8a40', 16, .006); g.fillStyle = '#5a7a34'; g.fillRect(0, 1330, W, 600);
  const rise = s === 'intro' ? 0 : eo(clamp((t - T0) / 1.2, 0, 1)); g.fillStyle = '#eef0f4'; g.fillRect(150, 700, 14, 800); g.fillStyle = GOLD; g.beginPath(); g.arc(157, 692, 14, 0, TAU); g.fill(); flag(164, 720 + (1 - rise) * 600, 380, t, clamp(rise * 4, 0, 1));
  if (s === 'intro') O.push(() => { const a = eo(seg(dt, 0, .3)); g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    for (const [tx, y, sz, col] of [['35 ЖЫЛ', 520, 190, GOLD], ['35 СЕКУНДТА', 700, 110, '#fff']]) { g.font = `900 ${sz}px Rubik`; g.lineWidth = 18; g.strokeStyle = 'rgba(0,20,50,.85)'; g.strokeText(tx, 470, y); g.fillStyle = col; g.fillText(tx, 470, y); } g.restore(); });
  if (s === 'years') O.push(() => { const bump = 1 + .12 * Math.max(0, 1 - ph * 5); g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.translate(470, 300); g.scale(bump, bump);
      g.font = '900 210px Rubik'; g.lineWidth = 20; g.strokeStyle = 'rgba(0,20,50,.85)'; g.strokeText(String(yr), 0, 0); g.fillStyle = EVT[yr] ? GOLD : '#fff'; g.fillText(String(yr), 0, 0); g.restore();
      const bar = (yf + ph * 0) / 35; rr(170, 440, 600, 14, 7); g.fillStyle = 'rgba(255,255,255,.3)'; g.fill(); rr(170, 440, 600 * clamp(yf / 35, 0, 1), 14, 7); g.fillStyle = GOLD; g.fill();
      const last = EVT[yr] ? yr : null; if (last) card(last, ph < .85 ? eo(Math.min(1, ph / .18)) : 1 - (ph - .85) / .15); });
  if (s === 'end') O.push(() => { g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; const a = eo(seg(dt, 0, .4));
    g.globalAlpha = a; g.font = '900 230px Rubik'; g.lineWidth = 22; g.strokeStyle = 'rgba(0,20,50,.85)'; g.strokeText('35', 470, 420); g.fillStyle = GOLD; g.fillText('35', 470, 420);
    g.font = '900 76px Rubik'; g.lineWidth = 14; g.strokeText('ЖЫЛ', 470, 560); g.fillStyle = '#fff'; g.fillText('ЖЫЛ', 470, 560);
    g.globalAlpha = eo(seg(dt, .3, .8)); for (const [tx, y, col] of [['Тәуелсіздік күні', 1500, '#fff'], ['құтты болсын!', 1600, GOLD]]) { g.font = '900 84px Rubik'; g.lineWidth = 16; g.strokeText(tx, 470, y); g.fillStyle = col; g.fillText(tx, 470, y); } g.restore(); });
  return O;
}
// ---------------------------------------------------------------- captions: 2 words, heavy; key words yellow; Kazakh lines are in the bubbles, no captions
const CAPY = .735, NOCAP = new Set(['v2']);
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
  const ev = [], T0 = b0('years'); ev.push({ t: 0, type: 'hit' });
  for (let i = 0; i <= 35; i++) ev.push({ t: T0 + i, type: EVT[1991 + i] ? 'hit' : 'pop' });
  ev.push({ t: b0('end'), type: 'ding' });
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
window.SUBS_CUES = VO.filter(v => v.text).map(v => { const [a, b] = span(v); return { t0: a, t1: b, text: v.text }; });
render(+(QS.get('t') ?? 5)); window.READY = true;
