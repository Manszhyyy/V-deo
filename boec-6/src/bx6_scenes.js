// ---------------------------------------------------------------- episode 6: the surgery, the stolen title, the way back
function hospital(t, o = {}) {   // a hospital room: the bed with the hero, the cast on his right arm, a drip; o.tv(x, y, w, h) draws on the wall TV; o.night darkens it
  g.fillStyle = o.night ? '#1c2a3a' : '#d8eef0'; g.fillRect(0, 0, W, H); P(R(0, 1380, W, 540), o.night ? '#142030' : '#a8c8cc', 0); line([[0, 1380], [W, 1380]], 6, 'rgba(0,0,0,.25)');
  if (o.night) { P(R(110, 330, 300, 380, 10), '#0c1428', 6); P(E(330, 420, 34, 34), '#f8f0d0', 0); glowAt(260, 520, 360, 'rgba(160,190,255,.25)'); } else { glowAt(400, 260, 360, 'rgba(255,255,230,.6)'); P(E(400, 250, 110, 40), '#f4f6fa', 6); }
  if (o.tv) { P(R(560, 330, 440, 290, 14), '#16161c', 7); g.save(); g.beginPath(); g.rect(576, 346, 408, 258); g.clip(); g.fillStyle = '#0c1a3a'; g.fillRect(576, 346, 408, 258); o.tv(576, 346, 408, 258); g.restore(); glowAt(780, 480, 360, 'rgba(120,170,255,.25)'); }
  if (o.back) o.back(t);
  line([[1000, 700], [1000, 1380]], 8, '#9aa'); P(R(955, 700, 90, 130, 24), 'rgba(200,230,255,.85)', 5); line([[1000, 830], [640, 1170]], 4, '#9aa');
  P(R(40, 980, 40, 420, 10), '#8a9aa4', 5); P(R(80, 1170, 840, 130, 30), '#f4f6fa', 7); P(R(110, 1300, 26, 120, 6), '#8a9aa4', 4); P(R(860, 1300, 26, 120, 6), '#8a9aa4', 4);   // the headboard and the mattress
  P(L([[90, 1180], [100, 980], [330, 1040], [340, 1180]]), '#ffffff', 6);   // the raised pillow
  g.save(); g.translate(230, 960); g.rotate(-.12); kid(0, 0, 1.0, { ...ME, hood: '#a8c8e8', look: o.look || [.7, -.3], brow: o.brow ?? .5, mouth: o.mouth || 'flat', bruise: o.bruise ?? 0, blink: blinkAt(t, 2), closed: o.closed }); g.restore();
  P(() => { g.moveTo(60, 1310); g.lineTo(60, 1190); g.quadraticCurveTo(200, 1130, 420, 1150); g.quadraticCurveTo(700, 1120, 930, 1160); g.lineTo(930, 1310); g.closePath(); }, o.night ? '#3a5a7a' : '#7ab0d0', 7);   // the blanket up to his chest
  line([[120, 1200], [900, 1210]], 4, 'rgba(255,255,255,.35)');
  P(R(330, 1110, 300, 84, 40), '#f4f0e6', 7); line([[350, 1140], [610, 1146]], 4, 'rgba(0,0,0,.12)'); line([[350, 1168], [610, 1174]], 4, 'rgba(0,0,0,.12)'); P(E(640, 1152, 34, 30), SKIN, 6); }   // the cast on top of the blanket, the fingers
function tvFight(x, y, w, h, t, k, champ) {   // the title fight on a TV: Палач knocks the champion out, then raises the belt
  const sc = w / W; g.save(); g.translate(x, y); g.scale(sc, sc); g.translate(0, -(1880 - h / sc)); cage(t, () => { if (!champ) koPair(t, k, PALACH, MOLOT, 330, 740, 1800); else { fighter(540, 1800, 1.0, { ...PALACH, raise: 1, turn: .2, look: [0, -.4], mouth: 'o', open: .7 }); belt(540, 1060, .7, Math.sin(t * 3) * .05); } }, { noBar: true }); g.restore();
  P(R(x + 10, y + 10, 110, 36, 6), '#d8202a', 0); textC('LIVE', x + 65, y + 29, 24, '#fff', 900); }
