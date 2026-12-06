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

// ---------------------------------------------------------------- episode 2 props: the SIM card (whole or snapped), the trash bin, the lock screen
function simCard(q, x, y, s, rot = 0, part = 0) {   // part: 0 whole, 1 left half, 2 right half
  q.save(); q.translate(x, y); q.rotate(rot); q.scale(s, s); q.beginPath();
  if (part === 0) { q.moveTo(-50, -66); q.lineTo(26, -66); q.lineTo(50, -42); q.lineTo(50, 66); q.lineTo(-50, 66); q.closePath(); }
  else if (part === 1) { q.moveTo(-50, -66); q.lineTo(-2, -66); q.lineTo(6, -30); q.lineTo(-6, 0); q.lineTo(8, 30); q.lineTo(-2, 66); q.lineTo(-50, 66); q.closePath(); }
  else { q.moveTo(-2, -66); q.lineTo(26, -66); q.lineTo(50, -42); q.lineTo(50, 66); q.lineTo(-2, 66); q.lineTo(8, 30); q.lineTo(-6, 0); q.lineTo(6, -30); q.closePath(); }
  q.fillStyle = '#f2f2f6'; q.fill(); q.lineWidth = 6; q.strokeStyle = '#2a1c22'; q.stroke(); q.save(); q.clip();
  q.beginPath(); q.roundRect(-30, -20, 60, 56, 8); q.fillStyle = '#e8c04a'; q.fill(); q.lineWidth = 4; q.stroke(); q.beginPath(); q.moveTo(-30, 8); q.lineTo(30, 8); q.moveTo(0, -20); q.lineTo(0, 36); q.stroke(); q.restore(); q.restore(); }
function trashBin(q, x, y, s = 1) {   // a green yard bin, seen from the front; (x, y) = bottom centre
  q.save(); q.translate(x, y); q.scale(s, s); q.fillStyle = 'rgba(0,0,0,.25)'; q.beginPath(); q.ellipse(0, 4, 130, 18, 0, 0, 7); q.fill();
  q.beginPath(); q.moveTo(-100, -260); q.lineTo(100, -260); q.lineTo(86, 0); q.lineTo(-86, 0); q.closePath(); q.fillStyle = '#2f6a4a'; q.fill(); q.lineWidth = 7; q.strokeStyle = '#1d1519'; q.stroke();
  q.strokeStyle = 'rgba(0,0,0,.25)'; q.lineWidth = 6; for (const xx of [-50, 0, 50]) { q.beginPath(); q.moveTo(xx, -230); q.lineTo(xx * .9, -30); q.stroke(); }
  q.beginPath(); q.roundRect(-116, -290, 232, 36, 10); q.fillStyle = '#245a3c'; q.fill(); q.lineWidth = 7; q.strokeStyle = '#1d1519'; q.stroke();
  q.fillStyle = '#eef3fb'; q.beginPath(); q.ellipse(0, -290, 110, 14, 0, Math.PI, 0); q.fill(); q.restore(); }
function lockScreen(time, date, nt) { const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#24345a'); bg.addColorStop(1, '#0c1220'); g.fillStyle = bg; g.fillRect(0, 0, W, H); statusBar(time);
  ui(date, W / 2, 330, 38, 'rgba(255,255,255,.85)', 500, 'center'); ui(time, W / 2, 480, 220, '#fff', 200, 'center'); if (nt) nt(); }
