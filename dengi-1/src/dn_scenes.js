// ---------------------------------------------------------------- «Лёгкие деньги» · серия 1: people, props, places, first-person shots (1080×1920)
const ARMAN = { kit: 'hoodie', col: '#3a4252', pants: '#2a2e38', shoes: '#e8e8e4', face: { hair: '#1a1210', style: 'side', eye: '#2a1a12' }, skin: '#d8a47a' };
const MOM = { kit: 'dress', col: '#7a5a4a', face: { fem: true, long: true, hair: '#2a1a14', age: 1 }, skin: '#d8a47a' };
const KIDS = [{ kit: 'shirt', col: '#e8e4dc', pants: '#2a3a5a', face: { hair: '#6a4a2a', style: 'side' }, glasses: true, skin: '#f0c8a8' }, { kit: 'hoodie', col: '#4a6a9a', face: { hair: '#1a1410', style: 'buzz' }, skin: '#b8865e', logo: '#ffd23a' },
  { kit: 'dress', col: '#b84a5a', face: { fem: true, hair: '#3a2014', pony: true }, skin: '#ecc4a4' }, { kit: 'shirt', col: '#5a8a5a', pants: '#3a3a3a', face: { hair: '#d8b060', style: 'curly' }, skin: '#f2d0b4' }];
const PASSER = [{ kit: 'suit', col: '#2a2a30', face: { hair: '#1a1a1a' }, skin: '#d8a888' }, { kit: 'shirt', col: '#6a6a72', pants: '#2a2a2a', face: { hair: '#3a3a3a', beard: '#3a3a3a', style: 'buzz' }, skin: '#c8905e' },
  { kit: 'dress', col: '#3a4a5a', face: { fem: true, long: true, hair: '#4a2a1a' }, skin: '#e8c0a0' }];
const SKN = '#d8a47a', SLV = '#3a4252';
function mono(txt, x, y, sz, col, al = 'left') { g.save(); g.font = `700 ${sz}px Rubik`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(txt, x, y); g.restore(); }
function chair(x, y, s, d = -1) { g.save(); g.translate(x, y); g.scale(-d * s, s); F(R(-60, -100, 130, 18, 5), '#6a4a32', 4); F(R(52, -260, 18, 170, 5), '#6a4a32', 4); for (const lx of [-54, 52]) F(R(lx, -84, 14, 84, 4), '#4a3424', 3); g.restore(); }
function car(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.save(); g.globalAlpha = .35; F(E(0, 10, 420, 30), '#000', 0); g.restore(); F(L([[-400, -40], [-380, -170], [-200, -190], [-120, -320], [200, -320], [300, -190], [400, -170], [410, -40]]), grad(0, -320, 0, -40, [[0, '#3a3a44'], [.5, '#14141a'], [1, '#08080c']]), 7);
  F(L([[-100, -300], [190, -300], [270, -195], [-180, -195]]), '#0a0c10', 5); line([[50, -300], [50, -195]], 6, '#14141a'); for (const wx of [-240, 240]) { F(E(wx, -30, 80, 80), '#0c0c0c', 6); F(E(wx, -30, 38, 38), '#6a6a72', 4); } F(R(360, -150, 50, 26, 6), '#f8f0c0', 3); g.restore(); }
function bigText(txt, y, sz, col, a, glitch) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `900 ${sz}px Rubik`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = '#000'; const dx = glitch ? (hash(Math.floor(glitch * 20)) - .5) * 16 : 0;
  g.strokeText(txt, W / 2 - 40 + dx, y); g.fillStyle = col; g.fillText(txt, W / 2 - 40 + dx, y); g.restore(); }
function tag(txt, x, y, col, a, sz = 54) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `900 ${sz}px Rubik`; const w = g.measureText(txt).width + 60; g.translate(x, y); g.rotate(-.06); g.scale(1.6 - .6 * a, 1.6 - .6 * a); F(R(-w / 2, -sz * .8, w, sz * 1.6, 14), col, 6, '#000'); textC(txt, 0, 0, sz, '#fff', 900); g.restore(); }
function card(x, y, w, h, title, sub, a) { if (a <= 0) return; g.save(); g.globalAlpha = a; F(R(x, y, w, h, 20), 'rgba(10,12,18,.92)', 5, '#e8443c'); mono(title, x + w / 2, y + 62, 52, '#fff', 'center'); if (sub) mono(sub, x + w / 2, y + 132, 38, '#c8c8d0', 'center'); g.restore(); }
// ---- the phone, seen from the hero's own eyes: the screen faces us, his hands hold it from below
const PX = 230, PY = 250, PW = 620, PH = 1240;
function phoneBody(draw, sh = 0) { g.save(); g.translate(sh, 0); F(R(PX - 22, PY - 22, PW + 44, PH + 44, 70), '#101014', 8); F(R(PX - 14, PY - 14, PW + 28, PH + 28, 62), '#1c1c22', 0);
  g.save(); g.beginPath(); g.roundRect(PX, PY, PW, PH, 52); g.clip(); g.fillStyle = '#0d1116'; g.fillRect(PX, PY, PW, PH); draw(PX, PY, PW, PH); g.restore(); F(R(PX + PW / 2 - 70, PY + 18, 140, 36, 18), '#000', 0); g.restore(); }
