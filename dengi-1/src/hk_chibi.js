// ---------------------------------------------------------------- «Генерал Максим» v2: the big-head documentary style (a big round head with a big eye and a beard, a short body, thick outlines)
// these declarations replace fig / torsoMuscle / headR from mx_figs.js (the file is concatenated after it)
const LG1 = 105, LG2 = 95, AR1 = 112, AR2 = 98, TOR = 215, LWC = 5;
const LEGC = (i, t) => i === 0 ? [lerp(36, 28, t), lerp(36, 28, t) + 3 * bump(t, .3, .5)] : [lerp(27, 21, t) + 5 * bump(t, .3, .4), lerp(26, 21, t)];
const ARMC = (i, t) => i === 0 ? [lerp(25, 20, t), lerp(25, 20, t) + 4 * bump(t, .5, .4)] : [lerp(21, 17, t), lerp(21, 17, t)];
const PANTC = (i, t) => i === 0 ? [lerp(42, 34, t), lerp(42, 34, t)] : [lerp(34, 28, t), lerp(34, 28, t)];
function fig(x, yf, s, o = {}) {
  const d = o.dir || 1, p = o.pose || POSE.stand(), sk = o.skin || SK.hero, kit = o.kit === 'dress' ? 'toga' : (o.kit || 'tunic'), TC = o.kit === 'dress' ? (o.col || '#3a5a8a') : '#efe8da', big = o.big || 1, S2 = s * big;
  const bob = ((p.bob || 0) + (p.crouch || 0)) * .45, hipY = o.hipAt ? 0 : -(LG1 + LG2) + bob + (p.kneel ? 105 : 0) + (p.sit ? 105 : 0);
  g.save(); g.translate(x, yf); g.scale(S2 * d, S2);
  if (!o.noShadow && !p.sit && !o.hipAt) { g.save(); g.globalAlpha = .3; F(E(10, 0, 140, 22), '#000', 0); g.restore(); }
  g.translate(0, hipY); g.rotate(p.lean || 0);
  const ch = -TOR, cloth = { general: '#9a1418', legion: '#a81c1c', praet: '#4a1a4a', centurion: '#a81c1c', barb: '#6a5034', glad: '#e8dcc0', emperor: '#5a1a6a', toga: TC, tunic: o.col || '#8a6a48', slave: '#9a8a6a', hoodie: o.col || '#2a2a34', suit: o.col || '#1c1c24', shirt: o.col || '#e8e4dc' }[kit];
  const MOD = kit === 'hoodie' || kit === 'suit' || kit === 'shirt', PNT = o.pants || (kit === 'suit' ? '#1c1c24' : '#34445e');
  const armor = { general: 'cuir', legion: 'seg', praet: 'seg', centurion: 'seg', emperor: 'gold' }[kit], legCol = sk;
  const legs = (side) => { const [a1, a2] = side ? p.nl : p.fl, hx = side ? 12 : -12, [kx, ky] = pt(hx, -6, a1, LG1), [ax, ay] = pt(kx, ky, a1 + a2, LG2), sc = side ? 0 : -.14;
    if (MOD) chain([[hx, -6], [kx, ky], [ax, ay]], PANTC, shadeCol(PNT, sc), LWC); else if (kit === 'barb') chain([[hx, -6], [kx, ky], [ax, ay]], PANTC, shadeCol('#6a5a44', sc), LWC); else if (kit !== 'toga') chain([[hx, -6], [kx, ky], [ax, ay]], LEGC, shadeCol(legCol, sc), LWC);
    if (kit === 'toga') { chain([[kx + (ax - kx) * .5, ky + (ay - ky) * .5], [ax, ay]], (i, t) => [20, 20], shadeCol(sk, sc), LWC); }
    const fc = kit === 'slave' ? shadeCol(sk, sc) : kit === 'barb' ? '#3a2a1e' : shadeCol('#5a3a22', sc);
    if (MOD) { F(L([[ax - 26, ay - 18], [ax + 14, ay - 18], [ax + 48, ay - 4], [ax + 50, ay + 10], [ax - 28, ay + 10]]), kit === 'suit' ? '#111' : ((side ? o.shoes : (o.shoes2 || o.shoes)) || '#f0f0f0'), LWC); F(R(ax - 28, ay + 4, 80, 10, 4), kit === 'suit' ? '#000' : '#c8c8c8', 0); } else
    F(L([[ax - 22, ay - 14], [ax + 14, ay - 14], [ax + 44, ay - 2], [ax + 46, ay + 12], [ax - 24, ay + 12]]), fc, LWC);
    if (['general', 'legion', 'praet', 'centurion', 'emperor', 'glad', 'tunic'].includes(kit)) for (let i = 1; i < 3; i++) { const q = .55 + i * .15; line([[kx + (ax - kx) * q - 20, ky + (ay - ky) * q + 4], [kx + (ax - kx) * q + 18, ky + (ay - ky) * q - 4]], 3.5, '#3a2414'); }
    if ((side && (armor === 'cuir' || armor === 'gold' || o.greave)) || (kit === 'glad' && side)) { const ux = kx + (ax - kx) * .1, uy = ky + (ay - ky) * .1, lx = kx + (ax - kx) * .8, ly = ky + (ay - ky) * .8;
      F(L([[ux - 26, uy - 2], [ux + 28, uy], [lx + 22, ly], [lx - 20, ly]]), grad(kx - 26, 0, kx + 26, 0, [[0, '#6a6a74'], [.55, armor === 'gold' ? '#f0d070' : '#d8dce4'], [1, '#8a8a94']]), LWC); }
    return [ax, ay]; };
  const arm = (near) => { const [a1, a2] = near ? p.na : p.fa, sx = near ? 22 : -18, sy = ch + 14, [ex, ey] = pt(sx, sy, a1, AR1), [hx, hy] = pt(ex, ey, a1 + a2, AR2), sc = near ? 0 : -.16;
    const sleeve = (armor || kit === 'legion') ? cloth : (kit === 'toga' || kit === 'tunic' || kit === 'slave' ? cloth : null);
    chain([[sx, sy], [ex, ey], [hx, hy]], ARMC, shadeCol(sk, sc), LWC);
    if (MOD) { const fx = ex + (hx - ex) * .82, fy = ey + (hy - ey) * .82; chain([[sx, sy - 4], [ex, ey], [fx, fy]], (i, t) => i === 0 ? [30, 30] : [lerp(28, 24, t), lerp(28, 24, t)], shadeCol(o.split ? o.split[near ? 1 : 0] : cloth, sc), LWC); if (kit === 'suit') F(E(fx, fy, 18, 18), '#f4f4f4', 3); }
    else if (sleeve) { const [mx, my] = pt(sx, sy, a1, kit === 'toga' ? 100 : 55); chain([[sx, sy - 4], [mx, my]], (i, t) => [31, 31], shadeCol(sleeve, sc), LWC); }
    if ((kit === 'glad' && !near) || (o.manica && !near)) for (let i = 0; i < 4; i++) { const q = .1 + i * .2, cx = ex + (hx - ex) * q, cy = ey + (hy - ey) * q; F(E(cx, cy, 25, 10, -(a1 + a2) + Math.PI), grad(cx - 22, 0, cx + 22, 0, [[0, '#7a7e88'], [.6, '#d8dce4'], [1, '#9a9ea8']]), 3); }
    if (o.tattoo && near) { g.save(); g.globalAlpha = .85; const [tx, ty] = pt(sx, sy, a1, 55); wolfMark(tx + 4, ty, .8); g.restore(); }
    if (armor === 'cuir' || armor === 'gold' || kit === 'centurion' || kit === 'praet') chain([[ex + (hx - ex) * .25, ey + (hy - ey) * .25], [ex + (hx - ex) * .75, ey + (hy - ey) * .75]], (i, t) => [23, 23], armor === 'gold' ? '#a8801a' : '#5a3a22', 3.5);
    const fa = a1 + a2; g.save(); g.translate(hx, hy); g.rotate(-fa); F(E(0, 14, 22, 20), shadeCol(sk, sc - .03), LWC); g.globalAlpha = .5; line([[-10, 22], [12, 22]], 2.5, OUT); g.restore();
    if (o.bound && near) { line([[hx - 26, hy - 4], [hx + 26, hy + 8]], 6, '#a8884a'); line([[hx - 24, hy + 12], [hx + 24, hy + 20]], 6, '#a8884a'); }
    return [hx, hy, fa]; };
  if (o.cloak) { const cc = o.cloak, wv = Math.sin((o.t || 0) * 3) * 14 + (p.lean || 0) * 140 + (p.bob ? 40 : 0); F(L([[-34, ch - 6], [50, ch - 6], [-46 - wv * .3, 70], [-160 - wv * .7, 150 + (p.bob ? -50 : 0)], [-110 - wv * .4, -30]]), grad(-150, 0, 50, 0, [[0, shadeCol(cc, -.45)], [1, cc]]), LWC); }
  const W1 = arm(false); g.save(); g.translate(W1[0], W1[1]); g.scale(.78, .78); weapon(0, 0, W1[2], o); g.restore();
  legs(false);
  // the torso: short and stocky
  const TP = (k = 0) => () => { g.moveTo(-58 - k, 8); g.bezierCurveTo(-72 - k, -70, -84 - k, ch + 60, -66 - k, ch + 10); g.quadraticCurveTo(-30, ch - 16 - k, 16, ch - 14 - k); g.quadraticCurveTo(68 + k, ch - 12 - k, 80 + k, ch + 40);
    g.bezierCurveTo(92 + k, ch + 90, 72 + k, ch + 130, 62 + k, ch + 165); g.quadraticCurveTo(58 + k, -30, 60 + k, 8); g.closePath(); };
  const metal = (M) => grad(-80, 0, 90, 0, [[0, M[0]], [.6, M[1]], [.85, M[2]], [1, M[1]]]);
  if (kit === 'glad' || kit === 'slave' || kit === 'barb') { F(TP(), grad(-80, 0, 90, 0, [[0, shadeCol(sk, -.3)], [.6, sk], [1, shadeCol(sk, .12)]]), LWC); torsoMuscle(ch);
    if (kit === 'barb' && o.fur !== false) { F(L([[-70, ch + 8], [-40, ch - 10], [-20, ch + 110], [-64, ch + 150]]), '#6a4a2a', 3.5); F(L([[40, ch - 12], [76, ch + 24], [68, ch + 140], [30, ch + 110]]), '#6a4a2a', 3.5); } }
  else F(TP(), grad(-80, 0, 90, 0, [[0, shadeCol(cloth, -.35)], [.6, cloth], [1, shadeCol(cloth, .1)]]), LWC);
  if (o.split) { g.save(); g.beginPath(); TP()(); g.clip(); F(R(-100, ch - 40, 108, 300), grad(-80, 0, 8, 0, [[0, shadeCol(o.split[0], -.3)], [1, o.split[0]]]), 0); F(R(8, ch - 40, 100, 300), grad(8, 0, 90, 0, [[0, o.split[1]], [1, shadeCol(o.split[1], .12)]]), 0); line([[8, ch - 30], [8, 20]], 4, OUT); g.restore(); F(TP(), null, LWC); }
  if (armor === 'seg') { g.save(); g.beginPath(); TP(3)(); g.clip(); for (let i = 0; i < 6; i++) { const y0 = 6 - i * 32; F(L([[-100, y0 + 4], [110, y0 - 3], [110, y0 - 34], [-100, y0 - 26]]), metal(['#50545e', '#c4c8d2', '#f0f2f6']), 3); } g.restore();
    F(L([[-56, ch - 6], [16, ch - 20], [64, ch - 10], [74, ch + 42], [-68, ch + 46]]), metal(['#5a5e68', '#d0d4dc', '#f4f6fa']), 3.5); for (const xx of [-30, 30]) F(E(xx, ch + 46, 6, 6), '#c8a040', 2); F(TP(3), null, LWC); }
  if (armor === 'cuir' || armor === 'gold') { const M = armor === 'gold' ? ['#7a5a10', '#e8c048', '#fff0a8'] : ['#5a5e68', '#c8ccd6', '#f6f8fc'];
    F(TP(4), metal(M), LWC); g.save(); g.globalAlpha = .6; line([[10, ch + 54], [46, ch + 88, 80, ch + 64]], 3.5, M[0]); line([[-6, ch + 56], [-32, ch + 88, -64, ch + 70]], 3.5, M[0]); line([[20, ch + 112], [22, -30]], 3, M[0]); for (const yy of [-60, -96]) line([[-14, yy], [54, yy - 4]], 3, M[0]); g.restore();
    if (armor === 'gold') F(E(32, ch + 84, 13, 13), '#c8241c', 3); F(R(-76, -30, 156, 22, 6), '#7a1a1a', 3.5); }
  if (armor || kit === 'centurion') for (let i = 0; i < 8; i++) F(R(-66 + i * 17, -12, 15, 66, 4), armor === 'gold' ? '#c8a040' : '#6a4428', 3);
  if (kit === 'glad') { F(L([[-70, -26], [72, -26], [62, 50], [0, 68], [-62, 50]]), '#ece0c8', LWC); F(R(-74, -42, 150, 26, 8), '#6a4428', LWC); F(E(8, -30, 11, 10), '#e0b030', 3); }
  if (kit === 'slave') { F(L([[-70, -32], [72, -32], [64, 56], [8, 74], [-60, 50]]), '#8a7a5a', LWC); F(R(-72, -44, 146, 20, 6), '#5a4a32', 3.5); }
  if (kit === 'barb') F(R(-72, -20, 148, 24, 6), '#4a3220', 3.5);
  if (kit === 'tunic') { F(L([[-72, 14], [76, 14], [88, 100], [-80, 100]]), grad(-80, 0, 80, 0, [[0, shadeCol(cloth, -.3)], [1, cloth]]), LWC); F(R(-74, -24, 150, 22, 6), '#4a3020', 3.5); }
  if (kit === 'toga') { const bt = -hipY - 16; F(L([[-66, 16], [70, 16], [96, bt], [-88, bt]]), grad(-80, 0, 80, 0, [[0, shadeCol(TC, -.32)], [.6, TC], [1, shadeCol(TC, .2)]]), LWC); F(L([[52, ch], [80, ch + 24], [-44, 0], [-76, 8]]), grad(-80, 0, 80, 0, [[0, shadeCol(TC, -.25)], [1, shadeCol(TC, .1)]]), 3.5); if (o.kit !== 'dress') line([[58, ch + 4], [-58, 4]], 10, '#6a1a6a'); else F(R(-60, -8, 126, 14, 6), '#c8a040', 3); }
  if (kit === 'hoodie') { if (o.split) F(R(-46, -96, 110, 54, 14), null, 3.5); else F(R(-46, -96, 110, 54, 14), shadeCol(cloth, -.15), 3.5); F(R(-62, -22, 132, 22, 8), shadeCol(cloth, -.2), 3.5); line([[18, ch + 20], [14, ch + 80]], 3.5, '#ddd'); line([[40, ch + 18], [42, ch + 76]], 3.5, '#ddd'); if (o.ghost) { g.save(); g.translate(22, ch + 108); F(() => { g.moveTo(-20, 22); g.lineTo(-20, -2); g.arc(0, -2, 20, Math.PI, 0); g.lineTo(20, 22); g.lineTo(13, 15); g.lineTo(7, 22); g.lineTo(0, 15); g.lineTo(-7, 22); g.lineTo(-13, 15); g.closePath(); }, '#eef0f6', 3); F(E(-7, -2, 4, 6), '#14141a', 0); F(E(8, -2, 4, 6), '#14141a', 0); g.restore(); } else if (o.logo) F(E(20, ch + 110, 22, 22), o.logo, 3); }
  if (kit === 'suit') { F(L([[2, ch - 12], [52, ch - 10], [26, ch + 120]]), '#f4f4f4', 3); F(L([[22, ch + 4], [34, ch + 4], [36, ch + 100], [27, ch + 118], [18, ch + 100]]), o.tie || '#1a1a1a', 2.5); line([[0, ch - 10], [26, ch + 126]], 4, '#000'); line([[54, ch - 8], [28, ch + 126]], 4, '#000'); }
  if (kit === 'shirt') { F(R(-60, -24, 128, 20, 6), '#3a2a1e', 3); line([[26, ch - 10], [26, -20]], 3, shadeCol(cloth, -.3)); }
  if (kit === 'emperor' || kit === 'general') F(L([[44, ch - 4], [82, ch + 16], [60, ch + 40], [22, ch + 10]]), o.cloak || cloth, 3.5);
  if (o.chains) { line([[-30, -50], [30, -34]], 7, '#5a5a62'); }
  if (o.collar) F(R(-30, ch - 26, 64, 22, 8), '#5a5a62', 3.5);
  legs(true);
  if (o.pin) { F(E(52, ch + 70, 18, 18), '#ffd23a', 3.5); g.save(); g.font = '900 24px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#111'; g.fillText('?', 52, ch + 71); g.restore(); }
  if (kit === 'hoodie' && !o.hood) F(() => { g.moveTo(-70, ch + 10); g.quadraticCurveTo(-90, ch - 60, -40, ch - 70); g.quadraticCurveTo(30, ch - 60, 50, ch + 4); g.closePath(); }, shadeCol(cloth, -.25), LWC);
  chain([[4, ch + 16], [8, ch - 26]], (i, t) => [30, 27], shadeCol(sk, -.12), LWC);
  g.save(); g.translate(14, ch - 122); g.rotate(-(p.lean || 0) * .5 + (o.headTilt || 0)); g.scale(1.95, 1.95); headR(o); g.restore();
  if (o.neckPhones) { line([[-50, ch + 26], [10, ch + 64, 70, ch + 26]], 11, '#f4f4f8'); line([[-50, ch + 26], [10, ch + 64, 70, ch + 26]], 3, OUT); F(E(-54, ch + 30, 24, 28), '#f4f4f8', 4); F(E(74, ch + 30, 24, 28), '#f4f4f8', 4); F(E(74, ch + 30, 11, 13), '#d8d8e0', 0); }
  const W2 = arm(true); g.save(); g.translate(W2[0], W2[1]); g.scale(.62, .62); shieldOf(0, 0, W2[2], o); g.restore();
  if (o.wounds) for (const [wx, wy, wl] of o.wounds) wound(wx * .6, wy * .6, (wl || 1) * .75, o.t || 0);
  g.restore(); }
