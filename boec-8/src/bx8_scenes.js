// ---------------------------------------------------------------- episode 8: the season-1 finale — retiring as the champion
const BOY = { skin: '#e8b890', hair: '#2a1a14', shorts: '#2a5ad8', glove: '#d8322a' };
function countFingers(x, y, n) { g.save(); g.translate(x, y); P(R(-60, -10, 120, 120, 40), '#f3c6a2', 6); for (let i = 0; i < Math.min(5, n); i++) P(R(-60 + i * 25, -100 + Math.abs(i - 2) * 8, 22, 100, 11), '#f3c6a2', 5); g.restore(); }
function pressWall8(t) { g.fillStyle = '#14244a'; g.fillRect(0, 0, W, H); g.font = '900 46px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let r = 0; r < 14; r++) for (let c = 0; c < 5; c++) { g.fillStyle = (r + c) % 2 ? 'rgba(255,255,255,.10)' : 'rgba(200,40,40,.22)'; g.fillText((r + c) % 2 ? 'ЛИГА' : 'БОЙ ВЕЧЕРА', 110 + c * 220 + (r % 2) * 110, 80 + r * 110); } }
// the press-conference table: a long top, a dark cloth front; table microphones on short stands
function pressTable(y = 1180) { P(R(-20, y, W + 40, 30, 6), '#2a2a34', 6); P(R(-20, y + 26, W + 40, 600, 0), '#101422', 6); line([[-20, y + 120], [W + 20, y + 120]], 4, 'rgba(255,255,255,.08)'); }
function tableMic(x, y) { line([[x, y], [x, y - 80]], 9, INK); line([[x, y], [x, y - 80]], 4, '#4a4a52'); P(E(x, y - 96, 18, 24), '#2a2a30', 5); P(E(x, y + 2, 26, 8), '#2a2a30', 4); }
function chairBack(x, y, s = 1) { P(R(x - 125 * s, y, 250 * s, 260 * s, 34 * s), '#1a1a22', 6); }
// reporters at the bottom edge: dark heads and raised cameras
function reporters(t) { for (let i = 0; i < 9; i++) { const x = 60 + i * 120 + Math.sin(i * 2.3) * 20, y = 1640 + Math.sin(t * 2 + i) * 4 + (i % 2) * 30; P(E(x, y, 46, 52), '#07080c', 0); P(R(x - 70, y + 40, 140, 200, 40), '#07080c', 0); if (i % 3 !== 1) { P(R(x - 36, y - 110, 72, 50, 8), '#0c0c12', 0); P(E(x, y - 85, 14, 14), '#2a3a5a', 0); } } }
// an old torn glove: faded leather, a split seam, a strip of grey tape, a frayed cuff
function tornGlove(x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  P(R(-70, 70, 140, 90, 18), '#d8d0bc', 6); for (let i = -50; i <= 50; i += 25) line([[i, 150], [i + 6, 172]], 4, '#b8ae98');
  P(E(0, 0, 110, 120), '#a8382e', 7); P(E(-92, 20, 40, 56), '#a8382e', 6); P(E(30, -40, 46, 30, .4), 'rgba(255,255,255,.12)', 0);
  P(L([[20, 30], [70, -10], [60, 30], [90, 50]]), '#3a1a16', 4); for (let i = 0; i < 4; i++) line([[24 + i * 18, 36 - i * 12], [34 + i * 18, 18 - i * 12]], 3, '#e8e0cc');
  g.save(); g.rotate(-.5); P(R(-90, -30, 120, 44, 4), '#9a9ea8', 4); g.restore(); g.restore(); }
// the basement door from the street: brick wall, a steel door down three steps, a lamp
function doorStreet(t) { g.fillStyle = '#3a2a28'; g.fillRect(0, 0, W, H); for (let y = 0; y < 1500; y += 56) for (let x = (y / 56) % 2 ? -56 : 0; x < W; x += 112) P(R(x + 3, y + 3, 106, 50, 4), '#4e3430', 2, 'rgba(0,0,0,.35)');
  P(R(0, 1500, W, 420, 0), '#3a3a3e', 0); line([[0, 1500], [W, 1500]], 7); P(R(330, 760, 420, 720, 10), '#2a2e36', 8); P(R(360, 790, 360, 660, 6), '#3a404a', 5); P(E(690, 1120, 14, 14), '#c8c8cc', 4);
  for (let k = 0; k < 3; k++) P(R(300 - k * 20, 1440 + k * 20, 480 + k * 40, 22, 4), '#55555c', 4);
  line([[880, 700], [880, 760]], 6); P(E(880, 780, 30, 22), '#fff4c8', 5); glowAt(880, 790, 420, 'rgba(255,230,160,.35)'); }
function schoolSign(x, y, s, a) { g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); P(R(-380, -100, 760, 200, 18), '#f8f4e8', 8); P(R(-360, -80, 720, 160, 12), null, 4, '#b8322a'); textC('ШКОЛА БОКСА', 0, -24, 72, '#b8322a', 900); textC('ВХОД БЕСПЛАТНЫЙ', 0, 46, 38, INK, 900); g.restore(); }
// the old ring in the basement: three ropes and corner posts
function ringRopes(y0 = 1000) { for (const x of [60, 1020]) P(R(x - 16, y0 - 40, 32, 520, 6), '#b8322a', 6); for (let i = 0; i < 3; i++) line([[60, y0 + i * 90], [1020, y0 + i * 90]], 8, i === 1 ? '#f4f0e6' : '#d8322a'); }
// an old wooden crate on the floor
function crate(x, y, w, h) { P(R(x, y, w, h, 8), '#7a5230', 6); for (let k = 1; k < 3; k++) line([[x + 8, y + h * k / 3], [x + w - 8, y + h * k / 3]], 4, '#5a3a20'); P(R(x - 10, y - 16, w + 20, 32, 8), '#8a5e38', 6); }
// a wooden stepladder (side view) with a small top step
function ladder(x, yf, h) { const top = yf - h; for (const [bx, tx] of [[x - 80, x - 34], [x + 90, x + 44]]) { line([[bx, yf], [tx, top]], 15, INK); line([[bx, yf], [tx, top]], 8, '#c8a050'); }
  for (let i = 1; i < 4; i++) { const a = i / 4, yy = top + h * a; line([[x - 34 - 46 * a, yy], [x + 44 + 46 * a, yy]], 8, '#a88040'); } P(R(x - 60, top - 12, 130, 22, 5), '#c8a050', 5); }
