// ---------------------------------------------------------------- «Лёгкие деньги» · серия 1: people, props, places, first-person shots (1080×1920)
// people are drawn in the «Путь наверх» style: the big round head (dn_head.js), thick ink outlines, a simple front-facing body with real clothes and sneakers
const ARMAN = { top: '#3a4458', pants: '#2a3a5a', shoe: '#f4f0e6', face: { hair: '#1a1210', skin: '#ecbf98' } };
const MOM = { girl: 1, kit: 'cardigan', top: '#c8645a', inner: '#f4e4d4', pants: '#3a3046', shoe: '#5a3a2a', ear: 1, lash: 1, face: { hc: '#3a2016', skin: '#f2cca8' } };
const KIDS = [{ kit: 'shirt', top: '#e8e4dc', pants: '#2a3a5a', shoe: '#e8443c', face: { hair: '#6a4a2a', glasses: true, skin: '#f3c6a2' } }, { top: '#4a6a9a', pants: '#3a3a42', shoe: '#ffffff', face: { hair: '#141010', skin: '#c8905e' } },
  { girl: 1, lash: 1, top: '#e8a0b4', pants: '#3a4a7a', shoe: '#ffffff', face: { hc: '#3a2014', skin: '#f3c6a2' } }, { top: '#5a8a5a', pants: '#3a3a3a', shoe: '#1a1a1a', face: { hair: '#d8a050', skin: '#f6d2b4' } }];
const PASSER = [{ kit: 'coat', top: '#2a2a30', pants: '#1a1a20', shoe: '#0c0c0e', face: { hair: '#1a1a1a', skin: '#e0b088' } }, { top: '#6a6a72', pants: '#2a2a2a', shoe: '#3a3a3a', face: { bald: 1, beard: '#8a8a8a', glasses: true, skin: '#d8a888' } },
  { girl: 1, lash: 1, kit: 'coat', top: '#3a6a7a', pants: '#2a2a3a', shoe: '#e8e4dc', face: { hc: '#6a3a1a', skin: '#f0c8a4' } }, { top: '#8a3a3a', pants: '#2a3a5a', shoe: '#f4f0e6', face: { hair: '#2a1a12', cap: '#1a1a22', skin: '#c8905e' } },
  { girl: 1, lash: 1, kit: 'coat', top: '#c8a060', pants: '#3a3030', shoe: '#2a1a12', face: { hc: '#1a1210', mom: 1, skin: '#e8b890' } }, { top: '#2a4a3a', pants: '#1a1a20', shoe: '#ffffff', face: { hair: '#4a2a1a', beard: '#3a2214', skin: '#d8a070' } },
  { top: '#4a4a8a', pants: '#2a2a2a', shoe: '#e8443c', face: { hair: '#101010', skin: '#9a6a48' } }, { kit: 'coat', top: '#9a8a7a', pants: '#2a2a30', shoe: '#1a1a1a', face: { hair: '#d0d0d0', glasses: true, skin: '#ecc4a0' } }];
