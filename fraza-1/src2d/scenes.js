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

// ---------------------------------------------------------------- the Claude Code mascot: an orange block with two little arms, four legs and two eyes
const talkOf = (t, who) => { for (const v of VO) if (v.who === who && t >= v.t && t < v.t + (DURS[v.id] ?? 2)) return .5 + .5 * Math.abs(Math.sin((t - v.t) * 13)) * (.6 + .4 * Math.sin((t - v.t) * 5.3)); return 0; };
const OL = '#2a1c22', ORG = '#d97757', ORGL = '#e8916f', ORGD = '#b85e42';
function mascot(q, x, y, s, t, e = 'open', o = {}) {   // (x, y) = where its feet stand; s = size (1 ≈ 220 px wide)
  const talk = talkOf(t, 'b'), blink = e !== 'happy' && e !== 'wink' && ((t + .4) % 3.2) < .12, hop = o.hop ? Math.abs(Math.sin(t * 8)) * 22 * s : 0;
  const bw = 220 * s, bh = 150 * s, lh = 40 * s, sq = 1 - .05 * talk;   // body squashes a little while it speaks
  q.save(); q.translate(x, y); q.lineJoin = 'miter';
  q.save(); q.globalAlpha = .3; q.fillStyle = '#000'; q.beginPath(); q.ellipse(0, 4 * s, bw * .58, 14 * s, 0, 0, TAU); q.fill(); q.restore();   // shadow
  q.translate(0, -hop);
  const box = (bx, by, w, h, col) => { q.beginPath(); q.rect(bx, by, w, h); q.fillStyle = col; q.fill(); q.lineWidth = 6 * s; q.strokeStyle = OL; q.stroke(); };
  for (const lx of [-.36, -.14, .14, .36]) box(lx * bw - 13 * s, -lh, 26 * s, lh, ORGD);   // 4 legs
  const top = -lh - bh * sq;
  const wave = talk > 0 ? Math.sin(t * 9) * 10 * s : o.waveArm ? Math.sin(t * 7) * 14 * s : 0;
  box(-bw / 2 - 30 * s, top + bh * sq * .38 + wave, 32 * s, 30 * s, ORGD); box(bw / 2 - 2 * s, top + bh * sq * .38 - wave, 32 * s, 30 * s, ORGD);   // 2 arms
  box(-bw / 2, top, bw, bh * sq, ORG);   // body
  q.fillStyle = ORGL; q.fillRect(-bw / 2 + 6 * s, top + 6 * s, bw - 12 * s, 14 * s); q.fillStyle = 'rgba(0,0,0,.12)'; q.fillRect(-bw / 2 + 6 * s, top + bh * sq - 22 * s, bw - 12 * s, 16 * s);
  const ey = top + bh * sq * .42, ex = 46 * s, ew = 22 * s, eh = 40 * s; q.fillStyle = OL; q.strokeStyle = OL; q.lineWidth = 10 * s; q.lineCap = 'square';
  for (const sd of [-1, 1]) { const shut = blink || (e === 'wink' && sd > 0), cx = sd * ex + (o.look || 0) * 6 * s;
    if (shut) { q.fillRect(cx - ew / 2 - 3 * s, ey + eh * .3, ew + 6 * s, 9 * s); continue; }
    if (e === 'happy') { q.beginPath(); q.moveTo(cx - ew * .7, ey + eh * .25); q.lineTo(cx, ey - eh * .15); q.lineTo(cx + ew * .7, ey + eh * .25); q.stroke(); continue; }
    if (e === 'smug') { q.fillRect(cx - ew / 2, ey, ew, eh * .5); continue; }
    if (e === 'angry') { q.fillRect(cx - ew / 2, ey - eh * .3, ew, eh * .8); q.save(); q.fillStyle = ORG; q.beginPath(); q.moveTo(cx - ew, ey - eh * .6); q.lineTo(cx + ew, ey - eh * .6); q.lineTo(cx + ew * sd, ey - eh * .05); q.closePath(); q.fill(); q.restore(); continue; }
    const k = e === 'wide' ? 1.25 : 1; q.fillRect(cx - ew * k / 2, ey - eh * k / 2, ew * k, eh * k); }
  if (talk > 0) { const mh = (6 + 16 * talk) * s; q.fillStyle = '#5a1e22'; q.fillRect(-16 * s, ey + 32 * s, 32 * s, mh); q.lineWidth = 5 * s; q.strokeRect(-16 * s, ey + 32 * s, 32 * s, mh); }
  else if (e === 'wide') { q.fillStyle = '#5a1e22'; q.fillRect(-9 * s, ey + 34 * s, 18 * s, 18 * s); }
  q.restore();
}

