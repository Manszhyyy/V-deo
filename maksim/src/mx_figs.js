// ---------------------------------------------------------------- «Генерал Максим»: realistic figures (7.5 heads, shaded limbs, armour, cloaks, blood)
const OUT = '#16100c', BLOOD = '#8a0a0a', BLOOD2 = '#c41414';
const SK = { hero: '#d9a37e', pale: '#ecc4a2', dark: '#9a6a48', ger: '#e8bc9c', old: '#d8b096' };
function shadeCol(c, k) { let r, gg, b; if (c[0] === '#') { const n = parseInt(c.slice(1), 16); r = n >> 16; gg = (n >> 8) & 255; b = n & 255; } else [r, gg, b] = c.match(/\d+/g).map(Number); const f = v => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); return `rgb(${f(r)},${f(gg)},${f(b)})`; }
// a tapered limb from A to B, shaded across its width (light from the upper left)
function limb(ax, ay, bx, by, r1, r2, col, lw = 3) {
  const dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, an = Math.atan2(dy, dx);
  g.beginPath(); g.moveTo(ax + nx * r1, ay + ny * r1); g.lineTo(bx + nx * r2, by + ny * r2); g.arc(bx, by, r2, an + Math.PI / 2, an - Math.PI / 2, true); g.lineTo(ax - nx * r1, ay - ny * r1); g.arc(ax, ay, r1, an - Math.PI / 2, an + Math.PI / 2, true); g.closePath();
  const gr = g.createLinearGradient(ax + nx * r1, ay + ny * r1, ax - nx * r1, ay - ny * r1); gr.addColorStop(0, shadeCol(col, -.32)); gr.addColorStop(.55, col); gr.addColorStop(1, shadeCol(col, .18));
  g.fillStyle = gr; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = OUT; g.lineJoin = 'round'; g.stroke(); } }
// one continuous limb through joints: pts [[x,y]…], prof(seg, t) → [backR, frontR]; filled as one shape (no seams at the joints)
function chain(pts, prof, col, lw = 3) { const Lp = [], Rp = [];
  for (let i = 0; i < pts.length - 1; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], n = 7;
    for (let k = (i ? 1 : 0); k <= n; k++) { const t = k / n, x = lerp(ax, bx, t), y = lerp(ay, by, t); let dx = bx - ax, dy = by - ay;
      if (k === n && i < pts.length - 2) { dx += pts[i + 2][0] - bx; dy += pts[i + 2][1] - by; } const l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, [rb, rf] = prof(i, t);
      Lp.push([x + nx * rb, y + ny * rb]); Rp.push([x - nx * rf, y - ny * rf]); } }
  const A = pts[0], B = pts[pts.length - 1], all = Lp.concat(Rp.reverse());
  g.beginPath(); g.moveTo(...all[0]); for (let i = 1; i < all.length - 1; i++) { const mx = (all[i][0] + all[i + 1][0]) / 2, my = (all[i][1] + all[i + 1][1]) / 2; g.quadraticCurveTo(all[i][0], all[i][1], mx, my); } g.lineTo(...all[all.length - 1]); g.closePath();
  const dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * 50, ny = dx / l * 50, cx = (A[0] + B[0]) / 2, cy = (A[1] + B[1]) / 2;
  const gr = g.createLinearGradient(cx + nx, cy + ny, cx - nx, cy - ny); gr.addColorStop(0, shadeCol(col, -.38)); gr.addColorStop(.45, col); gr.addColorStop(.8, shadeCol(col, .14)); gr.addColorStop(1, shadeCol(col, -.1));
  g.fillStyle = gr; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = OUT; g.lineJoin = 'round'; g.stroke(); } }