function callScreen(t, name, sub) { const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#3a2a3a'); bg.addColorStop(1, '#120c14'); g.fillStyle = bg; g.fillRect(0, 0, W, H); statusBar('20:41');
  const p = (t * 1.2) % 1; g.strokeStyle = `rgba(255,255,255,${.35 * (1 - p)})`; g.lineWidth = 6; g.beginPath(); g.arc(W / 2, 520, 130 + p * 90, 0, TAU); g.stroke();
  avatar(W / 2, 520, 130, 'num'); ui(name, W / 2, 760, 64, '#fff', 600, 'center'); ui(sub, W / 2, 840, 38, 'rgba(255,255,255,.7)', 500, 'center');
  for (const [x, col, rot] of [[290, '#e8443c', 2.35], [790, '#2fbf5a', 0]]) { g.fillStyle = col; g.beginPath(); g.arc(x, H - 330, 92, 0, TAU); g.fill(); g.save(); g.translate(x, H - 330); g.rotate(rot); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-40, -14, 80, 28, 14); g.fill(); g.restore(); }
  ui('Отклонить', 290, H - 200, 32, '#fff', 500, 'center'); ui('Ответить', 790, H - 200, 32, '#fff', 500, 'center'); }
function profile(dt, blocked) {   // the Куратор's contact page with «Заблокировать»
  g.fillStyle = '#0d141c'; g.fillRect(0, 0, W, H); g.fillStyle = '#17212b'; g.fillRect(0, 0, W, 760); statusBar('00:12');
  avatar(W / 2, 360, 150, 'cat'); ui('Куратор', W / 2, 590, 64, '#fff', 600, 'center'); ui(blocked ? 'заблокирован' : 'был(а) недавно', W / 2, 660, 36, blocked ? '#ff6a6a' : '#7d8fa3', 500, 'center');
  const rows = [['Отправить сообщение', '#6ab3f3'], ['Без звука', '#6ab3f3'], ['Очистить историю', '#6ab3f3']]; rows.forEach(([s, c], i) => { rrf(40, 820 + i * 130, W - 80, 110, 24, '#17212b'); ui(s, 90, 875 + i * 130, 40, c, 500); });
  const press = ss(seg(dt, 1.3, 1.45)) * (1 - ss(seg(dt, 1.55, 1.75))); rrf(40, 1240, W - 80, 120, 24, blocked ? '#3a1a1e' : `rgba(${Math.round(23 + 120 * press)},33,43,1)`);
  ui(blocked ? '✓  Пользователь заблокирован' : 'Заблокировать', blocked ? 90 : W / 2, 1300, 44, '#ff5a5a', 700, blocked ? 'left' : 'center');
  if (!blocked && dt > .9) { const a = ss(seg(dt, .9, 1.2)) * (1 - ss(seg(dt, 1.6, 1.8))); g.fillStyle = `rgba(255,255,255,${.35 * a})`; g.beginPath(); g.arc(W / 2 + 140, 1310, 60 * (1 - .3 * press), 0, TAU); g.fill(); } }
