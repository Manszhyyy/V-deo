// ---------------------------------------------------------------- «Квест» · серия 1: the cast (each has one colour and one trait)
const ARM = { kit: 'hoodie', col: '#2e5a46', pants: '#24242c', face: { hair: '#1a1410', style: 'side', eye: '#2a1a12' }, skin: '#e0ae86' };           // Арман — the narrator
const DAN = { kit: 'hoodie', col: '#b8323a', pants: '#2a2a34', face: { hair: '#7a4a24', style: 'spiky', eye: '#3a2412' }, skin: '#eec6a4', logo: '#ffd23a' };   // Даня — the birthday boy
const ALI = { kit: 'hoodie', col: '#d87aa8', pants: '#3a3a4a', face: { fem: true, long: true, hair: '#2a1810', eye: '#3a2012' }, skin: '#f0c8a8' };      // Алина — afraid of the dark
const TMR = { kit: 'shirt', col: '#e0b030', pants: '#34445e', face: { hair: '#1a1410', style: 'curly', eye: '#2a1a12' }, glasses: true, skin: '#c8946a' }; // Тимур — the joker
const ERL = { kit: 'hoodie', col: '#2a4a8a', pants: '#1c1c24', face: { hair: '#141010', style: 'buzz', eye: '#1a1210' }, skin: '#d8a47a', big: 1.08 };  // Ерлан — afraid of nothing
const HOST = { kit: 'suit', col: '#16161c', hood: '#101014', ghost: true, skin: '#d8a888' };
// figure anchors measured on a still: head centre, head top, the hand of POSE.point()
const headC = (x, yf, s, d = 1) => [x + 35 * s * d, yf - 562 * s], headTop = (yf, s) => yf - 731 * s, handP = (x, yf, s, d = 1) => [x + 250 * s * d, yf - 387 * s];
function hat(x, yf, s, d = 1) { const [hx] = headC(x, yf, s, d), ty = headTop(yf, s); g.save(); g.translate(hx + 20 * s * d, ty + 46 * s); g.rotate(.18 * d); g.scale(s, s);
  F(L([[-58, 0], [58, 0], [6, -170]]), '#ffd23a', 6); for (const k of [.3, .62]) F(L([[-58 * (1 - k), -170 * k], [58 * (1 - k) - 2, -170 * k], [56 * (1 - k - .14), -170 * (k + .14)], [-56 * (1 - k - .14), -170 * (k + .14)]]), '#e8443c', 0); F(L([[-58, 0], [58, 0], [6, -170]]), null, 6); F(E(6, -176, 20, 20), '#fff', 5); g.restore(); }
function dan(x, yf, s, o = {}) { fig(x, yf, s, { ...DAN, ...o }); hat(x, yf, s * (DAN.big || 1), o.dir || 1); }
function torch(x, yf, s, d = 1, ang = 0, len = 900, a = .2) { const [hx, hy] = handP(x, yf, s, d), c = Math.cos(ang), sn = Math.sin(ang), w = len * .34;
  beam([[hx, hy - 12 * s], [hx, hy + 12 * s], [hx + d * c * len - sn * w, hy + sn * len * d + c * w], [hx + d * c * len + sn * w, hy + sn * len * d - c * w]], '#fff4c8', a);
  g.save(); g.translate(hx, hy); g.scale(d, 1); g.rotate(ang); F(R(-40 * s, -14 * s, 70 * s, 28 * s, 6 * s), '#2a2a30', 4); F(R(26 * s, -18 * s, 16 * s, 36 * s, 4 * s), '#5a5a62', 3); g.restore(); glowAt(hx + d * 36 * s, hy, 70 * s, 'rgba(255,244,200,.6)'); }