const bump = (t, c, w) => Math.max(0, 1 - Math.abs(t - c) / w);
const LEGP = (i, t) => i === 0 ? [lerp(48, 34, t) + 4 * bump(t, .35, .5), lerp(46, 32, t) + 9 * bump(t, .3, .5)] : [lerp(32, 18, t) + 14 * bump(t, .28, .35), lerp(30, 19, t) + 2 * bump(t, .2, .3)];
const ARMP = (i, t) => i === 0 ? [lerp(38, 27, t) + 4 * bump(t, .55, .4), lerp(34, 26, t) + 8 * bump(t, .5, .4)] : [lerp(29, 18, t) + 5 * bump(t, .2, .3), lerp(28, 19, t) + 3 * bump(t, .2, .3)];
const PANTP = (i, t) => i === 0 ? [lerp(54, 42, t), lerp(54, 42, t)] : [lerp(42, 32, t), lerp(42, 32, t)];
function grad(x0, y0, x1, y1, stops) { const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => gr.addColorStop(o, c)); return gr; }
function F(fn, fill, lw = 3, st = OUT) { g.beginPath(); fn(); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = st; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); } }
const pt = (x, y, a, len) => [x + Math.sin(a) * len, y + Math.cos(a) * len];
// poses: angles from straight down, + = forward. a: arm (upper, elbow), l: leg (thigh, knee ≤ 0)
const POSE = {
  stand: () => ({ fa: [.15, .25], na: [-.1, .2], fl: [-.06, 0], nl: [.1, -.02], lean: 0 }),
  walk: ph => { const s = Math.sin(ph); return { fa: [-.35 * s, .3], na: [.35 * s, .3], fl: [.42 * s, -Math.max(0, -Math.cos(ph)) * .7], nl: [-.42 * s, -Math.max(0, Math.cos(ph)) * .7], lean: .04, bob: Math.abs(Math.cos(ph)) * 10 }; },
  run: ph => { const s = Math.sin(ph); return { fa: [-.9 * s, 1.4], na: [.9 * s, 1.4], fl: [.8 * s, -.5 - Math.max(0, -Math.cos(ph)) * 1.2], nl: [-.8 * s, -.5 - Math.max(0, Math.cos(ph)) * 1.2], lean: .22, bob: Math.abs(Math.cos(ph)) * 26 }; },
  guard: () => ({ fa: [1.2, .9], na: [.9, .9], fl: [-.28, -.1], nl: [.32, -.25], lean: .08, crouch: 30 }),
  atk: k => { const w = k < .35 ? k / .35 : 1 - (k - .35) / .65 * .2, a = k < .35 ? lerp(1.2, 2.9, ss(k / .35)) : lerp(2.9, 1.25, ss(Math.min(1, (k - .35) / .3))); return { fa: [a, k < .35 ? -.4 : lerp(-.4, .05, ss(Math.min(1, (k - .35) / .3)))], na: [.7, 1.1], fl: [-.4, -.1], nl: [.45 * w, -.3], lean: k < .35 ? -.06 : .16, crouch: 40 }; },
  thrust: k => ({ fa: [lerp(.9, 1.55, ss(k)), lerp(1.2, 0, ss(k))], na: [.7, 1.1], fl: [-.45, -.05], nl: [lerp(.3, .6, k), -.35], lean: lerp(.05, .2, k), crouch: 40 }),
  block: () => ({ fa: [.9, 1.0], na: [1.35, .35], fl: [-.35, -.1], nl: [.3, -.3], lean: -.04, crouch: 40 }),
  raise: () => ({ fa: [2.9, .1], na: [-.2, .2], fl: [-.1, 0], nl: [.1, 0], lean: -.05 }),
  raise2: () => ({ fa: [2.8, .15], na: [2.6, .2], fl: [-.12, 0], nl: [.12, 0], lean: -.06 }),
  point: () => ({ fa: [.1, .2], na: [1.5, .05], fl: [-.06, 0], nl: [.1, -.02], lean: .02 }),
  kneel: () => ({ fa: [.1, .2], na: [0, .2], fl: [-.05, -1.5], nl: [1.45, -1.45], lean: .05, kneel: 1 }),
  ride: () => ({ fa: [.5, .9], na: [.6, .9], fl: [1.0, -1.3], nl: [1.1, -1.4], lean: .05, sit: 1 }),
  sit: () => ({ fa: [.4, .9], na: [.5, .9], fl: [1.5, -1.5], nl: [1.55, -1.55], lean: 0, sit: 1 }),
  stagger: () => ({ fa: [-.6, .5], na: [.5, .8], fl: [-.2, -.3], nl: [.35, -.4], lean: -.25, crouch: 60 }),
  hurt: () => ({ fa: [.3, .5], na: [.9, 1.6], fl: [-.15, -.2], nl: [.25, -.3], lean: .3, crouch: 50 }),
  carry: () => ({ fa: [.5, 1.2], na: [.6, 1.25], fl: [-.06, 0], nl: [.1, -.02], lean: 0 }),
};
// kit: 'general' | 'legion' | 'praet' | 'centurion' | 'barb' | 'glad' | 'emperor' (Коммод, gold) | 'toga' (Марк Аврелий) | 'tunic' | 'slave'
function fig(x, yf, s, o = {}) {
  const d = o.dir || 1, p = o.pose || POSE.stand(), sk = o.skin || SK.hero, kit = o.kit === 'dress' ? 'toga' : (o.kit || 'tunic'), TC = o.kit === 'dress' ? (o.col || '#3a5a8a') : '#efe8da', big = o.big || 1, S2 = s * big;
  const bob = (p.bob || 0) + (p.crouch || 0), hipY = -480 + bob + (p.kneel ? 245 : 0) + (p.sit ? 190 : 0);
  g.save(); g.translate(x, yf); g.scale(S2 * d, S2);
  if (!o.noShadow && !p.sit) { g.save(); g.globalAlpha = .28; F(E(10, 0, 170, 26), '#000', 0); g.restore(); }
  g.translate(0, hipY); g.rotate(p.lean || 0);
  const SH = [0, -320], cloth = { general: '#9a1418', legion: '#a81c1c', praet: '#4a1a4a', centurion: '#a81c1c', barb: '#6a5034', glad: '#e8dcc0', emperor: '#5a1a6a', toga: TC, tunic: o.col || '#8a6a48', slave: '#9a8a6a' }[kit];
  const armor = { general: 'cuir', legion: 'seg', praet: 'seg', centurion: 'seg', emperor: 'gold' }[kit], legCol = kit === 'barb' ? '#5a4a3a' : sk;
  // legs: thigh 240, shin 235
  const legs = (side) => { const [a1, a2] = side ? p.nl : p.fl, hx = side ? 14 : -14, [kx, ky] = pt(hx, -10, a1, 240), [ax, ay] = pt(kx, ky, a1 + a2, 235), sc = side ? 0 : -.14;
    if (kit === 'barb') chain([[hx, -10], [kx, ky], [ax, ay]], PANTP, shadeCol('#6a5a44', sc)); else chain([[hx, -10], [kx, ky], [ax, ay]], LEGP, shadeCol(legCol, sc));
    if (kit === 'barb') for (let i = 1; i < 4; i++) { const q = i * .25; line([[kx + (ax - kx) * q - 34, ky + (ay - ky) * q], [kx + (ax - kx) * q + 34, ky + (ay - ky) * q + 10]], 4, '#3a2a1a'); }
    if (side && kit !== 'toga') { g.save(); g.globalAlpha = .3; line([[kx + 18, ky - 10], [kx + 26, ky + 10]], 2.5, OUT); g.restore(); }
    // the foot / sandal
    const fc = kit === 'slave' ? shadeCol(sk, sc) : kit === 'barb' ? '#3a2a1e' : shadeCol('#6a4428', sc);
    F(L([[ax - 24, ay - 14], [ax + 18, ay - 12], [ax + 58, ay + 2], [ax + 60, ay + 14], [ax - 26, ay + 14]]), fc, 2.5);
    if (kit !== 'barb' && kit !== 'toga' && kit !== 'slave') for (let i = 1; i < 4; i++) { const q = .62 + i * .1; line([[kx + (ax - kx) * q - 22, ky + (ay - ky) * q + 4], [kx + (ax - kx) * q + 20, ky + (ay - ky) * q - 6]], 3, '#4a2a14'); }
    if ((side && (armor === 'cuir' || armor === 'gold' || o.greave)) || (kit === 'glad' && side)) { const ux = kx + (ax - kx) * .08, uy = ky + (ay - ky) * .08, lx = kx + (ax - kx) * .82, ly = ky + (ay - ky) * .82;
      F(L([[ux - 30, uy - 4], [ux + 34, uy], [lx + 26, ly], [lx - 22, ly]]), grad(kx - 30, 0, kx + 30, 0, [[0, '#6a6a74'], [.55, armor === 'gold' ? '#f0d070' : '#d8dce4'], [1, '#8a8a94']]), 2.5); }
    return [ax, ay]; };
  // arms: upper 190, forearm 175
  const arm = (near) => { const [a1, a2] = near ? p.na : p.fa, sx = near ? 30 : -24, sy = SH[1] + 14, [ex, ey] = pt(sx, sy, a1, 190), [hx, hy] = pt(ex, ey, a1 + a2, 170), sc = near ? 0 : -.16;
    const sleeve = (armor || kit === 'legion') ? cloth : (kit === 'toga' ? TC : kit === 'tunic' || kit === 'slave' ? cloth : null);
    chain([[sx, sy], [ex, ey], [hx, hy]], ARMP, shadeCol(sk, sc));
    if (sleeve) { const [mx, my] = pt(sx, sy, a1, kit === 'toga' ? 175 : 85); chain([[sx, sy - 6], [mx, my]], (i, t) => [lerp(44, 40, t), lerp(44, 40, t)], shadeCol(sleeve, sc)); }
    else if (o.muscle !== false) { g.save(); g.globalAlpha = .3; const [m1x, m1y] = pt(sx, sy, a1, 60); line([[m1x + Math.cos(a1) * 14, m1y - Math.sin(a1) * 14], [m1x + Math.cos(a1) * 30, m1y - Math.sin(a1) * 30]], 3, OUT); g.restore(); }
    if ((kit === 'glad' && !near) || (o.manica && !near)) { for (let i = 0; i < 5; i++) { const q = .08 + i * .17, cx = ex + (hx - ex) * q, cy = ey + (hy - ey) * q; F(E(cx, cy, 34, 13, -(a1 + a2) + Math.PI / 2 + Math.PI / 2), grad(cx - 30, 0, cx + 30, 0, [[0, '#7a7e88'], [.6, '#d8dce4'], [1, '#9a9ea8']]), 2); } }
    if (armor === 'cuir' || armor === 'gold' || kit === 'centurion' || kit === 'praet') { const q1 = .2, q2 = .75; chain([[ex + (hx - ex) * q1, ey + (hy - ey) * q1], [ex + (hx - ex) * q2, ey + (hy - ey) * q2]], (i, t) => [31 - t * 6, 31 - t * 6], armor === 'gold' ? '#a8801a' : '#5a3a22', 2.5); }
    // the fist
    const fa = a1 + a2; g.save(); g.translate(hx, hy); g.rotate(-fa); F(L([[-24, -6], [-26, 26], [-8, 40], [22, 38], [28, 14], [22, -8]]), shadeCol(sk, sc - .04), 2.5); g.globalAlpha = .45; line([[-14, 30], [16, 30]], 2, OUT); line([[18, 6], [26, 18]], 2, OUT); g.restore();
    return [hx, hy, fa]; };
  // the cloak behind everything
  if (o.cloak) { const cc = o.cloak, wv = Math.sin((o.t || 0) * 3) * 20 + (p.lean || 0) * 200 + (p.bob ? 60 : 0); F(L([[-40, SH[1] - 10], [70, SH[1] - 10], [-60 - wv * .3, 120], [-240 - wv, 260 + (p.bob ? -80 : 0)], [-170 - wv * .6, -60]]), grad(-200, 0, 60, 0, [[0, shadeCol(cc, -.45)], [1, cc]])); }
  // the far arm (the weapon arm) and its weapon
  const W1 = arm(false); weapon(W1[0], W1[1], W1[2], o);
  const f1 = legs(false);
  // the torso: a 3/4 silhouette — a curved back, a deep chest in front, a narrower waist
  const ch = SH[1], TP = (k = 0) => () => { g.moveTo(-66 - k, 10); g.bezierCurveTo(-92 - k, -120, -104 - k, ch + 90, -78 - k, ch + 10); g.quadraticCurveTo(-40, ch - 22 - k, 20, ch - 20 - k); g.quadraticCurveTo(84 + k, ch - 18 - k, 100 + k, ch + 50);
    g.bezierCurveTo(118 + k, ch + 120, 92 + k, ch + 190, 78 + k, ch + 240); g.quadraticCurveTo(70 + k, -60, 74 + k, 10); g.closePath(); };
  const metal = (M) => grad(-100, 0, 110, 0, [[0, M[0]], [.6, M[1]], [.85, M[2]], [1, M[1]]]);
  if (kit === 'glad' || kit === 'slave' || kit === 'barb') { F(TP(), grad(-100, 0, 110, 0, [[0, shadeCol(sk, -.32)], [.6, sk], [1, shadeCol(sk, .12)]])); torsoMuscle(ch);
    if (kit === 'barb' && o.fur !== false) { F(L([[-90, ch + 10], [-50, ch - 14], [-24, ch + 150], [-84, ch + 210]]), '#6a4a2a', 2.5); F(L([[50, ch - 16], [96, ch + 30], [86, ch + 200], [36, ch + 150]]), '#6a4a2a', 2.5); } }
  else F(TP(), grad(-100, 0, 110, 0, [[0, shadeCol(cloth, -.35)], [.6, cloth], [1, shadeCol(cloth, .1)]]));
  if (armor === 'seg') { g.save(); g.beginPath(); TP(4)(); g.clip(); for (let i = 0; i < 8; i++) { const y0 = 6 - i * 36; F(L([[-130, y0 + 6], [140, y0 - 4], [140, y0 - 38], [-130, y0 - 28]]), metal(['#50545e', '#c4c8d2', '#f0f2f6']), 2.5); }
    g.restore(); F(L([[-70, ch - 8], [20, ch - 26], [80, ch - 14], [92, ch + 54], [-86, ch + 60]]), metal(['#5a5e68', '#d0d4dc', '#f4f6fa']), 2.5); for (const xx of [-40, 40]) F(E(xx, ch + 60, 7, 7), '#c8a040', 1.5); }
  if (armor === 'cuir' || armor === 'gold') { const M = armor === 'gold' ? ['#7a5a10', '#e8c048', '#fff0a8'] : ['#5a5e68', '#c8ccd6', '#f6f8fc'];
    F(TP(5), metal(M)); g.save(); g.globalAlpha = .55; line([[14, ch + 70], [60, ch + 118, 104, ch + 84]], 3, M[0]); line([[-6, ch + 74], [-40, ch + 116, -84, ch + 92]], 3, M[0]); line([[24, ch + 150], [28, -40]], 2.5, M[0]); for (const yy of [-80, -130, -180]) line([[-20, yy], [70, yy - 6]], 2.5, M[0]); g.restore();
    if (armor === 'gold') { F(E(40, ch + 110, 16, 16), '#c8241c', 2); F(E(40, ch + 110, 26, 26), null, 2.5, '#7a5a10'); } F(R(-96, -36, 196, 24, 6), '#7a1a1a', 2.5); }
  if (armor || kit === 'centurion') { for (let i = 0; i < 8; i++) F(R(-80 + i * 20, -14, 18, 96, 4), armor === 'gold' ? '#c8a040' : '#6a4428', 2); F(L([[-100, -20], [104, -20], [104, 40], [-100, 40]]), null, 0); }
  if (kit === 'glad') { F(L([[-100, -30], [100, -30], [86, 70], [0, 100], [-86, 70]]), '#ece0c8'); F(R(-104, -50, 210, 34, 8), '#6a4428'); F(E(10, -34, 14, 12), '#e0b030', 2); }
  if (kit === 'slave') { F(L([[-98, -40], [100, -40], [86, 80], [10, 110], [-80, 70]]), '#8a7a5a'); F(R(-100, -54, 204, 22, 6), '#5a4a32'); }
  if (kit === 'barb') F(R(-100, -24, 204, 30, 6), '#4a3220');
  if (kit === 'tunic') { F(L([[-100, 20], [104, 20], [120, 160], [-110, 160]]), grad(-100, 0, 100, 0, [[0, shadeCol(cloth, -.3)], [1, cloth]])); F(R(-104, -30, 210, 28, 6), '#4a3020'); }
  if (kit === 'toga') { F(L([[-90, 20], [94, 20], [130, 420 - hipY - 480], [-120, 420 - hipY - 480]]), grad(-100, 0, 100, 0, [[0, shadeCol(TC, -.32)], [.6, TC], [1, shadeCol(TC, .2)]])); F(L([[70, ch], [110, ch + 30], [-60, 0], [-104, 10]]), grad(-100, 0, 100, 0, [[0, shadeCol(TC, -.25)], [1, shadeCol(TC, .1)]])); if (o.kit !== 'dress') line([[78, ch + 6], [-80, 4]], 12, '#6a1a6a'); else F(R(-80, -10, 170, 18, 6), '#c8a040', 2); }
  if (kit === 'emperor' || kit === 'general') { F(L([[60, ch - 4], [110, ch + 20], [80, ch + 50], [30, ch + 14]]), o.cloak || cloth); }
  if (o.chains) { line([[-40, -60], [40, -40]], 8, '#5a5a62'); }
  if (o.collar) F(R(-40, ch - 34, 80, 26, 8), '#5a5a62', 3);
  if (o.tattoo && (kit === 'glad' || kit === 'slave')) { /* drawn on the near arm below */ }
  // the near leg, the head, the near arm (shield arm)
  legs(true);
  chain([[4, ch + 20], [10, ch - 44]], (i, t) => [42, 36], shadeCol(sk, -.12));
  g.save(); g.translate(18, ch - 108); g.scale(1.25, 1.25); g.rotate(-(p.lean || 0) * .5 + (o.headTilt || 0)); headR(o); g.restore();
  const W2 = arm(true); if (o.tattoo) { g.save(); g.globalAlpha = .8; wolfMark(26 + Math.sin(p.na[0]) * 70, ch + 12 + Math.cos(p.na[0]) * 70, 1); g.restore(); }
  shieldOf(W2[0], W2[1], W2[2], o);
  if (o.wounds) for (const [wx, wy, wl] of o.wounds) wound(wx, wy - (hipY + 480) * 0 , wl || 1, o.t || 0);
  g.restore(); }
