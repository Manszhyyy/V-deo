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
function curtains(op) { g.save(); for (const sd of [-1, 1]) { const cw = lerp(560, 110, op), x0 = sd < 0 ? 0 : W - cw; const gr = g.createLinearGradient(x0, 0, x0 + cw, 0); const c1 = 'rgba(70,30,48,.98)', c2 = 'rgba(110,50,74,.97)';
  gr.addColorStop(0, sd < 0 ? c1 : c2); gr.addColorStop(1, sd < 0 ? c2 : c1); g.fillStyle = gr; g.fillRect(x0 - 20, -20, cw + 20, H + 40); g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 8; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(x0 + i * cw / 5, 0); g.lineTo(x0 + i * cw / 5, H); g.stroke(); }
  g.lineWidth = 10; g.strokeStyle = '#2a1c22'; g.beginPath(); g.moveTo(sd < 0 ? cw : x0, 0); g.lineTo(sd < 0 ? cw : x0, H); g.stroke(); } g.restore(); }
function winFrame() { g.save(); const fc = '#e8e4dc'; g.fillStyle = fc; g.fillRect(0, 0, W, 60); g.fillRect(0, H - 120, W, 120); g.fillRect(0, 0, 40, H); g.fillRect(W - 40, 0, 40, H); g.fillRect(250, 0, 30, H); g.fillRect(0, 640, 265, 30);
  g.strokeStyle = '#2a1c22'; g.lineWidth = 8; g.strokeRect(40, 60, 210, H - 180); g.strokeRect(280, 60, W - 320, H - 180);
  g.globalCompositeOperation = 'screen'; g.strokeStyle = 'rgba(160,190,255,.10)'; g.lineWidth = 80; g.beginPath(); g.moveTo(300, 900); g.lineTo(900, 200); g.stroke(); g.restore(); }

