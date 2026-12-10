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
// ---------------------------------------------------------------- the desk, the laptop (seen from the back, no logo), the guy behind it
const DX = 540, DTOP = 1400, PGY = 1650, PS = 1.08;
function laptopBack(q, x, y, s, glow = 'rgba(140,200,255,.35)') {   // y = desk top
  q.save(); q.translate(x, y); q.scale(s, s);
  q.beginPath(); q.roundRect(-250, -20, 500, 26, 8); q.fillStyle = '#aab2bd'; q.fill(); q.lineWidth = 8; q.strokeStyle = OL; q.stroke();
  const gr = q.createLinearGradient(-230, -330, 230, -20); gr.addColorStop(0, '#e4e8ee'); gr.addColorStop(1, '#b8c0cb');
  q.beginPath(); q.roundRect(-230, -330, 460, 312, 24); q.fillStyle = gr; q.fill(); q.lineWidth = 8; q.stroke();
  q.fillStyle = 'rgba(255,255,255,.35)'; q.beginPath(); q.moveTo(-200, -310); q.lineTo(-120, -310); q.lineTo(-200, -200); q.closePath(); q.fill();
  q.restore(); PL.glow(q, x, y - 520, 300, glow);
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
  for (const [s, y, sz, col] of [[l1, 250, 70, '#fff'], [l2, 345, 96, c2]]) { g.font = `900 ${sz}px Rubik`; g.lineWidth = 16; g.strokeStyle = '#000'; g.strokeText(s, W / 2 - 60, y); g.fillStyle = col; g.fillText(s, W / 2 - 60, y); } g.restore(); }

// ---------------------------------------------------------------- the shots
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), D = b1(s) - b0(s), u = clamp(dt / D, 0, 1), O = [];
  const wide = (face, c0, c1, o = {}) => { cam(K(u, c0[0], c1[0]), K(u, c0[1], c1[1]), K(u, c0[2], c1[2]), t, .35); deskScene(g, t, face, o); grade(o.grade || 'rgba(30,50,120,.3)', .5); };
  const mClose = (e, o = {}) => { closeBack('neutral', 760); deskBand(1260); O.push(() => mascot(g, 470, 1270, 2.3 + .08 * u, t, e, o)); };
  const onScreen = (L, o = {}) => { closeBack('neutral', 470); deskBand(1300); O.push(() => { laptopScreen(t, dt, L, o); mascot(g, 860, 1318, .55, t, o.me || 'open', { look: -1 }); }); };
  const wt = (id, i) => WT(id, i) - b0(s), endV = id => wt(id, 0) + (DURS[id] ?? 2), inA = ss(seg(dt, .05, .3));
  const C0 = [540, 1080, 1.75], C1 = [540, 1065, 1.85];
  switch (s) {
    case 'hook': labBg(t); phoneGrid(t, dt, { stag: .035, bugs: i => Math.floor(clamp((t - hash(i) * .8) * (1 + hash(i + 4) * 2), 0, 9)) }); O.push(() => hookTop()); break;
    case 'repo': onScreen([], { me: 'happy' }); O.push(() => { repoCard(dt); tag('ПРОЕКТ ДНЯ', 'GITHUB', 70, 140, inA, GREEN); }); break;
    case 'pers': { labBg(t); const T = [wt('v3', 0) - .1, wt('v3', 7) - .1, wt('v3', 11) - .1], A = T.map(t0 => eo(seg(dt, t0, t0 + .35)));
      O.push(() => { persona(60, 340, 280, 560, A[0], '🇸🇪', 'iPhone SE', 'шрифт ×3', seIphone);
        persona(355, 400, 340, 480, A[1], '🇩🇪', 'iPad', 'на немецком', (a, b2, c, d) => appScreen(a, b2, c, d, { acc: '#25a35a', title: 'Chats', btn: 'Nachricht senden' }), { tablet: 1 });
        persona(710, 340, 280, 560, A[2], '🇸🇦', 'Android', 'справа налево', (a, b2, c, d) => appScreen(a, b2, c, d, { acc: '#e8574a', title: 'المحادثات', btn: 'إرسال', rtl: 1 }));
        tag('20 ХАРАКТЕРОВ', 'ПЕРСОНЫ', 70, 140, inA, '#4ae0ff'); }); break; }
    case 'tap': { labBg(t); const P = [[.3, .25], [.7, .42], [.5, .9], [.35, .6]], x = 150, y = 330, w = 440, h = 860;
      phone(x, y, w, h, (sx, sy, sw, sh) => { appScreen(sx, sy, sw, sh, { acc: '#4a8cff' }); P.forEach(([px, py], j) => { const tj = .25 + j * .55; tapRing(sx + sw * px, sy + sh * py, (dt - tj) / .5); }); });
      O.push(() => { testerHead(x + w - 20, y + 120, .45); const tb = wt('v4', 7) - .1; [['Кнопка под панелью', 0], ['Текст обрезан', 1], ['Нет перевода', 2]].forEach(([tt, j]) => bugCard(560, 470 + j * 175, eo(seg(dt, tb + j * .35, tb + j * .35 + .3)), tt, j)); }); break; }
    case 'ask': wide('happy', C0, C1, { look: .9, lookY: .2, me: 'open' }); break;
    case 'count': { labBg(t); const n = Math.round(46 * eo(clamp((dt - wt('v6', 4)) / Math.max(.3, wt('v6', 6) - wt('v6', 4) + .3), 0, 1)));
      phoneGrid(t, dt + 5, { dim: .3, bugs: i => Math.round((n / 46) * (1 + hash(i + 2) * 3.6)) });
      O.push(() => { bigCard(String(n), 'БАГОВ НАШЛИ', 640, '#ff3b4a', ss(seg(dt, wt('v6', 4) - .2, wt('v6', 4))), 220); bigCard('69 мин', '20 телефонов · 14 языков', 1000, '#ffd23a', ss(seg(dt, wt('v6', 8) - .15, wt('v6', 8) + .1)), 110); }); break; }
    case 'block': { labBg(t); phone(250, 300, 440, 860, seIphone, { ring: dt > wt('v7', 6) ? '#ff3b4a' : undefined });
      O.push(() => { screen(); g.font = '80px sans-serif'; g.textAlign = 'center'; g.fillText('🇸🇪', 800, 430); stamp('БЛОКЕР', 470, 760, '#ff3b4a', ss(seg(dt, wt('v7', 6) - .05, wt('v7', 6) + .25)), 96); sticker('✗ не отправляется', 470, 1010, ss(seg(dt, wt('v7', 7), wt('v7', 7) + .25)), '#fff', '#e8443c', .04, 46); }); break; }
    case 'cost': wide('worry', C0, C1, { look: .9, lookY: .2, me: 'smug' }); break;
    case 'price': closeBack('neutral', 540); O.push(() => { bigCard('0 ₸', 'телефоны — бесплатно на GitHub', 560, GREEN, ss(seg(dt, wt('v9', 0) - .1, wt('v9', 0) + .15)), 170); bigCard('$4.62', 'ИИ — за всех двадцать', 930, '#ffd23a', ss(seg(dt, wt('v9', 6) - .1, wt('v9', 6) + .15)), 170); }); break;
    case 'mysite': wide('happy', [540, 1000, 2.0], [540, 990, 2.12], { look: .9, lookY: .2, me: 'smug', tilt: .1 }); break;
    case 'burn': { const e = endV('v11') + .2;
      if (dt < e) { labBg(t); const n = Math.round(50 * clamp((dt - wt('v11', 2)) / .7, 0, 1)); phoneGrid(t, dt + 5, { site: 1, red: i => n > i * 2.5, bugs: i => n > i * 2.5 ? Math.round(1 + hash(i + 7) * 4) : 0 }); O.push(() => { bigCard(String(n), 'БАГОВ НА ТВОЁМ САЙТЕ', 1180, '#ff3b4a', ss(seg(dt, wt('v11', 2) - .1, wt('v11', 2) + .1)), 160); mascot(g, 860, 1300, .8, t, 'smug', { look: -1 }); }); }
      else { wide('shock', [540, 990, 2.3], [540, 985, 2.45], { look: .9, lookY: .2, noM: true, grade: 'rgba(60,20,20,.3)' }); O.push(() => sticker('50 БАГОВ 💀', 470, 520, ss(seg(dt, e, e + .25)), '#fff', '#e8443c', .05, 64)); } break; }
    default: { screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  }
  return O;
}

