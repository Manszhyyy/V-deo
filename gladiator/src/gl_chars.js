// ---------------------------------------------------------------- «Гладиатор из Фракии»: people
const ARIS = { hair: '#3a2418', mole: true }, BRENN = { hair: '#c8642a', beard: '#c8642a', skin: '#f0c8a8' }, KAS = { hair: '#9a9a9a', bald: false, scar: true, beard: '#8a8a8a', skin: '#d8a888', mean: true };
const MARC = { hair: '#2a2a2a', skin: '#e8b898', mean: false }, EMP = { hair: '#d8c8a0', skin: '#f0d0b0' }, RETI = { hair: '#1a1a1a', skin: '#a8724a' }, MINO = { skin: '#c89070', beard: '#1a1a1a' };
function sandal(x, y, s) { P(E(x, y, 40 * s, 16 * s), '#6a4428', 5 * s); line([[x - 20 * s, y - 30 * s], [x + 20 * s, y - 10 * s]], 4 * s, '#6a4428'); }
// a gladiator in side view (dir ±1): loincloth and belt, a greave, an arm guard on the sword arm; weapon: sword | trident | axe | spear | wood; shield: scutum | round | none; helm: murm | thraex | mino | none
function glad(x, yf, s, o = {}) {
  const d = o.dir || 1, sk = o.skin || SKIN, big = o.big ? 1.3 : 1, ph = o.walk, bob = ph != null ? Math.abs(Math.sin(ph)) * 8 : 0, atk = o.atk || 0, blk = o.block || 0, lean = o.lean || 0;
  const S2 = s * big; g.save(); g.translate(x, yf - bob * S2); g.scale(S2 * d, S2); g.rotate(lean);
  const legA = ph != null ? Math.sin(ph) * .35 : 0;
  for (const [sx, a] of [[-1, -legA], [1, legA]]) { g.save(); g.translate(sx * 40, -230); g.rotate(a); P(R(-30, 0, 60, 225, 26), sk, 6); if (o.greave !== false && sx === 1) P(R(-34, 110, 68, 110, 20), '#b8b8c4', 6); P(E(8, 222, 42, 16), '#6a4428', 6); g.restore(); }
  P(L([[-108, -270], [108, -270], [92, -150], [0, -118], [-92, -150]]), o.cloth || '#efe4cc'); P(R(-114, -300, 228, 44, 12), '#6a4428', 6); P(E(0, -278, 18, 16), '#e0b030', 4);
  P(L([[-96, -290], [-124, -420], [-90, -460], [90, -460], [124, -420], [96, -290]]), sk); if (!o.back) { line([[-46, -400], [0, -384, 46, -400]], 4); line([[0, -372], [0, -300]], 3); }
  if (o.galerus) P(L([[60, -470], [150, -520], [150, -400], [90, -420]]), '#b8b8c4', 6);
  if (o.tattoo) P(E(-40, -360, 22, 22), null, 5, '#2a2a4a');
  // the back arm (holding the weapon), drawn before the body's front details
  const hx = lerp(-70, 230, atk), hy = lerp(-300, -400, atk) - (o.raise ? 260 : 0); line([[-40, -430], [hx * .5 - 40, (hy - 430) / 2 + 40], [hx, hy]], 62, INK); line([[-40, -430], [hx * .5 - 40, (hy - 430) / 2 + 40], [hx, hy]], 48, sk);
  P(R(hx - 40, hy - 70, 80, 90, 20), '#b8b8c4', 5);   // the manica (arm guard)
  P(E(hx, hy, 32, 30), sk, 5); const wa = o.raise ? -1.2 : lerp(-.5, .15, atk);
  g.save(); g.translate(hx, hy); g.rotate(wa);
  if (o.weapon === 'trident') { line([[-200, 0], [260, 0]], 14, '#6a4428'); for (const yy of [-24, 0, 24]) line([[230, yy * .8], [300, yy]], 9, '#c8ccd4'); line([[230, -24], [230, 24]], 9, '#c8ccd4'); }
  else if (o.weapon === 'axe') { line([[-60, 0], [240, 0]], 18, '#5a3a22'); P(L([[200, -10], [260, -110], [300, -10]]), '#c8ccd4', 6); P(L([[200, 10], [260, 110], [300, 10]]), '#c8ccd4', 6); }
  else if (o.weapon === 'spear') { line([[-160, 0], [260, 0]], 12, '#6a4428'); P(L([[250, -16], [320, 0], [250, 16]]), '#c8ccd4', 5); }
  else if (o.weapon === 'wood') { line([[0, 0], [170, 0]], 26, '#8a5a32'); line([[-20, 0], [20, 0]], 34, '#5a3a22'); }
  else if (o.weapon !== 'none') { P(L([[10, -14], [170, -10], [200, 0], [170, 10], [10, 14]]), '#dce0e8', 5); line([[0, -26], [0, 26]], 12, '#c8a030'); line([[-30, 0], [0, 0]], 14, '#6a4428'); }
  g.restore();
  // the front arm with the shield / the net
  const sy = -330 - blk * 110, sxp = 70 + blk * 20; line([[40, -430], [sxp, sy]], 62, INK); line([[40, -430], [sxp, sy]], 48, sk);
  if (o.shield === 'scutum') { P(R(sxp - 60, sy - 190, 120, 340, 18), o.shieldCol || '#a8241c', 7); P(R(sxp - 48, sy - 178, 96, 316, 12), null, 5, '#e0b030'); P(E(sxp, sy - 20, 26, 26), '#e0b030', 5); if (o.crack) line([[sxp - 30, sy - 120], [sxp + 10, sy - 40], [sxp - 20, sy + 40]], 6, '#2a1a10'); }
  else if (o.shield === 'round') { P(E(sxp + 10, sy - 10, 110, 110), o.shieldCol || '#5a3a22', 7); P(E(sxp + 10, sy - 10, 86, 86), null, 5, '#c8a030'); P(E(sxp + 10, sy - 10, 26, 26), '#c8a030', 5); }
  else if (o.net) { g.save(); g.translate(sxp + 30, sy + 20); for (let i = -3; i <= 3; i++) { line([[i * 16, -40], [i * 22, 60]], 3, '#d8c8a0'); line([[-60, i * 14 + 10], [60, i * 16 + 14]], 3, '#d8c8a0'); } g.restore(); }
  else P(E(sxp, sy, 30, 30), sk, 5);
  g.restore();
  const hy0 = yf - (520 + bob) * S2, hx0 = x; head(hx0, hy0, S2, { ...o, turn: (o.turn ?? .7) * d, look: o.look || [d * .8, 0] }); helm(hx0, hy0, S2, o.helm, d, o.helmCol);
}
function helm(x, y, s, type, d = 1, col) {
  if (!type || type === 'none') return; g.save(); g.translate(x, y); g.scale(s * d, s); const M = col || '#b8b8c4';
  P(L([[-112, 0], [-118, -86, 0, -122], [118, -86, 112, 0], [90, -20], [-90, -20]]), M, 7); P(R(-150, -30, 300, 34, 16), M, 6);   // the bowl and the brim
  P(R(-118, -20, 34, 110, 14), M, 6);   // a cheek guard (the face stays visible)
  if (type === 'murm') P(L([[-40, -120], [10, -190], [120, -150], [60, -112]]), '#b8241c', 6);
  if (type === 'thraex') { P(L([[-20, -118], [40, -200], [70, -118]]), M, 6); P(L([[-20, -150], [-100, -200], [-60, -130]]), '#e8e4dc', 5); }
  if (type === 'mino') { for (const sx of [-1, 1]) P(L([[sx * 90, -80], [sx * 190, -160], [sx * 210, -260], [sx * 160, -170], [sx * 110, -110]]), '#efe4cc', 6); }
  g.restore();
}
// a legionary: red tunic, segmented armour, a helmet with a crest, a big shield and a spear
function legion(x, yf, s, o = {}) { const d = o.dir || 1, ph = o.walk, bob = ph != null ? Math.abs(Math.sin(ph)) * 8 : 0; g.save(); g.translate(x, yf - bob * s); g.scale(s * d, s);
  for (const sx of [-1, 1]) { P(R(sx * 40 - 30, -230, 60, 225, 26), SKIN, 6); sandal(sx * 40 + 8, -8, 1); } P(L([[-106, -260], [106, -260], [96, -170], [-96, -170]]), '#b8241c');
  P(L([[-100, -270], [-120, -430], [-86, -462], [86, -462], [120, -430], [100, -270]]), '#a8acb6'); for (let i = 0; i < 4; i++) line([[-110, -300 - i * 40], [110, -300 - i * 40]], 5, '#6a6e78');
  line([[30, -430], [140, -300]], 50, INK); line([[30, -430], [140, -300]], 38, SKIN); line([[140, -700], [140, 0]], 10, '#6a4428'); P(L([[130, -700], [140, -760], [150, -700]]), '#c8ccd4', 4);
  P(R(-40, -480, 130, 330, 16), '#a8241c', 7); P(E(25, -320, 22, 22), '#e0b030', 4); line([[-30, -320], [80, -320]], 6, '#e0b030'); g.restore();
  head(x, yf - (520 + bob) * s, s, { hair: '#2a1a14', turn: .6 * d, look: [d * .8, 0], mouth: 'flat', brow: -.4, ...(o.face || {}) }); helm(x, yf - (520 + bob) * s, s, 'murm', d, '#a8acb6');
  if (o.crest) { g.save(); g.translate(x, yf - (520 + bob) * s); g.scale(s, s); P(R(-120, -170, 240, 50, 20), '#b8241c', 5); g.restore(); } }