const SKN = '#ecbf98', SLV = '#3a4458';
function limbI(pts, w, s, col) { line(pts, w + 12 * s, INK); line(pts, w, col); }
function personArms(x, yf, s, o = {}) {   // thick arms from the shoulders to o.la / o.ra (world points), or hanging and swinging
  const ph = o.walk, wk = ph != null, sw = wk ? Math.sin(ph) : 0, bob = wk ? Math.abs(Math.cos(ph)) * 8 : 0, dy = (o.crouch || 0) * 170, top = o.top || '#3a3a46', skin = o.face?.skin || SKN;
  const X = v => x + v * s, Y = v => yf + (v + dy - bob) * s;
  let la = o.la, ra = o.ra; if (o.phone) { la = la || [X(-40), Y(-318)]; ra = ra || [X(40), Y(-318)]; }
  for (const sx of [-1, 1]) { const tg = sx < 0 ? la : ra, tx = tg ? tg[0] : X(sx * 132), ty = tg ? tg[1] : Y(-232 + (wk ? sx * sw * 16 : 0));
    limbI([[X(sx * 108), Y(-420)], [tx, ty]], 46 * s, s, top); P(E(tx, ty, 28 * s, 28 * s), skin, 5 * s); }
  if (o.phone) { const [col, cam, glow] = o.phone; handPhone(x, Y(-336), s * 1.05, col, 0, cam); if (glow) glowAt(x, Y(-430), 220 * s, 'rgba(110,200,255,.35)'); }
}
function person(x, yf, s, o = {}) {   // stand / walk (o.walk = phase) / crouch (o.crouch 0..1); o.legs = 0 hides the legs (behind a table or a blanket); o.arms = 0 → draw them later with personArms
  const ph = o.walk, wk = ph != null, sw = wk ? Math.sin(ph) : 0, bob = wk ? Math.abs(Math.cos(ph)) * 8 : 0, cr = o.crouch || 0;
  const top = o.top || '#3a3a46', pants = o.pants || '#2a3a5a', shoe = o.shoe || '#f4f0e6', fem = o.girl || o.face?.mom;
  const dy = cr * 170, X = v => x + v * s, Y = v => yf + (v + dy - bob) * s;
  const legs = () => { for (const sx of [-1, 1]) {
    const lift = wk ? Math.max(0, sx * sw) * 18 * s : 0, fx = X(sx * (44 + 18 * cr)) + (wk ? sx * sw * 26 * s : 0), fy = yf - lift;
    const hip = [X(sx * 44), Y(-200)], knee = [X(sx * (46 + 92 * cr)) + (wk ? sx * sw * 13 * s : 0), yf - (112 + 24 * cr) * s - lift * .5];
    limbI([hip, knee, [fx, fy - 20 * s]], 58 * s, s, pants);
    P(L([[fx - 46 * s, fy - 4 * s], [fx - 48 * s, fy - 34 * s, fx, fy - 36 * s], [fx + 48 * s, fy - 34 * s, fx + 46 * s, fy - 4 * s]]), shoe, 6 * s);   // a front-view sneaker
    P(R(fx - 50 * s, fy - 10 * s, 100 * s, 14 * s, 6 * s), '#e8e4dc', 5 * s); line([[fx - 16 * s, fy - 30 * s], [fx + 16 * s, fy - 30 * s]], 4 * s, 'rgba(0,0,0,.35)'); } };
  if (o.legs !== 0 && !cr) legs();
  g.save(); g.translate(x, yf + (dy - bob) * s); g.scale(s, s);
  if (o.kit === 'coat' || o.kit === 'cardigan') { P(L([[-110, -150], [-118, -410], [-80, -452], [80, -452], [118, -410], [110, -150]]), top); if (o.inner) P(L([[-46, -452], [0, -330], [46, -452]]), o.inner, 5); line([[0, o.inner ? -330 : -440], [0, -150]], 5); for (let i = 0; i < 3; i++) P(E(14, -300 + i * 50, 6, 6), INK, 0); }
  else { P(L([[-112, -180], [-118, -410], [-80, -452], [80, -452], [118, -410], [112, -180]]), top);
    if (o.kit === 'shirt') { P(L([[-46, -452], [0, -398], [46, -452]]), '#f4f0e6', 5); for (let i = 0; i < 4; i++) P(E(0, -370 + i * 46, 5, 5), INK, 0); }
    else { P(L([[-70, -300], [70, -300], [62, -222], [-62, -222]]), 'rgba(0,0,0,.14)', 4); P(L([[-60, -452], [0, -420], [60, -452]]), 'rgba(0,0,0,.18)', 4); line([[-22, -432], [-26, -350]], 5, '#e8e4dc'); line([[22, -432], [26, -350]], 5, '#e8e4dc'); } }
  g.restore();
  if (o.legs !== 0 && cr) legs();   // squatting: the knees come out in front of the body
  if (o.arms !== 0) personArms(x, yf, s, o);
  const hy = Y(-520), F2 = o.face || {}; if (o.hood) P(E(x, hy + 10 * s, 130 * s, 132 * s), top, 7 * s);
  headB(x, hy, s, { ...F2, girl: o.girl, look: o.look, mouth: o.mouth, brow: o.brow, blink: o.blink, closed: o.closed, open: o.open, sweat: o.sweat, tilt: o.tilt, mean: o.mean, turn: o.turn });
  if (o.lash && !o.closed && !(o.blink > .5)) { g.save(); g.translate(x, hy); g.rotate(o.tilt || 0); g.scale(s, s); for (const sx of [-1, 1]) { line([[sx * 62, -24], [sx * 78, -34]], 6); line([[sx * 54, -34], [sx * 64, -46]], 6); } g.restore(); }
  if (o.hood) P(L([[X(-124), hy + 14 * s], [X(-128), hy - 148 * s, x, hy - 150 * s], [X(128), hy - 148 * s, X(124), hy + 14 * s], [X(102), hy + 10 * s], [X(104), hy - 116 * s, x, hy - 120 * s], [X(-104), hy - 116 * s, X(-102), hy + 10 * s]]), top, 7 * s);
  if (o.ear) for (const sx of [-1, 1]) P(E(X(sx * 102), hy + 44 * s, 9 * s, 9 * s), '#f0c040', 4 * s);
}
function handPhone(x, y, s, col, rot = 0, cam = 1) {   // a phone seen from the back: the case colour and the camera block tell the models apart
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); P(R(-40, -78, 80, 156, 16), col, 6); P(R(-36, -74, 72, 148, 13), null, 3, 'rgba(255,255,255,.25)');
  if (cam === 1) { P(R(-32, -68, 44, 44, 12), 'rgba(0,0,0,.55)', 4); for (const [cx, cy] of [[-20, -56], [-20, -36], [0, -46]]) P(E(cx, cy, 7, 7), '#1a2030', 3, '#888'); }
  else if (cam === 2) { P(R(-32, -70, 64, 26, 12), '#16161c', 4); P(E(-15, -57, 7, 7), '#2a3a5a', 3, '#888'); P(E(15, -57, 7, 7), '#2a3a5a', 3, '#888'); }
  else { P(E(-20, -56, 11, 11), '#16161c', 4); P(E(-20, -28, 11, 11), '#16161c', 4); P(E(4, -56, 4, 4), '#fff6c0', 0); }
  P(E(0, 30, 12, 12), null, 3, 'rgba(0,0,0,.25)'); g.restore(); }