function torsoMuscle(ch) { g.save(); g.globalAlpha = .4; line([[0, ch + 40], [10, ch + 210]], 3, OUT); line([[-50, ch + 120], [0, ch + 135, 60, ch + 116]], 3, OUT); for (const yy of [ch + 175, ch + 220, ch + 262]) { line([[-6, yy], [44, yy - 4]], 2.5, OUT); line([[-50, yy], [-12, yy + 2]], 2.5, OUT); } line([[-70, ch + 40], [-30, ch + 90]], 2.5, OUT); g.restore(); }
function wolfMark(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); F(L([[-16, 10], [-12, -14], [-4, -4], [6, -16], [8, -2], [18, 2], [10, 14]]), '#2a3a5a', 0); g.restore(); }
// a wound: a dark cut with fresh blood running down
function wound(x, y, k, t) { g.save(); F(L([[x - 26 * k, y - 8 * k], [x + 26 * k, y + 6 * k], [x - 22 * k, y + 2 * k]]), BLOOD, 2, '#4a0606'); for (let i = 0; i < 3; i++) { const dl = (40 + 50 * i) * k * Math.min(1, (t % 100) * .4 + .6); line([[x - 14 * k + i * 14 * k, y + 4 * k], [x - 14 * k + i * 14 * k + 2, y + dl]], 7 * k, BLOOD); F(E(x - 14 * k + i * 14 * k + 2, y + dl, 6 * k, 8 * k), BLOOD, 0); } g.restore(); }
// a realistic head in three-quarter view, facing +x. o.face = { hair, beard, stubble, age, scar, skin } ; o.mouth: 'calm' | 'talk' | 'shout' | 'smirk' | 'pain' | 'grim' ; o.brow: -1 angry … 1 sad ; o.eyes: 'open' | 'closed' | 'wide'
function headR(o) { const f = o.face || {}, sk = f.skin || o.skin || SK.hero, hel = o.helm;
  g.save(); g.scale(.95, .95);
  // the neck shadow, the skull and the jaw
  F(L([[-58, -20], [-60, -70, -10, -86], [50, -82, 62, -30], [70, 0], [64, 24], [72, 40], [60, 52], [52, 76], [24, 92], [-8, 86], [-34, 60], [-52, 30]]), grad(-60, -60, 70, 60, [[0, shadeCol(sk, -.28)], [.55, sk], [1, shadeCol(sk, .1)]]));
  if (f.fem) f.stubble = false;
  if (f.beard) F(L([[-40, 40], [-20, 72], [10, 96], [44, 88], [64, 56], [52, 52], [40, 66], [18, 64], [0, 50], [-30, 26]]), f.beard, 2);
  else if (f.stubble !== false) { g.save(); g.globalAlpha = .22; F(L([[-38, 36], [-18, 70], [14, 92], [46, 84], [62, 54], [40, 60], [0, 46]]), '#2a1a12', 0); g.restore(); }
  // the ear
  F(E(-14, 8, 12, 18), shadeCol(sk, -.12)); line([[-16, 0], [-10, 8, -16, 18]], 2.5, shadeCol(sk, -.45));
  // the nose
  F(L([[50, -14], [70, 22], [66, 28], [52, 28]]), shadeCol(sk, -.05), 2.5);
  // the eyes and brows
  const br = o.brow ?? 0, eyes = o.eyes || (o.blinkT && (o.blinkT % 3.7) < .12 ? 'closed' : 'open');
  for (const [ex, sc] of [[30, 1], [62, .7]]) { const ey = -8;
    if (eyes === 'closed') line([[ex - 11 * sc, ey], [ex + 11 * sc, ey + 1]], 3, OUT);
    else { F(E(ex, ey, 12 * sc, eyes === 'wide' ? 8 : 5.5), '#f4f0e8', 2); F(E(ex + 3 * sc, ey, 4.5 * sc, eyes === 'wide' ? 5 : 4.5), f.eye || '#3a2a1a', 0); F(E(ex + 3 * sc, ey, 2 * sc, 2), '#000', 0); line([[ex - 12 * sc, ey - 4], [ex + 12 * sc, ey - 5]], 3, OUT); }
    line([[ex - 14 * sc, ey - 16 - br * 6 + (br < 0 ? -br * 4 : 0)], [ex + 12 * sc, ey - 18 + br * 4 + (br < 0 ? br * 6 * -1 : 0)]], 5, f.hair || '#2a1a12'); }
  if (o.brow < -.3) { g.save(); g.globalAlpha = .4; line([[44, -22], [48, -12]], 2.5, OUT); g.restore(); }
  // the mouth
  const m = o.mouth || 'calm', mo = m === 'talk' ? (Math.sin((o.t || 0) * 19) > -.1 ? 1 : .2) : 0;
  if (m === 'shout' || mo > .5) F(E(48, 50, 13, m === 'shout' ? 16 : 8), '#3a0a0a', 2.5);
  else if (m === 'smirk') line([[36, 50], [52, 50], [62, 42]], 3.5, '#5a2a22');
  else if (m === 'pain') { F(L([[34, 46], [62, 46], [58, 56], [38, 56]]), '#3a0a0a', 2.5); line([[36, 50], [60, 50]], 2, '#e8e0d0'); }
  else if (m === 'smile') line([[34, 46], [48, 54, 62, 44]], 3.5, '#5a2a22');
  else line([[34, 50], [62, 49]], 3.5, m === 'grim' ? '#3a1a14' : f.fem ? '#b84a4a' : '#6a3a2a');
  if (f.scar) line([[20, -34], [36, 20]], 3.5, '#9a4a44');
  if (f.age) { g.save(); g.globalAlpha = .45; line([[52, 30], [36, 62]], 2.5, OUT); line([[-2, -40], [30, -42]], 2, OUT); line([[0, -50], [30, -52]], 2, OUT); line([[66, -6], [74, -2]], 2, OUT); g.restore(); }
  if (o.bloodFace) { F(L([[40, -40], [52, -36], [46, 10], [40, 30], [36, 0]]), BLOOD, 0); }
  if (o.sweat) F(E(-30, -30, 4, 7), 'rgba(200,230,255,.8)', 0);
  // the hair
  if (!hel || hel === 'none') { const hc = f.hair || '#2a1a12';
    if (f.bald) F(L([[-56, -40], [-50, -70, -20, -80], [-10, -60], [-40, -20]]), hc, 2);
    else if (f.long) F(L([[-62, 60], [-70, -40], [-40, -96], [20, -100], [62, -70], [68, -36], [44, -50], [10, -60], [-20, -40], [-30, 30], [-20, 90]]), hc, 2.5);
    else F(L([[-58, 0], [-64, -60], [-20, -96], [30, -98], [64, -70], [70, -40], [56, -46], [40, -58], [20, -50], [0, -56], [-20, -44], [-30, -20], [-36, 10]]), hc, 2.5);
    if (f.wreath) for (let i = 0; i < 9; i++) F(E(-50 + i * 13, -66 - Math.sin(i / 8 * Math.PI) * 26, 12, 6, i * .3 - 1.2), '#3a7a2a', 1.5); }
  else helmet(hel, o.helmCol, o.crest);
  g.restore(); }