const MUMN = 'Айгерим';
const CHAT2 = {
  msg: [[2.3, { text: 'Привет, Арман 🙂' }]],
  smart: [[0, { text: 'Привет, Арман 🙂' }], [.25, { text: 'Номер сменил? Умный.' }], [1.9, { text: 'Но паспорт ты не сменишь.', img: selfieMsg, ih: 520 }]],
  knows: [[0, { text: 'Но паспорт ты не сменишь.', img: selfieMsg, ih: 520 }], [.3, { text: 'Школа № 48, 9 «Б».' }], [2.9, { text: `Маму зовут ${MUMN}, да? 🙂` }]],
};
function kitchenMum(t, o = {}) {   // mum at the kitchen table; o.call = phone at her ear, o.turn = head towards the door, o.e = her face
  const MP = { look: LOOKS.mum, pose: { sit: true, thighK: TK, legs: SIT_LEGS, arms: o.call ? [[-.22, 1.5], [2.0, -3.75]] : [[-.22, 1.5 + Math.sin(t * 1.6) * .05], [.22, -1.5]], armsFront: [1, 1], headTilt: o.call ? -.08 : .1, turn: o.turn ?? 0 },
    face: { e: o.e || 'tired', lookY: o.lookY ?? 1.3, look: o.look ?? 0 }, holdPhone: o.call ? 1 : undefined, screen: { lit: 1, rot: 0, col: '#ffe8d0' } };
  person(g, 800, 1560, 1.0, MP); PL.kitchenTable(g); person(g, 800, 1560, 1.0, { ...MP, armsOnly: true });
  if (o.ring !== undefined) { const r = o.ring; g.save(); g.translate(930, 1222); g.rotate(-.1 + Math.sin(t * 40) * .05 * r); rrf(-34, -16, 68, 32, 8, '#16161c'); g.fillStyle = r ? '#bfe0ff' : '#334'; g.fillRect(-28, -11, 56, 22); g.restore(); if (r) PL.glow(g, 930, 1222, 160, 'rgba(160,210,255,.55)'); }
}
function doorway(t, face) {   // me in the dark doorway on the right
  g.fillStyle = '#16121c'; g.fillRect(1140, 700, 300, 960); g.lineWidth = 8; g.strokeStyle = '#2a1c22'; g.strokeRect(1140, 700, 300, 960);
  person(g, 1290, 1680, .95, { pose: { arms: [[-.06, -.1], [.3, .9]], armsFront: [0, 1], headTilt: .05, turn: -.5 }, face });
  g.fillStyle = '#7a5a40'; g.fillRect(1400, 680, 60, 1000); g.lineWidth = 7; g.strokeStyle = '#2a1c22'; g.strokeRect(1400, 680, 60, 1000); }
function classClose(t, face, k0, k1, u, sh = .3) { const k = K(u, k0, k1); cam(720 + 240 / k, 975 - 240 / k, k, t, sh); classScene2(g, t, face); grade('rgba(255,230,190,.18)', .45); }
function classScene2(q, t, face) {   // the class, with my face set from outside
  PL.classroom(q);
  for (const [x, lk, e, tn] of KIDS_BACK) pupil(q, x, 1300, .74, lk, e, tn, true, t);
  pupil(q, KIDS_FRONT[0][0], 1640, .95, KIDS_FRONT[0][1], KIDS_FRONT[0][2], KIDS_FRONT[0][3], true, t);
  PL.chairBack(q, 720, 1640, .95); person(q, 720, 1640, .95, { pose: { sit: true, thighK: TK, legs: SIT_LEGS, arms: face.phone ? [[-.25, 2.45], [.3, -2.6]] : [[-.25, 2.45], [.25, -2.45]], armsFront: [1, 1], headTilt: face.tilt ?? -.06 }, face, holdPhone: face.phone ? 1 : undefined, screen: { lit: 1, rot: .2, col: '#cfe6ff' } }); PL.schoolDesk(q, 720, 1640, .95);
  for (const [x, lk, e, tn] of KIDS_FRONT.slice(1)) pupil(q, x, 1640, .95, lk, e, tn, true, t);
}