function dark(cx, cy, r, a = .88) { const gr = g.createRadialGradient(cx, cy, r * .25, cx, cy, r); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
function flickOn(t, rate = 14, p = .25) { return hash(Math.floor(t * rate) * 7.3) > p; }
function shake(t, k) { if (k > 0) g.translate((hash(Math.floor(t * 40)) - .5) * 30 * k, (hash(Math.floor(t * 40) + 9) - .5) * 30 * k); }
function nameplate(name, trait, col, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; textC(name, 540, 470, 104, col, 900); textC(trait, 540, 580, 46, '#fff', 700); g.restore(); }
// ---------------------------------------------------------------- places
function lobby(t) { g.fillStyle = '#2a1c1a'; g.fillRect(0, 0, W, H); for (let i = 0; i < 12; i++) F(R(i * 96, 0, 6, 1380), 'rgba(0,0,0,.18)', 0); glowAt(540, 520, 760, 'rgba(255,170,90,.35)');
  F(R(0, 1380, W, 540), '#3a2a22', 0); for (let i = 0; i < 7; i++) F(R(0, 1380 + i * 80, W, 3), 'rgba(0,0,0,.25)', 0);
  F(R(370, 560, 340, 820, 12), '#1a1210', 7); F(R(392, 584, 296, 796, 8), '#4a2e24', 4); F(R(470, 680, 140, 120, 8), '#120c0a', 4); F(E(650, 1000, 16, 16), '#c8a040', 4);
  F(R(150, 330, 780, 140, 16), '#120808', 6); g.save(); g.font = '900 54px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ff3a3a'; g.shadowColor = '#ff2020'; g.shadowBlur = 30; g.fillText('ПОСЛЕДНИЙ ПАЦИЕНТ', 540, 402); g.restore();
  for (const [bx, by, c, ph] of [[110, 600, '#e8443c', 0], [230, 540, '#ffd23a', 1], [960, 600, '#3a8ae8', 2], [850, 530, '#e8443c', 3]]) { const yy = by + Math.sin(t * 1.4 + ph) * 10; line([[bx, yy + 60], [bx + 8, yy + 330]], 3, 'rgba(255,255,255,.5)'); F(E(bx, yy, 52, 62), c, 6); F(E(bx - 16, yy - 20, 10, 16), 'rgba(255,255,255,.5)', 0); } }
function cake(x, y, t) { F(R(x - 230, y, 460, 26, 8), '#5a3a2a', 5); F(R(x - 200, y + 26, 22, 160, 4), '#3a2418', 3); F(R(x + 178, y + 26, 22, 160, 4), '#3a2418', 3);
  F(R(x - 120, y - 110, 240, 110, 18), '#f4e0d0', 6); F(R(x - 120, y - 110, 240, 34, 14), '#e86a8a', 0); F(R(x - 120, y - 110, 240, 110, 18), null, 6);
  for (let i = 0; i < 5; i++) { const cx = x - 80 + i * 40; F(R(cx - 6, y - 160, 12, 50, 4), ['#3a8ae8', '#ffd23a', '#e8443c', '#4ac86a', '#3a8ae8'][i], 3); F(E(cx + Math.sin(t * 9 + i) * 2, y - 176, 8, 14), '#ffc83a', 0); glowAt(cx, y - 176, 40, 'rgba(255,200,80,.6)'); } }
function ward(t, lit = 1) { g.fillStyle = '#26332e'; g.fillRect(0, 0, W, H); F(R(0, 700, W, 680), '#33433c', 0); for (let r = 0; r < 9; r++) line([[0, 700 + r * 76], [W, 700 + r * 76]], 2, 'rgba(0,0,0,.25)'); for (let i = 0; i < 14; i++) line([[i * 80, 700], [i * 80, 1380]], 2, 'rgba(0,0,0,.2)');
  F(R(0, 1380, W, 540), '#1a221e', 0); for (let i = 0; i < 6; i++) F(R(0, 1380 + i * 90, W, 3), 'rgba(0,0,0,.3)', 0);
  F(R(40, 1170, 380, 60, 8), '#c8c8c0', 5); line([[40, 1060], [40, 1390]], 10, '#6a6a72'); line([[420, 1120], [420, 1390]], 10, '#6a6a72'); line([[40, 1250], [420, 1250]], 8, '#6a6a72'); F(R(60, 1130, 120, 50, 18), '#e8e8e0', 4);
  F(R(760, 420, 280, 960, 6), '#8aa898', 5); for (let i = 1; i < 6; i++) line([[760 + i * 46, 430], [760 + i * 46, 1370]], 4, 'rgba(0,0,0,.18)'); line([[740, 410], [1060, 410]], 8, '#6a6a72');
  F(R(150, 400, 260, 340, 8), '#1a2420', 5); textC('ПАЛАТА 7', 280, 470, 40, '#ff4a4a', 900); F(R(180, 520, 200, 180, 4), '#0c1210', 3);
  F(E(540, 330, 90, 90), '#2a2a30', 6); for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) F(E(540 + Math.cos(i * .785) * (20 + r * 22), 330 + Math.sin(i * .785) * (20 + r * 22), 6, 6), '#0a0a0c', 0);
  if (lit > 0) { g.save(); g.globalAlpha = lit; glowAt(540, 250, 820, 'rgba(210,255,225,.28)'); g.restore(); } shade(.55 * (1 - lit), '4,8,6'); }