// ---------------------------------------------------------------- the desk, the laptop (seen from the back, no logo), the guy behind it
const DX = 540, DTOP = 1400, PGY = 1650, PS = 1.08;
function desk(q) { q.save(); q.fillStyle = '#7a4e34'; q.fillRect(-300, DTOP + 30, 2200, 1000); q.fillStyle = 'rgba(0,0,0,.18)'; q.fillRect(-300, DTOP + 30, 2200, 26);
  q.beginPath(); q.rect(-300, DTOP - 6, 2200, 40); q.fillStyle = '#a06a46'; q.fill(); q.lineWidth = 7; q.strokeStyle = OL; q.stroke();
  q.strokeStyle = 'rgba(0,0,0,.12)'; q.lineWidth = 4; for (let yy = DTOP + 90; yy < DTOP + 700; yy += 70) { q.beginPath(); q.moveTo(-300, yy); q.lineTo(2200, yy); q.stroke(); } q.restore(); }
function laptopBack(q, x, y, s, glow = 'rgba(140,200,255,.35)') {   // y = desk top
  q.save(); q.translate(x, y); q.scale(s, s);
  q.beginPath(); q.roundRect(-250, -20, 500, 26, 8); q.fillStyle = '#aab2bd'; q.fill(); q.lineWidth = 8; q.strokeStyle = OL; q.stroke();
  const gr = q.createLinearGradient(-230, -330, 230, -20); gr.addColorStop(0, '#e4e8ee'); gr.addColorStop(1, '#b8c0cb');
  q.beginPath(); q.roundRect(-230, -330, 460, 312, 24); q.fillStyle = gr; q.fill(); q.lineWidth = 8; q.stroke();
  q.fillStyle = 'rgba(255,255,255,.35)'; q.beginPath(); q.moveTo(-200, -310); q.lineTo(-120, -310); q.lineTo(-200, -200); q.closePath(); q.fill();
  q.restore(); PL.glow(q, x, y - 520, 300, glow);
}
function deskScene(q, t, face, o = {}) {
  PL.bedroom(q, { lamp: o.lamp ?? .7 });
  PL.chairBack(q, DX, PGY, PS);
  const ty = o.type ? Math.sin(t * 16) * .05 : 0;
  person(q, DX, PGY, PS, { pose: { sit: true, thighK: .22, legs: [[-.06, .06], [.06, -.06]], arms: [[-.25 + ty, 2.45], [.25 - ty, -2.45]], armsFront: [1, 1], headTilt: o.tilt ?? .04, turn: o.turn ?? .15 }, face: { e: face, look: o.look ?? .6, lookY: o.lookY ?? .5 } });
  desk(q); laptopBack(q, DX - 40, DTOP, .62, o.glow);
  if (!o.noM) mascot(q, DX + 330, DTOP + 22, .62, t, o.me || 'open', { look: -1 });
}

