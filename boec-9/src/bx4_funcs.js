// ---------------------------------------------------------------- people and pieces (shared with episode 3)
const SCORP = { skin: '#c89070', hair: '#141414', beard: '#2a1a14', tattoo: true, shorts: '#6a2a8a', glove: '#1a1a1e', mean: true, brow: -.3, pupil: .8 };
const PARTNER = { skin: '#e8c0a0', hair: '#7a4a2a', shorts: '#3a6a3a', glove: '#2a5ad8', brow: 0 };
const VIKING = { big: true, skin: '#f0c8a8', hair: '#c8642a', beard: '#c8642a', shorts: '#2a2a2e', glove: '#1a1a1e', mean: true, brow: -.2, pupil: .8 };
const KOBRA = { choke: '#a0503e', tall: true, skin: '#8a5434', bald: true, scar: true, shorts: '#2a8a5a', glove: '#2a2a2e', mean: true, pupil: .7 };
const TANK = { stocky: true, skin: '#e8b890', hair: '#1a1a1a', must: '#1a1a1a', shorts: '#d8a020', glove: '#2a5ad8', mean: true, brow: -.2 };
const MOLOT = { big: true, bald: true, beard: '#3a2a20', tattoo: true, skin: '#d8a888', shorts: '#111116', glove: '#111116', brow: -.9, pupil: .7 };
function belt(x, y, s, rot = 0) {   // the champion's belt: a black strap, a big gold plate with a red star
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  P(R(-330, -60, 660, 120, 30), '#1a1416', 7); for (const sx of [-1, 1]) { P(R(sx * 230 - 50, -50, 100, 100, 16), '#e0b030', 6); P(E(sx * 230, 0, 22, 22), '#b8322a', 4); }
  glowAt(0, 0, 260, 'rgba(255,210,80,.35)', .8); P(E(0, 0, 150, 120), '#e8b830', 8); P(E(0, 0, 112, 88), '#f6d870', 5); textC('★', 0, 6, 120, '#b8322a', 900);
  g.restore();
}
function bigLabel(txt, sub, a, col = '#ffd23a', y = 520) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
  g.font = '900 150px Rubik'; g.lineWidth = 20; g.strokeStyle = '#000'; g.strokeText(txt, 540, y); g.fillStyle = col; g.fillText(txt, 540, y);
  if (sub) { g.font = '900 58px Rubik'; g.lineWidth = 12; g.strokeText(sub, 540, y + 110); g.fillStyle = '#fff'; g.fillText(sub, 540, y + 110); } g.restore(); }