// ---------------------------------------------------------------- a nicer look: the toy-like mascot and a cosy creator room (replaces mascot / desk / deskScene above)
const BRN = '#3a1f18';
function mascot(q, x, y, s, t, e = 'open', o = {}) {   // (x, y) = where its feet stand; s = size (1 ≈ 220 px wide)
  const talk = talkOf(t, 'b'), blink = e !== 'happy' && e !== 'wink' && ((t + .4) % 3.2) < .12, hop = o.hop ? Math.abs(Math.sin(t * 8)) * 22 * s : 0;
  const bw = 220 * s, bh = 150 * s, lh = 38 * s, sq = 1 - .05 * talk, br = 20 * s, ex3 = 12 * s;
  q.save(); q.translate(x, y); q.lineJoin = 'round'; q.lineCap = 'round';
  const sh = q.createRadialGradient(0, 4 * s, 0, 0, 4 * s, bw * .7); sh.addColorStop(0, 'rgba(0,0,0,.45)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = sh; q.beginPath(); q.ellipse(0, 4 * s, bw * .7, 20 * s, 0, 0, TAU); q.fill();
  q.translate(0, -hop);
  const blk = (bx, by, w, h, r, c1, c2, lw = 5) => { const gr = q.createLinearGradient(0, by, 0, by + h); gr.addColorStop(0, c1); gr.addColorStop(1, c2); q.beginPath(); q.roundRect(bx, by, w, h, r); q.fillStyle = gr; q.fill(); q.lineWidth = lw * s; q.strokeStyle = BRN; q.stroke(); };
  for (const lx of [-.36, -.13, .13, .36]) blk(lx * bw - 13 * s, -lh - 6 * s, 26 * s, lh + 6 * s, 8 * s, '#c96a4c', '#9a4a34');   // 4 legs
  const top = -lh - bh * sq;
  const wave = talk > 0 ? Math.sin(t * 9) * 10 * s : o.waveArm ? Math.sin(t * 7) * 16 * s : 0;
  blk(-bw / 2 - 30 * s, top + bh * sq * .4 + wave, 36 * s, 30 * s, 10 * s, '#d97757', '#a8533a'); blk(bw / 2 - 6 * s, top + bh * sq * .4 - wave, 36 * s, 30 * s, 10 * s, '#d97757', '#a8533a');   // 2 arms
  q.beginPath(); q.roundRect(-bw / 2 + ex3, top + ex3, bw, bh * sq, br); q.fillStyle = '#8f4330'; q.fill(); q.lineWidth = 5 * s; q.strokeStyle = BRN; q.stroke();   // toy depth (back side)
  const gr = q.createLinearGradient(0, top, 0, top + bh * sq); gr.addColorStop(0, '#f0a07c'); gr.addColorStop(.45, '#df7d5a'); gr.addColorStop(1, '#bf5f41');
  q.beginPath(); q.roundRect(-bw / 2, top, bw, bh * sq, br); q.fillStyle = gr; q.fill(); q.lineWidth = 5.5 * s; q.strokeStyle = BRN; q.stroke();   // body
  q.save(); q.beginPath(); q.roundRect(-bw / 2, top, bw, bh * sq, br); q.clip();
  q.fillStyle = 'rgba(255,255,255,.28)'; q.beginPath(); q.ellipse(-bw * .22, top + bh * .16, bw * .26, bh * .1, -.15, 0, TAU); q.fill();   // gloss
  q.fillStyle = 'rgba(255,255,255,.5)'; q.beginPath(); q.ellipse(-bw * .36, top + bh * .14, bw * .04, bh * .035, 0, 0, TAU); q.fill();
  q.strokeStyle = 'rgba(150,200,255,.55)'; q.lineWidth = 7 * s; q.beginPath(); q.moveTo(-bw / 2 + 5 * s, top + br); q.lineTo(-bw / 2 + 5 * s, top + bh * sq - br); q.stroke();   // cool rim light from the screen
  q.restore();
  const ey = top + bh * sq * .44, ex = 44 * s, ew = 24 * s, eh = 42 * s; q.fillStyle = '#1a0f12'; q.strokeStyle = '#1a0f12'; q.lineWidth = 9 * s;
  for (const sd of [-1, 1]) { const shut = blink || (e === 'wink' && sd > 0), cx = sd * ex + (o.look || 0) * 6 * s;
    if (shut) { q.beginPath(); q.moveTo(cx - ew * .6, ey + eh * .25); q.quadraticCurveTo(cx, ey + eh * .45, cx + ew * .6, ey + eh * .25); q.stroke(); continue; }
    if (e === 'happy') { q.beginPath(); q.moveTo(cx - ew * .7, ey + eh * .2); q.quadraticCurveTo(cx, ey - eh * .35, cx + ew * .7, ey + eh * .2); q.stroke(); continue; }
    const k = e === 'wide' ? 1.22 : 1, hh = e === 'smug' ? eh * .55 : eh * k, yy = e === 'smug' ? ey : ey - hh / 2;
    q.beginPath(); q.roundRect(cx - ew * k / 2, yy, ew * k, hh, 9 * s); q.fill();
    q.fillStyle = '#fff'; q.beginPath(); q.arc(cx + ew * .14, yy + hh * .26, 5.5 * s, 0, TAU); q.fill(); q.beginPath(); q.arc(cx - ew * .18, yy + hh * .62, 2.6 * s, 0, TAU); q.fill(); q.fillStyle = '#1a0f12';
    if (e === 'smug') { q.fillStyle = '#e48a66'; q.fillRect(cx - ew * .7, yy - 12 * s, ew * 1.4, 12 * s); q.strokeStyle = '#1a0f12'; q.lineWidth = 5 * s; q.beginPath(); q.moveTo(cx - ew * .65, yy); q.lineTo(cx + ew * .65, yy); q.stroke(); q.lineWidth = 9 * s; q.fillStyle = '#1a0f12'; } }
  q.fillStyle = 'rgba(255,110,130,.45)'; for (const sd of [-1, 1]) { q.beginPath(); q.ellipse(sd * 74 * s, ey + 30 * s, 15 * s, 8 * s, 0, 0, TAU); q.fill(); }   // cheeks
  const my = ey + 34 * s;
  if (talk > 0) { const mh = (8 + 16 * talk) * s; q.beginPath(); q.roundRect(-15 * s, my, 30 * s, mh, 10 * s); q.fillStyle = '#4a141a'; q.fill(); q.save(); q.clip(); q.fillStyle = '#e8687a'; q.beginPath(); q.ellipse(0, my + mh, 12 * s, 7 * s, 0, 0, TAU); q.fill(); q.restore(); }
  else if (e === 'wide') { q.beginPath(); q.ellipse(0, my + 6 * s, 9 * s, 11 * s, 0, 0, TAU); q.fillStyle = '#4a141a'; q.fill(); }
  else if (e === 'happy' || e === 'wink' || e === 'smug') { q.strokeStyle = '#1a0f12'; q.lineWidth = 5 * s; q.beginPath(); if (e === 'smug' || e === 'wink') { q.moveTo(-10 * s, my + 4 * s); q.quadraticCurveTo(4 * s, my + 10 * s, 14 * s, my); } else q.arc(0, my - 4 * s, 12 * s, Math.PI * .15, Math.PI * .85); q.stroke(); }
  q.restore();
}

// the room: deep purple wall, a night window, an LED strip, a neon </> sign, fairy lights, a shelf with books and a plant
function studio(q, t = 0) {
  q.fillStyle = (() => { const gr = q.createLinearGradient(0, 200, 0, 1500); gr.addColorStop(0, '#1b1838'); gr.addColorStop(1, '#2c2554'); return gr; })(); q.fillRect(-300, 0, 1800, 1600);
  q.fillStyle = 'rgba(255,255,255,.025)'; for (let x = -300; x < 1500; x += 120) q.fillRect(x, 0, 4, 1600);   // wall panels
  // window with the night city
  q.save(); q.beginPath(); q.roundRect(40, 380, 330, 640, 14); q.clip(); const sky = q.createLinearGradient(0, 380, 0, 1020); sky.addColorStop(0, '#0d1030'); sky.addColorStop(1, '#3a2a5e'); q.fillStyle = sky; q.fillRect(40, 380, 330, 640);
  q.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 22; i++) { q.globalAlpha = .3 + .5 * hash(i * 7); q.fillRect(40 + hash(i) * 330, 390 + hash(i + 50) * 250, 3, 3); } q.globalAlpha = 1;
  q.fillStyle = '#f4e9c8'; q.beginPath(); q.arc(300, 470, 34, 0, TAU); q.fill(); q.fillStyle = '#0d1030'; q.beginPath(); q.arc(286, 460, 30, 0, TAU); q.fill();   // moon
  for (let i = 0; i < 9; i++) { const bx = 30 + i * 40, bh = 160 + hash(i + 3) * 280; q.fillStyle = i % 2 ? '#141634' : '#1b1d42'; q.fillRect(bx, 1020 - bh, 44, bh);
    for (let wy = 1020 - bh + 16; wy < 1010; wy += 26) for (let wx = bx + 7; wx < bx + 38; wx += 13) if (hash(wx * 3 + wy) > .55) { q.fillStyle = hash(wx + wy) > .5 ? '#ffd27a' : '#8fd8ff'; q.fillRect(wx, wy, 6, 9); } }
  q.restore(); q.lineWidth = 16; q.strokeStyle = '#3d3566'; q.strokeRect(40, 380, 330, 640); q.lineWidth = 10; q.beginPath(); q.moveTo(205, 380); q.lineTo(205, 1020); q.moveTo(40, 700); q.lineTo(370, 700); q.stroke(); q.lineWidth = 6; q.strokeStyle = OL; q.strokeRect(32, 372, 346, 656);
  // fairy lights across the top
  q.strokeStyle = 'rgba(30,20,30,.8)'; q.lineWidth = 3; q.beginPath(); q.moveTo(-100, 330); q.quadraticCurveTo(550, 470, 1200, 320); q.stroke();
  for (let i = 0; i <= 18; i++) { const u = i / 18, xx = -100 + u * 1300, yy = (1 - u) * (1 - u) * 330 + 2 * u * (1 - u) * 470 + u * u * 320 + 10, tw = .7 + .3 * Math.sin(t * 3 + i * 1.7);
    const c = ['255,200,120', '255,140,190', '140,220,255'][i % 3]; const gl = q.createRadialGradient(xx, yy, 0, xx, yy, 36); gl.addColorStop(0, `rgba(${c},${.55 * tw})`); gl.addColorStop(1, `rgba(${c},0)`); q.fillStyle = gl; q.fillRect(xx - 36, yy - 36, 72, 72);
    q.fillStyle = `rgb(${c})`; q.beginPath(); q.arc(xx, yy, 7, 0, TAU); q.fill(); }
  // neon </> sign
  q.save(); q.font = '900 120px Rubik'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.shadowColor = '#4ae0ff'; q.shadowBlur = 40; q.fillStyle = '#bff4ff'; q.fillText('</>', 860, 620); q.shadowBlur = 15; q.fillText('</>', 860, 620); q.restore();
  // shelf with books, a plant and a small cube
  q.fillStyle = '#5a3a2c'; q.fillRect(660, 860, 420, 24); q.lineWidth = 5; q.strokeStyle = OL; q.strokeRect(660, 860, 420, 24);
  [['#e8574a', 40, 130], ['#f2c14e', 34, 112], ['#4aa8e8', 44, 140], ['#7ad07a', 30, 104], ['#b07ae8', 38, 124]].forEach(([c, w, h], i) => { const bx = 690 + i * 46; q.fillStyle = c; q.fillRect(bx, 860 - h, w, h); q.strokeRect(bx, 860 - h, w, h); q.fillStyle = 'rgba(255,255,255,.25)'; q.fillRect(bx + 6, 860 - h + 14, w - 12, 6); });
  q.fillStyle = '#c96a4c'; q.beginPath(); q.moveTo(950, 860); q.lineTo(1040, 860); q.lineTo(1030, 790); q.lineTo(960, 790); q.closePath(); q.fill(); q.stroke();
  for (let i = 0; i < 7; i++) { const an = -Math.PI / 2 + (i - 3) * .38; q.save(); q.translate(995, 790); q.rotate(an + Math.PI / 2); q.fillStyle = i % 2 ? '#3fae6a' : '#56c97f'; q.beginPath(); q.ellipse(0, -60, 18, 60, 0, 0, TAU); q.fill(); q.lineWidth = 4; q.stroke(); q.restore(); }
  // LED strip glow behind the desk
  const led = q.createLinearGradient(0, 1240, 0, 1400); led.addColorStop(0, 'rgba(155,107,255,0)'); led.addColorStop(1, 'rgba(155,107,255,.55)'); q.fillStyle = led; q.fillRect(-300, 1240, 1800, 160);
  q.fillStyle = '#d6c4ff'; q.fillRect(-300, 1392, 1800, 6);
  // a soft warm pool of light from the desk lamp
  const wl = q.createRadialGradient(170, 1250, 0, 170, 1250, 520); wl.addColorStop(0, 'rgba(255,190,110,.35)'); wl.addColorStop(1, 'rgba(255,190,110,0)'); q.fillStyle = wl; q.fillRect(-400, 700, 1100, 1100);
}
function gamerChair(q, x, gy, s) { q.save(); q.translate(x, gy); q.scale(s, s);
  q.beginPath(); q.roundRect(-150, -760, 300, 470, 70); q.fillStyle = '#1e1e2a'; q.fill(); q.lineWidth = 8; q.strokeStyle = OL; q.stroke();
  q.beginPath(); q.roundRect(-40, -740, 80, 430, 30); q.fillStyle = '#d97757'; q.fill(); q.lineWidth = 5; q.stroke();
  q.beginPath(); q.roundRect(-110, -720, 220, 80, 30); q.fillStyle = '#2c2c3a'; q.fill(); q.stroke(); q.restore(); }
