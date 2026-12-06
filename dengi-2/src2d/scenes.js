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
function faceShape(p, x, y, s) { p.save(); p.translate(x, y); p.scale(s * 1.7, s * 1.7); head(p, 0, 0, LOOKS.arman, { e: 'neutral' }); p.restore(); }   // the passport photo (shown pixelated)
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
function armanBed(q, face, o = {}) {
  person(q, 330, 1430, 1, { pose: { sit: true, thighK: .22, legs: [[-.06, .06], [.06, -.06]], arms: o.arms || [[-.08, -.85], [-.55, -2.1]], armsFront: [1, 1], headTilt: o.tilt ?? .12, turn: o.turn ?? -.3 }, face, holdPhone: o.noPhone ? undefined : 1, screen: { lit: 1, rot: -.4, col: o.scr } });
  if (!o.noPhone) PL.glow(q, 330, 760, 280, o.glow || 'rgba(140,200,255,.38)');
}
function room(t, face, c0, c1, u, o = {}) {   // c0/c1 = [x, y, k] camera start/end
  cam(K(u, c0[0], c1[0]), K(u, c0[1], c1[1]), K(u, c0[2], c1[2]), t, o.sh ?? .4); PL.bedroom(g, { lamp: o.lamp ?? .8 }); armanBed(g, face, o);
  if (o.fg !== false) { const x = K(u, c0[0], c1[0]); screen(); g.save(); g.globalAlpha = .9; g.fillStyle = '#0c0a14'; g.beginPath(); g.ellipse(980 + (600 - x) * 1.2, 1900, 260, 180, 0, 0, 7); g.fill(); g.restore(); }   // a dark out-of-focus edge of the desk in front: parallax
  grade('rgba(30,50,120,.35)', .55);
}
const CHAT = {
  offer: [[.3, { text: 'Привет 👋' }], [2.1, { text: 'Есть лёгкая работа.\nКурьер.' }], [3.6, { text: 'От 50 000 ₸ в день 💸' }]],
  curator: [[.2, { me: 1, text: 'Здравствуйте, я по работе' }], [1.3, { text: 'Привет. Имена нам не нужны.' }], [2.4, { text: 'Делай, что скажу —\nи будешь при деньгах.' }]],
};
const SNAP = {};
function snapCanvas(name, w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d'); fn(q, w, h); SNAP[name] = c; return c; }
const selfieMsg = (x, y, w, h) => { if (SNAP.selfie) g.drawImage(SNAP.selfie, x, y, w, h); };

// the selfie: a 1080×1440 frame (scaled into w×h) — me on the bed, worried, holding the passport next to my face
function selfie(q, x0, y0, w, h, t = 0) {
  q.save(); q.beginPath(); q.rect(x0, y0, w, h); q.clip(); q.translate(x0, y0); q.scale(w / 1080, h / 1440);
  if (!SNAP.roomSoft) snapCanvas('roomSoft', 270, 360, (c) => { setCam(c, 520, 900, .25 * 1.0, 270, 360); PL.bedroom(c, { lamp: 1 }); });
  q.drawImage(SNAP.roomSoft, -40, -40, 1160, 1520); q.fillStyle = 'rgba(20,30,70,.25)'; q.fillRect(0, 0, 1080, 1440);
  const br = Math.sin(t * 1.3) * 6; person(q, 640, 2500 + br, 2.3, { pose: { arms: [[-1.2, 3.98], [.25, .1]], armsFront: [1, 0], headTilt: -.04 }, face: { e: 'worry' },
    holdItem: { hand: 0, under: true, draw: (c, pt) => passportPage(c, pt[0] + 8, pt[1] - 52, 150, -.06, 1) } });
  q.fillStyle = 'rgba(160,200,255,.12)'; q.fillRect(0, 0, 1080, 1440); q.restore();
}

// ---------------------------------------------------------------- classmates
const KIDS_BACK = [[260, 'kid4', 'happy', .3], [640, 'kid5', 'smirk', -.2], [1030, 'kid1', 'happy', .2], [1400, 'kid2', 'neutral', -.3]];
const KIDS_FRONT = [[250, 'kid3', 'happy', .4], [1180, 'kid1', 'smirk', -.4], [1500, 'kid2', 'happy', -.2]];
const SIT_LEGS = [[-.06, .06], [.06, -.06]], TK = .22;
function pupil(q, x, gy, s, look, e, turn, phone, t) {
  PL.chairBack(q, x, gy, s); const sway = Math.sin(t * 1.3 + x) * .04;
  person(q, x, gy, s, { look: LOOKS[look], pose: { sit: true, thighK: TK, legs: SIT_LEGS, arms: phone ? [[-.25, 2.45], [.3, -2.6]] : [[-.25, 2.45], [.25, -2.45]], armsFront: [1, 1], turn, headTilt: sway }, face: { e, look: turn * 2 }, holdPhone: phone ? 1 : undefined, screen: { lit: 1, rot: .2, col: '#ffe2f0' } });
  PL.schoolDesk(q, x, gy, s);
}
function classScene(q, t, armanFace = 'sad') {
  PL.classroom(q);
  for (const [x, lk, e, tn] of KIDS_BACK) pupil(q, x, 1300, .74, lk, e, tn, true, t);
  pupil(q, KIDS_FRONT[0][0], 1640, .95, KIDS_FRONT[0][1], KIDS_FRONT[0][2], KIDS_FRONT[0][3], true, t);
  PL.chairBack(q, 720, 1640, .95); person(q, 720, 1640, .95, { pose: { sit: true, thighK: TK, legs: SIT_LEGS, arms: [[-.25, 2.45], [.25, -2.45]], armsFront: [1, 1], headTilt: -.06 }, face: { e: armanFace, lookY: 1, look: -.3 } }); PL.schoolDesk(q, 720, 1640, .95);
  for (const [x, lk, e, tn] of KIDS_FRONT.slice(1)) pupil(q, x, 1640, .95, lk, e, tn, true, t);
}

// ---------------------------------------------------------------- episode 2 props
function simCard(q, x, y, s, rot = 0, part = 0) {   // part: 0 whole, 1 left half, 2 right half
  q.save(); q.translate(x, y); q.rotate(rot); q.scale(s, s); q.beginPath();
  if (part === 0) { q.moveTo(-50, -66); q.lineTo(26, -66); q.lineTo(50, -42); q.lineTo(50, 66); q.lineTo(-50, 66); q.closePath(); }
  else if (part === 1) { q.moveTo(-50, -66); q.lineTo(-2, -66); q.lineTo(6, -30); q.lineTo(-6, 0); q.lineTo(8, 30); q.lineTo(-2, 66); q.lineTo(-50, 66); q.closePath(); }
  else { q.moveTo(-2, -66); q.lineTo(26, -66); q.lineTo(50, -42); q.lineTo(50, 66); q.lineTo(-2, 66); q.lineTo(8, 30); q.lineTo(-6, 0); q.lineTo(6, -30); q.closePath(); }
  q.fillStyle = '#f2f2f6'; q.fill(); q.lineWidth = 6; q.strokeStyle = '#2a1c22'; q.stroke(); q.save(); q.clip();
  q.beginPath(); q.roundRect(-30, -20, 60, 56, 8); q.fillStyle = '#e8c04a'; q.fill(); q.lineWidth = 4; q.stroke(); q.beginPath(); q.moveTo(-30, 8); q.lineTo(30, 8); q.moveTo(0, -20); q.lineTo(0, 36); q.stroke(); q.restore(); q.restore(); }
function callScreen(t, name, sub, kind) { const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#2a1a22'); bg.addColorStop(1, '#0c080c'); g.fillStyle = bg; g.fillRect(0, 0, W, H); statusBar('02:13');
  const p = (t * 1.2) % 1; g.strokeStyle = `rgba(255,255,255,${.35 * (1 - p)})`; g.lineWidth = 6; g.beginPath(); g.arc(W / 2, 520, 130 + p * 90, 0, TAU); g.stroke();
  avatar(W / 2, 520, 130, kind); ui(name, W / 2, 760, 64, '#fff', 600, 'center'); ui(sub, W / 2, 840, 38, 'rgba(255,255,255,.7)', 500, 'center');
  g.fillStyle = '#e8443c'; g.beginPath(); g.arc(W / 2, H - 330, 92, 0, TAU); g.fill(); g.save(); g.translate(W / 2, H - 330); g.rotate(2.35); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-40, -14, 80, 28, 14); g.fill(); g.restore(); }