function redPack(x, y, s, rot = 0) {   // the «закладка»: a tiny bundle wrapped in red tape
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); P(R(-34, -22, 68, 44, 16), '#d8202a', 6); line([[-30, -6], [30, -12]], 5, '#a0101a'); line([[-28, 9], [32, 3]], 5, '#a0101a'); P(E(-12, -9, 9, 4), 'rgba(255,255,255,.55)', 0); g.restore(); }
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
function passportDoc(x, y, s, open = 1) {   // a made-up passport: the photo is Арман himself, a fictional name and date
  g.save(); g.translate(x, y); g.scale(s, s);
  F(R(-190, -130, 380, 260, 18), '#ece6d6', 5); g.save(); g.beginPath(); g.roundRect(-190, -130, 380, 260, 18); g.clip(); g.fillStyle = '#2a5a8a'; g.fillRect(-190, -130, 380, 46); g.restore(); textC('ПАСПОРТ', 0, -107, 26, '#fff', 900);
  F(R(-172, -72, 120, 150, 8), '#d6e2ec', 3); g.save(); g.beginPath(); g.rect(-172, -72, 120, 150); g.clip(); g.fillStyle = ARMAN.top; g.beginPath(); g.ellipse(-112, 92, 62, 44, 0, 0, TAU); g.fill(); headB(-112, 4, .4, { ...ARMAN.face }); g.restore();
  g.save(); g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#7a8088'; g.font = '700 14px Rubik'; g.fillText('ФАМИЛИЯ', -34, -64); g.fillText('ИМЯ', -34, -14); g.fillText('ДАТА РОЖДЕНИЯ', -34, 36);
  g.fillStyle = '#1a1e26'; g.font = '900 28px Rubik'; g.fillText('ТЕМИРОВ', -34, -40); g.fillText('АРМАН', -34, 10); g.font = '700 24px Rubik'; g.fillText('12.03.2010', -34, 60);
  g.fillStyle = '#6a6458'; g.font = '700 15px monospace'; g.fillText('P<TEMIROV<<ARMAN<<<<<<<<<<<', -172, 100); g.fillText('A0000000<0<<<1003120M<<<<<<', -172, 118); g.restore(); g.restore(); }
