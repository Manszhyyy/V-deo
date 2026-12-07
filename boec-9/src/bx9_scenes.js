// ---------------------------------------------------------------- season 2, episode 1: the war begins
const SON = { skin: '#f3c6a2', hair: '#2a1a14' };
const KGL9 = '#d8322a';
// no tears: narrowed eyes, brows down, small pupils — revenge, nothing else
const COLD = { brow: -1, blink: .6, pupil: .6, mouth: 'flat' };
// a red glint in both eyes (head centre x, y, scale s; a = strength)
function revengeEyes(x, y, s, a, t, lk = [0, 0]) { if (a <= 0) return; const fl = .85 + .15 * Math.sin(t * 6); for (const sx of [-1, 1]) { const ex = x + (sx * 38 + lk[0] * 12) * s, ey = y + (-6 + lk[1] * 6) * s; glowAt(ex, ey, 42 * s, `rgba(255,30,30,${.6 * a * fl})`); g.save(); g.globalAlpha = a; P(E(ex, ey, 6 * s, 4 * s), '#ff2a2a', 0); g.restore(); } }
// rain streaks (a = strength)
function rain(t, a = 1, col = 'rgba(190,210,255,.35)') { g.save(); g.strokeStyle = col; g.lineWidth = 3; g.globalAlpha = a; for (let i = 0; i < 90; i++) { const x = (hash(i) * 1300 + t * 160) % 1300 - 110, y = (hash(i * 7) * 2200 + t * (1500 + hash(i * 3) * 600)) % 2200 - 140; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 14, y + 60); g.stroke(); } g.restore(); }
// the house from the street at night: siding, a window, the front door (open = 0…1), a porch lamp, three steps
function houseFront(t, open, lamp = 1) {
  const sky = g.createLinearGradient(0, 0, 0, 900); sky.addColorStop(0, '#060818'); sky.addColorStop(1, '#141a36'); g.fillStyle = sky; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) P(E(hash(i) * W, hash(i * 3) * 380, 2.5, 2.5), `rgba(255,255,255,${.3 + .5 * hash(i * 5)})`, 0);
  P(L([[-40, 560], [540, 260], [1120, 560]]), '#2a2030', 8); P(R(40, 540, 1000, 1000, 0), '#3a3a52', 7);
  for (let y = 580; y < 1540; y += 46) line([[40, y], [1040, y]], 3, 'rgba(0,0,0,.25)');
  P(R(110, 700, 220, 260, 8), '#0c1024', 7); line([[220, 700], [220, 960]], 6); line([[110, 830], [330, 830]], 6);
  P(R(760, 700, 220, 260, 8), '#0c1024', 7); line([[870, 700], [870, 960]], 6); line([[760, 830], [980, 830]], 6);
  // the doorway: black inside; the door swings in (gets narrower)
  P(R(390, 820, 300, 640, 6), '#05060c', 8); const dw = 300 * (1 - .78 * open); P(R(390, 820, dw, 640, 6), '#6a2a24', 7); if (dw > 60) { P(R(410, 850, dw - 40, 260, 6), null, 4, 'rgba(0,0,0,.35)'); P(E(390 + dw - 30, 1150, 12, 12), '#d8c070', 4); }
  for (let k = 0; k < 3; k++) P(R(350 - k * 26, 1460 + k * 26, 380 + k * 52, 28, 4), '#5a5a64', 5);
  P(R(0, 1540, W, 400, 0), '#1a1c26', 0); line([[0, 1540], [W, 1540]], 6);
  const fl = lamp * (Math.sin(t * 23) > .92 ? .3 : 1); line([[760, 760], [760, 800]], 6); P(E(760, 820, 26, 20), fl > .5 ? '#fff0c0' : '#6a6050', 5); glowAt(760, 840, 380, `rgba(255,225,150,${.32 * fl})`);
}
// the hallway inside: dark wall, a door frame, wooden floor, a cold moon beam from the left
// the family's living room at night (the light is off): wallpaper, a window with curtains and the moon, a shelf with books and a small trophy,
// a sofa with cushions, a floor lamp, a plant, a rug on the wooden floor and the son's toys on it (a car, blocks, a teddy bear, a ball, a little punching bag). F = floor line
function hall9(t, a = 1, F = 1300) {
  g.fillStyle = '#2e2a40'; g.fillRect(0, 0, W, F); for (let x = 0; x < W; x += 54) P(R(x, 0, 18, F, 0), 'rgba(255,255,255,.035)', 0);
  P(R(0, F - 60, W, 60, 0), '#26223a', 0); line([[0, F - 60], [W, F - 60]], 4, 'rgba(0,0,0,.35)');
  // window (right) with the night outside, the moon, curtains
  const wx = 690, wy = F - 900; P(R(wx, wy, 300, 400, 8), '#0c1430', 8); P(E(wx + 210, wy + 110, 42, 42), '#f4f0d8', 0); glowAt(wx + 210, wy + 110, 160, 'rgba(240,240,210,.25)');
  for (let i = 0; i < 8; i++) P(E(wx + 30 + hash(i) * 240, wy + 40 + hash(i * 3) * 300, 2.5, 2.5), 'rgba(255,255,255,.6)', 0); line([[wx + 150, wy], [wx + 150, wy + 400]], 8); line([[wx, wy + 200], [wx + 300, wy + 200]], 8);
  P(R(wx - 20, wy + 400, 340, 26, 6), '#d8d0c0', 6); line([[wx - 60, wy - 30], [wx + 360, wy - 30]], 8, '#6a4a2a');
  for (const [cx, d] of [[wx - 40, 1], [wx + 340, -1]]) P(L([[cx - 40, wy - 30], [cx + 40, wy - 30], [cx + 40 + d * 20, wy + 460], [cx - 40 + d * 20, wy + 460]]), '#7a2a3a', 6);
  // shelf (left) with books, a frame and a small gold trophy
  P(R(70, F - 830, 380, 22, 4), '#7a5230', 6); const bc = ['#b8322a', '#2a5ad8', '#e8c040', '#2a8a5a', '#8a5aa8', '#d87a2a'];
  for (let i = 0; i < 6; i++) P(R(90 + i * 34, F - 830 - 90 - (i % 3) * 14, 28, 90 + (i % 3) * 14, 3), bc[i], 4);
  P(L([[330, F - 830], [360, F - 900], [400, F - 900], [430, F - 830]]), '#e8b830', 5); P(E(380, F - 920, 34, 26), '#e8b830', 5); P(R(355, F - 852, 50, 22, 4), '#b88a20', 4);
  // floor
  P(R(0, F, W, H - F, 0), '#5a3a26', 0); line([[0, F], [W, F]], 6); for (let y = F + 70; y < H; y += 80) line([[0, y], [W, y]], 3, 'rgba(0,0,0,.25)'); for (let i = 0; i < 12; i++) line([[(i * 233) % W, F + 70 * (1 + i % 6)], [(i * 233) % W, F + 70 * (2 + i % 6)]], 3, 'rgba(0,0,0,.2)');
  // sofa (left), floor lamp, plant (right corner)
  P(R(40, F - 330, 600, 190, 40), '#4a5a7a', 7); P(R(20, F - 190, 640, 150, 30), '#56688c', 7); P(R(0, F - 250, 90, 230, 30), '#4a5a7a', 7); P(R(590, F - 250, 90, 230, 30), '#4a5a7a', 7);
  P(R(110, F - 300, 150, 120, 30), '#d8a050', 6); P(R(400, F - 300, 150, 120, 30), '#b8322a', 6); for (const x of [60, 620]) P(R(x - 10, F - 40, 20, 40, 4), '#2a1a10', 4);
  line([[740, F], [740, F - 520]], 8, '#2a2a30'); P(E(740, F, 50, 12), '#2a2a30', 4); P(L([[680, F - 520], [800, F - 520], [770, F - 610], [710, F - 610]]), '#e8dcc0', 6);
  P(R(940, F - 110, 100, 110, 14), '#b8643a', 6); for (let i = 0; i < 6; i++) { const an = -1.2 + i * .45; P(E(990 + Math.cos(an) * 60, F - 160 + Math.sin(an) * 50 - 30, 26, 60, an + 1.6), '#2a7a4a', 5); }
  // rug and toys
  P(E(540, F + 300, 460, 150), '#8a3a4a', 6); P(E(540, F + 300, 380, 110), null, 5, '#d8a050');
  const ty = F + 300; P(R(250, ty - 30, 120, 50, 14), '#d8322a', 5); P(R(280, ty - 64, 60, 40, 10), '#6aa8ff', 4); for (const dx of [270, 350]) P(E(dx, ty + 24, 18, 18), '#1a1a20', 4);
  for (const [bx, by, c, ch] of [[700, ty + 10, '#e8c040', 'А'], [770, ty + 10, '#2a8a5a', 'Б'], [735, ty - 56, '#2a5ad8', 'В']]) { P(R(bx - 32, by - 32, 64, 64, 6), c, 5); textC(ch, bx, by + 2, 36, '#fff', 900); }
  P(E(880, ty - 30, 46, 50), '#b88050', 5); P(E(880, ty - 100, 40, 38), '#b88050', 5); for (const sx of [-1, 1]) P(E(880 + sx * 30, ty - 130, 14, 14), '#b88050', 4); P(E(866, ty - 104, 5, 5), INK, 0); P(E(894, ty - 104, 5, 5), INK, 0);
  P(E(180, ty + 70, 40, 40), '#f4f0e6', 5); line([[150, ty + 50], [210, ty + 90]], 5, '#b8322a');
  line([[870, F - 10], [870, F - 380]], 7, '#2a2a30'); line([[870, F - 380], [930, F - 380]], 6, '#2a2a30'); P(R(900, F - 370, 64, 150, 24), '#d8322a', 6); P(E(870, F - 6, 44, 10), '#2a2a30', 4);
  beam([[wx, wy + 400], [wx + 300, wy + 400], [700, H], [100, H]], '#a8c0ff', .06 * a);
}
// small red kids' gloves lying on the floor
function smallGlove(x, y, s, rot, col = KGL9) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); P(R(-96, -30, 54, 60, 10), '#f2f2f2', 6); P(E(0, 0, 72, 56), col, 6); P(E(18, -46, 32, 20, .4), col, 5); P(E(10, -14, 30, 14, .3), 'rgba(255,255,255,.18)', 0); g.restore(); }
// the family photo in a frame: the hero, the wife, the son
function familyPhoto(x, y, s, warm = 1) { g.save(); g.translate(x, y); g.scale(s, s); P(R(-230, -170, 460, 340, 14), '#8a6a3a', 8); P(R(-200, -140, 400, 280, 6), warm ? '#e8c890' : '#6a6a7a', 4);
  head(-110, 0, .5, { ...ME, mouth: 'smile', look: [.2, 0] }); head(100, -6, .48, { mom: true, mouth: 'smile', look: [-.2, 0] }); head(0, 60, .36, { hair: SON.hair, mouth: 'smile', look: [0, 0] }); g.restore(); }