function profile(dt, blocked) {   // the Куратор's contact page with «Заблокировать»
  g.fillStyle = '#0d141c'; g.fillRect(0, 0, W, H); g.fillStyle = '#17212b'; g.fillRect(0, 0, W, 760); statusBar('00:12');
  avatar(W / 2, 360, 150, 'cat'); ui('Куратор', W / 2, 590, 64, '#fff', 600, 'center'); ui(blocked ? 'заблокирован' : 'был(а) недавно', W / 2, 660, 36, blocked ? '#ff6a6a' : '#7d8fa3', 500, 'center');
  ['Отправить сообщение', 'Без звука', 'Очистить историю'].forEach((s, i) => { rrf(40, 820 + i * 130, W - 80, 110, 24, '#17212b'); ui(s, 90, 875 + i * 130, 40, '#6ab3f3', 500); });
  const press = ss(seg(dt, .5, .65)) * (1 - ss(seg(dt, .75, .95))); rrf(40, 1240, W - 80, 120, 24, blocked ? '#3a1a1e' : `rgba(${Math.round(23 + 120 * press)},33,43,1)`);
  ui(blocked ? '✓  Пользователь заблокирован' : 'Заблокировать', blocked ? 90 : W / 2, 1300, 44, '#ff5a5a', 700, blocked ? 'left' : 'center'); }
