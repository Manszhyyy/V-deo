// ---------------------------------------------------------------- «Долг»: the cast (all fictional)
const HERO = { kit: 'hoodie', col: '#3a3f4a', pants: '#22242c', shoes: '#e8e8e8', face: { hair: '#1a1410', style: 'side', eye: '#2a1a12' }, skin: '#e0b08a', logo: '#c8443a' };
const AISHA = { kit: 'dress', col: '#e8789a', face: { fem: true, hair: '#1a1210', pony: true, eye: '#2a1a12' }, skin: '#ecc4a4' };
const SHAKAL = { kit: 'suit', col: '#2a221e', pants: '#1a1614', face: { hair: '#141414', style: 'buzz', scar: true, eye: '#3a2a1a', brow: 1 }, skin: '#c8966e', collar: true };
const BYK = { kit: 'shirt', col: '#3a3a30', pants: '#1e1e22', face: { bald: true, beard: true, hair: '#1a120c' }, skin: '#b8845a', big: 1.12 };
const NEMOY = { kit: 'suit', col: '#121216', face: { hair: '#0a0a0a', style: 'side' }, shades: true, skin: '#d8a888' };
// ---------------------------------------------------------------- places
function flat(t, lamp = 1) {   // the flat at night: wallpaper, a window with the city, the floor
  g.fillStyle = '#2a2630'; g.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) F(R(i * 80, 0, 4, 1380), 'rgba(255,255,255,.025)', 0);
  F(R(0, 1380, W, 540), '#3a2e26', 0); for (let i = 0; i < 9; i++) F(R(0, 1380 + i * 62, W, 3), 'rgba(0,0,0,.25)', 0);
  if (lamp) { line([[540, 0], [540, 250]], 4, '#111'); F(L([[460, 330], [620, 330], [580, 250], [500, 250]]), '#d8c090', 4); glowAt(540, 520, 700, `rgba(255,210,140,${.28 * lamp})`); } }
function cityWindow(x, y, w, h) { F(R(x, y, w, h, 6), '#0c1024', 6); for (let i = 0; i < 5; i++) { const bx = x + 10 + i * w / 5, bh = 80 + hash(i * 7) * (h - 120); F(R(bx, y + h - bh, w / 5 - 14, bh), '#161a30', 0); for (let k = 0; k < 8; k++) if (hash(i * 13 + k) > .55) F(R(bx + 8 + (k % 2) * 30, y + h - bh + 16 + Math.floor(k / 2) * 34, 16, 18), '#e8c868', 0); }
  line([[x + w / 2, y], [x + w / 2, y + h]], 8, '#3a3a44'); line([[x, y + h * .45], [x + w, y + h * .45]], 8, '#3a3a44'); }
function kitchen(t) { flat(t); cityWindow(640, 330, 340, 420); F(R(70, 420, 240, 960, 16), '#d8dce0', 5); F(R(70, 760, 240, 8), '#9aa0a8', 0); F(R(270, 560, 14, 120, 6), '#888', 2);   // the fridge with a child's drawing
  F(R(110, 470, 150, 120, 4), '#fff', 3); for (const [px, c, hh] of [[140, '#3a6ae8', 50], [180, '#e8445a', 34], [220, '#3a3a3a', 56]]) { F(E(px, 520, 12, 12), c, 2); line([[px, 532], [px, 532 + hh * .6]], 4, c); } }
