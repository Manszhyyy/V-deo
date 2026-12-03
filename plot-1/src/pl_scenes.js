// ---------------------------------------------------------------- «Плот» · серия 1: people, props, places (1080×1920)
const HERO = { kit: 'shirt', col: '#d8ccb0', pants: '#3a4a64', shoes: '#6a5a4a', face: { hair: '#3a2614', beard: '#4a3220', eye: '#2a1a12' }, skin: '#c8905e' };
const SITK = { fa: [1.0, 1.1], na: [1.1, 1.0], fl: [2.1, -1.9], nl: [2.2, -2.0], lean: .05 };         // sitting on the deck hugging the knees (use with hipAt)
const SITL = { fa: [.5, .5], na: [.7, .4], fl: [1.45, -.1], nl: [1.5, -.05], lean: -.05 };            // sitting, legs stretched along the deck
function skyV(c1, c2, c3) { g.fillStyle = grad(0, 0, 0, H, c3 ? [[0, c1], [.45, c2], [1, c3]] : [[0, c1], [1, c2]]); g.fillRect(0, 0, W, H); }
function stars(n, a = 1) { g.save(); g.globalAlpha = a; for (let i = 0; i < n; i++) F(E(hash(i) * W, hash(i * 3 + 1) * 900, 1.5 + hash(i * 7) * 2, 1.5 + hash(i * 7) * 2), '#fff', 0); g.restore(); }
function sea(t, hy, c1, c2, wc = 'rgba(255,255,255,.18)', amp = 1) {   // the ocean below the horizon: a gradient and rows of moving wave strokes, bigger toward the viewer
  g.fillStyle = grad(0, hy, 0, H, [[0, c1], [1, c2]]); g.fillRect(0, hy, W, H - hy);
  g.save(); g.strokeStyle = wc; g.lineCap = 'round';
  for (let r = 0; r < 26; r++) { const k = r / 25, y = hy + 6 + Math.pow(k, 1.7) * (H - hy), A = (2 + 22 * k) * amp, len = 30 + 120 * k; g.lineWidth = 1.5 + 4 * k;
    for (let i = 0; i < 9; i++) { const x = ((hash(r * 13 + i) * W + t * (20 + 40 * k) * (r % 2 ? 1 : -1)) % (W + 200) + W + 200) % (W + 200) - 100, yy = y + Math.sin(t * 1.4 + i + r) * A * .3;
      g.beginPath(); g.moveTo(x - len / 2, yy); g.quadraticCurveTo(x, yy - A * .5, x + len / 2, yy); g.stroke(); } }
  g.restore(); }
function swell(t, y, col, amp = 26, ph = 0) {   // a band of water in front of things, so they sit IN the sea and not on top of it
  g.beginPath(); g.moveTo(-20, H + 20); g.lineTo(-20, y); for (let x = -20; x <= W + 20; x += 20) g.lineTo(x, y + Math.sin(x / 90 + t * 1.6 + ph) * amp * .5 + Math.sin(x / 37 - t * 2.3 + ph) * amp * .2);
  g.lineTo(W + 20, H + 20); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 4; g.strokeStyle = 'rgba(255,255,255,.35)'; g.stroke(); }
const VPOSE = w => ({ fa: [2.0, .1], na: [2.15 + w * .35, .1], fl: [-.12, 0], nl: [.12, 0], lean: -.04 });   // waving forward-up (chibi arms can't reach over the big head)
const TARP = { fa: [1.35, .15], na: [1.55, .1], fl: [1.45, -.1], nl: [1.5, -.05], lean: .02 };   // holding the tarp out in front like a bowl
function handLocal(p, near, s, hx0, stand) {   // where the hero's hand is, in heroRaft's local frame (fig at (hx0, -40*s), scale s)
  const [a1, a2] = near ? p.na : p.fa, sx = near ? 22 : -18, sy = -TOR + 14, [ex, ey] = pt(sx, sy, a1, AR1), [hx, hy] = pt(ex, ey, a1 + a2, AR2), hip = stand ? -(LG1 + LG2) : 0;
  return [hx0 + hx * s, -40 * s + (hip + hy) * s]; }