function carWindow(t, down, o = {}) {   // close-up of the black car's rear door: the tinted glass slides down, the Куратор inside
  screen(); g.fillStyle = '#0b1232'; g.fillRect(0, 0, W, H); soft(c => { PL.yard(c, {}); }, 900, 1150, 1.3);
  const body = g.createLinearGradient(0, 250, 0, H); body.addColorStop(0, '#2a2e3a'); body.addColorStop(.25, '#171a22'); body.addColorStop(1, '#0c0d12');
  g.fillStyle = body; g.beginPath(); g.moveTo(-40, 330); g.quadraticCurveTo(540, 250, 1120, 330); g.lineTo(1120, H + 40); g.lineTo(-40, H + 40); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(200,215,255,.35)'; g.lineWidth = 6; g.beginPath(); g.moveTo(-40, 336); g.quadraticCurveTo(540, 256, 1120, 336); g.stroke();   // roof edge highlight
  const win = () => { g.beginPath(); g.moveTo(250, 400); g.lineTo(900, 400); g.quadraticCurveTo(960, 400, 990, 470); g.lineTo(1040, 1240); g.lineTo(60, 1240); g.lineTo(150, 500); g.quadraticCurveTo(170, 400, 250, 400); g.closePath(); };
  g.save(); win(); g.clip();
  const ig = g.createLinearGradient(0, 400, 0, 1240); ig.addColorStop(0, '#343a4c'); ig.addColorStop(1, '#151820'); g.fillStyle = ig; g.fillRect(0, 380, W, 880);
  g.fillStyle = '#262a36'; g.beginPath(); g.roundRect(600, 520, 330, 900, 50); g.fill(); g.fillStyle = '#1e222c'; g.beginPath(); g.roundRect(640, 470, 250, 110, 30); g.fill();   // seat + headrest
  PL.glow(g, 380, 560, 600, 'rgba(255,200,140,.22)');   // the street lamp through the far window
  person(g, 520, 2200, 2.05, { look: LOOKS.curator, pose: { sit: true, thighK: .2, arms: [[-.2, .3], o.phone ? [.45, -2.55] : [.2, -.3]], armsFront: [0, 1], headTilt: Math.sin(t * .8) * .03 + (o.tilt || 0), turn: -.15 }, face: { e: 'smirk', shades: 1 } });
  if (o.phone) { g.save(); g.translate(790, 1040); g.rotate(-.08); rrf(-130, -215, 260, 430, 32, '#0c0c10'); g.save(); rr(-114, -199, 228, 398, 22); g.clip(); if (SNAP.selfie) g.drawImage(SNAP.selfie, -114, -199 + 40, 228, 304); g.restore(); g.restore(); PL.glow(g, 790, 1020, 280, 'rgba(160,200,255,.3)'); }
  const gh = 840 * (1 - down); if (gh > 0) { const gg = g.createLinearGradient(0, 400, W, 400 + gh); gg.addColorStop(0, 'rgba(8,10,16,.96)'); gg.addColorStop(1, 'rgba(22,26,38,.96)'); g.fillStyle = gg; g.fillRect(0, 400, W, gh);
    g.strokeStyle = 'rgba(170,190,240,.16)'; g.lineWidth = 50; g.beginPath(); g.moveTo(300, 400 + gh); g.lineTo(560, 400); g.stroke(); g.lineWidth = 16; g.beginPath(); g.moveTo(450, 400 + gh); g.lineTo(690, 400); g.stroke();
    g.fillStyle = '#4a4f5e'; g.fillRect(0, 400 + gh - 10, W, 10); }
  g.restore(); win(); g.lineWidth = 30; g.strokeStyle = '#0a0b10'; g.stroke(); g.lineWidth = 6; g.strokeStyle = 'rgba(200,215,255,.25)'; g.stroke();
  g.fillStyle = '#0a0b0f'; g.fillRect(-40, 1262, W + 80, 26); g.strokeStyle = 'rgba(200,215,255,.18)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-40, 1300); g.lineTo(W + 40, 1300); g.stroke();
  grade('rgba(30,40,110,.3)', .55); }