// a hammer held at (x, y); a = swing angle (0 = the head down on the nail)
function hammer(x, y, a) { g.save(); g.translate(x, y); g.rotate(a); line([[0, 0], [-60, -70]], 16, INK); line([[0, 0], [-60, -70]], 9, '#8a5a30'); g.translate(-66, -78); g.rotate(-.86); P(R(-36, -15, 72, 30, 6), '#6a6e78', 5); g.restore(); }
const KIDS = [
  { skin: '#e8b890', hair: '#2a1a14' }, { skin: '#8a5434', hair: '#141414', glasses: true }, { skin: '#f3c6a2', girl: true, hc: '#c8642a' }, { skin: '#c89070', mohawk: '#1a1a1a' },
  { skin: '#f0d0b0', hair: '#d8a040' }, { skin: '#a86a48', girl: true, hc: '#1a1210', pig: true }, { skin: '#e8c0a0', hair: '#5a3a26' }, { skin: '#6a4028', bald: true },
  { skin: '#f3c6a2', girl: true, hc: '#7a4a2a' }, { skin: '#d8a888', hair: '#3a2a20', glasses: true }];
const KSH = ['#2a5ad8', '#b8322a', '#2a8a5a', '#d8a020', '#5a3a8a', '#1e2a4a'], KGL = ['#d8322a', '#2a5ad8', '#d8322a', '#1a1a1e', '#d8322a', '#2a8a5a'];
function scene(t) {
  const s = shotAt(t), u = clamp(seg(t, b0(s), b1(s)), 0, 1), K = (id, i, d = .25) => ss(seg(t, WT(id, i) - .05, WT(id, i) + d)), dt = t - b0(s); g.save();
  switch (s) {
    case 'recap': { g.fillStyle = '#1a0a0e'; g.fillRect(0, 0, W, H); glowAt(540, 1000, 800, 'rgba(255,190,60,.3)'); for (const [x, ph] of [[200, 0], [540, 2], [880, 4]]) beam([[x - 20, 0], [x + 20, 0], [540 + Math.sin(t + ph) * 160 + 240, 1600], [540 + Math.sin(t + ph) * 160 - 240, 1600]], '#fff2c8', .1);
      P(R(0, 1500, W, 420, 0), '#0e0e14', 0); fighter(540, 1560, 1.0, { ...ME, champ: 1, raise: 1, guard: false, turn: 0, look: [0, -.3], mouth: 'smile' });
      for (let i = 0; i < 36; i++) { const y = (dt * (300 + hash(i) * 300) + hash(i * 3) * 900) % 1500; P(R(hash(i * 7) * W, y, 16, 26), ['#ffd23a', '#ff4a3a', '#fff'][i % 3], 0); }
      textC('ЧЕМПИОН', 540, 340, 64, '#ffc83a', 900); stamp('ВЫ ВЫБРАЛИ А', 540, 480, -.05, WT('v1', 2), t, 60); vignette(.45); break; }
    case 'press': { pressWall8(t); glowAt(540, 900, 700, 'rgba(255,255,255,.12)'); const kb = ss(seg(t, WT('v2', 4), WT('v2', 7) + .2));
      chairBack(760, 1000, .9); boss(760, 1440, .9, { look: [-.6, 0], mouth: 'flat' }); chairBack(390, 980); civ(390, 1430, .95, { face: { look: [.1, .1], brow: .2, mouth: talkM(t, t > WT('v2', 10) - .05 && t < VEND('v2')) }, hand: kb < 1 ? [lerp(460, 540, kb), lerp(1080, 1150, kb)] : null });
      pressTable(1180); tableMic(330, 1180); tableMic(450, 1180); tableMic(700, 1180); tableMic(820, 1180);
      belt(lerp(470, 560, kb), lerp(1085, 1160, kb), lerp(.32, .36, kb), 0);
      reporters(t); flashes(t, 7); if (t > WT('v2', 10)) stamp('Я УХОЖУ', 540, 420, -.05, WT('v2', 10), t, 64); vignette(.45); break; }
    case 'taunt': { pressWall8(t); shade(.35); push(540, 900, lerp(1.0, 1.06, u)); const on = t > VO.find(v => v.id === 'v3').t && t < VEND('v3');
      kid(560, 900, 2.2, { ...PALACH, hood: '#141414', look: [-.3, .1], mouth: on ? 'o' : 'flat', open: on ? .6 + .4 * Math.abs(Math.sin(t * 9)) : .3, brow: -1 });
      reporters(t); flashes(t, 6); stamp('ТРУС!', 300, 420, -.08, WT('v3', 0) + .05, t, 70); vignette(.55); break; }
    case 'quiet': { pressWall8(t); shade(.25); const up = ss(seg(u, .5, .7)), go = ss(seg(u, .68, 1));
      chairBack(540, 860 - up * 0, 1.2); civ(540 + go * 760, 1520 - up * 140, 1.3, { face: { look: [0, 0], brow: .1, mouth: 'flat' } });
      pressTable(1240); tableMic(380, 1240); tableMic(700, 1240); belt(540, 1300, .5, 0); glowAt(540, 1300, 260, 'rgba(255,210,80,.25)');
      flashes(t, 4); vignette(.5); break; }
    case 'back': { basement(t); const k = ss(seg(u, 0, .6));
      coach(760, 1700, .95, { look: [-.7, 0], mouth: k >= 1 ? 'smile' : 'flat', brow: .3 }); civ(lerp(-160, 380, k), 1700, .95, { bag: true, face: { look: [.7, 0], brow: .2, mouth: k >= 1 ? 'smile' : 'flat' } });
      vignette(.45); break; }
    case 'gloves': { basement(t); const tC = WT('v6', 5) - .1;   // the coach lifts the old gloves out of a crate and holds them out; then a close-up on «Старые, порванные»
      if (t < tC) { const k = ss(seg(t, b0('gloves') + .2, b0('gloves') + 1.5)), gx = 530, gy = lerp(1480, 1300, k);
        civ(250, 1660, .85, { face: { look: [.8, .3], mouth: k > .9 ? 'smile' : 'flat', brow: .3 } });
        crate(420, 1460, 230, 190);
        coach(770, 1660, .85, { look: [-.8, .3], mouth: 'smile', brow: .4, pads: [[gx - 70, gy], [gx + 70, gy + 10]] });
        tornGlove(gx - 70, gy, .5, -.3); tornGlove(gx + 70, gy + 10, .5, .3); }
      else { shade(.62); glowAt(540, 820, 720, 'rgba(255,210,140,.38)'); const z = lerp(1, 1.07, seg(t, tC, b1('gloves')));
        g.save(); push(540, 840, z); P(E(380, 1000, 60, 50), SKIN, 5); P(E(700, 1010, 60, 50), SKIN, 5); tornGlove(370, 830, 1.2, -.22); tornGlove(710, 845, 1.2, .22); g.restore();
        for (let i = 0; i < 26; i++) { const y = 1200 - ((dt * 40 + hash(i) * 900) % 900); P(E(180 + hash(i * 5) * 720, y, 4, 4), 'rgba(255,230,180,.5)', 0); } }
      vignette(.5); break; }
    case 'sign': { doorStreet(t); const tH = WT('v7', 6) - .1, hung = t > tH, k = ss(seg(t, b0('sign') + .2, tH)), strikes = [b0('sign') + 1.4, tH, tH + .25];
      let ha = -.35; for (const sk of strikes) { const d = sk - t; if (d >= 0 && d < .28) { ha = -1.2 * (d / .28); break; } if (d < 0 && d > -.12) { ha = 0; break; } }
      ladder(220, 1640, 330);
      g.save(); g.translate(540, 640); g.rotate(hung ? 0 : lerp(.1, .03, k)); schoolSign(0, 0, 1, 1); g.restore();
      hammer(268, 770, ha); civ(220, 1314, .78, { face: { look: [.5, -.6], mouth: hung ? 'smile' : 'flat', brow: .2 }, hand: [268, 770] });
      if (hung) coach(850, 1660, .85, { look: [-.5, -.6], mouth: 'smile', brow: .5, cheer: t }); else coach(850, 1660, .85, { look: [-.5, -.6], mouth: 'flat', brow: .2, point: true });
      if (hung && t < tH + .6) glowAt(540, 640, 520, 'rgba(255,240,200,.5)', 1 - (t - tH) / .6); vignette(.4); break; }
    case 'kids': { basement(t); P(R(-10, 1090, W + 20, 840, 0), '#3e5a8a', 0); line([[0, 1090], [W, 1090]], 7); for (let i = 0; i < 5; i++) line([[i * 270, 1090], [i * 270 - 300 + i * 150, H]], 3, 'rgba(255,255,255,.12)'); line([[0, 1300], [W, 1300]], 3, 'rgba(255,255,255,.12)'); line([[0, 1560], [W, 1560]], 3, 'rgba(255,255,255,.12)'); glowAt(700, 1000, 700, 'rgba(255,230,160,.15)');   // the kids face the hero and copy him; on «двумя руками» they all punch in time
      const tS = WT('v8', 5) - .1, sync = t > tS, beat = (t - b0('kids') - .2) * 3 + .5, sideB = Math.floor(beat) % 2 ? 1 : -1, pkB = Math.sin((beat % 1) * Math.PI) ** 2;
      const rows = [[1160, .29, 4, 0], [1300, .37, 4, 4], [1450, .46, 3, 8]];
      for (const [yf, sc, n, off] of rows) for (let i = 0; i < n; i++) { const x = 420 + (i + .5) * 620 / n + (off === 4 ? 40 : 0), id = (i + off) % KIDS.length, ph = t * 2.4 + i * .9 + off;
        const pk = sync ? pkB : Math.max(0, Math.sin(ph * 2.2)) ** 3, sd = sync ? sideB : (Math.sin(ph * 1.1) > 0 ? 1 : -1);
        fighter(x, yf, sc, { ...KIDS[id], shorts: KSH[(i + off) % KSH.length], glove: KGL[(i + off * 2) % KGL.length], dir: -1, punch: pk, side: sd, turn: -.5, look: [-.7, 0], mouth: pk > .5 ? 'o' : 'flat', open: .5, brow: -.3 }); }
      civ(190, 1560, .78, { face: { look: [.8, 0], mouth: 'o', brow: -.2 }, hand: [315 + (sync ? pkB : .5) * 90, 1220] });
      textC('30 РЕБЯТ', 740, 800, 76, '#ffc83a', 900); vignette(.4); break; }
    case 'spar': { basement(t); const tF = WT('v9', 2), tUp = WT('v9', 6), tE = WT('v9', 9);
      const fall = ss(seg(t, tF, tF + .35)), rise = ss(seg(t, tUp, tE + .2)), down = fall * (1 - rise);
      const n = t < tF + .3 ? 0 : Math.min(8, 1 + Math.floor(clamp((t - tF - .3) / Math.max(.3, tE - tF - .3), 0, 1) * 7.99));
      civ(170, 1560, .7, { face: { look: [.6, .4], mouth: n > 0 && n < 8 ? 'o' : 'smile', brow: .2 }, hand: n > 0 ? [250, 1060 + Math.abs(Math.sin(t * 6)) * 20] : null });
      ringRopes(1060);
      fighter(lerp(860, 950, down), 1690, .8, { ...KIDS[3], shorts: '#b8322a', glove: '#1a1a1e', dir: -1, turn: -.6, look: [-.8, down > .5 ? .4 : 0], mouth: 'flat', punch: t > tF - .3 && t < tF + .1 ? 1 : 0, side: 1 });
      g.save(); g.translate(620 + down * 30, 1690); g.rotate(-1.45 * down); fighter(0, 0, .78, { ...BOY, dir: 1, turn: .6, look: [.8, 0], brow: rise > .5 ? -.7 : .4, mouth: rise > .5 ? 'flat' : 'o', guard: down > .3 ? false : undefined }); g.restore();
      if (n > 0) readout(540, 790, String(n), n >= 8 ? '#ffc83a' : '#ffffff');
      vignette(.45); break; }
    case 'smile': { basement(t); shade(.2); glowAt(400, 900, 600, 'rgba(255,210,120,.35)'); kid(330, 900, 1.9, { ...ME, hood: '#3a3a46', look: [.6, .1], mouth: 'smile', brow: .3 });
      fighter(800, 1690, .85, { ...BOY, raise: 1, guard: false, turn: -.4, look: [-.6, -.2], mouth: 'smile' });
      const mk = ss(seg(t, WT('v11', 3) - .2, WT('v11', 3) + .4));   // «в нём ты видишь себя»: the young hero shows through the boy like a memory
      if (mk > 0) { glowAt(820, 1250, 420, 'rgba(255,220,140,.5)', mk); g.save(); g.globalAlpha = .42 * mk; fighter(830, 1690, .88, { ...ME, shorts: '#b8322a', raise: 1, guard: false, turn: -.4, look: [-.6, -.2], mouth: 'smile' }); g.restore(); }
      vignette(.5); break; }
    case 'night': { basement(t); g.fillStyle = 'rgba(6,10,30,.8)'; g.fillRect(0, 0, W, H); const ring = t > WT('v12', 3) - .2, sh = ring ? Math.sin(t * 60) * 4 : 0;
      P(R(110, 250, 220, 120, 6), '#22345a', 6); for (const bx of [165, 220, 275]) line([[bx, 252], [bx, 368]], 6, '#0a0a10'); beam([[110, 370], [330, 370], [760, 1500], [340, 1500]], '#a8c0ff', .06);
      kid(540, 880, 1.8, { ...ME, hood: '#3a3a46', look: [0, .8], mouth: 'flat', brow: ring ? .5 : 0 });
      const px = 540 + sh; glowAt(540, 1040, 460, `rgba(150,190,255,${ring ? .5 : .22})`);
      P(R(px - 90, 1110, 180, 230, 22), '#0c0c10', 6); P(R(px - 76, 1126, 152, 198, 12), ring ? '#d8e6ff' : '#22304a', 0);
      if (ring) { P(R(px - 66, 1150, 132, 54, 10), '#ffffff', 3); P(E(px - 40, 1177, 14, 14), '#9aa0aa', 0); line([[px - 18, 1170], [px + 50, 1170]], 5, '#555'); line([[px - 18, 1186], [px + 30, 1186]], 5, '#999'); for (const d of [-1, 1]) for (const j of [0, 1]) line([[px + d * (112 + j * 18), 1150 + j * 30], [px + d * (126 + j * 18), 1130 + j * 30]], 5, 'rgba(200,220,255,.8)'); }
      P(E(px - 92, 1250, 40, 46), SKIN, 5); P(E(px + 92, 1250, 40, 46), SKIN, 5);
      vignette(.6); break; }
    case 'photo': { g.fillStyle = '#05060c'; g.fillRect(0, 0, W, H); glowAt(540, 820, 700, 'rgba(120,150,255,.18)'); const x0 = 230, y0 = 300, pw = 620, ph = 1000;
      P(R(x0, y0, pw, ph, 60), '#0c0c10', 8); P(R(x0 + 24, y0 + 30, pw - 48, ph - 60, 40), '#e8eaf0', 0);
      P(R(x0 + 24, y0 + 30, pw - 48, 110, 40), '#d4d8e2', 0); P(E(x0 + 90, y0 + 85, 30, 30), '#9aa0ac', 0); g.save(); g.font = '700 30px Rubik'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText('Неизвестный номер', x0 + 140, y0 + 85); g.restore();
      const pk = ss(seg(t, b0('photo') + .2, b0('photo') + .6)); if (pk > 0) { g.save(); g.globalAlpha = pk; const px = x0 + 60, py = y0 + 180, w2 = pw - 120, h2 = 480; g.save(); rr(px, py, w2, h2, 24); g.clip();
        g.fillStyle = '#141018'; g.fillRect(px, py, w2, h2); g.translate(px, py); g.scale(w2 / W, h2 / 1100); g.translate(0, -560); doorStreet(t); schoolSign(540, 620, 1, 1); g.fillStyle = 'rgba(0,0,30,.55)'; g.fillRect(0, 0, W, H);
        P(E(540, 1000, 70, 80), '#050508', 0); P(R(430, 1060, 220, 420, 70), '#050508', 0); P(L([[470, 960], [540, 880], [610, 960]]), '#050508', 0); g.restore(); g.restore(); }
      if (t > WT('v13', 5) - .1) { const kk = eo(seg(t, WT('v13', 5) - .1, WT('v13', 5) + .2)); g.save(); g.globalAlpha = kk; P(R(x0 + 50, y0 + 700, pw - 100, 190, 30), '#ffffff', 5, '#c8ccd6'); g.font = '900 44px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#b8322a'; g.fillText('Чемпионы не уходят.', x0 + pw / 2, y0 + 762); g.fillText('Их уносят.', x0 + pw / 2, y0 + 828); g.restore();
        glowAt(540, 800, 600, `rgba(255,30,40,${.12 + .08 * Math.sin(t * 6)})`, 1); }
      vignette(.55); break; }
    case 'choice': { g.fillStyle = '#05050a'; g.fillRect(0, 0, W, H); break; }
  }
  g.restore();
}
function choice2(t) {   // the end card instead of a choice: the season is over, «2 СЕЗОН» slams in
  const k = ss(seg(t, T.choice, T.choice + .5)), tS = WT('v10', 3) - .05, sk = clamp((t - tS) / .3, 0, 1); g.save(); g.globalAlpha = k; g.fillStyle = '#05050a'; g.fillRect(0, 0, W, H);
  glowAt(470, 860, 700, `rgba(200,20,30,${.25 + .1 * Math.sin(t * 3)})`); for (const [x, ph] of [[200, 0], [740, 2]]) beam([[x - 20, 0], [x + 20, 0], [470 + Math.sin(t * .8 + ph) * 140 + 260, 1500], [470 + Math.sin(t * .8 + ph) * 140 - 260, 1500]], '#ffe6c8', .08);
  spaced('ПУТЬ НАВЕРХ', 470, 470, 56, '#ffffff', 14); textC('КОНЕЦ 1 СЕЗОНА', 470, 560, 40, 'rgba(255,255,255,.6)', 900);
  if (t > tS) { const sc = 1 + 1.2 * (1 - eo(sk)); g.save(); g.translate(470, 820); g.scale(sc, sc); g.rotate(-.05); g.globalAlpha = k * sk; P(R(-370, -120, 740, 240, 26), '#c0141c', 10, '#ffffff'); textC('2 СЕЗОН', 0, 8, 150, '#ffffff', 900); g.restore();
    if (t - tS < .25) { g.fillStyle = `rgba(255,255,255,${.35 * (1 - (t - tS) / .25)})`; g.fillRect(0, 0, W, H); }
    textC('СКОРО', 470, 1010, 60, '#ffc83a', 900); belt(470, 1180, .5, Math.sin(t * 2) * .04); }
  const fk = ss(seg(t, VO10().t + (DURS.v10 ?? 3) + .1, VO10().t + (DURS.v10 ?? 3) + .6)); g.globalAlpha = k * fk; g.font = '900 44px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000';
  g.font = '900 52px Rubik'; for (const [tx, ty] of [['ПОДПИШИСЬ,', 1390], ['ЧТОБЫ НЕ ПРОПУСТИТЬ 🔔', 1460]]) { g.strokeText(tx, 470, ty); g.fillStyle = '#ffffff'; g.fillText(tx, 470, ty); } g.restore();
}
const CAPY = t => .72;
const CHAP = { recap: '01 · ВЫБОР', press: '02 · ПРЕСС-КОНФЕРЕНЦИЯ', taunt: '02 · ПРЕСС-КОНФЕРЕНЦИЯ', quiet: '02 · ПРЕСС-КОНФЕРЕНЦИЯ', back: '03 · ПОДВАЛ', gloves: '03 · ПОДВАЛ', sign: '04 · ШКОЛА', kids: '04 · ШКОЛА', spar: '04 · ШКОЛА', smile: '04 · ШКОЛА', night: '05 · СООБЩЕНИЕ', photo: '05 · СООБЩЕНИЕ', choice: '' };
function clock(t) {
  const sh = shotAt(t), tag = { recap: 'СЕРИЯ 7', press: 'ЧЕРЕЗ 2 ДНЯ', taunt: 'ЧЕРЕЗ 2 ДНЯ', quiet: 'ЧЕРЕЗ 2 ДНЯ', back: 'ЧЕРЕЗ НЕДЕЛЮ', gloves: 'ЧЕРЕЗ НЕДЕЛЮ', sign: 'ЧЕРЕЗ НЕДЕЛЮ', kids: 'ЧЕРЕЗ МЕСЯЦ', spar: 'ЧЕРЕЗ МЕСЯЦ', smile: 'ЧЕРЕЗ МЕСЯЦ', night: 'НОЧЬ', photo: 'НОЧЬ' }[sh] || '';
  if (sh === 'choice') return;
  g.save(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 4; const m = 56, c = 46;
  for (const [x, y, dx, dy] of [[m, 150, 1, 1], [W - m, 150, -1, 1], [m, H - 300, 1, -1], [W - m, H - 300, -1, -1]]) { g.beginPath(); g.moveTo(x, y + dy * c); g.lineTo(x, y); g.lineTo(x + dx * c, y); g.stroke(); }
  g.font = '700 30px Rubik'; g.letterSpacing = '4px'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 6; g.strokeStyle = 'rgba(0,0,0,.6)';
  const Tx = (txt, x, y, al, col) => { g.textAlign = al; g.strokeText(txt, x, y); g.fillStyle = col; g.fillText(txt, x, y); };
  Tx('ПУТЬ НАВЕРХ · 8', m + 20, 190, 'left', 'rgba(255,255,255,.85)'); Tx(tag, W - m - 100, 190, 'right', '#ffc83a'); Tx(CHAP[sh] || '', m + 20, H - 340, 'left', 'rgba(255,255,255,.8)'); g.letterSpacing = '0px';
  P(R(m, H - 310, W - 2 * m, 5, 2), 'rgba(255,255,255,.18)', 0); P(R(m, H - 310, (W - 2 * m) * clamp(t / T.choice, 0, 1), 5, 2), '#ffc83a', 0); g.restore();
}
function epEvents() {
  const ev = [{ t: WT('v1', 2), type: 'pop' }, { t: b0('press'), type: 'crowd', d: b1('quiet') - b0('press') }, { t: WT('v2', 10), type: 'pop' }, { t: WT('v2', 7), type: 'thud' },
    { t: b0('taunt') + .05, type: 'sting' }, { t: b0('sign') + 1.4, type: 'thud' }, { t: WT('v7', 6) - .1, type: 'thud' }, { t: WT('v7', 6) + .25, type: 'thud' },
    { t: WT('v9', 2), type: 'hit' }, { t: WT('v9', 2) + .3, type: 'heart', d: WT('v9', 9) - WT('v9', 2) }, { t: WT('v12', 3) - .2, type: 'pop' }, { t: WT('v12', 3) + .4, type: 'pop' },
    { t: b0('photo') + .2, type: 'heart', d: b1('photo') - b0('photo') }, { t: WT('v13', 5) - .1, type: 'sting' }, { t: WT('v10', 3) - .05, type: 'hit' }];
  for (let x = b0('press') + .3; x < b1('quiet'); x += .55 + hash(x * 7) * .7) ev.push({ t: x, type: 'click' });
  for (let x = b0('kids') + .2; x < b1('kids'); x += 1 / 3) ev.push({ t: x, type: 'pad' });
  return ev;
}
