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

// ---------------------------------------------------------------- Claude Code as a character: a terminal window whose face is made of glowing pixels
const talkOf = (t, who) => { for (const v of VO) if (v.who === who && t >= v.t && t < v.t + (DURS[v.id] ?? 2)) return .5 + .5 * Math.abs(Math.sin((t - v.t) * 13)) * (.6 + .4 * Math.sin((t - v.t) * 5.3)); return 0; };
const EYE = { open: ['##', '##', '##'], happy: ['.##.', '#..#'], smug: ['..', '##', '##'], wide: ['###', '###', '###', '###'], blink: ['..', '..', '##'] };
const MOUTH = { smile: ['#....#', '.####.'], smug: ['.....#', '#####.'], o: ['.##.', '#..#', '.##.'], flat: ['####'] };
function pix(cx, cy, c, pat, col) { const h = pat.length, w = pat[0].length; g.fillStyle = col;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (pat[j][i] === '#') { g.beginPath(); g.roundRect(cx + (i - w / 2) * c + c * .06, cy + (j - h / 2) * c + c * .06, c * .88, c * .88, c * .18); g.fill(); } }
// o: { e: open|happy|smug|wide|wink, lines: [...] (then the face shrinks to the top and the lines are typed below), dt, a, title, glowCol }
function cc(x, y, w, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const e = o.e || 'open', col = o.col || '#ffb454', talk = talkOf(t, 'b'), blink = e !== 'happy' && e !== 'wink' && ((t + .7) % 3.3) < .12;
  const by = Math.sin(t * 2.2) * 6;
  g.save(); g.globalAlpha = Math.min(1, a * 1.3); g.translate(x + w / 2, y + h / 2 + by + (1 - a) * 80); const k = .85 + .15 * eo(a); g.scale(k, k); g.translate(-w / 2, -h / 2);
  g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 60; g.shadowOffsetY = 24; rr(0, 0, w, h, 40); g.fillStyle = '#0c1016'; g.fill(); g.shadowColor = 'transparent'; g.shadowOffsetY = 0;
  g.lineWidth = 5; g.strokeStyle = o.border || 'rgba(255,180,84,.55)'; g.stroke();
  g.save(); rr(0, 0, w, h, 40); g.clip(); g.fillStyle = '#151a22'; g.fillRect(0, 0, w, 76);
  ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { g.beginPath(); g.arc(44 + i * 38, 38, 11, 0, TAU); g.fillStyle = c; g.fill(); });
  g.font = `700 28px ${MONO}`; g.fillStyle = 'rgba(255,255,255,.55)'; g.textAlign = 'center'; g.textBaseline = 'middle'; if (w > 500) g.fillText(o.title || 'claude code', w / 2 + 40, 39);
  for (let yy = 80; yy < h; yy += 6) { g.fillStyle = 'rgba(255,255,255,.018)'; g.fillRect(0, yy, w, 2); }   // faint scanlines
  const split = !!o.lines, c = split ? w / 34 : w / 15, fy = split ? 76 + c * 4.6 : h * .47, fx = w / 2;
  const glow = col; g.shadowColor = glow; g.shadowBlur = c * .9;
  const eyeL = blink ? 'blink' : e === 'wink' ? 'open' : e, eyeR = blink ? 'blink' : e === 'wink' ? 'blink' : e;
  const ey = fy - c * 1.4; pix(fx - c * 3.0, ey, c, EYE[EYE[eyeL] ? eyeL : 'open'], glow); pix(fx + c * 3.0, ey, c, EYE[EYE[eyeR] ? eyeR : 'open'], glow);
  const my = fy + c * 2.2;
  if (talk > 0) { const rows = Math.max(1, Math.round(talk * 3)); pix(fx, my, c, Array(rows).fill('####'), glow); }
  else pix(fx, my, c, MOUTH[e === 'smug' || e === 'wink' ? 'smug' : e === 'wide' ? 'o' : e === 'happy' ? 'smile' : 'flat'], glow);
  g.shadowBlur = 0;
  if (split) { let ly = 76 + c * 9.6; g.textAlign = 'left'; const dt = o.dt || 0; let last = null;
    g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(40, ly - 60, w - 80, 2);
    for (const l of o.lines) { if (dt < l.at) continue; let s = l.s; const sz = l.sz || 50; if (l.typed) { const n = Math.floor((dt - l.at) * (l.cps || 32)); s = s.slice(0, n); last = { s, ly, sz }; }
      g.font = `800 ${sz}px ${MONO}`; g.globalAlpha = Math.min(1, a * 1.3) * (l.typed ? 1 : eo(seg(dt, l.at, l.at + .2))); g.fillStyle = l.c || '#e6edf3';
      if (l.hl) { const tw = g.measureText(l.s).width; g.save(); g.globalAlpha *= .9; rr(30, ly - sz * .78, tw + 30, sz * 1.56, 10); g.fillStyle = l.hl; g.fill(); g.restore(); g.fillStyle = l.c || '#111'; }
      g.fillText(s, 44, ly); g.globalAlpha = Math.min(1, a * 1.3); ly += l.gap ?? sz * 1.45; }
    if (last && Math.floor(dt * 2.4) % 2 === 0) { g.font = `800 ${last.sz}px ${MONO}`; g.fillStyle = '#e6edf3'; g.fillRect(48 + g.measureText(last.s).width, last.ly - last.sz * .5, last.sz * .55, last.sz); } }
  g.restore(); g.restore();
}
const GREEN = '#3ae08a', RD = '#ff4a4a', AMB = '#ffb454';
// the room behind, out of focus and darker
function backRoom(face) { soft(c => { PL.bedroom(c, { lamp: .6 }); heroBed(c, face); }, 560, 900, 1.3); screen(); g.fillStyle = 'rgba(6,8,20,.55)'; g.fillRect(0, 0, W, H); vignette(.6); }
function topText(l1, l2, a, c2 = '#ffd23a') { if (a <= 0) return; g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  for (const [s, y, sz, col] of [[l1, 250, 88, '#fff'], [l2, 350, 88, c2]]) { g.font = `900 ${sz}px Rubik`; g.lineWidth = 16; g.strokeStyle = '#000'; g.strokeText(s, W / 2 - 60, y); g.fillStyle = col; g.fillText(s, W / 2 - 60, y); } g.restore(); }