function helmet(type, col, crest) { const M = col || '#c8ccd6', dk = shadeCol(M.startsWith('#') ? M : '#c8ccd6', -.5);
  if (type === 'grill') { // a gladiator's closed helmet with a grille — the face is hidden
    g.save(); g.scale(.86, .86); g.translate(4, 6);
    F(L([[-70, 50], [-74, -50], [-30, -104], [40, -104], [80, -60], [86, 10], [80, 70], [30, 96], [-40, 90]]), grad(-70, 0, 90, 0, [[0, dk], [.6, M], [1, '#ffffff']])); F(R(-110, -16, 210, 22, 10), M);
    F(E(46, 12, 34, 44), '#1a1a1e', 2.5); for (let i = -2; i <= 2; i++) { line([[46 + i * 13, -28], [46 + i * 13, 52]], 3, M); line([[14, 12 + i * 16], [78, 12 + i * 16]], 3, M); }
    F(L([[-30, -104], [20, -150], [80, -110], [30, -96]]), crest || '#a81c1c', 2.5); g.restore(); return; }
  // a Roman legionary helmet: the bowl, the brow band, the neck guard, the cheek guard
  F(L([[-66, -10], [-70, -64, -20, -100], [40, -102, 68, -60], [72, -30], [-20, -30]]), grad(-70, -100, 80, -20, [[0, dk], [.6, M], [1, '#ffffff']]));
  F(L([[-66, -16], [-118, 6], [-110, 22], [-60, 8]]), M); F(L([[20, -34], [82, -40], [84, -28], [20, -24]]), M, 2.5);
  F(L([[-6, -26], [26, -26], [30, 50], [8, 64], [-10, 40]]), grad(-6, 0, 30, 0, [[0, dk], [1, M]]));
  F(E(0, -102, 10, 8), '#c8a040', 2); if (crest !== false) { const cc = crest || '#b81c1c'; if (type === 'trans') F(L([[-20, -96], [-30, -150], [40, -152], [36, -98]]), cc, 2.5); else { F(L([[-66, -82], [-40, -140], [30, -146], [76, -110], [50, -94], [-10, -104]]), cc, 2.5); g.save(); g.globalAlpha = .35; for (let i = 0; i < 6; i++) line([[-46 + i * 20, -100], [-36 + i * 20, -138]], 2, '#000'); g.restore(); } } }