// ---------------------------------------------------------------- the hero in his room (the same spot for all phone shots)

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
const SNAP = {};
function snapCanvas(name, w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d'); fn(q, w, h); SNAP[name] = c; return c; }

// ---------------------------------------------------------------- classmates
const KIDS_BACK = [[260, 'kid4', 'happy', .3], [640, 'kid5', 'smirk', -.2], [1030, 'kid1', 'neutral', .2], [1400, 'kid2', 'neutral', -.3]];
const KIDS_FRONT = [[250, 'kid3', 'neutral', .4], [1180, 'kid1', 'happy', -.4], [1500, 'kid2', 'neutral', -.2]];
const SIT_LEGS = [[-.06, .06], [.06, -.06]], TK = .22;
function pupil(q, x, gy, s, look, e, turn, t, write) {
  PL.chairBack(q, x, gy, s); const sway = Math.sin(t * 1.3 + x) * .04, wr = write ? Math.sin(t * 9 + x) * .06 : 0;
  person(q, x, gy, s, { look: LOOKS[look], pose: { sit: true, thighK: TK, legs: SIT_LEGS, arms: [[-.25, 2.45], [.25 + wr, -2.45]], armsFront: [1, 1], turn, headTilt: sway + (write ? .12 : 0) }, face: { e, look: turn * 2, lookY: write ? 1.2 : 0 } });
  PL.schoolDesk(q, x, gy, s);
}
function classScene(q, t, heroFace = 'neutral') {
  PL.classroom(q);
  for (const [x, lk, e, tn] of KIDS_BACK) pupil(q, x, 1300, .74, lk, e, tn, t, true);
  pupil(q, KIDS_FRONT[0][0], 1640, .95, KIDS_FRONT[0][1], KIDS_FRONT[0][2], KIDS_FRONT[0][3], t, true);
  const wr = Math.sin(t * 9) * .06;
  PL.chairBack(q, 720, 1640, .95); person(q, 720, 1640, .95, { pose: { sit: true, thighK: TK, legs: SIT_LEGS, arms: [[-.25, 2.45], [.25 + wr, -2.45]], armsFront: [1, 1], headTilt: .1 }, face: { e: heroFace, lookY: 1.1, look: -.2 } }); PL.schoolDesk(q, 720, 1640, .95);
  for (const [x, lk, e, tn] of KIDS_FRONT.slice(1)) pupil(q, x, 1640, .95, lk, e, tn, t, false);
}
// a white box with a tablet drawn on it (no logo)
function tabletBox(q, x, y, s = 1, rot = 0) { q.save(); q.translate(x, y); q.rotate(rot); q.scale(s, s);
  q.beginPath(); q.roundRect(-110, -80, 220, 160, 10); q.fillStyle = '#f4f4f6'; q.fill(); q.lineWidth = 7; q.strokeStyle = '#2a1c22'; q.stroke();
  q.beginPath(); q.roundRect(-62, -58, 124, 116, 10); q.fillStyle = '#20222a'; q.fill(); q.lineWidth = 4; q.stroke();
  const gr = q.createLinearGradient(-54, -50, 54, 50); gr.addColorStop(0, '#7a5cff'); gr.addColorStop(1, '#2ad0c8'); q.beginPath(); q.roundRect(-54, -50, 108, 100, 6); q.fillStyle = gr; q.fill();
  q.fillStyle = 'rgba(255,255,255,.6)'; q.fillRect(-110, -6, 220, 12); q.restore(); }
// a site screenshot filling the 1080×1920 "screen"; y = scroll in screen px
function site(name, y = 0, a = 1) { const im = IMG[name]; if (!im || a <= 0) return; g.save(); g.globalAlpha = a; const h = W * im.height / im.width; g.drawImage(im, 0, -y, W, h); g.restore(); }
function tapDot(x, y, a) { if (a <= 0) return; g.save(); g.globalAlpha = a * (1 - a * .4); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(x, y, 40 + 30 * a, 0, TAU); g.fill(); g.restore(); }
// the chats list: three cafés, my message read, nobody answers
function chatList(dt, t) {
  g.fillStyle = '#0e151d'; g.fillRect(0, 0, W, H); g.fillStyle = '#17212b'; g.fillRect(0, 0, W, 230); statusBar('20:41'); ui('Чаты', 70, 160, 54, '#fff', 700);
  const rows = [['Кофейня у парка', '19:40'], ['Кафе на углу', '19:52'], ['Пекарня и кофе', '20:05']];
  rows.forEach(([nm, tm], i) => { const a = eo(seg(dt, .2 + i * .45, .5 + i * .45)); if (a <= 0) return; const y = 270 + i * 200; g.save(); g.globalAlpha = a; g.translate((1 - a) * 60, 0);
    avatar(120, y + 90, 64, 'cafe'); ui(nm, 220, y + 60, 40, '#fff', 600); ui('Вы: Здравствуйте! Я делаю сайты…', 220, y + 118, 32, '#8a9bab', 500); ui(tm, W - 60, y + 60, 28, '#7d8fa3', 500, 'right'); ui('✓✓', W - 60, y + 118, 30, '#5aa0e6', 600, 'right');
    g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(220, y + 190, W - 220, 2); g.restore(); });
  const k = ss(seg(dt, 2.0, 2.4)); if (k > 0) { g.save(); g.globalAlpha = k; ui('прочитано · без ответа', W / 2, 980, 34, '#ff8a7a', 600, 'center', 1); g.restore(); }
  glare(); }
// the small counter at the top: what I have earned so far
function counter(a) { if (a <= 0) return; g.save(); g.globalAlpha = a; rr(60, 160, 430, 84, 20); g.fillStyle = 'rgba(16,24,46,.9)'; g.fill(); g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.14)'; g.stroke();
  ui('ЗАРАБОТАНО', 92, 202, 28, 'rgba(255,255,255,.7)', 700, 'left', 2); ui('0 ₸', 460, 202, 46, '#ffd23a', 800, 'right'); g.restore(); }