const P_GAR = { cx: .2, cz: 0, F: 900, hy: 820, vx: 540, camH: 1.5 };
function garageBack(q) { q.save(); PL.garages(q, P_GAR); q.restore(); }
const THUGS = [['thug1', -1.1], ['thug2', 0], ['thug3', 1.1]];
function armanDown(q, x, y, rot, face, s = .9) { q.save(); q.translate(x, y); q.rotate(-rot); person(q, 0, 0, s, { pose: { arms: [[-.2 - rot * .3, -.2], [.25 + rot * .1, .3]], headTilt: rot * .2, legs: [[.08, 0], [-.1, .12]] }, face, noShadow: true }); q.restore(); }
function streetWalk(t, dt, face, people = true) {   // walking down the night street with a backpack (the camera walks backwards in front of me)
  const P = { cx: -3.0 + Math.sin(dt) * .1, cz: -dt * 1.25, F: 900, hy: 760, vx: 540, camH: 1.6 }, Za = P.cz + 3.3, Xa = -4.4; screen(); PL.street(g, P, t);
  const cs = z => 1.5 * P.F / (z - P.cz) / 270;
  const man = (X, Z, lk, o = {}) => [Z, () => { const p = PL.pj(P, X, .12, Z); if (p) person(g, p[0], p[1], PL.personScale(P, Z), { look: LOOKS[lk], ...o, face: { e: o.e || 'neutral', look: -.5 }, pose: { ...(o.pose || {}) } }); }];
  const items = people ? [man(4.6, 27 - dt * 1.3, 'wom1', { pose: walk(dt * 7, .8) }), man(-5.7, Za + 7, 'man3', { pose: walk(dt * 7.4 + 1.5, .9) }), man(-6.1, 9, 'man1', { holdPhone: 1, screen: { lit: 1 }, pose: { arms: [[-.1, -.1], [-.3, -2.3]], armsFront: [0, 1] } }),
    [Za + 9 - dt * .5, () => { const z = Za + 9 - dt * .5, p = PL.pj(P, -1.5, 0, z); PL.carFront(g, p[0], p[1], cs(z), { lights: 1, beam: 1 }); }]] : [];
  items.push([Za, () => { const p = PL.pj(P, Xa, .12, Za), sc = PL.personScale(P, Za); backpackStraps(g, p, sc, 0); person(g, p[0], p[1], sc, { pose: { ...walk(dt * 7.4, .9) }, face }); backpackStraps(g, p, sc, 1); }]);
  items.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f()); grade('rgba(40,30,110,.35)', .55); }
function backpackStraps(q, p, sc, front) {   // a backpack seen from the front: its top behind the shoulders, the straps over the chest
  q.save(); q.translate(p[0], p[1]); q.scale(sc, sc);
  if (!front) { q.beginPath(); q.roundRect(-130, -790, 260, 200, 50); q.fillStyle = '#5a2a2a'; q.fill(); q.lineWidth = 7; q.strokeStyle = '#1d1519'; q.stroke(); }
  else { q.lineWidth = 22; q.strokeStyle = '#5a2a2a'; for (const sd of [-1, 1]) { q.beginPath(); q.moveTo(sd * 70, -700); q.quadraticCurveTo(sd * 80, -600, sd * 74, -520); q.stroke(); } }
  q.restore(); }