// weapons in the far hand; o.weapon: 'gladius' | 'spear' | 'axe' | 'hammer' | 'cup' | 'none'; o.wAng rotates it; o.bloody reddens the blade; o.blunt is a dull blade
function weapon(hx, hy, a, o) { const w = o.weapon || 'none'; if (w === 'none') return; g.save(); g.translate(hx, hy); g.rotate(-a + Math.PI / 2 + (o.wAng || 0));
  // the blade points along +x after this rotation: the forearm direction rotated forward
  if (w === 'gladius') { F(L([[30, -11], [210, -9], [250, 0], [210, 9], [30, 11]]), grad(0, -10, 0, 10, [[0, '#f4f6fa'], [.5, '#b8bcc6'], [1, '#7a7e88']]), 2.5); if (o.bloody) F(L([[150, -9], [210, -9], [250, 0], [210, 9], [170, 9]]), BLOOD, 0); F(R(18, -26, 16, 52, 6), '#c8a040', 2.5); F(R(-36, -9, 56, 18, 8), '#5a3a22', 2.5); F(E(-40, 0, 12, 12), '#c8a040', 2); }
  if (w === 'spear') { F(R(-260, -7, 600, 14, 6), '#6a4a2a', 2.5); F(L([[330, -14], [420, 0], [330, 14]]), '#c8ccd6', 2.5); if (o.bloody) F(L([[370, -8], [420, 0], [370, 8]]), BLOOD, 0); }
  if (w === 'axe') { F(R(-80, -9, 380, 18, 6), '#5a3a22', 2.5); F(L([[250, -10], [300, -110], [340, -100], [330, 10]]), grad(0, -100, 0, 10, [[0, '#f4f6fa'], [1, '#6a6e78']]), 2.5); }
  if (w === 'hammer') { F(R(-80, -10, 420, 20, 6), '#4a3220', 2.5); F(R(300, -70, 90, 140, 12), grad(300, 0, 390, 0, [[0, '#4a4a52'], [.6, '#9a9aa4'], [1, '#c8c8d0']]), 3); }
  if (w === 'cup') { g.rotate(-(-a + Math.PI / 2 + (o.wAng || 0))); F(L([[-22, -50], [22, -50], [16, -10], [-16, -10]]), '#d8b040', 2.5); F(R(-4, -10, 8, 26, 2), '#d8b040', 2); F(E(0, 16, 18, 6), '#d8b040', 2); F(E(0, -50, 22, 6), '#5a0a1a', 2); }
  if (w === 'rod') { F(R(-40, -8, 260, 16, 6), '#7a4a2a', 2.5); }
  g.restore(); }