// a medic: dark-blue uniform, a cap, seen as a soft silhouette
function medic(x, yf, s, dir = 1) { g.save(); g.translate(x, yf); g.scale(s * dir, s); for (const sx of [-1, 1]) P(R(sx * 40 - 26, -220, 52, 220, 18), '#141c34', 5); P(R(-90, -470, 180, 280, 50), '#1c2a4c', 6); P(R(-70, -400, 140, 16, 4), '#c8d4f0', 0);
  P(E(0, -540, 66, 70), '#c89a7a', 6); P(R(-74, -610, 148, 50, 20), '#1c2a4c', 6); P(R(10, -580, 90, 18, 8), '#1c2a4c', 4); g.restore(); }
// a stretcher with a white sheet over it (no body shown, just the folds); w = length
function stretcher(x, y, w, a = 1) { g.save(); g.globalAlpha = a; P(R(x - w / 2, y, w, 18, 6), '#9aa0aa', 5); for (const dx of [-w / 2 + 30, w / 2 - 30]) { line([[x + dx, y + 18], [x + dx, y + 70]], 6, '#6a6e78'); P(E(x + dx, y + 78, 12, 12), '#2a2a30', 4); }
  const f = Math.min(1, w / 300); P(L([[x - w / 2 - 10, y + 6], [x - w / 2 + 10, y - 50 * f, x - w / 2 + 70 * f, y - 64 * f], [x + w / 2 - 40 * f, y - 58 * f], [x + w / 2 + 6, y - 40 * f, x + w / 2 + 12, y + 6]]), '#eef2f8', 6);
  for (let i = 1; i < 4; i++) line([[x - w / 2 + i * w / 4, y - 56 * f + i * 2], [x - w / 2 + i * w / 4 + 10, y + 4]], 3, 'rgba(120,140,170,.45)'); g.restore(); }