function desk(q) { q.save(); const gr = q.createLinearGradient(0, DTOP, 0, DTOP + 600); gr.addColorStop(0, '#6e4630'); gr.addColorStop(1, '#3e2618'); q.fillStyle = gr; q.fillRect(-300, DTOP + 30, 2200, 1000);
  q.beginPath(); q.rect(-300, DTOP - 8, 2200, 42); const tg = q.createLinearGradient(0, DTOP - 8, 0, DTOP + 34); tg.addColorStop(0, '#c08458'); tg.addColorStop(1, '#94603e'); q.fillStyle = tg; q.fill(); q.lineWidth = 7; q.strokeStyle = OL; q.stroke();
  q.strokeStyle = 'rgba(0,0,0,.14)'; q.lineWidth = 3; for (let yy = DTOP + 80; yy < DTOP + 700; yy += 64) { q.beginPath(); q.moveTo(-300, yy); q.bezierCurveTo(300, yy + 10, 700, yy - 10, 2200, yy); q.stroke(); } q.restore(); }
function deskProps(q, t) {
  // lamp
  q.save(); q.lineWidth = 7; q.strokeStyle = OL; q.fillStyle = '#2a2a36'; q.beginPath(); q.ellipse(170, DTOP - 6, 70, 16, 0, 0, TAU); q.fill(); q.stroke();
  q.strokeStyle = '#2a2a36'; q.lineWidth = 16; q.beginPath(); q.moveTo(170, DTOP - 14); q.lineTo(140, DTOP - 190); q.lineTo(230, DTOP - 300); q.stroke();
  q.fillStyle = '#2a2a36'; q.beginPath(); q.moveTo(200, DTOP - 330); q.lineTo(300, DTOP - 300); q.lineTo(270, DTOP - 240); q.closePath(); q.fill(); q.lineWidth = 6; q.strokeStyle = OL; q.stroke();
  q.globalCompositeOperation = 'lighter'; const cone = q.createLinearGradient(270, DTOP - 260, 330, DTOP); cone.addColorStop(0, 'rgba(255,200,120,.35)'); cone.addColorStop(1, 'rgba(255,200,120,0)'); q.fillStyle = cone; q.beginPath(); q.moveTo(255, DTOP - 255); q.lineTo(300, DTOP - 280); q.lineTo(470, DTOP); q.lineTo(200, DTOP); q.closePath(); q.fill(); q.restore();
  // mug with steam
  q.save(); q.lineWidth = 6; q.strokeStyle = OL; q.fillStyle = '#f4f0ea'; q.beginPath(); q.roundRect(690, DTOP - 92, 66, 86, 10); q.fill(); q.stroke(); q.beginPath(); q.arc(762, DTOP - 52, 18, -1.2, 1.2); q.stroke();
  q.fillStyle = '#d97757'; q.fillRect(694, DTOP - 66, 58, 14);
  q.strokeStyle = 'rgba(255,255,255,.35)'; q.lineWidth = 5; for (let i = 0; i < 2; i++) { const ph = t * 2 + i * 2; q.beginPath(); q.moveTo(712 + i * 20, DTOP - 100); q.bezierCurveTo(700 + i * 20 + Math.sin(ph) * 12, DTOP - 130, 724 + i * 20 - Math.sin(ph) * 12, DTOP - 160, 712 + i * 20, DTOP - 190); q.stroke(); } q.restore();
}
function deskScene(q, t, face, o = {}) {
  studio(q, t); if (o.webs) cobwebs(q);
  gamerChair(q, DX, PGY, PS);
  const ty = o.type ? Math.sin(t * 16) * .05 : 0;
  person(q, DX, PGY, PS, { pose: { sit: true, thighK: .22, legs: [[-.06, .06], [.06, -.06]], arms: [[-.25 + ty, 2.45], [.25 - ty, -2.45]], armsFront: [1, 1], headTilt: o.tilt ?? .04, turn: o.turn ?? .15 }, face: { e: face, look: o.look ?? .6, lookY: o.lookY ?? .5 }, look: o.outfit });
  desk(q); deskProps(q, t); if (o.mugs) mugPile(q); laptopBack(q, DX - 40, DTOP, .62, o.glow);
  if (!o.noM) mascot(q, DX + 340, DTOP + 22, .62, t, o.me || 'open', { look: -1 });
}
// ---------------------------------------------------------------- №5: phones, personas, bug reports, the repo card, counters
const WT = (id, i) => (VO.find(v => v.id === id)?.t ?? 0) + (WORDS[id]?.[i]?.[1] ?? 0);
const SX = 72, SY = 392, SW = 836, SH = 766;   // the page area inside the laptop screen
function hookTop() { screen(); g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; for (const [s1, y, sz, col] of [['20 ТЕСТИРОВЩИКОВ', 150, 72, '#fff'], ['И ВСЕ — ИИ', 232, 86, '#ffd23a']]) { g.font = `900 ${sz}px Rubik`; g.lineWidth = 16; g.strokeStyle = '#000'; g.strokeText(s1, W / 2 - 60, y); g.fillStyle = col; g.fillText(s1, W / 2 - 60, y); } g.restore(); }
function labBg(t) { screen(); const gr = g.createRadialGradient(470, 860, 60, 470, 860, 1300); gr.addColorStop(0, '#1c2550'); gr.addColorStop(1, '#070a1c'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(120,160,255,.13)'; for (let y = 20; y < H; y += 60) for (let x = 20; x < W; x += 60) { g.beginPath(); g.arc(x, y, 2.5, 0, TAU); g.fill(); } }
const PERS = [['🇸🇪', 'SE'], ['🇩🇪', 'iPad'], ['🇸🇦', 'RTL'], ['🇯🇵', 'Pixel'], ['🇧🇷', 'S23'], ['🇹🇷', 'iPhone'], ['🇮🇳', 'Pixel'], ['🇫🇷', 'iPad'], ['🇰🇷', 'Galaxy'], ['🇪🇸', 'iPhone'], ['🇮🇹', 'Pixel'], ['🇻🇳', 'iPhone'], ['🇺🇦', 'Pixel'], ['🇨🇳', 'iPad'], ['🇵🇱', 'S23'], ['🇳🇱', 'iPhone'], ['🇮🇩', 'Pixel'], ['🇲🇽', 'iPhone'], ['🇬🇧', 'Pixel'], ['🇰🇿', 'iPhone']];
const ACC = ['#4a8cff', '#25a35a', '#e8574a', '#b07ae8', '#f2a03a'];
function phone(x, y, w, h, draw, o = {}) {   // a phone body with a screen; draw(sx, sy, sw, sh) paints the screen
  g.save(); if (o.rot) { g.translate(x + w / 2, y + h / 2); g.rotate(o.rot); g.translate(-x - w / 2, -y - h / 2); } const r = Math.min(w, h) * .14, b = Math.max(6, w * .045);
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 24; g.shadowOffsetY = 10; rr(x, y, w, h, r); g.fillStyle = '#0c0c12'; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 3; g.strokeStyle = o.ring || 'rgba(255,255,255,.2)'; g.stroke();
  rr(x + b, y + b, w - 2 * b, h - 2 * b, r * .75); g.save(); g.clip(); draw(x + b, y + b, w - 2 * b, h - 2 * b); g.restore();
  if (!o.tablet) { rr(x + w / 2 - w * .14, y + b + 6, w * .28, Math.max(6, w * .05), 8); g.fillStyle = '#000'; g.fill(); } g.restore(); }
function appScreen(sx, sy, sw, sh, o = {}) {   // a made-up messenger: header, chat rows, an input with a send button
  const acc = o.acc || '#4a8cff', u = sw / 300; g.fillStyle = '#f4f6fa'; g.fillRect(sx, sy, sw, sh); g.fillStyle = acc; g.fillRect(sx, sy, sw, 70 * u);
  g.save(); g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = `800 ${24 * u}px Rubik`; g.textAlign = o.rtl ? 'right' : 'left'; g.direction = o.rtl ? 'rtl' : 'ltr'; g.fillText(o.title || 'Чаты', o.rtl ? sx + sw - 18 * u : sx + 18 * u, sy + 44 * u);
  for (let i = 0; i < 4; i++) { const ry = sy + (90 + i * 70) * u, cx = o.rtl ? sx + sw - 40 * u : sx + 40 * u; g.fillStyle = ACC[(i + 1) % 5]; g.beginPath(); g.arc(cx, ry + 24 * u, 22 * u, 0, TAU); g.fill();
    g.fillStyle = '#c8cedb'; const lx = o.rtl ? sx + 20 * u : sx + 74 * u; rr(lx, ry + 10 * u, (150 - i * 12) * u, 12 * u, 6 * u); g.fill(); g.fillStyle = '#dde2ec'; rr(lx, ry + 32 * u, (190 - i * 20) * u, 10 * u, 5 * u); g.fill(); }
  const big = o.big || 1, by = sy + sh - 90 * u; g.fillStyle = '#fff'; g.fillRect(sx, by - 14 * u, sw, 104 * u); rr(sx + 14 * u, by, sw - 28 * u, 62 * u, 31 * u); g.fillStyle = acc; g.fill();
  g.fillStyle = '#fff'; g.font = `800 ${22 * u * big}px Rubik`; g.textAlign = 'center'; g.fillText(o.btn || 'Отправить', sx + sw / 2 + (big > 1.5 ? 60 * u : 0), by + 32 * u); g.restore(); }
function bugBadge(x, y, n, a = 1, sz = 30) { if (a <= 0 || n <= 0) return; g.save(); g.globalAlpha = a; g.beginPath(); g.arc(x, y, sz, 0, TAU); g.fillStyle = '#ff3b4a'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = '#fff'; g.font = `900 ${sz * 1.05}px Rubik`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), x, y + 2); g.restore(); }
function tapRing(x, y, k) { if (k <= 0 || k >= 1) return; g.save(); g.globalAlpha = 1 - k; g.lineWidth = 6; g.strokeStyle = '#ffd23a'; g.beginPath(); g.arc(x, y, 14 + 46 * k, 0, TAU); g.stroke(); g.fillStyle = 'rgba(255,210,58,.5)'; g.beginPath(); g.arc(x, y, 12, 0, TAU); g.fill(); g.restore(); }
function testerHead(x, y, s) { mascot(g, x, y, s, 0, 'open'); }
function phoneGrid(t, dt, o = {}) {   // 4 × 5 phones; each one taps around and counts its bugs
  const cols = 5, pw = 148, ph = 248, gx = 24, gy = 20, x0 = 470 - (cols * pw + (cols - 1) * gx) / 2, y0 = o.y0 ?? 330;
  for (let i = 0; i < 20; i++) { const c = i % cols, r = Math.floor(i / cols), x = x0 + c * (pw + gx), y = y0 + r * (ph + gy), k = eo(seg(dt, (o.stag ?? .04) * i, (o.stag ?? .04) * i + .25)); if (k <= 0) continue;
    g.save(); g.globalAlpha = (o.dim ?? 1) * Math.min(1, k * 1.5); g.translate(x + pw / 2, y + ph / 2); g.scale(.7 + .3 * k, .7 + .3 * k); g.translate(-x - pw / 2, -y - ph / 2);
    phone(x, y, pw, ph, (sx, sy, sw, sh) => { if (o.site) siteScreen(sx, sy, sw, sh); else appScreen(sx, sy, sw, sh, { acc: ACC[i % 5], rtl: i === 2, title: ['Chattar', 'Chats', 'محادثات', 'チャット', 'Conversas'][i % 5] });
      const p = (t * .9 + hash(i) * 3) % 1.2; tapRing(sx + sw * (.25 + .5 * hash(i + Math.floor(t * .9 + hash(i) * 3))), sy + sh * (.3 + .5 * hash(i * 3 + Math.floor(t * .9 + hash(i) * 3))), p / .6); }, { ring: o.red && o.red(i) ? '#ff3b4a' : undefined });
    g.font = '30px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(PERS[i][0], x + 26, y + ph - 26);
    if (o.bugs) bugBadge(x + pw - 10, y + 12, o.bugs(i), 1, 24); g.restore(); } }