function classroom(t) { g.fillStyle = '#e4dccb'; g.fillRect(0, 0, W, H); F(R(0, 1320, W, 600), '#b8a888', 0); for (let i = 0; i < 6; i++) line([[0, 1360 + i * 100], [W, 1350 + i * 106]], 3, 'rgba(0,0,0,.08)');
  P(R(250, 340, 580, 320, 10), '#2f5a46', 8); line([[300, 420], [520, 410]], 4, 'rgba(255,255,255,.5)'); line([[300, 480], [460, 476]], 4, 'rgba(255,255,255,.4)'); P(R(250, 660, 580, 18, 4), '#8a6a4a', 5);
  for (const wx of [40, 880]) { P(R(wx, 300, 160, 460, 8), '#8ab0d0', 7); line([[wx + 80, 300], [wx + 80, 760]], 6); } }
function sneakerShot(t, dt) {   // close up, side view: my own worn sneaker — grey tape round the toe, the sole coming off at the front
  g.fillStyle = '#c8bca4'; g.fillRect(0, 0, W, H); F(R(0, 900, W, 1020), '#a89878', 0); F(R(0, 840, W, 60), '#8a7a62', 0); for (let i = 0; i < 9; i++) line([[0, 960 + i * 110], [W, 950 + i * 116]], 3, 'rgba(0,0,0,.1)');
  const tap = Math.max(0, Math.sin((dt - 1.7) * 6)), fl = .02 + tap * .13; g.save(); g.translate(500, 1080 - tap * 10); g.scale(1.1, 1.1);
  P(E(60, 48, 380, 18), 'rgba(0,0,0,.25)', 0);
  P(L([[-270, -1300], [-20, -1300], [-30, -280], [-262, -280]]), '#2a3a5a'); line([[-150, -1300], [-148, -300]], 4, 'rgba(0,0,0,.25)'); P(R(-276, -330, 262, 60, 12), '#2e3e60');   // the jeans
  P(R(-260, -290, 236, 60, 8), '#e8e4dc', 6);   // the sock
  P(L([[120, -30], [430, -34], [430, -30 + 300 * Math.tan(fl) + 30]]), '#1a1410', 0);   // the dark gap where the sole has come off
  g.save(); g.translate(120, -30); g.rotate(fl); P(L([[0, 0], [300, 0], [330, 10, 324, 40], [300, 66, 250, 70], [0, 70]]), '#eeeae0'); line([[10, 46], [300, 46]], 4, '#b8b4aa'); g.restore();   // the toe of the sole hangs open
  P(L([[-300, -30], [120, -30], [120, 40], [-286, 40], [-312, 6]]), '#eeeae0'); line([[-290, 16], [120, 16]], 4, '#b8b4aa');   // the back of the sole
  const UP = L([[-300, -30], [-318, -190, -276, -280], [-30, -292], [10, -330], [70, -300], [60, -270], [200, -170], [340, -130, 420, -70], [440, -40, 420, -30]]);
  P(UP, '#dcd6c8'); g.save(); g.beginPath(); UP(); g.clip();
  P(L([[-250, -150], [40, -120], [180, -90], [190, -60], [30, -80], [-250, -110]]), '#c4beb0', 4);   // a plain side panel, no logo
  for (const [a, b] of [[226, 282], [300, 350]]) { P(L([[a, -240], [b, -240], [b + 40, 40], [a + 40, 40]]), '#9aa0a8', 5); line([[a + 12, -230], [a + 46, 30]], 5, 'rgba(255,255,255,.45)'); for (let k = 0; k < 4; k++) line([[a + k * 15, -200 + k * 6], [a + k * 15 + 8, -190 + k * 6]], 3, '#7a8088'); }   // grey tape wrapped round the toe
  for (let i = 0; i < 7; i++) P(E(-220 + hash(i * 5) * 360, -230 + hash(i * 9) * 180, 8 + hash(i) * 10, 5 + hash(i) * 6), 'rgba(110,90,60,.35)', 0);   // dirt
  g.restore(); P(UP, null, 7);
  for (let i = 0; i < 4; i++) { const lx = 70 + i * 42, ly = -268 + i * 26; line([[lx - 22, ly - 10], [lx + 20, ly + 20]], 7, '#f4f0e6'); line([[lx - 22, ly + 20], [lx + 20, ly - 10]], 7, '#f4f0e6'); }   // laces
  P(L([[-282, -282], [-30, -292]], false), null, 9); g.restore(); }