function table(x, y, w) { F(R(x - w / 2, y, w, 30, 8), '#6a4a32', 5); F(R(x - w / 2 + 30, y + 30, 22, 260, 6), '#4a3424', 4); F(R(x + w / 2 - 52, y + 30, 22, 260, 6), '#4a3424', 4); }
function hallway2(t, open = 0, light = 0) {   // the front door from inside; open = 0..1, the stairwell light pours in
  flat(t, .5); F(R(300, 420, 480, 960, 6), '#1a1410', 0);   // the doorway
  if (open > 0) { g.save(); g.beginPath(); g.rect(300, 420, 480, 960); g.clip(); g.fillStyle = '#c8c0a0'; g.fillRect(300, 420, 480, 960); F(R(300, 420, 480, 120), '#a8a080', 0); for (let i = 0; i < 6; i++) F(R(300, 1000 + i * 64, 480, 6), '#9a9070', 0);
    glowAt(540, 600, 500, `rgba(255,250,210,${.6 * light})`); g.restore(); }
  const dw = 480 * (1 - .85 * open); F(R(300, 420, dw, 960, 4), '#5a3a26', 6); F(R(318, 440, dw - 36, 420, 4), '#4a3020', 3); F(R(318, 900, dw - 36, 460, 4), '#4a3020', 3);
  if (open < .5) { F(E(300 + dw - 50, 900, 16, 16), '#d8b060', 4); F(E(540, 640, 10, 10), '#888', 3); }
  F(R(780, 1100, 180, 280, 6), '#3a3a40', 5); F(R(800, 980, 140, 40, 4), '#5a5a60', 3); }   // a shoe rack
function garageExt(t) { skyG('#05060e', '#14182a'); F(R(80, 560, 920, 820, 6), '#3a3c44', 6); F(R(160, 760, 760, 620, 4), '#5a5e66', 6); for (let i = 0; i < 14; i++) line([[160, 790 + i * 42], [920, 790 + i * 42]], 3, '#3a3e46');
  F(R(260, 600, 560, 110, 10), '#1a1a22', 5); textC('АВТОСЕРВИС', 540, 657, 64, '#5a6a7a', 900); F(R(500, 1290, 80, 40, 6), '#2a2a2e', 4); F(E(540, 1290, 26, 30), null, 6, '#888');   // a padlock
  F(R(0, 1380, W, 540), '#14141a', 0); F(R(940, 520, 14, 860, 4), '#2a2a32', 3); glowAt(900, 540, 300, 'rgba(255,180,100,.25)'); for (let i = 0; i < 50; i++) F(E(hash(i) * W, 1400 + hash(i * 3) * 500, 3, 2), 'rgba(200,200,220,.2)', 0); }
function garageInt(t, day = 1) { g.fillStyle = day ? '#4a4c52' : '#1e1f24'; g.fillRect(0, 0, W, H); F(R(0, 1380, W, 540), '#3a3a3e', 0); F(E(540, 1500, 360, 40), 'rgba(0,0,0,.25)', 0);
  F(R(40, 300, 360, 420, 6), '#2a2c30', 5); for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) { const x = 70 + i * 66, y = 340 + r * 94; if ((r + i) % 3 === 0) { line([[x, y], [x, y + 60]], 7, '#b8bcc4'); F(E(x, y, 12, 12), null, 6, '#b8bcc4'); } else F(R(x - 12, y, 24, 64, 4), ['#c83a2a', '#2a6ac8', '#e8b030'][(r + i) % 3], 3); }
  F(R(700, 260, 300, 46, 6), '#2a2c30', 4); glowAt(850, 300, 600, 'rgba(255,240,200,.28)'); for (let i = 0; i < 8; i++) F(E(100 + hash(i) * 880, 1420 + hash(i * 3) * 300, 30 + hash(i) * 40, 8), 'rgba(0,0,0,.35)', 0); }
function carSide(x, y, s, hood = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.save(); g.globalAlpha = .35; F(E(0, 10, 420, 30), '#000', 0); g.restore();
  F(L([[-400, -40], [-390, -160], [-220, -180], [-130, -300], [190, -300], [290, -180], [400, -160], [410, -40]]), grad(0, -300, 0, -40, [[0, '#8a2a2a'], [1, '#4a1414']]), 7);
  F(L([[-110, -282], [180, -282], [260, -188], [-190, -188]]), '#2a3a4a', 5); line([[40, -282], [40, -188]], 6, '#3a1414');
  if (hood) { g.save(); g.translate(290, -180); g.rotate(-hood * .9); F(L([[0, 0], [118, 18], [118, 30], [0, 12]]), '#7a2424', 6); g.restore(); }
  for (const wx of [-250, 250]) { F(E(wx, -30, 78, 78), '#0c0c0c', 6); F(E(wx, -30, 36, 36), '#8a8a92', 4); } F(R(360, -150, 44, 24, 6), '#f8f0c0', 3); g.restore(); }