function hands(sh = 0, thumb = 0) {   // my own hands: sleeves from the bottom corners, palms wrapped round the phone's lower sides, thumbs lying slanted on the glass
  g.save(); g.translate(sh, 0);
  for (const d of [1, -1]) { g.save(); g.translate(540, 0); g.scale(d, 1); g.translate(-540, 0);   // draw the left hand, mirror it for the right
    F(L([[-90, H + 40], [-90, 1560], [110, 1400], [270, 1470], [230, 1640], [110, H + 40]]), SLV, 7);
    g.save(); g.translate(205, 1380); g.rotate(.18); F(E(0, 0, 96, 132), SKN, 6); for (let k = 0; k < 3; k++) line([[-70, -60 + k * 40], [-40, -64 + k * 40]], 4, 'rgba(0,0,0,.25)'); g.restore();
    const a = d > 0 ? 1 : thumb; g.save(); g.translate(250, 1330); g.rotate(.7 + (d < 0 ? thumb * .35 : 0)); F(R(-28, -150, 56, 170, 28), SKN, 5); F(R(-18, -146, 36, 34, 14), '#e8c0a0', 2); g.restore();
    g.restore(); }
  g.restore(); }
function chatTop(x, y, w, name, cat, sub) { F(R(x, y, w, 170), '#161c24', 0); line([[x, y + 170], [x + w, y + 170]], 2, 'rgba(255,255,255,.08)'); mono('‹', x + 40, y + 112, 60, '#5ec8ff');
  if (cat) catAva(x + 130, y + 110, 40); else { F(E(x + 130, y + 110, 40, 40), '#4a5a6a', 0); mono('?', x + 130, y + 112, 44, '#fff', 'center'); } mono(name, x + 190, y + 98, 38, '#fff'); mono(sub || 'в сети', x + 190, y + 136, 26, '#7a8a9a'); }
function catAva(x, y, r, eyes = 1) { F(E(x, y, r, r), '#0a0a0c', 3, '#2a2a30'); F(L([[x - r * .7, y - r * .3], [x - r * .55, y - r * .95], [x - r * .15, y - r * .55]]), '#0a0a0c', 0); F(L([[x + r * .7, y - r * .3], [x + r * .55, y - r * .95], [x + r * .15, y - r * .55]]), '#0a0a0c', 0);
  for (const s of [-1, 1]) { F(E(x + s * r * .32, y - r * .02, r * .2, r * .13 * eyes + .5), '#ffd23a', 0); F(E(x + s * r * .32, y - r * .02, r * .05, r * .12 * eyes + .3), '#000', 0); } }
function msg(x, y, w, txt, me, a) {   // one chat bubble; '\n' splits lines; returns its height
  const ls = txt.split('\n'), h = 34 + ls.length * 50; if (a <= 0) return h; g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 24); g.font = '700 36px Rubik';
  const bw = Math.min(w - 120, Math.max(...ls.map(s => g.measureText(s).width)) + 56), bx = me ? x + w - 30 - bw : x + 30;
  F(R(bx, y, bw, h, 30), me ? '#2a6a4a' : '#232c36', 0); ls.forEach((s, i) => mono(s, bx + 28, y + 42 + i * 50, 36, '#fff')); g.restore(); return h; }
function passportDoc(x, y, s, open = 1) { g.save(); g.translate(x, y); g.scale(s, s);
  F(R(-190, -130, 380, 260, 18), '#e8e2d2', 5); F(R(-170, -110, 120, 150, 8), '#b8c4d0', 3); F(E(-110, -50, 34, 40), '#7a8a9a', 0); F(R(-150, -10, 80, 50, 20), '#7a8a9a', 0);
  for (let i = 0; i < 5; i++) F(R(-20, -96 + i * 34, 180 - (i % 2) * 50, 14, 6), '#9aa0a8', 0); F(R(-170, 60, 340, 16, 6), '#b8b0a0', 0); F(R(-170, 88, 300, 16, 6), '#b8b0a0', 0); g.restore(); }
function bundle(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); F(R(-90, -60, 180, 120, 34), '#5a5a5e', 6); for (const k of [-40, 10]) F(R(-92, k, 184, 22, 4), '#8a8a90', 3); F(R(-20, -62, 26, 124, 4), '#8a8a90', 3); g.restore(); }
function bedroom(t, glow) { g.fillStyle = '#0a0c14'; g.fillRect(0, 0, W, H); F(R(640, 360, 300, 400, 10), '#10141e', 5); F(R(656, 376, 268, 368, 6), '#16203a', 0); line([[790, 376], [790, 744]], 5, '#10141e'); line([[656, 560], [924, 560]], 5, '#10141e');
  for (let i = 0; i < 24; i++) F(E(660 + hash(i) * 260, 380 + hash(i * 3) * 360, 2, 2), '#fff', 0); F(R(0, 1380, W, 540), '#121420', 0); F(R(60, 260, 220, 300, 6), '#1a1e2a', 4); F(R(80, 290, 180, 110, 4), '#2a3044', 0);
  if (glow) glowAt(540, 1100, 700, glow, 1); }
function bed(x, y) { F(R(x - 400, y - 150, 800, 150, 16), '#2a3048', 6); F(R(x - 400, y, 800, 70, 10), '#1a1e2c', 5); F(R(x - 390, y - 210, 200, 80, 30), '#c8ccd8', 5); }
function kitchen(t) { g.fillStyle = '#d8ccb0'; g.fillRect(0, 0, W, H); for (let r = 0; r < 6; r++) for (let i = 0; i < 9; i++) F(R(i * 124 - (r % 2) * 62, 520 + r * 110, 118, 104, 6), '#e8dcc0', 2, 'rgba(0,0,0,.12)');
  F(R(120, 220, 360, 280, 10), '#1a2240', 6); line([[300, 220], [300, 500]], 6, '#c8bca0'); for (let i = 0; i < 14; i++) F(E(140 + hash(i) * 320, 240 + hash(i * 3) * 240, 2, 2), '#fff', 0);
  F(R(0, 1300, W, 620), '#9a7a5a', 0); line([[540, 0], [540, 160]], 4, '#3a3a3a'); F(L([[460, 160], [620, 160], [580, 220], [500, 220]]), '#f0c060', 5); glowAt(540, 260, 520, 'rgba(255,210,120,.45)'); }