// ---------------------------------------------------------------- the shots (each returns overlay drawers, run in screen space after the picture)
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), D = b1(s) - b0(s), u = clamp(dt / D, 0, 1), O = [];
  CLOCK = ['msg', 'smart', 'knows', 'debt'].includes(s) ? '11:24' : s === 'call' ? '20:41' : '23:47';
  switch (s) {
    case 'block': {   // «Вы выбрали А»: on the bed at night I open his profile and press «Заблокировать»
      room(t, { e: 'determined', lookY: 1, look: .4 }, [620, 920, 1.25], [590, 880, 1.38], u, { lamp: .5 });
      O.push(() => { phoneCard(() => profile(dt - 1.3, dt > 2.9), eo(seg(dt, 1.1, 1.5)));
        tag('СЕРИЯ 2', 'ВЫ ВЫБРАЛИ А', 70, 250, ss(seg(dt, 0, .3)) * (1 - ss(seg(dt, 1.0, 1.25))), '#ff4a4a');
        if (dt > 2.9) stamp('ЗАБЛОКИРОВАН', 470, 1250, '#ff3b3b', ss(seg(dt, 2.9, 3.2)), 70); });
      break; }
    case 'sim': {
      if (dt < 2.0) {   // close-up: the SIM card in my fingers… snap
        soft(c => { PL.bedroom(c, { lamp: .6 }); }, 520, 900, 1.6); grade('rgba(30,50,120,.35)', .6);
        const sn = eo(seg(dt, 1.0, 1.35)), sh = dt < 1.0 ? Math.sin(t * 50) * 3 * seg(dt, .5, 1.0) : 0;
        O.push(() => { g.save(); g.translate(sh, 0);
          for (const sd of [-1, 1]) { const ang = sd * (-.25 * sn); g.save(); g.translate(470 + sd * 230, 960 + 40 * sn); g.rotate(sd * .5 + ang); g.fillStyle = '#eec3a0'; g.strokeStyle = '#1d1519'; g.lineWidth = 9;
            g.beginPath(); g.ellipse(0, 0, 70, 120, 0, 0, TAU); g.fill(); g.stroke(); g.fillStyle = '#e8b896'; g.beginPath(); g.ellipse(-sd * 10, -60, 40, 34, 0, 0, TAU); g.fill(); g.restore(); }
          if (sn <= 0) simCard(g, 470, 940, 2.6, 0, 0); else { simCard(g, 470 - 30 * sn, 940 + 30 * sn, 2.6, -.35 * sn, 1); simCard(g, 470 + 30 * sn, 940 + 30 * sn, 2.6, .35 * sn, 2); }
          g.restore(); flash(.5 * (1 - ss(seg(dt, 1.0, 1.25))) * (dt > 1.0 ? 1 : 0)); });
      } else {   // the yard: I drop the two halves into the bin by our entrance
        const d = dt - 2.0; cam(K(d / 2.3, 1060, 1110), K(d / 2.3, 1200, 1240), K(d / 2.3, 1.5, 1.65), t, .3); PL.yard(g, {}); trashBin(g, 1000, 1440, .62);
        person(g, 1230, 1470, .62, { pose: { arms: [[-lerp(1.3, 1.5, ss(seg(d, .3, .6))), .2], [.12, .1]], armsFront: [1, 0], headTilt: .12, turn: -.3 }, face: { e: 'determined', look: -1, lookY: 1 } });
        for (const [k, dx] of [[1, -14], [2, 18]]) { const f = seg(d, .55 + k * .1, .95 + k * .1); if (f < 1) simCard(g, 975 + dx * .5 + dx * f, lerp(1060, 1290, f * f), .3, f * 3 * (k === 1 ? -1 : 1), k); }
        grade('rgba(20,30,90,.4)', .55); }
      break; }
    case 'newnum': {   // a new SIM, a new number
      room(t, { e: 'happy', lookY: 1, look: .4 }, [620, 900, 1.3], [600, 880, 1.36], u, { lamp: .9, glow: 'rgba(160,220,255,.4)' });
      O.push(() => phoneCard(() => lockScreen('10:05', 'среда, 10 декабря', () => notif(700, 'Настройки', 'Новая SIM-карта', '+7 7•• ••• •• 52  ·  активна', eo(seg(dt, .3, .6)), '#4a8a5a')), eo(seg(dt, 0, .45))));
      break; }
    case 'calm': {   // two quiet days: from my window the yard is empty — no car
      const k = seg(dt, 0, D); cam(K(k, 1150, 1220), K(k, 1250, 1300), K(k, 1.2, 1.35), t, .25); PL.yard(g, {}); grade('rgba(20,30,90,.35)', .45);
      O.push(() => { winFrame(); curtains(1); const a = ss(seg(dt, .2, .5)) * (1 - ss(seg(dt, 1.6, 1.8))), b = ss(seg(dt, 1.8, 2.1));
        bigCard('ДЕНЬ 1', '', 980, '#fff', a, 110, 540); bigCard('ДЕНЬ 2', '', 980, '#fff', b, 110, 540); });
      break; }
    case 'school': {   // back to normal: I laugh with the boys at break
      cam(K(u, 900, 760), K(u, 1250, 1300), K(u, 1.15, 1.45), t, .3); classScene2(g, t, { e: dt < 1.4 ? 'neutral' : 'happy', look: -.6, tilt: dt > 1.4 ? Math.sin(t * 9) * .04 : -.06 }); grade('rgba(255,230,190,.2)', .35);
      break; }
    case 'msg': {   // day three, in class: a message on the new number. A black cat avatar.
      classClose(t, { e: dt < 3.2 ? 'neutral' : 'shock', look: .3, lookY: 1, phone: 1 }, 1.5, 1.8, u);
      O.push(() => { tag('ДЕНЬ 3', 'НОВЫЙ НОМЕР', 70, 250, ss(seg(dt, .1, .4)) * (1 - ss(seg(dt, 1.6, 1.9))));
        if (dt > 1.6) phoneCard(() => chat(dt, t, 'Неизвестный', 'в сети', 'cat', CHAT2.msg, ''), eo(seg(dt, 1.6, 2.0)), { rot: -.03 });
        if (dt > 3.3) { tint('rgba(120,0,0,A)', .18 * ss(seg(dt, 3.3, 3.6))); } });
      break; }
    case 'smart': case 'knows': {   // he found the new number; he knows my school and mum
      classClose(t, { e: 'scared', look: .3, lookY: 1, phone: 1, sweat: s === 'knows' ? 1 : 0 }, s === 'smart' ? 1.8 : 1.9, s === 'smart' ? 1.9 : 2.1, u, s === 'knows' ? .8 : .4);
      O.push(() => { const sh = s === 'knows' ? Math.sin(t * 26) * 3 : 0; g.save(); g.translate(sh, 0); phoneCard(() => chat(dt, t, 'Неизвестный', 'в сети', 'cat', CHAT2[s], ''), 1, { rot: -.03 }); g.restore();
        tint('rgba(120,0,0,A)', .16 + .06 * Math.sin(t * 7)); });
      break; }
    case 'debt': {   // «you owe us for the shift you skipped: 200 000. Deadline — Friday»
      soft(c => classScene2(c, t, { e: 'scared', phone: 1 }), 740, 1300, 1.9);
      O.push(() => { tint('rgba(70,0,0,A)', .55); vignette(.8); avatar(470, 520, 120, 'cat'); bigCard('200 000 ₸', 'срок — пятница', 900, '#ff3a3a', ss(seg(dt, .5, .9)), 150, 470);
        bigText('ДОЛГ', 1210, 90, '#fff', ss(seg(dt, 1.2, 1.5)), dt % .7 < .1 ? dt : 0); });
      break; }
    case 'none': {   // at home on the bed: all I have is pocket change
      cam(K(u, 420, 384), K(u, 640, 600), K(u, 1.22, 1.4), t, .3); PL.bedroom(g, { lamp: .5 });
      person(g, 330, 1430, 1, { pose: { sit: true, thighK: .22, legs: [[-.06, .06], [.06, -.06]], arms: [[-.25, 3.0], [.25, -3.0]], armsFront: [1, 1], headTilt: .05 + Math.sin(t * 1.2) * .03, lean: .02 }, face: { e: 'sad', lookY: .8, look: -.2 } });
      grade('rgba(30,50,120,.4)', .6);
      O.push(() => { bigCard('200 000 ₸', 'нужно', 470, '#ff3a3a', ss(seg(dt, .1, .4)), 110); bigCard('1 850 ₸', 'у меня', 760, '#fff', ss(seg(dt, 1.4, 1.7)), 110); });
      break; }
    case 'call': {   // evening, the kitchen: mum's phone rings — an unknown number
      const k = seg(dt, 0, D); cam(K(k, 1100, 900), K(k, 1000, 1100), K(k, 1.3, 1.35), t, .3); PL.kitchen(g); doorway(t, { e: 'worry', look: -1.2, lookY: .6 });
      kitchenMum(t, { e: 'tired', ring: dt > .4 && dt < 4.4 ? 1 : 0, look: .6, lookY: 1.4 }); grade('rgba(255,170,90,.18)', .55);
      O.push(() => notif(230, 'Телефон · мама', 'Неизвестный номер', 'входящий вызов…', eo(seg(dt, 1.4, 1.8)) * (1 - ss(seg(dt, 4.2, 4.5))), '#2fbf5a'));
      break; }
    case 'look': {   // she listens for a long time… then slowly looks at me
      cam(K(u, 820, 800), K(u, 1180, 1120), K(u, 1.6, 2.0), t, .25); PL.kitchen(g); doorway(t, { e: 'scared', look: -1.2, lookY: .6 });
      const tr = ss(seg(dt, 1.6, 2.8)); kitchenMum(t, { call: 1, e: dt < 1.6 ? 'worry' : 'shock', turn: tr * .5, look: tr * 1.4, lookY: lerp(.4, 0, tr) }); grade('rgba(255,170,90,.16)', .6);
      break; }
    case 'who': {   // «Арман… кто такой Куратор?» — me in the doorway, caught
      cam(1290, K(u, 1160, 1130), K(u, 2.3, 2.6), t, .4); PL.kitchen(g); kitchenMum(t, { call: 1, e: 'shock', turn: .5, look: 1.4 }); doorway(t, { e: 'scared', look: -1.4, lookY: .2, sweat: 1 });
      grade('rgba(255,150,90,.16)', .7); O.push(() => tint('rgba(120,0,0,A)', .1 + .05 * Math.sin(t * 6)));
      break; }
    case 'hide': {   // from my window: the car with tinted windows is back
      const k = seg(dt, 0, D); cam(K(k, 1150, 1240), K(k, 1250, 1330), K(k, 1.15, 1.7), t, .3); PL.yard(g, {}); PL.car(g, 1250, 1460, .9, { exhaust: t * 3 });
      grade('rgba(20,30,90,.4)', .5); O.push(() => { winFrame(); curtains(ss(seg(dt, .1, .8))); tint('rgba(120,0,10,A)', .12 * ss(seg(dt, .8, 1.4))); });
      break; }
    default: { screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  }
  return O;
}
let ZOOM = null;