// an ambulance from behind: white body, a red stripe, the rear doors open, a light bar
function ambulance(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); P(R(-260, -420, 520, 400, 30), '#eceff4', 8); P(R(-260, -250, 520, 40, 0), '#c8202a', 0); line([[-260, -250], [260, -250]], 4, 'rgba(0,0,0,.2)');
  P(R(-200, -380, 400, 330, 10), '#0c1222', 6); glowAt(0, -220, 220, 'rgba(200,220,255,.25)'); P(R(-320, -390, 110, 360, 10), '#e4e8ee', 7); P(R(210, -390, 110, 360, 10), '#e4e8ee', 7);
  P(R(-140, -460, 280, 44, 12), '#1a1a22', 6); const ph = Math.sin(t * 9) > 0; P(R(-130, -452, 120, 28, 8), ph ? '#ff2a3a' : '#5a1218', 0); P(R(10, -452, 120, 28, 8), ph ? '#2a4a8a' : '#2a8aff', 0);
  for (const dx of [-190, 190]) P(E(dx, 0, 46, 46), '#1a1a20', 6); g.restore(); }
// police lights washing the scene: red and blue swaps
function sirens(t, a = 1) { const ph = Math.sin(t * 7.5) > 0; glowAt(ph ? 200 : 880, 700, 900, ph ? `rgba(255,30,50,${.28 * a})` : `rgba(40,90,255,${.32 * a})`); glowAt(ph ? 880 : 200, 900, 600, ph ? `rgba(40,90,255,${.12 * a})` : `rgba(255,30,50,${.1 * a})`); }
function policeTape(y, rot) { g.save(); g.translate(540, y); g.rotate(rot); P(R(-800, -34, 1600, 68, 0), '#f2c81a', 5); g.font = '900 34px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; for (let i = -3; i <= 3; i++) g.fillText('НЕ ПЕРЕСЕКАТЬ', i * 380, 2); g.restore(); }
// red letters written on a mirror, revealed letter by letter (k = 0…1), with thin drips
function redWords(lines, x, y, size, k, col = '#d81a24') { g.save(); g.font = `900 ${size}px Rubik`; g.textAlign = 'center'; g.textBaseline = 'middle'; const all = lines.join(''); let shown = Math.floor(all.length * k), yy = y;
  for (const ln of lines) { const n = Math.max(0, Math.min(ln.length, shown)); shown -= ln.length; if (n > 0) { const full = g.measureText(ln).width, part = ln.slice(0, n); g.textAlign = 'left'; g.shadowColor = 'rgba(255,0,20,.5)'; g.shadowBlur = 14; g.fillStyle = col; g.fillText(part, x - full / 2, yy);
      g.shadowBlur = 0; for (let i = 0; i < n; i += 3) { const px = x - full / 2 + g.measureText(ln.slice(0, i)).width + 10, dl = 14 + hash(i * 13 + yy) * 50; P(R(px, yy + size * .3, 5, dl, 2), col, 0); } } yy += size * 1.25; }
  g.restore(); }
// the detective: a long grey-brown coat, a notebook
function detective(x, yf, s, o = {}) { scout(x, yf, s, { coat: '#5e5446', tie: '#2a2a30', hair: '#3a2a1e', glasses: false, mouth: o.mouth || 'flat', look: o.look || [0, 0] }); }
// Палач's gym: a dark red wall with his name, heavy bags, a black mat
function palachGym(t) { g.fillStyle = '#2a0c10'; g.fillRect(0, 0, W, H); glowAt(540, 300, 700, 'rgba(255,60,40,.22)');
  g.save(); g.font = '900 150px Rubik'; g.textAlign = 'center'; g.fillStyle = 'rgba(0,0,0,.35)'; g.fillText('ПАЛАЧ', 540, 520); g.restore(); spaced('ЗАЛ ПАЛАЧА', 540, 360, 44, '#ff4a3a', 10);
  for (const x of [110, 970]) { line([[x, 0], [x, 640]], 6); P(R(x - 64, 640, 128, 400, 48), '#141418', 7); P(R(x - 64, 760, 128, 30, 0), '#8a1a1a', 0); }
  P(R(0, 1340, W, 580, 0), '#101014', 0); line([[0, 1340], [W, 1340]], 7); P(R(0, 1340, W, 22, 0), '#8a1a1a', 0); }
// a phone held up: the call screen of an unknown caller (accept / decline)
function callScreen(t, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); const sh = Math.sin(t * 50) * 3; g.translate(sh, 0);
  P(R(-180, -330, 360, 660, 50), '#0c0c10', 8); P(R(-160, -306, 320, 612, 36), '#1a2440', 0); glowAt(0, -60, 260, 'rgba(120,170,255,.25)');
  g.font = '700 30px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#c8d4f0'; g.fillText('Входящий вызов', 0, -230); P(E(0, -110, 64, 64), '#3a4664', 4); g.font = '900 64px Rubik'; g.fillStyle = '#fff'; g.fillText('?', 0, -106);
  g.font = '900 36px Rubik'; g.fillText('Неизвестный', 0, 10); g.font = '600 28px Rubik'; g.fillStyle = '#8a96b8'; g.fillText('05:12', 0, 56);
  const r = 1 + .08 * Math.sin(t * 8); P(E(-90, 200, 46 * r, 46 * r), '#e8443c', 5); P(E(90, 200, 46 * r, 46 * r), '#2ac85a', 5); line([[-112, 206], [-68, 194]], 9, '#fff'); line([[72, 190], [90, 210, 110, 190]], 8, '#fff');
  P(E(-196, 120, 44, 50), SKIN, 5); P(E(196, 120, 44, 50), SKIN, 5); g.restore(); }