// shields in the near hand: 'scutum' | 'oval' | 'round' | 'small'
function shieldOf(hx, hy, a, o) { const sh = o.shield; if (!sh || sh === 'none') { return; } g.save(); g.translate(hx + 16, hy); const c = o.shieldCol || '#a81c1c';
  if (sh === 'scutum' || sh === 'oval') { const w = 120, h = sh === 'oval' ? 380 : 400;
    F(sh === 'oval' ? E(0, -40, w / 2, h / 2) : R(-w / 2, -40 - h / 2, w, h, 16), grad(-w / 2, 0, w / 2, 0, [[0, shadeCol(c, -.45)], [.5, c], [1, shadeCol(c, .15)]]), 3.5);
    if (sh === 'scutum') { F(R(-w / 2 + 10, -40 - h / 2 + 10, w - 20, h - 20, 12), null, 3, '#e0b030'); for (const sy of [-1, 1]) { line([[-30, -40 + sy * 70], [0, -40 + sy * 130], [30, -40 + sy * 70]], 4, '#e0b030'); } if (o.crack) line([[-30, -200], [10, -60], [-20, 100]], 5, '#1a0a06'); }
    else { F(E(0, -40, w / 2 - 12, h / 2 - 12), null, 3, '#c8a040'); line([[-30, -150], [0, -120, 30, -150]], 4, '#e8d8a0'); }
    F(E(0, -40, 24, 26), grad(-24, 0, 24, 0, [[0, '#8a6a1a'], [1, '#f8e090']]), 3); if (o.bloodShield) { F(L([[-40, -120], [20, -100], [0, -10], [-30, 40], [-50, -40]]), 'rgba(120,10,10,.75)', 0); } }
  if (sh === 'round') { F(E(10, -20, 120, 120), grad(-100, 0, 120, 0, [[0, shadeCol(c, -.45)], [.6, c], [1, shadeCol(c, .15)]]), 3.5); for (let i = 0; i < 6; i++) { const an = i / 6 * TAU; line([[10, -20], [10 + Math.cos(an) * 112, -20 + Math.sin(an) * 112]], 2.5, shadeCol(c, -.4)); } F(E(10, -20, 26, 26), '#8a8a92', 3); if (o.broken) { g.globalCompositeOperation = 'destination-out'; F(L([[10, -140], [60, -20], [10, 100], [140, 100], [140, -140]]), '#000', 0); } }
  if (sh === 'small') { F(R(-46, -100, 92, 120, 10), grad(-46, 0, 46, 0, [[0, shadeCol(c, -.4)], [1, c]]), 3); }
  g.restore(); }
