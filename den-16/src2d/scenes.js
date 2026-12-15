// ---------------------------------------------------------------- «Скилл недели»: motion graphics on black, orange accents, UI cards
const ORG = '#ff8a4c', ORG2 = '#d97757', GREEN = '#3ae08a', RD = '#ff4a4a', MUT = 'rgba(255,255,255,.55)';
const WT = (id, i) => (VO.find(v => v.id === id)?.t ?? 0) + (WORDS[id]?.[i]?.[1] ?? 0);
const NOCAP = new Set();
function screen() { g.setTransform(1, 0, 0, 1, 0, 0); }
function bg(t) { screen(); g.fillStyle = '#060606'; g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(255,255,255,.07)'; for (let y = 30; y < H; y += 44) for (let x = 30; x < W; x += 44) { const d = Math.hypot(x - 540, y - 900) / 1100; if (d < 1) { g.globalAlpha = 1 - d; g.fillRect(x, y, 3, 3); } } g.globalAlpha = 1;
  glowAt(540 + Math.sin(t * .4) * 220, 1500, 900, 'rgba(217,119,87,.28)'); glowAt(540, 200, 700, 'rgba(255,138,76,.08)'); }
// a big centred title; the second line can sit in an orange pill
function title(l1, l2, y, a, o = {}) { if (a <= 0) return; screen(); g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 30); g.textAlign = 'center'; g.textBaseline = 'middle';
  if (l1) { g.font = `900 ${o.s1 || 74}px Rubik`; g.fillStyle = '#fff'; g.fillText(l1, W / 2, y); }
  if (l2) { g.font = `900 ${o.s2 || 74}px Rubik`; const w = g.measureText(l2).width; if (o.pill !== false) { rr(W / 2 - w / 2 - 28, y + 54, w + 56, 104, 26); g.fillStyle = ORG2; g.fill(); }
    g.fillStyle = o.pill === false ? ORG : '#fff'; g.fillText(l2, W / 2, y + 108); } g.restore(); }
function card(x, y, w, h, a = 1, o = {}) { g.save(); g.globalAlpha = a; g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 50; rr(x, y, w, h, o.r ?? 30); g.fillStyle = o.fill || '#111214'; g.fill(); g.shadowColor = 'transparent';
  g.lineWidth = 3; g.strokeStyle = o.stroke || 'rgba(255,255,255,.12)'; g.stroke(); g.restore(); }
function txt(s, x, y, sz, col = '#fff', wt = 800, al = 'left', font = 'Rubik') { g.font = `${wt} ${sz}px ${font}`; g.fillStyle = col; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); }
function spark(x, y, r, t) { g.save(); g.translate(x, y); g.rotate(t * .8); g.fillStyle = ORG; for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.ellipse(0, -r * .55, r * .16, r * .5, 0, 0, TAU); g.fill(); } g.restore(); }
function typed(s, dt, t0, cps = 28) { return s.slice(0, Math.max(0, Math.floor((dt - t0) * cps))); }
function caret(x, y, sz, dt) { if (Math.floor(dt * 2.4) % 2 === 0) { g.fillStyle = '#fff'; g.fillRect(x + 4, y - sz * .5, sz * .08, sz); } }
function inputBox(x, y, w, s, dt, t0, o = {}) { card(x, y, w, 120, 1, { r: 60, stroke: o.hot ? 'rgba(255,138,76,.7)' : undefined }); spark(x + 64, y + 60, 26, dt); const ty = typed(s, dt, t0, o.cps); g.font = `700 ${o.sz || 40}px Rubik`;
  txt(ty, x + 112, y + 60, o.sz || 40, '#fff', 700); if (ty.length < s.length) caret(x + 112 + g.measureText(ty).width, y + 60, o.sz || 40, dt);
  rr(x + w - 96, y + 24, 72, 72, 36); g.fillStyle = ty.length >= s.length ? ORG2 : '#2a2a2e'; g.fill(); txt('↑', x + w - 60, y + 62, 40, '#fff', 900, 'center'); }
