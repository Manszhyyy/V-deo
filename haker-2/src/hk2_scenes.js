// ---------------------------------------------------------------- «Призрак» · серия 2: erase everything and vanish
const GIRL = { kit: 'hoodie', col: '#3a2a4a', pants: '#20202a', shoes: '#1a1a1e', face: { fem: true, long: true, hair: '#1a1414', streak: '#e8343e', eye: '#2a1a12' }, skin: '#ecc4a4' };
const TIMH = { ...TIM, hood: '#26262e', ghost: true };
function crate(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); F(R(-95, -120, 190, 120, 8), '#5a4430', 5); line([[-95, -60], [95, -60]], 4, '#3a2a1e'); g.restore(); }
function roofs(t, sp) { skyG('#06081a', '#1a1e3a'); F(E(1400 % W, 300, 70, 70), '#f8f0d0', 0); glowAt(860, 300, 300, 'rgba(250,240,200,.25)');
  for (let i = 0; i < 9; i++) { const x = ((i * 260 - sp * 600) % (W + 260) + W + 260) % (W + 260) - 130; F(R(x, 1100 - (i % 3) * 30, 250, 900, 0), '#2a2e3a', 4); F(R(x - 8, 1090 - (i % 3) * 30, 266, 20, 4), '#3a3e4a', 3); F(R(x + 80, 1200 - (i % 3) * 30, 90, 140, 4), '#1a1c26', 3); }
  for (let i = 0; i < 6; i++) { const x = ((i * 300 - sp * 250) % (W + 300) + W + 300) % (W + 300) - 150, bh = 300 + hash(i * 7) * 400; F(R(x, 1080 - bh, 220, bh, 0), '#12141e', 0); } }
function busScene(t) { skyG('#e8a070', '#ffd8a8'); F(E(900, 900, 120, 120), '#fff0c8', 0); glowAt(900, 900, 400, 'rgba(255,220,160,.5)'); F(R(0, 1300, W, 620), '#7a7a80', 0);
  for (let i = 0; i < 5; i++) { const x = ((i * 300 - t * 200) % 1500 + 1500) % 1500 - 200; F(E(x, 1250, 120, 60), '#6a8a5a', 0); }
  F(R(-40, 560, W + 80, 760, 40), '#e8e4dc', 7); F(R(-40, 1180, W + 80, 60, 0), '#c84a3a', 0); for (let i = 0; i < 3; i++) F(R(60 + i * 340, 640, 280, 300, 24), '#1a2a3a', 6); for (const wx of [200, 880]) { F(E(wx, 1330, 90, 90), '#1a1a1e', 7); F(E(wx, 1330, 40, 40), '#8a8a92', 4); } }
