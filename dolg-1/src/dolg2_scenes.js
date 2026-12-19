// ---------------------------------------------------------------- «Долг» · серия 1: shots (heads stay above the subtitle line, y < 1240)
function scene(t) {
  const s = shotAt(t), u = clamp(seg(t, b0(s), b1(s)), 0, 1), dt = t - b0(s); g.save();
  switch (s) {
    case 'hook': { hallBg(t, .55); glowAt(540, 900, 700, 'rgba(232,52,62,.28)'); push(540, 1200, lerp(1, 1.04, u));
      person(540, 1640, .95, { ...HERO, face: { ...HF, brow: .9, mouth: 'flat', look: [0, -.4], tremble: t } });
      const n = clamp((t - WT('v1', 8)) / .9, 0, 1); bigText(money(10000000 * eo(n)), 610, 104, '#fff', ss(seg(t, WT('v1', 8) - .1, WT('v1', 8) + .1)));
      stampT('7 ДНЕЙ', 440, 120, '#ff3b4e', WT('v1', 4), t); if (t > WT('v1', 11)) stampT('ИНАЧЕ…', 770, 80, '#ffd23a', WT('v1', 11), t, .04); break; }
    case 'garage': { garageExt(t); const ph = t > WT('v2', 8) - .3; person(300, 1560, .8, { ...HERO, armR: ph ? [380, 1110] : undefined, face: { ...HF, brow: .7, mouth: 'flat', look: [.3, 0] } });
      if (ph) P(R(366, 1060, 34, 80, 8), '#1b1b22', 5);
      const a = ss(seg(t, WT('v2', 8) - .2, WT('v2', 8))); if (a > 0) { g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 160); phoneBig(560, 620, 420, 640, (x, y, w, h) => { g.fillStyle = '#14161e'; g.fillRect(x, y, w, h); P(E(x + w / 2, y + 200, 90, 90), '#3a3f4a', 5); textC('П', x + w / 2, y + 202, 80, '#fff', 900); textC('Папа', x + w / 2, y + 360, 56, '#fff', 900);
        textC('Абонент недоступен', x + w / 2, y + 430, 30, '#ff5a4a', 700); P(E(x + w / 2, y + 550, 54, 54), '#e8443c', 0); }); g.restore(); } break; }
    case 'kitchen': { kitchenBg(t); const lie = t > WT('v3', 6);
      girl(330, 1560, .74, { arm: [440, 1300], face: { mouth: Math.sin(t * 5) > 0 ? 'smile' : 'o', open: .4, look: [.6, .2] } });
      person(770, 1600, .84, { ...HERO, armL: [640, 1290], face: { ...HF, mouth: lie ? 'flat' : 'smile', brow: lie ? .7 : 0, look: [-.8, .2] } });
      P(R(110, 1300, 860, 36, 10), '#8a5a3a', 7); P(R(140, 1336, 800, 300, 0), '#e8e0cc', 6); for (let i = 0; i < 8; i++) P(R(140 + i * 100, 1336, 50, 300, 0), 'rgba(216,50,42,.25)', 0);   // the table with a checked cloth
      for (const px of [440, 640]) { P(E(px, 1296, 80, 18), '#fbf8f0', 5); P(E(px, 1286, 52, 12), '#f4ecd8', 3); for (let i = 0; i < 6; i++) P(E(px - 30 + i * 12, 1282 + (i % 2) * 5, 6, 4), '#e8843a', 0); P(E(px + 18, 1278, 16, 9), '#a8643a', 3); }
      mugOf(860, 1258, .42); break; }
    case 'knock': { hallBg(t, .35); frontDoor(380, 420, 400, 880, 0); glowAt(580, 1300, 300, 'rgba(255,240,200,.45)'); P(R(380, 1294, 400, 8, 0), '#ffe8b0', 0); for (let i = 0; i < 3; i++) P(E(470 + i * 110, 1306, 36, 8), 'rgba(0,0,0,.85)', 0);
      person(880, 1560, .7, { ...HERO, face: { ...HF, brow: .9, mouth: 'o', open: .5, look: [-1, 0], turn: -.4 } });
      for (let i = 0; i < 3; i++) { const at = WT('v4', 1) + i * .32; shakeAt(t, at, 26, .25); stampT('ТУК!', 560 + i * 170, 110, '#fff', at, t, (i - 1) * .12, 220 + (i % 2) * 60); } break; }
    case 'door': { const o = ss(seg(dt, 0, .6)); hallBg(t, .3); frontDoor(330, 360, 500, 940, o, o);
      g.save(); g.beginPath(); g.rect(330, 360, 500, 940); g.clip();   // the three stand on the landing, at the threshold
      person(440, 1300, .6, { ...BYK, face: { ...BYF, brow: -.6, mouth: 'flat' } }); person(730, 1300, .58, { ...NEMOY, face: { ...NMF, mouth: 'flat' } });
      person(585, 1312, .64, { ...SHAKAL, face: { ...SHF, mouth: 'smile', brow: -.5 } }); g.restore();
      if (t > WT('v5', 8)) goldGlint(585 + 13 * .64, 1312 - 520 * .64 + 66 * .64, t, ss(seg(t, WT('v5', 8), WT('v5', 8) + .2)));
      heroBack(170, 2160, 1.1); nameTag('ШАКАЛ', 70, 370, ss(seg(t, WT('v5', 3), WT('v5', 3) + .2))); nameTag('БЫК', 70, 460, ss(seg(t, WT('v5', 12), WT('v5', 12) + .2)), '#c8c8c8'); nameTag('НЕМОЙ', 70, 550, ss(seg(t, WT('v5', 14), WT('v5', 14) + .2)), '#c8c8c8'); break; }
    case 'shakal': case 'paper': { hallBg(t, .3); frontDoor(120, 220, 840, 1500, 1, 1); g.save(); g.beginPath(); g.rect(120, 220, 840, 1500); g.clip();
      if (s === 'shakal') { person(250, 1560, 1.0, { ...BYK, face: { ...BYF, brow: -.6, mouth: 'flat' } }); person(880, 1560, .96, { ...NEMOY, face: { ...NMF, mouth: 'flat', look: [-.5, 0] } }); } g.restore();
      const talk = sayOn(t, 'v6') || sayOn(t, 'v8'), x = s === 'paper' ? 720 : 540, sc = 1.2, yf = 1700;
      person(x, yf, sc, { ...SHAKAL, armL: s === 'paper' ? [330, 1100] : undefined, face: { ...SHF, mouth: talk ? talkM(t, true) : 'smile', brow: -.5, look: s === 'paper' ? [-.6, 0] : [0, .2] } }); goldGlint(x + 13 * sc, yf - 520 * sc + 66 * sc, t, .8);
      if (s === 'paper') receipt(330, 760, .82, -.05, clamp((t - WT('v7', 3)) / .7, 0, 1), ss(seg(t, WT('v7', 4), WT('v7', 4) + .3))); break; }
    case 'threat': { hallBg(t, .3); frontDoor(330, 360, 500, 940, 1, 1);
      person(330, 1700, 1.05, { ...SHAKAL, armR: t > WT('v8', 3) ? [650, 1060] : undefined, face: { ...SHF, mouth: talkM(t, sayOn(t, 'v8')), brow: -.6, look: [1, 0] } }); goldGlint(330 + 13 * 1.05, 1700 - 520 * 1.05 + 66 * 1.05, t, .7);
      person(820, 1660, .92, { ...HERO, face: { ...HF, brow: 1, mouth: 'o', open: .6, look: [-1, 0], tremble: t } }); stampT('7 ДНЕЙ', 470, 110, '#ff3b4e', WT('v8', 0), t); break; }
    case 'mug': { hallBg(t, .3); frontDoor(120, 220, 840, 1500, 1, 1); const at = WT('v9', 5) + .15, k = clamp((t - at) / .6, 0, 1), hold = t < at;
      person(500, 1760, 1.15, { ...BYK, armR: [820, 780], face: { ...BYF, brow: -.7, mouth: k > 0 ? 'smile' : 'flat', look: [.6, -.3] } });
      if (k < 1) mugOf(830, lerp(740, 1720, k * k), .95, k * k * 2.5); else { shakeAt(t, at + .6, 30, .3); shards(830, 1720, clamp((t - at - .6) / .5, 0, 1)); }
      if (t > at + .6) stampT('ДЗЫНЬ!', 1520, 90, '#fff', at + .6, t); break; }
    case 'mute': { hallBg(t, .25); kidDoor(640, 420, 340, 880); glowAt(810, 860, 380, 'rgba(255,40,60,.25)'); push(540, 1000, lerp(1, 1.04, u));
      person(330, 1660, 1.0, { ...NEMOY, face: { ...NMF, mouth: 'flat', look: [1, 0], turn: .3 } }); break; }
    case 'slam': { hallBg(t, .3); const at = WT('v12', 1); g.save(); shakeAt(t, at, 40, .4); frontDoor(330, 360, 500, 940, 0); g.restore(); if (t > at && t < at + .08) { g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(0, 0, W, H); }
      person(540, 1640, .95, { ...HERO, face: { ...HF, brow: .9, mouth: 'flat', look: [0, .2], tremble: t } }); const c = ss(seg(t, WT('v12', 2), WT('v12', 2) + .2));
      if (c > 0) { const left = 7 * 86400 - Math.max(0, t - WT('v12', 2)) * 3600; const d = Math.floor(left / 86400), hh = Math.floor(left / 3600) % 24, mm = Math.floor(left / 60) % 60, sc = Math.floor(left) % 60;
        bigText(`${d}д ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(sc).padStart(2, '0')}`, 560, 110, '#ff3b4e', c); } break; }
    case 'note': { hallBg(t, .3); g.save(); g.translate(540, 420); line([[-150, 60], [0, 0], [150, 60]], 8, '#9a9aa2'); P(E(0, -10, 14, 14), '#9a9aa2', 5);   // the father's jacket on a hanger
      P(L([[-160, 70], [160, 70], [250, 160], [330, 760], [250, 780], [230, 330], [210, 900], [-210, 900], [-230, 330], [-250, 780], [-330, 760], [-250, 160]]), '#4e5e40', 8); P(L([[-60, 70], [0, 260], [60, 70]]), '#3a4630', 5); line([[0, 260], [0, 900]], 5);
      for (let i = 0; i < 4; i++) P(E(-22, 320 + i * 130, 10, 10), '#d8c080', 4); P(R(-190, 560, 150, 130, 10), '#46553a', 6); P(R(40, 560, 150, 130, 10), '#46553a', 6); g.restore();
      const k = ss(seg(dt, .2, 1.0)); hand(lerp(700, 650, k), lerp(1260, 1060, k), 1.0, -.25); if (k > .6 && t < WT('v13', 4)) P(R(620, 960, 90, 60, 4), '#fbf8f0', 4);
      const a = ss(seg(t, WT('v13', 4), WT('v13', 4) + .3)); if (a > 0) { g.save(); g.globalAlpha = a; g.translate(540, 880); g.rotate(.04); g.scale(lerp(.6, 1, a), lerp(.6, 1, a)); P(R(-340, -160, 680, 320, 6), '#fbf4e0', 7); for (let i = 0; i < 4; i++) P(R(-310, -120 + i * 72, 620, 3, 0), '#b8c8e8', 0);
        g.font = 'italic 900 76px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#1a3aa8'; const n = clamp(Math.floor((t - WT('v13', 7)) * 14), 0, 15); g.fillText('Не верь Шакалу'.slice(0, n), 0, 8); g.restore(); } break; }
    case 'sms': { kitchenBg(t); shade(.5); glowAt(540, 820, 600, 'rgba(120,170,255,.3)');
      phoneBig(250, 380, 580, 900, (x, y, w, h) => { g.fillStyle = '#eef0f4'; g.fillRect(x, y, w, h); P(R(x, y, w, 130, 0), '#1e2230', 0); P(E(x + 76, y + 70, 36, 36), '#4a4a54', 0); textC('?', x + 76, y + 72, 40, '#fff', 900); g.font = '700 34px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('Неизвестный номер', x + 130, y + 70);
        [['Есть работа.', 4], ['1 посылка = 300 000 ₸', 6], ['Без вопросов.', 10]].forEach(([m, wi], i) => { const a = ss(seg(t, WT('v14', wi) - .15, WT('v14', wi) + .1)); if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 30); g.font = '900 46px Rubik'; const mw = g.measureText(m).width;
          P(R(x + 24, y + 180 + i * 140, mw + 56, 108, 34), '#fff', 4, '#c8ccd4'); g.fillStyle = i === 1 ? '#c8243a' : '#111'; g.textAlign = 'left'; g.fillText(m, x + 52, y + 234 + i * 140); g.restore(); }); }); break; }
    case 'service': { garageIn(t); carSide(660, 1560, .86, ss(seg(dt, .3, 1.2)));
      person(190, 1640, .86, { ...HERO, armR: [320, 1160], face: { ...HF, mouth: 'flat', brow: .3, look: [1, 0] } }); g.save(); g.translate(320, 1160); g.rotate(-.5 + .2 * Math.sin(t * 6)); line([[0, 0], [0, -100]], 13, '#d8dce4'); P(E(0, -106, 22, 22), null, 10, '#d8dce4'); g.restore();
      const a = ss(seg(t, WT('v15', 10), WT('v15', 10) + .2)); if (a > 0) { bigText('+100 000 ₸ в день', 830, 76, '#3aff8a', a); bigText('до 10 миллионов — 100 дней', 930, 50, '#fff', ss(seg(t, WT('v15', 12), WT('v15', 12) + .2))); } break; }
    case 'choice': { g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H); break; }
  }
  g.restore(); if (s !== 'choice') vignette(.5);
}
function money(n) { return Math.round(n).toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + ' ₸'; }
const CAPY = t => .7;
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: WT('v1', 4), type: 'sting' }); for (let x = WT('v1', 8); x < WT('v1', 8) + .9; x += .06) ev.push({ t: x, type: 'click' });
  ev.push({ t: WT('v2', 8) - .2, type: 'pop' }); ev.push({ t: at('kitchen'), type: 'flicker', d: b1('kitchen') - b0('kitchen') });
  for (let i = 0; i < 3; i++) ev.push({ t: WT('v4', 1) + i * .32, type: 'thud' }); ev.push({ t: at('door', .05), type: 'creak' }); ev.push({ t: at('door', .1), type: 'heart', d: b1('threat') - b0('door') });
  for (const i of [3, 12, 14]) ev.push({ t: WT('v5', i), type: 'pop' }); ev.push({ t: WT('v7', 4), type: 'sting' }); ev.push({ t: WT('v8', 0), type: 'hit' });
  ev.push({ t: WT('v9', 5) + .75, type: 'clang' }); ev.push({ t: at('mute'), type: 'wind', d: b1('mute') - b0('mute') }); ev.push({ t: WT('v12', 1), type: 'thud' }); ev.push({ t: WT('v12', 2), type: 'sting' });
  ev.push({ t: WT('v13', 7), type: 'sting' }); for (const i of [4, 6, 10]) ev.push({ t: WT('v14', i) - .15, type: 'pop' }); ev.push({ t: WT('v15', 10), type: 'pop' });
  return ev;
}