function scene(t) {
  const s = shotAt(t), u = clamp(seg(t, b0(s), b1(s)), 0, 1), dt = t - b0(s); g.save();
  switch (s) {
    case 'door': { const op = ss(seg(t, WT('v1', 1), WT('v1', 3) + .4)), walk = ss(seg(u, 0, .45));
      g.save(); push(540, 1100, lerp(1, 1.12, u)); houseFront(t, op, 1);
      civ(lerp(980, 560, walk), 1560, .82, { bag: true, face: { look: [-.4, -.1], brow: op > .5 ? .5 : .1, mouth: 'flat' } }); g.restore();
      const k2 = eo(seg(t, b0('door') + .1, b0('door') + .5)); if (k2 > 0) { g.save(); g.globalAlpha = k2 * (1 - ss(seg(u, .55, .75))); g.translate(540, 470); g.scale(1 + .4 * (1 - k2), 1 + .4 * (1 - k2)); g.rotate(-.04); P(R(-270, -90, 540, 180, 22), '#c0141c', 9, '#fff'); textC('2 СЕЗОН', 0, 6, 104, '#fff', 900); g.restore(); }
      vignette(.55); break; }
    case 'gloves': { const tM = WT('v2', 5) - .1;   // the gloves on the dark floor; then «Утром…» a warm memory
      if (t < tM) { hall9(t, 1, 1000); shade(.2); push(540, 1300, lerp(1, 1.1, seg(t, b0('gloves'), tM)));
        glowAt(530, 1140, 420, 'rgba(160,190,255,.22)'); smallGlove(450, 1120, 1.25, -.4); smallGlove(610, 1150, 1.25, .5); P(R(530, 1190, 160, 26, 8), '#2a5ad8', 5); textC('МИША', 610, 1203, 18, '#fff', 900); }
      else { const mk = ss(seg(t, tM, tM + .4)); basement(t); g.fillStyle = `rgba(255,190,110,${.28 * mk})`; g.fillRect(0, 0, W, H); glowAt(540, 900, 800, 'rgba(255,220,150,.35)', mk);
        const pk = Math.max(0, Math.sin(dt * 7)) ** 2; fighter(700, 1560, .95, { ...ME, guard: false, turn: -.5, look: [-.7, .4], mouth: 'smile', glove: '#1a1a1e' });
        fighter(390, 1560, .5, { ...SON, shorts: '#2a5ad8', glove: KGL9, dir: 1, turn: .6, look: [.8, -.2], mouth: pk > .5 ? 'o' : 'smile', open: .5, punch: pk, side: 1 });
        g.fillStyle = `rgba(30,18,10,${.18})`; g.fillRect(0, 0, W, H); textC('УТРОМ', 540, 330, 60, 'rgba(255,230,190,.9)', 900); }
      vignette(.55); break; }
    case 'call': { hall9(t); shade(.35); familyPhoto(300, 760, .9, 1); glowAt(300, 760, 300, 'rgba(255,220,160,.12)');
      const on = t > WT('v3', 1) && t < WT('v3', 6), open = on ? .6 + .3 * Math.abs(Math.sin(t * 6)) : .2;
      kid(700, 960, 1.55, { ...ME, hood: '#3a3a46', look: [-.5, -.1], mouth: on ? 'o' : 'flat', open, brow: .7 + .2 * Math.sin(t * 3), tremble: t > WT('v3', 6) ? t : 0 });
      bubble('АНЯ?', 340, 470, ss(seg(t, WT('v3', 2), WT('v3', 2) + .2)) * (1 - ss(seg(t, WT('v3', 5), WT('v3', 5) + .3))), 1);
      bubble('МИША?', 400, 470, ss(seg(t, WT('v3', 4) + .3, WT('v3', 4) + .5)) * (1 - ss(seg(t, WT('v3', 7) - .2, WT('v3', 7)))), 1);
      vignette(.6); break; }
    case 'lights': { const blu = ss(seg(t, WT('v4', 4), WT('v4', 4) + .4)), cr = ss(seg(t, WT('v4', 8) - .2, b1('lights')));
      houseFront(t, .95, 0); g.fillStyle = 'rgba(6,8,24,.35)'; g.fillRect(0, 0, W, H); sirens(t, blu);
      medic(lerp(230, 340, cr), 1600, .6, 1); stretcher(lerp(440, 550, cr), 1300, 280, blu); medic(lerp(650, 760, cr), 1600, .6, -1);
      civ(950, 1590, .56, { face: { ...COLD, look: [-.6, .2] } }); policeTape(1500, -.04); rain(t, .6); vignette(.6); break; }
    case 'small': { g.fillStyle = '#0a0c18'; g.fillRect(0, 0, W, H); sirens(t, .7); P(R(0, 1480, W, 440, 0), '#14161e', 0); line([[0, 1480], [W, 1480]], 6);
      ambulance(540, 1480, 1.25, t); const t2 = WT('v5', 2) - .1, k1 = ss(seg(t, b0('small'), t2)), k2 = ss(seg(t, t2, b1('small')));
      if (k1 < 1) stretcher(540, lerp(1330, 1180, k1), 330, 1 - ss(seg(k1, .8, 1)));
      if (t > t2) { medic(lerp(900, 720, k2), 1480, .72, -1); stretcher(lerp(780, 600, k2), 1180, 150, 1); }
      rain(t, .7); g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(0, 0, W, H); vignette(.65); break; }
    case 'mirror': { hall9(t, .5); shade(.4); P(R(250, 380, 580, 860, 26), '#6a5a3a', 9); P(R(276, 406, 528, 808, 14), '#2a3448', 0);
      g.save(); rr(276, 406, 528, 808, 14); g.clip(); glowAt(540, 800, 500, 'rgba(160,190,255,.12)'); kid(540, 980, 1.35, { ...ME, ...COLD, hood: '#3a3a46', look: [0, -.2] }); revengeEyes(540, 980, 1.35, ss(seg(t, VEND('v6') - .6, VEND('v6'))), t); g.fillStyle = 'rgba(40,60,90,.35)'; g.fillRect(276, 406, 528, 808);
      line([[300, 430], [420, 560]], 6, 'rgba(255,255,255,.12)'); line([[330, 430], [520, 650]], 4, 'rgba(255,255,255,.08)'); g.restore();
      const k = ss(seg(t, WT('v6', 6) - .2, VEND('v6') - .2)); redWords(['ЧЕМПИОНЫ', 'НЕ УХОДЯТ.', 'ИХ УНОСЯТ.'], 540, 560, 72, k); if (k > .98) glowAt(540, 700, 520, `rgba(255,20,30,${.1 + .06 * Math.sin(t * 5)})`);
      vignette(.6); break; }
    case 'past': { g.fillStyle = '#05060c'; g.fillRect(0, 0, W, H); glowAt(540, 820, 700, 'rgba(120,150,255,.16)');
      const x0 = 250, y0 = 360, pw = 580, ph = 900; P(R(x0, y0, pw, ph, 60), '#0c0c10', 8); P(R(x0 + 24, y0 + 30, pw - 48, ph - 60, 40), '#d8dae2', 0);
      P(R(x0 + 24, y0 + 30, pw - 48, 110, 40), '#c4c8d2', 0); P(E(x0 + 90, y0 + 85, 30, 30), '#9aa0ac', 0); g.save(); g.font = '700 30px Rubik'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText('Неизвестный номер', x0 + 140, y0 + 85); g.restore();
      P(R(x0 + 50, y0 + 360, pw - 100, 190, 30), '#ffffff', 5, '#c8ccd6'); g.save(); g.font = '900 42px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#b8322a'; g.fillText('Чемпионы не уходят.', x0 + pw / 2, y0 + 422); g.fillText('Их уносят.', x0 + pw / 2, y0 + 488); g.restore();
      g.fillStyle = 'rgba(200,190,170,.18)'; g.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) line([[0, (dt * 300 + i * 337) % H], [W, (dt * 300 + i * 337) % H]], 2, 'rgba(255,255,255,.08)');
      const k = eo(seg(t, WT('v7', 5) - .1, WT('v7', 5) + .3)); if (k > 0) { g.save(); g.globalAlpha = k; g.translate(540, 300); g.rotate(-.04); P(R(-260, -60, 520, 120, 16), '#ffc83a', 7); textC('3 ГОДА НАЗАД', 0, 4, 56, INK, 900); g.restore(); }
      vignette(.6); break; }
    case 'detective': { hall9(t, .3); g.fillStyle = 'rgba(255,240,210,.08)'; g.fillRect(0, 0, W, H); sirens(t, .35);
      const talk = t > WT('v8', 3) && t < VEND('v8');
      detective(330, 1640, .95, { mouth: talkM(t, talk), look: [.6, 0] });
      civ(790, 1640, .95, { face: { ...COLD, look: [-.6, 0] } });
      const kb = ss(seg(t, WT('v8', 6), WT('v8', 6) + .25)); if (kb > 0) bubble('УЛИК НЕТ', 330, 420, kb, 1);
      vignette(.55); break; }
    case 'palach': { g.fillStyle = '#120408'; g.fillRect(0, 0, W, H); const kz = ss(seg(t, WT('v9', 5) - .15, WT('v9', 5) + .35)); glowAt(540, 900, 900, `rgba(255,30,30,${.15 + .3 * kz})`);
      for (const [x, ph] of [[300, 0], [780, 2]]) beam([[x - 20, 0], [x + 20, 0], [540 + Math.sin(t + ph) * 120 + 260, 1500], [540 + Math.sin(t + ph) * 120 - 260, 1500]], '#ffd0c8', .08);
      g.save(); push(540, 1000, lerp(1.25, 1, kz)); g.globalAlpha = .15 + .85 * kz; kid(540, 900, 2.1, { ...PALACH, hood: '#141414', look: [0, .1], mouth: 'smile', brow: -1 }); g.restore();
      if (kz > .5) spaced('ПАЛАЧ', 540, 400, 110, '#ff3a3a', 18);
      const kr = ss(seg(t, WT('v9', 13) - .1, WT('v9', 13) + .25)); if (kr > 0) stamp('РЕВАНШ?', 540, 1180, .06, WT('v9', 13) - .1, t, 60);
      vignette(.6); break; }
    case 'gym': { palachGym(t); const k = ss(seg(u, 0, .6));
      civ(lerp(-150, 270, k), 1700, .9, { face: { ...COLD, look: [.7, 0] } });
      fighter(lerp(980, 760, ss(seg(t, WT('v11', 5), WT('v11', 6) + .3))), 1720, .95, { ...PALACH, dir: -1, turn: -.5, guard: false, look: [-.7, 0], mouth: t > WT('v11', 9) ? 'smile' : 'flat', brow: -.6 });
      vignette(.55); break; }
    case 'taunt': { palachGym(t); shade(.35); push(540, 900, lerp(1, 1.06, u)); const on = t < VEND('v12');
      kid(540, 880, 2.0, { ...PALACH, hood: '#141414', look: [.2, .1], mouth: on && Math.sin(t * 17) > -.2 ? 'o' : 'smile', open: .5, brow: -.8 });
      g.save(); g.globalAlpha = .9; P(E(150, 1500, 260, 300), '#0a0a10', 0); P(E(150, 1240, 150, 160), '#0a0a10', 0); g.restore();   // your shoulder and the back of your head in the foreground
      vignette(.6); break; }
    case 'fist': { g.fillStyle = '#0c0608'; g.fillRect(0, 0, W, H); const pulse = .5 + .5 * Math.sin(t * 10), k = ss(seg(t, WT('v13', 1), WT('v13', 2) + .2));
      glowAt(540, 820, 600, `rgba(255,40,30,${.12 + .2 * k * pulse})`); g.save(); push(540, 820, lerp(1, 1.08, u)); tapedFist(540, 860, 2.4, k * pulse); g.restore();
      if (t > WT('v13', 5)) { const kk = ss(seg(t, WT('v13', 5), WT('v13', 5) + .3)); g.save(); g.globalAlpha = kk; for (const [x, y] of [[420, 640], [660, 640]]) { P(R(x - 50, y - 14, 100, 28, 6), '#b8c4d8', 4); for (const d of [-30, 0, 30]) P(E(x + d, y, 6, 6), '#5a6478', 0); } textC('ПЛАСТИНЫ', 540, 420, 52, '#ff5a4a', 900); g.restore(); }
      vignette(.6); break; }
    case 'face': { palachGym(t); shade(.45); const lean = ss(seg(t, WT('v14', 0), WT('v14', 1) + .3)), cg = ss(seg(t, WT('v14', 8) - .1, WT('v14', 8) + .4));
      if (cg > 0) { g.save(); g.globalAlpha = cg * .85; for (let r = 0; r < 16; r++) for (let i = 0; i < 18; i++) { const x = i * 64 + (r % 2) * 32 - 20, y = 120 + r * 66; P(E(x, y, 24, 28), null, 3, 'rgba(160,170,200,.5)'); } g.restore(); }
      glowAt(260, 900, 520, 'rgba(60,140,255,.25)'); glowAt(820, 900, 520, 'rgba(255,40,40,.3)');
      kid(270, 960, 1.6, { ...ME, ...COLD, hood: '#3a3a46', look: [.8, 0] }); revengeEyes(270, 960, 1.6, .7, t, [.8, 0]);
      const on = t > WT('v14', 2) && t < VEND('v14'); kid(lerp(860, 790, lean), 940, 1.65, { ...PALACH, hood: '#141414', look: [-.8, 0], mouth: talkM(t, on), open: .6, brow: -1 });
      const kb = ss(seg(t, WT('v14', 9) - .1, WT('v14', 9) + .2)); if (kb > 0) stamp('БЕЗ ПРАВИЛ', 540, 400, -.05, WT('v14', 9) - .1, t, 70);
      vignette(.6); break; }
    case 'war': { const tW = WT('v15', 5) - .05, kw = ss(seg(t, tW, tW + .35));
      g.fillStyle = '#05060e'; g.fillRect(0, 0, W, H); line([[760, 300], [760, 1500]], 12, '#1a1c24'); line([[760, 300], [640, 300]], 10, '#1a1c24'); P(E(630, 320, 40, 22), '#fff0c0', 5); beam([[600, 330], [660, 330], [880, 1500], [380, 1500]], '#ffe6b0', .12);
      P(R(0, 1500, W, 420, 0), '#0c0e16', 0); line([[0, 1500], [W, 1500]], 5, '#2a2a36'); P(E(630, 1500, 260, 26), 'rgba(255,230,170,.12)', 0);
      if (kw < 1) { civ(630, 1500, .95, { face: { ...COLD, look: [0, .2] } }); }
      if (kw > 0) { g.save(); g.globalAlpha = kw; g.fillStyle = 'rgba(80,0,0,.55)'; g.fillRect(0, 0, W, H); glowAt(540, 900, 800, 'rgba(255,20,20,.35)'); kid(540, 900, 2.0, { ...ME, ...COLD, hood: '#1a1a22', look: [0, 0] }); revengeEyes(540, 900, 2.0, 1, t); g.restore(); }
      rain(t, 1);
      const kt = ss(seg(t, WT('v15', 3) - .1, WT('v15', 3) + .3)); if (kt > 0 && kw < 1) { g.save(); g.globalAlpha = kt * (1 - kw); spaced('ЧЕМПИОН УМЕР', 540, 420, 70, '#ffffff', 8); g.restore(); }
      if (kw > 0) { const sc = 1 + 1.2 * (1 - eo(kw)); g.save(); g.translate(540, 420); g.scale(sc, sc); g.rotate(-.05); g.globalAlpha = kw; P(R(-300, -100, 600, 200, 24), '#c0141c', 10, '#ffffff'); textC('ВОЙНА', 0, 8, 130, '#ffffff', 900); g.restore(); if (t - tW < .25) { g.fillStyle = `rgba(255,255,255,${.35 * (1 - (t - tW) / .25)})`; g.fillRect(0, 0, W, H); } }
      vignette(.6); break; }
    case 'phone': { g.fillStyle = '#0a1024'; g.fillRect(0, 0, W, H); const dawn = g.createLinearGradient(0, 0, 0, 900); dawn.addColorStop(0, 'rgba(255,140,90,0)'); dawn.addColorStop(1, 'rgba(255,140,90,.18)'); g.fillStyle = dawn; g.fillRect(0, 0, W, 900);
      P(R(120, 260, 260, 170, 6), '#3a4a6a', 6); for (const bx of [185, 250, 315]) line([[bx, 262], [bx, 428]], 6, '#0a0a10'); glowAt(250, 340, 260, 'rgba(255,170,120,.22)');
      const ring = t < WT('v16', 5);
      kid(300, 1000, 1.45, { ...ME, ...COLD, hood: '#3a3a46', look: [.7, .1] });
      callScreen(ring ? t : 0, 720, 900, ring ? 1 : .92);
      if (!ring) { const kb = ss(seg(t, WT('v16', 5), WT('v16', 5) + .25)); glowAt(720, 900, 400, `rgba(80,200,120,${.2 * kb})`); }
      if (t > WT('v16', 14) - .1) stamp('ОДИН', 540, 1250, -.06, WT('v16', 14) - .1, t, 66);
      vignette(.55); break; }
    case 'choice': { g.fillStyle = '#05050a'; g.fillRect(0, 0, W, H); break; }
  }
  g.restore();
}
function cardWin(x, y, w, Y0, draw) { const sc = w / W; g.save(); g.translate(x, y); g.scale(sc, sc); g.translate(0, -Y0); draw(); g.restore(); }
function cardA(t, x, y, w, h) {   // А: the cage without rules — the hero and Палач face to face behind the chain-link
  cardWin(x, y, w, 1000, () => { cage(t, () => { glowAt(330, 1300, 420, 'rgba(60,140,255,.35)'); glowAt(760, 1300, 420, 'rgba(255,40,40,.4)');
    fighter(370, 1820, 1.0, { ...ME, ...COLD, dir: 1, turn: .6, look: [.8, 0] });
    fighter(715, 1820, 1.0, { ...PALACH, dir: -1, turn: -.6, look: [-.8, 0], mouth: 'smile', brow: -1 }); }, { noBar: true }); });
  g.save(); g.font = '900 60px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000'; g.strokeText('БЕЗ ПРАВИЛ', x + w / 2, y + 70); g.fillStyle = '#ff3a3a'; g.fillText('БЕЗ ПРАВИЛ', x + w / 2, y + 70); g.restore(); }
