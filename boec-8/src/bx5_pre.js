// ---------------------------------------------------------------- pieces from episode 4
const QUIET = { tattoo: true, ink: true, skin: '#8a5a3a', bald: true, beard: '#1a1210', shorts: '#14141a', glove: '#e8e4dc', brow: .1, mouth: 'flat', pupil: .9 };
const VEGAS = { suit: '#16161c', legs: '#101014', head: { hair: '#1a1a1a', must: false, cap: '#f4f0e6', beard: '#2a2a2a', skin: '#c89070' } };
function civ(x, yf, s, o = {}) {   // the hero in street clothes: a dark hoodie, jeans, white sneakers; hand = [x, y] for a handshake
  g.save(); g.translate(x, yf); g.scale(s, s);
  for (const sx of [-1, 1]) { P(R(sx * 42 - 30, -230, 60, 222, 22), '#2a3a5a', 6); P(E(sx * 44, -12, 42, 18), '#f4f0e6', 6); }
  P(L([[-112, -180], [-118, -410], [-80, -452], [80, -452], [118, -410], [112, -180]]), o.hood || '#3a3a46'); P(L([[-70, -300], [70, -300], [62, -220], [-62, -220]]), '#33333e', 4);
  if (o.bag) { P(R(-150, -440, 40, 230, 14), '#7a4a2a', 5); }
  g.restore();
  const arm = (sx, tx, ty) => { const ax = x + sx * 112 * s, ay = yf - 420 * s; line([[ax, ay], [tx, ty]], 58 * s, INK); line([[ax, ay], [tx, ty]], 46 * s, o.hood || '#3a3a46'); P(E(tx, ty, 28 * s, 28 * s), SKIN, 5); };
  arm(-1, x - 130 * s, yf - 230 * s); if (o.hand) arm(1, o.hand[0], o.hand[1]); else arm(1, x + 130 * s, yf - 230 * s);
  head(x, yf - 520 * s, s, { ...ME, ...(o.face || {}) });
}
function burst(t, c1, c2) { g.fillStyle = c2; g.fillRect(0, 0, W, H); g.save(); g.translate(540, 960); g.rotate(t * .15); for (let i = 0; i < 18; i++) { g.rotate(TAU / 18); P(L([[0, 0], [-160, -1500], [160, -1500]]), c1, 0); } g.restore(); }
function card(x, y, w, h, title) { g.save(); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 30; P(R(x, y, w, h, 18), '#fbf8f0', 6); g.restore(); textC(title, x + w / 2, y + 70, 54, INK, 900); line([[x + 40, y + 120], [x + w - 40, y + 120]], 4, 'rgba(0,0,0,.15)'); }
function row(x, y, w, label, val, k, col = '#1f9a4a') { if (k <= 0) return; g.save(); g.globalAlpha = k; g.translate(30 * (1 - k), 0); g.font = '900 46px Rubik'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = INK; g.fillText(label, x, y); g.textAlign = 'right'; g.fillStyle = col; g.fillText(val, x + w, y); g.restore(); }
function plane(x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); P(L([[-30, -10], [-160, -150], [-110, -150], [40, -10]]), '#c8ccd6', 6); P(L([[-30, 10], [-160, 150], [-110, 150], [40, 10]]), '#b8bcc6', 6);
  P(R(-260, -40, 520, 80, 40), '#f4f6fa', 7); P(L([[-260, -10], [-320, -110], [-270, -110], [-200, -20]]), '#d8322a', 6); for (let i = 0; i < 6; i++) P(E(-120 + i * 50, -6, 12, 14), '#6aa8ff', 3); P(E(230, -4, 22, 18), '#2a3a5a', 3); g.restore(); }
function calendar(x, y, s, top, big) { g.save(); g.translate(x, y); g.scale(s, s); P(R(-110, -120, 220, 240, 18), '#fbf8f0', 6); P(R(-110, -120, 220, 64, 18), '#d8322a', 6); textC(top, 0, -88, 30, '#fff', 900); textC(big, 0, 30, 100, INK, 900); g.restore(); }
function clockIcon(x, y, r, t) { P(E(x, y, r, r), '#fbf8f0', 7); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line([[x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8], [x + Math.cos(a) * r * .92, y + Math.sin(a) * r * .92]], 4); }
  line([[x, y], [x + Math.cos(t * 3) * r * .7, y + Math.sin(t * 3) * r * .7]], 7); line([[x, y], [x + Math.cos(t * .4) * r * .45, y + Math.sin(t * .4) * r * .45]], 9); }