// the choice cards and the selfie, drawn once
function makeSnaps() {
  snapCanvas('selfie', 540, 720, (q) => selfie(q, 0, 0, 540, 720, 0));
  snapCanvas('cardA', 920, 440, (q, w, h) => {   // А: tell mum everything and go to the police — the kitchen, mum and me, a police badge
    const g0 = g; g = q; setCam(q, 860, 1180, .5, w, h); PL.kitchen(q); kitchenMum(0, { e: 'sad', look: 1.2, lookY: .4, turn: .3 });
    person(q, 1180, 1640, .95, { pose: { arms: [[-.1, -.1], [.1, .1]], headTilt: .12, turn: -.4 }, face: { e: 'cry', look: -1, lookY: 1 } });
    q.setTransform(1, 0, 0, 1, 0, 0); q.save(); q.translate(140, 120); q.beginPath(); q.moveTo(0, -80); q.lineTo(70, -50); q.lineTo(60, 40); q.quadraticCurveTo(0, 90, -60, 40); q.lineTo(-70, -50); q.closePath();
    q.fillStyle = '#2a4aa8'; q.fill(); q.lineWidth = 8; q.strokeStyle = '#0a0a14'; q.stroke(); q.fillStyle = '#ffd23a'; q.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 16 : 36, a = i * Math.PI / 5 - Math.PI / 2; q.lineTo(Math.cos(a) * r, Math.sin(a) * r); } q.closePath(); q.fill(); q.restore(); g = g0; });
  snapCanvas('cardB', 920, 440, (q, w, h) => {   // Б: lie to mum and find the money myself — alone on the night street, the black car behind
    const P = { cx: -4.3, cz: 0, F: 520, hy: 150, vx: 460, camH: 1.6 }; PL.street(q, P, 0);
    const pc = PL.pj(P, -1.6, 0, 12); PL.car(q, pc[0], pc[1], 1.45 * P.F / 12 / 250, { lights: 1 });
    const pa = PL.pj(P, -4.4, .12, 4.2); person(q, pa[0], pa[1], PL.personScale(P, 4.2), { pose: walk(1.2, .8), face: { e: 'worry', look: -.5 } });
    q.font = '900 64px Rubik'; q.textAlign = 'center'; q.lineWidth = 12; q.strokeStyle = '#000'; q.lineJoin = 'round'; q.strokeText('200 000 ₸', 680, 110); q.fillStyle = '#ff3a3a'; q.fillText('200 000 ₸', 680, 110); });
}
function cardA(t, x, y, w, h) { if (SNAP.cardA) g.drawImage(SNAP.cardA, x, y, w, h); g.fillStyle = `rgba(40,90,255,${.1 + .08 * Math.sin(t * 9)})`; g.fillRect(x, y, w, h); }
function cardB(t, x, y, w, h) { if (SNAP.cardB) g.drawImage(SNAP.cardB, x, y, w, h); }
function choice2(t) {
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 70px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('ЧТО МНЕ ДЕЛАТЬ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('ЧТО МНЕ ДЕЛАТЬ?', W / 2 - 70, 250); g.restore();
  const C = [['А', 'РАССКАЗАТЬ МАМЕ И В ПОЛИЦИЮ', '#e8443c', cardA], ['Б', 'СОВРАТЬ И НАЙТИ ДЕНЬГИ САМОМУ', '#2a7ae8', cardB]];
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
const CUTS = (() => { let c = null; return () => c || (c = [...BEATS.slice(1).map(([, n]) => b0(n)), b0('sim') + 2.0]); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: at('block', .1), type: 'sting' }, { t: at('block', 1.7), type: 'click' }, { t: at('block', 2.0), type: 'hit' });
  ev.push({ t: at('sim', 1.0), type: 'snap' }, { t: at('sim', 2.0), type: 'steps', d: .5, slow: 1 }, { t: at('sim', 2.0 + 1.0), type: 'thud' }, { t: at('sim', 2.0 + 1.1), type: 'thud' });
  ev.push({ t: at('newnum', .3), type: 'pop' }); ev.push({ t: at('school', 1.4), type: 'laugh', d: 2.6 }); ev.push({ t: at('school', 0), type: 'crowd', d: b1('school') - b0('school') + 1.5 });
  ev.push({ t: at('msg', 1.4), type: 'buzz', d: .6 }, { t: at('msg', 2.3), type: 'pop' }, { t: at('msg', 3.3), type: 'sting' });
  ev.push({ t: at('smart', .25), type: 'pop' }, { t: at('smart', 1.9), type: 'pop' }, { t: at('smart', 0), type: 'heart', d: b1('debt') - b0('smart') });
  ev.push({ t: at('knows', .3), type: 'pop' }, { t: at('knows', 2.9), type: 'pop' }, { t: at('knows', 3.0), type: 'sting' });
  ev.push({ t: at('debt', .5), type: 'hit' }); ev.push({ t: at('call', .4), type: 'phonering', d: 4.0 }); ev.push({ t: at('look', 1.6), type: 'sting' }); ev.push({ t: at('who', .1), type: 'hit' });
  ev.push({ t: at('hide', .1), type: 'creak', d: .8 }, { t: at('hide', .9), type: 'sting' });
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