function cardB(t, x, y, w, h) {   // Б: a dark empty lot at night: a car's headlights, a hooded stranger under a lamp
  cardWin(x, y, w, 900, () => { g.fillStyle = '#060a18'; g.fillRect(0, 0, W, H); P(R(0, 1500, W, 420, 0), '#10141e', 0); line([[740, 700], [740, 1500]], 12, '#1a1c24'); line([[740, 700], [640, 700]], 10, '#1a1c24'); P(E(630, 720, 36, 20), '#fff0c0', 5); beam([[600, 730], [660, 730], [840, 1500], [430, 1500]], '#ffe6b0', .14);
    P(E(640, 1080, 70, 80), '#050508', 0); P(R(540, 1140, 200, 360, 60), '#050508', 0); P(L([[580, 1040], [640, 960], [700, 1040]]), '#050508', 0);
    P(R(60, 1330, 360, 150, 30), '#1a2238', 6); P(R(110, 1250, 240, 100, 24), '#1a2238', 6); for (const dx of [130, 350]) P(E(dx, 1480, 40, 40), '#0a0a10', 5); beam([[420, 1380], [420, 1440], [1100, 1600], [1100, 1150]], '#fff6d8', .16);
    civ(260, 1700, .7, { face: { look: [.8, -.2], brow: .4, mouth: 'flat' } }); });
  g.save(); g.font = '900 60px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000'; g.strokeText('СВИДЕТЕЛЬ', x + w / 2, y + 70); g.fillStyle = '#4ad0ff'; g.fillText('СВИДЕТЕЛЬ', x + w / 2, y + 70); g.restore(); }