function newSchool(t) { skyG('#9ac0e0', '#e8eef4'); F(R(80, 380, 920, 900, 6), '#c8d8e8', 6); for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) F(R(150 + i * 220, 460 + r * 230, 140, 150, 4), '#7aa0c8', 4); F(R(440, 1000, 200, 280, 6), '#4a5a7a', 5); F(R(330, 400, 420, 70, 8), '#3a4a8a', 4); textC('ШКОЛА № 3', 540, 435, 42, '#fff', 900); F(R(0, 1280, W, 640), '#8a8a8a', 0); F(R(0, 1500, W, 420), '#5a5a5e', 0); }
function compClass(t, mask) { g.fillStyle = '#c8ccd8'; g.fillRect(0, 0, W, H); F(R(0, 1380, W, 540), '#8a8aa0', 0); F(R(140, 300, 800, 120, 8), '#2a3a5a', 6); textC('ИНФОРМАТИКА', 540, 360, 52, '#fff', 900);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) { const x = 220 + i * 320, y = 620 + r * 330; F(R(x - 110, y + 150, 220, 18, 6), '#6a4a32', 4); F(R(x - 90, y, 180, 130, 10), '#1a1a22', 5); g.save(); g.beginPath(); g.rect(x - 80, y + 10, 160, 110); g.clip(); g.fillStyle = mask ? '#0a0a12' : '#2a5ad8'; g.fillRect(x - 80, y + 10, 160, 110); if (mask) { ghostMask(x, y + 66, .28); glowAt(x, y + 66, 90, 'rgba(255,40,60,.5)'); } else for (let k = 0; k < 4; k++) F(R(x - 64, y + 26 + k * 22, 90 + (k * 37) % 40, 10, 4), '#9ac0ff', 0); g.restore(); } }
// ---------------------------------------------------------------- shots
function scene(t) {
  const s = shotAt(t), u = clamp(seg(t, b0(s), b1(s)), 0, 1), dt = t - b0(s); g.save();
  switch (s) {
    case 'recap': { g.save(); g.beginPath(); g.rect(0, 0, 540, H); g.clip(); g.fillStyle = '#d8d4c8'; g.fillRect(0, 0, W, H); fig(270, 1560, .8, { ...TIM, pose: POSE.stand(), t, mouth: 'grim', brow: .6 }); shade(.55); g.restore();
      g.save(); g.beginPath(); g.rect(540, 0, 540, H); g.clip(); g.fillStyle = '#0a0a14'; g.fillRect(0, 0, W, H); glowAt(810, 900, 400, 'rgba(255,60,60,.3)'); fig(810, 1560, .8, { ...TIMH, dir: -1, pose: POSE.stand(), t, mouth: 'grim', brow: -.5 }); g.restore();
      line([[540, 0], [540, H]], 10, '#fff'); textC('СДАТЬСЯ', 270, 420, 60, 'rgba(255,255,255,.4)', 900); textC('ИСЧЕЗНУТЬ', 810, 420, 60, '#ffc83a', 900); bigText('ВЫ ВЫБРАЛИ Б', 760, 76, '#ff3b4e', ss(seg(t, WT('v1', 2), WT('v1', 2) + .2))); break; }
    case 'files': { club(t); push(540, 1200, lerp(1.0, 1.1, u)); crate(540, 1560, 1.0); fig(470, 1560, .95, { ...TIMH, pose: { ...POSE.sit(), na: [1.2, .7], fa: [1.1, .7] }, t, mouth: 'grim', brow: -.4, look: [.6, .6] });
      F(L([[530, 1420], [690, 1420], [720, 1330], [560, 1330]]), '#2a2a32', 5); F(L([[542, 1414], [682, 1414], [706, 1340], [570, 1340]]), '#3a6aff', 0); glowAt(630, 1360, 220, 'rgba(60,120,255,.45)');
      ['оценки.db', 'переводы.xls', 'логи_входа', 'ключи_админа'].forEach((f, i) => { const a = ss(seg(dt, .3 + i * .5, .6 + i * .5)); if (a > 0) { g.save(); g.globalAlpha = a; F(R(160, 300 + i * 120, 760, 96, 18), '#0e1830', 4, '#3ae8ff'); F(R(190, 326 + i * 120, 60, 44, 6), '#e0b030', 3); mono(f, 280, 348 + i * 120, 40, '#fff'); g.restore(); } }); break; }
    case 'erase': { g.fillStyle = '#05070e'; g.fillRect(0, 0, W, H); monitor(70, 400, 940, 820, (x, y, w, h) => { mono('УДАЛЕНИЕ СЛЕДОВ', x + 60, y + 90, 50, '#3ae8ff'); const k = clamp(u * 1.1, 0, 1);
        ['оценки.db', 'переводы.xls', 'логи_входа', 'ключи_админа'].forEach((f, i) => { const gone = k > .2 + i * .18; mono((gone ? '✔ ' : '• ') + f, x + 60, y + 200 + i * 90, 42, gone ? '#3aff8a' : '#ccd'); if (gone) F(R(x + 100, y + 198 + i * 90, 340, 5, 2), '#3aff8a', 0); });
        F(R(x + 60, y + 600, w - 120, 50, 12), null, 4, '#3ae8ff'); F(R(x + 64, y + 604, (w - 128) * k * .9, 42, 10), '#3ae8ff', 0); mono(Math.floor(k * 90) + '%', x + w / 2, y + 700, 46, '#fff', 'center'); }, t); break; }
    case 'red': { const k = clamp(dt / 2.2, 0, 1), red = t > WT('v4', 4) - .1; g.fillStyle = '#05070e'; g.fillRect(0, 0, W, H); monitor(70, 400, 940, 820, (x, y, w, h) => { if (red && Math.sin(t * 20) > -.3) { g.fillStyle = '#c8101e'; g.fillRect(x, y, w, h); mono('ОШИБКА', x + w / 2, y + h / 2, 90, '#fff', 'center'); }
        else { mono('УДАЛЕНИЕ СЛЕДОВ', x + 60, y + 90, 50, '#3ae8ff'); F(R(x + 60, y + 600, w - 120, 50, 12), null, 4, '#3ae8ff'); F(R(x + 64, y + 604, (w - 128) * lerp(.9, .99, k), 42, 10), '#3ae8ff', 0); mono(Math.floor(lerp(90, 99, k)) + '%', x + w / 2, y + 700, 46, '#fff', 'center'); } }, t); if (red) glowAt(540, 800, 800, 'rgba(255,20,40,.3)'); break; }
    case 'copy': { g.fillStyle = '#05050a'; g.fillRect(0, 0, W, H); monitor(70, 420, 940, 760, (x, y, w, h) => { const msg = ['ПОЗДНО, ПРИЗРАК.', 'КОПИЯ УЖЕ У НАС.']; let left = Math.floor(dt * 16); msg.forEach((m, i) => { const sh = m.slice(0, Math.max(0, Math.min(m.length, left))); left -= m.length; mono(sh, x + 70, y + 260 + i * 140, 74, '#ff3a3a'); }); if (Math.sin(t * 8) > 0) F(R(x + 70, y + 520, 40, 70), '#ff3a3a', 0); }, t);
      ghostMask(540, 330, .5); glowAt(540, 330, 160, 'rgba(255,40,60,.5)'); break; }
    case 'lights': { club(t); shade(.35); for (const ph of [0, 2.2]) { const a = Math.sin(t * 1.6 + ph) * .5; g.save(); g.translate(ph ? 900 : 200, 120); g.rotate(a); beam([[-30, 0], [30, 0], [260, 1500], [-260, 1500]], '#fff8d0', .14); g.restore(); }
      crate(540, 1560, 1.0); fig(470, 1560, .95, { ...TIMH, pose: POSE.sit(), t, mouth: 'pain', brow: .8, eyes: 'wide', look: [.4, -.6] }); for (let i = 0; i < 3; i++) { const sx = 980 - i * 40 - (dt * 30); F(E(sx, 1200 + i * 60, 22, 10), 'rgba(0,0,0,.6)', 0); } break; }
    case 'roofs': { const sp = dt; roofs(t, sp); fig(lerp(300, 620, ss(u)), 1060, .7, { ...TIMH, pose: POSE.run(t * 9), t, mouth: 'pain', brow: .6 }); g.save(); g.translate(60, 900); g.rotate(-.3 + Math.sin(t * 3) * .1); beam([[0, 0], [20, 0], [600, 400], [500, 520]], '#fff8d0', .12); g.restore(); break; }
    case 'bus': { busScene(t); g.save(); g.beginPath(); g.roundRect(400, 640, 280, 300, 24); g.clip(); g.fillStyle = '#2a3a4a'; g.fillRect(400, 640, 280, 300); fig(540, 1100, .6, { ...TIMH, pose: POSE.sit(), t, mouth: 'grim', brow: .5, eyes: 'closed', headTilt: .2 }); g.restore(); for (let i = 0; i < 3; i++) { g.save(); g.globalAlpha = .25; F(R(60 + i * 340, 640, 280, 300, 24), '#9ac0e8', 0); g.restore(); } break; }
    case 'school2': { newSchool(t); fig(lerp(-100, 420, ss(seg(u, 0, .6))), 1560, .85, { ...TIM, pose: u < .6 ? POSE.walk(t * 4) : POSE.stand(), t, mouth: 'grim', brow: .2 }); const a = ss(seg(u, .5, .7)); if (a > 0) { g.save(); g.globalAlpha = a; F(R(560, 1000, 380, 150, 20), '#ffffff', 6); mono('ПРИВЕТ, Я', 750, 1045, 34, '#555', 'center'); mono('АРТЁМ', 750, 1105, 60, '#e8443c', 'center'); g.restore(); } break; }
    case 'quiet': { classroom(t); for (const [x, y, sc, K] of [[600, 1330, .6, KIDS[1]], [820, 1330, .6, KIDS[2]], [1020, 1330, .6, KIDS[4]], [560, 1560, .74, KIDS[0]], [860, 1560, .74, TIM]]) { chair(x, y, sc); fig(x, y, sc, { ...K, dir: -1, pose: { ...POSE.sit(), na: [1.3, .9], fa: [1.2, .9] }, t, mouth: 'calm', look: [-.8, 0] }); schoolDesk(x - 120 * sc / .74, y, sc); }
      F(R(800, 790, 210, 190, 12), '#fbf8f0', 6); F(R(800, 790, 210, 60, 12), '#d8322a', 6); textC('ДЕНЬ', 905, 822, 30, '#fff', 900); textC(String(Math.min(30, 1 + Math.floor(u * 30))), 905, 920, 80, '#111', 900); break; }
    case 'monitors': { compClass(t, t > WT('v12', 8) - .2); break; }
    case 'mask': { g.fillStyle = '#05050a'; g.fillRect(0, 0, W, H); monitor(70, 400, 940, 820, (x, y, w, h) => { ghostMask(x + w / 2, y + 300, 1.1); glowAt(x + w / 2, y + 300, 300, 'rgba(255,40,60,.45)'); if (t > WT('v13', 3) - .1) mono('НАШЁЛ ТЕБЯ, ТИМУР', x + w / 2, y + 640, 66, '#ff3a3a', 'center'); }, t); break; }
    case 'laugh': { compClass(t, true); for (let i = 0; i < 3; i++) fig(160 + i * 160, 1560, .7, { ...[KIDS[0], KIDS[3], KIDS[2]][i], pose: i === 1 ? POSE.point() : POSE.stand(), t, mouth: Math.sin(t * 12 + i) > 0 ? 'smile' : 'shout', look: [.6, -.3] });
      fig(860, 1560, .85, { ...TIM, dir: -1, pose: POSE.stand(), t, mouth: 'pain', brow: .9, eyes: 'wide', sweat: true }); break; }
    case 'gate': { newSchool(t); shade(.15, '60,30,0'); F(R(0, 1220, W, 30), '#3a3a42', 0); for (let i = 0; i < 12; i++) F(R(i * 92, 1000, 14, 240, 4), '#3a3a42', 3);
      fig(800, 1560, .85, { ...GIRL, dir: -1, pose: POSE.stand(), t, mouth: 'calm', brow: -.2, look: [-.8, 0] }); fig(lerp(-100, 330, ss(seg(u, 0, .7))), 1560, .85, { ...TIM, pose: u < .7 ? POSE.walk(t * 4) : POSE.stand(), t, mouth: 'grim', brow: .4 }); break; }
    case 'girl': { newSchool(t); shade(.25, '60,30,0'); push(700, 1100, 1.35); const on = t > VO.find(v => v.id === 'v16').t && t < VEND('v16');
      fig(800, 1560, .85, { ...GIRL, dir: -1, pose: POSE.stand(), t, mouth: on ? 'talk' : 'calm', brow: -.2, look: [-.8, 0] }); fig(330, 1560, .85, { ...TIM, pose: POSE.stand(), t, mouth: 'grim', brow: .6, eyes: 'wide' }); break; }
    case 'choice': { g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H); break; }
  }
  g.restore(); if (s !== 'choice') grade(t);
}
const WT = (id, i) => VO.find(v => v.id === id).t + (WORDS[id]?.[i]?.[1] ?? 0);
const VEND = id => VO.find(v => v.id === id).t + (DURS[id] ?? 2);
const CAPY = t => .7;
function clock(t) { if (t < T.choice) hud(t); }
function cardA(t, x, y, w, h) {   // А: trust her — the girl holds out a laptop, Тимур reaches for it
  g.fillStyle = '#2a2240'; g.fillRect(x, y, w, h); glowAt(x + w / 2, y + 200, 300, 'rgba(232,52,62,.25)');
  fig(x + 230, y + h * .9, .55, { ...TIM, pose: { ...POSE.stand(), na: [1.3, .2] }, t, mouth: 'grim', brow: .3 }); fig(x + w - 230, y + h * .9, .55, { ...GIRL, dir: -1, pose: { ...POSE.stand(), na: [1.3, .2] }, t, mouth: 'smirk' }); F(R(x + w / 2 - 60, y + 230, 120, 80, 8), '#2a2a32', 4); F(R(x + w / 2 - 52, y + 238, 104, 60, 4), '#3a6aff', 0); }