function yard(t) {   // a quiet courtyard behind the blocks: a wall, a fence, one tree and a bench — nobody around
  skyV('#7a8cb0', '#e0cdb4'); P(R(-20, 260, 1120, 820, 0), '#9a8e80', 6); for (let r = 0; r < 6; r++) for (let i = 0; i < 6; i++) P(R(40 + i * 175, 320 + r * 120, 90, 80, 4), hash(r * 7 + i) > .7 ? '#e8d8a0' : '#4a5468', 4);
  P(R(0, 1040, W, 880), '#6e7e4c', 0); P(L([[380, 1920], [520, 1040], [600, 1040], [880, 1920]]), '#9a9488', 0);
  for (let i = 0; i < 13; i++) line([[i * 90, 960], [i * 90, 1100]], 9, '#4a4a50'); line([[0, 990], [W, 990]], 8, '#4a4a50'); line([[0, 1060], [W, 1060]], 8, '#4a4a50');   // the fence
  P(R(180, 1270, 260, 26, 8), '#8a6a4a'); P(R(180, 1220, 260, 22, 8), '#8a6a4a'); for (const lx of [200, 400]) P(R(lx, 1296, 18, 90, 4), '#4a3a2a');   // the bench
  P(L([[650, 1570], [668, 1150], [712, 1150], [730, 1570]]), '#6a4a30'); line([[690, 1250], [600, 1130]], 22, '#6a4a30');   // the tree
  for (const [cx, cy, r] of [[690, 980, 230], [560, 1080, 150], [820, 1060, 160], [690, 860, 160]]) P(E(cx, cy, r, r * .9), '#4a7a3a'); for (let i = 0; i < 10; i++) P(E(560 + hash(i) * 260, 880 + hash(i * 3) * 240, 30, 24), '#5a8a46', 0);
  P(E(690, 1572, 120, 14), 'rgba(0,0,0,.2)', 0); }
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
    case 'intro': { g.fillStyle = '#0a0a12'; g.fillRect(0, 0, W, H); beam([[440, 0], [640, 0], [900, 1620], [180, 1620]], '#fff8e0', .08); F(E(540, 1610, 300, 40), 'rgba(0,0,0,.5)', 0); push(540, 1150, lerp(1.0, 1.08, u));
      person(540, 1610, 1.4, { ...ARMAN, brow: .25, look: [.3, 0], blink: blinkAt(t, 1) });
      card(150, 300, 780, 190, 'АРМАН · 16 ЛЕТ', 'Астана, обычный школьник', ss(seg(dt, .2, .6)) * (1 - ss(seg(dt, 2.9, 3.2))));
      if (dt > 3.0) { bigText('ЛЁГКИЕ', 380, 130, '#fff', ss(seg(dt, 3.0, 3.3))); bigText('ДЕНЬГИ', 520, 130, '#3aff8a', ss(seg(dt, 3.2, 3.5)), dt % .8 < .1 ? dt : 0); } break; }
    case 'shoes': { if (dt < 1.7) { classroom(t); push(540, 1200, lerp(1.0, 1.05, dt / 1.7));   // everyone in class with a new phone — four different models, backs to us
        for (const [x, K, col, cam] of [[175, KIDS[0], '#e8c87a', 1], [405, KIDS[2], '#ff8ab0', 3], [655, KIDS[1], '#26262c', 1], [895, KIDS[3], '#9a7ad8', 2]])
          person(x, 1540, .82, { ...K, phone: [col, cam, 1], look: [0, .9], mouth: 'smile', blink: blinkAt(t, x) });
      } else { push(540, 1200, lerp(1.12, 1.0, ss(seg(dt, 1.7, 2.2)))); sneakerShot(t, dt); } break; }
    case 'mom': { kitchen(t); push(540, 1100, lerp(1.0, 1.06, u));
      g.save(); g.globalAlpha = .9; F(R(840, 700, 200, 860, 0), '#2a2420', 0); g.restore(); person(940, 1560, .8, { ...ARMAN, look: [-1, .3], brow: .6, blink: blinkAt(t, 3) });   // me, in the doorway
      const mx = 420, my = 1450, ms = .95; person(mx, my, ms, { ...MOM, legs: 0, arms: 0, look: [.2, .9], brow: .5, closed: dt > 2.3, blink: blinkAt(t, 5), tilt: .07 });
      P(R(130, 1180, 680, 36, 8), '#7a5236'); P(R(144, 1216, 652, 360, 0), '#e8d8b8'); for (let i = 0; i < 6; i++) line([[160 + i * 110, 1222], [160 + i * 110, 1570]], 4, 'rgba(180,80,60,.25)');   // the table with a cloth
      for (let i = 0; i < 5; i++) { g.save(); g.translate(270 + i * 62, 1172); g.rotate(-.12 + hash(i) * .24); P(R(-50, -12, 100, 16, 2), '#f6f6ee', 3); g.restore(); } P(R(600, 1110, 70, 66, 10), '#e8e4dc', 5); P(E(680, 1140, 16, 20), null, 5);   // bills, a mug
      personArms(mx, my, ms, { ...MOM, la: [mx - 110, 1166], ra: [mx + 70, 1168] }); break; }
    case 'offer': { g.fillStyle = '#05060a'; g.fillRect(0, 0, W, H); glowAt(540, 800, 800, 'rgba(60,110,200,.25)'); const sh = Math.sin(t * 1.3) * 4;
      phoneBody((x, y, w, h) => { chatTop(x, y, w, '+7 7•• ••• •• ••', false, 'незнакомый номер'); let yy = y + 220; const A = [.3, 2.1, 2.9, 3.7], M = ['Привет 👋', 'Лёгкая работа.', 'Курьер.', 'От 50 000 ₸ в день 💸'];
        M.forEach((m, i) => { yy += msg(x, yy, w, m, false, ss(seg(dt, A[i], A[i] + .3))) + 22; }); mono('00:47', x + w / 2, y + 196, 24, '#5a6a7a', 'center'); }, sh);
      hands(sh, 0); break; }
    case 'think': { bedroom(t, 'rgba(80,140,255,.3)'); push(540, 1200, lerp(1.0, 1.08, u)); P(R(150, 1250, 300, 120, 44), '#c8ccd8');
      person(560, 1590, .95, { ...ARMAN, legs: 0, phone: ['#2a2e36', 2, 1], look: [0, .8], brow: .35, blink: blinkAt(t, 2) });
      P(L([[90, 1420], [990, 1400], [1010, 1720], [70, 1720]]), '#2a3048'); line([[200, 1500], [880, 1480]], 5, 'rgba(0,0,0,.3)'); P(R(60, 1710, 960, 90, 10), '#1a1e2c');   // the blanket over my legs
      const k = ss(seg(dt, .2, .8)); if (k > 0) { g.save(); g.globalAlpha = k; F(E(440, 1000, 22, 22), '#fff', 4); F(E(400, 900, 34, 34), '#fff', 4); F(E(520, 560, 380, 250), '#fff', 7); textC('50 000 ₸', 520, 540, 120, '#1a8a4a', 900); mono('в день', 520, 650, 46, '#555', 'center'); g.restore(); }
      tag('ЗАКЛАДКИ', 540, 860, '#c8241c', ss(seg(dt, 1.3, 1.6)), 70); break; }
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
    case 'garages': { const bob = Math.sin(t * 7) * 8; g.translate(0, bob); push(540, 900, lerp(1.0, 1.35, u)); garages(t, dt); redPack(400, 1150, .42, .15); glowAt(400, 1150, 70 + 20 * Math.sin(t * 5), 'rgba(255,60,60,.45)'); g.restore(); g.save();
      const pa = 1 - ss(seg(dt, 2.6, 3.2)); if (pa > 0) { g.save(); g.globalAlpha = pa; g.translate(640, 1180); g.rotate(-.15); F(R(0, 0, 260, 470, 34), '#101014', 6); F(R(14, 14, 232, 442, 24), '#0d1116', 0); mono('Куратор', 40, 60, 26, '#fff'); F(R(24, 100, 212, 120, 18), '#232c36', 0); mono('Гаражи.', 44, 140, 26, '#fff'); mono('Третий ряд.', 44, 186, 26, '#fff');
        F(E(-20, 380, 70, 100), SKN, 6); F(L([[-120, 800], [-60, 360], [40, 400], [40, 800]]), SLV, 6); g.restore(); } break; }
    case 'bundle': { g.fillStyle = '#2a2420'; g.fillRect(0, 0, W, H); garages(t, 0); g.fillStyle = 'rgba(10,8,6,.6)'; g.fillRect(0, 0, W, H); const sh = Math.sin(t * 45) * 7, sv = Math.cos(t * 38) * 5;   // close up: the tiny red packet in my shaking open hand
      g.translate(sh, sv); push(540, 1150, lerp(1.0, 1.12, u)); P(L([[330, H + 40], [400, 1380], [690, 1380], [760, H + 40]]), SLV);
      for (const [fx, fh, fr] of [[410, 230, -.16], [490, 270, -.05], [575, 262, .05], [655, 220, .16]]) { g.save(); g.translate(fx, 1040); g.rotate(fr); P(R(-36, -fh, 72, fh + 40, 36), SKN); line([[-20, -fh * .45], [20, -fh * .45]], 4, 'rgba(0,0,0,.25)'); g.restore(); }
      g.save(); g.translate(350, 1220); g.rotate(-.95); P(R(-38, -190, 76, 200, 38), SKN); g.restore(); P(E(540, 1190, 200, 180), SKN); line([[400, 1150], [520, 1240], [660, 1200]], 4, 'rgba(0,0,0,.2)'); line([[420, 1260], [560, 1300]], 4, 'rgba(0,0,0,.2)');
      redPack(545, 1170, 1.25, -.12); glowAt(545, 1170, 160, 'rgba(255,60,60,.3)');
      g.restore(); g.save(); g.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 3; i++) g.fillRect(0, (t * 900 + i * 640) % H, W, 6); break; }
    case 'paranoia': {
      if (dt < 3.1) { push(540, 1000, lerp(1.0, 1.08, dt / 3.1)); streetDay(t); const turn = ss(seg(dt, .5, 1.1));   // a busy street: everyone seems to look at me
        car(lerp(1500, 840, ss(seg(dt, 1.0, 2.8))), 1110, .45);
        const CROWD = [[120, 1040, .3, 7, 1], [400, 1030, .28, 3, -1], [700, 1050, .32, 1, -1], [930, 1060, .3, 6, 1], [240, 1150, .42, 4, 1], [820, 1170, .46, 5, -1], [540, 1120, .38, 2, 1], [110, 1380, .62, 6, -1], [960, 1400, .64, 0, -1], [330, 1600, .9, 2, 1], [800, 1620, .92, 3, -1]];
        for (const [x0, y, sc, k, d] of CROWD) { const x = x0 + d * 46 * sc * dt; person(x, y, sc, { ...PASSER[k], walk: t * 6 + x0, look: [d * .8 * (1 - turn), 0], brow: -.5 * turn, mean: turn > .6 && k % 2 === 0, blink: blinkAt(t, x0) }); }
        g.restore(); g.save(); const p = .5 + .5 * Math.sin(t * 8); g.fillStyle = `rgba(160,0,0,${.12 + .1 * p})`; g.fillRect(0, 0, W, H); vignette(.9); }
      else if (dt < 4.9) { const d2 = dt - 3.1; yard(t);   // the empty courtyard: I walk up to the tree, squat, leave the tiny red packet, stand up
        const wx = lerp(-160, 470, ss(seg(d2, 0, .85))), cr = ss(seg(d2, .85, 1.1)) * (1 - ss(seg(d2, 1.45, 1.75))), placed = d2 > 1.25;
        person(wx, 1590, .78, { ...ARMAN, hood: 1, walk: d2 < .85 ? d2 * 10 : null, crouch: cr, ra: cr > .2 ? [lerp(wx + 100, 636, cr), lerp(1420, 1548, cr)] : null, look: [.8, .3 + .6 * cr], brow: .5, sweat: 1, blink: blinkAt(t, 9) });
        if (placed) { redPack(636, 1552, .5, .12); glowAt(636, 1552, 60, 'rgba(255,60,60,.35)'); } g.fillStyle = 'rgba(20,0,0,.12)'; g.fillRect(0, 0, W, H); vignette(.7); }
      else { const d3 = dt - 4.9, sh = Math.sin(t * 1.3) * 3; yard(t); redPack(636, 1552, .5, .12); g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, 0, W, H);   // and the photo of it, through my phone camera
        phoneBody((x, y, w, h) => { g.save(); g.translate(x + w / 2, y + h / 2); g.scale(2.4, 2.4); g.translate(-650, -1500); yard(t); redPack(636, 1552, .5, .12); g.restore();
          const fx = x + w / 2 + (636 - 650) * 2.4, fy = y + h / 2 + (1552 - 1500) * 2.4, fk = ss(seg(d3, .3, .6)); g.strokeStyle = '#ffd23a'; g.lineWidth = 5; const r = lerp(150, 90, fk);
          if (d3 > .2) for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { g.beginPath(); g.moveTo(fx + dx * r, fy + dy * (r - 34)); g.lineTo(fx + dx * r, fy + dy * r); g.lineTo(fx + dx * (r - 34), fy + dy * r); g.stroke(); }
          F(E(x + w / 2, y + h - 140, 62, 62), '#fff', 6, '#888'); const fl = ss(seg(d3, .9, 1.0)) * (1 - ss(seg(d3, 1.0, 1.4))); if (fl > 0) { g.fillStyle = `rgba(255,255,255,${fl})`; g.fillRect(x, y, w, h); }
          if (d3 > 1.1) { F(R(x + 40, y + h - 200, 110, 120, 12), '#222', 4, '#fff'); g.save(); g.beginPath(); g.rect(x + 44, y + h - 196, 102, 112); g.clip(); g.translate(x + 95, y + h - 140); g.scale(.45, .45); g.translate(-650, -1520); yard(t); redPack(636, 1552, .5, .12); g.restore(); } }, sh);
        hands(sh, ss(seg(d3, .65, .9)) * (1 - ss(seg(d3, 1.0, 1.3)))); }
      break; }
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
  glowAt(x + w - 200, y + 150, 160, 'rgba(80,140,255,.4)'); const fy = y + h * .97;
  person(x + 400, fy, .5, { ...ARMAN, la: [x + 300, fy - 150 * .5], look: [-1, .3], brow: .7, tilt: .12 }); person(x + 250, fy, .54, { ...MOM, ra: [x + 360, fy - 400 * .5], look: [1, .2], brow: .5, closed: 1 }); }