function siteScreen(sx, sy, sw, sh) { const u = sw / 300; g.fillStyle = '#f4efe6'; g.fillRect(sx, sy, sw, sh); g.fillStyle = '#1c1714'; g.font = `italic 700 ${34 * u}px Georgia, serif`; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText('Кофе,', sx + 20 * u, sy + 120 * u); g.fillText('ради…', sx + 20 * u, sy + 160 * u);
  rr(sx + 20 * u, sy + 190 * u, sw - 40 * u, 120 * u, 14 * u); g.fillStyle = '#d9c4a5'; g.fill(); rr(sx + 20 * u, sy + sh - 80 * u, sw - 40 * u, 50 * u, 25 * u); g.fillStyle = '#25a35a'; g.fill(); }
function repoCard(dt) { screen(); g.save(); rr(SX, SY, SW, SH, 14); g.clip(); g.fillStyle = '#0d1117'; g.fillRect(SX, SY, SW, SH);
  g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = '700 46px Rubik'; g.fillStyle = '#58a6ff'; g.fillText('mobile-agent-testers', SX + 50, SY + 90);
  rr(SX + 50, SY + 135, 330, 44, 22); g.lineWidth = 2; g.strokeStyle = '#30363d'; g.stroke(); g.font = '600 24px Rubik'; g.fillStyle = '#8b949e'; g.fillText('Public · MIT · бесплатно', SX + 72, SY + 158);
  g.font = '500 32px Rubik'; g.fillStyle = '#e6edf3'; g.fillText('20 AI testers on 20 different phones,', SX + 50, SY + 250); g.fillText('in parallel, on free runners.', SX + 50, SY + 296);
  const n = Math.round(4200 * eo(seg(dt, .5, 2.6))); rr(SX + 50, SY + 360, 330, 96, 22); g.fillStyle = '#21262d'; g.fill(); g.strokeStyle = '#30363d'; g.stroke();
  g.font = '900 44px Rubik'; g.fillStyle = '#e3b341'; g.fillText('★', SX + 80, SY + 410); g.fillStyle = '#e6edf3'; g.fillText(n >= 1000 ? (n / 1000).toFixed(1) + 'K' : String(n), SX + 140, SY + 410);
  g.font = '600 28px Rubik'; g.fillStyle = '#8b949e'; g.fillText('за 3 недели', SX + 410, SY + 410);
  const k = ss(seg(dt, WT('v2', 7) - b0('repo'), WT('v2', 7) - b0('repo') + .3)); g.globalAlpha = k; rr(SX + 50, SY + 510, 400, 70, 18); g.fillStyle = 'rgba(217,119,87,.18)'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#d97757'; g.stroke(); g.font = '800 32px Rubik'; g.fillStyle = '#ffb08a'; g.fillText('Claude Code plugin', SX + 80, SY + 546);
  g.globalAlpha = 1; for (let i = 0; i < 10; i++) { const kk = ss(seg(dt, WT('v2', 11) - b0('repo') + i * .05, WT('v2', 11) - b0('repo') + i * .05 + .2)); if (kk <= 0) continue; g.globalAlpha = kk; g.save(); g.translate(SX + 60 + i * 76, SY + 630); g.scale(kk, kk); phone(0, 0, 56, 96, (a, b2, c, d) => appScreen(a, b2, c, d, { acc: ACC[i % 5] }), {}); g.restore(); } g.restore(); }