function choice2(t) {
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 70px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('ЧТО ТЫ ВЫБЕРЕШЬ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('ЧТО ТЫ ВЫБЕРЕШЬ?', W / 2 - 70, 250); g.restore();
  const C = [['А', 'БОЙ БЕЗ ПРАВИЛ С ПАЛАЧОМ', '#e8443c', cardA], ['Б', 'НОЧЬЮ К СВИДЕТЕЛЮ ОДНОМУ', '#2a7ae8', cardB]];
  C.forEach(([Lt, txt, col, draw], i) => { const t0 = VO10().t + [0, OPTB()][i], uu = eo(seg(t, t0, t0 + .4)); if (uu <= 0) return; const x = 80, y = 320 + i * 600, w = W - 220, h = 570;
    g.save(); g.globalAlpha = uu; g.translate(0, 40 * (1 - uu)); rr(x, y, w, h, 34); g.save(); g.clip(); draw(t, x, y, w, h); g.restore();
    rr(x, y, w, h, 34); g.lineWidth = 9; g.strokeStyle = '#000'; g.stroke(); rr(x, y + h - 130, w, 130, 0); g.save(); g.clip(); g.fillStyle = 'rgba(8,8,14,.85)'; g.fillRect(x, y + h - 130, w, 130); g.restore();
    g.beginPath(); g.arc(x + 80, y + h - 65, 46, 0, TAU); g.fillStyle = col; g.fill(); g.lineWidth = 6; g.strokeStyle = '#000'; g.stroke(); g.font = '900 60px Rubik'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff'; const mL = g.measureText(Lt); g.fillText(Lt, x + 80, y + h - 65 + (mL.actualBoundingBoxAscent - mL.actualBoundingBoxDescent) / 2);
    g.font = '900 34px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(txt, x + 150, y + h - 65); g.restore(); });
  const fk = ss(seg(t, VO10().t + (DURS.v10 ?? 4.5) + .2, VO10().t + (DURS.v10 ?? 4.5) + .7)); g.save(); g.globalAlpha = fk; g.font = '900 46px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000';
  g.strokeText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.fillStyle = '#ffd23a'; g.fillText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.restore();
}
const CAPY = t => .72;
const CHAP = { door: '01 · ДОМ', gloves: '01 · ДОМ', call: '01 · ДОМ', lights: '02 · СИНИЕ ОГНИ', small: '02 · СИНИЕ ОГНИ', mirror: '03 · ЗЕРКАЛО', past: '03 · ЗЕРКАЛО', detective: '04 · СЛЕДСТВИЕ', palach: '04 · СЛЕДСТВИЕ',
  gym: '05 · ЗАЛ ПАЛАЧА', taunt: '05 · ЗАЛ ПАЛАЧА', fist: '05 · ЗАЛ ПАЛАЧА', face: '05 · ЗАЛ ПАЛАЧА', war: '06 · ВОЙНА', phone: '07 · ЗВОНОК', choice: '' };
function clock(t) {
  const sh = shotAt(t), tag = { door: 'ЧЕРЕЗ 3 ГОДА', gloves: 'ВЕЧЕР', call: 'ВЕЧЕР', lights: 'ЧЕРЕЗ ЧАС', small: 'ЧЕРЕЗ ЧАС', mirror: 'НОЧЬ', past: '3 ГОДА НАЗАД', detective: 'НОЧЬ', palach: 'НОЧЬ', gym: 'НОЧЬ', taunt: 'НОЧЬ', fist: 'НОЧЬ', face: 'НОЧЬ', war: 'НОЧЬ', phone: 'РАССВЕТ' }[sh] || '';
  if (sh === 'choice') return;
  g.save(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 4; const m = 56, c = 46;
  for (const [x, y, dx, dy] of [[m, 150, 1, 1], [W - m, 150, -1, 1], [m, H - 300, 1, -1], [W - m, H - 300, -1, -1]]) { g.beginPath(); g.moveTo(x, y + dy * c); g.lineTo(x, y); g.lineTo(x + dx * c, y); g.stroke(); }
  g.font = '700 30px Rubik'; g.letterSpacing = '4px'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 6; g.strokeStyle = 'rgba(0,0,0,.6)';
  const Tx = (txt, x, y, al, col) => { g.textAlign = al; g.strokeText(txt, x, y); g.fillStyle = col; g.fillText(txt, x, y); };
  Tx('ВОЙНА · 1', m + 20, 190, 'left', 'rgba(255,255,255,.85)'); Tx(tag, W - m - 100, 190, 'right', '#ffc83a'); Tx(CHAP[sh] || '', m + 20, H - 340, 'left', 'rgba(255,255,255,.8)'); g.letterSpacing = '0px';
  P(R(m, H - 310, W - 2 * m, 5, 2), 'rgba(255,255,255,.18)', 0); P(R(m, H - 310, (W - 2 * m) * clamp(t / T.choice, 0, 1), 5, 2), '#ff3a3a', 0); g.restore();
}
function epEvents() {
  const ev = [{ t: b0('door') + .1, type: 'sting' }, { t: WT('v1', 1), type: 'creak' }, { t: b0('gloves'), type: 'heart', d: 3 }, { t: WT('v3', 2), type: 'pop' }, { t: WT('v3', 4) + .3, type: 'pop' },
    { t: WT('v4', 4), type: 'sting' }, { t: b0('lights'), type: 'wind', d: b1('small') - b0('lights') }, { t: WT('v5', 2) - .1, type: 'heart', d: 2.5 },
    { t: WT('v6', 6) - .2, type: 'sting' }, { t: WT('v7', 5) - .1, type: 'pop' }, { t: WT('v8', 6), type: 'pop' }, { t: WT('v9', 5) - .15, type: 'hit' }, { t: WT('v9', 13) - .1, type: 'thud' },
    { t: b0('gym'), type: 'steps', d: 1.6 }, { t: WT('v13', 1), type: 'heart', d: 2.4 }, { t: WT('v14', 9) - .1, type: 'thud' }, { t: WT('v14', 8) - .1, type: 'clang' },
    { t: b0('war'), type: 'wind', d: b1('war') - b0('war') }, { t: WT('v15', 5) - .05, type: 'hit' }, { t: WT('v16', 14) - .1, type: 'thud' }];
  for (let x = b0('phone') + .1; x < WT('v16', 5); x += .9) ev.push({ t: x, type: 'click' });
  return ev;
}