// ---------------------------------------------------------------- the shots
const CCBIG = [90, 470, 800, 860];   // the close-up window (x, y, w, h): clear of the captions and the right-side buttons
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), D = b1(s) - b0(s), u = clamp(dt / D, 0, 1), O = [];
  const big = (o) => O.push(() => cc(...CCBIG, t, o));
  const side = (o) => O.push(() => cc(600, 640, 330, 300, t, o));   // Claude Code beside the guy
  switch (s) {
    case 'hook': {   // the first frame already says what this is about
      room(t, { e: 'angry', lookY: .2, look: 1 }, [470, 860, 1.5], [460, 850, 1.62], u, { lamp: .4, fg: false, glow: 'rgba(255,90,90,.4)' });
      side({ e: 'open', border: 'rgba(255,74,74,.8)' });
      O.push(() => { tint('rgba(70,0,10,A)', .18 * (.5 + .5 * Math.sin(t * 10))); topText('ОДНА ФРАЗА —', 'И БАГ НЕ ВЕРНЁТСЯ', 1);
        ['БАГ', 'СНОВА БАГ'].forEach((w, i) => stamp(w, 770, 1060 + i * 150, RD, ss(seg(dt, .35 + i * .45, .55 + i * .45)), 46)); });
      break; }
    case 'cc': backRoom({ e: 'worry', lookY: .2, look: 1 }); big({ e: dt < .5 ? 'wide' : 'smug', a: eo(seg(dt, 0, .3)) }); break;
    case 'ask': case 'doubt': case 'where': {   // the guy, close
      const face = s === 'ask' ? 'neutral' : s === 'doubt' ? 'worry' : 'angry';
      room(t, { e: face, lookY: .2, look: 1 }, [440, 830, 1.75], [445, 830, 1.82], u, { lamp: .6, fg: false });
      side({ e: s === 'where' ? 'smug' : 'open' }); break; }
    case 'phrase': {   // the phrase itself, typed out big: the "save this" moment
      backRoom({ e: 'neutral', lookY: .2, look: 1 });
      big({ e: 'happy', dt, lines: [{ at: .15, s: '> Сначала напиши', typed: 1, cps: 26, c: AMB, sz: 56 }, { at: .8, s: '  тест, который', typed: 1, cps: 26, c: AMB, sz: 56 }, { at: 1.4, s: '  ловит этот баг.', typed: 1, cps: 26, c: AMB, sz: 56 }, { at: 2.3, s: '  Потом исправь.', typed: 1, cps: 26, c: AMB, sz: 56 }] });
      O.push(() => tag('СОХРАНИ', 'ФРАЗУ ДНЯ', 70, 280, ss(seg(dt, .3, .6))));
      break; }
    case 'red': backRoom({ e: 'shock', lookY: .2, look: 1 });
      big({ e: 'wide', border: 'rgba(255,74,74,.8)', dt, lines: [{ at: .1, s: '> npm test', typed: 1 }, { at: .7, s: '✗ корзина: сумма', c: RD }, { at: .9, s: '  = NaN', c: RD }, { at: 1.5, s: '1 тест упал', c: RD, hl: 'rgba(255,74,74,.18)', c2: RD }] });
      O.push(() => stamp('БАГ ПОЙМАН', 470, 1330, RD, ss(seg(dt, 1.6, 1.9)), 56)); break;
    case 'green': backRoom({ e: 'happy', lookY: .2, look: 1 });
      big({ e: 'happy', border: 'rgba(58,224,138,.8)', col: AMB, dt, lines: [{ at: .1, s: 'исправляю…', c: '#8b949e' }, { at: .5, s: '> npm test', typed: 1 }, { at: 1.0, s: '✓ корзина: сумма', c: GREEN }, { at: 1.2, s: '  = 1 800 ₸', c: GREEN }, { at: 1.4, s: '1 тест прошёл', c: GREEN }] }); break;
    case 'back': backRoom({ e: 'worry', lookY: .2, look: 1 }); big({ e: 'smug' }); break;
    case 'wait': backRoom({ e: 'shock', lookY: .2, look: 1 }); big({ e: dt > (DURS.v10 ?? 1.2) + .1 ? 'wink' : 'smug' }); break;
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
  const v = VO.find(v => t >= span(v)[0] && t < span(v)[1]); if (!v || v.id === 'v4') return;   // the phrase is already on screen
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
const CUTS = (() => { let c = null; return () => c || (c = BEATS.slice(1).filter(([, n]) => n !== 'green').map(([, n]) => b0(n))); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: 0, type: 'sting' }); for (const i of [0, 1]) ev.push({ t: at('hook', .35 + i * .45), type: 'hit' });
  ev.push({ t: at('cc', .02), type: 'pop' });
  for (let x = at('phrase', .15); x < at('phrase', 3.0); x += .065) ev.push({ t: x, type: 'click' });
  for (let x = at('red', .1); x < at('red', .5); x += .065) ev.push({ t: x, type: 'click' }); ev.push({ t: at('red', 1.6), type: 'hit' });
  for (let x = at('green', .5); x < at('green', .9); x += .065) ev.push({ t: x, type: 'click' }); ev.push({ t: at('green', 1.0), type: 'pop' });
  ev.push({ t: at('wait', (DURS.v10 ?? 1.2) + .1), type: 'pop' });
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