function cardB(t, x, y, w, h) {   // Б: run again — a night road, a bus leaving, the hooded figure walking away
  g.fillStyle = '#080a14'; g.fillRect(x, y, w, h); for (let i = 0; i < 20; i++) F(E(x + hash(i) * w, y + hash(i * 3) * h * .5, 2, 2), '#fff', 0); F(R(x, y + h * .66, w, h * .34), '#14141c', 0);
  F(R(x + 60, y + 170, 330, 190, 24), '#e8e4dc', 5); for (let i = 0; i < 3; i++) F(R(x + 80 + i * 100, y + 190, 80, 80, 10), '#1a2a3a', 3); F(E(x + 130, y + 360, 30, 30), '#1a1a1e', 4); F(E(x + 330, y + 360, 30, 30), '#1a1a1e', 4); glowAt(x + 60, y + 300, 120, 'rgba(255,60,60,.5)');
  fig(x + w - 220, y + h * .9, .55, { ...TIMH, pose: POSE.walk(t * 4), t, mouth: 'grim', brow: -.5 }); }
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: WT('v1', 2), type: 'pop' }); for (const o of [.3, .8, 1.3, 1.8]) ev.push({ t: at('files', o), type: 'pop' }); for (let x = at('erase', .2); x < b1('erase'); x += .5) ev.push({ t: x, type: 'click' });
  ev.push({ t: WT('v4', 4) - .1, type: 'sting' }); for (let x = at('copy', .05); x < at('copy', 2.2); x += .07) ev.push({ t: x, type: 'click' }); ev.push({ t: at('lights'), type: 'heart', d: b1('roofs') - b0('lights') });
  ev.push({ t: at('lights', .4), type: 'steps', d: b1('lights') - b0('lights') - .4, slow: true }); ev.push({ t: at('roofs'), type: 'steps', d: b1('roofs') - b0('roofs') });
  ev.push({ t: WT('v12', 8) - .2, type: 'sting' }); ev.push({ t: at('mask'), type: 'heart', d: b1('laugh') - b0('mask') }); ev.push({ t: at('girl', .1), type: 'sting' });
  return ev;
}