// a man in a tunic or a toga (Кассий, Марцелл, a trader, the emperor, a senator): arms down, crossed, raised or pointing
function robe(x, yf, s, o = {}) { const fat = o.fat ? 1.35 : 1; g.save(); g.translate(x, yf); g.scale(s, s);
  for (const sx of [-1, 1]) { P(R(sx * 40 - 28, -200, 56, 195, 24), o.skin || SKIN, 6); sandal(sx * 40 + 6, -8, 1); }
  P(L([[-110 * fat, -170], [-118 * fat, -420], [-86, -462], [86, -462], [118 * fat, -420], [110 * fat, -170]]), o.col || '#efe8d8'); if (o.stripe) line([[-70, -455], [-90 * fat, -175]], 22, o.stripe);
  if (o.belt) P(R(-112 * fat, -300, 224 * fat, 30, 10), '#6a4428', 5); if (o.cape) P(L([[80, -460], [150, -440], [170, -160], [100, -170]]), o.cape, 6);
  g.restore(); const A = (sx, tx, ty) => { line([[x + sx * 110 * fat * s, yf - 420 * s], [tx, ty]], 56 * s, INK); line([[x + sx * 110 * fat * s, yf - 420 * s], [tx, ty]], 44 * s, o.col || '#efe8d8'); P(E(tx, ty, 26 * s, 26 * s), o.skin || SKIN, 5); };
  if (o.cross) { line([[x - 100 * s, yf - 330 * s], [x + 100 * s, yf - 310 * s]], 60 * s, INK); line([[x - 100 * s, yf - 330 * s], [x + 100 * s, yf - 310 * s]], 48 * s, o.col || '#efe8d8'); }
  else { A(-1, x - 140 * s * fat, yf - (o.raiseL ? 760 : 220) * s); A(1, o.point ? x + 300 * s : x + 140 * s * fat, o.point ? yf - 520 * s : yf - (o.raise ? 760 : 220) * s); if (o.ring) P(E(x + 140 * s * fat, yf - 220 * s, 10 * s, 10 * s), '#ffd23a', 0); }
  head(x, yf - 520 * s, s, { turn: o.turn || 0, look: o.look || [0, 0], mouth: o.mouth || 'flat', brow: o.brow ?? 0, ...(o.face || {}) });
  if (o.wreath) { g.save(); g.translate(x, yf - 520 * s); g.scale(s, s); for (let i = -5; i <= 5; i++) P(E(i * 18, -96 + Math.abs(i) * 6, 14, 8, i * .2), '#3a8a3a', 0); g.restore(); } }
function lion(x, y, s, o = {}) { const d = o.dir || 1, p = o.pounce || 0; g.save(); g.translate(x, y - p * 120 * s); g.scale(s * d, s); g.rotate(-p * .3); const C = '#d8a050';
  line([[-200, -120], [-300, -200], [-320, -120]], 16, C); for (const [lx, a] of [[-150, p * .6], [-110, -p * .4], [110, -p * .8], [150, p * .3]]) { g.save(); g.translate(lx, -100); g.rotate(a); P(R(-22, 0, 44, 110, 18), C, 5); g.restore(); }
  P(E(0, -150, 210, 90), C, 7); P(E(190, -210, 110, 110), '#8a4a1e', 7); P(E(210, -205, 70, 66), C, 6); P(E(240, -225, 10, 10), '#1a1a1a', 0); P(E(268, -190, 18, 12), '#3a1a10', 0);
  if (o.roar) { P(E(250, -170, 30, 22 * o.roar), '#5a1010', 4); } g.restore(); }