function corridor(t, lamps = 1) { const bx0 = 360, bx1 = 720, by0 = 660, by1 = 1110;
  F(L([[0, 0], [W, 0], [bx1, by0], [bx0, by0]]), '#1a201e', 0); F(L([[0, 0], [bx0, by0], [bx0, by1], [0, H]]), '#24322c', 0); F(L([[W, 0], [bx1, by0], [bx1, by1], [W, H]]), '#1f2b26', 0);
  F(L([[0, H], [bx0, by1], [bx1, by1], [W, H]]), '#141816', 0); for (let i = 1; i < 6; i++) { const k = i / 6; line([[lerp(0, bx0, k), lerp(H, by1, k)], [lerp(W, bx1, k), lerp(H, by1, k)]], 2, 'rgba(255,255,255,.05)'); }
  F(R(bx0, by0, bx1 - bx0, by1 - by0), '#10140f', 0); F(R(480, 820, 120, 290, 4), '#050605', 3);
  for (const sd of [0, 1]) { const ex = sd ? W : 0, bx = sd ? bx1 : bx0; line([[ex, H * .55], [bx, lerp(by0, by1, .55)]], 6, 'rgba(0,0,0,.35)');
    for (const [k1, k2] of [[.18, .34], [.55, .66]]) { const P = k => [lerp(ex, bx, k), lerp(H, by1, k), lerp(0, by0, k)]; const [x1, b1_, t1] = P(k1), [x2, b2_, t2] = P(k2);
      F(L([[x1, b1_], [x1, lerp(b1_, t1, .58)], [x2, lerp(b2_, t2, .58)], [x2, b2_]]), '#0a0c0b', 4); } }
  for (const k of [.18, .5, .78]) { const y = lerp(0, by0, k) + 14, w = lerp(300, 70, k); F(R(540 - w / 2, y - 8, w, 16, 6), lamps > 0 ? '#e8f4ec' : '#3a3e3c', 3); if (lamps > 0) { g.save(); g.globalAlpha = lamps; glowAt(540, y + 40, w * 1.6, 'rgba(200,255,220,.3)'); g.restore(); } }
  shade(.5 * (1 - lamps), '2,4,3'); }
