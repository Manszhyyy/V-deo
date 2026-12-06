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

// ---------------------------------------------------------------- Бит: a small hovering helper bot (our own character), drawn in screen space
const talkOf = (t, who) => { for (const v of VO) if (v.who === who && t >= v.t && t < v.t + (DURS[v.id] ?? 2)) return .5 + .5 * Math.abs(Math.sin((t - v.t) * 13)) * (.6 + .4 * Math.sin((t - v.t) * 5.3)); return 0; };
function bot(x, y, r, t, e = 'neutral', a = 1) {
  if (a <= 0 || r <= 0) return; const OL = '#1c1424', by = y + Math.sin(t * 2.4) * r * .07, talk = talkOf(t, 'b'), blink = ((t + 1.3) % 3.1) < .12;
  g.save(); g.globalAlpha = Math.min(1, a * 1.3); g.translate(x, by); const k = .6 + .4 * eo(a); g.scale(k, k); g.lineJoin = 'round';
  g.save(); g.globalAlpha *= .45; g.fillStyle = 'rgba(90,230,255,.6)'; g.beginPath(); g.ellipse(0, r * 1.55 - (by - y), r * .75, r * .15, 0, 0, TAU); g.fill(); g.restore();   // hover light below
  g.lineWidth = r * .08; g.strokeStyle = OL; g.beginPath(); g.moveTo(0, -r * .9); g.quadraticCurveTo(r * .2, -r * 1.2, r * .08, -r * 1.42); g.stroke();   // antenna
  g.beginPath(); g.arc(r * .08, -r * 1.5, r * .14, 0, TAU); g.fillStyle = e === 'alarm' ? '#ff4a4a' : '#5ff2d0'; g.fill(); g.lineWidth = r * .06; g.stroke();
  for (const s of [-1, 1]) { g.beginPath(); g.roundRect(s > 0 ? r * .9 : -r * 1.14, -r * .3, r * .24, r * .56, r * .1); g.fillStyle = '#8fa6bf'; g.fill(); g.lineWidth = r * .06; g.stroke(); }   // ear pods
  const gr = g.createLinearGradient(0, -r, 0, r); gr.addColorStop(0, '#f4f8fc'); gr.addColorStop(1, '#c2d1e2');
  g.beginPath(); g.roundRect(-r, -r * .95, r * 2, r * 1.8, r * .6); g.fillStyle = gr; g.fill(); g.lineWidth = r * .09; g.stroke();   // head
  g.beginPath(); g.roundRect(-r * .74, -r * .66, r * 1.48, r * 1.08, r * .38); g.fillStyle = '#111a2b'; g.fill(); g.lineWidth = r * .05; g.stroke();   // face screen
  const C = e === 'alarm' ? '#ff6a6a' : '#6ff0ff'; g.fillStyle = C; g.strokeStyle = C; g.shadowColor = C; g.shadowBlur = r * .25; g.lineWidth = r * .09; g.lineCap = 'round';
  for (const s of [-1, 1]) { const ex = s * r * .34, ey = -r * .2;
    if (blink && e !== 'happy') { g.beginPath(); g.moveTo(ex - r * .12, ey); g.lineTo(ex + r * .12, ey); g.stroke(); continue; }
    if (e === 'happy') { g.beginPath(); g.arc(ex, ey + r * .06, r * .13, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); continue; }
    if (e === 'smug' || (e === 'smirk' && s > 0)) { g.beginPath(); g.moveTo(ex - r * .13, ey); g.lineTo(ex + r * .13, ey); g.stroke(); g.beginPath(); g.ellipse(ex, ey + r * .03, r * .12, r * .07, 0, 0, Math.PI); g.fill(); continue; }
    const big = e === 'alarm' ? 1.3 : 1; g.beginPath(); g.roundRect(ex - r * .09 * big, ey - r * .14 * big, r * .18 * big, r * .28 * big, r * .09); g.fill(); }
  const my = r * .2;   // mouth: open while Бит speaks
  if (talk > 0) { g.beginPath(); g.ellipse(0, my, r * .17, r * (.04 + .1 * talk), 0, 0, TAU); g.fill(); }
  else if (e === 'alarm') { g.beginPath(); g.ellipse(0, my, r * .1, r * .1, 0, 0, TAU); g.stroke(); }
  else { g.beginPath(); if (e === 'smug' || e === 'smirk') { g.moveTo(-r * .14, my); g.quadraticCurveTo(r * .04, my + r * .1, r * .2, my - r * .07); } else g.arc(0, my - r * .1, r * .18, Math.PI * .2, Math.PI * .8); g.stroke(); }
  g.shadowBlur = 0; g.fillStyle = 'rgba(255,120,150,.45)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * r * .62, r * .5, r * .13, r * .07, 0, 0, TAU); g.fill(); }   // cheeks
  g.restore();
}