// a man lying on the ground (dead, unconscious or knocked down): the figure rotated on its back
function lie(x, y, s, o, rot = -1.52) { g.save(); g.translate(x, y); g.rotate(rot); fig(0, 0, s, { ...o, pose: o.pose || { fa: [.2, .2], na: [-.3, .4], fl: [-.05, 0], nl: [.15, -.2], lean: 0 }, noShadow: true }); g.restore(); }
// blood: a pool on the ground, a spray of drops (k = 0..1 progress), a splash on the sand
function pool(x, y, r, a = 1) { g.save(); g.globalAlpha = .85 * a; F(E(x, y, r, r * .28), grad(x - r, y, x + r, y, [[0, '#5a0606'], [.5, BLOOD], [1, '#6a0808']]), 0); F(E(x - r * .3, y - r * .05, r * .3, r * .06), 'rgba(255,120,120,.25)', 0); g.restore(); }
function spray(x, y, k, dir = 1, n = 16, sp = 1, seed = 1) { if (k <= 0 || k >= 1) return; g.save(); for (let i = 0; i < n; i++) { const h1 = hash(i * 7 + seed), h2 = hash(i * 13 + seed * 3), vx = dir * (120 + h1 * 380) * sp, vy = -(80 + h2 * 300) * sp, tt = k * 1.1;
    const px = x + vx * tt, py = y + vy * tt + 700 * tt * tt, r = 4 + hash(i + seed) * 9; g.globalAlpha = 1 - k * .5; F(E(px, py, r, r * (1 + k)), i % 3 ? BLOOD : BLOOD2, 0); } g.restore(); }