function oldGlove(x, y, s, flip) { g.save(); g.translate(x, y); g.scale(s * (flip ? -1 : 1), s); P(R(-70, -40, 150, 170, 60), '#a8241c', 7); P(R(-90, 60, 70, 90, 34), '#a8241c', 7); P(R(-60, 120, 130, 70, 14), '#f4f0e6', 6); line([[-40, -10], [40, 30]], 5, 'rgba(0,0,0,.25)'); line([[-30, 40], [50, 70]], 5, 'rgba(0,0,0,.2)'); P(E(30, -10, 20, 12), 'rgba(255,255,255,.25)', 0); g.restore(); }
function cash(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); for (let i = 0; i < 4; i++) { P(R(-120, -40 - i * 26, 240, 60, 8), '#5aa85a', 5); P(E(0, -10 - i * 26, 30, 18), null, 4, '#2a6a2a'); } g.restore(); }
function contractSheet(x, y, s, k) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.05); P(R(-260, -340, 520, 680, 14), '#fbf8f0', 7); textC('КОНТРАКТ', 0, -270, 54, INK, 900); textC('ДРУГАЯ ЛИГА', 0, -200, 34, '#666', 900);
  for (let i = 0; i < 5; i++) line([[-200, -130 + i * 50], [200, -130 + i * 50]], 6, 'rgba(0,0,0,.15)'); g.save(); g.globalAlpha = k; textC('$1 000 000', 0, 150, 76, '#1f9a4a', 900); g.restore(); line([[-200, 270], [60, 270]], 5, INK); textC('подпись', -70, 300, 26, '#888', 700); g.restore(); }