// ---------------------------------------------------------------- the terminal card where the tips show up
// L = [{ at, s, c, typed, sz, gap }] — typed lines appear letter by letter
function termCard(a, L, dt, o = {}) {
  if (a <= 0) return; const x = o.x ?? 60, y = o.y ?? 450, w = o.w ?? 830, h = o.h ?? 720;
  g.save(); g.globalAlpha = Math.min(1, a * 1.4); g.translate(0, (1 - a) * 120);
  g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 50; g.shadowOffsetY = 20; rr(x, y, w, h, 34); g.fillStyle = '#0d1117'; g.fill(); g.shadowColor = 'transparent';
  g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.16)'; g.stroke();
  g.save(); rr(x, y, w, h, 34); g.clip(); g.fillStyle = '#161b24'; g.fillRect(x, y, w, 84);
  ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { g.beginPath(); g.arc(x + 46 + i * 40, y + 42, 12, 0, TAU); g.fillStyle = c; g.fill(); });
  g.font = `700 30px ${MONO}`; g.fillStyle = 'rgba(255,255,255,.55)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.title || 'claude code', x + w / 2 + 40, y + 43);
  let ly = y + 150, last = null; g.textAlign = 'left';
  for (const l of L) { if (dt < l.at) continue; let s = l.s; if (l.typed) { const n = Math.floor((dt - l.at) * 30); s = s.slice(0, n); last = { s, ly, sz: l.sz || 52, done: n >= l.s.length }; }
    g.font = `800 ${l.sz || 52}px ${MONO}`; const ap = l.typed ? 1 : eo(seg(dt, l.at, l.at + .2)); g.globalAlpha = Math.min(1, a * 1.4) * ap; g.fillStyle = l.c || '#e6edf3'; g.fillText(s, x + 44, ly); g.globalAlpha = Math.min(1, a * 1.4);
    if (l.box) { g.font = `800 ${l.sz || 52}px ${MONO}`; const tw = g.measureText(l.s).width; g.lineWidth = 4; g.strokeStyle = l.box; rr(x + 30, ly - (l.sz || 52) * .8, tw + 30, (l.sz || 52) * 1.6, 12); g.stroke(); }
    ly += l.gap ?? 80; }
  if (last && Math.floor(dt * 2.4) % 2 === 0) { g.font = `800 ${last.sz}px ${MONO}`; g.fillStyle = '#e6edf3'; g.fillRect(x + 48 + g.measureText(last.s).width, last.ly - last.sz * .5, last.sz * .55, last.sz); }
  if (o.extra) o.extra(x, y, w, h);
  g.restore(); g.restore();
}
// the room behind the card: soft and dark, the hero still there
function backRoom(t, face) { soft(c => { PL.bedroom(c, { lamp: .6 }); heroBed(c, face); }, 520, 900, 1.25); screen(); g.fillStyle = 'rgba(6,8,20,.6)'; g.fillRect(0, 0, W, H); vignette(.6); }
const TIPS = [['НЕТ CLAUDE.MD'], ['«СДЕЛАЙ КРАСИВО»'], ['ОДИН ЧАТ НА ВСЁ'], ['СРАЗУ В КОД'], ['КЛЮЧИ В КОДЕ']];
const GREEN = '#3ae08a', RD = '#ff4a4a';
function bar(x, y, w, f, col, label) { rr(x, y, w, 34, 17); g.fillStyle = 'rgba(255,255,255,.1)'; g.fill(); rr(x, y, Math.max(34, w * f), 34, 17); g.fillStyle = col; g.fill();
  g.font = `800 34px ${MONO}`; g.fillStyle = '#e6edf3'; g.textBaseline = 'middle'; g.fillText(label, x, y - 36); g.textAlign = 'right'; g.fillStyle = col; g.fillText(Math.round(f * 100) + '%', x + w, y - 36); g.textAlign = 'left'; }