// ---------------------------------------------------------------- the shots (each returns overlay drawers, run in screen space after the picture)
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), D = b1(s) - b0(s), u = clamp(dt / D, 0, 1), O = [];
  switch (s) {
    case 'block': {   // «Вы выбрали А»: I press «Заблокировать» … then snap the SIM card
      if (dt < 3.0) { room(t, { e: 'determined', lookY: 1, look: .4 }, [620, 920, 1.25], [590, 880, 1.38], seg(dt, 0, 3), { lamp: .5 });
        O.push(() => { phoneCard(() => profile(dt - 1.3, dt > 2.1), eo(seg(dt, 1.0, 1.4)));
          tag('СЕРИЯ 2', 'ВЫ ВЫБРАЛИ А', 70, 250, ss(seg(dt, 0, .3)) * (1 - ss(seg(dt, .9, 1.15))), '#ff4a4a');
          if (dt > 2.1) stamp('ЗАБЛОКИРОВАН', 470, 1250, '#ff3b3b', ss(seg(dt, 2.1, 2.4)), 70); }); }
      else { const d = dt - 3.0; soft(c => { PL.bedroom(c, { lamp: .6 }); }, 520, 900, 1.6); grade('rgba(30,50,120,.35)', .6);
        const sn = eo(seg(d, .45, .75)), sh = d < .45 ? Math.sin(t * 50) * 3 * seg(d, .1, .45) : 0;
        O.push(() => { g.save(); g.translate(sh, 0);
          for (const sd of [-1, 1]) { g.save(); g.translate(470 + sd * 230, 960 + 40 * sn); g.rotate(sd * .5 - sd * .25 * sn); g.fillStyle = '#eec3a0'; g.strokeStyle = '#1d1519'; g.lineWidth = 9;
            g.beginPath(); g.ellipse(0, 0, 70, 120, 0, 0, TAU); g.fill(); g.stroke(); g.fillStyle = '#e8b896'; g.beginPath(); g.ellipse(-sd * 10, -60, 40, 34, 0, 0, TAU); g.fill(); g.restore(); }
          if (sn <= 0) simCard(g, 470, 940, 2.6, 0, 0); else { simCard(g, 470 - 30 * sn, 940 + 30 * sn + 300 * ss(seg(d, 1.2, 1.9)), 2.6, -.35 * sn, 1); simCard(g, 470 + 30 * sn, 940 + 30 * sn + 300 * ss(seg(d, 1.25, 1.9)), 2.6, .35 * sn, 2); }
          g.restore(); flash(.5 * (1 - ss(seg(d, .45, .7))) * (d > .45 ? 1 : 0)); }); }
      break; }
    case 'quiet': {   // two quiet days: a new number; from my window the yard is empty
      const k = seg(dt, 0, D); cam(K(k, 1150, 1220), K(k, 1250, 1300), K(k, 1.2, 1.35), t, .25); PL.yard(g, {}); grade('rgba(20,30,90,.35)', .45);
      O.push(() => { winFrame(); curtains(1); const a = ss(seg(dt, .2, .5)) * (1 - ss(seg(dt, 1.3, 1.5))), b = ss(seg(dt, 1.5, 1.8)) * (1 - ss(seg(dt, 2.6, 2.8))), c = ss(seg(dt, 2.8, 3.1));
        bigCard('НОВЫЙ НОМЕР', '', 980, '#3aff8a', a, 90, 540); bigCard('ДЕНЬ 1', 'тихо', 980, '#fff', b, 110, 540); bigCard('ДЕНЬ 2', 'тихо', 980, '#fff', c, 110, 540); });
      break; }
    case 'car': {   // day three: I come out of the entrance — the black car is back
      const k = seg(dt, 0, D); cam(K(k, 900, 980), K(k, 1220, 1260), K(k, 1.15, 1.3), t, .3); PL.yard(g, {}); PL.car(g, 1250, 1460, .9, { exhaust: t * 3 });
      const wk = Math.min(1, dt / 1.5); person(g, lerp(620, 720, wk), lerp(1160, 1300, wk), lerp(.42, .5, wk), { pose: dt < 1.5 ? walk(dt * 7, .8) : { arms: [[-.1, -.1], [.12, .1]] }, face: { e: dt < 1.4 ? 'neutral' : 'scared', look: dt < 1.4 ? 0 : 1.4, lookY: .3 } });
      grade('rgba(20,30,90,.4)', .5); O.push(() => { tag('ДЕНЬ 3', 'УТРО', 70, 250, ss(seg(dt, .1, .4)) * (1 - ss(seg(dt, 1.4, 1.7)))); tint('rgba(120,0,10,A)', .12 * ss(seg(dt, 1.5, 2))); });
      break; }
    case 'window': {   // the tinted window slides down: a man in a hood and dark glasses — the Куратор
      carWindow(t, ss(seg(dt, .3, 2.2)));
      O.push(() => { if (dt > 3.0) tag('ЭТО ОН', 'КУРАТОР', 70, 250, ss(seg(dt, 3.0, 3.3)), '#ff4a4a'); });
      break; }
    case 'threat': {   // «changed the number? funny. we know where you live» — him, then me
      if (dt < 2.3) carWindow(t, 1, { tilt: .04 });
      else { soft(c => { PL.yard(c, {}); PL.car(c, 1250, 1460, .9, {}); }, 1000, 1200, 1.2); person(g, 540, 2500 + Math.sin(t * 2) * 6, 2.1, { pose: { arms: [[-.1, -.1], [.12, .1]] }, face: { e: 'scared', look: .8, lookY: -.2, sweat: 1 } });
        grade('rgba(20,30,90,.35)', .6); O.push(() => tint('rgba(120,0,10,A)', .1 + .05 * Math.sin(t * 7))); }
      break; }
    case 'mum': {   // «tomorrow you work a shift. or mum learns everything» — he shows the selfie with my passport
      carWindow(t, 1, { phone: dt > .6 }); O.push(() => tint('rgba(120,0,0,A)', .14 + .06 * Math.sin(t * 6)));
      break; }
    case 'work': {   // back on the «shift»: the backpack, ten addresses a night
      streetWalk(t, dt, { e: 'tired', look: Math.sin(dt * 2) * .8 });
      O.push(() => { tint('rgba(150,0,0,A)', .05); bigCard(`АДРЕС ${Math.min(5, 1 + Math.floor(seg(dt, 1.4, D - .2) * 5))}/10`, '', 470, '#ffd23a', ss(seg(dt, 1.2, 1.5)), 90); });
      break; }
    case 'three': {   // at the fifth address three guys step out of the dark behind me
      cam(540, 960, K(u, 1.0, 1.15), t, .3); garageBack(g);
      THUGS.forEach(([lk, X], i) => { const Z = lerp(13, 8.5, ss(seg(dt, .2 + i * .1, 2.6))), p = PL.pj(P_GAR, X + .3, 0, Z); if (p) person(g, p[0], p[1], PL.personScale(P_GAR, Z), { look: LOOKS[lk], pose: walk(dt * 5 + i, .6 * (1 - seg(dt, 2.4, 2.7))), face: { e: 'angry' } }); });
      const pa = PL.pj(P_GAR, -1.4, 0, 3.4), sa = PL.personScale(P_GAR, 3.4); backpackStraps(g, pa, sa, 0); person(g, pa[0], pa[1], sa, { pose: { arms: [[-.1, -.1], [.12, .1]], turn: dt > 1.2 ? .4 : 0 }, face: { e: dt < 1.2 ? 'worry' : 'scared', look: dt < 1.2 ? 0 : 1.4, lookY: -.4 } }); backpackStraps(g, pa, sa, 1);
      grade('rgba(40,40,110,.45)', .7);
      break; }
    case 'beat': {   // they knock me down: shakes and red flashes, no gore; I end up in the snow
      const hits = [.15, .8, 1.4, 2.0, 2.6], hk = Math.max(0, ...hits.map(h => dt > h ? 1 - seg(dt, h, h + .25) : 0)), rot = 1.45 * eio(seg(dt, .2, .7));
      cam(540 + Math.sin(t * 60) * 20 * hk, 960 + Math.cos(t * 50) * 20 * hk, 1.05 + .08 * hk, t, .5); soft(c => garageBack(c), 540, 960, 1);
      g.fillStyle = 'rgba(230,236,250,.9)'; g.fillRect(-200, 1580, 1500, 600);
      armanDown(g, 1000, 1690, rot, { e: dt < .6 ? 'shock' : 'cry', hurt: dt > 1.0 ? 1 : 0 }, .85);
      for (const [x, lk, fl] of [[-40, 'thug1', 0], [1130, 'thug2', 1]]) person(g, x, 2150, 1.6, { look: LOOKS[lk], flip: fl, pose: { arms: [[-.2, -.4], [.3, -.8]], lean: .08 }, face: { e: 'angry', look: fl ? -1 : 1, lookY: 1 } });
      grade('rgba(60,30,90,.4)', .75); O.push(() => { tint('rgba(170,0,0,A)', .45 * hk); flash(.35 * hk); });
      break; }
    case 'district': {   // one of them leans over me: «this is our district»
      soft(c => garageBack(c), 540, 900, 1.2);
      for (const [x, lk] of [[180, 'thug1'], [900, 'thug3']]) person(g, x, 1950, 1.15, { look: LOOKS[lk], pose: { arms: [[-.1, -.1], [.12, .1]] }, face: { e: 'angry', lookY: 1.2 } });
      person(g, 540, 2550, 2.2, { look: LOOKS.thug2, pose: { arms: [[-.1, -.1], [.5, -1.4]], armsFront: [0, 1], lean: .12, headTilt: .08 }, face: { e: 'angry', lookY: 1.4 } });
      grade('rgba(60,30,90,.4)', .75); O.push(() => tint('rgba(120,0,0,A)', .12));
      break; }
    case 'took': {   // they took everything — the whole backpack. Me in the snow, close.
      soft(c => garageBack(c), 540, 960, 1); cam(K(u, 420, 400), K(u, 1630, 1610), K(u, 1.8, 2.1), t, .3);
      g.fillStyle = 'rgba(230,236,250,.95)'; g.fillRect(-200, 1580, 1500, 600); armanDown(g, 1000, 1690, 1.45, { e: 'cry', hurt: 1, look: .6 }, .85);
      grade('rgba(60,30,90,.4)', .7); O.push(() => stamp('ВСЁ ЗАБРАЛИ', 470, 330, '#ff3b3b', ss(seg(dt, .5, .8)), 80));
      break; }
    case 'call': {   // 2 a.m., my bed, bruises: the Куратор calls — «lost the goods, so you owe. 200 000»
      room(t, { e: 'cry', hurt: 1, lookY: 1, look: .4 }, [620, 920, 1.3], [590, 870, 1.45], u, { lamp: .3 });
      O.push(() => { phoneCard(() => callScreen(t, 'Куратор', dt < 1.2 ? 'входящий вызов…' : '00:0' + Math.min(9, Math.floor(dt - 1.2)), 'cat'), eo(seg(dt, 0, .4)));
        bigCard('200 000 ₸', 'долг', 1200, '#ff3a3a', ss(seg(dt, 3.6, 4.0)), 130, 470); if (dt > 3.6) tint('rgba(120,0,0,A)', .12); });
      break; }
    case 'free': { soft(c => { PL.yard(c, {}); PL.car(c, 1250, 1460, .9, {}); }, K(u, 1150, 1250), K(u, 1200, 1330), K(u, 1.2, 1.5));
      O.push(() => { tint('rgba(70,0,0,A)', .55); vignette(.8); avatar(470, 560, 130, 'cat'); bigText('БЕСПЛАТНО.', 860, 110, '#ff3a3a', ss(seg(dt, .3, .6)), dt % .7 < .1 ? dt : 0); bigText('ПОКА НЕ СКАЖУ: ХВАТИТ', 990, 52, '#fff', ss(seg(dt, 2.0, 2.3))); });
      break; }
    case 'now': {   // now I work for them for nothing: the street again, the debt barely moves
      streetWalk(t, dt + 2, { e: 'tired', hurt: 1, look: -.3 }, false);
      O.push(() => { const a = ss(seg(dt, .3, .6)); bigCard('ДОЛГ: 200 000 ₸', '', 420, '#ff3a3a', a, 76); if (a > 0) { g.save(); g.globalAlpha = a; rrf(170, 520, 600, 30, 15, 'rgba(255,255,255,.2)'); rrf(170, 520, 600 * .03 * seg(dt, .6, D), 30, 15, '#3aff8a'); ui('отработано: 0%', 470, 590, 36, '#fff', 600, 'center'); g.restore(); } });
      break; }
    default: { screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  }
  return O;
}
let ZOOM = null;