// ---------------------------------------------------------------- shots
function scene(t) {
  const s = shotAt(t), u = clamp(seg(t, b0(s), b1(s)), 0, 1), K = (id, i, d = .25) => ss(seg(t, WT(id, i) - .05, WT(id, i) + d)); g.save();
  switch (s) {
    case 'recap': { g.save(); g.beginPath(); g.rect(0, 0, 540, H); g.clip(); g.fillStyle = '#d8eef0'; g.fillRect(0, 0, W, H); glowAt(270, 900, 500, 'rgba(255,255,230,.6)'); civ(270, 1600, .95, { face: { look: [.3, .2], brow: .4, mouth: 'flat' } }); g.restore();
      g.save(); g.beginPath(); g.rect(540, 0, 540, H); g.clip(); g.fillStyle = '#2a0c10'; g.fillRect(0, 0, W, H); fighter(810, 1600, .95, { ...ME, dir: -1, turn: -.6, look: [-.6, 0], brow: -.8, mouth: 'flat' }); belt(810, 1010, .5, 0); shade(.6); g.restore();
      line([[540, 0], [540, H]], 10, '#fff'); textC('ОПЕРАЦИЯ', 270, 420, 64, '#ffc83a', 900); textC('БОЙ ЗА ПОЯС', 810, 420, 60, 'rgba(255,255,255,.4)', 900); stamp('ВЫ ВЫБРАЛИ А', 300, 760, -.06, WT('v1', 2), t, 64); vignette(.4); break; }
    case 'surgery': { g.fillStyle = '#0e2a2e'; g.fillRect(0, 0, W, H); for (let i = 0; i < 3; i++) { P(E(330 + i * 210, 240, 90, 60), '#f4f8f8', 6); } glowAt(540, 300, 700, 'rgba(230,255,250,.35)'); xrayBox(t, true, 1);
      const pk = K('v2', 8, .5); if (pk > 0) { g.save(); g.globalAlpha = pk; for (const [px, py, rot] of [[588, 745 - (1 - pk) * 80, -.6], [560, 800 - (1 - pk) * 80, -.6]]) { g.save(); g.translate(px, py); g.rotate(rot); P(R(-70, -14, 140, 28, 8), '#c8ccd6', 5); for (const sx of [-48, -16, 16, 48]) P(E(sx, 0, 7, 7), '#6a6e78', 2); g.restore(); } g.restore(); }
      P(L([[150, 1330], [330, 1330], [370, 1270], [410, 1390], [450, 1330], [930, 1330]], false), null, 6, '#3aff8a'); stamp('ОПЕРАЦИЯ', 540, 300, -.05, WT('v2', 0), t, 70); vignette(.5); break; }
    case 'doctor': { hospital(t, { look: [.8, 0], brow: .8 }); scout(800, 1720, 1.0, { ...DOC, look: [-.6, .2], mouth: talkM(t, true) }); calendar(330, 470, .9, 'БЕЗ БОЁВ', '6'); textC('МЕСЯЦЕВ', 330, 620, 34, '#c0141c', 900); vignette(.4); break; }
    case 'tvroom': { push(780, 480, lerp(1.0, 1.15, u)); hospital(t, { tv: (x, y, w, h) => tvFight(x, y, w, h, t, 0, false), look: [1, -.6], brow: .3 }); calendar(300, 560, .6, 'МЕСЯЦ', '3'); vignette(.4); break; }
    case 'tvko': { g.fillStyle = '#0a0a10'; g.fillRect(0, 0, W, H); P(R(50, 380, 980, 700, 24), '#16161c', 8); g.save(); g.beginPath(); g.rect(74, 404, 932, 652); g.clip(); tvFight(74, 404, 932, 652, t, clamp(u * 1.4 - .1, 0, 1), u > .8); g.restore();
      if (u > .8) { const k = ss(seg(u, .8, .9)); g.save(); g.globalAlpha = k; P(R(140, 1120, 800, 120, 16), '#d8202a', 6); textC('НОВЫЙ ЧЕМПИОН', 540, 1182, 60, '#fff', 900); g.restore(); } vignette(.5); break; }
    case 'champ': { push(540, 1200, lerp(1.0, 1.08, u)); cage(t, () => { fighter(540, 1820, 1.05, { ...PALACH, raise: 1, turn: .2, look: [.1, -.2], mouth: 'smile' }); belt(540, 1000, .8, Math.sin(t * 3) * .05); }, { noBar: true });
      for (let i = 0; i < 30; i++) { const y = ((t - b0('champ')) * (300 + hash(i) * 300) + hash(i * 3) * 900) % 1600; P(R(hash(i * 7) * W, y, 16, 26), ['#ffd23a', '#ff4a3a', '#fff'][i % 3], 0); } vignette(.5); break; }
    case 'taunt': { pressWall(t); push(540, 900, lerp(1.0, 1.06, u)); const on = t > VO.find(v => v.id === 'v16').t && t < VEND('v16');
      kid(540, 900, 2.2, { ...PALACH, hood: '#141414', look: [0, .1], mouth: talkM(t, on), open: .8, brow: -.6 }); belt(330, 1270, .5, -.55); mic(603, 1076, 1.8, -.45); P(E(672, 1222, 58, 54), PALACH.skin, 6); vignette(.5); break; }
    case 'comments': { g.fillStyle = '#0c0e16'; g.fillRect(0, 0, W, H); g.save(); g.translate(540, 860); phone(0, 0, 2.2, 0, () => { g.fillStyle = '#f2f2f6'; g.fillRect(-114, -236, 228, 472); textC('Комментарии', 0, -205, 18, '#333', 900);
        [['Испугался 🤡', 1.0], ['Сдулся', 1.8], ['Ещё один, кто не дошёл', 2.6], ['Палач лучше', 3.2]].forEach(([c, at], i) => { const a = ss(seg(t, b0('comments') + at, b0('comments') + at + .3)); if (a <= 0) return; g.save(); g.globalAlpha = a; P(R(-104, -170 + i * 70, 208, 56, 14), '#fff', 2); P(E(-84, -142 + i * 70, 12, 12), ['#e8443c', '#3a7ae8', '#e8b03a', '#5ac85a'][i], 0); g.font = '700 14px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#111'; g.fillText(c, -66, -142 + i * 70); g.restore(); }); }); g.restore(); vignette(.5); break; }
    case 'cast': { hospital(t, { night: true, look: [.4, .9], brow: .9 }); push(400, 1100, lerp(1.0, 1.1, u)); vignette(.6); break; }
    case 'weak': { g.fillStyle = '#d8eef0'; g.fillRect(0, 0, W, H); P(R(0, 1380, W, 540), '#a8c8cc', 0); kid(330, 980, 1.5, { ...ME, hood: '#a8c8e8', look: [.6, .7], brow: .8, mouth: 'flat', sweat: true });
      g.save(); g.beginPath(); g.arc(760, 860, 230, 0, TAU); g.clip(); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); const sq = .5 + .5 * Math.sin(t * 5); P(E(800, 880, 90, 90 - sq * 6), '#e8443c', 6); tapedFist(740, 900, .8, 0); g.restore(); g.lineWidth = 10; g.strokeStyle = '#111'; g.beginPath(); g.arc(760, 860, 230, 0, TAU); g.stroke();
      readout(760, 1150, Math.round(8 + 6 * Math.sin(t * 5) + 6) + '%', '#ff4a3a'); textC('СИЛА ХВАТА', 760, 1255, 36, INK, 900); vignette(.4); break; }
    case 'door': { const op = K('v9', 3, .6); hospital(t, { look: [1, -.2], brow: .2, mouth: K('v9', 4) > .5 ? 'o' : 'flat', back: () => { P(R(600, 560, 340, 820, 8), '#3a2418', 7); if (op > .3) coach(770, 1380, .8, { look: [-.7, 0], brow: .3 }); g.save(); g.translate(600, 560); g.scale(1 - op * .85, 1); P(R(0, 0, 340, 820, 8), '#8a5a3a', 7); P(E(300, 420, 16, 16), '#e0b030', 3); g.restore(); } }); vignette(.4); break; }
    case 'gloves': { gym(t); P(R(160, 1200, 760, 40, 10), '#6a4a34', 7); P(R(200, 1240, 30, 300, 6), '#4a3424', 5); P(R(850, 1240, 30, 300, 6), '#4a3424', 5); const k = K('v11', 2, .5); oldGlove(lerp(760, 540, k), 1120, .9, false); oldGlove(lerp(880, 680, k), 1130, .9, true);
      coach(860, 1560, .78, { look: [-.7, .1], point: K('v11', 6) > .5 }); kid(230, 940, 1.1, { ...ME, hood: '#2a3a5a', look: [.7, .5], brow: .2, mouth: 'flat' }); vignette(.4); break; }
    case 'rehab': { const ph = Math.min(2, Math.floor(u * 3)), dt = t - b0('rehab');
      if (ph === 0) { g.fillStyle = '#d8eef0'; g.fillRect(0, 0, W, H); g.save(); g.beginPath(); g.arc(540, 760, 260, 0, TAU); g.clip(); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); const sq = Math.max(0, Math.sin(t * 9)); P(E(580, 780, 100, 100 - sq * 26), '#e8443c', 6); tapedFist(520, 800, .9, 0); g.restore(); g.lineWidth = 10; g.strokeStyle = '#111'; g.beginPath(); g.arc(540, 760, 260, 0, TAU); g.stroke(); readout(540, 1160, '×' + Math.min(1000, Math.floor(dt * 260)), '#3aff7a'); }
      else if (ph === 1) { gym(t); const hit = Math.max(0, Math.sin(t * 8)); bag2(t, 720, 880, hit > .9 ? 1 : 0); fighter(380, 1560, .9, { ...ME, dir: 1, punch: hit, side: Math.sin(t * 4) > 0 ? 1 : -1, turn: .6, look: [.8, 0], brow: -.6, sweat: true }); }
      else { gym(t); const hit = Math.max(0, Math.sin(t * 7)); coach(780, 1560, .85, { pads: [[650, 960], [660, 1060]], look: [-.7, 0] }); fighter(380, 1560, .9, { ...ME, dir: 1, punch: hit, side: Math.sin(t * 3.5) > 0 ? 1 : -1, turn: .6, look: [.8, 0], brow: -.6, sweat: true }); }
      calendar(880, 420, .55, 'МЕСЯЦ', String(Math.min(5, 1 + Math.floor(u * 5)))); vignette(.4); break; }
    case 'strong': { gym(t); const hk = K('v13', 6, .2) * (1 - K('v13', 7, .3)), hit = K('v13', 6, .08) > .5 && K('v13', 8, .1) < 1; push(540, 1300, 1.0 + .04 * hk, hk > .5 ? Math.sin(t * 60) * 8 : 0, 0); bag2(t, 720, 880, hit ? 1 : 0);
      fighter(380, 1560, .9, { ...ME, dir: 1, punch: hk, side: 1, turn: .6, look: [.8, 0], brow: -.8, mouth: 'flat' }); if (hk > .8) { for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; line([[640 + Math.cos(a) * 60, 930 + Math.sin(a) * 60], [640 + Math.cos(a) * 160, 930 + Math.sin(a) * 160]], 10, '#ffd23a'); } }
      if (t > WT('v13', 8)) { readout(540, 470, '100%', '#3aff7a'); stamp('РУКА ДЕРЖИТ', 540, 640, -.05, WT('v13', 9), t, 60); } vignette(.4); break; }
    case 'call': { g.fillStyle = '#16244a'; g.fillRect(0, 0, W, H); glowAt(540, 1500, 600, 'rgba(255,200,80,.3)'); belt(540, 1480, .9, 0);
      g.save(); g.translate(540, 800); g.rotate(Math.sin(t * 40) * .03); phone(0, 0, 1.3, 0, () => { g.fillStyle = '#0e1a34'; g.fillRect(-114, -236, 228, 472); textC('UFC', 0, -160, 50, '#ff3b2b', 900); textC('БОЙ ЗА ПОЯС', 0, -70, 30, '#ffd23a', 900); textC('vs ПАЛАЧ', 0, -20, 30, '#fff', 900); textC('ЧЕРЕЗ 2 МЕС.', 0, 40, 24, '#fff', 900); P(E(-60, 160, 34, 34), '#3ac85a', 0); P(E(60, 160, 34, 34), '#e83a3a', 0); }); g.restore(); vignette(.5); break; }
    case 'league': { g.fillStyle = '#1a1420'; g.fillRect(0, 0, W, H); glowAt(540, 800, 700, 'rgba(90,200,90,.2)'); contractSheet(620, 700, .9, K('v17', 7, .4)); cash(860, 1230, .7); cash(660, 1280, .6);
      kid(240, 1120, .85, { ...ME, hood: '#2a3a5a', look: [.8, -.4], brow: .5, mouth: 'flat' }); vignette(.5); break; }
    case 'choice': { g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H); break; }
  }
  g.restore();
}
function cardA(t, x, y, w, h) {   // А: the title fight — the cage, Палач with the belt across from the hero
  const sc = (h - 130) / 760; g.save(); g.translate(x + (w - W * sc) / 2, y); g.scale(sc, sc); g.translate(0, -1080); cage(t, () => { fighter(330, 1800, 1.0, { ...ME, dir: 1, turn: .6, look: [.8, 0], brow: -.8, mouth: 'flat' }); fighter(760, 1800, 1.0, { ...PALACH, dir: -1, turn: -.6, look: [-.8, 0], mouth: 'smile' }); belt(545, 980, .6, Math.sin(t * 3) * .05); }, { noBar: true }); g.restore(); }