function backpack(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); P(R(-110, -140, 220, 280, 60), '#3a6a8a', 7); P(R(-80, 20, 160, 100, 30), '#2e5670', 6); line([[-60, -140], [-40, -190], [40, -190], [60, -140]], 10); g.restore(); }
function bubble(txt, x, y, a, tail = 1) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = '900 52px Rubik'; const w = g.measureText(txt).width + 70; P(R(x - w / 2, y - 60, w, 120, 36), '#fff', 7); P(L([[x + tail * 30, y + 58], [x + tail * 90, y + 58], [x + tail * 50, y + 120]]), '#fff', 7); P(R(x - w / 2 + 6, y - 54, w - 12, 108, 32), '#fff', 0); textC(txt, x, y + 2, 52, INK, 900); g.restore(); }
function vegasGym(t) { gym(t, { wall: '#2a2e3a', mat: '#1c1c24', motto: 'VEGAS FIGHT CLUB' }); }
function costCard(t, ks, tot) { card(150, 300, 780, 760, 'ЦЕНА ОДНОГО МЕСЯЦА'); const R0 = [['Зал', '$1 000'], ['Квартира', '$800'], ['Еда и диетолог', '$600'], ['Восстановление', '$500']];
  R0.forEach(([l, v], i) => row(210, 520 + i * 100, 660, l, v, ks[i], '#c0141c')); if (tot > 0) { line([[210, 920], [870, 920]], 5, 'rgba(0,0,0,.3)'); row(210, 980, 660, 'ИТОГО', '≈ $2 900', tot, '#c0141c'); }
  const fear = ks.reduce((a, b) => a + b, 0) / 4 + tot * .5; kid(300, 1300, 1.25, { ...ME, hood: '#3a3a46', look: [.5, -.6], brow: .3 + .6 * Math.min(1, fear), pupil: 1 - .45 * Math.min(1, fear), mouth: fear > .6 ? 'o' : 'flat', open: .4 + .5 * fear, sweat: fear > .3 }); }
function koPair(t, k, A, V, ax, vx, yf) {
  const st = ss(seg(k, .15, .45)), sr = st * (1 - ss(seg(k, .55, .75))), imp = k > .44 && k < .54, fall = ss(seg(k, .5, .85)), hit = st > .8 ? 1 : 0;
  g.save(); g.translate(vx, yf); g.rotate(.18 * hit * (1 - fall) + fall * 1.0); g.translate(-vx, -yf); fighter(vx + fall * 60, yf, 1.0, { ...V, dir: -1, turn: -.7, look: [-.8, 0], mouth: hit ? 'o' : 'flat', open: .9, closed: fall > .5, bruise: 1, blood: hit }); g.restore();
  fighter(ax + sr * 90, yf, 1.0, { ...A, dir: 1, punch: sr, side: 1, style: 'hook', turn: .7, look: [.8, 0] });
  if (imp) { const ix = vx - 40, iy = yf - 560; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; line([[ix + Math.cos(a) * 60, iy + Math.sin(a) * 60], [ix + Math.cos(a) * 160, iy + Math.sin(a) * 160]], 10, '#ffd23a'); } }
  return { imp, fall };
}
function desert(t, o = {}) {   // the desert camp: a white-hot sky (or a red sunset), a huge sun, dunes, cracked ground, heat shimmer
  const gr = g.createLinearGradient(0, 0, 0, 1400); if (o.sunset) { gr.addColorStop(0, '#5a1a3a'); gr.addColorStop(.6, '#e8542a'); gr.addColorStop(1, '#ffb050'); } else { gr.addColorStop(0, '#f08a3a'); gr.addColorStop(.55, '#ffb050'); gr.addColorStop(1, '#ffd08a'); }
  g.fillStyle = gr; g.fillRect(0, 0, W, H); const sx = 780, sy = o.sunset ? 1180 : 430; glowAt(sx, sy, 520, o.sunset ? 'rgba(255,150,60,.6)' : 'rgba(255,240,180,.45)'); P(E(sx, sy, 150, 150), o.sunset ? '#ffd070' : '#fff1b0', 0); P(E(sx, sy, 150, 150), null, 8, o.sunset ? 'rgba(0,0,0,0)' : 'rgba(255,200,90,.9)');
  P(L([[0, 1150], [260, 1050], [520, 1140], [800, 1020], [1080, 1120], [1080, 1400], [0, 1400]]), o.sunset ? '#a8482a' : '#e8a860', 0); P(L([[0, 1300], [340, 1220], [700, 1310], [1080, 1230], [1080, 1500], [0, 1500]]), o.sunset ? '#8a3a22' : '#d89048', 0);
  g.fillStyle = o.sunset ? '#7a321e' : '#c88040'; g.fillRect(0, 1450, W, 470); for (let i = 0; i < 26; i++) { const x = hash(i) * W, y = 1480 + hash(i * 3) * 420; line([[x, y], [x + 40 + hash(i * 5) * 50, y + 20], [x + 70, y - 10]], 4, o.sunset ? 'rgba(40,10,0,.4)' : 'rgba(110,60,20,.5)'); }
  if (!o.sunset) { g.save(); g.globalAlpha = .25; g.strokeStyle = '#fff'; g.lineWidth = 3; for (let k = 0; k < 6; k++) { const y = 1000 + k * 70; g.beginPath(); for (let x = 0; x <= W; x += 20) { const yy = y + Math.sin(x * .03 + t * 6 + k) * 8; x ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke(); } g.restore(); }
}
function signPost(x, y, txt) { P(R(x - 14, y, 28, 340, 6), '#5a3a22', 6); g.save(); g.translate(x, y); g.rotate(-.04); P(R(-260, -70, 520, 140, 12), '#6a4428', 7); textC(txt, 0, 4, 58, '#fff4dc', 900); g.restore(); }
function thermo(x, y, k) { P(R(x - 34, y - 300, 68, 360, 34), '#fbf8f0', 7); P(E(x, y + 60, 60, 60), '#d8202a', 7); P(R(x - 16, y - 260 * k, 32, 260 * k + 40, 16), '#d8202a', 0); for (let i = 0; i <= 5; i++) line([[x + 34, y - i * 52], [x + 54, y - i * 52]], 4); textC('+' + Math.round(50 * k) + '°', x + 150, y - 250 * k, 80, '#d8202a', 900); }
function van(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); P(R(-220, -170, 440, 170, 30), '#e8e4dc', 7); P(R(-180, -150, 120, 70, 10), '#6aa8ff', 5); P(R(-40, -150, 120, 70, 10), '#6aa8ff', 5); for (const dx of [-120, 0]) P(E(dx + 20, -105, 26, 28), '#16161c', 0); P(E(-130, 0, 44, 44), '#16161c', 6); P(E(130, 0, 44, 44), '#16161c', 6); g.restore(); }
function statCard(t, title, rows, x = 120, y = 360, w = 840) {   // a game-like character card: label, value, a bar; rows = [label, value, bar 0..1, k, colour]
  card(x, y, w, 150 + rows.length * 112, title); rows.forEach(([l, v, b, k, col], i) => { if (k <= 0) return; const yy = y + 190 + i * 112; g.save(); g.globalAlpha = k;
    g.font = '900 40px Rubik'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = INK; g.fillText(l, x + 50, yy); g.textAlign = 'right'; g.fillStyle = col || INK; g.fillText(v, x + w - 50, yy);
    P(R(x + 50, yy + 30, w - 100, 18, 9), 'rgba(0,0,0,.1)', 0); P(R(x + 50, yy + 30, (w - 100) * b * k, 18, 9), col || '#2a5ad8', 0); g.restore(); }); }