function cardB(t, x, y, w, h) {   // Б: go out on the «shift» — night street, Арман in the hood with the phone, the dark car behind him
  g.fillStyle = '#080a14'; g.fillRect(x, y, w, h); for (let i = 0; i < 5; i++) { const bx = x + i * 190, bh = 160 + hash(i * 7) * 160; F(R(bx, y + h * .66 - bh, 170, bh, 0), '#12141e', 0); for (let k = 0; k < 4; k++) if (hash(i * 9 + k) > .4) F(R(bx + 20 + k * 36, y + h * .66 - bh + 30, 20, 26), '#e8c868', 0); }
  F(R(x, y + h * .66, w, h * .34), '#1a1a22', 0); car(x + w - 230, y + h * .9, .42); const fy = y + h * .97;
  person(x + 260, fy, .52, { ...ARMAN, hood: 1, walk: t * 6, phone: ['#2a2e36', 2, 1], look: [0, .8], brow: .5 }); }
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
  ev.push({ t: at('paranoia', 1.4), type: 'creak', d: 1.4 }); ev.push({ t: at('paranoia', 3.1), type: 'steps', d: .85, slow: 1 }); ev.push({ t: at('paranoia', 4.35), type: 'pop' }); ev.push({ t: at('paranoia', 5.8), type: 'click' }); ev.push({ t: at('paid', .3), type: 'pop' }); for (const o of [.2, .7, 2.2]) ev.push({ t: at('easy', o), type: 'pop' });
  for (let x = at('threat', .3); x < at('threat', 2.0); x += .11) ev.push({ t: x, type: 'click' }); ev.push({ t: at('threat', 2.2), type: 'sting' }); ev.push({ t: at('threat', 2.3), type: 'heart', d: b1('noway') - at('threat', 2.3) }); ev.push({ t: at('threat', 3.6), type: 'pop' });
  ev.push({ t: at('noway', .8), type: 'hit' }); ev.push({ t: at('window', .1), type: 'creak', d: .8 }); ev.push({ t: at('window', 1.0), type: 'sting' });
  return ev;
}