// an exchange of punches: beats [time, who, side]
function exchange(dt, beats) {
  let me = 0, him = 0, meSide = 1, himSide = 1, meHit = 0, himHit = 0, shake = 0;
  for (const [at, who, side] of beats) { const k = dt - at; if (k > 0 && k < .4) { const v = Math.sin(k / .4 * Math.PI), h = k > .15 ? Math.sin((k - .15) / .25 * Math.PI) : 0;
    if (who === 'me') { me = v; meSide = side; himHit = Math.max(himHit, h); } else { him = v; himSide = side; meHit = Math.max(meHit, h); } if (v > .85) shake = 1; } }
  return { me: { punch: me, side: meSide }, him: { punch: him, side: himSide }, meHit, himHit, shake, himX: 740, meX: 330 };
}
// a finish timed so that the strike lands at tImp: step in, the strike, the impact (flash and burst), the fall
function finishAt(t, tImp, opp, kind, extra = {}) {
  const k = clamp(.49 + (t - tImp) / 2.1, 0, 1), st = ss(seg(k, .15, .45)), imp = k > .44 && k < .54, fall = ss(seg(k, .48, .8)), sr = st * (1 - ss(seg(k, .55, .75)));
  const me = kind === 'kick' ? { kick: sr } : kind === 'knee' ? { knee: sr, jump: sr * 1.3 } : { punch: sr, side: 1, style: kind === 'straight' ? undefined : kind };
  const zoom = 1.08 + .2 * ss(seg(k, .3, .45)) * (1 - ss(seg(k, .7, .9))), step = sr * (kind === 'kick' ? 150 : 110);
  push(560, 1360, zoom, (imp ? 14 : 0) * Math.sin(t * 70), 0);
  cage(t, () => { puddle([[860, 1840, 14], [905, 1856, 9], [950, 1836, 6]], extra.blood ? ss(seg(k, .75, .85)) : 0); duo(t, { me, him: { punch: 0 }, himHit: st > .8 ? 1 : 0, fall, himX: 740, meX: 330 + step, ...extra }, opp);
    if (extra.blood) splash(700, 1300, t - tImp);
    if (imp) { const ix = 650, iy = 1230; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; line([[ix + Math.cos(a) * 60, iy + Math.sin(a) * 60], [ix + Math.cos(a) * 150, iy + Math.sin(a) * 150]], 10, '#ffd23a'); } } }, { noBar: true });
  if (imp) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(0, 0, W, H); }
  g.setTransform(1, 0, 0, 1, 0, 0); return k;
}
function coach(x, yf, s, o = {}) {   // the old coach: a blue tracksuit, a red cap, a grey moustache; pads = [[x, y], [x, y]] in world coordinates
  g.save(); g.translate(x, yf); g.scale(s, s);
  const SU = o.suit || '#2a3a7a', LG = o.legs || '#24305a';
  for (const sx of [-1, 1]) { P(R(sx * 42 - 30, -230, 60, 222, 22), LG, 6); line([[sx * 42 + sx * 22, -220], [sx * 42 + sx * 22, -20]], 5, '#f4f0e6'); P(E(sx * 44, -12, 42, 18), '#f4f0e6', 6); }
  P(L([[-118, -170], [-122, -410], [-84, -452], [84, -452], [122, -410], [118, -170]]), SU); line([[0, -450], [0, -170]], 5, '#c8c8cc'); line([[-118, -400], [-112, -180]], 6, '#f4f0e6'); line([[118, -400], [112, -180]], 6, '#f4f0e6');
  if (o.whistle) { line([[-30, -450], [0, -380], [30, -450]], 3, '#c8c8cc'); P(R(-14, -392, 28, 18, 6), '#c8c8cc', 3); }
  g.restore();
  const arm = (sx, tx, ty) => { const ax = x + sx * 118 * s, ay = yf - 420 * s; line([[ax, ay], [tx, ty]], 58 * s, INK); line([[ax, ay], [tx, ty]], 46 * s, SU); };
  if (o.pads) { o.pads.forEach(([px, py], i) => arm(i ? 1 : -1, px, py)); }
  else if (o.cheer) { const j = Math.abs(Math.sin(o.cheer * 7)) * 40 * s; for (const sx of [-1, 1]) { arm(sx, x + sx * 150 * s, yf - 760 * s - j); P(E(x + sx * 150 * s, yf - 760 * s - j, 28 * s, 28 * s), SKIN, 5); } }
  else if (o.shake) { arm(-1, x - 130 * s, yf - 230 * s); arm(1, o.shake[0], o.shake[1]); P(E(o.shake[0], o.shake[1], 30 * s, 30 * s), SKIN, 5); }
  else if (o.point) { arm(-1, x - 250 * s, yf - 600 * s); arm(1, x + 130 * s, yf - 230 * s); P(E(x - 250 * s, yf - 600 * s, 26 * s, 26 * s), SKIN, 5); }
  else { arm(-1, x - 130 * s, yf - 230 * s); arm(1, x + 130 * s, yf - 230 * s); }
  head(x, yf - 520 * s, s, { hair: '#8a8a8a', must: '#a8a8a8', cap: '#b8322a', ...(o.head || {}), mouth: o.mouth || 'flat', look: o.look || [0, 0], turn: o.turn || 0, brow: o.brow ?? .1, open: o.open });
  if (o.pads) o.pads.forEach(([px, py]) => { P(E(px, py, 58 * s, 66 * s), '#b8322a', 6); P(E(px, py, 30 * s, 34 * s), null, 5, '#f4f0e6'); });
}
function gym(t, o = {}) {
  g.fillStyle = o.wall || '#4a5466'; g.fillRect(0, 0, W, H); for (let i = 0; i < 3; i++) { P(R(120 + i * 320, 260, 200, 300, 6), '#b8c8e0', 6); glowAt(220 + i * 320, 410, 260, 'rgba(255,240,210,.35)'); }
  for (const x of [80, 1000]) { line([[x, 0], [x, 560]], 5); P(R(x - 60, 560, 120, 380, 46), '#2a2a30', 6); }
  g.fillStyle = o.mat || '#2a3a6a'; g.fillRect(0, 1350, W, 570); line([[0, 1350], [W, 1350]], 7); P(R(0, 1350, W, 24), '#b8322a', 0);
  g.font = '900 54px Rubik'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,255,255,.18)'; g.fillText(o.motto || 'НЕТ БОЛИ — НЕТ ПОБЕДЫ', 540, 1240);
}
function runner(x, yf, s, ph) {   // running, seen from the side (facing right): bent knees and elbows, a forward lean, opposite arm and leg
  const bob = Math.abs(Math.sin(ph)) * 18; g.save(); g.translate(x, yf - bob * s); g.scale(s, s); g.translate(0, -230); g.rotate(.14); g.translate(0, 230);
  const leg = (p, back) => { const th = -.75 * Math.sin(p), kn = .25 + 1.15 * Math.max(0, Math.cos(p)), col = back ? '#d8a888' : SKIN;
    g.save(); g.translate(0, -235); g.rotate(th); P(R(-30, 0, 60, 128, 26), col, 6); P(R(-38, -12, 76, 80, 22), back ? '#18223c' : '#1e2a4a', 6);
    g.translate(0, 120); g.rotate(kn); P(R(-26, 0, 52, 122, 22), col, 6); P(L([[-24, 104], [48, 106], [52, 130], [-26, 130]]), back ? '#c8c4bc' : '#f4f0e6', 6); g.restore(); };
  const arm = (p, back) => { const ua = .85 * Math.sin(p), col = back ? '#2e2e38' : '#3a3a46';
    g.save(); g.translate(6, -415); g.rotate(ua); P(R(-24, 0, 48, 118, 22), col, 6); g.translate(0, 108); g.rotate(-1.55); P(R(-22, 0, 44, 104, 20), col, 6); P(E(0, 112, 26, 26), back ? '#d8a888' : SKIN, 5); g.restore(); };
  leg(ph + Math.PI, true); arm(ph, true);
  P(L([[-70, -215], [-84, -420], [-50, -462], [56, -462], [84, -420], [70, -215]]), '#3a3a46'); P(L([[-20, -330], [80, -330], [72, -250], [-20, -250]]), '#33333e', 4);
  P(L([[-80, -455], [-118, -430], [-110, -360], [-76, -380]]), '#33333e', 5);
  leg(ph, false); arm(ph + Math.PI, false); g.restore();
  head(x + 50 * s, yf - (530 + bob) * s, s, { ...ME, turn: .8, look: [1, 0], brow: -.4, mouth: 'o', open: .55, sweat: true });
}
function bag2(t, x, y, hit) {   // a heavy bag on a chain from the ceiling beam; it swings from the top
  const a = Math.sin(t * 3) * .015 + hit * .05; g.save(); g.translate(x, 0); g.rotate(a);
  for (let yy = 30; yy < y - 430; yy += 34) P(E(0, yy, 9, 16), null, 5, '#8a8a90'); line([[0, y - 440], [-60, y - 420]], 5, '#8a8a90'); line([[0, y - 440], [60, y - 420]], 5, '#8a8a90');
  P(R(-110, y - 430, 220, 620, 70), '#2a2a30', 7); line([[-110, y - 300], [110, y - 300]], 5, '#8a2a22'); line([[-110, y + 80], [110, y + 80]], 5, '#8a2a22'); g.restore();
  P(R(-20, 0, W + 40, 44, 0), '#2a2e38', 6);
}
function dawn(t) {
  const gr = g.createLinearGradient(0, 0, 0, 1400); gr.addColorStop(0, '#2a2a5a'); gr.addColorStop(.6, '#e87a5a'); gr.addColorStop(1, '#f8c070'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  P(E(760, 1300, 180, 180), '#fff0b0', 0); glowAt(760, 1300, 700, 'rgba(255,220,150,.5)');
  for (let i = 0; i < 9; i++) { const w = 120 + hash(i) * 90, h = 250 + hash(i * 5) * 400, x = ((i * 150 - t * 60) % 1350 + 1350) % 1350 - 150; P(R(x, 1400 - h, w, h), '#3a2a4a', 0); }
  g.fillStyle = '#2a2a34'; g.fillRect(0, 1400, W, 520); line([[0, 1400], [W, 1400]], 6);
  for (let i = 0; i < 6; i++) { const x = ((i * 260 - t * 700) % 1560 + 1560) % 1560 - 200; P(R(x, 1640, 120, 18, 6), '#e8e4dc', 0); }
  for (let i = 0; i < 3; i++) { const x = ((i * 520 - t * 380) % 1560 + 1560) % 1560 - 200; line([[x, 1400], [x, 700]], 14, '#1a1a22'); P(E(x + 40, 700, 40, 16), '#1a1a22', 0); }
}
function alarm(t) {
  g.fillStyle = '#0e1430'; g.fillRect(0, 0, W, H); P(R(0, 1250, W, 670), '#3a2a24', 0); P(R(200, 1100, 680, 160, 16), '#6a4a34', 7);
  const sh = Math.sin(t * 70) * 7; g.save(); g.translate(sh, 0); P(R(330, 820, 420, 280, 40), '#16161c', 8); g.save(); g.font = '900 150px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff2a2a'; g.shadowBlur = 40; g.fillStyle = '#ff3b2b'; g.fillText('05:00', 540, 965); g.restore();
  for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) line([[540 + sx * (260 + i * 40), 860 + i * 40], [540 + sx * (320 + i * 40), 820 + i * 40]], 9, '#ffd23a'); g.restore();
}
function pressWall(t) {
  g.fillStyle = '#14244a'; g.fillRect(0, 0, W, H); g.font = '900 46px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let r = 0; r < 14; r++) for (let c = 0; c < 5; c++) { g.fillStyle = (r + c) % 2 ? 'rgba(255,255,255,.10)' : 'rgba(200,40,40,.22)'; g.fillText((r + c) % 2 ? 'UFC' : 'БОЙ ВЕЧЕРА', 110 + c * 220 + (r % 2) * 110, 80 + r * 110); }
}
function flashes(t, n = 6) { for (let i = 0; i < n; i++) { const p = (t * 1.7 + hash(i * 7) * 9) % 1.3; if (p < .08) glowAt(hash(i * 3) * W, 1500 + hash(i * 11) * 380, 260, 'rgba(255,255,255,.9)', 1 - p / .08); } }
function mic(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); line([[0, 0], [0, 160]], 16, INK); line([[0, 0], [0, 160]], 9, '#4a4a52'); P(E(0, -10, 32, 40), '#2a2a30', 6); g.restore(); }
function bouncer(x, yf, s) { scout(x, yf, s, { coat: '#0c0c10', tie: '#0c0c10', hair: '#1a1a1a', bald: true, glasses: true, mouth: 'flat' }); }
const RANK2 = ['ДЖЕКСОН', 'РЕЙ', 'БАРС', 'ЛИС', 'ОРЁЛ'];
function rankBoard2(t, u) {
  g.fillStyle = '#0a0c16'; g.fillRect(0, 0, W, H); glowAt(540, 300, 800, 'rgba(200,40,40,.25)');
  textC('РЕЙТИНГ UFC', 540, 300, 78, '#fff', 900); textC('ЛЁГКИЙ ВЕС', 540, 390, 44, '#ffd23a', 900);
  const top = 560, rh = 110, r = lerp(5.6, 4, ss(seg(u, .12, .45)));
  const row = (pos, name, fill) => { const y = top + pos * rh; P(R(150, y - 44, 800, 90, 20), fill, 5); textC(name, 560, y + 2, 50, '#fff', 900); };
  for (let i = 0; i < 5; i++) textC(String(11 + i), 95, top + i * rh + 2, 48, 'rgba(255,255,255,.6)', 900);
  RANK2.forEach((n, i) => { const pos = i + clamp(i + 1 - r, 0, 1); g.save(); g.globalAlpha = clamp(4.9 - pos + 1, 0, 1) * (pos > 4.5 ? clamp(5.3 - pos, 0, 1) * 1.25 : 1); row(pos, n, '#1c2034'); g.restore(); });
  const y = top + r * rh; g.save(); g.shadowColor = '#ffd23a'; g.shadowBlur = 30; P(R(140, y - 50, 820, 100, 22), '#b8322a', 7); g.restore(); textC('ТЫ', 560, y + 2, 58, '#fff', 900);
}
function usaHalf(t) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0c1a4a'); gr.addColorStop(1, '#3a1430'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) textC('★', hash(i) * 540, 200 + hash(i * 3) * 700, 30 + hash(i * 7) * 30, 'rgba(255,255,255,.6)', 900);
  for (let i = 0; i < 6; i++) { const h = 300 + hash(i * 9) * 500; P(R(i * 95, 1500 - h, 90, h), '#160c2a', 0); for (let yy = 1520 - h; yy < 1480; yy += 46) P(R(i * 95 + 20, yy, 50, 16), hash(i + yy) > .5 ? '#ffd860' : '#3a2a4a', 0); }
  g.fillStyle = '#100818'; g.fillRect(0, 1500, W, 420); }