function persona(x, y, w, h, a, flag, l1, l2, draw, o = {}) { if (a <= 0) return; screen(); g.save(); g.globalAlpha = Math.min(1, a * 1.5); g.translate(lerp(W + 200, 0, a) - lerp(W + 200, 0, 1) + (1 - a) * 300, 0); phone(x, y, w, h, draw, o);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '56px sans-serif'; g.fillStyle = '#fff'; g.fillText(flag, x + w / 2, y + h + 50); g.font = '900 34px Rubik'; g.lineWidth = 8; g.strokeStyle = '#0a0a10'; g.strokeText(l1, x + w / 2, y + h + 108); g.fillStyle = '#fff'; g.fillText(l1, x + w / 2, y + h + 108);
  g.font = '700 26px Rubik'; g.fillStyle = '#ffd23a'; g.strokeText(l2, x + w / 2, y + h + 146); g.fillText(l2, x + w / 2, y + h + 146); g.restore(); }
function bugCard(x, y, a, title, i) { if (a <= 0) return; screen(); g.save(); g.globalAlpha = Math.min(1, a * 1.4); g.translate(x + (1 - a) * 200, y); g.rotate((i - 1) * .03);
  g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 24; rr(0, 0, 400, 150, 20); g.fillStyle = '#fff'; g.fill(); g.shadowColor = 'transparent'; g.fillStyle = '#ff3b4a'; rr(0, 0, 14, 150, 7); g.fill();
  g.save(); rr(26, 18, 70, 114, 10); g.clip(); appScreen(26, 18, 70, 114, { acc: ACC[i + 1] }); g.restore(); g.strokeStyle = '#ff3b4a'; g.lineWidth = 4; g.beginPath(); g.arc(61, 110, 18, 0, TAU); g.stroke();
  g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = '900 26px Rubik'; g.fillStyle = '#ff3b4a'; g.fillText('🐞 БАГ #' + (12 + i * 7), 114, 46); g.font = '700 28px Rubik'; g.fillStyle = '#1a1a22'; g.fillText(title, 114, 92); g.font = '500 20px Rubik'; g.fillStyle = '#7a7f8a'; g.fillText('скриншот 1 из 3', 114, 124); g.restore(); }
