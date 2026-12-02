// ---------------------------------------------------------------- episode 7: the title fight with Палач
const UP = -280;   // fight scenes are lifted so the faces stay above the subtitles (the safe zone)
function fightCage(t, draw) { cage(t, () => { g.save(); g.translate(0, UP); draw(); g.restore(); }, { noBar: true }); }
function countFingers(x, y, n) { g.save(); g.translate(x, y); P(R(-60, -10, 120, 120, 40), '#e8c0a0', 6); for (let i = 0; i < Math.min(5, n); i++) P(R(-60 + i * 25, -100 + Math.abs(i - 2) * 8, 22, 100, 11), '#e8c0a0', 5); g.restore(); }
function scene(t) {
  const s = shotAt(t), u = clamp(seg(t, b0(s), b1(s)), 0, 1), K = (id, i, d = .25) => ss(seg(t, WT(id, i) - .05, WT(id, i) + d)), dt = t - b0(s); g.save();
  switch (s) {
    case 'recap': { g.save(); g.beginPath(); g.rect(0, 0, 540, H); g.clip(); g.fillStyle = '#2a0c10'; g.fillRect(0, 0, W, H); glowAt(270, 900, 500, 'rgba(255,60,40,.35)'); fighter(270, 1600, .95, { ...ME, dir: 1, turn: .6, look: [.6, 0], brow: -.8, mouth: 'flat' }); belt(270, 1010, .5, 0); g.restore();
      g.save(); g.beginPath(); g.rect(540, 0, 540, H); g.clip(); g.fillStyle = '#12201a'; g.fillRect(0, 0, W, H); civ(810, 1600, .95, { face: { look: [-.3, .2], brow: .4, mouth: 'flat' } }); textC('$1 000 000', 810, 980, 56, '#5ac85a', 900); shade(.6); g.restore();
      line([[540, 0], [540, H]], 10, '#fff'); textC('БОЙ ЗА ПОЯС', 270, 420, 58, '#ffc83a', 900); textC('МИЛЛИОН', 810, 420, 60, 'rgba(255,255,255,.4)', 900); stamp('ВЫ ВЫБРАЛИ А', 300, 760, -.06, WT('v1', 2), t, 64); vignette(.4); break; }
    case 'camp': { gym(t); const hit = Math.max(0, Math.sin(t * 7)); coach(760, 1560, .85, { pads: [[640, 960], [650, 1060]], look: [-.7, 0], mouth: talkM(t, Math.sin(t * 2) > 0) }); fighter(380, 1560, .9, { ...ME, dir: 1, punch: hit, side: Math.sin(t * 3.5) > 0 ? 1 : -1, turn: .6, look: [.8, 0], brow: -.6, sweat: true });
      calendar(880, 420, .55, 'НЕДЕЛЯ', String(Math.min(8, 1 + Math.floor(u * 8)))); vignette(.4); break; }
    case 'weighin': { pressWall(t); push(540, 1000, lerp(1.0, 1.08, u)); P(R(380, 1330, 320, 40, 10), '#2a2a30', 6); readout(540, 470, '70.0', '#3aff7a'); textC('КГ', 700, 470, 40, '#fff', 900);
      fighter(330, 1520, .8, { ...ME, dir: 1, turn: .6, look: [.8, 0], brow: -.7, mouth: 'flat', guard: false }); fighter(700 - K('v3', 3, .6) * 120, 1520, .85, { ...PALACH, dir: -1, turn: -.6, look: [-.8, 0], mouth: 'smirk', guard: false }); flashes(t, 6); vignette(.45); break; }
    case 'whisper': { pressWall(t); shade(.35); push(540, 900, lerp(1.0, 1.06, u)); const on = t > VO.find(v => v.id === 'v4').t && t < VEND('v4');
      kid(560, 900, 2.2, { ...PALACH, hood: '#141414', look: [-.3, .1], mouth: talkM(t, on), open: .5, brow: -.7 }); g.save(); g.globalAlpha = .9; P(R(110, 360, 300, 110, 24), 'rgba(16,20,30,.92)', 4, 'rgba(255,255,255,.25)'); textC('ШЁПОТОМ…', 260, 415, 38, '#ff6a6a', 900); g.restore(); vignette(.55); break; }
    case 'walkout': { push(540, 1200, lerp(1.0, 1.08, u)); cage(t, () => { g.save(); g.translate(0, UP); fighter(540, 1820, 1.05, { ...PALACH, guard: false, turn: .2, look: [0, 0], mouth: 'smirk' }); belt(560, 1310, .5, -.4); g.restore(); }, { noBar: true });
      textC('20 000 ЗРИТЕЛЕЙ', 540, 330, 46, '#ffc83a', 900); vignette(.5); break; }
    case 'r1': { const d2 = dt % 2.0, p = exchange(d2, [[.1, 'him', 1], [.5, 'him', 1], [.9, 'him', 1], [1.4, 'me', -1]]); p.meX = 330; p.himX = 740; push(540, 1300, 1.06, p.shake ? 8 * Math.sin(t * 60) : 0, 0);
      fightCage(t, () => duo(t, { ...p, meBruise: .5 }, PALACH)); g.setTransform(1, 0, 0, 1, 0, 0); if (p.meHit > .5) glowAt(420, 1050 + UP + 280, 160, 'rgba(255,30,40,.6)', 1); textC('РАУНД 1', 540, 330, 50, '#fff', 900); vignette(.5); break; }
    case 'down': { const kd = K('v7', 3, .4); if (kd < 1) { const d2 = dt % 2.0, p = exchange(d2, [[.2, 'him', 1]]); push(540, 1300, 1.06); fightCage(t, () => duo(t, { ...p, meHit: Math.max(p.meHit, kd), meX: 330, himX: 740, meBlood: .5 }, PALACH)); }
      else { cage(t, () => { g.save(); g.translate(0, UP); fighter(900, 1700, .85, { ...PALACH, dir: -1, turn: -.6, look: [-.8, .4], mouth: 'smirk', guard: false }); referee(560, 1700, .85, true); g.save(); g.translate(930, 1830); g.rotate(-1.5); fighter(0, 0, .82, { ...ME, turn: .3, closed: true, mouth: 'o', blood: 1, bruise: 1 }); g.restore(); g.restore(); }, { noBar: true }); }
      g.setTransform(1, 0, 0, 1, 0, 0); textC('РАУНД 2', 540, 330, 50, '#fff', 900); vignette(.55); break; }
    case 'count': { cage(t, () => { g.save(); g.translate(0, UP); referee(600, 1700, .85, true); g.save(); g.translate(930, 1830); g.rotate(-1.5); fighter(0, 0, .82, { ...ME, turn: .3, closed: t < WT('v8', 7), mouth: 'flat', blood: 1, bruise: 1 }); g.restore(); g.restore(); }, { noBar: true }); g.setTransform(1, 0, 0, 1, 0, 0);
      const n = t < WT('v8', 1) ? 1 : t < WT('v8', 2) ? 2 : 3; countFingers(820, 700, n); readout(540, 470, String(n), '#ffffff');
      if (t > WT('v8', 7) - .1) { g.save(); g.globalAlpha = .92; P(R(80, 560, 560, 140, 30), '#ffffff', 6); textC('«ДВУМЯ, СЫНОК!»', 360, 630, 48, '#1a2a6a', 900); g.restore(); coach(170, 1050, .55, { look: [.7, -.2], mouth: 'o' }); }
      g.filter = 'none'; shade(.15, '40,0,0'); vignette(.6); break; }
    case 'getup': { const k = ss(seg(u, 0, .45)); cage(t, () => { g.save(); g.translate(0, UP); fighter(780, 1800, 1.0, { ...PALACH, dir: -1, turn: -.6, look: [-.8, 0], mouth: 'smile', guard: false }); g.save(); g.translate(lerp(930, 330, k), lerp(1830, 1800, k)); g.rotate(-1.5 * (1 - k)); fighter(0, 0, lerp(.82, 1.0, k), { ...ME, dir: 1, turn: .6, look: [.8, 0], brow: -.9, mouth: 'flat', blood: 1, bruise: 1 }); g.restore(); g.restore(); }, { noBar: true });
      g.setTransform(1, 0, 0, 1, 0, 0); readout(540, 470, '7', '#ffc83a'); vignette(.5); break; }
    case 'r3': { const c = combo(dt % 2.4, [[.1, 'jab', .35], [.55, 'cross', .45]]); push(540, 1300, 1.06, c.hit ? 8 * Math.sin(t * 60) : 0, 0); fightCage(t, () => duo(t, { me: c.me, him: { punch: 0 }, himHit: c.hit, himX: 740, meX: 330, meBlood: .5, himBlood: .4 }, PALACH));
      g.setTransform(1, 0, 0, 1, 0, 0); textC('РАУНД 3', 540, 330, 50, '#fff', 900); if (t > WT('v11', 8)) stamp('РУКА ДЕРЖИТ', 540, 470, -.04, WT('v11', 8), t, 56); vignette(.5); break; }
    case 'ko': { const tI = WT('v12', 3) + .1, FZ = .55, fr = t >= tI && t < tI + FZ, v = t < tI ? t : fr ? tI + .02 : t - FZ; if (fr) g.filter = 'grayscale(1) contrast(1.3)';
      if (v < tI - .75) { const c = combo(v - b0('ko'), [[.1, 'hook', .45], [.6, 'upper', .45]]); push(540, 1300, 1.06); fightCage(t, () => duo(t, { me: c.me, him: { punch: 0 }, himHit: c.hit, himX: 740, meX: 330, meBlood: .5 }, { ...PALACH, guard: false })); g.setTransform(1, 0, 0, 1, 0, 0); }
      else { cage(t, null, { noBar: true }); g.save(); g.translate(0, UP); finishAt(v, tI, { ...PALACH, guard: false }, 'upper', { blood: 1, meBlood: .5 }); g.restore(); P(R(0, H + UP - 4, W, -UP + 8), '#e4e4e8', 0); g.save(); g.strokeStyle = 'rgba(20,20,26,.28)'; g.lineWidth = 4; for (let x = -1200; x < W + 1200; x += 70) { g.beginPath(); g.moveTo(x, H + UP); g.lineTo(x + 280, H); g.stroke(); g.beginPath(); g.moveTo(x + 280, H + UP); g.lineTo(x, H); g.stroke(); } g.restore(); } g.filter = 'none';
      if (fr) { g.fillStyle = 'rgba(200,0,24,.22)'; g.fillRect(0, 0, W, H); for (let i = 0; i < 28; i++) { const a = i / 28 * TAU + .1; line([[650 + Math.cos(a) * 260, 900 + Math.sin(a) * 260], [650 + Math.cos(a) * 1400, 900 + Math.sin(a) * 1400]], 6, 'rgba(255,255,255,.35)'); } }
      vignette(.5); break; }
    case 'champ': { cage(t, () => { g.save(); g.translate(0, UP); g.save(); g.translate(150, 1840); g.rotate(1.5); fighter(0, 0, .8, { ...PALACH, closed: true, mouth: 'o', blood: 1 }); g.restore(); referee(760, 1760, .85, true); fighter(400, 1800, 1.0, { ...ME, raise: 1, turn: .3, look: [.2, -.4], mouth: 'o', open: .8, blood: .5 }); g.restore(); }, { noBar: true });
      g.setTransform(1, 0, 0, 1, 0, 0); bigLabel('НОКАУТ!', 'НОВЫЙ ЧЕМПИОН', ss(seg(u, .25, .35))); vignette(.5); break; }
    case 'belt': { cage(t, () => { g.save(); g.translate(0, UP); fighter(400, 1800, 1.05, { ...ME, raise: 1, turn: .4, look: [.2, -.3], mouth: 'smile', blood: .5 }); belt(400, 1190, .6, Math.sin(t * 3) * .05); coach(720, 1800, .95, { look: [-.6, -.3], cheer: true, mouth: 'smile' }); g.restore(); }, { noBar: true });
      for (let i = 0; i < 40; i++) { const y = (dt * (300 + hash(i) * 300) + hash(i * 3) * 900) % 1500; P(R(hash(i * 7) * W, y, 16, 26), ['#ffd23a', '#ff4a3a', '#fff'][i % 3], 0); } vignette(.45); break; }
    case 'rematch': { pressWall(t); shade(.3); push(540, 900, lerp(1.0, 1.06, u)); kid(540, 880, 2.2, { ...PALACH, hood: '#141414', look: [0, .1], mouth: 'o', open: .9, brow: -1, bruise: 1, blood: 1 }); mic(603, 1056, 1.8, -.45); P(E(672, 1202, 58, 54), PALACH.skin, 6);
      stamp('РЕВАНШ!', 540, 380, -.06, WT('v15', 6), t, 66); vignette(.55); break; }
    case 'offer': { g.fillStyle = '#16244a'; g.fillRect(0, 0, W, H); glowAt(540, 900, 700, 'rgba(255,200,80,.25)'); boss(330, 1600, 1.0, { look: [.6, 0], mouth: talkM(t, true) }); belt(760, 760, .55, -.1); belt(760, 1020, .55, .1); textC('×2', 760, 1220, 90, '#ffc83a', 900); vignette(.5); break; }
    case 'choice': { g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H); break; }
  }
  g.restore();
}
function cardA(t, x, y, w, h) {   // А: the rematch — the cage, Палач (bruised, angry) facing the champion with the belt
  const sc = (h - 130) / 760; g.save(); g.translate(x + (w - W * sc) / 2, y); g.scale(sc, sc); g.translate(0, -1080); cage(t, () => { fighter(330, 1800, 1.0, { ...ME, dir: 1, turn: .6, look: [.8, 0], brow: -.6, mouth: 'flat' }); belt(330, 1240, .45, 0); fighter(760, 1800, 1.0, { ...PALACH, dir: -1, turn: -.6, look: [-.8, 0], mouth: 'o', brow: -1, bruise: 1 }); }, { noBar: true }); g.restore(); }