function timerPanel(txt, red, glitch, t) { F(R(120, 500, 840, 380, 28), '#08080a', 8, '#2a0a0a'); g.save(); g.font = '900 210px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const dx = glitch ? (hash(Math.floor(t * 30)) - .5) * 40 : 0; if (glitch) { g.fillStyle = 'rgba(40,220,255,.6)'; g.fillText(txt, 540 - dx - 8, 700); } g.fillStyle = red; g.shadowColor = red; g.shadowBlur = 40; g.fillText(txt, 540 + dx, 700); g.restore(); }
function radioBig(x, y, s, t, noise) { g.save(); g.translate(x, y); g.scale(s, s); line([[90, -300], [110, -560]], 20, '#1a1a1e'); F(E(110, -566, 16, 16), '#1a1a1e', 0);
  F(R(-170, -320, 340, 620, 50), '#2a2c30', 8); F(R(-130, -270, 260, 260, 26), '#14161a', 5); for (let r = 0; r < 7; r++) for (let i = 0; i < 7; i++) F(E(-96 + i * 32, -236 + r * 32, 8, 8), '#060708', 0);
  F(R(-110, 30, 220, 90, 14), '#0e2a18', 5); const on = Math.sin(t * 10) > -.2; F(E(120, -290, 14, 14), on ? '#4aff7a' : '#14341e', 3); if (on) glowAt(120, -290, 50, 'rgba(74,255,122,.7)');
  for (let i = 0; i < (noise ? 26 : 0); i++) F(R(-100 + hash(i + Math.floor(t * 20) * 3) * 190, 44 + hash(i * 5 + Math.floor(t * 20)) * 62, 6, 4), '#4aff7a', 0);
  F(R(-150, 170, 300, 90, 20), '#202226', 4); for (let i = 0; i < 3; i++) F(E(-80 + i * 80, 215, 26, 26), '#3a3c42', 4); g.restore(); }
function exitSign(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); F(R(-150, -50, 300, 100, 12), '#0a2a14', 6); g.font = '900 64px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#4aff7a'; g.shadowColor = '#4aff7a'; g.shadowBlur = 30; g.fillText('ВЫХОД', 0, 4); g.restore(); glowAt(x, y, 220 * s, 'rgba(74,255,122,.35)'); }
// ---------------------------------------------------------------- shots
function scene(t) {
  const s = shotAt(t), u = clamp(seg(t, b0(s), b1(s)), 0, 1), dt = t - b0(s); g.save();
  switch (s) {
    case 'hook': { g.fillStyle = '#050607'; g.fillRect(0, 0, W, H); const on = flickOn(t, 10, .3), sw = Math.sin(t * 2.2) * .12;
      g.save(); g.translate(540, 300); g.rotate(sw); line([[0, -300], [0, 0]], 4, '#3a3a3e'); F(L([[-60, 0], [60, 0], [36, -40], [-36, -40]]), '#2a2a2e', 4); if (on) { F(E(0, 10, 26, 16), '#fff4c8', 0); beam([[-50, 10], [50, 10], [460, 1300], [-460, 1300]], '#fff4c8', .16); } g.restore();
      [[150, TMR], [330, ALI], [540, ARM], [750, DAN], [940, ERL]].forEach(([x, K], i) => (K === DAN ? dan : fig)(x, 1480, .62, { ...K, dir: x > 540 ? -1 : 1, pose: POSE.stand(), t, mouth: 'calm', brow: .3 }));
      shade(on ? .55 : .85, '0,0,0'); bigText('5 ДРУЗЕЙ. 1 КВЕСТ.', 640, 74, '#fff', ss(seg(dt, .2, .5))); break; }
    case 'party': { lobby(t);
      [[150, TMR, 'smile'], [330, ALI, 'smile'], [540, DAN, 'smile'], [750, ARM, 'smile'], [930, ERL, 'smile']].forEach(([x, K, m], i) => (K === DAN ? dan : fig)(x, 1470, .64, { ...K, dir: x > 540 ? -1 : 1, pose: i === 2 ? POSE.raise() : POSE.stand(), t, mouth: m, brow: -.2 }));
      cake(540, 1430, t); const fl = seg(t, b1(s) - .45, b1(s) - .1); if (fl > 0 && fl < 1) { g.save(); g.globalAlpha = Math.sin(fl * Math.PI) * .9; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.restore(); } break; }
    case 'cast': { const p = t < WT('v3', 3) - .1 ? 0 : t < WT('v3', 7) - .1 ? 1 : 2, d0 = [b0(s), WT('v3', 3) - .1, WT('v3', 7) - .1][p], a = ss(clamp((t - d0) / .25, 0, 1));
      g.fillStyle = ['#2a1a2a', '#2a2412', '#121a2e'][p]; g.fillRect(0, 0, W, H); glowAt(540, 1000, 700, ['rgba(216,122,168,.3)', 'rgba(224,176,48,.3)', 'rgba(60,110,220,.35)'][p]); F(R(0, 1600, W, 320), 'rgba(0,0,0,.35)', 0);
      if (p === 0) { fig(540, 1600, 1.0, { ...ALI, pose: POSE.carry(), t, mouth: 'pain', brow: .9, eyes: 'wide', sweat: true }); nameplate('АЛИНА', 'боится темноты', '#ff8ac0', a); }
      if (p === 1) { fig(540, 1600, 1.0, { ...TMR, pose: POSE.point(), t, mouth: Math.sin(t * 14) > 0 ? 'smile' : 'shout', brow: -.3 }); nameplate('ТИМУР', 'шутит без остановки', '#ffd23a', a); }
      if (p === 2) { fig(540, 1600, 1.0, { ...ERL, pose: POSE.stand(), t, mouth: 'smirk', brow: -.5 }); nameplate('ЕРЛАН', 'не боится ничего', '#6aa8ff', a); } break; }
    case 'host': { const slam = WT('v4', 4) - .1, wall = WT('v4', 7) - .1;
      if (t < slam) { lobby(t); shade(.35, '10,4,4'); fig(260, 1520, .82, { ...HOST, pose: POSE.point(), t }); { const [mx, my] = headC(260, 1520, .82); ghostMask(mx + 6, my + 8, .9); } const [bx, by] = handP(260, 1520, .82); F(R(bx - 20, by - 60, 170, 110, 8), '#3a2a20', 5);
        [[620, ALI], [800, TMR], [980, DAN]].forEach(([x, K], i) => (K === DAN ? dan : fig)(x, 1480, .64, { ...K, dir: -1, pose: POSE.point(), t, mouth: 'calm', brow: .3 }));
        for (let i = 0; i < 3; i++) { const k = clamp((dt - .2 - i * .45) / .5, 0, 1); if (k <= 0 || k >= 1) continue; const sx = [620, 800, 980][i] - 160 * .64 * 1.5, sy = 1480 - 387 * .64; F(R(lerp(sx, bx + 50, k) - 22, lerp(sy, by - 30, k) - 40 * Math.sin(k * Math.PI) - 36, 44, 72, 8), '#14141a', 4); } }
      else if (t < wall) { const k = clamp((t - slam) / .18, 0, 1); g.fillStyle = '#0c0808'; g.fillRect(0, 0, W, H); shake(t, k >= 1 ? Math.max(0, 1 - (t - slam - .18) / .4) : 0);
        F(R(240, 300, 600, 1200, 10), '#050303', 6); glowAt(540, 900, 500, `rgba(255,170,90,${.4 * (1 - k)})`); F(R(240, 300, 600 * lerp(.15, 1, k), 1200, 10), '#4a2e24', 7); F(E(240 + 600 * lerp(.15, 1, k) - 60, 900, 18, 18), '#c8a040', 4); }
      else { g.fillStyle = '#050304'; g.fillRect(0, 0, W, H); const left = 3600 - Math.floor((t - wall) * 3); timerPanel(timerTxt(left).slice(3), '#ff2a2a', false, t); textC('ДО КОНЦА КВЕСТА', 540, 960, 44, 'rgba(255,255,255,.6)', 700); } break; }
    case 'flick': { const on = flickOn(t, 12, .35); ward(t, on ? 1 : .15);
      [[160, TMR], [330, ALI], [540, ARM], [740, DAN], [920, ERL]].forEach(([x, K]) => (K === DAN ? dan : fig)(x, 1470, .6, { ...K, dir: x > 540 ? -1 : 1, pose: POSE.stand(), t, mouth: 'calm', brow: .5, look: [0, -1] })); break; }
    case 'voice': { g.fillStyle = '#060807'; g.fillRect(0, 0, W, H); shake(t, .25); push(540, 760, 1.0 + u * .08);
      for (let i = 0; i < 4; i++) { const r = 260 + ((dt * 260 + i * 120) % 480); g.save(); g.globalAlpha = Math.max(0, 1 - (r - 260) / 480) * .7; F(E(540, 760, r, r), null, 8, '#ff3a3a'); g.restore(); }
      F(E(540, 760, 250, 250), '#2a2a30', 10); for (let r = 0; r < 5; r++) for (let i = 0; i < 12; i++) F(E(540 + Math.cos(i * .524 + r) * (40 + r * 40), 760 + Math.sin(i * .524 + r) * (40 + r * 40), 12, 12), '#0a0a0c', 0); glowAt(540, 760, 420, 'rgba(255,40,40,.25)'); break; }
    case 'laugh': { ward(t, 1);
      fig(170, 1470, .62, { ...TMR, pose: POSE.point(), t, mouth: Math.sin(t * 14) > 0 ? 'smile' : 'shout', brow: -.3, look: [0, -1] }); fig(350, 1470, .62, { ...ALI, pose: POSE.carry(), t, mouth: 'pain', brow: .6, sweat: true });
      fig(540, 1470, .62, { ...ARM, pose: POSE.stand(), t, mouth: 'smile' }); dan(740, 1470, .62, { dir: -1, pose: POSE.stand(), t, mouth: 'smile', brow: -.2 }); fig(920, 1470, .62, { ...ERL, dir: -1, pose: POSE.stand(), t, mouth: 'smirk', brow: -.4 }); break; }
    case 'zero': { const door = WT('v8', 4) - .1;
      if (t < door) { g.fillStyle = '#050304'; g.fillRect(0, 0, W, H); const z = t > WT('v8', 3) - .15, left = z ? 0 : 3590 - Math.floor(dt * 900); timerPanel(timerTxt(Math.max(0, left)).slice(3), z ? '#ff0a2a' : '#ff2a2a', !z, t); if (z && Math.sin(t * 16) > 0) glowAt(540, 700, 700, 'rgba(255,0,30,.3)'); }
      else { lobby(t); shade(.5, '10,4,4'); push(540, 1000, 1.15); const rat = Math.sin((t - door) * 30) * clamp(1 - (t - door - 1.2) / .6, 0, 1); F(E(650 + rat * 6, 1000, 18, 18), '#c8a040', 4);
        fig(930, 1480, .75, { ...ERL, dir: -1, pose: POSE.guard(), t, mouth: 'shout', brow: .5 }); fig(150, 1480, .62, { ...ALI, pose: POSE.carry(), t, mouth: 'pain', brow: .9, eyes: 'wide', sweat: true });
        F(R(600, 1060, 100, 80, 14), '#8a8a92', 5); F(R(620, 1010, 60, 60, 26), null, 10, '#8a8a92'); } break; }
    case 'check': { const off = WT('v9', 6) - .05; corridor(t, 1); const k = ss(clamp(dt / 3, 0, 1)), sc = lerp(.85, .42, k), yb = lerp(1640, 1240, k);
      fig(540, yb, sc, { ...ERL, pose: POSE.walk(t * 4), t, mouth: 'calm', brow: -.4 }); torch(540, yb, sc, 1, -.45, 700 * sc, .18);
      if (t > off) { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); } break; }
    case 'gone': { const on = dt > .25 || flickOn(t, 20, .5); corridor(t, on ? 1 : 0); if (!on) { g.fillStyle = 'rgba(0,0,0,.9)'; g.fillRect(0, 0, W, H); }
      g.save(); g.translate(560, 1440); g.rotate(-.25 + Math.sin(dt * 2) * .04); F(R(-50, -16, 90, 32, 8), '#2a2a30', 4); F(R(36, -20, 18, 40, 4), '#5a5a62', 3); g.restore(); beam([[600, 1430], [600, 1452], [1080, 1380], [1080, 1560]], '#fff4c8', .2);
      push(540, 1000, 1 + u * .06); break; }
    case 'split': { const go = WT('v12', 3) - .1, alone = WT('v12', 6) - .1;
      if (t < go) { ward(t, .7); fig(200, 1470, .66, { ...TMR, pose: POSE.point(), t, mouth: 'shout', brow: .8 }); dan(420, 1470, .66, { dir: -1, pose: POSE.point(), t, mouth: 'shout', brow: .8 });
        fig(660, 1470, .66, { ...ARM, dir: -1, pose: POSE.stand(), t, mouth: 'pain', brow: .6 }); fig(880, 1470, .66, { ...ALI, dir: -1, pose: POSE.carry(), t, mouth: 'pain', brow: .9, eyes: 'wide', sweat: true }); }
      else if (t < alone) { corridor(t, .6); const k = ss(clamp((t - go) / (alone - go), 0, 1));
        fig(lerp(380, -200, k), 1560, .7, { ...TMR, dir: -1, pose: POSE.walk(t * 4), t, mouth: 'grim', brow: .5 }); fig(lerp(700, 1300, k), 1560, .7, { ...ALI, pose: POSE.walk(t * 4), t, mouth: 'pain', brow: .9 });
        dan(540, lerp(1500, 1180, k), lerp(.6, .34, k), { pose: POSE.walk(t * 4), t, mouth: 'calm' }); }
      else { corridor(t, 0); fig(540, 1520, .8, { ...ARM, pose: POSE.point(), t, mouth: 'grim', brow: .7, eyes: 'wide' }); torch(540, 1520, .8, 1, -.3, 800, .2); dark(840, 1100, 700, .8); } break; }
    case 'radio': { const close = WT('v13', 5) - .1;
      if (t < close) { corridor(t, 0); const k = ss(clamp(dt / 2.4, 0, 1)); fig(lerp(160, 320, k), 1500, .78, { ...ARM, pose: POSE.point(), t, mouth: 'grim', brow: .6 }); torch(lerp(160, 320, k), 1500, .78, 1, .32, 760, .22);
        g.save(); g.translate(800, 1560); g.rotate(-.3); radioBig(0, 0, .22, t, false); g.restore(); dark(780, 1500, 760, .82); }
      else { g.fillStyle = '#070908'; g.fillRect(0, 0, W, H); push(540, 900, 1 + (t - close) * .05); radioBig(540, 980, 1.05, t, true); glowAt(540, 1060, 400, 'rgba(74,255,122,.12)'); } break; }
    case 'static': { g.fillStyle = '#060807'; g.fillRect(0, 0, W, H); shake(t, .35); radioBig(540, 980, 1.15, t, true); for (let i = 0; i < 3; i++) { const r = 360 + ((dt * 300 + i * 140) % 420); g.save(); g.globalAlpha = Math.max(0, 1 - (r - 360) / 420) * .5; F(E(540, 860, r, r * .8), null, 6, '#4aff7a'); g.restore(); }
      g.save(); g.globalAlpha = .12; for (let i = 0; i < 60; i++) F(R(hash(i + Math.floor(t * 24) * 61) * W, hash(i * 3 + Math.floor(t * 24)) * H, 80 + hash(i) * 200, 3), '#fff', 0); g.restore(); break; }
    case 'danya': { corridor(t, 0); const k = ss(clamp(dt / 1.4, 0, 1)), dx = lerp(1180, 760, k), talk = t > WT('v15', 6) - .05;
      fig(250, 1520, .78, { ...ARM, pose: POSE.point(), t, mouth: 'pain', brow: .9, eyes: 'wide', sweat: dt > 1.4 }); torch(250, 1520, .78, 1, -.08, 760, .22);
      dan(dx, 1520, .78, { dir: -1, pose: k < 1 ? POSE.walk(t * 4) : POSE.stand(), t, mouth: talk ? (Math.sin(t * 16) > 0 ? 'talk' : 'smile') : 'smile', brow: -.6, look: [-1, 0] }); dark(720, 1150, 820, .85); glowAt(dx, 1150, 300, 'rgba(255,60,60,.12)'); break; }
    case 'doubt': { const ff = t > WT('v16', 2) - .1;
      g.save(); g.beginPath(); g.rect(0, 0, 540, H); g.clip(); g.fillStyle = '#081009'; g.fillRect(0, 0, W, H); fig(290, 1500, .8, { ...ERL, pose: POSE.stand(), t, mouth: 'shout', brow: .7 }); g.globalAlpha = .25; for (let i = 0; i < 40; i++) F(R(0, hash(i + Math.floor(t * 20) * 7) * H, 540, 4), '#4aff7a', 0); g.restore();
      g.save(); g.beginPath(); g.rect(540, 0, 540, H); g.clip(); g.fillStyle = '#140606'; g.fillRect(0, 0, W, H); glowAt(810, 1000, 420, 'rgba(255,40,40,.3)'); dan(790, 1500, .8, { dir: -1, pose: POSE.stand(), t, mouth: 'smile', brow: -.6 }); g.restore();
      line([[540, 0], [540, H]], 10, '#fff'); textC('ПРАВДА?', 270, 430, 64, '#4aff7a', 900); textC('ЛОЖЬ?', 810, 430, 64, '#ff4a4a', 900);
      if (ff) { const a = ss(clamp((t - WT('v16', 2) + .1) / .25, 0, 1)); g.save(); g.globalAlpha = a; F(E(540, 760, 110, 110), '#ffd23a', 8); textC('?', 540, 768, 150, '#111', 900); g.restore(); } break; }
    case 'choice': { g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H); break; }
  }
  g.restore(); if (s !== 'choice') grade(t);
}
const WT = (id, i) => VO.find(v => v.id === id).t + (WORDS[id]?.[i]?.[1] ?? 0);
const VEND = id => VO.find(v => v.id === id).t + (DURS[id] ?? 2);
const CAPY = t => .7;
function counter(t) { const sw = b0('gone') + .3, n = t < sw ? 5 : 4, k = clamp((t - sw) / .6, 0, 1), pulse = n === 4 ? 1 + Math.sin(k * Math.PI) * .25 : 1;
  g.save(); g.translate(540, 272); g.scale(pulse, pulse); F(R(-190, -38, 380, 76, 38), 'rgba(8,8,12,.8)', 4, n === 4 && k < 1 ? '#ff3a3a' : 'rgba(255,255,255,.4)');
  g.font = '800 34px Rubik'; g.textBaseline = 'middle'; g.textAlign = 'right'; g.fillStyle = '#fff'; g.fillText('ОСТАЛОСЬ:', 70, 2); g.textAlign = 'left'; g.font = '900 46px Rubik'; g.fillStyle = '#ff3b3b'; g.fillText(String(n), 92, 2); g.restore(); }