// the choice cards and the selfie, drawn once
function makeSnaps() {
  snapCanvas('selfie', 540, 720, (q) => selfie(q, 0, 0, 540, 720, 0));
  snapCanvas('cardA', 920, 440, (q, w, h) => {   // А: find the ones who beat me — the garages, me with bruises and fists, three figures far off
    const P = { cx: .2, cz: 0, F: 520, hy: 170, vx: 460, camH: 1.5 }; PL.garages(q, P);
    THUGS.forEach(([lk, X]) => { const p = PL.pj(P, X + .4, 0, 12); if (p) person(q, p[0], p[1], PL.personScale(P, 12), { look: LOOKS[lk], face: { e: 'angry' } }); });
    const pa = PL.pj(P, -1.6, 0, 3.6); person(q, pa[0], pa[1], PL.personScale(P, 3.6), { pose: { arms: [[-.35, .2], [.35, -.2]] }, face: { e: 'determined', hurt: 1, look: .6 } }); });
  snapCanvas('cardB', 920, 440, (q, w, h) => {   // Б: keep working off the debt — alone on the night street, the black car behind
    const P = { cx: -4.3, cz: 0, F: 520, hy: 150, vx: 460, camH: 1.6 }; PL.street(q, P, 0);
    const pc = PL.pj(P, -1.6, 0, 12); PL.car(q, pc[0], pc[1], 1.45 * P.F / 12 / 250, { lights: 1 });
    const pa = PL.pj(P, -4.4, .12, 4.2), sa = PL.personScale(P, 4.2), g0 = g; g = q; backpackStraps(q, pa, sa, 0); person(q, pa[0], pa[1], sa, { pose: walk(1.2, .8), face: { e: 'tired', hurt: 1, look: -.5 } }); backpackStraps(q, pa, sa, 1); g = g0;
    q.font = '900 64px Rubik'; q.textAlign = 'center'; q.lineWidth = 12; q.strokeStyle = '#000'; q.lineJoin = 'round'; q.strokeText('200 000 ₸', 680, 110); q.fillStyle = '#ff3a3a'; q.fillText('200 000 ₸', 680, 110); });
}
function cardA(t, x, y, w, h) { if (SNAP.cardA) g.drawImage(SNAP.cardA, x, y, w, h); g.fillStyle = `rgba(255,40,40,${.06 + .05 * Math.sin(t * 9)})`; g.fillRect(x, y, w, h); }
function cardB(t, x, y, w, h) { if (SNAP.cardB) g.drawImage(SNAP.cardB, x, y, w, h); }
function choice2(t) {
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 70px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('ЧТО МНЕ ДЕЛАТЬ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('ЧТО МНЕ ДЕЛАТЬ?', W / 2 - 70, 250); g.restore();
  const C = [['А', 'НАЙТИ ТЕХ, КТО ИЗБИЛ', '#e8443c', cardA], ['Б', 'МОЛЧА ОТРАБАТЫВАТЬ ДОЛГ', '#2a7ae8', cardB]];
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
const CUTS = (() => { let c = null; return () => c || (c = [...BEATS.slice(1).map(([, n]) => b0(n)), b0('block') + 3.0, b0('threat') + 2.3]); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: at('block', .1), type: 'sting' }, { t: at('block', 1.9), type: 'click' }, { t: at('block', 2.1), type: 'hit' }, { t: at('block', 3.45), type: 'snap' });
  ev.push({ t: at('car', 0), type: 'steps', d: 1.5, slow: 1 }, { t: at('car', 1.5), type: 'sting' });
  ev.push({ t: at('window', .3), type: 'whir', d: 1.9 }, { t: at('window', 3.0), type: 'hit' }); ev.push({ t: at('threat', 0), type: 'heart', d: b1('mum') - b0('threat') });
  ev.push({ t: at('mum', .6), type: 'pop' }); ev.push({ t: at('work', 0), type: 'steps', d: D_(('work')) }); ev.push({ t: at('three', .2), type: 'steps', d: 2.4, slow: 1 }, { t: at('three', 1.2), type: 'sting' });
  for (const h of [.15, .8, 1.4, 2.0, 2.6]) ev.push({ t: at('beat', h), type: 'punch' }); ev.push({ t: at('beat', .55), type: 'thud' });
  ev.push({ t: at('district', 0), type: 'heart', d: b1('took') - b0('district') }); ev.push({ t: at('took', .5), type: 'hit' });
  ev.push({ t: at('call', 0), type: 'buzz', d: 1.2 }, { t: at('call', 3.6), type: 'sting' }); ev.push({ t: at('free', .3), type: 'hit' }); ev.push({ t: at('now', 0), type: 'steps', d: D_('now'), slow: 1 });
  for (const c of CUTS()) ev.push({ t: c - .12, type: 'whoosh' });
  return ev;
}
const D_ = n => b1(n) - b0(n);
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