function cardB(t, x, y, w, h) {   // Б: the million — a contract, cash, the hero walking away from the UFC sign
  g.fillStyle = '#1a1420'; g.fillRect(x, y, w, h); glowAt(x + w * .3, y + h * .4, 300, 'rgba(90,200,90,.3)'); contractSheet(x + 230, y + 250, .5, 1); cash(x + 230, y + 470, .55);
  g.save(); g.globalAlpha = .45; textC('UFC', x + w - 200, y + 120, 70, '#ff3b2b', 900); line([[x + w - 290, y + 80], [x + w - 110, y + 160]], 10, '#fff'); g.restore(); civ(x + w - 200, y + h - 20, .5, { face: { look: [.6, 0], brow: .2, mouth: 'flat' } }); }
function choice2(t) {   // the safe-zone choice screen: two illustrated cards, the letters centred in their circles
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 70px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('ЧТО ТЫ ВЫБЕРЕШЬ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('ЧТО ТЫ ВЫБЕРЕШЬ?', W / 2 - 70, 250); g.restore();
  const C = [['А', 'БОЙ ЗА ПОЯС С ПАЛАЧОМ', '#e8443c', cardA], ['Б', 'МИЛЛИОН, НО УЙТИ ИЗ UFC', '#2a7ae8', cardB]];
  C.forEach(([Lt, txt, col, draw], i) => { const t0 = VO10().t + [0, OPTB()][i], uu = eo(seg(t, t0, t0 + .4)); if (uu <= 0) return; const x = 80, y = 320 + i * 600, w = W - 220, h = 570;
    g.save(); g.globalAlpha = uu; g.translate(0, 40 * (1 - uu)); rr(x, y, w, h, 34); g.save(); g.clip(); draw(t, x, y, w, h); g.restore();
    rr(x, y, w, h, 34); g.lineWidth = 9; g.strokeStyle = '#000'; g.stroke(); rr(x, y + h - 130, w, 130, 0); g.save(); g.clip(); g.fillStyle = 'rgba(8,8,14,.85)'; g.fillRect(x, y + h - 130, w, 130); g.restore();
    g.beginPath(); g.arc(x + 80, y + h - 65, 46, 0, TAU); g.fillStyle = col; g.fill(); g.lineWidth = 6; g.strokeStyle = '#000'; g.stroke(); g.font = '900 60px Rubik'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff'; const mL = g.measureText(Lt); g.fillText(Lt, x + 80, y + h - 65 + (mL.actualBoundingBoxAscent - mL.actualBoundingBoxDescent) / 2);
    g.font = '900 36px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(txt, x + 150, y + h - 65); g.restore(); });
  const fk = ss(seg(t, VO10().t + (DURS.v10 ?? 4.5) + .2, VO10().t + (DURS.v10 ?? 4.5) + .7)); g.save(); g.globalAlpha = fk; g.font = '900 46px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000';
  g.strokeText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.fillStyle = '#ffd23a'; g.fillText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.restore();
}
const CAPY = t => .72;
const CHAP = { recap: '01 · ВЫБОР', surgery: '02 · ОПЕРАЦИЯ', doctor: '02 · ОПЕРАЦИЯ', tvroom: '03 · ЧУЖОЙ БОЙ', tvko: '03 · ЧУЖОЙ БОЙ', champ: '03 · ЧУЖОЙ БОЙ', taunt: '04 · ВЫЗОВ', comments: '04 · ВЫЗОВ', cast: '05 · НА ДНЕ', weak: '05 · НА ДНЕ',
  door: '06 · ТРЕНЕР', gloves: '06 · ТРЕНЕР', rehab: '07 · ВОЗВРАЩЕНИЕ', strong: '07 · ВОЗВРАЩЕНИЕ', call: '08 · ВЫБОР', league: '08 · ВЫБОР', choice: '' };
function clock(t) {
  const sh = shotAt(t), tag = { recap: 'СЕРИЯ 5', surgery: 'ДЕНЬ 1', doctor: 'ДЕНЬ 2', tvroom: 'МЕСЯЦ 3', tvko: 'МЕСЯЦ 3', champ: 'МЕСЯЦ 3', taunt: 'МЕСЯЦ 3', comments: 'МЕСЯЦ 3', cast: 'МЕСЯЦ 3', weak: 'МЕСЯЦ 4', door: 'МЕСЯЦ 4', gloves: 'МЕСЯЦ 4', rehab: 'МЕСЯЦЫ 4–6', strong: 'МЕСЯЦ 6', call: 'МЕСЯЦ 6', league: 'МЕСЯЦ 6' }[sh] || '';
  if (sh === 'choice') return;
  g.save(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 4; const m = 56, c = 46;
  for (const [x, y, dx, dy] of [[m, 150, 1, 1], [W - m, 150, -1, 1], [m, H - 300, 1, -1], [W - m, H - 300, -1, -1]]) { g.beginPath(); g.moveTo(x, y + dy * c); g.lineTo(x, y); g.lineTo(x + dx * c, y); g.stroke(); }
  g.font = '700 30px Rubik'; g.letterSpacing = '4px'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 6; g.strokeStyle = 'rgba(0,0,0,.6)';
  const Tx = (txt, x, y, al, col) => { g.textAlign = al; g.strokeText(txt, x, y); g.fillStyle = col; g.fillText(txt, x, y); };
  Tx('ПУТЬ НАВЕРХ · 6', m + 20, 190, 'left', 'rgba(255,255,255,.85)'); Tx(tag, W - m - 100, 190, 'right', '#ffc83a'); Tx(CHAP[sh] || '', m + 20, H - 340, 'left', 'rgba(255,255,255,.8)'); g.letterSpacing = '0px';
  P(R(m, H - 310, W - 2 * m, 5, 2), 'rgba(255,255,255,.18)', 0); P(R(m, H - 310, (W - 2 * m) * clamp(t / T.choice, 0, 1), 5, 2), '#ffc83a', 0); g.restore();
}
function epEvents() {
  const ev = [{ t: WT('v1', 2), type: 'pop' }, { t: b0('surgery'), type: 'heart', d: b1('doctor') - b0('surgery') }, { t: WT('v2', 8), type: 'click' }, { t: WT('v2', 8) + .2, type: 'click' },
    { t: b0('tvroom'), type: 'crowd', d: b1('champ') - b0('tvroom'), chant: 1 }, { t: b0('tvko') + (b1('tvko') - b0('tvko')) * .45, type: 'hit' }, { t: b0('champ') + .1, type: 'sting' },
    { t: b0('taunt') + .1, type: 'sting' }, { t: b0('cast'), type: 'heart', d: b1('weak') - b0('cast') }, { t: WT('v9', 3), type: 'thud' }, { t: WT('v9', 3) + .3, type: 'thud' }, { t: WT('v9', 4) + .2, type: 'creak', d: 1.0 },
    { t: b0('rehab'), type: 'beat', d: b1('strong') - b0('rehab'), bpm: 124 }, { t: WT('v13', 6) + .2, type: 'hit' }, { t: WT('v13', 9), type: 'pop' }, { t: b0('call') + .1, type: 'ring', d: 1.2 }, { t: b0('league') + .2, type: 'sting' }];
  for (const at of [1.0, 1.8, 2.6, 3.2]) ev.push({ t: b0('comments') + at, type: 'pop' });
  return ev;
}
