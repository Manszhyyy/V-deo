// ---------------------------------------------------------------- episode 7: the title fight with Палач
const UP = -280;   // fight scenes are lifted so the faces stay above the subtitles (the safe zone)
function fightCage(t, draw) { cage(t, () => { g.save(); g.translate(0, UP); draw(); g.restore(); }, { noBar: true }); }
function countFingers(x, y, n) { g.save(); g.translate(x, y); P(R(-60, -10, 120, 120, 40), '#e8c0a0', 6); for (let i = 0; i < Math.min(5, n); i++) P(R(-60 + i * 25, -100 + Math.abs(i - 2) * 8, 22, 100, 11), '#e8c0a0', 5); g.restore(); }
function pressWall7(t) { g.fillStyle = '#14244a'; g.fillRect(0, 0, W, H); g.font = '900 46px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let r = 0; r < 14; r++) for (let c = 0; c < 5; c++) { g.fillStyle = (r + c) % 2 ? 'rgba(255,255,255,.10)' : 'rgba(200,40,40,.22)'; g.fillText((r + c) % 2 ? 'ЛИГА' : 'БОЙ ВЕЧЕРА', 110 + c * 220 + (r % 2) * 110, 80 + r * 110); } }
// the pads: steady punches, then exactly on the words «левая, правая, левая, правая»; the last one is the rear hand
function footwork(t, p, fade = 1) { const sw = 90 * Math.sin(t * 1.1) * fade, gp = 28 * Math.sin(t * 2.3) * fade; p.meX = 330 + sw - gp + 45 * (p.me?.punch || 0); p.himX = 740 + sw + gp - 45 * (p.him?.punch || 0); return p; }
function campHits() { const a = b0('camp'), w0 = WT('v2', 10), hs = []; for (let x = a + .5; x < w0 - .45; x += .75) hs.push(x); for (let i = 10; i < 14; i++) hs.push(WT('v2', i)); return hs; }
// the arena from the side: the stands with phone lights, spotlights, the walkway to the steps and the open cage door on the platform
function arenaSide(t, open = 1) {
  g.fillStyle = '#07080e'; g.fillRect(0, 0, W, H);
  for (let r = 0; r < 10; r++) for (let i = 0; i < 20; i++) { const x = i * 58 + (r % 2) * 29 - 20, y = 300 + r * 60; P(E(x, y, 22, 26), `rgb(${24 + r * 5},${24 + r * 5},${38 + r * 6})`, 0); if (hash(i * 13 + r * 7) > .82) { const fl = .5 + .5 * Math.sin(t * 3 + i + r); P(R(x - 6, y - 42, 12, 18, 3), `rgba(220,235,255,${.35 + .5 * fl})`, 0); } }
  for (const [x, ph] of [[150, 0], [540, 2], [930, 4]]) { const sw = Math.sin(t * 1.1 + ph) * 140; beam([[x - 20, 0], [x + 20, 0], [540 + sw + 240, 1400], [540 + sw - 240, 1400]], '#dce6ff', .1); }
  beam([[760, 0], [800, 0], [880, 1300], [640, 1300]], '#fff2c8', .16);
  P(R(-20, 1460, 640, 520, 0), '#1c1c24', 0); line([[-20, 1460], [620, 1460]], 7); for (let x = 0; x < 600; x += 90) P(R(x, 1468, 50, 8, 3), 'rgba(255,210,58,.5)', 0);
  P(R(-20, 1330, 560, 16, 6), '#3a3a46', 5); for (let x = 20; x < 540; x += 130) P(R(x, 1330, 14, 130, 4), '#3a3a46', 5);   // the barrier along the walkway
  for (let k = 0; k < 3; k++) P(R(560 + k * 30, 1460 - (k + 1) * 53, 140 - k * 30, 53 + k * 53, 4), '#2a2a34', 6);   // the steps
  P(R(660, 1300, W, 680, 0), '#15151c', 7); P(R(660, 1330, W, 26, 0), '#b8322a', 0); line([[660, 1300], [W, 1300]], 8);   // the platform
  g.fillStyle = 'rgba(255,240,210,.18)'; g.fillRect(700, 900, 150, 400);   // the light through the open door
  g.save(); g.beginPath(); g.rect(850, 900, W, 400); g.clip(); g.strokeStyle = 'rgba(170,175,185,.55)'; g.lineWidth = 3; for (let x = 600; x < W + 400; x += 34) { g.beginPath(); g.moveTo(x, 900); g.lineTo(x + 400, 1300); g.stroke(); g.beginPath(); g.moveTo(x + 400, 900); g.lineTo(x, 1300); g.stroke(); } g.restore();
  for (const x of [700, 850, 1060]) P(R(x - 13, 880, 26, 430, 5), '#1a1a20', 6); P(R(686, 872, W, 26, 6), '#1a1a20', 6);
  const gw = 150 * (1 - open) + 16 * open; P(R(700 - gw, 905, gw, 390, 4), 'rgba(30,30,38,.6)', 5, '#1a1a20');   // the gate, swung open toward us
  for (let r = 0; r < 3; r++) for (let i = 0; i < 22; i++) { const x = i * 52 + (r % 2) * 26 - 10, y = 1640 + r * 90 + Math.sin(t * 4 + i * 1.7) * 6; P(E(x, y, 34, 40), '#050508', 0); P(R(x - 50, y + 30, 100, 120, 30), '#050508', 0); if (hash(i * 5 + r) > .78) { P(R(x - 8 + 18, y - 70, 18, 30, 4), '#0a0a10', 0); P(R(x - 5 + 18, y - 67, 12, 22, 2), 'rgba(200,225,255,.85)', 0); } }
}
// the referee holding the belt with both hands at (hx, hy)
function refHold(x, yf, s, hx, hy) {
  g.save(); g.translate(x, yf); g.scale(s, s);
  for (const sx of [-1, 1]) { P(R(sx * 42 - 28, -230, 56, 222, 20), '#22242c', 6); P(E(sx * 44, -12, 40, 16), '#0c0c0e', 6); }
  P(L([[-110, -200], [-114, -400], [-80, -450], [80, -450], [114, -400], [110, -200]]), '#1a1a1e'); P(L([[-24, -450], [0, -420], [24, -450]]), '#f4f0e6', 4); P(L([[-20, -440], [20, -440], [0, -426]]), '#b8322a', 3);
  g.restore(); head(x, yf - 520 * s, s, { hair: '#5a5a5a', bald: true, must: '#6a6a6a', mouth: 'flat', look: [0, -.3] });
  belt(hx, hy, .45, 0); for (const sx of [-1, 1]) { const ax = x + sx * 110 * s, ay = yf - 430 * s, tx = hx + sx * 120, ty = hy; line([[ax, ay], [tx, ty]], 52 * s, INK); line([[ax, ay], [tx, ty]], 40 * s, '#1a1a1e'); P(E(tx, ty, 24 * s, 24 * s), SKIN, 5); }
}
// the doctor in a white coat, the left hand raised with a pen pointing at (px, py)
function docPoint(x, yf, s, px, py, o = {}) {
  g.save(); g.translate(x, yf); g.scale(s, s);
  for (const sx of [-1, 1]) { P(R(sx * 42 - 28, -230, 56, 222, 20), '#22242c', 6); P(E(sx * 44, -12, 40, 16), '#0c0c0e', 6); }
  P(L([[-120, -150], [-118, -400], [-80, -450], [80, -450], [118, -400], [120, -150]]), DOC.coat); P(L([[-40, -450], [0, -330], [40, -450]]), '#f4f0e6', 5); line([[0, -440], [0, -330]], 8, DOC.tie);
  line([[-40, -450], [-20, -200]], 5); line([[40, -450], [20, -200]], 5); P(R(120 - 26, -430, 52, 210, 24), DOC.coat, 6); P(E(120, -212, 22, 22), SKIN, 5);
  g.restore(); head(x, yf - 520 * s, s, { hair: DOC.hair, glasses: true, mouth: o.mouth || 'flat', look: o.look || [0, 0], brow: .3, open: .5 });
  const ax = x - 118 * s, ay = yf - 420 * s, hx = lerp(ax, px, .55), hy = lerp(ay, py, .55); line([[ax, ay], [hx, hy]], 58 * s, INK); line([[ax, ay], [hx, hy]], 46 * s, DOC.coat); line([[hx, hy], [px, py]], 8, '#2a2a30'); P(E(hx, hy, 26 * s, 26 * s), SKIN, 5);
}
function gloveLying(x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); P(R(-110, -34, 60, 68, 12), '#f2f2f2', 6); P(E(0, 0, 80, 60), GLOVE, 6); P(E(20, -50, 36, 22, .4), GLOVE, 5); line([[-60, -40], [-60, 40]], 6, '#f4f0e6'); g.restore(); }
function cardWin(x, y, w, Y0, draw) { const sc = w / W; g.save(); g.translate(x, y); g.scale(sc, sc); g.translate(0, -Y0); draw(); g.restore(); }
// the weigh-in stage: the league wall, a lit floor, the front edge with a red banner
function stage7(t) { pressWall7(t); glowAt(540, 1000, 760, 'rgba(255,255,255,.14)');
  P(R(0, 1360, W, 160, 0), '#3a3f52', 0); for (let x = -60; x < W + 120; x += 120) line([[x, 1360], [x - 70, 1520]], 2, 'rgba(255,255,255,.08)'); line([[0, 1360], [W, 1360]], 4, 'rgba(255,255,255,.3)');
  P(R(-10, 1520, W + 20, 420, 0), '#0e1426', 7); P(R(-10, 1545, W + 20, 70, 0), '#b8322a', 0); }