function splats(x, y, n, seed = 1, sc = 1) { for (let i = 0; i < n; i++) { const px = x + (hash(i * 5 + seed) - .5) * 260 * sc, py = y + (hash(i * 9 + seed) - .5) * 40 * sc, r = (6 + hash(i * 3 + seed) * 16) * sc; F(E(px, py, r, r * .35), BLOOD, 0); } }
// a horse in side view (gallop phase ph or standing), rider drawn by the caller
function horse(x, yf, s, o = {}) { const d = o.dir || 1, ph = o.gallop, C = o.col || '#5a3a24', C2 = shadeCol(C, -.35), MANE = '#1a1410'; g.save(); g.translate(x, yf); g.scale(s * d, s);
  const up = ph != null ? Math.abs(Math.sin(ph)) * 34 : 0; g.save(); g.globalAlpha = .25; F(E(0, 0, 340, 30), '#000', 0); g.restore(); g.translate(0, -up); g.rotate(ph != null ? Math.sin(ph) * .04 : 0);
  const HL = (i, t) => i === 0 ? [lerp(40, 22, t), lerp(40, 22, t)] : i === 1 ? [lerp(20, 17, t), lerp(20, 17, t)] : [lerp(17, 22, t), lerp(17, 22, t)];
  const leg = (hx, hy, a, bend, col, front) => { const [kx, ky] = pt(hx, hy, a, 170), [jx, jy] = pt(kx, ky, a + (front ? -bend : bend), 150), [fx, fy] = pt(jx, jy, a * .5, 70); chain([[hx, hy], [kx, ky], [jx, jy], [fx, fy]], HL, col, 2.5); F(L([[fx - 22, fy - 6], [fx + 24, fy - 6], [fx + 28, fy + 18], [fx - 24, fy + 18]]), '#1a1410', 2); };
  const G = ph != null ? (k) => Math.sin(ph + k) : () => 0;
  leg(-190, -380, .5 * G(0) - .05, ph != null ? .5 + .5 * G(1) : .05, C2, false); leg(200, -390, .55 * G(2.2), ph != null ? .7 + .6 * G(3) : .05, C2, true);
  // the body: barrel, chest, rump
  F(() => { g.moveTo(-280, -470); g.bezierCurveTo(-300, -600, -160, -620, 0, -600); g.bezierCurveTo(140, -600, 200, -640, 250, -580); g.bezierCurveTo(300, -520, 280, -400, 230, -360); g.bezierCurveTo(120, -330, -60, -330, -200, -360); g.bezierCurveTo(-270, -380, -290, -420, -280, -470); g.closePath(); },
    grad(0, -620, 0, -330, [[0, shadeCol(C, .18)], [.55, C], [1, C2]]));
  // the neck and the head
  F(() => { g.moveTo(180, -590); g.bezierCurveTo(230, -700, 280, -790, 340, -800); g.bezierCurveTo(380, -800, 470, -720, 490, -690); g.bezierCurveTo(500, -660, 470, -640, 440, -650); g.bezierCurveTo(400, -660, 360, -660, 340, -640); g.bezierCurveTo(320, -560, 300, -480, 250, -450); g.closePath(); },
    grad(200, -800, 450, -500, [[0, C2], [.5, C], [1, shadeCol(C, .1)]]));
  F(L([[190, -600], [250, -720], [320, -810], [350, -800], [300, -720], [250, -600]]), MANE, 2); F(L([[330, -800], [346, -850], [360, -800]]), C, 2);
  F(E(400, -742, 9, 7), '#000', 0); F(E(482, -680, 7, 5), '#000', 0); line([[440, -650], [340, -650], [200, -590]], 3.5, '#3a2414');
  // the tail and the near legs
  F(() => { g.moveTo(-270, -520); g.bezierCurveTo(-360 - (ph != null ? 40 * G(0) : 0), -500, -380, -380, -330, -300); g.bezierCurveTo(-330, -380, -310, -450, -260, -470); g.closePath(); }, MANE, 2);
  leg(-150, -380, -.5 * G(0) + .05, ph != null ? .5 - .5 * G(1) : .05, C, false); leg(240, -390, -.55 * G(2.2), ph != null ? .7 - .6 * G(3) : .05, C, true);
  if (o.saddle !== false) { F(L([[-100, -600], [90, -608], [100, -520], [-110, -520]]), grad(0, -600, 0, -520, [[0, o.blanket || '#9a1418'], [1, shadeCol(o.blanket || '#9a1418', -.4)]]), 2.5); line([[-100, -530], [100, -530]], 4, '#e0b030'); }
  g.restore(); }
function tiger(x, yf, s, o = {}) { const d = o.dir || 1, p = o.lunge || 0, C = '#e08a2a'; g.save(); g.translate(x, yf - p * 50 * s); g.scale(s * d, s); g.rotate(-p * .15);
  g.save(); g.globalAlpha = .25; F(E(0, 0, 220, 22), '#000', 0); g.restore();
  for (const [lx, a] of [[-150, p * .7], [-110, -.2], [110, -p * .9], [150, .3]]) { const [kx, ky] = pt(lx, -150, a, 80), [ax, ay] = pt(kx, ky, a * .3, 70); limb(lx, -160, kx, ky, 26, 18, C); limb(kx, ky, ax, ay, 18, 16, C); }
  line([[-190, -200], [-300, -260], [-330, -180]], 16, C); F(E(0, -200, 210, 76), grad(0, -276, 0, -124, [[0, C], [.7, C], [1, '#f8e8d0']]));
  for (let i = -4; i <= 4; i++) F(L([[i * 40 - 10, -272], [i * 40 + 10, -270], [i * 40 + 4, -190], [i * 40 - 6, -210]]), '#1a1410', 0);
  F(E(200, -240, 74, 66), C); F(E(240, -210, 40, 30), '#f8e8d0', 2.5); F(L([[160, -300], [170, -330], [196, -304]]), C); F(E(220, -258, 8, 6), '#e8c020', 1.5); for (const yy of [-280, -250]) line([[150, yy], [190, yy + 8]], 6, '#1a1410');
  if (o.roar) { F(E(256, -196, 26, 22 * o.roar), '#5a1010', 2.5); line([[238, -214], [242, -196]], 3, '#fff'); line([[270, -214], [266, -196]], 3, '#fff'); }
  if (o.chain) line([[150, -230], [o.chain[0], o.chain[1]]], 7, '#6a6a72');
  g.restore(); }