function tape(x, y, r, k) { g.save(); g.lineWidth = 16; g.strokeStyle = '#ffd23a'; g.beginPath(); g.ellipse(x, y, r, r * .35, 0, Math.PI * .1, Math.PI * (.1 + 1.9 * k)); g.stroke(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.restore(); }
function readout(x, y, txt, col = '#3aff7a') { P(R(x - 200, y - 70, 400, 140, 20), '#0a0a0e', 7); g.save(); g.font = '900 96px Rubik'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = col; g.shadowBlur = 24; g.fillStyle = col; g.fillText(txt, x, y + 4); g.restore(); }
function bench(t, k) {   // a side view of the bench press: the hero on the bench, the bar going up and down
  P(R(200, 1240, 680, 60, 16), '#3a3a46', 7); P(R(260, 1300, 30, 200, 6), '#2a2a30', 5); P(R(800, 1300, 30, 200, 6), '#2a2a30', 5); P(R(820, 900, 26, 400, 6), '#5a5a64', 5);
  g.save(); g.translate(520, 1240); g.rotate(-Math.PI / 2); fighter(0, 0, .85, { ...ME, guard: false, mouth: 'o', brow: .7, sweat: true }); g.restore();
  const by = lerp(1150, 980, (Math.sin(t * 4) * .5 + .5) * k); line([[560, 1210], [560, by]], 40, INK); line([[560, 1210], [560, by]], 28, SKIN); line([[340, by], [900, by]], 14, '#8a8a90'); for (const x of [380, 860]) P(R(x - 24, by - 90, 48, 180, 10), '#16161c', 5);
}
function punchMachine(t, n) { P(R(700, 700, 260, 900, 20), '#c0141c', 8); P(E(700, 980, 90, 120), '#2a2a30', 7); readout(830, 820, String(Math.round(n)), '#ffd23a'); P(R(720, 1500, 220, 100, 10), '#16161c', 6); }
function skillBar(name, k, y = 470) { P(R(140, y - 50, 800, 100, 24), 'rgba(10,10,16,.75)', 0); g.save(); g.font = '900 40px Rubik'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(name, 180, y + 2); g.restore(); P(R(640, y - 14, 260, 28, 14), 'rgba(255,255,255,.2)', 0); P(R(640, y - 14, 260 * k, 28, 14), '#3aff7a', 0); }
function bagFrame(x, hit) { P(R(x - 200, 820, 24, 760, 6), '#6a4428', 6); P(R(x + 176, 820, 24, 760, 6), '#6a4428', 6); P(R(x - 210, 800, 420, 36, 8), '#6a4428', 6); g.save(); g.translate(x, 836); g.rotate(hit * .12); line([[0, 0], [0, 80]], 6, '#8a8a90'); P(R(-90, 80, 180, 520, 60), '#2a2a30', 7); g.restore(); }