function garages(t, dt, push_) {   // first person: walking down a lane between two rows of old garages at dusk
  skyV('#2a2448', '#c86a4a', '#f0a868'); const vx = 540, vy = 860;
  F(L([[0, 1920], [vx - 30, vy], [vx + 30, vy], [W, 1920]]), '#4a4038', 0); for (let i = 0; i < 12; i++) { const k = Math.pow((i + (dt * .5) % 1) / 12, 2.2); F(E(vx + (hash(i) - .5) * 900 * k, vy + (1920 - vy) * k, 30 * k + 2, 8 * k + 1), 'rgba(30,24,20,.5)', 0); }
  for (const s of [-1, 1]) for (let i = 7; i >= 0; i--) { const k0 = Math.pow(i / 8, 1.6), k1 = Math.pow((i + 1) / 8, 1.6), xa = vx + s * (40 + 600 * k0), xb = vx + s * (40 + 600 * k1), ya = vy - 30 - 900 * k0, yb = vy - 30 - 900 * k1, ga = vy + 10 + 1000 * k0, gb = vy + 10 + 1000 * k1;
    F(L([[xa, ya], [xb, yb], [xb, gb], [xa, ga]]), i % 2 ? '#6a6a70' : '#5e5e66', 4); const m = .18; F(L([[xa + (xb - xa) * m, ya + (yb - ya) * m + (ga - ya) * .2], [xb - (xb - xa) * m, yb - (yb - ya) * m + (gb - yb) * .2], [xb - (xb - xa) * m, gb], [xa + (xb - xa) * m, ga]]), ['#7a3a2a', '#3a5a6a', '#6a6a3a', '#5a4a3a'][i % 4], 3); }
  glowAt(vx, vy - 40, 400, 'rgba(255,190,120,.35)'); }
function streetDay(t) { skyV('#6a7a9a', '#c8b8a8'); for (let i = 0; i < 7; i++) { const bx = i * 170 - 60, bh = 420 + hash(i * 7) * 380; F(R(bx, 980 - bh, 160, bh, 0), ['#5a5a66', '#6a6470', '#4e5260'][i % 3], 3);
    for (let k = 0; k < 9; k++) F(R(bx + 18 + (k % 3) * 46, 1000 - bh + 30 + Math.floor(k / 3) * 80, 28, 44), hash(i * 13 + k) > .5 ? '#e8d8a0' : '#3a4050', 0); }
  F(R(0, 980, W, 940), '#6a6a6e', 0); F(L([[300, 980], [780, 980], [1300, 1920], [-220, 1920]]), '#8a8a8e', 0); for (let i = 0; i < 8; i++) { const k = i / 8; line([[540 - 240 - 520 * k * k * 2.2, 980 + 940 * k * k * 2.2 / 2.2], [540 + 240 + 520 * k * k * 2.2, 980 + 940 * k * k * 2.2 / 2.2]], 2, 'rgba(0,0,0,.12)'); } }
function courtyardTop(t, dt) {   // looking down from the window: the yard, a bench, a tree top, and the dark car by the entrance
  g.fillStyle = '#8a8c90'; g.fillRect(0, 0, W, H); F(R(0, 0, W, 520), '#6a7a5a', 0); for (let i = 0; i < 8; i++) F(E(100 + i * 130, 260 + hash(i) * 120, 60, 60), '#4a6a3a', 4);
  F(R(0, 1340, W, 580), '#5a5a5e', 0); F(R(620, 1300, 220, 60, 6), '#8a6a4a', 4); for (let i = 0; i < 6; i++) line([[150 + i * 120, 980], [150 + i * 120, 1080]], 6, '#f4f4f4');
  F(R(560, 1240, 400, 120, 10), '#6a5a52', 6); F(R(600, 1360, 320, 30, 0), '#3a3434', 0); textC('ПОДЪЕЗД 2', 760, 1300, 34, '#e8e4dc', 900);   // the entrance canopy right under the window
  g.save(); g.translate(330, 980); g.save(); g.globalAlpha = .35; F(R(-130, -240, 280, 500, 70), '#000', 0); g.restore(); F(R(-120, -250, 240, 500, 70), '#101014', 7); for (const sx of [-1, 1]) F(E(sx * 132, -70, 22, 14), '#101014', 4);
  F(L([[-96, -120], [96, -120], [80, -40], [-80, -40]]), '#020204', 3); F(R(-82, -30, 164, 150, 16), '#1a1a20', 3); F(L([[-80, 130], [80, 130], [92, 190], [-92, 190]]), '#020204', 3);
  F(R(-104, -252, 56, 20, 8), '#f8f0c0', 0); F(R(48, -252, 56, 20, 8), '#f8f0c0', 0); F(R(-100, 236, 50, 14, 6), '#c8241c', 0); F(R(50, 236, 50, 14, 6), '#c8241c', 0); g.restore(); }
function windowFrame(t, pull) { g.save(); g.fillStyle = '#20242e'; g.beginPath(); g.rect(0, 0, W, H); g.rect(120, 220, 840, 1300); g.fill('evenodd'); g.restore();
  F(R(120, 220, 840, 1300, 0), null, 14, '#e8e4dc'); line([[540, 220], [540, 1520]], 18, '#e8e4dc'); line([[120, 860], [960, 860]], 18, '#e8e4dc'); F(R(80, 1520, 920, 60, 8), '#d8d4cc', 5);
  F(L([[0, 140], [120 + 260 * (1 - pull), 140], [120 + 220 * (1 - pull), 1600], [0, 1600]]), '#5a6a8a', 6); for (let i = 1; i < 4; i++) line([[i * (60 + 60 * (1 - pull)), 160], [i * (55 + 55 * (1 - pull)), 1580]], 4, 'rgba(0,0,0,.18)');
 }