function stamp(txt, x, y, rot, t0, t, size = 58) {   // a red stamp that slams in
  if (t < t0) return; const k = eo(seg(t, t0, t0 + .18)); g.save(); g.translate(x, y); g.rotate(rot); g.scale(1.5 - .5 * k, 1.5 - .5 * k); g.globalAlpha = k;
  g.font = `900 ${size}px Rubik`; const w = g.measureText(txt).width + 60, hh = size + 36; P(R(-w / 2, -hh / 2, w, hh, 6), '#d8202a', 0); P(R(-w / 2 + 8, -hh / 2 + 8, w - 16, hh - 16, 4), null, 4, 'rgba(255,255,255,.85)');
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(txt, 0, 4); g.restore(); }
function headline(txt, a, y = 330, col = '#fff') { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = '900 64px Rubik'; g.letterSpacing = '14px'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineJoin = 'round'; g.lineWidth = 10; g.strokeStyle = 'rgba(0,0,0,.85)'; g.strokeText(txt, 547, y); g.fillStyle = col; g.fillText(txt, 547, y); g.letterSpacing = '0px';
  const w = Math.min(760, g.measureText(txt).width * .6); P(R(540 - w / 2 * a, y + 52, w * a, 7, 3), '#ffc83a', 0); g.restore(); }
