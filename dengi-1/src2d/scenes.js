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

// ---------------------------------------------------------------- the shots (each returns overlay drawers, run in screen space after the picture)
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), D = b1(s) - b0(s), u = clamp(dt / D, 0, 1), O = [];
  switch (s) {
    case 'hook': case 'window': {   // from my window: the black car with tinted windows at my entrance (the episode starts and ends on it)
      const fromWin = s === 'hook' || dt > 1.5;
      if (!fromWin) {   // outside, looking in: me behind the glass, pulling the curtain aside
        const k = K(dt / 1.5, 1.0, 1.12); cam(540, 900, k, t, .3);
        PL.facadeWindow(g, 230, 380, 620, 980, () => { g.fillStyle = '#141a34'; g.fillRect(200, 360, 700, 1020); PL.glow(g, 760, 760, 500, 'rgba(255,180,100,.25)');
          person(g, 560, 1980, 1.3, { pose: { arms: [[-2.45, -.35], [.2, .3]], armsFront: [1, 0] }, face: { e: 'scared', lookY: 1.2, look: .4 } });
          g.save(); g.beginPath(); g.moveTo(230, 380); g.lineTo(380, 380); g.quadraticCurveTo(330, 900, 400, 1360); g.lineTo(230, 1360); g.closePath(); g.fillStyle = '#6a3048'; g.fill(); g.lineWidth = 8; g.strokeStyle = '#2a1c22'; g.stroke(); g.restore(); });
        grade('rgba(30,40,110,.4)', .6);
      } else { const k = s === 'hook' ? u : seg(dt, 1.5, D); cam(K(k, 1150, 1240), K(k, 1250, 1330), K(k, 1.15, 1.7), t, .3); PL.yard(g, {}); PL.car(g, 1250, 1460, .9, { exhaust: t * 3 });
        grade('rgba(20,30,90,.4)', .5); }
      if (s === 'hook') O.push(() => { winFrame(); tint('rgba(120,0,10,A)', .12 + .06 * Math.sin(t * 6)); notif(230, 'Сообщения · Куратор', 'Куратор', 'Мама дома? 🙂', eo(seg(dt, .35, .7)), '#2a2d33');
        bigCard('ЗА 3 ДНЯ ДО ЭТОГО', '', 980, '#fff', ss(seg(dt, 1.6, 1.9)), 64, 540); });
      else O.push(() => { if (fromWin) { winFrame(); curtains(ss(seg(dt, 1.5, 2.2))); tint('rgba(120,0,10,A)', .1 * ss(seg(dt, 2, 2.6))); } });
      break; }
    case 'intro': {   // night, my room: the camera drifts from the window down onto me on the bed with the phone
      room(t, { e: dt < 3 ? 'neutral' : 'tired', lookY: 1, look: .4 }, [1000, 820, 1.0], [600, 888, 1.3], u, { lamp: .9 });
      O.push(() => { tag('ГЕРОЙ', 'АРМАН, 16 ЛЕТ', 70, 250, ss(seg(dt, .3, .6)) * (1 - ss(seg(dt, 2.6, 2.9))));
        const ta = ss(seg(dt, 3.0, 3.25)); if (ta > 0) { g.fillStyle = `rgba(6,8,20,${.45 * ta})`; g.fillRect(0, 0, W, H); }
        bigText('ЛЁГКИЕ', 820, 150, '#fff', ta); bigText('ДЕНЬГИ', 980, 150, '#ffd23a', ss(seg(dt, 3.15, 3.4))); });
      break; }
    case 'shoes': {   // the class: everyone shows off new phones … then my taped sneakers under the desk
      if (dt < 1.8) cam(K(dt / 1.8, 1150, 760), 1170, 1.12, t, .3); else cam(720, K(seg(dt, 1.8, D), 1600, 1615), K(seg(dt, 1.8, D), 2.2, 2.45), t, .3);
      classScene(g, t); grade('rgba(255,230,190,.2)', .35);
      O.push(() => { if (dt > 2.1) tag('МОИ КРОССОВКИ', 'СКОТЧ', 70, 250, ss(seg(dt, 2.1, 2.4))); });
      break; }
    case 'mom': {   // mum works two jobs: late at night she counts the bills in the kitchen; I watch from the doorway
      if (dt < 1.5) { const k = eio(dt / 1.5), wx = 453.6 + 32, wy = 1008 + 33;
        cam(lerp(540, wx, k), lerp(1100, wy, k), lerp(1.0, 3.6, k * k), t, .2);
        g.fillStyle = '#0b1232'; g.fillRect(-200, -200, 1500, 2400); for (let i = 0; i < 50; i++) { g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.arc(hash(i) * 1080, hash(i + 9) * 300, 2, 0, 7); g.fill(); }
        PL.block(g, 0, 1700, 1080, 12, 5, .12); PL.snowGround(g, 1700, 1080);
        g.fillStyle = '#ffd890'; g.fillRect(453.6, 1008, 64.8, 66); PL.glow(g, wx, wy, 160, 'rgba(255,200,120,.6)'); g.fillStyle = '#3a2a30'; g.beginPath(); g.arc(wx + 4, wy + 6, 10, 0, 7); g.fill(); g.fillRect(wx - 10, wy + 14, 28, 20);
        g.lineWidth = 4; g.strokeStyle = '#2a1c22'; g.strokeRect(453.6, 1008, 64.8, 66); grade('rgba(20,30,90,.35)', .5); }
      else { const k = seg(dt, 1.5, D); cam(K(k, 1130, 840), K(k, 1000, 1060), K(k, 1.3, 1.22), t, .3); PL.kitchen(g);
        g.fillStyle = '#16121c'; g.fillRect(1140, 700, 300, 960); g.lineWidth = 8; g.strokeStyle = '#2a1c22'; g.strokeRect(1140, 700, 300, 960);
        person(g, 1290, 1680, .95, { pose: { arms: [[-.06, -.1], [.3, .9]], armsFront: [0, 1], headTilt: .05, turn: -.5 }, face: { e: 'sad', look: -1.2, lookY: .6 } });
        g.fillStyle = '#7a5a40'; g.fillRect(1400, 680, 60, 1000); g.lineWidth = 7; g.strokeStyle = '#2a1c22'; g.strokeRect(1400, 680, 60, 1000);
        const MP = { look: LOOKS.mum, pose: { sit: true, thighK: TK, legs: SIT_LEGS, arms: [[-.22, 1.5 + Math.sin(t * 1.6) * .05], [.22, -1.5]], armsFront: [1, 1], headTilt: .1 + Math.sin(t * 2) * .02 }, face: { e: 'tired', lookY: 1.3 } };
        person(g, 800, 1560, 1.0, MP); PL.kitchenTable(g); person(g, 800, 1560, 1.0, { ...MP, armsOnly: true });
        grade('rgba(255,170,90,.18)', .55); O.push(() => tag('МАМА', '2 РАБОТЫ', 70, 250, ss(seg(dt, 1.8, 2.1)))); }
      break; }
    case 'offer': case 'curator': case 'easy': case 'paid': {   // on the bed at night, the phone lights up — its screen floats up as a card
      const face = { offer: { e: 'neutral' }, curator: { e: 'worry' }, easy: { e: 'smirk' }, paid: { e: dt < 1 ? 'shock' : 'happy' } }[s]; face.lookY = 1; face.look = .4;
      const C = { offer: [[640, 930, 1.2], [600, 888, 1.32]], curator: [[560, 860, 1.4], [610, 900, 1.3]], easy: [[600, 900, 1.25], [590, 880, 1.36]], paid: [[620, 900, 1.3], [600, 870, 1.42]] }[s];
      room(t, face, C[0], C[1], u, { lamp: s === 'curator' ? .3 : .8, glow: s === 'paid' ? 'rgba(120,255,170,.4)' : undefined, scr: s === 'paid' ? '#c8ffd8' : undefined });
      const a = eo(seg(dt, 0, .45));
      if (s === 'offer') O.push(() => phoneCard(() => chat(dt, t, '+7 7•• ••• •• 18', 'не в контактах', 'num', CHAT.offer, ''), a));
      if (s === 'curator') O.push(() => phoneCard(() => chat(dt, t, 'Куратор', 'был(а) недавно', 'cat', CHAT.curator, ''), a, { rot: -.03 }));
      if (s === 'easy') O.push(() => phoneCard(() => chat(dt, t, 'Куратор', 'в сети', 'cat', [[.2, { text: 'Видишь? 😉' }], [.8, { text: 'Лёгкие деньги.' }], [2.2, { text: 'Завтра — 10 адресов.' }]], ''), a, { rot: .02 }));
      if (s === 'paid') O.push(() => { phoneCard(() => { const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#24345a'); bg.addColorStop(1, '#0c1220'); g.fillStyle = bg; g.fillRect(0, 0, W, H); statusBar('21:14');
          ui('пятница, 5 декабря', W / 2, 330, 38, 'rgba(255,255,255,.85)', 500, 'center'); ui('21:14', W / 2, 480, 220, '#fff', 200, 'center');
          const kk = eo(seg(dt, .3, .65)); notif(700, 'Банк', 'Пополнение карты', '+50 000 ₸  ·  от: неизвестно', kk, '#1f9a5a'); }, a);
        glowAt(650, 700, 600, `rgba(60,255,140,${.12 * eo(seg(dt, .3, .65))})`); });
      break; }
    case 'think': {   // I know what «courier» means. But fifty thousand…
      cam(K(u, 420, 384), K(u, 640, 600), K(u, 1.22, 1.4), t, .3); PL.bedroom(g, { lamp: .5 });
      person(g, 330, 1430, 1, { pose: { sit: true, thighK: .22, legs: [[-.06, .06], [.06, -.06]], arms: [[-.25, 3.0], [.25, -3.0]], armsFront: [1, 1], headTilt: .05 + Math.sin(t * 1.2) * .03, lean: .02 }, face: { e: 'worry', lookY: .8, look: -.2 } });
      grade('rgba(30,50,120,.4)', .6);
      O.push(() => { bigCard('50 000 ₸', 'в день', 560, '#3aff8a', ss(seg(dt, .3, .7)));  });
      break; }
    case 'passport': {
      if (dt < 1.7 || dt >= 4.2) { room(t, { e: 'worry', lookY: 1, look: .4 }, [620, 900, 1.28], [590, 870, 1.4], u, { lamp: .6 });
        if (dt < 1.7) O.push(() => phoneCard(() => chat(dt + 3, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Делай, что скажу —\nи будешь при деньгах.' }], [3.2, { text: 'Для начала — селфи\nс паспортом в руке.' }], [3.9, { text: 'Для безопасности.' }]], ''), eo(seg(dt, 0, .4))));
        else O.push(() => phoneCard(() => chat(dt - 4.2 + 5, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Для начала — селфи\nс паспортом в руке.' }], [0, { text: 'Для безопасности.' }], [5.1, { me: 1, img: selfieMsg, ih: 640 }]], ''), 1)); }
      else { const d = dt - 1.7, shut = ss(seg(d, 1.5, 1.6)) * (1 - ss(seg(d, 1.6, 1.9))); screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
        const sx = Math.sin(t * 2.1) * 10, sy = Math.cos(t * 1.7) * 10; selfie(g, -20 + sx, 120 + sy, 1120, 1493, t);
        O.push(() => { cameraUI(t, shut, 'ФОТО', d > 1.7 ? selfieMsg : null); flash(shut * .95); }); }
      break; }
    case 'mistake': { room(t, { e: 'scared', lookY: 1, look: .4 }, [600, 880, 1.38], [580, 860, 1.5], u, { lamp: .5 });
      O.push(() => { phoneCard(() => chat(9, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Для безопасности.' }], [0, { me: 1, img: selfieMsg, ih: 640, time: '23:53' }], [0, { text: 'Принято 👍' }]], ''), 1, { sc: lerp(.5, .53, ss(seg(dt, 0, .5))) });
        tint('rgba(90,0,0,A)', .45 * ss(seg(dt, .5, .9))); bigText('ОШИБКА №1', 1270, 120, '#ff3a3a', ss(seg(dt, .6, .9)), dt % .6 < .1 ? dt : 0); });
      break; }
    case 'garages': {   // the old garages at dusk: I walk towards the camera between the rows, then the camera finds the red bundle in the snow
      const wk = Math.min(1, dt / 3.0), P = { cx: K(u, .3, -.2), cz: lerp(-3, 1.5, wk), F: 900, hy: 820, vx: 540, camH: 1.5 };
      screen(); PL.garages(g, P); const Za = P.cz + lerp(9, 5.6, wk), Xa = -.2, pa = PL.pj(P, Xa, 0, Za), BZ = P.cz + 5.6 - .2 + (1 - wk) * 0, bz = Za - .6;
      const pb = PL.pj(P, -2.0, .05, 1.5 + 5.6 - 1.2); if (pb) PL.bundle(g, pb[0], pb[1] - 6, pb[2] / 900 * 1.8, .3);
      person(g, pa[0], pa[1], PL.personScale(P, Za), { pose: dt < 3.0 ? walk(dt * 7.2, .9) : { arms: [[-.1, -.1], [.12, .1]], headTilt: .1 }, face: { e: 'worry', look: dt < 3 ? Math.sin(dt * 2) * .8 : -1, lookY: dt < 3 ? 0 : 1 } });
      if (dt > 2.9) { const k = eio(seg(dt, 2.9, D)); const fx = pb ? pb[0] : 400, fy = pb ? pb[1] : 1500; ZOOM = { x: lerp(540, fx, k), y: lerp(960, fy - 60, k), k: lerp(1, 3.2, k) }; }
      grade('rgba(255,150,120,.18)', .45);
      O.push(() => notif(220, 'Сообщения · Куратор', 'Куратор', 'Гаражи на окраине. Третий ряд.', ss(seg(dt, .3, .6)) * (1 - ss(seg(dt, 2.8, 3.2))), '#2a2d33'));
      break; }
    case 'bundle': {   // the bundle in my hand: it shakes
      const P = { cx: -.4, cz: 1.5, F: 900, hy: 820, vx: 540, camH: 1.5 }; screen(); SCG.setTransform(1, 0, 0, 1, 0, 0); SCG.save(); SCG.scale(1 / 3, 1 / 3); PL.garages(SCG, P); SCG.restore(); g.drawImage(SC, 0, 0, W, H);
      const tr = Math.sin(t * 41) * .05 + Math.sin(t * 27) * .035, jx = Math.sin(t * 23) * 8, jy = Math.cos(t * 31) * 8; g.save(); g.translate(jx, jy);
      person(g, 540, 2350, 2.0, { pose: { arms: [[-.08, -.1], [.4 + tr, -2.2 + tr * 1.5]], armsFront: [0, 1], headTilt: .14 + tr * .3 }, face: { e: 'scared', lookY: 1.3, look: -.2, sweat: 1 },
        holdItem: { hand: 1, draw: (c, pt) => PL.bundle(c, pt[0] - 10, pt[1] - 8, 1.25, .35 + tr) } }); g.restore();
      grade('rgba(255,140,110,.16)', .6); O.push(() => { tint('rgba(0,0,0,A)', .12); tint('rgba(150,0,0,A)', .35 * (1 - ss(seg(dt, .2, .9)))); stamp('ЗАКЛАДКИ', 470, 330, '#ff3b3b', ss(seg(dt, .1, .4)), 90); });
      break; }
    case 'paranoia': {
      if (dt < 3.1) {   // the street: every passer-by looks like a policeman, every car follows me
        const P = { cx: -3.0 + Math.sin(dt) * .1, cz: -dt * 1.25, F: 900, hy: 760, vx: 540, camH: 1.6 }, Za = P.cz + 3.3, Xa = -4.4; screen(); PL.street(g, P, t);
        const on = Math.floor(t * 6) % 2 ? 1 : -1, cs = z => 1.5 * P.F / (z - P.cz) / 270, look = X => clamp((Xa - X) * .5, -1.4, 1.4);
        const man = (X, Z, lk, o = {}) => [Z, () => { const p = PL.pj(P, X, .12, Z); if (p) person(g, p[0], p[1], PL.personScale(P, Z), { look: LOOKS[lk], ...o, face: { e: o.e || 'neutral', look: look(X), lookY: o.lookY || 0 }, pose: { turn: look(X) * .35, ...(o.pose || {}) } }); }];
        const zw = 27 - dt * 1.3, zm = Za + 6.5, zc = Za + 9.5 - dt * .5;
        const items = [
          [21, () => { const p = PL.pj(P, 1.8, 0, 21); PL.carFront(g, p[0], p[1], cs(21), { col: '#e8ecf4', police: on, lights: 1 }); }],
          man(3.7, 19, 'cop', { pose: { arms: [[-.1, -.1], [.3, 1.2]], armsFront: [0, 1] } }),
          [11, () => { const p = PL.pj(P, 2.3, 0, 11); PL.carFront(g, p[0], p[1], cs(11), { col: '#7a2a2a', lights: 0 }); }],
          man(4.3, 18, 'man2', { e: 'angry', pose: { arms: [[-.1, -.1], [.15, .2]] } }), man(5.0, 19.5, 'wom2', { e: 'worry' }),
          man(5.4, 23, 'kid1', { e: 'neutral', holdPhone: 1, screen: { lit: 1 }, pose: { arms: [[-.1, -.1], [-.3, -2.3]], armsFront: [0, 1] } }),
          man(4.6, zw, 'wom1', { pose: walk(dt * 7, .8) }), man(5.4, zw + 6, 'kid5', { pose: walk(dt * 7 + 2, .8) }),
          man(-5.7, zm, 'man3', { e: 'neutral', pose: walk(dt * 7.4 + 1.5, .9) }), man(-3.7, Za + 11, 'kid4', { e: 'neutral', pose: walk(dt * 7.4 + .7, .8) }),
          man(-6.1, 8.5, 'man1', { holdPhone: 1, screen: { lit: 1 }, lookY: .3, pose: { arms: [[-.1, -.1], [-.3, -2.3]], armsFront: [0, 1] } }),
          man(-6.0, 15, 'man2', { e: 'neutral' }),
          [zc, () => { const p = PL.pj(P, -1.5, 0, zc); PL.carFront(g, p[0], p[1], cs(zc), { lights: 1, beam: 1 }); }],
          [Za, () => { const p = PL.pj(P, Xa, .12, Za); person(g, p[0], p[1], PL.personScale(P, Za), { pose: { ...walk(dt * 7.4, .9), turn: Math.sin(dt * 2.4) * .7 }, face: { e: 'scared', look: Math.sin(dt * 2.4) * 1.4 } }); }]];
        items.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
        grade('rgba(40,30,110,.35)', .55); O.push(() => tint('rgba(150,0,0,A)', .07 + .07 * (.5 + .5 * Math.sin(t * 8)))); }
      else if (dt < 5.0) {   // into our yard: I walk to the birch, squat down and leave it in the snow (one continuous shot)
        const d = dt - 3.1, k = Math.min(1, d / 1.1), u2 = d / 1.9; cam(K(u2, 860, 930), K(u2, 1220, 1335), K(u2, 1.2, 1.7), t, .3); PL.yard(g, {});
        const sq = ss(seg(d, 1.15, 1.45)), r = ss(seg(d, 1.4, 1.6)), rel = d > 1.62, hipY = lerp(-470, -290, sq), tk = clamp((-255 - hipY) / 215, .16, 1);
        if (rel) { const f = eo(seg(d, 1.62, 1.72)); PL.bundle(g, 860, lerp(1360, 1440, f), .5, .4 + f * .3); }
        const wp = walk(d * 7, .9 * (1 - ss(seg(d, .95, 1.15))));
        person(g, lerp(560, 1010, k), lerp(1300, 1460, k), lerp(.5, .66, k), { pose: sq > 0 ? { hipY: lerp(-470, -262, sq), thighKs: [1, lerp(1, .3, sq)], shinKs: [lerp(1, .06, sq), 1], noShoe: [sq > .7, 0], legs: [[lerp(.02, -.08, sq), 0], [lerp(-.02, .14, sq), lerp(0, -.14, sq)]], arms: [[lerp(-.1, -.5, r), lerp(-.1, -.05, r)], [.15, .25]], armsFront: [1, 0], headTilt: .1 * sq, lean: -.06 * sq } : wp,
          face: { e: sq > 0 ? 'scared' : 'worry', look: -.6 - .4 * sq, lookY: 1.2 * sq }, holdItem: !rel ? { hand: 0, draw: (c, pt) => PL.bundle(c, pt[0], pt[1], .8, .3) } : undefined });
        grade('rgba(20,30,90,.4)', .55); }
      else {   // … and take a photo of it
        const d = dt - 5.0, shut = ss(seg(d, .9, 1.0)) * (1 - ss(seg(d, 1.0, 1.3))); cam(860, K(d / 1.5, 1412, 1422), 3.6, t, .7); PL.yard(g, {}); PL.bundle(g, 860, 1440, .5, .7);
        grade('rgba(20,30,90,.35)', .5);
        O.push(() => { focusBox(546, 1020, lerp(150, 100, ss(seg(d, .2, .5))), seg(d, .15, .3)); cameraUI(t, shut, 'ФОТО', null); flash(shut * .9); }); }
      break; }
    case 'threat': {   // I type «I won't do it any more» … and he sends my own selfie and my address
      room(t, { e: dt < 2.4 ? 'worry' : 'scared', lookY: 1, look: .4, sweat: dt > 2.4 ? 1 : 0 }, [640, 920, 1.25], [590, 860, 1.45], u, { lamp: .4, sh: dt > 2.4 ? 1.2 : .4 });
      const typed = dt < 2.0 ? 'Я больше не буду'.slice(0, Math.floor(clamp((dt - .3) * 9, 0, 16))) : '';
      O.push(() => { const sh = dt > 2.4 ? Math.sin(t * 30) * 4 : 0; g.save(); g.translate(sh, 0); phoneCard(() => chat(dt + 10, t, 'Куратор', 'в сети', 'cat', [[0, { text: 'Завтра — 10 адресов.' }], [12.4, { text: '', img: selfieMsg, ih: 560 }], [14.2, { text: 'Мкр. Самал, д. 7, подъезд 2, кв. 34.\nМама дома? 🙂' }]], typed), 1); g.restore();
        if (dt > 2.4) tint('rgba(120,0,0,A)', .16 + .08 * Math.sin(t * 8)); });
      break; }
    case 'noway': { soft(c => { PL.yard(c, {}); PL.car(c, 1250, 1460, .9, {}); }, K(u, 1150, 1250), K(u, 1200, 1330), K(u, 1.2, 1.5));
      O.push(() => { tint('rgba(70,0,0,A)', .55); vignette(.8); avatar(470, 560, 130, 'cat'); bigText('ТЕПЕРЬ ТЫ С НАМИ.', 860, 78, '#fff', ss(seg(dt, .1, .4))); bigText('УЙТИ НЕЛЬЗЯ.', 980, 100, '#ff3a3a', ss(seg(dt, .7, 1.0)), dt % .7 < .1 ? dt : 0); });
      break; }
    default: { screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  }
  return O;
}
let ZOOM = null;

// the choice cards and the selfie, drawn once
function makeSnaps() {
  snapCanvas('selfie', 540, 720, (q) => selfie(q, 0, 0, 540, 720, 0));
  snapCanvas('cardA', 920, 440, (q, w, h) => {   // А: block the Куратор and change the number — me on the bed, determined, a new SIM card
    setCam(q, 560, 980, .62, w, h); PL.bedroom(q, { lamp: 1 }); armanBed(q, { e: 'determined', lookY: 1, look: .4 });
    q.setTransform(1, 0, 0, 1, 0, 0); const g0 = g; g = q; avatar(640, 190, 92, 'cat'); g = g0;
    q.lineWidth = 18; q.strokeStyle = '#ff3a3a'; q.beginPath(); q.arc(640, 190, 104, 0, TAU); q.stroke(); q.beginPath(); q.moveTo(640 - 74, 190 + 74); q.lineTo(640 + 74, 190 - 74); q.stroke();
    q.save(); q.translate(835, 230); q.rotate(.18); q.beginPath(); q.moveTo(-50, -66); q.lineTo(26, -66); q.lineTo(50, -42); q.lineTo(50, 66); q.lineTo(-50, 66); q.closePath(); q.fillStyle = '#f2f2f6'; q.fill(); q.lineWidth = 6; q.strokeStyle = '#2a1c22'; q.stroke();
    q.beginPath(); q.roundRect(-30, -20, 60, 56, 8); q.fillStyle = '#e8c04a'; q.fill(); q.lineWidth = 4; q.stroke(); q.beginPath(); q.moveTo(-30, 8); q.lineTo(30, 8); q.moveTo(0, -20); q.lineTo(0, 36); q.stroke(); q.restore();
    q.font = '900 34px Rubik'; q.textAlign = 'center'; q.fillStyle = '#fff'; q.lineWidth = 8; q.strokeStyle = '#000'; q.strokeText('ЗАБЛОКИРОВАН', 620, 345, 260); q.fillText('ЗАБЛОКИРОВАН', 620, 345, 260); });
  snapCanvas('cardB', 920, 440, (q, w, h) => {   // Б: go out on the «shift» — alone on the night street, the black car behind
    const P = { cx: -4.3, cz: 0, F: 520, hy: 150, vx: 460, camH: 1.6 }; PL.street(q, P, 0);
    const pc = PL.pj(P, -1.6, 0, 12); PL.car(q, pc[0], pc[1], 1.45 * P.F / 12 / 250, { lights: 1 });
    const pa = PL.pj(P, -4.4, .12, 4.2); person(q, pa[0], pa[1], PL.personScale(P, 4.2), { pose: walk(1.2, .8), face: { e: 'worry', look: -.5 } }); });
}
function cardA(t, x, y, w, h) { if (SNAP.cardA) g.drawImage(SNAP.cardA, x, y, w, h); g.fillStyle = `rgba(40,90,255,${.1 + .08 * Math.sin(t * 9)})`; g.fillRect(x, y, w, h); }
function cardB(t, x, y, w, h) { if (SNAP.cardB) g.drawImage(SNAP.cardB, x, y, w, h); }
function choice2(t) {
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 70px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('ЧТО МНЕ ДЕЛАТЬ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('ЧТО МНЕ ДЕЛАТЬ?', W / 2 - 70, 250); g.restore();
  const C = [['А', 'ЗАБЛОКИРОВАТЬ И СМЕНИТЬ НОМЕР', '#e8443c', cardA], ['Б', 'ВЫЙТИ НА СМЕНУ', '#2a7ae8', cardB]];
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
const CUTS = (() => { let c = null; return () => c || (c = [...BEATS.slice(1).map(([, n]) => b0(n)), b0('shoes') + 1.8, b0('mom') + 1.5, b0('passport') + 1.7, b0('passport') + 4.2, b0('paranoia') + 3.1, b0('paranoia') + 5.0, b0('window') + 1.5]); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: at('hook', .35), type: 'pop' }, { t: at('hook', .4), type: 'sting' }, { t: at('hook', 1.6), type: 'hit' });
  ev.push({ t: at('intro', 3.0), type: 'sting' }); for (const o of [.3, 2.1, 3.6]) ev.push({ t: at('offer', o), type: 'pop' }); 
  for (const o of [.2, 1.3, 2.4]) ev.push({ t: at('curator', o), type: 'pop' }); ev.push({ t: at('curator', 2.9), type: 'sting' }); ev.push({ t: at('passport', .2), type: 'pop' }); ev.push({ t: at('passport', .9), type: 'pop' }); ev.push({ t: at('passport', 3.2), type: 'click' }); ev.push({ t: at('passport', 4.3), type: 'pop' });
  ev.push({ t: at('mistake', .6), type: 'hit' }); ev.push({ t: at('garages', .3), type: 'pop' }); ev.push({ t: at('garages', 0), type: 'steps', d: 3.0, slow: 1 }); ev.push({ t: at('bundle', .12), type: 'hit' }); ev.push({ t: at('bundle', 0), type: 'heart', d: b1('paranoia') - b0('bundle') });
  ev.push({ t: at('paranoia', 0), type: 'steps', d: 3.0 }); ev.push({ t: at('paranoia', 3.1), type: 'steps', d: 1.2, slow: 1 }); ev.push({ t: at('paranoia', 5.9), type: 'click' }); ev.push({ t: at('paid', .3), type: 'pop' }); for (const o of [.2, .8, 2.2]) ev.push({ t: at('easy', o), type: 'pop' });
  for (let x = at('threat', .3); x < at('threat', 2.0); x += .11) ev.push({ t: x, type: 'click' }); ev.push({ t: at('threat', 2.4), type: 'sting' }); ev.push({ t: at('threat', 2.5), type: 'heart', d: b1('noway') - at('threat', 2.5) }); ev.push({ t: at('threat', 4.2), type: 'pop' });
  ev.push({ t: at('noway', .8), type: 'hit' }); ev.push({ t: at('window', 1.5), type: 'creak', d: .8 }); ev.push({ t: at('window', 2.0), type: 'sting' });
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