function bobAt(t, k = 1) { return { y: Math.sin(t * 1.3) * 10 * k, r: Math.sin(t * 1.1 + .6) * .025 * k }; }
function raft(x, y, s, o = {}) {   // seen from the side, a little from above: seven logs tied with rope, a short mast with the blue tarp
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s);
  F(L([[-380, -40], [380, -40], [400, 10], [-400, 10]]), '#8a6238', 5); for (let i = 1; i < 7; i++) line([[-380 + i * 108, -40], [-400 + i * 114, 10]], 3, '#5a3e22');   // the deck
  for (let i = 0; i < 8; i++) { const lx = -350 + i * 100; F(E(lx, 34, 50, 30), '#9a7044', 4); F(E(lx, 34, 30, 16), '#b8905e', 2); line([[lx - 16, 34], [lx + 12, 30]], 2, '#7a5430'); }   // log ends
  if (o.crack) { line([[-60, -40], [-40, -10], [-70, 20], [-46, 60]], 6, '#1a1008'); for (let i = 0; i < 6; i++) F(R(-80 + hash(i) * 60, -30 + hash(i * 3) * 50, 10, 6, 2), '#c8a070', 2); }
  for (const rx of [-250, 250]) line([[rx, -40], [rx - 10, 60]], 7, '#d8c890');   // rope lashings
  if (o.mast !== false) { F(R(300, -420, 18, 380, 6), '#6a4a2a', 4); if (o.tarp !== false) F(L([[318, -410], [318 + 130 + Math.sin((o.t || 0) * 3) * 12, -380], [318 + 120 + Math.sin((o.t || 0) * 3 + 1) * 10, -250], [318, -250]]), '#3a6aa8', 4); }
  g.restore(); }
function fin(x, y, s, dir = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s * dir, s); F(L([[-60, 0], [-20, -60, 30, -130], [10, -60, 40, 0]]), grad(0, -130, 0, 0, [[0, '#6a7a88'], [1, '#3a4a58']]), 5);
  g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 4; for (let i = 0; i < 2; i++) { g.beginPath(); g.ellipse(-10 - i * 40, 4, 70 + i * 40 + Math.sin(t * 4) * 6, 10 + i * 4, 0, 0, Math.PI); g.stroke(); } g.restore(); }
function shark(x, y, s, dir = 1, t = 0, mouth = 0) {   // underwater, side view
  g.save(); g.translate(x, y); g.scale(s * dir, s); const w = Math.sin(t * 5) * 14;
  F(L([[-300, 0], [-380, -70 + w], [-350, 0], [-390, 60 + w]]), '#5a6a7a', 5);   // tail
  F(L([[-320, 0], [-200, -70, 60, -80], [220, -70, 300, 0], [220, 60, 40, 70], [-200, 60, -320, 0]]), grad(0, -80, 0, 70, [[0, '#6a7a8c'], [.55, '#8a9aa8'], [.56, '#e8ecee'], [1, '#d0d6da']]), 6);
  F(L([[-40, -76], [0, -200], [60, -78]]), '#5a6a7a', 5); F(L([[40, 40], [0, 120], [100, 50]]), '#5a6a7a', 5);   // fins
  for (let i = 0; i < 4; i++) line([[150 + i * 16, -30], [140 + i * 16, 20]], 3, '#3a4a58');
  F(E(240, -24, 9, 9), '#111', 0); F(E(243, -27, 3, 3), '#fff', 0);
  if (mouth > 0) { F(L([[200, 20], [300, 10 - mouth * 20], [300, 30 + mouth * 30], [210, 40]]), '#5a1a22', 4); for (let i = 0; i < 4; i++) F(L([[220 + i * 20, 16 - mouth * 4], [228 + i * 20, 30], [236 + i * 20, 14 - mouth * 5]]), '#fff', 0); }
  else line([[210, 30], [290, 14]], 4, '#3a4a58');
  g.restore(); }
function ship(x, y, s, t = 0, smoke = 1, lights = false) {   // a cargo ship side view; y = waterline
  g.save(); g.translate(x, y); g.scale(s, s);
  if (smoke > 0) for (let i = 0; i < 10; i++) { const k = (t * .25 + i / 10) % 1; g.save(); g.globalAlpha = (1 - k) * .55 * smoke; F(E(130 - k * 520, -330 - k * 260, 40 + k * 110, 30 + k * 70), '#4a4a50', 0); g.restore(); }
  F(L([[-460, -120], [470, -120], [400, 0], [-420, 0]]), '#2a2e38', 6); F(R(-450, -120, 910, 26), '#a8342a', 0);
  F(R(-380, -230, 140, 110, 6), '#c86a30', 5); F(R(-220, -230, 140, 110, 6), '#3a6aa8', 5); F(R(-60, -230, 140, 110, 6), '#c8a030', 5);   // containers
  F(R(200, -300, 200, 180, 6), '#e8e4dc', 5); for (let i = 0; i < 4; i++) F(R(215 + i * 46, -280, 32, 26, 4), lights ? '#ffe08a' : '#2a3a4a', 2); F(R(110, -380, 60, 260, 6), '#3a3a42', 5); F(R(110, -380, 60, 30, 0), '#a8342a', 0);
  g.restore(); }