function clock(t) { if (t < T.choice) { hud(t); counter(t); } }
function cardA(t, x, y, w, h) {   // А: go with Даня — the two walk toward a green EXIT sign at the end of the corridor
  g.fillStyle = '#0c120f'; g.fillRect(x, y, w, h); F(L([[x, y + h], [x + w * .4, y + 200], [x + w * .6, y + 200], [x + w, y + h]]), '#141a17', 0); exitSign(x + w / 2, y + 80, .6, t);
  fig(x + w / 2 - 110, y + h * .88, .38, { ...ARM, pose: POSE.walk(t * 3), t, mouth: 'grim', brow: .4 }); dan(x + w / 2 + 100, y + h * .88, .38, { dir: -1, pose: POSE.walk(t * 3 + 1), t, mouth: 'smile', brow: -.6 }); }
function cardB(t, x, y, w, h) {   // Б: run — Арман runs with the flashlight, Даня's silhouette behind him
  g.fillStyle = '#06080a'; g.fillRect(x, y, w, h); F(R(x, y + h * .72, w, h * .28), '#101412', 0); g.save(); g.globalAlpha = .9; dan(x + 170, y + h * .86, .42, { pose: POSE.stand(), t, mouth: 'smile', brow: -.6 }); g.restore(); g.save(); g.globalAlpha = .65; F(R(x, y, 330, h), '#000', 0); g.restore();
  fig(x + w - 260, y + h * .86, .46, { ...ARM, pose: POSE.run(t * 9), t, mouth: 'pain', brow: .9, eyes: 'wide' }); }
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: at('hook', .05), type: 'sting' }); ev.push({ t: at('hook'), type: 'flicker', d: b1('hook') - b0('hook') }); ev.push({ t: b1('party') - .4, type: 'pop' });
  for (let i = 0; i < 3; i++) ev.push({ t: at('host', .2 + i * .45 + .5), type: 'click' }); ev.push({ t: WT('v4', 4) - .02, type: 'thud' }); ev.push({ t: WT('v4', 7) - .1, type: 'sting' });
  ev.push({ t: at('flick'), type: 'flicker', d: b1('flick') - b0('flick') }); ev.push({ t: at('voice', .05), type: 'sting' });
  ev.push({ t: WT('v8', 3) - .15, type: 'sting' }); ev.push({ t: WT('v8', 4), type: 'rattle' }); ev.push({ t: at('check', .1), type: 'steps', d: WT('v9', 6) - b0('check') - .2, slow: true }); ev.push({ t: WT('v9', 6) - .05, type: 'thud' });
  ev.push({ t: at('gone', .3), type: 'hit' }); ev.push({ t: at('gone', .3), type: 'heart', d: b1('static') - b0('gone') - .3 }); ev.push({ t: WT('v12', 3), type: 'steps', d: WT('v12', 6) - WT('v12', 3) });
  ev.push({ t: at('radio'), type: 'steps', d: WT('v13', 5) - b0('radio') - .2, slow: true }); ev.push({ t: at('danya', .1), type: 'steps', d: 1.3, slow: true }); ev.push({ t: WT('v15', 5), type: 'sting' }); ev.push({ t: WT('v16', 2), type: 'sting' });
  return ev;
}