// ---------------------------------------------------------------- the shots (each returns overlay drawers, run in screen space after the picture)
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), D = b1(s) - b0(s), u = clamp(dt / D, 0, 1), O = [];
  const tipTag = (n, fix) => O.push(() => tag(fix ? 'КАК НАДО' : `ОШИБКА №${n}`, fix ? fix : TIPS[n - 1][0], 70, 260, ss(seg(dt, .1, .4)), fix ? GREEN : n === 5 ? RD : '#ffd23a'));
  const smallBot = (e = 'neutral') => O.push(() => bot(905, 335, 50, t, e, 1));
  switch (s) {
    case 'hook': {   // the guy at night, the tablet throws errors at him
      room(t, { e: 'angry', lookY: 1, look: .4 }, [450, 880, 1.45], [430, 860, 1.6], u, { lamp: .35, glow: 'rgba(255,90,90,.45)' });
      O.push(() => { tint('rgba(60,0,10,A)', .25 * (.5 + .5 * Math.sin(t * 9)));
        bigText('5 ОШИБОК', 300, 140, '#fff', ss(seg(dt, .15, .45))); bigText('В CLAUDE CODE', 440, 96, '#ffd23a', ss(seg(dt, .4, .7)));
        ['ОШИБКА', 'НЕ РАБОТАЕТ', 'ОШИБКА'].forEach((w, i) => stamp(w, 790 + (i % 2) * 20, 960 + i * 140, RD, ss(seg(dt, .5 + i * .35, .7 + i * .35)), 44)); });
      break; }
    case 'bot': {   // Бит pops up next to him
      room(t, { e: 'worry', lookY: .2, look: 1 }, [520, 900, 1.3], [540, 900, 1.3], u, { lamp: .5, fg: false });
      O.push(() => bot(770, 830, 150, t, dt < .6 ? 'happy' : 'smirk', eo(seg(dt, 0, .35)))); break; }
    case 'e1': case 'e1fix': {
      backRoom(t, { e: 'neutral', lookY: 1, look: .4 }); tipTag(1, s === 'e1fix' ? '/INIT' : null); smallBot(s === 'e1' ? 'neutral' : 'happy');
      const L = s === 'e1' ? [{ at: .3, s: '> продолжи сайт', c: '#e6edf3', typed: 1 }, { at: 1.4, s: 'Какой сайт? Расскажи', c: '#ffb86b' }, { at: 1.9, s: 'о проекте с нуля…', c: '#ffb86b' }, { at: 3.0, s: 'CLAUDE.md — не найден', c: RD, gap: 80 }]
        : [{ at: .1, s: '> /init', c: '#e6edf3', typed: 1, box: GREEN }, { at: .9, s: 'Читаю проект…', c: '#8b949e' }, { at: 1.6, s: '✓ CLAUDE.md создан', c: GREEN }, { at: 2.2, s: '  что за проект,', c: '#e6edf3' }, { at: 2.5, s: '  как запускать,', c: '#e6edf3' }, { at: 2.8, s: '  твои правила', c: '#e6edf3' }];
      O.push(() => termCard(s === 'e1' ? eo(seg(dt, 0, .35)) : 1, L, dt)); break; }
    case 'e1r': case 'e4r': case 'e5r': {   // the guy reacts; Бит beside him
      const face = s === 'e1r' ? 'sad' : s === 'e4r' ? 'happy' : 'shock';
      room(t, { e: face, lookY: .3, look: 1 }, [470, 860, 1.55], [480, 850, 1.65], u, { lamp: .6, fg: false, glow: s === 'e5r' ? 'rgba(255,90,90,.4)' : undefined });
      O.push(() => bot(850, 900, 100, t, s === 'e5r' ? 'smug' : s === 'e4r' ? 'happy' : 'neutral', 1)); break; }
    case 'e2': {
      backRoom(t, { e: 'neutral', lookY: 1, look: .4 }); tipTag(2); smallBot('smirk');
      const fixAt = (WORDS.v6 || []).find(w => /^Пиши/.test(w[0]))?.[1] ?? 2.4;
      O.push(() => termCard(eo(seg(dt, 0, .35)), [{ at: .3, s: '> сделай красиво', typed: 1, box: dt < fixAt ? RD : null }, { at: 1.3, s: '…а что именно? 🤔', c: '#ffb86b' },
        { at: fixAt, s: '> Главная кофейни:', c: GREEN }, { at: fixAt + .3, s: '  тёмный фон, меню', c: GREEN }, { at: fixAt + .6, s: '  на 6 блюд, кнопка', c: GREEN }, { at: fixAt + .9, s: '  «Заказать». Проверь', c: GREEN }, { at: fixAt + 1.2, s: '  на телефоне.', c: GREEN }], dt)); break; }
    case 'e2r': room(t, { e: 'smirk', lookY: .3, look: 1 }, [450, 850, 1.7], [460, 850, 1.75], u, { lamp: .6, fg: false }); break;
    case 'e2b': case 'know': {   // Бит close up
      soft(c => { PL.bedroom(c, { lamp: .6 }); heroBed(c, { e: s === 'know' ? 'shock' : 'neutral', lookY: .3, look: 1 }); }, 640, 900, 1.5); screen(); g.fillStyle = 'rgba(6,8,20,.45)'; g.fillRect(0, 0, W, H); vignette(.6);
      O.push(() => bot(500, 860, 250 + 20 * u, t, s === 'know' ? 'smug' : 'smirk', 1)); break; }
    case 'e3': case 'e3fix': {
      backRoom(t, { e: s === 'e3' ? 'tired' : 'happy', lookY: 1, look: .4 }); tipTag(3, s === 'e3fix' ? '/CLEAR · /COMPACT' : null); smallBot(s === 'e3' ? 'alarm' : 'happy');
      const clr = (WORDS.v11 || [])[2]?.[1] ?? 1, cmp = (WORDS.v11 || [])[5]?.[1] ?? 3;
      const f = s === 'e3' ? lerp(.35, .97, eio(seg(dt, .4, 2.6))) : dt < clr + .3 ? .97 : .03;
      const L = s === 'e3' ? [{ at: .3, s: 'сайт → игра → домашка', c: '#e6edf3' }, { at: .9, s: '→ опять сайт → …', c: '#e6edf3' }, { at: 2.6, s: 'ответы всё хуже 😵', c: RD }]
        : [{ at: clr - .2, s: '> /clear', typed: 1, box: GREEN }, { at: clr + .5, s: '✓ новый чат', c: GREEN }, { at: cmp - .2, s: '> /compact', typed: 1, box: GREEN }, { at: cmp + .5, s: '✓ разговор сжат', c: GREEN }];
      O.push(() => termCard(s === 'e3' ? eo(seg(dt, 0, .35)) : 1, L, dt, { extra: (x, y, w, h) => bar(x + 44, y + h - 90, w - 88, f, f > .8 ? RD : f > .5 ? '#febc2e' : GREEN, 'память чата') })); break; }
    case 'e4': {
      backRoom(t, { e: 'neutral', lookY: 1, look: .4 }); tipTag(4); smallBot('happy');
      const st = (WORDS.v12 || []).find(w => /^Нажми/.test(w[0]))?.[1] ?? 2.5;
      O.push(() => { termCard(eo(seg(dt, 0, .35)), [{ at: .3, s: '> сделай всё сразу', typed: 1, box: dt < st ? RD : null }, { at: 1.2, s: '✗ сломал 12 файлов', c: RD },
        { at: st + .9, s: '≡ режим плана', c: '#7aa2ff', box: '#7aa2ff' }, { at: st + 1.5, s: '1. Разметка страницы', c: '#e6edf3' }, { at: st + 1.8, s: '2. Меню и цены', c: '#e6edf3' }, { at: st + 2.1, s: '3. Кнопка заказа', c: '#e6edf3' }, { at: st + 2.5, s: 'Начинаем? [да]', c: GREEN }], dt);
        const ka = ss(seg(dt, st, st + .2)) * (1 - ss(seg(dt, st + 1.6, st + 1.9))); if (ka > 0) { g.save(); g.globalAlpha = ka; ['SHIFT', 'TAB'].forEach((k, i) => { const kx = 250 + i * 300, ky = 1290; rr(kx, ky, 250, 110, 22); g.fillStyle = '#e8ecf2'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#1c1424'; g.stroke(); textC(k, kx + 125, ky + 58, 54, '#1c1424', 900); }); textC('×2', 870, 1345, 64, '#ffd23a', 900); g.restore(); } });
      break; }
    case 'e5': case 'e5fix': {
      backRoom(t, { e: s === 'e5' ? 'scared' : 'neutral', lookY: 1, look: .4 }); tipTag(5, s === 'e5fix' ? '.ENV + .GITIGNORE' : null); smallBot(s === 'e5' ? 'alarm' : 'happy');
      const gh = (WORDS.v14 || []).find(w => /^Выложишь/.test(w[0]))?.[1] ?? 3.5;
      const L = s === 'e5' ? [{ at: .3, s: 'app.js', c: '#8b949e' }, { at: .6, s: 'const KEY =', c: '#e6edf3' }, { at: .9, s: '  "sk-••••••••••"', c: RD, box: RD }, { at: gh, s: '> git push', typed: 1 }, { at: gh + .9, s: '⚠ ключ в открытом коде', c: RD }]
        : [{ at: .2, s: '.env', c: '#8b949e' }, { at: .5, s: 'KEY=••••••••••', c: GREEN }, { at: 1.4, s: '.gitignore', c: '#8b949e' }, { at: 1.7, s: '.env   ✓ не уйдёт в GitHub', c: GREEN, sz: 40 }];
      O.push(() => { termCard(s === 'e5' ? eo(seg(dt, 0, .35)) : 1, L, dt); if (s === 'e5') { tint('rgba(80,0,10,A)', .3 * ss(seg(dt, gh + .9, gh + 1.2))); stamp('КЛЮЧ УКРАДУТ', 470, 1270, RD, ss(seg(dt, gh + 1.0, gh + 1.3)), 62); } });
      break; }
    default: { screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  }
  return O;
}

// ---------------------------------------------------------------- the end screen: which mistake did you make?
function endScreen(t) {
  const k = ss(seg(t, T.end, T.end + .4)), v = VO.find(v => v.id === 'v10'); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = '900 72px Rubik'; g.lineWidth = 14; g.strokeStyle = '#000';
  for (const [s, y, c] of [['КАКУЮ ОШИБКУ', 250, '#fff'], ['ДЕЛАЛ ТЫ?', 340, '#ffd23a']]) { g.strokeText(s, W / 2 - 70, y); g.fillStyle = c; g.fillText(s, W / 2 - 70, y); } g.restore();
  TIPS.forEach(([txt], i) => { const a = eo(seg(t, T.end + .3 + i * .18, T.end + .6 + i * .18)); if (a <= 0) return; const y = 470 + i * 180; g.save(); g.globalAlpha = a; g.translate(-60 * (1 - a), 0);
    rr(80, y, W - 220, 150, 30); g.fillStyle = 'rgba(22,28,48,.95)'; g.fill(); g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.12)'; g.stroke();
    g.beginPath(); g.arc(165, y + 75, 50, 0, TAU); g.fillStyle = i === 4 ? RD : '#ffd23a'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#000'; g.stroke(); textC(String(i + 1), 165, y + 79, 64, '#111', 900);
    g.font = '900 52px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(txt, 250, y + 78); g.restore(); });
  bot(800, 1440, 80, t, 'happy', ss(seg(t, T.end + 1.2, T.end + 1.6)));
  const fk = ss(seg(t, T.end + 1.4, T.end + 1.9)); g.save(); g.globalAlpha = fk; g.font = '900 54px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000';
  g.strokeText('ПИШИ НОМЕР 👇', W / 2 - 150, 1440); g.fillStyle = '#ffd23a'; g.fillText('ПИШИ НОМЕР 👇', W / 2 - 150, 1440); g.restore();
}

// ---------------------------------------------------------------- captions: 2 words, heavy; the guy in white, Бит in light blue, key words yellow
const CAPY = .735;
const span = v => { const i = VO.indexOf(v), nx = VO[i + 1]; let b = v.t + Math.max(1.0, (DURS[v.id] ?? 2.5) + .3); if (nx) b = Math.min(b, nx.t - .05); return [v.t - .05, b]; };
function words(v) { const raw = v.text.split(' ').filter(w => /[\wа-яё]/i.test(w)); const ws = WORDS[v.id] || raw.map((w, i) => [w, i * .3]); const base = v.who === 'b' ? '#8fdcff' : '#ffffff';
  return ws.map(([w, st], i) => { const o = raw[i] || w; const col = (RED[v.id] || []).includes(o.toLowerCase().replace(/[«»]/g, '')) ? '#ffd23a' : base; return { w: o, st, col }; }); }
function captions(t) {
  const v = VO.find(v => v.id !== 'v10' && t >= span(v)[0] && t < span(v)[1]); if (!v) return;
  const [a, b] = span(v), al = ss(seg(t, a, a + .06)) * (1 - ss(seg(t, b - .12, b))), ws = words(v), chunks = []; let cur = [];
  ws.forEach((x, i) => { cur.push(i); if (cur.length === 2 || /[.,:!?—…»]$/.test(x.w)) { chunks.push(cur); cur = []; } }); if (cur.length) chunks.push(cur);
  let k = 0; ws.forEach((x, i) => { if (t >= v.t + x.st - .05) k = i; }); const ch = chunks.find(c => c.includes(k)), c0 = v.t + ws[ch[0]].st - .05, pop = eo(seg(t, c0, c0 + .1));
  g.save(); g.globalAlpha = al; g.textBaseline = 'middle'; g.textAlign = 'left'; g.lineJoin = 'round'; const FS = 92; g.font = `900 ${FS}px Rubik`;
  const items = ch.map(i => ws[i]), sp = FS * .28, wd = items.map(x => g.measureText(x.w).width), tot = wd.reduce((p, q) => p + q, 0) + sp * (items.length - 1);
  const sc = Math.min(1, (W - 260) / tot) * (.8 + .2 * pop); g.translate(470, H * CAPY); g.scale(sc, sc); let x = -tot / 2;
  items.forEach((it, j) => { g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.lineWidth = 16; g.strokeStyle = '#0a0a10'; g.strokeText(it.w, x, 0); g.shadowColor = 'transparent'; g.fillStyle = it.col; g.fillText(it.w, x, 0); x += wd[j] + sp; });
  g.restore();
}

// ---------------------------------------------------------------- frame
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  if (t < T.end) { const O = shot(t); O.forEach(f => { screen(); g.save(); f(); g.restore(); }); grain(t, .05); }
  screen();
  if (t < .2) { g.fillStyle = `rgba(0,0,0,${1 - t / .2})`; g.fillRect(0, 0, W, H); }
  for (const c of CUTS()) { const d = t - c; if (d > -.06 && d < .1) { g.fillStyle = `rgba(255,255,255,${.2 * (1 - Math.abs(d - .02) / .08)})`; g.fillRect(0, 0, W, H); } }
  if (t >= T.end) endScreen(t); else captions(t);
}
const FIX = new Set(['e1fix', 'e3fix', 'e5fix']);   // same card continues: no flash there
const CUTS = (() => { let c = null; return () => c || (c = BEATS.slice(1).filter(([, n]) => !FIX.has(n)).map(([, n]) => b0(n))); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: at('hook', .15), type: 'sting' }); for (const i of [0, 1, 2]) ev.push({ t: at('hook', .55 + i * .35), type: 'hit' });
  ev.push({ t: at('bot', .05), type: 'pop' });
  for (const s of ['e1', 'e2', 'e3', 'e4', 'e5']) { ev.push({ t: at(s, .1), type: 'pop' }); for (let x = at(s, .3); x < at(s, .9); x += .07) ev.push({ t: x, type: 'click' }); }
  for (const s of ['e1fix', 'e3fix', 'e5fix']) ev.push({ t: at(s, .1), type: 'pop' });
  ev.push({ t: at('e2b', .05), type: 'pop' }); ev.push({ t: at('know', .05), type: 'thud' });
  const gh = (WORDS.v14 || []).find(w => /^Выложишь/.test(w[0]))?.[1] ?? 3.5; ev.push({ t: at('e5', gh + 1.0), type: 'hit' });
  for (const c of CUTS()) ev.push({ t: c - .12, type: 'whoosh' });
  return ev;
}
function events() {
  const ev = epEvents();
  for (let i = 0; i < 5; i++) ev.push({ t: T.end + .3 + i * .18, type: 'pop' });
  VO.forEach(v => ev.push({ t: v.t, type: 'vo', id: v.id }));
  for (const [k, v] of Object.entries(BT)) ev.push({ t: v.t0, type: 'cue', name: k });
  return ev.sort((a, b) => a.t - b.t);
}
await document.fonts.load('900 96px Rubik'); await document.fonts.load('700 40px Rubik');
window.render = render; window.DUR = DUR; window.EV = events();
window.SUBS_CUES = VO.filter(v => v.id !== 'v10').map(v => { const [a, b] = span(v); return { t0: a, t1: b, text: v.text }; });
render(+(QS.get('t') ?? 5)); window.READY = true;