// ---------------------------------------------------------------- the shots (each returns overlay drawers, run in screen space after the picture)
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), D = b1(s) - b0(s), u = clamp(dt / D, 0, 1), O = [];
  if (s !== 'hook' && s !== 'school' && s !== 'gift') O.push(() => counter(ss(seg(t, b0('decide') + .4, b0('decide') + .8))));
  switch (s) {
    case 'hook': {   // night, my room: the only light is the tablet; the title comes up
      room(t, { e: 'determined', lookY: 1, look: .4 }, [430, 860, 1.5], [460, 900, 1.25], u, { lamp: .25, glow: 'rgba(150,120,255,.45)' });
      O.push(() => { const ta = ss(seg(dt, .3, .6)); if (ta > 0) { g.fillStyle = `rgba(6,8,20,${.4 * ta})`; g.fillRect(0, 0, W, H); }
        bigText('СВОИ', 1150, 160, '#fff', ta); bigText('ДЕНЬГИ', 1310, 160, '#ffd23a', ss(seg(dt, .5, .8))); ui('РЕАЛЬНАЯ ИСТОРИЯ · СЕРИЯ 1', W / 2 - 40, 1440, 34, 'rgba(255,255,255,.8)', 700, 'center', 4 * ss(seg(dt, .9, 1.2))); });
      break; }
    case 'school': {   // the class: everyone writes; the camera finds me
      cam(K(u, 1150, 760), K(u, 1170, 1250), K(u, 1.1, 1.45), t, .3); classScene(g, t, 'neutral'); grade('rgba(255,230,190,.2)', .35);
      O.push(() => tag('ЭТО Я', '14 ЛЕТ · 8 КЛАСС', 70, 300, ss(seg(dt, .3, .6))));
      break; }
    case 'gift': {   // the kitchen: dad hands me a box with a tablet
      cam(K(u, 900, 960), K(u, 1080, 1120), K(u, 1.2, 1.32), t, .3); PL.kitchen(g);
      const rx = Math.sin(dt * 2) * .03;
      person(g, 1190, 1700, 1.02, { look: LOOKS.dad, flip: true, pose: { arms: [[-.1, -.1], [1.0 + rx, .55]], armsFront: [0, 1], headTilt: .04 }, face: { e: 'happy', look: 1 } });
      person(g, 720, 1700, .9, { pose: { arms: [[-.1, -.1], [1.05, .5]], armsFront: [0, 1], headTilt: -.05 }, face: { e: dt < 1.2 ? 'shock' : 'happy', look: 1, lookY: .4 } });
      tabletBox(g, 960, 1150, .9, -.04);
      grade('rgba(255,170,90,.18)', .5); O.push(() => tag('ПАПА', 'ПОДАРИЛ ПЛАНШЕТ', 70, 300, ss(seg(dt, .3, .6))));
      break; }
    case 'decide': {   // on the bed with the tablet: I decide to earn it back
      room(t, { e: 'determined', lookY: 1, look: .4 }, [480, 930, 1.2], [440, 880, 1.36], u, { lamp: .8 });
      O.push(() => bigCard('ЦЕЛЬ', 'заработать самому', 1170, '#ffd23a', ss(seg(dt, .9, 1.3)), 120));
      break; }
    case 'day': {   // the day: lessons, then training in the yard
      const half = D * .48;
      if (dt < half) { cam(720, K(dt / half, 1230, 1250), K(dt / half, 1.35, 1.45), t, .3); classScene(g, t, 'determined'); grade('rgba(255,230,190,.2)', .35);
        O.push(() => tag('ДНЁМ', 'ШКОЛА · УРОКИ', 70, 300, ss(seg(dt, .1, .3)))); }
      else { const d = dt - half, k = clamp(d / (D - half), 0, 1); cam(K(k, 860, 820), K(k, 1250, 1330), K(k, 1.15, 1.35), t, .6); PL.yard(g, {});
        person(g, lerp(700, 780, k), lerp(1330, 1520, k), lerp(.55, .78, k), { pose: walk(d * 11, 1.3), face: { e: 'determined', look: 0 } });
        grade('rgba(255,150,120,.16)', .5); O.push(() => tag('ПОТОМ', 'ТРЕНИРОВКА', 70, 300, ss(seg(d, .05, .25)))); }
      break; }
    case 'night': {   // evening: the tablet and the AI — a chat where I ask for a site
      room(t, { e: 'smirk', lookY: 1, look: .4 }, [620, 900, 1.25], [600, 880, 1.36], u, { lamp: .6, glow: 'rgba(150,120,255,.45)' });
      O.push(() => phoneCard(() => chat(dt, t, 'Нейросеть', 'в сети', 'ai', [[.3, { me: 1, text: 'Сделай сайт для кофейни.\nТёмный, дорогой, с меню.' }], [2.0, { text: 'Готово ✨ Вот первая версия.' }], [3.4, { me: 1, text: 'Добавь заказ в один тап' }]], ''), eo(seg(dt, 0, .45)), { top: 330 }));
      break; }
    case 'cafe': case 'sites': {   // my real sites, on the tablet screen
      soft(c => { PL.bedroom(c, { lamp: .5 }); heroBed(c, { e: 'happy', lookY: 1, look: .4 }); }, 600, 900, 1.3);
      screen(); g.fillStyle = 'rgba(6,8,20,.55)'; g.fillRect(0, 0, W, H);
      const ws = WORDS.v7 || [], ia = ws.findIndex((w, j) => j > 0 && w[0] === 'А'), split = s === 'sites' ? (ia > 0 ? ws[ia][1] + .1 : D / 2) : D * .55;
      const label = s === 'cafe' ? ['САЙТ №1', 'КОФЕЙНЯ'] : dt < split ? ['САЙТ №2', 'БАРБЕРШОП'] : ['САЙТ №3', 'QR-МЕНЮ'];
      O.push(() => { phoneCard(() => {
          if (s === 'cafe') { const f = ss(seg(dt, split - .2, split + .2)); site('cafe', 0, 1); site('cafe2', 0, f); tapDot(260, 1335, seg(dt, split - .6, split - .2) * (1 - f)); }
          else { const f = ss(seg(dt, split - .2, split + .2)), d2 = clamp(dt / split, 0, 1); site('barber', K(d2, 0, 0), 1 - f); site('barber2', 0, ss(seg(dt, split * .55, split * .75)) * (1 - f)); site('menu', K(seg(dt, split, D), 0, 0), f); }
          glare(); }, eo(seg(dt, 0, .4)), { top: 440, cx: 470, rot: .02 });
        const la = ss(seg(dt, .15, .45)), lb = s === 'sites' ? ss(seg(dt, split, split + .3)) : 1;
        tag(label[0], label[1], 70, 270, s === 'sites' && dt >= split ? lb : la); });
      break; }
    case 'problem': {   // it looks cool … but
      room(t, { e: 'worry', lookY: 1, look: .4 }, [440, 880, 1.3], [420, 860, 1.5], u, { lamp: .45 });
      break; }
    case 'zero': {   // zero orders, zero tenge
      soft(c => { PL.bedroom(c, { lamp: .4 }); heroBed(c, { e: 'sad', lookY: 1, look: .4 }); }, 580, 860, 1.5);
      O.push(() => { tint('rgba(40,0,10,A)', .5); vignette(.75); bigCard('0 ₸', 'заработано', 800, '#ff4a4a', ss(seg(dt, .2, .5)), 170); stamp('ЗАКАЗОВ: 0', 470, 1130, '#ff4a4a', ss(seg(dt, 1.0, 1.3)), 70); });
      break; }
    case 'wrote': {   // I wrote to three cafés — read, no answer
      room(t, { e: 'worry', lookY: 1, look: .4 }, [620, 900, 1.28], [600, 880, 1.38], u, { lamp: .5 });
      O.push(() => phoneCard(() => chatList(dt, t), eo(seg(dt, 0, .45)), { top: 330 }));
      break; }
    case 'step': {   // morning: I go out again, step by step
      const k = clamp(dt / D, 0, 1); cam(K(k, 860, 830), K(k, 1240, 1320), K(k, 1.15, 1.4), t, .4); PL.yard(g, {});
      person(g, lerp(690, 760, k), lerp(1330, 1500, k), lerp(.55, .75, k), { pose: walk(dt * 7.2, .9), face: { e: 'determined', look: 0 } });
      grade('rgba(255,170,130,.28)', .45);
      O.push(() => bigText('НЕ СДАЮСЬ', 1110, 120, '#fff', ss(seg(dt, 1.6, 2.0))));
      break; }
    default: { screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  }
  return O;
}
let ZOOM = null;