// a platform scale: a steel deck on the floor and a console on a post with a green number
function scaleP(x, yf, num) { P(R(x - 125, yf - 28, 250, 32, 8), '#8a909c', 6); P(R(x - 112, yf - 36, 224, 12, 4), '#c8ccd6', 4); line([[x - 150, yf - 10], [x - 165, yf - 300]], 12, '#2a2a30');
  P(R(x - 215, yf - 370, 100, 70, 12), '#0a0a0e', 5); if (num) { g.save(); g.font = '900 32px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#3aff7a'; g.fillText(num, x - 165, yf - 335); g.restore(); } }
function scene(t) {
  const s = shotAt(t), u = clamp(seg(t, b0(s), b1(s)), 0, 1), K = (id, i, d = .25) => ss(seg(t, WT(id, i) - .05, WT(id, i) + d)), dt = t - b0(s); g.save();
  switch (s) {
    case 'recap': { g.save(); g.beginPath(); g.rect(0, 0, 540, H); g.clip(); g.fillStyle = '#2a0c10'; g.fillRect(0, 0, W, H); glowAt(270, 900, 500, 'rgba(255,60,40,.35)'); fighter(270, 1600, .95, { ...ME, dir: 1, turn: .6, look: [.6, 0], brow: -.8, mouth: 'flat' }); belt(270, 1010, .5, 0); g.restore();
      g.save(); g.beginPath(); g.rect(540, 0, 540, H); g.clip(); g.fillStyle = '#12201a'; g.fillRect(0, 0, W, H); civ(810, 1600, .95, { face: { look: [-.3, .2], brow: .4, mouth: 'flat' } }); textC('$1 000 000', 810, 980, 56, '#5ac85a', 900); shade(.6); g.restore();
      line([[540, 0], [540, H]], 10, '#fff'); textC('БОЙ ЗА ПОЯС', 270, 420, 58, '#ffc83a', 900); textC('МИЛЛИОН', 810, 420, 60, 'rgba(255,255,255,.4)', 900); stamp('ВЫ ВЫБРАЛИ А', 300, 760, -.06, WT('v1', 2), t, 64); vignette(.4); break; }
    case 'camp': { gym(t); const hs = campHits(); let pk = 0, side = 1;
      hs.forEach((h, i) => { const d = t - h, k = d < -.12 ? 0 : d < 0 ? 1 + d / .12 : d < .2 ? 1 - d / .2 : 0; if (k > pk) { pk = k; side = (hs.length - 1 - i) % 2 ? 1 : -1; } });
      const lead = [784 + (side === 1 ? pk * 22 : 0), 1098], rear = [654 + (side === -1 ? pk * 22 : 0), 1124];
      coach(945, 1560, .85, { pads: [rear, lead], look: [-.7, 0], mouth: talkM(t, t > WT('v2', 3) && t < VEND('v2')) });
      fighter(300, 1560, .9, { ...ME, dir: 1, punch: pk, side, turn: .6, look: [.8, 0], brow: -.6, sweat: true });
      if (pk > .85) glowAt(side === 1 ? lead[0] : rear[0], side === 1 ? lead[1] : rear[1], 90, 'rgba(255,240,200,.7)', 1);
      calendar(880, 420, .55, 'НЕДЕЛЯ', String(Math.min(8, 1 + Math.floor(u * 8)))); vignette(.4); break; }
    case 'weighin': { stage7(t); const yf = 1470, SX = 470, d = 34;
      const pIn = ss(seg(u, .03, .17)), pOut = ss(seg(u, .43, .53)), mIn = ss(seg(u, .55, .67)), pOn = pIn >= 1 && pOut <= 0, mOn = mIn >= 1;
      const px = pOut > 0 ? lerp(SX, 925, pOut) : lerp(925, SX, pIn), mx = lerp(150, SX, mIn), pw = (pIn > 0 && pIn < 1) || (pOut > 0 && pOut < 1), mw = mIn > 0 && mIn < 1;
      const pNum = pOn && u > .24 ? '70.0' : null, mNum = mOn && u > .74 ? '69.9' : null;
      boss(710, 1470, .8, { look: pOn || mOn ? [-.7, .1] : [0, 0], mouth: talkM(t, !!(pNum || mNum)) });
      scaleP(SX, yf, pNum || mNum);
      fighter(mx, yf - (mOn ? d : 0), .8, { ...ME, walk: mw ? t * 7 : null, guard: false, turn: mw ? .6 : mOn ? 0 : .5, look: pOn ? [.7, 0] : [0, 0], brow: -.5, mouth: 'flat' });
      fighter(px, yf - (pOn ? d : 0), .82, { ...PALACH, walk: pw ? t * 7 : null, guard: false, raise: pOn && u > .26 ? 1 : 0, turn: pw ? (pOut > 0 ? .6 : -.6) : pOn ? 0 : -.5, look: mOn ? [-.7, 0] : [0, 0], mouth: 'smirk' });
      if (pNum || mNum) { readout(540, 470, pNum || mNum, '#3aff7a'); textC('КГ', 700, 470, 40, '#fff', 900); textC(pNum ? 'ПАЛАЧ' : 'ТЫ', 540, 360, 44, '#ffc83a', 900); }
      flashes(t, 5); vignette(.45); break; }
    case 'faceoff': { stage7(t); push(540, 1100, lerp(1.0, 1.08, u)); const yf = 1470, k = ss(seg(t, WT('v18', 0), WT('v18', 2) + .2));
      fighter(275, yf, .85, { ...ME, guard: false, turn: .6, look: [.8, 0], brow: -.7, mouth: 'flat' });
      boss(540, yf, .8, { look: [.3 * k, 0], mouth: 'flat' }); const px = lerp(830, 780, k); g.save(); g.translate(px, yf); g.rotate(-.12 * k); g.translate(-px, -yf); fighter(px, yf, .87, { ...PALACH, guard: false, turn: -.6, look: [-.8, 0], mouth: 'smirk' }); g.restore();
      flashes(t, 6); vignette(.45); break; }
    case 'whisper': { pressWall7(t); shade(.35); push(540, 900, lerp(1.0, 1.06, u)); const on = t > VO.find(v => v.id === 'v4').t && t < VEND('v4');
      kid(560, 900, 2.2, { ...PALACH, hood: '#141414', look: [-.3, .1], mouth: talkM(t, on), open: .5, brow: -.7 }); g.save(); g.globalAlpha = .9; P(R(110, 360, 300, 110, 24), 'rgba(16,20,30,.92)', 4, 'rgba(255,255,255,.25)'); textC('ШЁПОТОМ…', 260, 415, 38, '#ff6a6a', 900); g.restore(); vignette(.55); break; }
    case 'walkout': { const kw = ss(seg(u, 0, .72)), kc = ss(seg(u, .72, .9)), x = kc > 0 ? lerp(560, 775, kc) : lerp(-60, 560, kw), yf = lerp(1460, 1300, kc), mov = kw < 1 || (kc > 0 && kc < 1), cx = clamp(x, 330, 700); g.save(); g.translate(540, 1150); g.scale(1.3, 1.3); g.translate(-cx, -1150); arenaSide(t, 1);
      fighter(x, yf, .78, { ...PALACH, champ: 1, walk: mov ? t * 7 : null, guard: false, turn: kc >= 1 ? 0 : .6, look: kc >= 1 ? [0, 0] : [.8, 0], mouth: 'smirk' }); g.restore();
      textC('20 000 ЗРИТЕЛЕЙ', 540, 330, 46, '#ffc83a', 900); vignette(.45); break; }
    case 'enter': { const tTake = WT('v17', 0), tMe = WT('v17', 3), tDoor = WT('v17', 6), kb = ss(seg(t, tTake + .2, tTake + .9)), ku = ss(seg(t, tTake + .9, tTake + 1.5)), km = ss(seg(t, tMe - .1, tDoor + .2)), kd = ss(seg(t, tDoor + .1, tDoor + .7));
      const shake = t > tDoor + .65 && t < tDoor + .9 ? 6 * Math.sin(t * 70) : 0; push(540, 1200, 1, shake, 0);
      cage(t, () => { g.fillStyle = `rgba(255,240,210,${.4 * (1 - kd) + .05})`; g.fillRect(20, 812, 180, 380); const gw = 180 * kd + 14 * (1 - kd); P(R(200 - gw, 815, gw, 375, 4), 'rgba(40,40,48,.75)', 5, '#1a1a20');
        g.save(); g.beginPath(); g.rect(200 - gw, 815, gw, 375); g.clip(); g.strokeStyle = 'rgba(170,175,185,.6)'; g.lineWidth = 3; for (let q = -400; q < 700; q += 30) { g.beginPath(); g.moveTo(q, 815); g.lineTo(q + 375, 1190); g.stroke(); g.beginPath(); g.moveTo(q + 375, 815); g.lineTo(q, 1190); g.stroke(); } g.restore();
        for (const px of [20, 200]) P(R(px - 12, 800, 24, 410, 5), '#1a1a20', 6);
        g.save(); g.translate(0, UP); const yf = 1820;
        fighter(800, yf, 1.0, { ...PALACH, champ: kb <= 0 ? 1 : 0, turn: -.6, look: km > .2 ? [-.8, 0] : [-.6, -.3], mouth: 'smirk', guard: false });
        const hy = kb < 1 ? lerp(yf - 258, yf - 300, kb) : lerp(yf - 300, yf - 860, ku), bx = kb < 1 ? lerp(800, 540, kb) : 540;
        if (kb > 0) refHold(540, yf, .9, bx, hy); else referee(540, yf, .9, false);
        if (km > 0) fighter(lerp(-170, 330, km), yf, 1.0, { ...ME, dir: 1, walk: km < 1 ? t * 7 : null, turn: .6, look: [.8, 0], brow: -.7, mouth: 'flat', guard: km >= 1 ? undefined : false });
        g.restore(); }, { noBar: true });
      g.setTransform(1, 0, 0, 1, 0, 0); textC('20 000 ЗРИТЕЛЕЙ', 540, 330, 46, '#ffc83a', 900); if (ku > 0) stamp('ПОЯС НА КОНУ', 540, 460, -.04, tTake + 1.2, t, 52); vignette(.5); break; }
    case 'r1': { const d2 = dt % 2.0, p = exchange(d2, [[.1, 'him', 1], [.5, 'him', 1], [.9, 'him', 1], [1.4, 'me', -1]]); footwork(t, p); push(540, 1300, 1.06, p.shake ? 8 * Math.sin(t * 60) : 0, 0);
      fightCage(t, () => duo(t, { ...p, meBruise: .5 }, PALACH)); g.setTransform(1, 0, 0, 1, 0, 0); if (p.meHit > .5) glowAt(420, 1050 + UP + 280, 160, 'rgba(255,30,40,.6)', 1); textC('РАУНД 1', 540, 330, 50, '#fff', 900); vignette(.5); break; }
    case 'down': { const kd = K('v7', 3, .4); if (kd < 1) { const d2 = dt % 2.0, p = exchange(d2, [[.2, 'him', 1]]); push(540, 1300, 1.06); footwork(t, p); fightCage(t, () => duo(t, { ...p, meHit: Math.max(p.meHit, kd), meBlood: .5 }, PALACH)); }
      else { cage(t, () => { g.save(); g.translate(0, UP); fighter(900, 1700, .85, { ...PALACH, dir: -1, turn: -.6, look: [-.8, .4], mouth: 'smirk', guard: false }); referee(560, 1700, .85, true); g.save(); g.translate(930, 1830); g.rotate(-1.5); fighter(0, 0, .82, { ...ME, turn: .3, closed: true, mouth: 'o', blood: 1, bruise: 1 }); g.restore(); g.restore(); }, { noBar: true }); }
      g.setTransform(1, 0, 0, 1, 0, 0); textC('РАУНД 2', 540, 330, 50, '#fff', 900); vignette(.55); break; }
    case 'count': { cage(t, () => { g.save(); g.translate(0, UP); referee(600, 1700, .85, true); g.save(); g.translate(930, 1830); g.rotate(-1.5); fighter(0, 0, .82, { ...ME, turn: .3, closed: t < WT('v8', 7), mouth: 'flat', blood: 1, bruise: 1 }); g.restore(); g.restore(); }, { noBar: true }); g.setTransform(1, 0, 0, 1, 0, 0);
      const n = t < WT('v8', 1) ? 1 : t < WT('v8', 2) ? 2 : 3; countFingers(820, 700, n); readout(540, 470, String(n), '#ffffff');
      g.filter = 'none'; shade(.15, '40,0,0'); vignette(.6); break; }
    case 'wait': { const n = Math.min(7, 4 + Math.floor(u * 4)); cage(t, () => { g.save(); g.translate(0, UP); referee(680, 1700, .85, true); g.save(); g.translate(930, 1830); g.rotate(-1.5); fighter(0, 0, .82, { ...ME, turn: .3, look: [-.6, -.4], brow: -.4, mouth: 'flat', blood: 1, bruise: 1 }); g.restore(); g.restore(); }, { noBar: true }); g.setTransform(1, 0, 0, 1, 0, 0);
      countFingers(860, 700, 5); if (n > 5) countFingers(720, 700, n - 5); readout(540, 470, String(n), '#ffffff');
      const on = t > VO.find(v => v.id === 'v19').t && t < VEND('v19'), ki = ss(seg(u, 0, .12));   // the coach in the corner: an inset with him shouting through the mesh
      g.save(); g.globalAlpha = ki; g.translate(-40 * (1 - ki), 0); P(R(70, 560, 420, 460, 26), '#14141c', 8); g.save(); rr(70, 560, 420, 460, 26); g.clip(); glowAt(280, 760, 300, 'rgba(255,220,160,.3)');
      coach(280, 1420, 1.0, { look: [.6, -.1], mouth: on ? 'o' : 'flat', open: on ? .9 : .3, brow: -.6, point: true }); g.strokeStyle = 'rgba(170,175,185,.5)'; g.lineWidth = 4; for (let q = -400; q < 900; q += 46) { g.beginPath(); g.moveTo(q, 560); g.lineTo(q + 460, 1020); g.stroke(); g.beginPath(); g.moveTo(q + 460, 560); g.lineTo(q, 1020); g.stroke(); } g.restore();
      P(R(70, 560, 420, 460, 26), null, 8); g.restore();
      shade(.15, '40,0,0'); vignette(.6); break; }
    case 'getup': { const k = ss(seg(u, 0, .45)); cage(t, () => { g.save(); g.translate(0, UP); fighter(780, 1800, 1.0, { ...PALACH, dir: -1, turn: -.6, look: [-.8, 0], mouth: 'smile', guard: false }); g.save(); g.translate(lerp(930, 330, k), lerp(1830, 1800, k)); g.rotate(-1.5 * (1 - k)); fighter(0, 0, lerp(.82, 1.0, k), { ...ME, dir: 1, turn: .6, look: [.8, 0], brow: -.9, mouth: 'flat', blood: 1, bruise: 1 }); g.restore(); g.restore(); }, { noBar: true });
      g.setTransform(1, 0, 0, 1, 0, 0); readout(540, 470, '8', '#ffc83a'); vignette(.5); break; }
    case 'r3': { const c = combo(dt % 2.4, [[.1, 'jab', .35], [.55, 'cross', .45]]); push(540, 1300, 1.06, c.hit ? 8 * Math.sin(t * 60) : 0, 0); const fp = footwork(t, { me: c.me, him: { punch: 0 } }); fightCage(t, () => duo(t, { ...fp, himHit: c.hit, meBlood: .5, himBlood: .4 }, PALACH));
      g.setTransform(1, 0, 0, 1, 0, 0); textC('РАУНД 2', 540, 330, 50, '#fff', 900); if (t > WT('v11', 8)) stamp('РУКА ДЕРЖИТ', 540, 470, -.04, WT('v11', 8), t, 56); vignette(.5); break; }
    case 'ko': { const tI = WT('v12', 3) + .1, FZ = .55, fr = t >= tI && t < tI + FZ, v = t < tI ? t : fr ? tI + .02 : t - FZ; if (fr) g.filter = 'grayscale(1) contrast(1.3)';
      if (v < tI - .75) { const c = combo(v - b0('ko'), [[.1, 'hook', .45], [.6, 'upper', .45]]); push(540, 1300, 1.06); const fp = footwork(t, { me: c.me, him: { punch: 0 } }, clamp((tI - .75 - v) / .6, 0, 1)); fightCage(t, () => duo(t, { ...fp, himHit: c.hit, meBlood: .5 }, { ...PALACH, guard: false })); g.setTransform(1, 0, 0, 1, 0, 0); }
      else { cage(t, null, { noBar: true }); g.save(); g.translate(0, UP); finishAt(v, tI, { ...PALACH, guard: false }, 'upper', { blood: 1, meBlood: .5 }); g.restore(); P(R(0, H + UP - 4, W, -UP + 8), '#e4e4e8', 0); g.save(); g.strokeStyle = 'rgba(20,20,26,.28)'; g.lineWidth = 4; for (let x = -1200; x < W + 1200; x += 70) { g.beginPath(); g.moveTo(x, H + UP); g.lineTo(x + 280, H); g.stroke(); g.beginPath(); g.moveTo(x + 280, H + UP); g.lineTo(x, H); g.stroke(); } g.restore(); } g.filter = 'none';
      if (fr) { g.fillStyle = 'rgba(200,0,24,.22)'; g.fillRect(0, 0, W, H); for (let i = 0; i < 28; i++) { const a = i / 28 * TAU + .1; line([[650 + Math.cos(a) * 260, 900 + Math.sin(a) * 260], [650 + Math.cos(a) * 1400, 900 + Math.sin(a) * 1400]], 6, 'rgba(255,255,255,.35)'); } }
      vignette(.5); break; }
    case 'champ': { cage(t, () => { g.save(); g.translate(0, UP); g.save(); g.translate(150, 1840); g.rotate(1.5); fighter(0, 0, .8, { ...PALACH, closed: true, mouth: 'o', blood: 1 }); g.restore(); referee(760, 1760, .85, true); fighter(400, 1800, 1.0, { ...ME, raise: 1, turn: .3, look: [.2, -.4], mouth: 'o', open: .8, blood: .5 }); g.restore(); }, { noBar: true });
      g.setTransform(1, 0, 0, 1, 0, 0); bigLabel('НОКАУТ!', 'НОВЫЙ ЧЕМПИОН', ss(seg(u, .25, .35))); vignette(.5); break; }
    case 'belt': { cage(t, () => { g.save(); g.translate(0, UP); const kw = ss(seg(u, .05, .3)); fighter(400, 1800, 1.05, { ...ME, champ: kw, raise: kw >= 1 ? 1 : 0, guard: false, turn: .4, look: kw >= 1 ? [.2, -.3] : [0, .5], mouth: 'smile', blood: .5 }); if (kw > 0 && kw < 1) glowAt(400, 1800 - 258 * 1.05, 220, 'rgba(255,220,120,.6)', 1); coach(720, 1800, .95, { look: [-.6, -.3], cheer: true, mouth: 'smile' }); g.restore(); }, { noBar: true });
      for (let i = 0; i < 40; i++) { const y = (dt * (300 + hash(i) * 300) + hash(i * 3) * 900) % 1500; P(R(hash(i * 7) * W, y, 16, 26), ['#ffd23a', '#ff4a3a', '#fff'][i % 3], 0); } vignette(.45); break; }
    case 'rematch': { pressWall7(t); shade(.3); push(540, 900, lerp(1.0, 1.06, u)); kid(540, 880, 2.2, { ...PALACH, hood: '#141414', look: [0, .1], mouth: 'o', open: .9, brow: -1, bruise: 1, blood: 1 }); mic(603, 1056, 1.8, -.45); P(E(672, 1202, 58, 54), PALACH.skin, 6);
      stamp('РЕВАНШ!', 540, 380, -.06, WT('v15', 6), t, 66); vignette(.55); break; }
    case 'offer': { lockers(t); shade(.25); const LX = 560, LY = 380, LS = .5;
      P(R(LX + 30, LY - 40, 20, 50, 4), '#8a8a90', 4); P(R(LX + 310, LY - 40, 20, 50, 4), '#8a8a90', 4);
      g.save(); g.translate(LX, LY); g.scale(LS, LS); g.translate(-180, -360); xrayBox(t, false, 0);
      for (const [cx, cy, a] of [[596, 752, -1.4], [652, 772, -1.17]]) { g.save(); g.translate(cx, cy); g.rotate(a); P(R(-80, -15, 160, 30, 10), '#b8bcc8', 5, '#5a5e6a'); for (const q of [-55, -18, 18, 55]) P(E(q, 0, 7, 7), '#5a5e6a', 0); g.restore(); }
      const kr = ss(seg(t, WT('v16', 11) - .1, WT('v16', 11) + .3)); if (kr > 0) { g.globalAlpha = kr * (.6 + .4 * Math.sin(t * 9)); P(E(624, 762, 110, 140), null, 14, '#ff2a3a'); g.globalAlpha = 1; } g.restore();
      const on = t > VO.find(v => v.id === 'v16').t + WT('v16', 3) - VO.find(v => v.id === 'v16').t && t < VEND('v16');
      fighter(300, 1700, 1.0, { ...ME, champ: 1, guard: false, turn: .5, look: [.6, -.6], brow: .9, mouth: 'flat', bruise: 1 });
      docPoint(860, 1700, 1.0, 720 - 0, 770, { look: [-.5, -.2], mouth: talkM(t, on) });
      stamp('ЕЩЁ ОДИН УДАР?', 290, 600, -.06, WT('v16', 4), t, 50); vignette(.45); break; }
    case 'choice': { g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H); break; }
  }
  g.restore();
}
function cardA(t, x, y, w, h) {   // А: retire as the champion — the gloves left in the centre of the cage, the hero walks away with the belt
  cardWin(x, y, w, 840, () => { cage(t, () => { beam([[360, 0], [440, 0], [560, 1340], [240, 1340]], '#fff2c8', .22); glowAt(400, 1320, 240, 'rgba(255,240,200,.45)');
    gloveLying(340, 1320, .7, -.25); gloveLying(470, 1334, .7, .3); fighter(780, 1390, .62, { ...ME, champ: 1, back: true, guard: false, raise: 1 }); }, { noBar: true }); }); }
