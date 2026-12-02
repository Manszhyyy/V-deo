
const WT = (id, i) => VO.find(v => v.id === id).t + (WORDS[id]?.[i]?.[1] ?? 0);
const VEND = id => VO.find(v => v.id === id).t + (DURS[id] ?? 2);
const talkM = (t, on) => on && Math.sin(t * 19) > -.1 ? 'o' : 'flat';
const GLOVE = '#d8322a', SHORTS = '#1e2a4a';
// ---------------------------------------------------------------- fighters: bare torso, shorts, gloves; punch = which glove comes at the camera
function fighter(x, yf, s, o = {}) {
  // body types: big (champion), stocky (short and wide), tall (lean); dir = facing ±1 (punches go sideways), else front (punches come at the camera)
  const sk = o.skin || SKIN, bw = o.big ? 1.45 : o.stocky ? 1.42 : o.tall ? .95 : 1, bh = o.big ? 1.1 : o.stocky ? .94 : o.tall ? 1.12 : 1;
  const ph = o.walk, bob = ph != null ? Math.abs(Math.sin(ph)) * 8 : 0, pu = o.punch || 0, side = o.side || 1, dir = o.dir || 0;
  const gp = sx => { const k = sx === side ? pu : 0;
    if (dir) { const lead = sx === dir;
      if (k > 0 && o.style === 'hook') return [lerp(sx * 70 + dir * 40, dir * (170 + 230 * k), k), -470 - 150 * Math.sin(Math.PI * Math.min(1, k * 1.2)) + 40 * k, 1];
      if (k > 0 && o.style === 'upper') return [lerp(sx * 60 + dir * 30, dir * 190, k), lerp(-280, -620, k), 1];
      return [lerp(sx * 70 + dir * 40, dir * (200 + 280 * k), lead ? k : k * .7), lerp(-470, -500, k), 1]; }
    if (o.micHand === sx) return [sx * 30, -330, 1];
    if (o.raise === sx) return [sx * 175, -700, 1];
    if (o.guard === false) return [sx * 120, -230, 1];
    return [lerp(sx * 92, sx * 18, k), lerp(-462, -500, k), 1 + k * 1.7]; };
  const T = () => { g.translate(x, yf - bob * s); g.scale(s * bw, s * bh); };
  g.save(); T();
  for (const sx of [-1, 1]) { const kn = o.knee && sx === (dir || 1) ? o.knee : 0; if (kn) { g.save(); g.translate(sx * 48, -230); g.rotate(-(dir || 1) * 1.7 * kn); P(R(-32, 0, 64, 125, 28), sk, 6); g.translate(0, 115); g.rotate((dir || 1) * 1.9 * kn); P(R(-30, 0, 60, 115, 26), sk, 6); P(E(0, 112, 38, 17), '#1a1a1e', 6); g.restore(); continue; }
    const kk = o.kick && sx === (dir || 1) ? o.kick : 0; if (kk) { g.save(); g.translate(sx * 48, -230); g.rotate(-(dir || 1) * 2.45 * kk); const LL = 225 * (1 + .55 * kk); P(R(-32, 0, 64, LL, 28), sk, 6); P(E(0, LL - 7, 40, 18), '#1a1a1e', 6); g.restore(); } else { P(R(sx * 48 - 32, -230, 64, 225, 28), sk, 6); P(E(sx * 48, -12, 40, 18), '#1a1a1e', 6); } }
  P(L([[-118, -170], [-122, -270], [122, -270], [118, -170], [96, -150], [-96, -150]]), o.shorts || SHORTS); line([[-118, -250], [118, -250]], 6, o.belt || '#e8e4dc');
  P(L([[-96, -260], [-128, -400], [-96, -450], [96, -450], [128, -400], [96, -260]]), sk);
  if (!o.back) { line([[-50, -390], [0, -372, 50, -390]], 4); line([[0, -360], [0, -280]], 3); line([[-36, -330], [36, -330]], 3); line([[-34, -296], [34, -296]], 3); }
  if (o.big) { P(E(-112, -420, 40, 34), sk, 6); P(E(112, -420, 40, 34), sk, 6); }
  if (o.stocky && !o.back) P(E(0, -300, 92, 70), sk, 5);
  if (o.shark) P(L([[-30, -300], [10, -390], [30, -300]]), '#2a3a5a', 5);
  if (o.tattoo) { P(L([[-100, -420], [-70, -380], [-110, -350]]), null, 6, '#2a2a4a'); P(E(80, -390, 22, 22), null, 5, '#2a2a4a'); }
  if (o.champ) { const cw = Math.min(1, o.champ); g.save(); g.scale(cw, 1); P(R(-128, -286, 256, 56, 14), '#1a1416', 6); for (const sx of [-1, 1]) P(R(sx * 94 - 18, -277, 36, 38, 8), '#e0b030', 4); if (!o.back) { glowAt(0, -258, 90, 'rgba(255,210,80,.35)', .8); P(E(0, -258, 60, 48), '#e8b830', 6); P(E(0, -258, 43, 34), '#f6d870', 4); textC('★', 0, -255, 50, '#b8322a', 900); } g.restore(); }   // the champion's belt worn on the waist
  for (const sx of [-1, 1]) { const [gx, gy] = gp(sx); line([[sx * 118, -420], [sx * 130, -330, gx, gy + 30]], 64, INK); line([[sx * 118, -420], [sx * 130, -330, gx, gy + 30]], 50, sk); if (o.ink) for (let q = .25; q < .9; q += .16) { const ax = lerp(sx * 122, gx, q), ay = lerp(-400, gy + 30, q); P(E(ax, ay, 12, 9), null, 5, '#2a2a4a'); line([[ax - 14, ay + 14], [ax + 14, ay + 18]], 4, '#2a2a4a'); } }
  g.restore();
  if (o.back) { g.save(); g.translate(x, yf - (520 * bh + bob) * s); g.scale(s, s); P(E(-99, 14, 17, 24), sk, 6); P(E(99, 14, 17, 24), sk, 6); P(E(0, 0, 102, 106), o.hair || KIDHAIR); g.restore(); }
  else { head(x, yf - (520 * bh + bob) * s, s, o); if (o.blood) bloodNose(x + (o.turn || 0) * 44 * s, yf - (520 * bh + bob) * s, s, o.blood, 0); if (o.bruise) bruiseAt(x, yf - (520 * bh + bob) * s, s, o.turn || 0, o.bruise); }
  g.save(); T(); const order = dir ? [-dir, dir] : (side > 0 ? [-1, 1] : [1, -1]);
  for (const sx of order) { const [gx, gy, gs] = gp(sx), k = sx === side ? pu : 0;
    if (dir && k > .12) { const a = Math.atan2(gy - (-420), gx - sx * 118); g.save(); g.translate(gx, gy); g.rotate(a);    // a punch: the fist points along the arm, at the opponent
      P(E(0, 0, 64, 48), o.glove || GLOVE, 6); P(E(10, -30, 22, 14, .3), o.glove || GLOVE, 5); line([[-42, -40], [-42, 40]], 7, '#f4f0e6'); line([[-50, -42], [-50, 42]], 5, INK); g.restore(); }
    else { P(E(gx, gy, 50 * gs, 56 * gs), o.glove || GLOVE, 6); line([[gx - 26 * gs, gy + 34 * gs], [gx + 26 * gs, gy + 34 * gs]], 6, '#f4f0e6'); } }
  g.restore();
}
// ---------------------------------------------------------------- places
function basement(t) {
  g.fillStyle = '#5a2e26'; g.fillRect(0, 0, W, H); for (let y = 0; y < 1500; y += 60) for (let x = (y / 60) % 2 ? -60 : 0; x < W; x += 120) P(R(x + 4, y + 4, 112, 52, 4), '#6e3a2e', 2, 'rgba(0,0,0,.35)');
  g.fillStyle = '#4a4a4c'; g.fillRect(0, 1500, W, 420); line([[0, 1500], [W, 1500]], 7);
  P(R(0, 60, W, 46, 0), '#7a7e86', 6); for (let i = 0; i < 4; i++) { const k = ((t * .6 + i / 4) % 1); P(E(260 + i * 210, 112 + k * 1380, 6, 10), 'rgba(160,200,255,.8)', 0); }
  g.font = '900 54px Rubik'; g.fillStyle = 'rgba(240,230,210,.8)'; g.textAlign = 'center'; g.fillText('БОИ ПО ПЯТНИЦАМ', 540, 520);
  const a = Math.sin(t * 1.3) * .18; g.save(); g.translate(540, 106); g.rotate(a); line([[0, 0], [0, 160]], 5); P(E(0, 190, 26, 36), '#fff4c8', 5); glowAt(0, 190, 600, 'rgba(255,230,160,.45)'); g.restore();
  beam([[540 + Math.sin(a) * 190 - 20, 230], [540 + Math.sin(a) * 190 + 20, 230], [540 + a * 900 + 420, 1600], [540 + a * 900 - 420, 1600]], '#fff0c0', .09);
}
function bag(t, x, y, hit) { const a = Math.sin(t * 3) * .05 + hit * .25; g.save(); g.translate(x, y); g.rotate(a); line([[0, -700], [0, -420]], 6); P(R(-110, -430, 220, 620, 70), '#2a2a30', 7); line([[-110, -300], [110, -300]], 5, '#8a2a22'); line([[-110, 80], [110, 80]], 5, '#8a2a22'); g.restore(); }
function arena(t, o = {}) {
  g.fillStyle = '#07080e'; g.fillRect(0, 0, W, H);
  for (let r = 0; r < 6; r++) for (let i = 0; i < 18; i++) { const x = i * 64 + (r % 2) * 32 - 20, y = 560 + r * 70; P(E(x, y, 26, 30), `rgba(${30 + r * 6},${30 + r * 6},${46 + r * 6},1)`, 0); P(R(x - 30, y + 20, 60, 50, 20), `rgba(${30 + r * 6},${30 + r * 6},${46 + r * 6},1)`, 0); if (hash(i * 9 + r) > .8 && Math.sin(t * 9 + i) > .6) P(E(x, y - 10, 5, 5), '#fff', 0); }
  const oc = [], cx = 540, cy = 1380; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + Math.PI / 8; oc.push([cx + Math.cos(a) * 520, cy + Math.sin(a) * 260]); }
  P(L(oc), '#d8d8dc', 0); P(E(cx, cy, 200, 100), 'rgba(200,40,40,.25)', 0); line([...oc, oc[0]], 7);
  for (const [px, py] of oc) { line([[px, py], [px, py - 300]], 8, '#1a1a1e'); }
  g.save(); g.strokeStyle = 'rgba(40,40,46,.6)'; g.lineWidth = 2; for (let k = 0; k < 8; k++) { const [a1, b1] = oc[k], [a2, b2] = oc[(k + 1) % 8]; for (let j = 0; j < 9; j++) { g.beginPath(); g.moveTo(a1, b1 - j * 33); g.lineTo(a2, b2 - j * 33); g.stroke(); } } g.restore();
  for (const [x, ph] of [[200, 0], [540, 2], [880, 4]]) { const sw = Math.sin(t * 1.1 + ph) * 160; beam([[x - 20, 0], [x + 20, 0], [cx + sw + 160, cy], [cx + sw - 160, cy]], '#dce6ff', .14); P(E(x, 30, 40, 22), '#f4f6ff', 4); }
  o.people && o.people();
  if (o.screen) { P(R(190, 140, 700, 300, 10), '#0c0e18', 8); o.screen(); }
}
function posterChamp(t, k) {
  g.fillStyle = '#100a0a'; g.fillRect(0, 0, W, H); glowAt(540, 900, 900, 'rgba(255,60,40,.45)');
  fighter(540, 1900, 1.55, { big: true, bald: true, beard: '#3a2a20', tattoo: true, skin: '#d8a888', brow: -.9, look: [0, .2], mouth: 'flat', pupil: .7 });
  g.save(); g.globalAlpha = k; g.font = '900 210px Rubik'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 22; g.strokeStyle = '#000'; g.strokeText('МОЛОТ', 540, 420); g.fillStyle = '#ff3b2b'; g.fillText('МОЛОТ', 540, 420);
  g.font = '900 60px Rubik'; g.lineWidth = 12; g.strokeText('ЧЕМПИОН · 21–0', 540, 540); g.fillStyle = '#fff'; g.fillText('ЧЕМПИОН · 21–0', 540, 540); g.restore();
}
// ---------------------------------------------------------------- people of episode 1
const BULL = { tall: true, skin: '#f2b8a0', bald: true, beard: '#d88a4a', square: true, mean: true, pupil: .8, shorts: '#3a7a3a', glove: '#2a5ad8', brow: .1 };
const ME = { mole: true }, AKULA = { tall: true, skin: '#a86a48', mohawk: '#141418', mean: true, scar: true, shorts: '#b8322a', shark: true, pupil: .7 };
const BUM = { skin: '#e8c0a0', hair: '#2a1a14', shorts: '#5a3a8a', glove: '#2a5ad8', mean: true, brow: -.3 };
function scout(x, yf, s, o = {}) {
  g.save(); g.translate(x, yf); g.scale(s, s);
  for (const sx of [-1, 1]) { P(R(sx * 42 - 28, -230, 56, 222, 20), '#22242c', 6); P(E(sx * 44, -12, 40, 16), '#0c0c0e', 6); }
  P(L([[-120, -150], [-118, -400], [-80, -450], [80, -450], [118, -400], [120, -150]]), o.coat || '#6a5a48'); P(L([[-40, -450], [0, -330], [40, -450]]), '#f4f0e6', 5); line([[0, -440], [0, -330]], 8, o.tie || '#8a1a1a');
  line([[-40, -450], [-20, -200]], 5); line([[40, -450], [20, -200]], 5);
  for (const sx of [-1, 1]) { P(R(sx * 120 - 26, -430, 52, 210, 24), o.coat || '#6a5a48', 6); P(E(sx * 120, -212, 22, 22), SKIN, 5); }
  g.restore(); head(x, yf - 520 * s, s, { hair: o.hair || '#9a9a9a', bald: o.bald, glasses: o.glasses !== false, mouth: o.mouth || 'smile', look: o.look || [0, 0], blink: o.blink || 0, brow: .1, open: .5 });
}
function vegas(t) {
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#120a2a'); gr.addColorStop(1, '#3a1a4a'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) P(E(hash(i) * W, hash(i * 3) * 700, 3, 3), 'rgba(255,255,255,.7)', 0);
  const B = [[0, 900, 160], [150, 700, 140], [280, 520, 120], [390, 760, 150], [530, 420, 130], [650, 640, 160], [800, 560, 120], [910, 820, 170]];
  for (const [x, y, w] of B) { P(R(x, y, w, 1400 - y), '#1c1430', 5); for (let yy = y + 30; yy < 1380; yy += 50) for (let xx = x + 16; xx < x + w - 16; xx += 30) if (hash(xx * 7 + yy) > .45) P(R(xx, yy, 12, 20), Math.sin(t * 3 + xx) > .8 ? '#fff6c0' : '#e8c060', 0); }
  const neon = [['#ff3ab0', 300, 470, 'CASINO'], ['#3ae0ff', 720, 380, 'VEGAS'], ['#ffd23a', 520, 1000, '★★★']];
  for (const [c, x, y, txt] of neon) { const on = Math.sin(t * 6 + x) > -.6; g.save(); g.font = '900 64px Rubik'; g.textAlign = 'center'; g.shadowColor = c; g.shadowBlur = on ? 40 : 0; g.fillStyle = on ? c : '#4a3a5a'; g.fillText(txt, x, y); g.restore(); }
  g.fillStyle = '#0c0a14'; g.fillRect(0, 1400, W, 520); for (let i = 0; i < 12; i++) { const k = (t * .4 + i / 12) % 1; P(E(lerp(-100, 1180, k), 1560 + (i % 3) * 60, 18, 8), i % 2 ? '#fff6c0' : '#ff4a3a', 0); }
}
function tally(t, n) { for (let i = 0; i < n; i++) { const grp = Math.floor(i / 5), k = i % 5, x = 160 + grp * 300 + k * 40, y = 640; if (k === 4) line([[x - 170, y + 120], [x - 10, y - 10]], 10, '#f4f0e6'); else line([[x, y - 20], [x + 6, y + 140]], 10, '#f4f0e6'); } }
// ---------------------------------------------------------------- inside the cage
function cage(t, people, o = {}) {
  g.fillStyle = '#07080e'; g.fillRect(0, 0, W, H);
  for (let r = 0; r < 7; r++) for (let i = 0; i < 18; i++) { const x = i * 64 + (r % 2) * 32 - 20, y = 360 + r * 66; P(E(x, y, 24, 28), `rgba(${30 + r * 6},${30 + r * 6},${46 + r * 6},1)`, 0); if (hash(i * 9 + r) > .82 && Math.sin(t * 9 + i) > .6) P(E(x, y - 8, 5, 5), '#fff', 0); }
  for (const [x, ph] of [[200, 0], [540, 2], [880, 4]]) { const sw = Math.sin(t * 1.1 + ph) * 120; beam([[x - 20, 0], [x + 20, 0], [540 + sw + 220, 1500], [540 + sw - 220, 1500]], '#dce6ff', .12); }
  P(R(0, 820, W, 380), 'rgba(20,20,26,.35)', 0); g.save(); g.strokeStyle = 'rgba(160,165,175,.45)'; g.lineWidth = 2; for (let x = -400; x < W + 400; x += 34) { g.beginPath(); g.moveTo(x, 820); g.lineTo(x + 380, 1200); g.stroke(); g.beginPath(); g.moveTo(x + 380, 820); g.lineTo(x, 1200); g.stroke(); } g.restore();
  for (const x of [60, 380, 700, 1020]) P(R(x - 14, 800, 28, 420), '#1a1a20', 5); P(R(0, 1190, W, 30), '#1a1a20', 5); P(R(0, 790, W, 22), '#1a1a20', 5);
  P(L([[0, 1220], [W, 1220], [W, H], [0, H]]), '#e4e4e8', 0); P(E(540, 1600, 300, 110), null, 10, 'rgba(200,40,40,.35)'); textC('★', 540, 1600, 90, 'rgba(200,40,40,.35)', 900);
  people && people();
  g.save(); g.strokeStyle = 'rgba(20,20,26,.28)'; g.lineWidth = 4; for (let x = -1200; x < W + 1200; x += 70) { g.beginPath(); g.moveTo(x, 1300); g.lineTo(x + 640, H); g.stroke(); g.beginPath(); g.moveTo(x + 640, 1300); g.lineTo(x, H); g.stroke(); } g.restore();
  if (!o.noBar) { P(R(-10, 1280, W + 20, 34), '#14141a', 5); P(R(-20, 1180, 70, 760), '#14141a', 5); P(R(W - 50, 1180, 70, 760), '#14141a', 5); }
}
function stars(t, x, y, r, n) { for (let i = 0; i < n; i++) { const a = t * 2.5 + i / n * TAU; textC('★', x + Math.cos(a) * r, y + Math.sin(a) * r * .35, 70, '#ffd23a', 900); } }
// the exchange: you land three, he walks through them and answers once; then you again
function fightPose(dt) {
  const beats = [[.3, 'me', -1], [1.0, 'me', 1], [1.7, 'me', -1], [2.4, 'him', 1], [3.0, 'me', 1]]; let me = 0, him = 0, meSide = 1, himSide = 1, meHit = 0, himHit = 0, shake = 0;
  for (const [at, who, side] of beats) { const k = dt - at; if (k > 0 && k < .4) { const v = Math.sin(k / .4 * Math.PI), h = k > .15 ? Math.sin((k - .15) / .25 * Math.PI) : 0;
    if (who === 'me') { me = v; meSide = side; himHit = Math.max(himHit, h); } else { him = v; himSide = side; meHit = Math.max(meHit, h); } if (v > .85) shake = 1; } }
  return { me: { punch: me, side: meSide }, him: { punch: him, side: himSide }, meHit, himHit, shake, himX: lerp(800, 730, clamp(dt / 3.5, 0, 1)), meX: lerp(300, 340, clamp(dt / 3.5, 0, 1)) };
}
const BLOOD = '#c0141c';
function bruiseAt(hx, hy, s, turn, a) {   // a black eye and a taped cut over the brow
  const ex = hx + (38 * (1 - .2 * Math.abs(turn)) + turn * 32) * s, ey = hy - 6 * s; g.save(); g.globalAlpha = a;
  P(E(ex, ey, 50 * s, 46 * s), null, 14 * s, 'rgba(110,40,120,.55)'); P(E(ex + 4 * s, ey + 30 * s, 30 * s, 10 * s), 'rgba(110,40,120,.35)', 0);
  line([[ex - 34 * s, ey - 62 * s], [ex + 14 * s, ey - 50 * s]], 6 * s, BLOOD); line([[ex - 20 * s, ey - 72 * s], [ex - 6 * s, ey - 42 * s]], 9 * s, 'rgba(244,240,230,.9)'); line([[ex + 2 * s, ey - 70 * s], [ex + 12 * s, ey - 44 * s]], 9 * s, 'rgba(244,240,230,.9)');
  g.restore(); }