function scene(t) {
  const s = shotAt(t), u = clamp(seg(t, b0(s), b1(s)), 0, 1), dt = t - b0(s); g.save();
  switch (s) {
    case 'intro': { g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H); beam([[440, 0], [640, 0], [900, 1500], [180, 1500]], '#fff8e0', .08); F(E(540, 1480, 300, 40), 'rgba(0,0,0,.5)', 0); push(540, 1100, lerp(1.0, 1.08, u));
      fig(540, 1470, 1.15, { ...ARMAN, pose: { ...POSE.stand(), fa: [.25, .3], na: [.2, .3] }, t, mouth: 'grim', brow: -.2, look: [.3, 0] });
      card(150, 300, 780, 190, 'АРМАН · 16 ЛЕТ', 'Астана, обычный школьник', ss(seg(dt, .2, .6)) * (1 - ss(seg(dt, 2.9, 3.2))));
      if (dt > 3.0) { bigText('ЛЁГКИЕ', 380, 130, '#fff', ss(seg(dt, 3.0, 3.3))); bigText('ДЕНЬГИ', 520, 130, '#3aff8a', ss(seg(dt, 3.2, 3.5)), dt % .8 < .1 ? dt : 0); } break; }
    case 'shoes': { if (dt < 1.7) { g.fillStyle = '#e4dccb'; g.fillRect(0, 0, W, H); F(R(0, 1300, W, 620), '#b8a888', 0); F(R(80, 300, 300, 420, 8), '#5a7a9a', 6); F(R(700, 300, 300, 420, 8), '#5a7a9a', 6);
        for (const [x, K, d] of [[200, KIDS[0], 1], [420, KIDS[2], 1], [700, KIDS[1], -1], [900, KIDS[3], -1]]) { fig(x, 1560, .78, { ...K, dir: d, pose: { ...POSE.stand(), na: [1.1, 1.0] }, t, mouth: 'smile', look: [d * .4, .8] }); const hx = x + d * 70, hy = 1250; F(R(hx - 22, hy - 40, 44, 76, 8), '#14141a', 3); F(R(hx - 16, hy - 34, 32, 62, 5), '#5ec8ff', 0); glowAt(hx, hy, 90, 'rgba(94,200,255,.5)'); }
      } else { g.fillStyle = '#b8a888'; g.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) line([[0, 300 + i * 200], [W, 260 + i * 210]], 3, 'rgba(0,0,0,.12)'); for (let i = 0; i < 7; i++) line([[i * 180, 0], [i * 200 - 100, H]], 3, 'rgba(0,0,0,.08)');   // first person: looking down at my own sneakers
        const k = ss(seg(dt, 1.7, 2.1)); push(540, 1100, lerp(1.15, 1.0, k));
        F(L([[300, -40], [780, -40], [700, 700], [380, 700]]), '#2a2e38', 7); line([[540, 0], [540, 700]], 5, '#1a1e26');
        for (const [sx, d] of [[400, -1], [680, 1]]) { g.save(); g.translate(sx, 1060); g.rotate(d * .12); F(R(-110, -340, 220, 560, 110), '#f0f0ec', 7); F(R(-80, 100, 160, 110, 50), '#d8d8d4', 3); for (let i = 0; i < 4; i++) line([[-50, -220 + i * 50], [50, -220 + i * 50]], 6, '#9a9aa0');
          F(L([[-124, -40], [124, -90], [124, -10], [-124, 40]]), '#9aa0a8', 4); F(L([[-124, 90], [124, 60], [124, 130], [-124, 160]]), '#8a9098', 4); line([[-30, 160], [10, 210], [-10, 250]], 4, '#5a5a5e'); g.restore(); } } break; }
    case 'mom': { kitchen(t); push(540, 1100, lerp(1.0, 1.06, u)); F(R(160, 1180, 620, 36, 8), '#7a5236', 6); for (const lx of [190, 730]) F(R(lx, 1216, 24, 340, 6), '#5a3a26', 4);
      for (let i = 0; i < 5; i++) { g.save(); g.translate(300 + i * 70, 1168); g.rotate(-.1 + hash(i) * .2); F(R(-50, -10, 100, 14, 2), '#f4f4ec', 2); g.restore(); } F(R(560, 1110, 70, 60, 10), '#e8e4dc', 4);
      chair(420, 1560, .95, 1); fig(420, 1560, .95, { ...MOM, pose: { ...POSE.sit(), na: [2.3, 1.9], fa: [1.2, .9] }, t, mouth: 'grim', brow: .7, eyes: dt > 2 ? 'closed' : undefined, look: [.6, .8], headTilt: .12 });
      g.save(); g.globalAlpha = .9; F(R(860, 700, 180, 860, 0), '#2a2420', 0); g.restore(); fig(940, 1560, .8, { ...ARMAN, dir: -1, pose: POSE.stand(), t, mouth: 'grim', brow: .5, look: [-1, .2] }); break; }
    case 'offer': { g.fillStyle = '#05060a'; g.fillRect(0, 0, W, H); glowAt(540, 800, 800, 'rgba(60,110,200,.25)'); const sh = Math.sin(t * 1.3) * 4;
      phoneBody((x, y, w, h) => { chatTop(x, y, w, '+7 7•• ••• •• ••', false, 'незнакомый номер'); let yy = y + 220; const A = [.3, 2.1, 2.9, 3.7], M = ['Привет 👋', 'Лёгкая работа.', 'Курьер.', 'От 50 000 ₸ в день 💸'];
        M.forEach((m, i) => { yy += msg(x, yy, w, m, false, ss(seg(dt, A[i], A[i] + .3))) + 22; }); mono('00:47', x + w / 2, y + 196, 24, '#5a6a7a', 'center'); }, sh);
      hands(sh, 0); break; }
    case 'think': { bedroom(t, 'rgba(80,140,255,.3)'); bed(540, 1480); push(540, 1200, lerp(1.0, 1.08, u)); fig(560, 1430, .95, { ...ARMAN, pose: { ...POSE.sit(), na: [1.3, 1.0], fa: [1.2, 1.0] }, t, mouth: 'grim', brow: .3, look: [.4, .5] });
      F(R(620, 1150, 60, 100, 10), '#14141a', 3); F(R(626, 1156, 48, 88, 6), '#5ec8ff', 0); glowAt(650, 1190, 260, 'rgba(94,200,255,.5)');
      const k = ss(seg(dt, .2, .8)); if (k > 0) { g.save(); g.globalAlpha = k; F(E(440, 1000, 22, 22), '#fff', 4); F(E(400, 900, 34, 34), '#fff', 4); F(E(520, 560, 380, 250), '#fff', 7); g.font = '900 120px Rubik'; textC('50 000 ₸', 520, 540, 120, '#1a8a4a', 900); mono('в день', 520, 650, 46, '#555', 'center'); g.restore(); }
      tag('ЗАКЛАДКИ', 540, 880, '#c8241c', ss(seg(dt, 1.3, 1.6)), 70); break; }
    case 'curator': { g.fillStyle = '#05060a'; g.fillRect(0, 0, W, H); const sh = Math.sin(t * 1.3) * 4;
      phoneBody((x, y, w, h) => { chatTop(x, y, w, 'Куратор', true, 'был(а) недавно'); let yy = y + 220; const A = [.3, 1.4, 2.4];
        yy += msg(x, yy, w, 'Я по объявлению', true, ss(seg(dt, A[0], A[0] + .3))) + 22; yy += msg(x, yy, w, 'Привет. Имена нам\nне нужны.', false, ss(seg(dt, A[1], A[1] + .3))) + 22; msg(x, yy, w, 'Делай, что скажу —\nи будешь при деньгах.', false, ss(seg(dt, A[2], A[2] + .3)));
        const z = ss(seg(dt, 2.9, 3.4)); if (z > 0) { g.save(); g.globalAlpha = z; g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(x, y, w, h); catAva(x + w / 2, y + 560, 180 * z, Math.sin(t * 2.2) > .96 ? .1 : 1); g.restore(); } }, sh);
      hands(sh, 0); break; }
    case 'passport': { g.fillStyle = '#16120e'; g.fillRect(0, 0, W, H); F(R(0, 1100, W, 820), '#5a4030', 0); for (let i = 0; i < 6; i++) line([[0, 1150 + i * 130], [W, 1130 + i * 140]], 3, 'rgba(0,0,0,.25)');   // the desk under the phone
      passportDoc(540, 1640, 1.6); const sh = Math.sin(t * 1.3) * 3, sent = dt > 2.1;
      phoneBody((x, y, w, h) => { if (!sent) { g.fillStyle = '#000'; g.fillRect(x, y, w, h); g.save(); g.translate(0, -320); passportDoc(x + w / 2, y + 1000, 1.25); g.restore(); g.strokeStyle = '#ffd23a'; g.lineWidth = 5; for (const [cx, cy, dx, dy] of [[x + 60, y + 440, 1, 1], [x + w - 60, y + 440, -1, 1], [x + 60, y + 940, 1, -1], [x + w - 60, y + 940, -1, -1]]) { g.beginPath(); g.moveTo(cx + dx * 60, cy); g.lineTo(cx, cy); g.lineTo(cx, cy + dy * 60); g.stroke(); }
          F(E(x + w / 2, y + h - 150, 64, 64), '#fff', 6, '#888'); const fl = ss(seg(dt, 1.6, 1.7)) * (1 - ss(seg(dt, 1.7, 2.1))); if (fl > 0) { g.fillStyle = `rgba(255,255,255,${fl})`; g.fillRect(x, y, w, h); } }
        else { chatTop(x, y, w, 'Куратор', true); let yy = y + 220; yy += msg(x, yy, w, 'Скинь фото паспорта.\nДля безопасности.', false, 1) + 22; const a = ss(seg(dt, 2.2, 2.5)); g.save(); g.globalAlpha = a; F(R(x + w - 400, yy, 370, 280, 26), '#2a6a4a', 0); g.save(); g.translate(x + w - 215, yy + 130); passportDoc(0, 0, .8); g.restore(); mono('✓✓', x + w - 80, yy + 250, 28, '#5ec8ff'); g.restore(); } }, sh);
      hands(sh, sent ? 0 : ss(seg(dt, 1.3, 1.6)) * (1 - ss(seg(dt, 1.7, 2.0)))); break; }
    case 'mistake': { g.fillStyle = '#05060a'; g.fillRect(0, 0, W, H); const k = ss(seg(dt, 0, .5)); push(540, 900, lerp(1.0, .7, k));
      phoneBody((x, y, w, h) => { chatTop(x, y, w, 'Куратор', true); F(R(x + w - 400, y + 380, 370, 280, 26), '#2a6a4a', 0); g.save(); g.translate(x + w - 215, y + 510); passportDoc(0, 0, .8); g.restore(); mono('✓✓ прочитано', x + w - 250, y + 690, 26, '#5ec8ff'); }, 0); g.restore(); g.save();
      g.fillStyle = `rgba(80,0,0,${.45 * ss(seg(dt, .5, .9))})`; g.fillRect(0, 0, W, H); bigText('ОШИБКА №1', 900, 120, '#ff3a3a', ss(seg(dt, .6, .9)), dt % .6 < .1 ? dt : 0); break; }
    case 'garages': { const bob = Math.sin(t * 7) * 8; g.translate(0, bob); push(540, 900, lerp(1.0, 1.35, u)); garages(t, dt); bundle(760, 1290, .55, .2); glowAt(760, 1290, 140, 'rgba(255,230,180,.25)'); g.restore(); g.save();
      const pa = 1 - ss(seg(dt, 2.6, 3.2)); if (pa > 0) { g.save(); g.globalAlpha = pa; g.translate(640, 1180); g.rotate(-.15); F(R(0, 0, 260, 470, 34), '#101014', 6); F(R(14, 14, 232, 442, 24), '#0d1116', 0); mono('Куратор', 40, 60, 26, '#fff'); F(R(24, 100, 212, 120, 18), '#232c36', 0); mono('Гаражи.', 44, 140, 26, '#fff'); mono('Третий ряд.', 44, 186, 26, '#fff');
        F(E(-20, 380, 70, 100), SKN, 6); F(L([[-120, 800], [-60, 360], [40, 400], [40, 800]]), SLV, 6); g.restore(); } break; }
    case 'bundle': { g.fillStyle = '#2a2420'; g.fillRect(0, 0, W, H); garages(t, 0); g.fillStyle = 'rgba(10,8,6,.6)'; g.fillRect(0, 0, W, H); const sh = Math.sin(t * 45) * 7, sv = Math.cos(t * 38) * 5;   // close up: my own shaking hands around it
      g.translate(sh, sv); push(540, 1100, lerp(1.0, 1.1, u)); F(L([[-80, H], [-80, 1300], [200, 1100], [400, 1180], [380, 1400], [160, H]]), SLV, 7); F(L([[1160, H], [1160, 1300], [880, 1100], [680, 1180], [700, 1400], [920, H]]), SLV, 7);
      F(E(400, 1100, 170, 120), SKN, 7); F(E(680, 1100, 170, 120), SKN, 7); bundle(540, 1000, 1.5, -.08); for (let i = 0; i < 4; i++) F(R(300 + i * 60, 940 - (i % 2) * 10, 56, 120, 28), SKN, 5); F(R(700, 920, 56, 140, 28), SKN, 5);
      g.restore(); g.save(); g.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 3; i++) g.fillRect(0, (t * 900 + i * 640) % H, W, 6); break; }
    case 'paranoia': { push(540, 1000, lerp(1.0, 1.1, u)); streetDay(t); const turn = ss(seg(dt, .3, .9));
      car(lerp(1500, 860, ss(seg(dt, 1.4, 3.0))), 1180, .6);
      for (const [x, y, sc, K, d] of [[200, 1240, .55, PASSER[2], 1], [800, 1300, .62, PASSER[1], -1], [330, 1620, .95, PASSER[0], 1]]) fig(x, y, sc, { ...K, dir: d, pose: POSE.walk(t * 4 + x), t, mouth: 'grim', brow: -.5 * turn, eyes: turn > .5 ? 'wide' : undefined, look: [d * (1 - turn) * .8, 0] });
      g.restore(); g.save(); const p = .5 + .5 * Math.sin(t * 8); g.fillStyle = `rgba(160,0,0,${.12 + .1 * p})`; g.fillRect(0, 0, W, H); vignette(.9); break; }
    case 'paid': { g.fillStyle = '#05060a'; g.fillRect(0, 0, W, H); const sh = Math.sin(t * 1.3) * 4;
      phoneBody((x, y, w, h) => { g.fillStyle = grad(x, y, x, y + h, [[0, '#1a2a4a'], [1, '#0a1020']]); g.fillRect(x, y, w, h); mono('21:14', x + w / 2, y + 260, 120, '#fff', 'center'); mono('пятница', x + w / 2, y + 360, 34, '#c8d0e0', 'center');
        const k = eo(seg(dt, .3, .7)); g.save(); g.globalAlpha = k; g.translate(0, (1 - k) * -60); F(R(x + 30, y + 440, w - 60, 180, 30), 'rgba(240,244,250,.95)', 0); F(R(x + 60, y + 474, 60, 60, 14), '#2a8a5a', 0); textC('₸', x + 90, y + 506, 40, '#fff', 900);
        mono('Банк · сейчас', x + 140, y + 494, 26, '#666'); mono('Пополнение', x + 140, y + 540, 32, '#111'); mono('+50 000 ₸', x + 60, y + 590, 44, '#1a8a4a'); g.restore(); glowAt(x + w / 2, y + 530, 400, `rgba(60,255,140,${.25 * k})`); }, sh);
      hands(sh, 0); break; }
    case 'easy': { g.fillStyle = '#05060a'; g.fillRect(0, 0, W, H); const sh = Math.sin(t * 1.3) * 4;
      phoneBody((x, y, w, h) => { chatTop(x, y, w, 'Куратор', true); let yy = y + 220; yy += msg(x, yy, w, 'Видишь? 😉', false, ss(seg(dt, .2, .5))) + 22; yy += msg(x, yy, w, 'Лёгкие деньги.', false, ss(seg(dt, .7, 1.0))) + 22;
        yy += msg(x, yy, w, 'Завтра — 10 адресов.', false, ss(seg(dt, 2.2, 2.5))) + 22; const z = ss(seg(dt, 2.5, 2.9)); if (z > 0) { g.save(); g.globalAlpha = z; mono('10', x + w / 2, yy + 160, 200, '#ff3a3a', 'center'); g.restore(); } }, sh);
      hands(sh, 0); break; }
    case 'threat': { g.fillStyle = '#05060a'; g.fillRect(0, 0, W, H); const sh = Math.sin(t * 1.3) * 4 + (dt > 2.4 ? Math.sin(t * 30) * 3 : 0);
      phoneBody((x, y, w, h) => { chatTop(x, y, w, 'Куратор', true); let yy = y + 220; yy += msg(x, yy, w, 'Завтра — 10 адресов.', false, 1) + 22;
        const typed = 'Я больше не буду'.slice(0, Math.floor(clamp((dt - .3) * 9, 0, 16))); F(R(x + 20, y + h - 130, w - 40, 90, 45), '#1c242e', 0); mono(typed || 'Сообщение', x + 60, y + h - 85, 32, typed ? '#fff' : '#5a6a7a');
        const a = ss(seg(dt, 2.2, 2.5)); if (a > 0) { g.save(); g.globalAlpha = a; F(R(x + 30, yy, 400, 300, 26), '#232c36', 0); g.save(); g.translate(x + 230, yy + 150); passportDoc(0, 0, .9); g.restore(); g.restore(); yy += 322; }
        msg(x, yy, w, 'Подъезд 2, кв. 34.\nМама дома? 🙂', false, ss(seg(dt, 3.6, 3.9))); }, sh);
      hands(sh, ss(seg(dt, .3, .6)) * (1 - ss(seg(dt, 2.0, 2.3)))); g.restore(); g.save(); if (dt > 2.3) { g.fillStyle = `rgba(120,0,0,${.18 + .08 * Math.sin(t * 8)})`; g.fillRect(0, 0, W, H); } break; }
    case 'noway': { g.fillStyle = '#030304'; g.fillRect(0, 0, W, H); glowAt(540, 700, 700, 'rgba(255,200,40,.08)'); catAva(540, 640, 230, Math.sin(t * 3) > .97 ? .1 : 1); glowAt(466, 636, 90, 'rgba(255,210,60,.4)'); glowAt(614, 636, 90, 'rgba(255,210,60,.4)');
      bigText('ТЕПЕРЬ ТЫ С НАМИ.', 1010, 74, '#fff', ss(seg(dt, .1, .4))); bigText('УЙТИ НЕЛЬЗЯ.', 1110, 92, '#ff3a3a', ss(seg(dt, .8, 1.1)), dt % .7 < .1 ? dt : 0); break; }
    case 'window': { const pull = ss(seg(dt, .1, .9)); push(540, 1000, lerp(1.0, 1.12, ss(seg(dt, 1.0, 3.2)))); courtyardTop(t, dt); glowAt(540, 600, 900, 'rgba(255,240,220,.18)'); g.restore(); g.save(); windowFrame(t, pull); break; }
    case 'choice': { g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H); break; }
  }
  g.restore(); if (s !== 'choice') grade(t);
}
function skyV(c1, c2, c3) { g.fillStyle = grad(0, 0, 0, H, c3 ? [[0, c1], [.45, c2], [1, c3]] : [[0, c1], [1, c2]]); g.fillRect(0, 0, W, H); }
function grade(t) { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(196,190,204)'; g.fillRect(0, 0, W, H); g.restore(); vignette(.6); }
function hud(t) { g.save(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; for (const [x, y, dx, dy] of [[40, 150, 1, 1], [W - 40, 150, -1, 1], [40, H - 300, 1, -1], [W - 40, H - 300, -1, -1]]) { g.beginPath(); g.moveTo(x + dx * 60, y); g.lineTo(x, y); g.lineTo(x, y + dy * 60); g.stroke(); }
  g.font = '700 26px Rubik'; g.letterSpacing = '4px'; g.textBaseline = 'middle'; g.fillStyle = '#e8443c'; g.beginPath(); g.arc(78, 190, 8, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.8)'; g.textAlign = 'left'; g.fillText('ИСТОРИЯ', 98, 191); g.textAlign = 'right'; g.fillText(EP.title, W - 150, 191);
  const T1 = T.choice; g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(78, H - 330, W - 156, 5); g.fillStyle = '#e0b030'; g.fillRect(78, H - 330, (W - 156) * clamp(t / T1, 0, 1), 5); g.letterSpacing = '0px'; g.restore(); }
const CAPY = t => .7;   // above the bottom UI of TikTok / Shorts / Reels
function clock(t) { if (t < T.choice) hud(t); }
function cardA(t, x, y, w, h) {   // А: tell mum and go to the police — the kitchen, mum hugs Арман; a «ПОЛИЦИЯ» sign through the window
  g.fillStyle = '#d8ccb0'; g.fillRect(x, y, w, h); F(R(x, y + h * .66, w, h * .34), '#9a7a5a', 0); F(R(x + w - 330, y + 70, 260, 170, 8), '#1a2240', 5); F(R(x + w - 300, y + 120, 200, 60, 6), '#2a5ad8', 3); textC('ПОЛИЦИЯ', x + w - 200, y + 150, 30, '#fff', 900);
  glowAt(x + w - 200, y + 150, 160, 'rgba(80,140,255,.4)'); fig(x + 260, y + h * .92, .62, { ...MOM, pose: { ...POSE.stand(), na: [1.3, .9], fa: [1.2, .9] }, t, mouth: 'grim', brow: .6, look: [1, 0] }); fig(x + 400, y + h * .92, .58, { ...ARMAN, dir: -1, pose: { ...POSE.stand(), na: [1.2, .8] }, t, mouth: 'grim', brow: .7, headTilt: .15 }); }
function cardB(t, x, y, w, h) {   // Б: go out on the «shift» — night street, Арман in the hood with the phone, the dark car behind him
  g.fillStyle = '#080a14'; g.fillRect(x, y, w, h); for (let i = 0; i < 5; i++) { const bx = x + i * 190, bh = 160 + hash(i * 7) * 160; F(R(bx, y + h * .66 - bh, 170, bh, 0), '#12141e', 0); for (let k = 0; k < 4; k++) if (hash(i * 9 + k) > .4) F(R(bx + 20 + k * 36, y + h * .66 - bh + 30, 20, 26), '#e8c868', 0); }
  F(R(x, y + h * .66, w, h * .34), '#1a1a22', 0); car(x + w - 230, y + h * .9, .42); fig(x + 260, y + h * .9, .6, { ...ARMAN, hood: SLV, pose: POSE.walk(t * 4), t, mouth: 'grim', brow: -.4 }); F(R(x + 300, y + h * .9 - 250, 34, 56, 6), '#5ec8ff', 3); glowAt(x + 317, y + h * .9 - 222, 80, 'rgba(94,200,255,.5)'); }
function choice2(t) {
  const k = ss(seg(t, T.choice, T.choice + .4)); g.save(); g.globalAlpha = k; g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H);
  g.font = '900 70px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = '#000'; g.strokeText('ЧТО МНЕ ДЕЛАТЬ?', W / 2 - 70, 250); g.fillStyle = '#fff'; g.fillText('ЧТО МНЕ ДЕЛАТЬ?', W / 2 - 70, 250); g.restore();
  const C = [['А', 'РАССКАЗАТЬ МАМЕ И В ПОЛИЦИЮ', '#e8443c', cardA], ['Б', 'ВЫЙТИ НА СМЕНУ', '#2a7ae8', cardB]];
  C.forEach(([Lt, txt, col, draw], i) => { const t0 = VO10().t + [0, OPTB()][i], uu = eo(seg(t, t0, t0 + .4)); if (uu <= 0) return; const x = 80, y = 320 + i * 600, w = W - 220, h = 570;
    g.save(); g.globalAlpha = uu; g.translate(0, 40 * (1 - uu)); rr(x, y, w, h, 34); g.save(); g.clip(); draw(t, x, y, w, h); g.restore();
    rr(x, y, w, h, 34); g.lineWidth = 9; g.strokeStyle = '#000'; g.stroke(); rr(x, y + h - 130, w, 130, 0); g.save(); g.clip(); g.fillStyle = 'rgba(8,8,14,.85)'; g.fillRect(x, y + h - 130, w, 130); g.restore();
    g.beginPath(); g.arc(x + 80, y + h - 65, 46, 0, TAU); g.fillStyle = col; g.fill(); g.lineWidth = 6; g.strokeStyle = '#000'; g.stroke(); g.font = '900 60px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; const mL = g.measureText(Lt); g.fillText(Lt, x + 80, y + h - 65 + (mL.actualBoundingBoxAscent - mL.actualBoundingBoxDescent) / 2 - (mL.actualBoundingBoxAscent + mL.actualBoundingBoxDescent) / 2 + mL.actualBoundingBoxDescent);
    g.font = `900 ${txt.length > 22 ? 32 : 38}px Rubik`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(txt, x + 150, y + h - 65); g.textAlign = 'center'; g.restore(); });
  const fk = ss(seg(t, VO10().t + (DURS.v10 ?? 4.5) + .2, VO10().t + (DURS.v10 ?? 4.5) + .7)); g.save(); g.globalAlpha = fk; g.font = '900 46px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#000';
  g.strokeText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.fillStyle = '#ffd23a'; g.fillText('ПИШИ А ИЛИ Б 👇', W / 2 - 70, 1560); g.restore();
}
function epEvents() {
  const ev = [], at = (s, o = 0) => b0(s) + o;
  ev.push({ t: at('intro', 3.0), type: 'sting' }); for (const o of [.3, 2.1, 2.9, 3.7]) ev.push({ t: at('offer', o), type: 'pop' }); ev.push({ t: at('think', 1.3), type: 'hit' });
  for (const o of [.3, 1.4, 2.4]) ev.push({ t: at('curator', o), type: 'pop' }); ev.push({ t: at('curator', 2.9), type: 'sting' }); ev.push({ t: at('passport', 1.6), type: 'click' }); ev.push({ t: at('passport', 2.2), type: 'pop' });
  ev.push({ t: at('mistake', .6), type: 'hit' }); ev.push({ t: at('garages', 0), type: 'steps', d: b1('garages') - b0('garages'), slow: 1 }); ev.push({ t: at('bundle', 0), type: 'heart', d: b1('paranoia') - b0('bundle') });
  ev.push({ t: at('paranoia', 1.4), type: 'creak', d: 1.4 }); ev.push({ t: at('paid', .3), type: 'pop' }); for (const o of [.2, .7, 2.2]) ev.push({ t: at('easy', o), type: 'pop' });
  for (let x = at('threat', .3); x < at('threat', 2.0); x += .11) ev.push({ t: x, type: 'click' }); ev.push({ t: at('threat', 2.2), type: 'sting' }); ev.push({ t: at('threat', 2.3), type: 'heart', d: b1('noway') - at('threat', 2.3) }); ev.push({ t: at('threat', 3.6), type: 'pop' });
  ev.push({ t: at('noway', .8), type: 'hit' }); ev.push({ t: at('window', .1), type: 'creak', d: .8 }); ev.push({ t: at('window', 1.0), type: 'sting' });
  return ev;
}