function quote(lines, by, t, t0) {   // a documentary quote: big white lines between yellow quote marks, the attribution under them
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; const k0 = ss(seg(t, t0, t0 + .25)); if (k0 <= 0) { g.restore(); return; }
  g.globalAlpha = k0; P(R(60, 300, 960, 420, 30), 'rgba(6,6,12,.72)', 0); g.font = '900 150px Rubik'; g.fillStyle = '#ffc83a'; g.fillText('«', 120, 360); g.fillText('»', 960, 650);
  lines.forEach((ln, i) => { const k = ss(seg(t, t0 + .1 + i * .45, t0 + .35 + i * .45)); if (k <= 0) return; g.globalAlpha = k; g.font = '900 70px Rubik'; g.lineWidth = 12; g.strokeStyle = '#000';
    g.strokeText(ln, 540, 440 + i * 110 + 20 * (1 - k)); g.fillStyle = '#fff'; g.fillText(ln, 540, 440 + i * 110 + 20 * (1 - k)); });
  const kb = ss(seg(t, t0 + 1.1, t0 + 1.35)); if (kb > 0) { g.globalAlpha = kb; g.font = '700 40px Rubik'; g.letterSpacing = '6px'; g.fillStyle = '#ffc83a'; g.fillText(by, 547, 670); g.letterSpacing = '0px'; }
  g.restore(); }
function noScreen(t, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = '#08080c'; g.fillRect(0, 0, W, H);
  for (const [y, r] of [[330, -.12], [1560, .1]]) { g.save(); g.translate(540, y); g.rotate(r); P(R(-800, -45, 1600, 90, 0), '#ffc83a', 0); for (let i = -20; i < 20; i++) P(L([[i * 80, -45], [i * 80 + 40, -45], [i * 80 - 10, 45], [i * 80 - 50, 45]]), '#111', 0); g.restore(); }
  g.font = '900 320px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#ff2a3a'; g.shadowBlur = 60; g.fillStyle = Math.sin(t * 40) > -.7 ? '#ff4a5a' : '#8a2a32'; g.fillText('НО', 540, 960); g.restore(); }