function cardB(t, x, y, w, h) {   // Б: the next weight class — two belts, a bigger opponent's silhouette
  g.fillStyle = '#16244a'; g.fillRect(x, y, w, h); glowAt(x + w / 2, y + h * .4, 300, 'rgba(255,200,80,.35)'); belt(x + 230, y + 170, .35, -.1); belt(x + 230, y + 300, .35, .1);
  g.save(); g.globalAlpha = .85; fighter(x + w - 200, y + h - 140, .62, { ...MOLOT, guard: true, turn: -.4 }); g.restore(); textC('+1 ВЕС', x + 230, y + 400, 44, '#ffc83a', 900); }
function choice2(t) {
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 70px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('ЧТО ТЫ ВЫБЕРЕШЬ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('ЧТО ТЫ ВЫБЕРЕШЬ?', W / 2 - 70, 250); g.restore();
  const C = [['А', 'РЕВАНШ С ПАЛАЧОМ', '#e8443c', cardA], ['Б', 'ВТОРОЙ ПОЯС В НОВОМ ВЕСЕ', '#2a7ae8', cardB]];
  C.forEach(([Lt, txt, col, draw], i) => { const t0 = VO10().t + [0, OPTB()][i], uu = eo(seg(t, t0, t0 + .4)); if (uu <= 0) return; const x = 80, y = 320 + i * 600, w = W - 220, h = 570;
    g.save(); g.globalAlpha = uu; g.translate(0, 40 * (1 - uu)); rr(x, y, w, h, 34); g.save(); g.clip(); draw(t, x, y, w, h); g.restore();
    rr(x, y, w, h, 34); g.lineWidth = 9; g.strokeStyle = '#000'; g.stroke(); rr(x, y + h - 130, w, 130, 0); g.save(); g.clip(); g.fillStyle = 'rgba(8,8,14,.85)'; g.fillRect(x, y + h - 130, w, 130); g.restore();
    g.beginPath(); g.arc(x + 80, y + h - 65, 46, 0, TAU); g.fillStyle = col; g.fill(); g.lineWidth = 6; g.strokeStyle = '#000'; g.stroke(); g.font = '900 60px Rubik'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff'; const mL = g.measureText(Lt); g.fillText(Lt, x + 80, y + h - 65 + (mL.actualBoundingBoxAscent - mL.actualBoundingBoxDescent) / 2);
    g.font = '900 36px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(txt, x + 150, y + h - 65); g.restore(); });
  const fk = ss(seg(t, VO10().t + (DURS.v10 ?? 4.5) + .2, VO10().t + (DURS.v10 ?? 4.5) + .7)); g.save(); g.globalAlpha = fk; g.font = '900 46px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000';
  g.strokeText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.fillStyle = '#ffd23a'; g.fillText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.restore();
}
const CAPY = t => .72;
const CHAP = { recap: '01 · ВЫБОР', camp: '02 · ЛАГЕРЬ', weighin: '03 · ВЗВЕШИВАНИЕ', whisper: '03 · ВЗВЕШИВАНИЕ', walkout: '04 · БОЙ', r1: '04 · БОЙ', down: '04 · БОЙ', count: '04 · БОЙ', getup: '04 · БОЙ', r3: '04 · БОЙ', ko: '04 · БОЙ', champ: '05 · ПОЯС', belt: '05 · ПОЯС', rematch: '06 · ЧТО ДАЛЬШЕ', offer: '06 · ЧТО ДАЛЬШЕ', choice: '' };
function clock(t) {
  const sh = shotAt(t), tag = { recap: 'СЕРИЯ 6', camp: 'ДО БОЯ 8 НЕДЕЛЬ', weighin: 'ДО БОЯ 1 ДЕНЬ', whisper: 'ДО БОЯ 1 ДЕНЬ', walkout: 'ДЕНЬ БОЯ', r1: 'РАУНД 1', down: 'РАУНД 2', count: 'РАУНД 2', getup: 'РАУНД 2', r3: 'РАУНД 3', ko: 'РАУНД 3', champ: 'РАУНД 3', belt: 'ЧЕМПИОН', rematch: 'ПОСЛЕ БОЯ', offer: 'ПОСЛЕ БОЯ' }[sh] || '';
  if (sh === 'choice') return;
  g.save(); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 4; const m = 56, c = 46;
  for (const [x, y, dx, dy] of [[m, 150, 1, 1], [W - m, 150, -1, 1], [m, H - 300, 1, -1], [W - m, H - 300, -1, -1]]) { g.beginPath(); g.moveTo(x, y + dy * c); g.lineTo(x, y); g.lineTo(x + dx * c, y); g.stroke(); }
  g.font = '700 30px Rubik'; g.letterSpacing = '4px'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 6; g.strokeStyle = 'rgba(0,0,0,.6)';
  const Tx = (txt, x, y, al, col) => { g.textAlign = al; g.strokeText(txt, x, y); g.fillStyle = col; g.fillText(txt, x, y); };
  Tx('ПУТЬ НАВЕРХ · 7', m + 20, 190, 'left', 'rgba(255,255,255,.85)'); Tx(tag, W - m - 100, 190, 'right', '#ffc83a'); Tx(CHAP[sh] || '', m + 20, H - 340, 'left', 'rgba(255,255,255,.8)'); g.letterSpacing = '0px';
  P(R(m, H - 310, W - 2 * m, 5, 2), 'rgba(255,255,255,.18)', 0); P(R(m, H - 310, (W - 2 * m) * clamp(t / T.choice, 0, 1), 5, 2), '#ffc83a', 0); g.restore();
}
function epEvents() {
  const ev = [{ t: WT('v1', 2), type: 'pop' }, { t: b0('camp'), type: 'beat', d: b1('camp') - b0('camp'), bpm: 124 }, { t: b0('weighin') + .2, type: 'pop' }, { t: b0('whisper'), type: 'heart', d: b1('whisper') - b0('whisper') },
    { t: b0('walkout'), type: 'crowd', d: b1('belt') - b0('walkout'), chant: 1 }, { t: b0('walkout') + .1, type: 'sting' }, { t: WT('v7', 3), type: 'hit' }, { t: b0('count'), type: 'heart', d: b1('getup') - b0('count') },
    { t: WT('v12', 3) + .1, type: 'hit' }, { t: b0('champ') + .3, type: 'sting' }, { t: WT('v15', 6), type: 'pop' }, { t: b0('offer') + .2, type: 'sting' }];
  for (let x = b0('r1') + .2; x < b1('r1'); x += 2.0) for (const at of [.1, .5, .9, 1.4]) if (x + at < b1('r1')) ev.push({ t: x + at + .15, type: 'thud' });
  for (let x = b0('r3'); x < b1('r3'); x += 2.4) for (const at of [.25, .75]) if (x + at < b1('r3')) ev.push({ t: x + at, type: 'thud' });
  return ev;
}
