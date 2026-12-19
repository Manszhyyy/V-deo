// ---------------------------------------------------------------- «Долг» · серия 1: shots
function stamp(txt, y, sz, col, at, t, rot = -.06) { const a = ss(seg(t, at, at + .12)); if (a <= 0) return; g.save(); g.translate(W / 2, y); g.rotate(rot); g.scale(1 + .5 * (1 - a), 1 + .5 * (1 - a)); g.translate(-W / 2, -y); bigText(txt, y, sz, col, a); g.restore(); }
function shake(t, at, k = 18, d = .35) { const u = (t - at) / d; if (u < 0 || u > 1) return; const s = k * (1 - u); g.translate((hash(Math.floor(t * 60)) - .5) * s, (hash(Math.floor(t * 60) + 7) - .5) * s); }
function scene(t) {
  const s = shotAt(t), u = clamp(seg(t, b0(s), b1(s)), 0, 1), dt = t - b0(s); g.save();
  switch (s) {
    case 'hook': { g.fillStyle = '#07060a'; g.fillRect(0, 0, W, H); glowAt(540, 760, 700, 'rgba(232,52,62,.22)'); push(540, 1300, lerp(1, 1.08, u));
      fig(540, 1640, .95, { ...HERO, pose: POSE.stand(), t, mouth: 'grim', brow: .7, eyes: 'wide', look: [0, -.6] });
      const n = clamp((t - WT('v1', 8)) / .9, 0, 1); bigText(money(10000000 * eo(n)), 620, 104, '#fff', ss(seg(t, WT('v1', 8) - .1, WT('v1', 8) + .1)));
      stamp('7 ДНЕЙ', 430, 120, '#ff3b4e', WT('v1', 4), t); if (t > WT('v1', 11)) stamp('ИНАЧЕ…', 810, 80, '#ffd23a', WT('v1', 11), t, .04); break; }
    case 'garage': { garageExt(t); push(540, 900, lerp(1, 1.06, u)); const a = ss(seg(t, WT('v2', 8) - .2, WT('v2', 8)));
      if (a > 0) { g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 200); phoneBig(300, 760, 480, 700, (x, y, w, h) => { g.fillStyle = '#14161e'; g.fillRect(x, y, w, h); F(E(x + w / 2, y + 220, 90, 90), '#3a3f4a', 4); textC('П', x + w / 2, y + 222, 80, '#fff', 900); textC('Папа', x + w / 2, y + 380, 56, '#fff', 900);
        textC('Абонент недоступен', x + w / 2, y + 450, 32, '#e8443c', 700); F(E(x + w / 2, y + 590, 56, 56), '#e8443c', 0); }); g.restore(); } break; }
    case 'kitchen': { kitchen(t); table(540, 1180, 720); chair(300, 1560, .8, 1); chair(800, 1560, .8, -1);
      fig(300, 1560, .8, { ...AISHA, big: .82, pose: { ...POSE.sit(), na: [1.3, .9] }, t, mouth: Math.sin(t * 5) > 0 ? 'smile' : 'calm', look: [1, -.2] }); fig(800, 1560, .8, { ...HERO, dir: -1, pose: POSE.sit(), t, mouth: t > WT('v3', 6) ? 'grim' : 'smile', brow: t > WT('v3', 6) ? .6 : 0, look: [-1, 0] });
      for (const px of [400, 680]) { F(E(px, 1172, 70, 14), '#f2efe8', 3); F(E(px, 1162, 46, 12), '#f4ecd8', 2); for (let i = 0; i < 6; i++) F(E(px - 28 + i * 11, 1158 + (i % 2) * 6, 5, 3), '#e8843a', 0); F(E(px + 14, 1154, 14, 8), '#a8643a', 2); } mugOf(560, 1130, .5); break; }
    case 'knock': { hallway2(t, 0); for (let i = 0; i < 3; i++) { const at = WT('v4', 1) + i * .32; shake(t, at, 26, .25); stamp('ТУК!', 700 + i * 170, 110, '#fff', at, t, (i - 1) * .12); }
      glowAt(540, 1380, 400, 'rgba(255,240,200,.35)'); F(R(300, 1374, 480, 8), '#ffe8b0', 0); for (let i = 0; i < 3; i++) F(E(420 + i * 120, 1384, 40, 8), 'rgba(0,0,0,.8)', 0); break; }   // light and shadows of feet under the door
    case 'door': { const o = ss(seg(dt, 0, .6)); hallway2(t, o, o); push(540, 1100, lerp(1, 1.12, u));
      fig(230, 1430, .86, { ...BYK, pose: { ...POSE.stand(), fa: [.3, .5], na: [-.3, .5] }, t, mouth: 'grim', brow: -.7 }); fig(860, 1430, .82, { ...NEMOY, dir: -1, pose: POSE.stand(), t, mouth: 'calm', brow: -.3 });
      fig(540, 1460, 1.0, { ...SHAKAL, pose: POSE.stand(), t, mouth: 'smirk', brow: -.6, look: [0, .2] });
      if (t > WT('v5', 8)) goldGlint(648, 1006, t, ss(seg(t, WT('v5', 8), WT('v5', 8) + .2)));
      nameTag('ШАКАЛ', 120, 380, ss(seg(t, WT('v5', 3), WT('v5', 3) + .2))); nameTag('БЫК', 120, 470, ss(seg(t, WT('v5', 12), WT('v5', 12) + .2)), '#c8c8c8'); nameTag('НЕМОЙ', 120, 560, ss(seg(t, WT('v5', 14), WT('v5', 14) + .2)), '#c8c8c8'); break; }
    case 'shakal': { hallway2(t, 1, 1); push(540, 760, lerp(1.7, 1.85, u)); fig(540, 1420, .95, { ...SHAKAL, pose: POSE.stand(), t, mouth: 'talk', brow: -.6, look: [0, .3] }); goldGlint(643, 989, t, .8); shade(.15); break; }
    case 'paper': { g.fillStyle = '#0a0a10'; g.fillRect(0, 0, W, H); glowAt(540, 900, 600, 'rgba(255,240,200,.18)'); g.save(); g.translate(540, 850); g.rotate(-.04); g.scale(.92, .92); F(R(-360, -480, 720, 960, 6), '#efe9dc', 6);
      textC('РАСПИСКА', 0, -390, 56, '#222', 900); for (let i = 0; i < 9; i++) F(R(-300, -300 + i * 56, 600 - (i % 3) * 90, 8, 4), '#9a9488', 0); textC('10 000 000 ₸', 0, 260, 70, '#8a1a1a', 900);
      const k = clamp((t - WT('v7', 3)) / .7, 0, 1); if (k > 0) { g.save(); g.beginPath(); g.rect(-60, 320, 340 * k, 140); g.clip(); line([[-40, 410], [20, 350, 60, 430], [110, 360, 150, 420], [190, 370, 260, 400]], 6, '#1a2a8a'); g.restore(); }
      textC('подпись', 110, 450, 26, '#555', 700); const c = ss(seg(t, WT('v7', 4), WT('v7', 4) + .3)); if (c > 0) { g.save(); g.globalAlpha = c; F(E(110, 395, 200 * c, 80 * c, -.05), null, 8, '#e8243a'); g.restore(); } g.restore();
      break; }
    case 'threat': { hallway2(t, 1, 1); g.save(); push(540, 1000, 1.25); fig(380, 1420, .95, { ...SHAKAL, pose: t > WT('v8', 3) ? POSE.point() : POSE.stand(), t, mouth: 'talk', brow: -.7, look: [1, 0] }); goldGlint(483, 989, t, .7);
      fig(860, 1560, 1.05, { ...HERO, dir: -1, pose: POSE.stand(), t, mouth: 'pain', brow: .9, eyes: 'wide', sweat: true }); g.restore(); stamp('7 ДНЕЙ', 470, 110, '#ff3b4e', WT('v8', 0), t); break; }
    case 'mug': { hallway2(t, 1, .8); push(540, 900, 1.3); fig(540, 1420, .98, { ...BYK, pose: { ...POSE.stand(), na: [1.7, .2] }, t, mouth: 'smirk', brow: -.8 }); const at = WT('v9', 5) + .15, k = clamp((t - at) / .6, 0, 1);
      if (k < 1) mugOf(680, lerp(890, 1400, k * k), .9, k * k * 2.5); else { shake(t, at + .6, 30, .3); shards(680, 1400, clamp((t - at - .6) / .5, 0, 1)); }
      if (t > at + .6) stamp('ДЗЫНЬ!', 1200, 90, '#fff', at + .6, t); break; }
    case 'mute': { flat(t, .4); F(R(620, 420, 320, 960, 6), '#5a3a26', 6); F(E(900, 900, 14, 14), '#d8b060', 3); F(R(680, 560, 200, 150, 4), '#fff', 3); textC('АЙША', 780, 600, 36, '#e8789a', 900); F(E(740, 660, 16, 16), '#e8789a', 2); F(E(820, 660, 16, 16), '#3a6ae8', 2);   // her door with a name sign
      glowAt(780, 900, 380, 'rgba(255,40,60,.2)'); fig(350, 1500, .95, { ...NEMOY, pose: POSE.stand(), t, mouth: 'calm', brow: -.4, look: [1, -.2] }); push(540, 900, lerp(1, 1.1, u)); break; }
    case 'slam': { hallway2(t, 0); const at = WT('v12', 1); shake(t, at, 40, .4); if (t > at && t < at + .08) { g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(0, 0, W, H); }
      fig(540, 1620, 1.0, { ...HERO, dir: -1, pose: POSE.stand(), t, mouth: 'grim', brow: .8, look: [0, -.3] }); const c = ss(seg(t, WT('v12', 2), WT('v12', 2) + .2));
      if (c > 0) { const left = 7 * 86400 - Math.max(0, t - WT('v12', 2)) * 3600; const d = Math.floor(left / 86400), hh = Math.floor(left / 3600) % 24, mm = Math.floor(left / 60) % 60, sc = Math.floor(left) % 60;
        bigText(`${d}д ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(sc).padStart(2, '0')}`, 640, 110, '#ff3b4e', c); } break; }
    case 'note': { flat(t, .6); F(E(540, 500, 14, 14), '#888', 3); g.save(); g.translate(540, 500); line([[-150, 60], [0, 0], [150, 60]], 8, '#8a8a92'); F(L([[-160, 70], [160, 70], [250, 160], [330, 760], [250, 780], [230, 330], [210, 900], [-210, 900], [-230, 330], [-250, 780], [-330, 760], [-250, 160]]), '#3e4a34', 6); F(L([[-60, 70], [0, 260], [60, 70]]), '#2e3826', 4); line([[0, 260], [0, 900]], 4, '#262e1e'); for (let i = 0; i < 4; i++) F(E(-22, 320 + i * 130, 9, 9), '#c8b080', 2); F(R(-190, 560, 150, 130, 10), '#34402c', 4); F(R(40, 560, 150, 130, 10), '#34402c', 4); F(R(60, 520, 90, 70, 4), '#f4efe0', 3); g.restore();   // the father's jacket on a hook
      const k = ss(seg(dt, .2, 1.2)); handOf(lerp(430, 380, k), lerp(1200, 1060, k), 1.1, -.3); const a = ss(seg(t, WT('v13', 4), WT('v13', 4) + .3));
      if (a > 0) { g.save(); g.globalAlpha = a; g.translate(540, 1000); g.rotate(.05); g.scale(lerp(.6, 1, a), lerp(.6, 1, a)); F(R(-330, -150, 660, 300, 4), '#f4efe0', 5); for (let i = 0; i < 4; i++) F(R(-300, -120 + i * 70, 600, 2), '#b8c8e8', 0);
        g.font = 'italic 900 72px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#1a2a8a'; const n = clamp(Math.floor((t - WT('v13', 7)) * 14), 0, 15); g.fillText('Не верь Шакалу'.slice(0, n), 0, 10); g.restore(); } break; }
    case 'sms': { g.fillStyle = '#0a0b12'; g.fillRect(0, 0, W, H); glowAt(540, 900, 600, 'rgba(80,140,255,.2)'); textC('УТРО', 540, 380, 40, 'rgba(255,255,255,.5)', 900);
      phoneBig(230, 470, 620, 1000, (x, y, w, h) => { g.fillStyle = '#eef0f4'; g.fillRect(x, y, w, h); F(R(x, y, w, 130), '#1e2230', 0); F(E(x + 80, y + 70, 36, 36), '#3a3a44', 0); textC('?', x + 80, y + 72, 40, '#fff', 900); g.font = '700 36px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('Неизвестный номер', x + 140, y + 70);
        [['Есть работа.', 4], ['1 посылка = 1 000 000 ₸', 6], ['Без вопросов.', 10]].forEach(([m, wi], i) => { const a = ss(seg(t, WT('v14', wi) - .15, WT('v14', wi) + .1)); if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 30); g.font = '700 38px Rubik'; const mw = g.measureText(m).width;
          F(R(x + 30, y + 180 + i * 130, mw + 60, 96, 30), '#fff', 3, '#d0d4dc'); g.fillStyle = i === 1 ? '#c8243a' : '#111'; g.fillText(m, x + 60, y + 228 + i * 130); g.restore(); }); });
      push(540, 900, lerp(1, 1.06, u)); break; }
    case 'service': { garageInt(t, 1); carSide(620, 1400, .9, ss(seg(dt, .3, 1.2))); fig(200, 1560, .9, { ...HERO, pose: t > WT('v15', 8) ? { ...POSE.stand(), na: [1.6, .7] } : POSE.stand(), t, mouth: 'grim', brow: .3, look: [1, -.2] });
      if (t > WT('v15', 8)) { g.save(); g.translate(330, 1130); g.rotate(-.7 + .25 * Math.sin(t * 8)); line([[0, 0], [0, 110]], 12, '#c8ccd4'); F(E(0, 0, 20, 20), null, 9, '#c8ccd4'); g.restore(); }
      const a = ss(seg(t, WT('v15', 10), WT('v15', 10) + .2)); if (a > 0) { bigText('+15 000 ₸', 560, 90, '#3aff8a', a); bigText('…в день', 660, 56, '#fff', ss(seg(t, WT('v15', 12), WT('v15', 12) + .2))); } break; }
    case 'choice': { g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H); break; }
  }
  g.restore(); if (s !== 'choice') grade(t);
}
const WT = (id, i) => VO.find(v => v.id === id).t + (WORDS[id]?.[i]?.[1] ?? 0);
const VEND = id => VO.find(v => v.id === id).t + (DURS[id] ?? 2);
const CAPY = t => .7;
function clock(t) { if (t < T.choice) hud(t); }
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