function thumb(x, y, w, h, seed, t) { rr(x, y, w, h, 18); g.save(); g.clip(); const c = [['#3a1e5a', '#ff6a8a'], ['#1e3a5a', '#4ac8ff'], ['#4a2a12', '#ffb03a'], ['#123a2a', '#3ae08a'], ['#3a1212', '#ff5a5a'], ['#2a2a3a', '#b08aff']][seed % 6];
  const gr = g.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, c[0]); gr.addColorStop(1, c[1]); g.fillStyle = gr; g.fillRect(x, y, w, h);
  g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(x + w * .32, y + h * .55, h * .2, 0, TAU); g.fill(); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x + w * .55, y + h * .3, w * .35, h * .12); g.fillRect(x + w * .55, y + h * .5, w * .25, h * .12); g.restore();
  g.save(); g.translate(x + w / 2, y + h / 2); g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.arc(0, 0, h * .16, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-h * .05, -h * .08); g.lineTo(h * .09, 0); g.lineTo(-h * .05, h * .08); g.closePath(); g.fill(); g.restore(); }
const fmtK = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace('.', ',') + ' тыс.' : String(Math.round(n));

// ---------------------------------------------------------------- the shots
function shot(t) {
  const s = shotAt(t), dt = t - b0(s), D = b1(s) - b0(s), u = clamp(dt / D, 0, 1), O = [], inA = eo(seg(dt, 0, .35));
  bg(t);
  switch (s) {
    case 'hook': { title('Claude ведёт', 'твой YouTube', 330, 1, { s2: 80 });
      [-1, 0, 1].forEach((k, i) => { const a = eo(seg(dt, .15 + i * .15, .55 + i * .15)); if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(540 + k * 330, 980 + Math.abs(k) * 40 + (1 - a) * 160); g.rotate(k * .12 + Math.sin(t * 1.2 + i) * .02);
        card(-150, -230, 300, 460, 1, { r: 26 }); thumb(-130, -210, 260, 300, i + 2, t); const v = 1200 + (48000 - 1200) * eio(clamp((dt - .6) / 2, 0, 1)) * (1 - i * .25);
        txt('▶ ' + fmtK(v * (i === 1 ? 1 : .6)), -120, 130, 34, '#fff', 800); g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(-120, 170, 240, 8); g.fillStyle = ORG; g.fillRect(-120, 170, 240 * clamp((dt - .4) / 2, 0, 1), 8); g.restore(); });
      line([[120, 720], [540, 760, 960, 720]], 4, 'rgba(255,255,255,.35)'); break; }
    case 'free': { title('бесплатный', 'скилл', 300, inA, { pill: true });
      const a = eo(seg(dt, .1, .45)); g.save(); g.translate(0, (1 - a) * 80); card(90, 640, 900, 400, a, { r: 34 });
      g.globalAlpha = a; rr(140, 690, 110, 110, 24); g.fillStyle = '#1f1f24'; g.fill(); txt('</>', 195, 747, 44, ORG, 900, 'center');
      txt('youtube-agent-skill', 280, 722, 46, '#fff', 900, 'left', MONO); txt('Claude как продюсер канала', 280, 780, 32, MUT, 700);
      [['MIT', '#2a2a30', '#fff'], ['бесплатно', 'rgba(58,224,138,.18)', GREEN], ['11 навыков', 'rgba(255,138,76,.18)', ORG]].forEach(([b, bgc, c], i) => { const x0 = 140 + [0, 130, 340][i]; rr(x0, 850, [110, 190, 220][i], 60, 30); g.fillStyle = bgc; g.fill(); txt(b, x0 + [55, 95, 110][i], 881, 30, c, 800, 'center'); });
      const f = clamp((dt - .8) / 1.6, 0, 1); txt('установка', 140, 960, 32, MUT, 700); txt(f < 1 ? Math.round(f * 100) + '%' : '≈ 1 мин ✓', 940, 960, 32, f < 1 ? '#fff' : GREEN, 800, 'right');
      rr(140, 990, 800, 22, 11); g.fillStyle = 'rgba(255,255,255,.1)'; g.fill(); rr(140, 990, Math.max(22, 800 * f), 22, 11); g.fillStyle = f < 1 ? ORG : GREEN; g.fill(); g.restore(); break; }
    case 'install': { title('шаг 1', 'ссылка', 300, inA, { pill: false, s2: 74 });
      inputBox(60, 680, 960, 'установи скилл по ссылке 🔗', dt, .15, { sz: 40, cps: 26 });
      const a = eo(seg(dt, 1.7, 2.0)); if (a > 0) { g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 40); card(160, 860, 760, 260, 1, { stroke: 'rgba(58,224,138,.5)' }); spark(230, 930, 26, t);
        txt('Скилл установлен', 280, 930, 44, '#fff', 900); txt('✓ разбор канала   ✓ названия', 230, 1010, 32, GREEN, 700); txt('✓ удержание   ✓ тренды ниши', 230, 1060, 32, GREEN, 700); g.restore(); } break; }
    case 'audit': { title('разбор', 'канала', 300, inA);
      inputBox(60, 600, 960, 'разбери мой канал', dt, .1, { sz: 42, cps: 22 });
      const a = eo(seg(dt, 1.2, 1.5)); if (a > 0) { g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 50); card(90, 770, 900, 520, 1); txt('Что исправить первым', 140, 830, 40, '#fff', 900);
        [['Две темы на одном канале', 'зрители не понимают, о чём ты'], ['Слабые первые 2 секунды', 'листают, не досмотрев'], ['Названия обрезаются', 'не видно главного слова']].forEach(([h, p], i) => {
          const b = eo(seg(dt, 1.6 + i * .45, 1.9 + i * .45)); if (b <= 0) return; g.save(); g.globalAlpha = a * b; g.translate((1 - b) * 40, 0); const y = 920 + i * 125;
          rr(140, y - 34, 68, 68, 20); g.fillStyle = i === 0 ? ORG2 : '#24242a'; g.fill(); txt(String(i + 1), 174, y + 2, 38, '#fff', 900, 'center'); txt(h, 236, y - 12, 36, '#fff', 800); txt(p, 236, y + 32, 28, MUT, 600); g.restore(); }); g.restore(); } break; }
    case 'title': { title('название', 'ролика', 300, inA);
      const a = eo(seg(dt, .1, .45)); g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 60); card(90, 620, 900, 640, 1); thumb(130, 660, 820, 300, 4, t);
      const T = 'Сказал ИИ «на экране» — он нарисовал барана 🐑', ty = typed(T, dt, .6, 24); g.font = '800 38px Rubik'; const words = ty.split(' '); let line_ = '', y = 1020; for (const w of words) { const test = line_ ? line_ + ' ' + w : w; if (g.measureText(test).width > 800) { txt(line_, 140, y, 38, '#fff', 800); line_ = w; y += 52; } else line_ = test; } txt(line_, 140, y, 38, '#fff', 800);
      const done = ty.length >= T.length, n = Math.min(T.length, ty.length); rr(140, 1150, 380, 64, 32); g.fillStyle = done ? 'rgba(58,224,138,.18)' : 'rgba(255,255,255,.08)'; g.fill();
      txt(`${n} / 60 ${done ? '✓ не обрежется' : ''}`, 160, 1183, 30, done ? GREEN : MUT, 800); g.restore(); break; }
    case 'retain': { title('где уходят', 'зрители', 300, inA);
      const a = eo(seg(dt, .1, .45)); g.save(); g.globalAlpha = a; card(90, 620, 900, 640, 1); txt('Удержание', 140, 680, 36, '#fff', 900); txt('0:00', 150, 1045, 26, MUT, 700); txt('0:30', 930, 1045, 26, MUT, 700, 'right');
      const f = clamp((dt - .3) / 1.6, 0, 1), cx = x => 150 + x * 780, cy = v => 1010 - v * 290, curve = x => x < .16 ? 1 - x * 2.6 : .58 - (x - .16) * .25;
      g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 2; for (let k = 0; k <= 4; k++) { g.beginPath(); g.moveTo(150, cy(k / 4)); g.lineTo(930, cy(k / 4)); g.stroke(); }
      g.beginPath(); for (let x = 0; x <= f; x += .01) { const px = cx(x), py = cy(curve(x)); x ? g.lineTo(px, py) : g.moveTo(px, py); } g.lineWidth = 8; g.strokeStyle = ORG; g.stroke();
      const m = eo(seg(dt, 1.8, 2.1)); if (m > 0) { g.globalAlpha = a * m; g.beginPath(); g.arc(cx(.16), cy(curve(.16)), 18 + 6 * Math.sin(t * 8), 0, TAU); g.fillStyle = RD; g.fill(); rr(cx(.16) + 30, cy(curve(.16)) - 100, 340, 76, 20); g.fillStyle = 'rgba(255,74,74,.18)'; g.fill(); txt('0:05 — уходят здесь', cx(.16) + 50, cy(curve(.16)) - 62, 30, RD, 800); }
      const tip = eo(seg(dt, 2.6, 2.9)); if (tip > 0) { g.globalAlpha = a * tip; rr(140, 1100, 800, 90, 22); g.fillStyle = 'rgba(58,224,138,.14)'; g.fill(); txt('💡 покажи результат в первую секунду', 165, 1145, 30, GREEN, 800); } g.restore(); break; }
    case 'viral': { title('что залетает', 'в твоей нише', 300, inA, { s2: 66 });
      [['×14', 0], ['×9', 1], ['×6', 2], ['×4', 3], ['×3', 4], ['×2', 5]].forEach(([b, i]) => { const a = eo(seg(dt, .1 + i * .1, .45 + i * .1)); if (a <= 0) return; const x = 90 + (i % 2) * 460, y = 640 + Math.floor(i / 2) * 230, hot = i === 0 && dt > 1.6;
        g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 50); card(x, y, 440, 210, 1, { r: 24, stroke: hot ? 'rgba(255,138,76,.9)' : undefined }); thumb(x + 14, y + 14, 200, 182, i, t); rr(x + 236, y + 30, 160, 70, 35); g.fillStyle = i < 2 ? ORG2 : '#24242a'; g.fill(); txt(b, x + 316, y + 66, 40, '#fff', 900, 'center');
        txt('просмотров', x + 236, y + 130, 26, MUT, 700); txt('выше обычного', x + 236, y + 164, 26, MUT, 700); g.restore(); });
      const r = eo(seg(dt, 1.8, 2.1)); if (r > 0) { g.save(); g.globalAlpha = r; rr(140, 1300, 800, 76, 38); g.fillStyle = 'rgba(255,138,76,.2)'; g.fill(); txt('🔥 №1: результат в первую секунду', 540, 1339, 32, ORG, 800, 'center'); g.restore(); } break; }
    case 'cta': { const a = eo(seg(dt, 0, .3)); screen(); g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 150px Rubik'; g.fillStyle = ORG; g.shadowColor = 'rgba(255,138,76,.6)'; g.shadowBlur = 40; g.fillText('«КАНАЛ»', W / 2, 420); g.shadowBlur = 0;
      g.font = '900 56px Rubik'; g.fillStyle = 'rgba(255,255,255,.8)'; g.fillText('в комментариях', W / 2, 540); g.restore();
      const b = eo(seg(dt, .3, .6)); g.save(); g.globalAlpha = b; g.translate(0, (1 - b) * 60); card(90, 700, 900, 560, 1); txt('Комментарии', 140, 760, 36, '#fff', 900);
      g.beginPath(); g.arc(170, 870, 40, 0, TAU); g.fillStyle = '#3a3a44'; g.fill(); const ty = typed('КАНАЛ', dt, .7, 8); txt(ty, 235, 870, 46, '#fff', 900); if (ty.length < 5) caret(235 + (g.font = '900 46px Rubik', g.measureText(ty).width), 870, 46, dt);
      const h = eo(seg(dt, 1.5, 1.8)); if (h > 0) { g.save(); g.globalAlpha = b * h; txt('♥', 920, 870, 52, RD, 900, 'center'); g.restore(); }
      const r = eo(seg(dt, 2.0, 2.4)); if (r > 0) { g.save(); g.globalAlpha = b * r; g.translate((1 - r) * 40, 0); g.beginPath(); g.arc(250, 1010, 36, 0, TAU); g.fillStyle = ORG2; g.fill(); txt('BY', 250, 1012, 26, '#fff', 900, 'center');
        rr(310, 960, 620, 200, 28); g.fillStyle = '#1c1d22'; g.fill(); txt('держи скилл и инструкцию 👇', 340, 1010, 32, '#fff', 800); txt('github.com/…/youtube-agent-skill', 340, 1070, 28, ORG, 700, 'left', MONO); txt('🔗 инструкция по установке', 340, 1120, 28, MUT, 700); g.restore(); } g.restore(); break; }
    default: { screen(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  }
  return O;
}
// ---------------------------------------------------------------- captions (two words at a time, key words orange)
const CAPY = .735;
const span = v => { const i = VO.indexOf(v), nx = VO[i + 1]; let b = v.t + Math.max(.9, (DURS[v.id] ?? 2.5) + .3); if (nx) b = Math.min(b, nx.t - .04); return [v.t - .05, b]; };
function words(v) { const raw = v.text.split(' ').filter(w => /[\wа-яё]/i.test(w)); const ws = WORDS[v.id] || raw.map((w, i) => [w, i * .3]);
  return ws.map(([w, st], i) => { const o = raw[i] || w; const col = (RED[v.id] || []).includes(o.toLowerCase().replace(/[«]/g, '')) ? ORG : '#ffffff'; return { w: o.replace(/[«»]/g, ''), st, col }; }); }