// ---------------------------------------------------------------- the laptop screen, close: a terminal; lines are typed
const GREEN = '#3ae08a', RD = '#ff4a4a', AMB = '#ffb454';
function laptopScreen(t, dt, L, o = {}) {
  const x = 50, y = 300, w = 880, h = 880; g.save();
  g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 50; rr(x - 24, y - 24, w + 48, h + 60, 44); g.fillStyle = '#1a1c22'; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 6; g.strokeStyle = '#3a3e48'; g.stroke();
  rr(x, y, w, h, 26); g.save(); g.clip(); g.fillStyle = '#0d1117'; g.fillRect(x, y, w, h);
  g.fillStyle = '#161b24'; g.fillRect(x, y, w, 76); ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { g.beginPath(); g.arc(x + 44 + i * 38, y + 38, 11, 0, TAU); g.fillStyle = c; g.fill(); });
  g.font = `700 28px ${MONO}`; g.fillStyle = 'rgba(255,255,255,.55)'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('claude code', x + w / 2 + 40, y + 39);
  if (o.border) { g.lineWidth = 10; g.strokeStyle = o.border; rr(x + 5, y + 5, w - 10, h - 10, 22); g.stroke(); }
  let ly = y + 150, last = null; g.textAlign = 'left';
  for (const l of L) { if (dt < l.at) continue; let s = l.s; const sz = l.sz || 52; if (l.typed) { const n = Math.floor((dt - l.at) * (l.cps || 30)); s = s.slice(0, n); last = { s, ly, sz }; }
    g.font = `800 ${sz}px ${MONO}`; g.globalAlpha = l.typed ? 1 : eo(seg(dt, l.at, l.at + .2)); g.fillStyle = l.c || '#e6edf3'; g.fillText(s, x + 46, ly); g.globalAlpha = 1; ly += l.gap ?? sz * 1.45; }
  if (last && Math.floor(dt * 2.4) % 2 === 0) { g.font = `800 ${last.sz}px ${MONO}`; g.fillStyle = '#e6edf3'; g.fillRect(x + 50 + g.measureText(last.s).width, last.ly - last.sz * .5, last.sz * .55, last.sz); }
  if (o.bar) { const { f, label } = o.bar, bx = x + 46, by = y + h - 90, bw = w - 92, col = f > .8 ? RD : f > .5 ? '#febc2e' : GREEN;
    g.font = `800 38px ${MONO}`; g.fillStyle = '#e6edf3'; g.fillText(label || 'лимит', bx, by - 40); g.textAlign = 'right'; g.fillStyle = col; g.fillText(Math.round(f * 100) + '%', bx + bw, by - 40); g.textAlign = 'left';
    rr(bx, by, bw, 38, 19); g.fillStyle = 'rgba(255,255,255,.1)'; g.fill(); rr(bx, by, Math.max(38, bw * f), 38, 19); g.fillStyle = col; g.fill(); }
  g.restore(); g.restore();
}
function closeBack(face, cx = 540) { soft(c => deskScene(c, 0, face, { noM: true }), cx, 1250, 1.6); screen(); g.fillStyle = 'rgba(6,8,20,.45)'; g.fillRect(0, 0, W, H); vignette(.6); }
function deskBand(y) { screen(); g.fillStyle = '#7a4e34'; g.fillRect(0, y, W, H - y); g.fillStyle = '#a06a46'; g.fillRect(0, y - 30, W, 34); g.strokeStyle = OL; g.lineWidth = 7; g.strokeRect(-10, y - 30, W + 20, 34);
  g.strokeStyle = 'rgba(0,0,0,.12)'; g.lineWidth = 4; for (let yy = y + 60; yy < H; yy += 70) { g.beginPath(); g.moveTo(0, yy); g.lineTo(W, yy); g.stroke(); } }
function topText(l1, l2, a, c2 = '#ffd23a') { if (a <= 0) return; g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  for (const [s, y, sz, col] of [[l1, 250, 80, '#fff'], [l2, 350, 92, c2]]) { g.font = `900 ${sz}px Rubik`; g.lineWidth = 16; g.strokeStyle = '#000'; g.strokeText(s, W / 2 - 60, y); g.fillStyle = col; g.fillText(s, W / 2 - 60, y); } g.restore(); }