function cardB(t, x, y, w, h) {   // Б: one more time — the face-off: the champion with the belt against a furious Палач
  cardWin(x, y, w, 1000, () => { cage(t, () => { glowAt(330, 1300, 420, 'rgba(60,140,255,.35)'); glowAt(760, 1300, 420, 'rgba(255,40,40,.4)');
    fighter(370, 1820, 1.0, { ...ME, champ: 1, dir: 1, turn: .6, look: [.8, 0], brow: -.7, mouth: 'flat', guard: false });
    fighter(715, 1820, 1.0, { ...PALACH, dir: -1, turn: -.6, look: [-.8, 0], mouth: 'o', open: .8, brow: -1, bruise: 1, guard: false }); }, { noBar: true }); });
  g.save(); g.font = '900 64px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000'; g.strokeText('РЕВАНШ?', x + w / 2, y + 70); g.fillStyle = '#ff3a3a'; g.fillText('РЕВАНШ?', x + w / 2, y + 70); g.restore(); }
function choice2(t) {
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 70px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('ЧТО ТЫ ВЫБЕРЕШЬ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('ЧТО ТЫ ВЫБЕРЕШЬ?', W / 2 - 70, 250); g.restore();
  const C = [['А', 'ЗАВЕРШИТЬ КАРЬЕРУ ЧЕМПИОНОМ', '#e8443c', cardA], ['Б', 'ЕЩЁ РАЗ — РЕВАНШ', '#2a7ae8', cardB]];
  C.forEach(([Lt, txt, col, draw], i) => { const t0 = VO10().t + [0, OPTB()][i], uu = eo(seg(t, t0, t0 + .4)); if (uu <= 0) return; const x = 80, y = 320 + i * 600, w = W - 220, h = 570;
    g.save(); g.globalAlpha = uu; g.translate(0, 40 * (1 - uu)); rr(x, y, w, h, 34); g.save(); g.clip(); draw(t, x, y, w, h); g.restore();
    rr(x, y, w, h, 34); g.lineWidth = 9; g.strokeStyle = '#000'; g.stroke(); rr(x, y + h - 130, w, 130, 0); g.save(); g.clip(); g.fillStyle = 'rgba(8,8,14,.85)'; g.fillRect(x, y + h - 130, w, 130); g.restore();
    g.beginPath(); g.arc(x + 80, y + h - 65, 46, 0, TAU); g.fillStyle = col; g.fill(); g.lineWidth = 6; g.strokeStyle = '#000'; g.stroke(); g.font = '900 60px Rubik'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff'; const mL = g.measureText(Lt); g.fillText(Lt, x + 80, y + h - 65 + (mL.actualBoundingBoxAscent - mL.actualBoundingBoxDescent) / 2);
    g.font = '900 36px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(txt, x + 150, y + h - 65); g.restore(); });
  const fk = ss(seg(t, VO10().t + (DURS.v10 ?? 4.5) + .2, VO10().t + (DURS.v10 ?? 4.5) + .7)); g.save(); g.globalAlpha = fk; g.font = '900 46px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000';
  g.strokeText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.fillStyle = '#ffd23a'; g.fillText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.restore();
}
const CAPY = t => .72;
const CHAP = { recap: '01 · ВЫБОР', camp: '02 · ЛАГЕРЬ', weighin: '03 · ВЗВЕШИВАНИЕ', faceoff: '03 · ВЗВЕШИВАНИЕ', whisper: '03 · ВЗВЕШИВАНИЕ', walkout: '04 · БОЙ', enter: '04 · БОЙ', r1: '04 · БОЙ', down: '04 · БОЙ', count: '04 · БОЙ', wait: '04 · БОЙ', getup: '04 · БОЙ', r3: '04 · БОЙ', ko: '04 · БОЙ', champ: '05 · ПОЯС', belt: '05 · ПОЯС', rematch: '06 · ЧТО ДАЛЬШЕ', offer: '06 · ВРАЧ', choice: '' };
function clock(t) {
  const sh = shotAt(t), tag = { recap: 'СЕРИЯ 6', camp: 'ДО БОЯ 8 НЕДЕЛЬ', weighin: 'ДО БОЯ 1 ДЕНЬ', faceoff: 'ДО БОЯ 1 ДЕНЬ', whisper: 'ДО БОЯ 1 ДЕНЬ', walkout: 'ДЕНЬ БОЯ', enter: 'ДЕНЬ БОЯ', r1: 'РАУНД 1', down: 'РАУНД 2', count: 'РАУНД 2', wait: 'РАУНД 2', getup: 'РАУНД 2', r3: 'РАУНД 2', ko: 'РАУНД 2', champ: 'РАУНД 2', belt: 'ЧЕМПИОН', rematch: 'ПОСЛЕ БОЯ', offer: 'ПОСЛЕ БОЯ' }[sh] || '';
  if (sh === 'choice') return;
  g.save(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 4; const m = 56, c = 46;
  for (const [x, y, dx, dy] of [[m, 150, 1, 1], [W - m, 150, -1, 1], [m, H - 300, 1, -1], [W - m, H - 300, -1, -1]]) { g.beginPath(); g.moveTo(x, y + dy * c); g.lineTo(x, y); g.lineTo(x + dx * c, y); g.stroke(); }
  g.font = '700 30px Rubik'; g.letterSpacing = '4px'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 6; g.strokeStyle = 'rgba(0,0,0,.6)';
  const Tx = (txt, x, y, al, col) => { g.textAlign = al; g.strokeText(txt, x, y); g.fillStyle = col; g.fillText(txt, x, y); };
  Tx('ПУТЬ НАВЕРХ · 7', m + 20, 190, 'left', 'rgba(255,255,255,.85)'); Tx(tag, W - m - 100, 190, 'right', '#ffc83a'); Tx(CHAP[sh] || '', m + 20, H - 340, 'left', 'rgba(255,255,255,.8)'); g.letterSpacing = '0px';
  P(R(m, H - 310, W - 2 * m, 5, 2), 'rgba(255,255,255,.18)', 0); P(R(m, H - 310, (W - 2 * m) * clamp(t / T.choice, 0, 1), 5, 2), '#ffc83a', 0); g.restore();
}
function epEvents() {
  const ev = [{ t: WT('v1', 2), type: 'pop' }, { t: b0('weighin') + (b1('weighin') - b0('weighin')) * .24, type: 'pop' }, { t: b0('weighin') + (b1('weighin') - b0('weighin')) * .74, type: 'pop' }, ...[.12, .3, .36, .62, .8, .86].map(f => ({ t: b0('weighin') + (b1('weighin') - b0('weighin')) * f, type: 'click' })), { t: b0('whisper'), type: 'heart', d: b1('whisper') - b0('whisper') },
    { t: b0('walkout'), type: 'crowd', d: b1('belt') - b0('walkout'), chant: 1 }, { t: b0('walkout') + .1, type: 'sting' }, { t: WT('v7', 3), type: 'hit' }, { t: b0('count'), type: 'heart', d: b1('getup') - b0('count') },
    { t: WT('v12', 3) + .1, type: 'hit' }, { t: b0('champ') + .3, type: 'sting' }, { t: WT('v15', 6), type: 'pop' }, { t: b0('offer') + .2, type: 'sting' }];
  for (const h of campHits()) ev.push({ t: h, type: 'pad' });
  ev.push({ t: WT('v17', 6) + .65, type: 'clang' });
  for (let x = b0('r1') + .2; x < b1('r1'); x += 2.0) for (const at of [.1, .5, .9, 1.4]) if (x + at < b1('r1')) ev.push({ t: x + at + .15, type: 'thud' });
  for (let x = b0('r3'); x < b1('r3'); x += 2.4) for (const at of [.25, .75]) if (x + at < b1('r3')) ev.push({ t: x + at, type: 'thud' });
  return ev;
}