function flareStick(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); F(R(-26, -150, 52, 220, 12), '#e8342a', 5); F(R(-30, -170, 60, 40, 10), '#f0f0f0', 5); F(R(-26, 20, 52, 18, 0), '#f8d23a', 0); textC('SOS', 0, -60, 26, '#fff', 900); g.restore(); }
function knife(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); F(R(-18, 0, 36, 120, 10), '#4a3020', 5); F(L([[-20, 0], [-16, -200], [22, -150], [20, 0]]), grad(-20, 0, 20, 0, [[0, '#9aa4ae'], [.5, '#e8eef2'], [1, '#8a949e']]), 5); g.restore(); }
function flask(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); F(R(-70, -110, 140, 200, 50), '#5a7a5a', 5); F(R(-24, -150, 48, 46, 8), '#3a3a3a', 5); line([[-70, -30], [70, -30]], 5, '#3a4a3a'); g.restore(); }
function sunAt(x, y, r, col, glow) { glowAt(x, y, r * 4, glow); F(E(x, y, r, r), col, 0); }
function wood(t) { g.fillStyle = '#7a5434'; g.fillRect(0, 0, W, H); for (let i = 0; i < 8; i++) { F(R(0, i * 250, W, 244), i % 2 ? '#8a6038' : '#7e5a36', 0); for (let k = 0; k < 4; k++) line([[0, i * 250 + 40 + k * 50], [W, i * 250 + 50 + k * 46 + Math.sin(k + i) * 20]], 2, 'rgba(60,36,18,.35)'); line([[0, i * 250 + 246], [W, i * 250 + 246]], 6, '#4a301a'); } }
function tag(txt, x, y, col, a, sz = 54) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `900 ${sz}px Rubik`; const w = g.measureText(txt).width + 60; g.translate(x, y); g.rotate(-.04); g.scale(.8 + .2 * a, .8 + .2 * a); F(R(-w / 2, -sz * .8, w, sz * 1.6, 14), col, 6, '#000'); textC(txt, 0, 0, sz, '#fff', 900); g.restore(); }
function hud(t) { g.save(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; for (const [x, y, dx, dy] of [[40, 150, 1, 1], [W - 40, 150, -1, 1], [40, H - 300, 1, -1], [W - 40, H - 300, -1, -1]]) { g.beginPath(); g.moveTo(x + dx * 60, y); g.lineTo(x, y); g.lineTo(x, y + dy * 60); g.stroke(); }
  g.font = '700 26px Rubik'; g.letterSpacing = '4px'; g.textBaseline = 'middle'; g.fillStyle = '#e8443c'; g.beginPath(); g.arc(78, 190, 8, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.8)'; g.textAlign = 'left'; g.fillText('ИСТОРИЯ', 98, 191); g.textAlign = 'right'; g.fillText(EP.title, W - 150, 191);
  const T1 = T.choice; g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(78, H - 330, W - 156, 5); g.fillStyle = '#e0b030'; g.fillRect(78, H - 330, (W - 156) * clamp(t / T1, 0, 1), 5); g.letterSpacing = '0px'; g.restore(); }
function bigText(txt, y, sz, col, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `900 ${sz}px Rubik`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = '#000'; g.strokeText(txt, W / 2, y); g.fillStyle = col; g.fillText(txt, W / 2, y); g.restore(); }
function grade(t) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(200,196,206)'; g.fillRect(0, 0, W, H); g.restore(); vignette(.55); }
// the day palette (morning of day 133)
const DAYS = ['#7ab0d8', '#d8e4ea'], DAYSEA = ['#3a7a9a', '#14384e'];
function morning(t, hy = 900) { skyV('#6aa0cc', '#cfe0e8', '#f0e4c8'); sunAt(820, hy - 140, 60, '#fff4d0', 'rgba(255,230,170,.45)'); for (let i = 0; i < 4; i++) F(E(((i * 330 + t * 8) % 1400) - 160, 360 + i * 110, 120, 26), 'rgba(255,255,255,.55)', 0); sea(t, hy, DAYSEA[0], DAYSEA[1]); }
function heroRaft(t, x, y, s, o = {}) {   // the raft with the hero on it, bobbing; returns the deck point
  const b = bobAt(t, o.bob ?? 1); raft(x, y + b.y, s, { rot: b.r + (o.rot || 0), t, crack: o.crack, tarp: o.tarp, mast: o.mast });
  if (o.hero !== false) { g.save(); g.translate(x, y + b.y); g.rotate(b.r + (o.rot || 0)); fig(o.hx ?? -60 * s, -40 * s, s * (o.hs ?? 1), { ...HERO, hipAt: !o.stand, pose: o.pose || SITK, t, mouth: o.mouth || 'grim', brow: o.brow ?? .3, eyes: o.eyes, look: o.look, dir: o.dir, sweat: o.sweat, mouthOpen: o.mouthOpen }); if (o.extra) o.extra(); g.restore(); } }
// ---------------------------------------------------------------- shots
function scene(t) {
  const s = shotAt(t), u = clamp(seg(t, b0(s), b1(s)), 0, 1), dt = t - b0(s); g.save();
  switch (s) {
    case 'day': {   // sunset, a tiny raft in a huge ocean; the camera pushes in; ДЕНЬ 133 counts up
      skyV('#2a2a5a', '#c8607a', '#f8b060'); sunAt(540, 980, 110, '#ffd890', 'rgba(255,170,90,.5)'); sea(t, 1000, '#5a3a5a', '#141a30', 'rgba(255,200,150,.25)');
      g.save(); g.globalAlpha = .5; for (let i = 0; i < 8; i++) F(R(540 - 100 + i * 4 - (8 - i) * 6, 1010 + i * 40, 200 - i * 8 + (8 - i) * 12, 8, 4), '#ffc080', 0); g.restore();
      g.save(); push(540, 1200, lerp(.7, .95, ss(u))); heroRaft(t, 540, 1200, .7, { look: [-.3, -.2] }); g.restore(); swell(t, 1250, '#1e2440', 30);
      const n = Math.min(133, Math.floor(lerp(1, 133, ss(clamp(dt / 1.6, 0, 1))))); bigText('ДЕНЬ ' + n, 520, 130, '#fff', ss(seg(dt, 0, .3))); break; }
    case 'sink': {   // night storm: the ship goes down by the bow, lightning
      const fl = (dt % 1.7) < .08 || ((dt % 1.7) > .16 && (dt % 1.7) < .22); skyV(fl ? '#5a6080' : '#0a0e1c', fl ? '#9aa0b8' : '#1a2234'); for (let i = 0; i < 6; i++) F(E(hash(i) * W, 300 + hash(i * 5) * 400, 260, 70), fl ? '#7a8098' : '#141a2a', 0);
      if (fl) line([[620, 0], [580, 220], [650, 300], [560, 560]], 8, '#fff');
      sea(t, 1050, '#1a2a3a', '#060a12', 'rgba(255,255,255,.2)', 2.2); g.save(); g.translate(540, 1150 + u * 160); g.rotate(-.12 - u * .35); ship(0, 0, .95, t, .4, true); g.restore();
      swell(t, 1180, '#0c1624', 60); swell(t, 1320, '#0a121e', 80, 2); rain(t, 0, 0, W, H); tag('20 МИНУТ', 540, 560, '#c8302a', ss(seg(t, WT('v2', 8), WT('v2', 8) + .25))); break; }
    case 'items': {   // the three things laid out on the planks
      wood(t); glowAt(540, 800, 700, 'rgba(255,220,160,.25)');
      const it = [[knife, 260, 900, 1, -.5, 'НОЖ', 'v3', 4], [flask, 560, 900, 1, .1, 'ФЛЯГА', 'v3', 5], [flareStick, 840, 920, 1, .25, 'РАКЕТА', 'v3', 8]];
      for (const [fn, x, y, sc, r, lb, id, wi] of it) { const a = eo(seg(t, WT(id, wi) - .15, WT(id, wi) + .2)); if (a <= 0) continue; g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * -60); g.save(); g.globalAlpha = a * .35; F(E(x + 20, y + 140, 110, 22), '#000', 0); g.restore(); fn(x, y, sc, r); textC(lb, x, y + 230, 44, '#fff', 900); g.restore(); }
      tag('ПОСЛЕДНЯЯ', 840, 1220, '#c8302a', ss(seg(t, WT('v3', 9), WT('v3', 9) + .25)), 46); break; }
    case 'rain': {   // a grey day of rain: the tarp spread like a bowl, water collecting; later a line with a nail hook
      skyV('#4a5260', '#8a929a'); sea(t, 900, '#3a4a54', '#1a242c', 'rgba(255,255,255,.15)'); const fish = t > WT('v4', 7) - .2;
      heroRaft(t, 540, 1400, .8, { tarp: false, pose: fish ? { fa: [1.4, -.2], na: [1.2, .2], fl: [1.45, -.1], nl: [1.5, -.05], lean: .1 } : TARP, look: fish ? [.6, .5] : [0, -.8], mouth: fish ? 'grim' : 'calm', eyes: fish ? undefined : 'closed',
        extra: () => { if (!fish) { const [ax, ay] = handLocal(TARP, 0, .8, -60 * .8), [bx, by] = handLocal(TARP, 1, .8, -60 * .8); const x0 = Math.min(ax, bx) - 120, x1 = Math.max(ax, bx) + 120, ty = Math.min(ay, by) - 20, mx = (x0 + x1) / 2; F(L([[x0, ty], [mx, ty + 150, x1, ty]]), '#3a6aa8', 5); g.save(); g.globalAlpha = .75; const wk = clamp(dt / 2.5, .15, 1); F(L([[mx - 110 * wk, ty + 75 - 40 * wk], [mx, ty + 75 + 20, mx + 110 * wk, ty + 75 - 40 * wk]]), '#9ac8f0', 0); g.restore(); F(L([[x0, ty], [mx, ty - 18, x1, ty]], false), null, 5); }
          else { line([[180, -250], [380, -330]], 6, '#6a4a2a'); line([[380, -330], [400, 120]], 2, '#e8e8e8'); F(E(400, 124, 8, 8), '#aab', 2); } } });
      swell(t, 1440, '#24323c', 30); rain(t, 0, 0, W, H); if (fish) { const k = clamp((t - WT('v4', 7)) / 1.2, 0, 1); g.save(); g.translate(940, 1600 - k * 40); g.rotate(Math.sin(t * 9) * .3); F(L([[-50, 0], [0, -24, 50, 0], [0, 24, -50, 0]]), '#9aa8b0', 4); F(L([[-50, 0], [-80, -24], [-80, 24]]), '#9aa8b0', 4); g.restore(); } break; }
    case 'thin': {   // close-up: a thin face, cracked lips, the shirt loose
      skyV('#e8a860', '#f4d8a0'); sunAt(860, 400, 90, '#fff8e0', 'rgba(255,240,200,.55)'); sea(t, 1150, '#4a7a8a', '#1a3a4a'); push(540, 1150, lerp(1.0, 1.08, u));
      fig(540, 1820, 1.45, { ...HERO, pose: { fa: [.2, .3], na: [-.1, .3], fl: [-.06, 0], nl: [.1, -.02], lean: 0 }, t, mouth: 'grim', brow: .7, sweat: true, look: [.2, .1] });
      g.restore(); g.save(); tag('−20 КГ', 830, 560, '#c8302a', ss(seg(t, WT('v5', 4) - .1, WT('v5', 4) + .2)));
      if (t > WT('v5', 6) - .2) { g.save(); g.globalAlpha = ss(seg(t, WT('v5', 6) - .2, WT('v5', 6) + .2)); tag('СОЛЬ', 250, 760, '#3a6aa8', 1, 40); g.restore(); } break; }
    case 'notches': {   // the mast at night, close: rows of knife notches, the count reaching 133
      skyV('#06081a', '#141a34'); stars(60); sunAt(860, 300, 50, '#f0ecd8', 'rgba(220,230,255,.25)'); F(R(330, -20, 420, H + 40, 0), grad(330, 0, 750, 0, [[0, '#5a3e24'], [.5, '#7a5634'], [1, '#4a3220']]), 6);
      for (let i = 0; i < 6; i++) line([[350 + i * 70, 0], [360 + i * 70, H]], 2, 'rgba(40,24,10,.4)');
      const n = Math.floor(lerp(100, 133, ss(clamp(dt / 2.6, 0, 1)))); for (let i = 0; i < n; i++) { const grp = Math.floor(i / 5), k = i % 5, row = Math.floor(grp / 4), col = grp % 4, x = 380 + col * 90 + k * 14, y = 330 + row * 120;
        if (k === 4) line([[x - 62, y + 10], [x + 4, y + 70]], 6, '#2a1608'); else line([[x, y], [x + 4, y + 80]], 6, '#2a1608'); }
      g.save(); g.translate(700 + Math.sin(t * 8) * 4, 1500); g.rotate(-.9); knife(0, 0, 1.0, 0); g.restore(); bigText(String(n), 1180, 150, '#ffd23a', ss(seg(dt, 0, .3))); break; }
    case 'shark': {   // split by the waterline: the raft above, the shark circling below
      skyV('#7ab0d8', '#d8e4ea'); g.fillStyle = grad(0, 760, 0, H, [[0, '#2a7a9a'], [1, '#06223a']]); g.fillRect(0, 760, W, H - 760);
      heroRaft(t, 540, 760, .62, { look: [.2, .8], brow: .8, mouth: 'grim' });
      g.save(); g.globalAlpha = .25; for (let i = 0; i < 7; i++) beam([[200 + i * 120, 780], [240 + i * 120, 780], [120 + i * 160, H], [40 + i * 160, H]], '#bfe8ff', .4); g.restore();
      const a = dt * .9; shark(540 + Math.cos(a) * 300, 1250 + Math.sin(a) * 90, .8, Math.sin(a) > 0 ? -1 : 1, t);
      for (let i = 0; i < 14; i++) { const k = (t * .3 + hash(i)) % 1; F(E(hash(i * 3) * W, 1800 - k * 1000, 5, 5), 'rgba(255,255,255,.35)', 0); }
      line([[0, 760], [W, 760]], 5, 'rgba(255,255,255,.7)'); break; }
    case 'smoke': {   // dawn: a thin line of smoke on the horizon
      skyV('#3a4a7a', '#e89a7a', '#ffd8a0'); sunAt(300, 880, 70, '#fff0c0', 'rgba(255,210,150,.5)'); sea(t, 900, '#5a6a8a', '#1a2a40', 'rgba(255,220,180,.25)');
      for (let i = 0; i < 8; i++) { const k = (t * .2 + i / 8) % 1; g.save(); g.globalAlpha = (1 - k) * .7; F(E(800 - k * 160, 890 - k * 260, 8 + k * 40, 6 + k * 20), '#5a5a64', 0); g.restore(); }
      F(R(780, 884, 40, 10, 3), '#2a2e38', 0); heroRaft(t, 360, 1330, .8, { pose: { ...SITK, fa: [1.4, .6], na: [1.6, .2] }, look: [1, -.3], brow: -.3, eyes: 'wide', mouth: 'calm', dir: 1 }); swell(t, 1380, '#16243a', 26);
      glowAt(800, 860, 120, 'rgba(255,255,255,.25)'); break; }
    case 'ship': {   // the ship grows: it's coming this way
      morning(t, 880); const k = ss(u); ship(560, 900 + k * 40, lerp(.25, .5, k), t, 1); swell(t, 940 + k * 40, '#2e6a88', 10);
      heroRaft(t, 300, 1360, .78, { pose: { ...SITK, fa: [1.3, .5], na: [1.75, 0] }, look: [1, -.4], brow: -.4, mouth: 'smile', eyes: 'wide' }); swell(t, 1410, '#173e54', 26); break; }
    case 'wave': {   // standing on the raft, waving the shirt over the head, shouting
      morning(t, 880); ship(700, 920, .55, t, 1); swell(t, 960, '#2e6a88', 10); const w = Math.sin(t * 9);
      heroRaft(t, 400, 1560, .8, { stand: true, hx: -30, pose: VPOSE(w), mouth: 'shout', brow: .6, eyes: 'wide', look: [1, -.6],
        extra: () => { const [hx, hy] = handLocal(VPOSE(w), 1, .8, -30, true); g.save(); g.translate(hx, hy); g.rotate(w * .5 - .3); F(L([[0, 0], [130, -40 + w * 20, 210, 10], [110, 80, 0, 50]]), '#e8e4d8', 5); g.restore(); } });
      swell(t, 1610, '#173e54', 26); for (let i = 0; i < 3; i++) { const k = (dt * 1.5 + i / 3) % 1; g.save(); g.globalAlpha = 1 - k; g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.arc(560, 900, 60 + k * 140, -.6, .6); g.stroke(); g.restore(); } break; }
    case 'pass': {   // wide: the ship slides past, far away; the raft is a speck
      morning(t, 860); const k = ss(u); ship(lerp(560, 1000, k), 900, .6, t, 1); swell(t, 940, '#2e6a88', 10);
      heroRaft(t, 300, 1480, .5, { stand: true, hx: 0, pose: VPOSE(Math.sin(t * 9)), mouth: 'shout', brow: .9, look: [1, -.4] }); swell(t, 1520, '#173e54', 20); tag('НЕ ВИДЯТ', 540, 560, '#c8302a', ss(seg(t, WT('v12', 5) - .1, WT('v12', 5) + .2))); break; }
    case 'flare': {   // close on the hand: the last flare, the ship leaving behind
      morning(t, 900); ship(800, 930, .45, t, 1); swell(t, 960, '#2e6a88', 10); push(540, 1100, lerp(1.0, 1.12, u)); g.save(); g.translate(540, 1150); g.rotate(-.15);
      F(R(-110, 200, 220, 330, 40), '#c8905e', 6); F(L([[-150, 470], [150, 470], [170, 900], [-170, 900]]), HERO.col, 6); line([[-60, 560], [-20, 640], [-70, 700]], 4, '#8a7a60'); flareStick(0, -20, 1.6, .05);
      for (let i = 0; i < 4; i++) F(R(-140 + i * 8, 40 + i * 52, 250 - i * 6, 58, 28), '#c8905e', 6); F(R(70, 20, 90, 130, 40), '#c8905e', 6); g.restore(); g.restore(); g.save();
      bigText('ПОСЛЕДНЯЯ', 470, 92, '#ff4a3a', ss(seg(t, WT('v13', 2) - .2, WT('v13', 2) + .2))); break; }
    case 'hit': {   // the shark rams the raft: underwater slam, shake, splinters
      const sh = Math.max(0, 1 - Math.abs(dt - .5) / .4), jx = (hash(Math.floor(t * 40)) - .5) * 40 * sh, jy = (hash(Math.floor(t * 40) + 7) - .5) * 40 * sh; g.translate(jx, jy);
      skyV('#7ab0d8', '#d8e4ea'); g.fillStyle = grad(0, 760, 0, H, [[0, '#2a7a9a'], [1, '#06223a']]); g.fillRect(-60, 760, W + 120, H);
      heroRaft(t, 540, 760, .62, { rot: -.12 * sh, crack: dt > .45, pose: { ...SITK, fa: [2.2, .6], na: [2.0, .4] }, mouth: 'pain', brow: .9, eyes: 'wide', look: [0, .6] });
      const k = ss(clamp(dt / .5, 0, 1)); shark(lerp(200, 520, k), lerp(1400, 900, k), .85, 1, t, k); g.save(); g.translate(540, 900); g.rotate(-1.1 * k); g.restore();
      if (dt > .45) for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (hash(i) - .5) * 2.4, r = (dt - .45) * 900; F(R(540 + Math.cos(a) * r, 740 + Math.sin(a) * r + (dt - .45) ** 2 * 1400, 22, 10, 3), '#b8905e', 3); }
      line([[-60, 760], [W + 60, 760]], 5, 'rgba(255,255,255,.7)'); break; }
    case 'tilt': {   // the broken side goes under; the flask slides off and sinks
      morning(t, 880); shade(.25, '30,10,10'); ship(830, 920, .4, t, 1); swell(t, 950, '#2e6a88', 10); const k = ss(clamp(dt / 1.2, 0, 1));
      heroRaft(t, 520, 1300, .85, { rot: -.22 * k, crack: true, pose: { fa: [1.2, .3], na: [1.8, .2], fl: [1.45, -.1], nl: [1.6, -.3], lean: .2 }, mouth: 'shout', brow: .9, eyes: 'wide', look: [-.8, .6] });
      const fk = clamp((t - WT('v15', 9)) / 1.0, 0, 1); if (fk > 0) { const fx = lerp(330, 150, fk), fy = lerp(1210, 1480, fk * fk); flask(fx, fy, .55, -1.2 * fk); if (fk > .7) for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i - 3.5) * .3, r = (fk - .7) * 400; F(E(150 + Math.cos(a) * r, 1440 + Math.sin(a) * r, 10, 10), '#cfe8f4', 0); } }
      swell(t, 1380, '#173e54', 30); break; }
    case 'seconds': {   // split: the ship getting smaller / the fin coming back
      g.save(); g.beginPath(); g.rect(0, 0, W, 860); g.clip(); morning(t, 700); ship(lerp(760, 900, u), 720, lerp(.4, .3, u), t, 1); swell(t, 740, '#2e6a88', 8); g.restore();
      g.save(); g.beginPath(); g.rect(0, 860, W, H - 860); g.clip(); g.fillStyle = grad(0, 860, 0, H, [[0, '#3a7a9a'], [1, '#14384e']]); g.fillRect(0, 860, W, H); fin(lerp(1000, 640, u), 1200, 1.3, -1, t); heroRaft(t, 300, 1200, .5, { rot: -.2, crack: true, pose: SITK, mouth: 'pain', brow: .9, eyes: 'wide', look: [1, 0] }); swell(t, 1230, '#173e54', 18); g.restore();
      line([[0, 860], [W, 860]], 10, '#fff'); bigText('СЕКУНДЫ', 470, 110, '#ffd23a', ss(seg(t, WT('v16', 2) - .1, WT('v16', 2) + .2))); break; }
    case 'choice': { g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H); break; }
  }
  g.restore(); if (s !== 'choice') grade(t);
}
const WT = (id, i) => VO.find(v => v.id === id).t + (WORDS[id]?.[i]?.[1] ?? 0);
const VEND = id => VO.find(v => v.id === id).t + (DURS[id] ?? 2);
const CAPY = t => .7;
function clock(t) { if (t < T.choice) hud(t); }
function cardA(t, x, y, w, h) {   // А: the flare goes up over the ship
  g.fillStyle = grad(0, y, 0, y + h, [[0, '#1a2a4a'], [1, '#5a6a8a']]); g.fillRect(x, y, w, h); F(R(x, y + h * .62, w, h * .38), '#1a3a50', 0);
  ship(x + w * .72, y + h * .64, .32, t, 1); const k = (t * .6) % 1; line([[x + 200, y + h * .7], [x + 200 + k * 160, y + h * .7 - k * 260]], 6, 'rgba(255,200,160,.7)');
  glowAt(x + 360, y + 130, 160, 'rgba(255,60,40,.7)'); F(E(x + 360, y + 130, 22, 22), '#ffe0c0', 0); const PA = { ...POSE.stand(), na: [2.3, 0] }; heroRaft(t, x + 220, y + h * .7, .3, { stand: true, hx: 0, pose: PA, mouth: 'shout', brow: .6, look: [1, -.8], mast: false, extra: () => { const [hx, hy] = handLocal(PA, 1, .3, 0, true); flareStick(hx, hy, .25, .75); } }); }