function mugOf(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); F(R(-50, -60, 100, 120, 10), '#f2efe8', 5); F(() => { g.arc(56, 0, 30, -1.2, 1.2); }, null, 12, '#f2efe8'); F(() => { g.arc(56, 0, 30, -1.2, 1.2); }, null, 3);
  textC('ЛУЧШИЙ', 0, -18, 20, '#c8443a', 900); textC('ПАПА', 0, 12, 26, '#c8443a', 900); g.restore(); }
function shards(x, y, k) { for (let i = 0; i < 9; i++) { const a = -Math.PI * (.1 + .8 * hash(i * 3)), v = 260 + 300 * hash(i * 7), px = x + Math.cos(a) * v * k * (hash(i) > .5 ? 1 : -1), py = y + Math.sin(a) * v * k * 1.1 + 900 * k * k;
  g.save(); g.translate(px, Math.min(py, y + 40)); g.rotate(i + k * 8); F(L([[-18, -10], [16, -14], [10, 14], [-14, 10]]), '#f2efe8', 3); g.restore(); } }
function goldGlint(x, y, t, a = 1) { const k = .6 + .4 * Math.sin(t * 9); g.save(); g.globalAlpha = a; g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(255,220,90,${.85 * k})`; for (const r of [0, Math.PI / 2]) { g.save(); g.translate(x, y); g.rotate(r + t); g.fillRect(-26 * k, -3, 52 * k, 6); g.restore(); } g.restore(); }
function nameTag(txt, x, y, a, col = '#ffd23a') { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate((1 - a) * -40, 0); F(R(x, y, 18, 70), col, 0); g.font = '900 54px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000'; g.strokeText(txt, x + 36, y + 37); g.fillStyle = '#fff'; g.fillText(txt, x + 36, y + 37); g.restore(); }
function handOf(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); F(R(-40, 0, 80, 220, 30), '#3a3f4a', 5); F(E(0, -20, 52, 46), '#e0b08a', 5); for (let i = 0; i < 4; i++) F(R(-44 + i * 24, -80, 20, 56, 10), '#e0b08a', 3); g.restore(); }
function money(n) { return Math.round(n).toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + ' ₸'; }
// the debt counter under the HUD line: «ДЕНЬ 1/7 · 0 / 10 000 000 ₸»
function counter(t, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; F(R(110, 230, 790, 86, 43), 'rgba(10,8,12,.85)', 4, '#e8443c'); g.font = '900 42px Rubik'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#ff4a4a'; g.fillText('ДЕНЬ 1/7', 150, 274);
  g.fillStyle = '#fff'; g.textAlign = 'right'; g.fillText('0 / 10 000 000 ₸', 860, 274); g.restore(); }
function hud(t) { g.save(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; for (const [x, y, dx, dy] of [[40, 150, 1, 1], [W - 40, 150, -1, 1], [40, H - 300, 1, -1], [W - 40, H - 300, -1, -1]]) { g.beginPath(); g.moveTo(x + dx * 60, y); g.lineTo(x, y); g.lineTo(x, y + dy * 60); g.stroke(); }
  g.font = '700 26px Rubik'; g.letterSpacing = '4px'; g.textBaseline = 'middle'; g.fillStyle = '#e8443c'; g.beginPath(); g.arc(78, 190, 8, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.8)'; g.textAlign = 'left'; g.fillText('ИСТОРИЯ', 98, 191); g.textAlign = 'right'; g.fillText(EP.title, W - 150, 191);
  const T1 = T.choice; g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(78, H - 330, W - 156, 5); g.fillStyle = '#e0b030'; g.fillRect(78, H - 330, (W - 156) * clamp(t / T1, 0, 1), 5); g.letterSpacing = '0px'; g.restore();
  if (t > b0('garage')) counter(t, ss(seg(t, b0('garage'), b0('garage') + .3))); }
function grade(t) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(180,176,196)'; g.fillRect(0, 0, W, H); g.restore(); vignette(.65); }
// ---------------------------------------------------------------- the choice: А honest (the garage, a wrench), Б dirty (a package from a hand in the dark)
function cardA(t, x, y, w, h) { g.fillStyle = '#4a4c52'; g.fillRect(x, y, w, h); glowAt(x + w / 2, y + 120, 360, 'rgba(255,230,170,.35)'); F(R(x, y + h * .72, w, h * .28), '#3a3a3e', 0);
  carSide(x + w * .62, y + h * .74, .55, 1); fig(x + 200, y + h * .76, .5, { ...HERO, pose: { ...POSE.stand(), na: [1.6, .6] }, t, mouth: 'grim', brow: .2 }); g.save(); g.translate(x + 330, y + h * .4); g.rotate(-.6); line([[0, 0], [0, 90]], 10, '#c8ccd4'); F(E(0, 0, 18, 18), null, 8, '#c8ccd4'); g.restore(); }
function cardB(t, x, y, w, h) { g.fillStyle = '#07080e'; g.fillRect(x, y, w, h); glowAt(x + w * .7, y + 60, 300, 'rgba(255,60,60,.25)'); F(R(x, y + h * .72, w, h * .28), '#101016', 0);
  fig(x + w - 220, y + h * .76, .5, { ...SHAKAL, dir: -1, pose: { ...POSE.stand(), na: [1.5, .2] }, t, mouth: 'smirk', brow: -.6 }); fig(x + 210, y + h * .76, .5, { ...HERO, pose: { ...POSE.stand(), na: [1.4, .2] }, t, mouth: 'grim', brow: .7, sweat: true });
  F(R(x + w / 2 - 70, y + h * .38, 140, 100, 8), '#a8804a', 5); line([[x + w / 2 - 70, y + h * .38 + 50], [x + w / 2 + 70, y + h * .38 + 50]], 6, '#6a4a2a'); line([[x + w / 2, y + h * .38], [x + w / 2, y + h * .38 + 100]], 6, '#6a4a2a'); }
function choice2(t) {
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 70px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('КАК ЗАРАБОТАЕШЬ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('КАК ЗАРАБОТАЕШЬ?', W / 2 - 70, 250); g.restore();
  const C = [['А', 'ЧЕСТНО: АВТОСЕРВИС', '#e8443c', cardA], ['Б', 'ГРЯЗНО: ПОСЫЛКА', '#2a7ae8', cardB]];
  C.forEach(([Lt, txt, col, draw], i) => { const t0 = VO10().t + [0, OPTB()][i], uu = eo(seg(t, t0, t0 + .4)); if (uu <= 0) return; const x = 80, y = 320 + i * 600, w = W - 220, h = 570;
    g.save(); g.globalAlpha = uu; g.translate(0, 40 * (1 - uu)); rr(x, y, w, h, 34); g.save(); g.clip(); draw(t, x, y, w, h); g.restore();
    rr(x, y, w, h, 34); g.lineWidth = 9; g.strokeStyle = '#000'; g.stroke(); rr(x, y + h - 130, w, 130, 0); g.save(); g.clip(); g.fillStyle = 'rgba(8,8,14,.85)'; g.fillRect(x, y + h - 130, w, 130); g.restore();
    g.beginPath(); g.arc(x + 80, y + h - 65, 46, 0, TAU); g.fillStyle = col; g.fill(); g.lineWidth = 6; g.strokeStyle = '#000'; g.stroke(); g.font = '900 60px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; const mL = g.measureText(Lt); g.fillText(Lt, x + 80, y + h - 65 + (mL.actualBoundingBoxAscent - mL.actualBoundingBoxDescent) / 2 - (mL.actualBoundingBoxAscent + mL.actualBoundingBoxDescent) / 2 + mL.actualBoundingBoxDescent);
    g.font = '900 38px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(txt, x + 150, y + h - 65); g.textAlign = 'center'; g.restore(); });
  const fk = ss(seg(t, VO10().t + (DURS.v10 ?? 4.5) + .2, VO10().t + (DURS.v10 ?? 4.5) + .7)); g.save(); g.globalAlpha = fk; g.font = '900 46px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000';
  g.strokeText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.fillStyle = '#ffd23a'; g.fillText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.restore();
}