function sticker(txt, x, y, a, col = '#fff', bg = '#e8443c', rot = -.06, sz = 44) { if (a <= 0) return; screen(); g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot); const k = 1.4 - .4 * eo(a); g.scale(k, k); g.font = `900 ${sz}px Rubik`; const w = g.measureText(txt).width + 50;
  rr(-w / 2, -sz * .85, w, sz * 1.7, 18); g.fillStyle = bg; g.fill(); g.lineWidth = 6; g.strokeStyle = '#0a0a10'; g.stroke(); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 0, 3); g.restore(); }
const seIphone = (sx, sy, sw, sh) => appScreen(sx, sy, sw, sh, { acc: '#4a8cff', title: 'Chattar', btn: 'Skicka meddelande', big: 2.6 });
// ---------------------------------------------------------------- captions: 2 words, heavy; the guy white, Claude Code amber, key words yellow
const CAPY = .735;
const span = v => { const i = VO.indexOf(v), nx = VO[i + 1]; let b = v.t + Math.max(.9, (DURS[v.id] ?? 2.5) + .3); if (nx) b = Math.min(b, nx.t - .04); return [v.t - .05, b]; };
function words(v) { const raw = v.text.split(' ').filter(w => /[\wа-яё]/i.test(w)); const ws = WORDS[v.id] || raw.map((w, i) => [w, i * .3]); const base = v.who === 'b' ? '#ffcf8a' : '#ffffff';
  return ws.map(([w, st], i) => { const o = raw[i] || w; const col = (RED[v.id] || []).includes(o.toLowerCase().replace(/[«]/g, '')) ? '#ffe23a' : base; return { w: o.replace(/[«»]/g, ''), st, col }; }); }