function torsoMuscle(ch) { g.save(); g.globalAlpha = .45; line([[-34, ch + 70], [0, ch + 82, 46, ch + 66]], 3.5, OUT); line([[4, ch + 30], [8, ch + 160]], 3, OUT); for (const yy of [ch + 112, ch + 138, ch + 162]) { line([[-26, yy], [-4, yy + 2]], 3, OUT); line([[14, yy], [36, yy - 2]], 3, OUT); } g.restore(); }
// the head: drawn in the old head's coordinates (skull radius ≈ 72) and scaled up by the body, so the helmets still fit
function headR(o) { const f = o.face || {}, sk = f.skin || o.skin || SK.hero, hel = o.helm, HC = f.hair || '#2a1a12', fem = f.fem;
  const skull = () => { g.moveTo(-56, 40); g.bezierCurveTo(-86, 0, -76, -78, -6, -86); g.bezierCurveTo(52, -88, 78, -48, 74, -14); g.quadraticCurveTo(86, 0, 74, 12); g.quadraticCurveTo(72, 36, 58, 52); g.quadraticCurveTo(36, 76, 4, 74); g.quadraticCurveTo(-34, 70, -56, 40); g.closePath(); };
  if (fem && (!hel || hel === 'none') && !o.hood) { const HCb = shadeCol(HC, -.15); F(() => { g.moveTo(-30, -92); g.bezierCurveTo(-112, -84, -118, 60, -106, 168); g.quadraticCurveTo(-98, 200, -72, 188); g.quadraticCurveTo(-52, 206, -34, 182); g.quadraticCurveTo(-16, 196, -4, 168); g.quadraticCurveTo(-22, 100, 12, 48); g.closePath(); }, HCb, 3); line([[-80, 0], [-88, 80, -80, 160]], 2.5, shadeCol(HC, -.4)); line([[-56, 20], [-60, 100, -50, 170]], 2.5, shadeCol(HC, -.4)); }
  else if (f.long && (!hel || hel === 'none') && !o.hood) { const HCb = shadeCol(f.hair || '#2a1a12', -.15); F(() => { g.moveTo(-40, -80); g.bezierCurveTo(-100, -70, -104, 40, -96, 150); g.quadraticCurveTo(-90, 190, -40, 196); g.quadraticCurveTo(-10, 190, 0, 150); g.quadraticCurveTo(-20, 80, 20, 40); g.closePath(); }, HCb, 3);
    if (f.pony) F(() => { g.moveTo(-70, -50); g.bezierCurveTo(-140, -30, -150, 90, -120, 160); g.quadraticCurveTo(-100, 120, -96, 40); g.closePath(); }, HCb, 3); }
  F(skull, grad(-70, -40, 80, 40, [[0, shadeCol(sk, -.25)], [.5, sk], [1, shadeCol(sk, .08)]]), 3);
  if (!fem && f.stubble !== false && !f.beard) { g.save(); g.globalAlpha = .2; F(L([[-40, 34], [-10, 64], [30, 70], [56, 50], [40, 46], [0, 40]]), '#2a1a12', 0); g.restore(); }
  if (f.beard) { F(() => { g.moveTo(-44, 18); g.quadraticCurveTo(-40, 62, -4, 80); g.quadraticCurveTo(36, 88, 62, 54); g.quadraticCurveTo(70, 40, 66, 30); g.quadraticCurveTo(52, 30, 46, 40); g.quadraticCurveTo(30, 34, 20, 44); g.quadraticCurveTo(-10, 40, -30, 14); g.closePath(); }, f.beard, 2.5); }
  // the ear
  F(E(-26, 10, 13, 17), shadeCol(sk, -.1), 3); line([[-28, 2], [-22, 10, -28, 18]], 2.5, shadeCol(sk, -.45));
  // eyes: a big near eye and a narrow far eye at the face's edge
  const br = o.brow ?? 0, eyes = o.eyes || 'open', lk = o.look || [1, 0], lid = eyes === 'wide' ? 0 : (o.lid ?? (br < -.3 ? .42 : br > .4 ? .2 : .3));
  const eye = (ex, ey, rx, ry, pr) => { if (eyes === 'closed') { line([[ex - rx, ey + 2], [ex, ey + ry * .4, ex + rx, ey + 2]], 3.5, OUT); return; }
    F(E(ex, ey, rx, ry), '#fbf8f2', 3); g.save(); g.beginPath(); g.ellipse(ex, ey, rx, ry, 0, 0, TAU); g.clip(); F(E(ex + lk[0] * rx * .4, ey + 2 + lk[1] * ry * .3, pr, pr * 1.1), f.eye || '#2a1a12', 0); F(E(ex + lk[0] * rx * .4 + pr * .35, ey - pr * .3, pr * .3, pr * .3), '#fff', 0);
    if (lid > 0) F(R(ex - rx - 2, ey - ry - 2, rx * 2 + 4, ry * 2 * lid + 2), shadeCol(sk, -.06), 0); g.restore(); F(E(ex, ey, rx, ry), null, 3); if (lid > 0) line([[ex - rx, ey - ry + ry * 2 * lid], [ex + rx, ey - ry + ry * 2 * lid]], 3, OUT);
    if (fem) line([[ex + rx - 4, ey - ry + 4], [ex + rx + 6, ey - ry - 2]], 2.5, OUT); };
  eye(26, -10, 17, 19, 8.5); g.save(); g.beginPath(); skull(); g.clip(); eye(66, -10, 9, 17, 6); g.restore();
  // brows: thick, angry drops the inner (front) end
  const bc = f.brow || HC; F(L([[8, -34 - br * 4], [46, -38 + br * 8 + (br < 0 ? -br * 10 : 0)], [46, -30 + br * 8 + (br < 0 ? -br * 10 : 0)], [8, -26 - br * 4]]), bc, 2); F(L([[58, -36 + (br < 0 ? -br * 8 : 0)], [74, -34], [74, -28], [58, -28 + (br < 0 ? -br * 8 : 0)]]), bc, 1.5);
  if (f.age) { g.save(); g.globalAlpha = .5; line([[10, 8], [22, 14, 40, 10]], 2.5, OUT); line([[-6, -52], [30, -56]], 2, OUT); line([[-4, -62], [28, -66]], 2, OUT); line([[46, 22], [36, 40]], 2.5, OUT); g.restore(); }
  // the nose (a soft line inside the profile bump) and the mouth
  line([[70, -2], [64, 14], [72, 16]], 3, shadeCol(sk, -.45));
  const m = o.mouth || 'calm', mo2 = m === 'talk' ? (Math.sin((o.t || 0) * 19) > -.1 ? 1 : .25) : 0, mc = '#3a0a0a', mx = 52, my = 38;
  if (m === 'shout' || mo2 > .5) F(E(mx, my + 4, 10, m === 'shout' ? 14 : 8), mc, 3);
  else if (m === 'smirk') line([[mx - 12, my + 2], [mx + 4, my + 2], [mx + 12, my - 4]], 3.5, mc);
  else if (m === 'pain') { F(L([[mx - 14, my - 2], [mx + 12, my - 2], [mx + 8, my + 8], [mx - 10, my + 8]]), mc, 3); line([[mx - 12, my + 2], [mx + 10, my + 2]], 2, '#eee'); }
  else if (m === 'smile') line([[mx - 14, my - 2], [mx, my + 6, mx + 12, my - 4]], 3.5, mc);
  else line([[mx - 12, my + 2], [mx + 10, my + 1]], 3.5, fem ? '#b84a4a' : mc);
  if (f.beard) F(L([[34, 30], [50, 26], [68, 30], [62, 34], [50, 32], [38, 36]]), f.beard, 2);   // the moustache
  if (f.scar) line([[18, -46], [34, 14]], 3.5, '#9a4a44');
  if (o.bloodFace) { F(L([[30, -50], [44, -46], [40, 0], [34, 20], [28, -10]]), BLOOD, 0); F(E(-30, -40, 12, 8), BLOOD, 0); }
  if (o.bruise) F(E(30, -6, 26, 24), 'rgba(90,40,90,.45)', 0);
  if (o.sweat) F(E(-40, -36, 5, 8), 'rgba(200,230,255,.85)', 1.5);
  if (o.neckMarks) for (const xx of [-10, 14, 34]) F(E(xx, 82, 8, 5), 'rgba(70,50,130,.8)', 0);
  if (o.shades) { F(R(6, -26, 42, 26, 9), '#0c0c10', 2.5); F(R(56, -25, 22, 24, 7), '#0c0c10', 2); line([[48, -16], [56, -16]], 3, '#0c0c10'); line([[6, -18], [-24, -14]], 3, '#0c0c10'); g.save(); g.globalAlpha = .35; line([[12, -20], [24, -10]], 3, '#fff'); g.restore(); }
  if (o.phones) { line([[-40, -60], [-20, -110, 30, -96]], 12, '#e8443c'); F(R(-46, -14, 30, 50, 12), '#e8443c', 3); }
  if (o.glasses) { F(E(26, -10, 22, 22), null, 3, '#2a2a2a'); F(E(66, -10, 11, 20), null, 3, '#2a2a2a'); line([[-26, -10], [4, -10]], 3, '#2a2a2a'); }
  // the hair
  if (o.hood) { const open = () => { g.moveTo(92, -50); g.bezierCurveTo(74, -80, 20, -82, -8, -66); g.bezierCurveTo(-34, -50, -36, 10, -30, 50); g.quadraticCurveTo(-26, 78, -8, 96); };
    F(() => { g.moveTo(-8, 96); g.quadraticCurveTo(-60, 104, -92, 76); g.bezierCurveTo(-122, 20, -112, -80, -60, -116); g.bezierCurveTo(-10, -146, 70, -132, 96, -84); g.quadraticCurveTo(104, -64, 92, -50); g.bezierCurveTo(74, -80, 20, -82, -8, -66); g.bezierCurveTo(-34, -50, -36, 10, -30, 50); g.quadraticCurveTo(-26, 78, -8, 96); g.closePath(); }, grad(-110, -60, 90, 0, [[0, shadeCol(o.hood, -.25)], [.6, o.hood], [1, shadeCol(o.hood, .12)]]), 3);
    g.save(); g.beginPath(); open(); g.lineWidth = 14; g.strokeStyle = shadeCol(o.hood, -.55); g.lineCap = 'round'; g.stroke(); g.beginPath(); open(); g.lineWidth = 3; g.strokeStyle = OUT; g.stroke(); g.restore();
    line([[-60, -116], [-84, -40, -70, 40]], 3, shadeCol(o.hood, -.45)); line([[20, -132], [-20, -100, -34, -56]], 2.5, shadeCol(o.hood, -.4)); } else
  if (!hel || hel === 'none') {
    if (f.bald) F(() => { g.moveTo(-74, 6); g.bezierCurveTo(-82, -30, -70, -50, -56, -58); g.quadraticCurveTo(-56, -20, -40, 4); g.closePath(); }, HC, 2.5);
    else if (fem) { F(() => { g.moveTo(-58, 80); g.bezierCurveTo(-98, 20, -88, -92, -6, -98); g.bezierCurveTo(56, -100, 90, -66, 84, -34); g.quadraticCurveTo(74, -62, 58, -50); g.quadraticCurveTo(48, -66, 32, -58); g.quadraticCurveTo(22, -70, 10, -68); g.quadraticCurveTo(-14, -56, -26, -26); g.quadraticCurveTo(-38, 30, -24, 86); g.closePath(); }, HC, 3);
      line([[10, -94], [30, -80, 60, -58]], 2.5, shadeCol(HC, .25)); F(() => { g.moveTo(-34, -40); g.bezierCurveTo(-56, 40, -46, 120, -22, 176); g.quadraticCurveTo(-8, 156, -4, 124); g.bezierCurveTo(-16, 70, -14, 10, -10, -40); g.closePath(); }, HC, 3);
      if (f.streak) F(() => { g.moveTo(-26, -36); g.bezierCurveTo(-42, 40, -34, 116, -18, 168); g.quadraticCurveTo(-12, 156, -12, 136); g.bezierCurveTo(-22, 80, -22, 16, -16, -38); g.closePath(); }, f.streak, 2); }
    else if (f.long) F(() => { g.moveTo(-60, 70); g.bezierCurveTo(-96, 20, -84, -90, -6, -94); g.bezierCurveTo(52, -96, 82, -58, 76, -26); g.quadraticCurveTo(50, -54, 10, -54); g.quadraticCurveTo(-24, -50, -34, -16); g.quadraticCurveTo(-36, 30, -20, 84); g.closePath(); }, HC, 3);
    else if (f.style === 'buzz') { g.save(); g.globalAlpha = .85; F(() => { g.moveTo(-62, 20); g.bezierCurveTo(-84, -30, -66, -88, -6, -88); g.bezierCurveTo(48, -90, 74, -58, 70, -36); g.quadraticCurveTo(40, -60, 0, -58); g.quadraticCurveTo(-30, -52, -40, -20); g.closePath(); }, HC, 2.5); g.restore(); }
    else if (f.style === 'spiky') F(() => { g.moveTo(-64, 24); g.bezierCurveTo(-92, -20, -80, -80, -50, -90); g.lineTo(-40, -126); g.lineTo(-20, -96); g.lineTo(0, -132); g.lineTo(18, -98); g.lineTo(42, -128); g.lineTo(50, -90); g.lineTo(80, -104); g.lineTo(76, -40); g.quadraticCurveTo(40, -58, 10, -52); g.quadraticCurveTo(-30, -46, -40, 14); g.closePath(); }, HC, 3);
    else if (f.style === 'curly') { for (const [cx, cy, r] of [[-56, -30, 30], [-50, -70, 32], [-20, -92, 32], [16, -96, 30], [48, -80, 28], [70, -50, 22], [-62, 6, 24]]) F(E(cx, cy, r, r), HC, 3); }
    else if (f.style === 'side') F(() => { g.moveTo(-64, 24); g.bezierCurveTo(-90, -24, -72, -96, -6, -98); g.bezierCurveTo(60, -100, 92, -70, 84, -24); g.quadraticCurveTo(60, -30, 40, -50); g.quadraticCurveTo(20, -34, -10, -44); g.quadraticCurveTo(-36, -30, -40, 14); g.closePath(); }, HC, 3);
    else F(() => { g.moveTo(-64, 24); g.bezierCurveTo(-90, -24, -72, -92, -6, -94); g.bezierCurveTo(50, -96, 80, -62, 76, -30); g.quadraticCurveTo(66, -42, 56, -40); g.quadraticCurveTo(40, -58, 18, -50); g.quadraticCurveTo(-8, -54, -22, -36); g.quadraticCurveTo(-36, -16, -40, 14); g.closePath(); }, HC, 3);
    if (f.streak && !fem) F(() => { g.moveTo(10, -96); g.quadraticCurveTo(46, -92, 62, -60); g.quadraticCurveTo(44, -64, 30, -50); g.quadraticCurveTo(20, -74, 10, -96); g.closePath(); }, f.streak, 2.5);
    if (f.wreath) for (let i = 0; i < 9; i++) F(E(-56 + i * 15, -70 - Math.sin(i / 8 * Math.PI) * 22, 13, 7, i * .3 - 1.2), '#3a8a2a', 2); }
  else helmet(hel, o.helmCol, o.crest); }