// the choice cards, drawn once
function makeSnaps() {
  snapCanvas('cardA', 920, 440, (q, w, h) => {   // А: go to a café in person and show the site on the tablet
    const P = { cx: -4.0, cz: 0, F: 520, hy: 150, vx: 460, camH: 1.6 }; PL.street(q, P, 0);
    const pf = PL.pj(P, -5.2, 2.4, 6); q.font = '900 46px Rubik'; q.textAlign = 'center'; q.fillStyle = '#ffd890'; q.shadowColor = '#ffb040'; q.shadowBlur = 30; q.fillText('КАФЕ', pf[0], pf[1]); q.shadowBlur = 0;
    const pm = PL.pj(P, -3.0, .12, 4.6); person(q, pm[0], pm[1], PL.personScale(P, 4.6), { look: LOOKS.man2, flip: true, face: { e: 'smirk', look: 1, lookY: .6 }, pose: { arms: [[-.1, -.1], [.15, .2]] } });
    const pa = PL.pj(P, -4.6, .12, 4.2); person(q, pa[0], pa[1], PL.personScale(P, 4.2), { pose: { arms: [[-.1, -.1], [1.1, .4]], armsFront: [0, 1] }, face: { e: 'happy', look: 1 }, holdPhone: 1, screen: { tablet: 1, lit: 1, col: '#2a2a30', rot: -.2 } });
    q.fillStyle = 'rgba(255,190,120,.12)'; q.fillRect(0, 0, w, h); });
  snapCanvas('cardB', 920, 440, (q, w, h) => {   // Б: film a video about my site and wait for clients
    setCam(q, 560, 980, .62, w, h); PL.bedroom(q, { lamp: 1 }); heroBed(q, { e: 'happy', lookY: 1, look: .4 });
    q.setTransform(1, 0, 0, 1, 0, 0); q.fillStyle = '#ff3030'; q.beginPath(); q.arc(600, 120, 26, 0, TAU); q.fill(); q.font = '900 56px Rubik'; q.fillStyle = '#fff'; q.lineWidth = 8; q.strokeStyle = '#000'; q.textBaseline = 'middle'; q.strokeText('REC', 640, 122); q.fillText('REC', 640, 122);
    q.save(); q.translate(720, 290); q.beginPath(); q.roundRect(-90, -55, 130, 110, 16); q.fillStyle = '#f2f2f6'; q.fill(); q.lineWidth = 6; q.strokeStyle = '#2a1c22'; q.stroke(); q.beginPath(); q.moveTo(40, -20); q.lineTo(100, -50); q.lineTo(100, 50); q.lineTo(40, 20); q.closePath(); q.fill(); q.stroke(); q.restore(); });
}
function cardA(t, x, y, w, h) { if (SNAP.cardA) g.drawImage(SNAP.cardA, x, y, w, h); }
function cardB(t, x, y, w, h) { if (SNAP.cardB) g.drawImage(SNAP.cardB, x, y, w, h); }
function choice2(t) {
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 64px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('ЧТО ДЕЛАТЬ ДАЛЬШЕ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('ЧТО ДЕЛАТЬ ДАЛЬШЕ?', W / 2 - 70, 250); g.restore();
  const C = [['А', 'ПОЙТИ В КАФЕ ЛИЧНО', '#e8443c', cardA], ['Б', 'СНЯТЬ ВИДЕО ПРО САЙТ', '#2a7ae8', cardB]];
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
const CUTS = (() => { let c = null; return () => c || (c = [...BEATS.slice(1).map(([, n]) => b0(n)), b0('day') + (b1('day') - b0('day')) * .48]); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: at('hook', .3), type: 'sting' }); ev.push({ t: at('gift', .3), type: 'pop' });
  ev.push({ t: at('decide', .9), type: 'hit' }); ev.push({ t: at('day', 0), type: 'beat', d: b1('day') - b0('day') + .4, bpm: 124 }); ev.push({ t: at('day', (b1('day') - b0('day')) * .48), type: 'steps', d: (b1('day') - b0('day')) * .52 });
  for (const o of [.3, 2.0, 3.4]) ev.push({ t: at('night', o), type: 'pop' }); for (let x = at('night', .05); x < at('night', .3); x += .06) ev.push({ t: x, type: 'click' });
  ev.push({ t: at('cafe', .2), type: 'pop' }); ev.push({ t: at('sites', .2), type: 'pop' });
  ev.push({ t: at('zero', .2), type: 'hit' }); ev.push({ t: at('zero', 1.0), type: 'thud' });
  for (const o of [.2, .65, 1.1]) ev.push({ t: at('wrote', o), type: 'pop' }); ev.push({ t: at('step', 0), type: 'steps', d: b1('step') - b0('step') });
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