function bloodNose(x, hy, s, a, t) {   // a cartoon nosebleed: a trickle from the nose to the chin, a drop at the end
  const y0 = hy + 34 * s, L = (18 + 46 * a) * s; g.save(); g.lineCap = 'round';
  for (const dx of [-7, 7]) { g.strokeStyle = BLOOD; g.lineWidth = 7 * s; g.beginPath(); g.moveTo(x + dx * s, y0); g.quadraticCurveTo(x + dx * s * 1.4, y0 + L * .6, x + dx * s * 1.1, y0 + L); g.stroke(); }
  P(E(x + 8 * s, y0 + L + 6 * s, 7 * s, 9 * s), BLOOD, 0); g.restore();
}
function splash(cx, cy, k, n = 9) {   // drops flying out from the face after a hard hit (k: seconds since the impact)
  if (k <= 0 || k > 1.2) return; for (let i = 0; i < n; i++) { const a = -.9 + hash(i * 13) * 1.3, v = 420 + hash(i * 7) * 520, r = 6 + hash(i * 3) * 9;
    const x = cx + Math.cos(a) * v * k, y = cy + Math.sin(a) * v * k + 900 * k * k; if (y < 1880) P(E(x, y, r, r * 1.2), BLOOD, 0); }
}
function puddle(spots, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; for (const [x, y, r] of spots) P(E(x, y, r * 1.6, r * .55), '#9a1016', 0); g.restore(); }
function duo(t, p, opp = BULL) {
  const yf = 1860, bobA = Math.sin(t * 6) * 6, bobB = Math.sin(t * 6 + 1.5) * 6, fall = p.fall || 0;
  g.save(); g.translate(p.himX, yf); g.rotate(.12 * (p.himHit || 0) + fall * 1.0); g.translate(-p.himX, -yf);
  fighter(p.himX + fall * 60, yf + bobB * (1 - fall), 1.12, { ...opp, dir: -1, punch: p.him.punch, side: p.him.side === 1 ? -1 : 1, turn: -.7, look: [-.8, 0], mouth: fall > .3 ? 'o' : opp.mouth || 'smile', closed: fall > .3, blood: p.himBlood || 0 }); g.restore();
  const st = p.stun ? 1 : 0, sway = st ? Math.sin(t * 2.4) * .1 : 0; g.save(); g.translate(p.meX, yf); g.rotate(-.18 * (p.meHit || 0) + sway); g.translate(-p.meX, -yf);
  fighter(p.meX, yf + bobA - (p.me.jump || 0) * 160, 1.12, { ...ME, dir: 1, punch: p.me.punch, side: p.me.side, kick: p.me.kick || 0, knee: p.me.knee || 0, style: p.me.style, turn: .7, look: [.8, 0], brow: st ? .8 : -.4, mouth: st ? 'o' : 'flat', closed: st && Math.sin(t * 3) > .6, pupil: st ? .45 : 1, blood: p.meBlood || 0, bruise: p.meBruise || 0 }); g.restore();
  if (st) stars(t, p.meX, yf - 640, 120, 5);
}
// the basement ring: people all round, arms up
function crowdRow(t, y, n, sc, col, arms) { for (let i = 0; i < n; i++) { const x = (i + .5) * W / n + Math.sin(i * 3.1) * 20, b = Math.sin(t * 6 + i * 1.7) * 6 * sc; P(E(x, y + b, 46 * sc, 52 * sc), col, 0); P(R(x - 64 * sc, y + 40 * sc + b, 128 * sc, 260 * sc, 50 * sc), col, 0);
  if (arms && Math.sin(t * 5 + i * 2.3) > .2) { line([[x - 50 * sc, y + 60 * sc + b], [x - 80 * sc, y - 70 * sc + b]], 26 * sc, col); line([[x + 50 * sc, y + 60 * sc + b], [x + 86 * sc, y - 60 * sc + b]], 26 * sc, col); } } }