function cardB(t, x, y, w, h) {   // Б: the knife against the fin
  g.fillStyle = grad(0, y, 0, y + h, [[0, '#6aa0cc'], [1, '#cfe0e8']]); g.fillRect(x, y, w, h); F(R(x, y + h * .5, w, h * .5), '#2a6a8a', 0);
  fin(x + w * .68, y + h * .62, 1.0, -1, t); const PB = { ...POSE.stand(), na: [2.2, .2] }; heroRaft(t, x + 260, y + h * .62, .36, { stand: true, hx: 0, pose: PB, mouth: 'shout', brow: .8, look: [1, .4], mast: false, extra: () => { const [hx, hy] = handLocal(PB, 1, .36, 0, true); knife(hx, hy + 10, .3, .5); } }); }
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: at('sink'), type: 'hit' }); ev.push({ t: at('sink', 1.0), type: 'hit' }); ev.push({ t: WT('v2', 8), type: 'sting' });
  for (const wi of [4, 5, 8]) ev.push({ t: WT('v3', wi) - .1, type: 'thud' }); ev.push({ t: WT('v3', 9), type: 'sting' });
  ev.push({ t: at('rain'), type: 'rainOn', d: b1('rain') - b0('rain') }); ev.push({ t: WT('v4', 7) + .9, type: 'splash' });
  ev.push({ t: at('notches', .2), type: 'carve', d: 2.4 }); ev.push({ t: at('shark'), type: 'heart', d: b1('shark') - b0('shark') });
  ev.push({ t: at('ship', .6), type: 'horn' }); ev.push({ t: at('pass', 1.0), type: 'horn' }); ev.push({ t: WT('v12', 5), type: 'sting' });
  ev.push({ t: at('flare'), type: 'heart', d: b1('seconds') - b0('flare') }); ev.push({ t: at('hit', .45), type: 'hit' }); ev.push({ t: at('hit', .45), type: 'wood' }); ev.push({ t: at('hit', .5), type: 'splash' });
  ev.push({ t: WT('v15', 9) + .8, type: 'splash' }); ev.push({ t: WT('v16', 2), type: 'sting' });
  return ev;
}
function rain(t, x, y, w, h) { g.save(); g.strokeStyle = 'rgba(190,210,255,.35)'; g.lineWidth = 3; for (let i = 0; i < 90; i++) { const rx = x + hash(i) * w, ry = y + ((hash(i * 7) * h + t * 1400) % h); g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx - 8, ry + 36); g.stroke(); } g.restore(); }