function captions(t) {
  const v = VO.find(v => t >= span(v)[0] && t < span(v)[1]); if (!v || NOCAP.has(v.id)) return;
  const [a, b] = span(v), al = ss(seg(t, a, a + .06)) * (1 - ss(seg(t, b - .1, b))), ws = words(v), chunks = []; let cur = [];
  ws.forEach((x, i) => { cur.push(i); if (cur.length === 2 || /[.,:!?—…]$/.test(x.w)) { chunks.push(cur); cur = []; } }); if (cur.length) chunks.push(cur);
  let k = 0; ws.forEach((x, i) => { if (t >= v.t + x.st - .05) k = i; }); const ch = chunks.find(c => c.includes(k)), c0 = v.t + ws[ch[0]].st - .05, pop = eo(seg(t, c0, c0 + .1));
  g.save(); g.globalAlpha = al; g.textBaseline = 'middle'; g.textAlign = 'left'; g.lineJoin = 'round'; const FS = 88; g.font = `900 ${FS}px Rubik`;
  const items = ch.map(i => ws[i]), sp = FS * .28, wd = items.map(x => g.measureText(x.w).width), tot = wd.reduce((p, q) => p + q, 0) + sp * (items.length - 1);
  const sc = Math.min(1, (W - 260) / tot) * (.8 + .2 * pop); g.translate(470, H * CAPY); g.scale(sc, sc); let x = -tot / 2;
  items.forEach((it, j) => { g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 18; g.shadowOffsetY = 6; g.lineWidth = 16; g.strokeStyle = '#0a0a10'; g.strokeText(it.w, x, 0); g.shadowColor = 'transparent'; g.fillStyle = it.col; g.fillText(it.w, x, 0); x += wd[j] + sp; });
  g.restore();
}
// ---------------------------------------------------------------- frame
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const O = shot(Math.min(t, DUR - .01)); O.forEach(f => { screen(); g.save(); f(); g.restore(); }); screen(); vignette(.35); grain(t, .05);
  for (const c of CUTS()) { const d = t - c; if (d > -.05 && d < .08) { g.fillStyle = `rgba(255,255,255,${.12 * (1 - Math.abs(d - .015) / .065)})`; g.fillRect(0, 0, W, H); } }
  captions(t);
}
const CUTS = (() => { let c = null; return () => c || (c = BEATS.slice(1).map(([, n]) => b0(n))); })();
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: 0, type: 'sting' }); for (let i = 0; i < 3; i++) ev.push({ t: .15 + i * .15, type: 'pop' });
  ev.push({ t: at('free', .1), type: 'pop' }); ev.push({ t: at('free', 2.4), type: 'ding' });
  for (let x = at('install', .15); x < at('install', 1.5); x += .07) ev.push({ t: x, type: 'click' }); ev.push({ t: at('install', 1.7), type: 'ding' });
  for (let x = at('audit', .1); x < at('audit', .9); x += .07) ev.push({ t: x, type: 'click' }); for (let i = 0; i < 3; i++) ev.push({ t: at('audit', 1.6 + i * .45), type: 'pop' });
  for (let x = at('title', .6); x < at('title', 2.4); x += .08) ev.push({ t: x, type: 'click' }); ev.push({ t: at('title', 2.5), type: 'ding' });
  ev.push({ t: at('retain', 1.8), type: 'hit' }); ev.push({ t: at('retain', 2.6), type: 'pop' });
  for (let i = 0; i < 6; i++) ev.push({ t: at('viral', .1 + i * .1), type: 'pop' }); ev.push({ t: at('viral', 1.6), type: 'ding' });
  ev.push({ t: at('cta', .05), type: 'hit' }); for (let x = at('cta', .7); x < at('cta', 1.4); x += .12) ev.push({ t: x, type: 'click' }); ev.push({ t: at('cta', 1.5), type: 'pop' }); ev.push({ t: at('cta', 2.0), type: 'ding' });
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