// ---------------------------------------------------------------- the shots
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), D = b1(s) - b0(s), u = clamp(dt / D, 0, 1), O = [];
  const wide = (face, c0, c1, o = {}) => { cam(K(u, c0[0], c1[0]), K(u, c0[1], c1[1]), K(u, c0[2], c1[2]), t, .35); deskScene(g, t, face, o); grade(o.grade || 'rgba(30,50,120,.3)', .5); };
  const mClose = (e, o = {}) => { closeBack('neutral', 760); deskBand(1260); O.push(() => mascot(g, 470, 1270, 2.3 + .08 * u, t, e, o)); };
  const onScreen = (L, o = {}) => { closeBack('neutral', 470); deskBand(1300); O.push(() => { laptopScreen(t, dt, L, o); mascot(g, 860, 1318, .55, t, o.me || 'open', { look: -1 }); }); };
  switch (s) {
    case 'hook': wide('angry', [540, 1180, 1.28], [540, 1160, 1.4], { glow: 'rgba(255,80,80,.45)', type: 1, me: 'wide' });
      O.push(() => { tint('rgba(70,0,10,A)', .16 * (.5 + .5 * Math.sin(t * 10))); topText('ЛИМИТ КОНЧАЕТСЯ', 'ЗА ЧАС?', 1); }); break;
    case 'cc': mClose(dt < .4 ? 'wide' : 'smug'); break;
    case 'ask': wide('neutral', [540, 1080, 1.75], [540, 1070, 1.82], { look: .9, lookY: .2 }); break;
    case 'doubt': wide('shock', [540, 1080, 1.75], [540, 1070, 1.82], { look: .9, lookY: .2, me: 'happy' }); break;
    case 'where': wide('angry', [600, 1180, 1.45], [600, 1180, 1.5], { look: .9, lookY: .2, me: 'smug' }); break;
    case 'ctx': { const msgs = ['сделай меню', 'ну давай ещё', 'исправь кнопку', 'ну давай ещё', 'а теперь игру', 'ну давай ещё'];
      onScreen([{ at: .05, s: 'вчера, 14:02', c: '#8b949e', sz: 40 }, ...msgs.map((m, i) => ({ at: .3 + i * .4, s: '> ' + m, c: i % 2 ? '#e6edf3' : '#aab4c0' })), { at: 3.2, s: '…и всё это — заново', c: AMB }],
        { bar: { f: lerp(.3, .97, eio(seg(dt, .4, 5))) }, border: dt > 4 ? 'rgba(255,74,74,.7)' : null, me: dt > 3 ? 'wide' : 'open' }); break; }
    case 'clear': onScreen([{ at: .1, s: '> /clear', typed: 1, sz: 64 }, { at: .8, s: '✓ новый чат', c: GREEN }, { at: 1.1, s: '  старое не тащим', c: GREEN }], { bar: { f: dt < .8 ? .97 : .04 }, me: 'happy' });
      O.push(() => tag('КОМАНДА ДНЯ', '/CLEAR', 70, 140, ss(seg(dt, .3, .6)), GREEN)); break;
    case 'model': onScreen([{ at: .1, s: '> /model', typed: 1, sz: 64 }, { at: 1.0, s: '  умнее — для сложного', c: '#8b949e', sz: 44 }, { at: 1.4, s: '▸ полегче — для простого', c: GREEN, sz: 44 }, { at: 2.0, s: '✓ лимит тратится медленнее', c: GREEN, sz: 40 }], { bar: { f: .04 }, me: 'happy' }); break;
    case 'back': mClose('happy', { waveArm: 1 }); break;
    case 'wait': mClose(dt > (DURS.v10 ?? 2) + .1 ? 'wink' : 'smug'); break;
    default: { screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  }
  return O;
}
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

// ---------------------------------------------------------------- frame (no fade-in: the first frame must already hook)
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const O = shot(Math.min(t, DUR - .01)); O.forEach(f => { screen(); g.save(); f(); g.restore(); }); grain(t, .05);
  screen();
  for (const c of CUTS()) { const d = t - c; if (d > -.05 && d < .08) { g.fillStyle = `rgba(255,255,255,${.16 * (1 - Math.abs(d - .015) / .065)})`; g.fillRect(0, 0, W, H); } }
  captions(t);
}
const CUTS = (() => { let c = null; return () => c || (c = BEATS.slice(1).filter(([, n]) => n !== 'model').map(([, n]) => b0(n))); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: 0, type: 'sting' }); ev.push({ t: at('hook', .4), type: 'hit' });
  ev.push({ t: at('cc', .02), type: 'pop' });
  for (let i = 0; i < 6; i++) ev.push({ t: at('ctx', .3 + i * .4), type: 'pop' }); ev.push({ t: at('ctx', 4.0), type: 'hit' });
  for (let x = at('clear', .1); x < at('clear', .5); x += .065) ev.push({ t: x, type: 'click' }); ev.push({ t: at('clear', .8), type: 'pop' });
  for (let x = at('model', .1); x < at('model', .5); x += .065) ev.push({ t: x, type: 'click' }); ev.push({ t: at('model', 1.4), type: 'pop' });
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