function captions(t) {
  const v = VO.find(v => t >= span(v)[0] && t < span(v)[1]); if (!v || NOCAP.has(v.id)) return;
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
const CUTS = (() => { let c = null; return () => c || (c = BEATS.slice(1).map(x => x).map(([, n]) => b0(n))); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  const WTs = (id, i) => WT(id, i);
  ev.push({ t: 0, type: 'sting' }); for (let i = 0; i < 20; i += 4) ev.push({ t: .035 * i + .05, type: 'pop' });
  ev.push({ t: at('repo', 2.6), type: 'ding' }); ev.push({ t: WTs('v2', 7), type: 'pop' });
  for (const i of [0, 7, 11]) ev.push({ t: WTs('v3', i) - .1, type: 'whoosh' });
  for (let j = 0; j < 4; j++) ev.push({ t: at('tap', .25 + j * .55), type: 'pop' }); for (let j = 0; j < 3; j++) ev.push({ t: WTs('v4', 7) - .1 + j * .35, type: 'pop' });
  ev.push({ t: WTs('v6', 4) - .2, type: 'whoosh' }); ev.push({ t: WTs('v6', 6), type: 'ding' }); ev.push({ t: WTs('v6', 8), type: 'pop' });
  ev.push({ t: WTs('v7', 6), type: 'hit' });
  ev.push({ t: WTs('v9', 0), type: 'pop' }); ev.push({ t: WTs('v9', 6), type: 'ding' });
  ev.push({ t: WTs('v11', 2), type: 'whoosh' }); ev.push({ t: WTs('v11', 0) + (DURS.v11 ?? 2) + .2, type: 'hit' });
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