function pitRing(t, people, arms) {
  basement(t); crowdRow(t, 1180, 8, 1.0, '#2a1c1e', arms); P(L([[0, 1400], [W, 1400], [W, H], [0, H]]), '#4a4a4c', 0); P(E(540, 1700, 460, 140), 'rgba(0,0,0,.18)', 0);
  people && people(); crowdRow(t, 1960, 6, 1.5, '#120c0e', arms);
}
// ---------------------------------------------------------------- episode 2 pieces
const PRES = { coat: '#17181f', hair: '#3a3a3a', glasses: false };
function boss(x, yf, s, o = {}) { scout(x, yf, s, { ...o, coat: '#17181f', hair: '#8a8a8e', bald: true, glasses: false, tie: '#b8322a' }); const hy = yf - 520 * s; g.save(); g.translate(x, hy); g.scale(s, s); P(L([[-42, 50], [0, 38, 42, 50], [0, 60, -42, 50]]), '#6a6a6e', 5); line([[-70, 18], [-50, 24]], 4); line([[70, 18], [50, 24]], 4); line([[-20, -66], [20, -66]], 3, 'rgba(0,0,0,.35)'); g.restore(); }
function referee(x, yf, s, armUp) {
  g.save(); g.translate(x, yf); g.scale(s, s);
  for (const sx of [-1, 1]) { P(R(sx * 42 - 28, -230, 56, 222, 20), '#22242c', 6); P(E(sx * 44, -12, 40, 16), '#0c0c0e', 6); }
  P(L([[-110, -200], [-114, -400], [-80, -450], [80, -450], [114, -400], [110, -200]]), '#1a1a1e'); P(L([[-24, -450], [0, -420], [24, -450]]), '#f4f0e6', 4); P(L([[-20, -440], [20, -440], [0, -426]]), '#b8322a', 3);
  line([[-110, -430], [-130, -230]], 52, INK); line([[-110, -430], [-130, -230]], 40, '#1a1a1e'); if (!armUp) { line([[110, -430], [130, -230]], 52, INK); line([[110, -430], [130, -230]], 40, '#1a1a1e'); }
  g.restore(); head(x, yf - 520 * s, s, { hair: '#5a5a5a', bald: true, must: '#6a6a6a', mouth: 'flat', look: [0, 0] });
}
function lockers(t) {
  g.fillStyle = '#3a4656'; g.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) { P(R(20 + i * 178, 300, 170, 1000, 6), '#5a6a7e', 6); for (let k = 0; k < 4; k++) line([[60 + i * 178, 360 + k * 18], [150 + i * 178, 360 + k * 18]], 4, 'rgba(0,0,0,.35)'); P(R(150 + i * 178, 800, 12, 60, 4), '#c8c8cc', 3); }
  g.fillStyle = '#2a2e36'; g.fillRect(0, 1300, W, 620); line([[0, 1300], [W, 1300]], 7); P(R(80, 1500, 920, 50, 10), '#8a6a4a'); P(R(120, 1550, 30, 200), '#4a3a2a'); P(R(930, 1550, 30, 200), '#4a3a2a');
  P(E(540, 160, 90, 30), '#f4f6ff', 5); glowAt(540, 180, 700, 'rgba(240,244,255,.4)');
}
function contract(x, y, s, rot, k) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.globalAlpha = k; P(R(-260, -170, 520, 340, 12), '#f8f4e8', 6); textC('UFC', 0, -100, 70, '#b8322a', 900); textC('КОНТРАКТ БОЙЦА', 0, -20, 40, INK, 900); line([[-200, 80], [200, 80]], 3); textC('подпись', 140, 110, 22, '#8a8a8a', 700); g.restore(); }
// the takedown: you change levels and drive through; he goes over backwards
function shootPair(t, k, OPP = BULL) {
  const yf = 1860, hx = 730, mx = lerp(330, 600, ss(seg(k, .2, .7))), dip = ss(seg(k, .1, .45)), fall = ss(seg(k, .45, .9));
  g.save(); g.translate(hx, yf); g.rotate(fall * 1.45); g.translate(-hx, -yf); fighter(hx + fall * 120, yf, 1.12, { ...OPP, dir: -1, turn: -.7, look: [-.8, 0], mouth: fall > .3 ? 'o' : 'smile', open: .8 }); g.restore();
  g.save(); g.translate(mx, yf); g.rotate(dip * .75 + fall * .5); g.translate(-mx, -yf); fighter(mx, yf + dip * 120 + fall * 160, 1.12, { ...ME, dir: 1, punch: dip * .4, side: 1, turn: .7, look: [.8, .2], brow: -.6, mouth: 'flat' }); g.restore();
}
function backTake(x, y, s, c, t, OPP = BULL) {   // a rear-naked choke seen from the front: him in front, you behind him, your arm across his throat
  const bare = SKIN; kid(x - 120 * s, y - 70 * s, s, { ...ME, hood: bare, neck: bare, look: [.4, .3], brow: -.7, mouth: 'flat', turn: .3 });
  kid(x + 20 * s, y + 40 * s, s * 1.05, { ...OPP, bare: true, hood: c > .5 ? OPP.choke || '#f09a8a' : OPP.skin, neck: c > .5 ? OPP.choke || '#e08a7a' : OPP.skin, skin: c > .5 ? OPP.choke || '#f09a8a' : OPP.skin, closed: c > .6, mouth: 'o', open: .5 + .5 * c, brow: .9, look: [0, 0] });
  const ny = y + 150 * s; line([[x - 300 * s, ny - 40 * s], [x - 40 * s, ny + 20 * s, x + 200 * s, ny - 10 * s]], 80 * s, INK); line([[x - 300 * s, ny - 40 * s], [x - 40 * s, ny + 20 * s, x + 200 * s, ny - 10 * s]], 64 * s, SKIN);
  P(E(x + 220 * s, ny - 20 * s, 44 * s, 40 * s), GLOVE, 6); line([[x - 150 * s, y - 250 * s], [x + 60 * s, y - 90 * s]], 70 * s, INK); line([[x - 150 * s, y - 250 * s], [x + 60 * s, y - 90 * s]], 56 * s, SKIN);
}
function groundBack(t, choke) {   // on the mat: him on his side, you behind with the arm round his neck
  const y = 1700; g.save(); g.translate(600, y); g.rotate(-1.45); fighter(0, 0, 1.0, { ...BULL, dir: 1, turn: .6, mouth: choke > .4 ? 'o' : 'flat', open: .9, closed: choke > .6, skin: choke > .5 ? '#f09a8a' : BULL.skin }); g.restore();
  g.save(); g.translate(560, y + 70); g.rotate(-1.45); fighter(0, 0, 1.0, { ...ME, dir: 1, turn: .6, brow: -.7, mouth: 'flat', look: [.6, 0] }); g.restore();
  line([[420, 1250], [300 + 60 * choke, 1300]], 70, INK); line([[420, 1250], [300 + 60 * choke, 1300]], 56, SKIN);
}
