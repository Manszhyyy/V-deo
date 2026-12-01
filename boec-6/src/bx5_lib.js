// ---------------------------------------------------------------- episode 5: through the pain
const PALACH = { skin: '#d8a888', bald: true, beard: '#1a1a1a', tattoo: true, ink: true, scar: true, shorts: '#111116', glove: '#8a1a1a', mean: true, pupil: .7, brow: -.4 };
const DOC = { coat: '#f4f6fa', tie: '#2a5ad8', hair: '#9a9a9a', glasses: true };
function spaced(txt, x, y, size, col, sp) { g.save(); g.font = `900 ${size}px Rubik`; g.letterSpacing = sp + 'px'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * .16; g.strokeStyle = '#000'; g.strokeText(txt, x + sp / 2, y); g.fillStyle = col; g.fillText(txt, x + sp / 2, y); g.letterSpacing = '0px'; g.restore(); }
function tapedFist(x, y, s, pulse) {   // a clenched fist seen from the front: four curled fingers, the thumb across them, tape round the wrist and knuckles, the cracked bone glowing
  glowAt(x + 30 * s, y - 20 * s, 200 * s, `rgba(255,30,40,${.25 + .45 * pulse})`, 1); g.save(); g.translate(x, y); g.scale(s, s);
  P(R(-80, 60, 160, 150, 30), SKIN, 7); for (const yy of [90, 130, 170]) line([[-80, yy], [80, yy + 8]], 18, '#f4f0e6');
  P(R(-118, -60, 236, 150, 50), SKIN, 7);
  for (let i = 0; i < 4; i++) { const fx = -88 + i * 58; P(R(fx - 27, -128, 54, 96, 26), SKIN, 7); line([[fx - 14, -70], [fx + 14, -70]], 4, 'rgba(0,0,0,.35)'); P(E(fx, -120, 14, 8), 'rgba(255,255,255,.35)', 0); }
  line([[-120, -20], [120, -10]], 22, '#f4f0e6'); line([[-120, -20], [120, -10]], 4, 'rgba(0,0,0,.12)');
  P(L([[-118, 10], [-40, -20], [40, -10], [30, 30], [-100, 50]]), SKIN, 7); line([[-40, 0], [20, 4]], 4, 'rgba(0,0,0,.3)');
  g.restore(); }
function xrayBox(t, broken, crackK) { glowAt(540, 820, 700, 'rgba(160,210,255,.35)'); P(R(180, 360, 720, 900, 20), '#cfe6ff', 8); P(R(220, 400, 640, 820, 10), '#13233f', 0); const B = '#e8f2ff';
  for (const dx of [-50, 50]) P(R(500 + dx - 22, 900, 44, 300, 22), B, 0); P(E(540, 860, 130, 70), B, 0);
  [[400, 700], [470, 660], [540, 650], [610, 660], [680, 700]].forEach(([x, y], i) => { line([[540 + (i - 2) * 40, 840], [x, y]], 26, B); line([[x, y], [x + (i - 2) * 6, y - 110]], 22, B); line([[x + (i - 2) * 6, y - 120], [x + (i - 2) * 10, y - 200]], 18, B); });
  line([[300, 820], [380, 760]], 26, B); line([[380, 760], [360, 680]], 22, B);
  if (crackK > 0) { g.save(); g.globalAlpha = crackK; if (broken) { line([[555, 770], [600, 735], [585, 720], [625, 700]], 12, '#ff2a3a'); line([[570, 790], [610, 760]], 8, '#ff2a3a'); glowAt(595, 740, 140, 'rgba(255,40,60,.7)', 1); } else line([[575, 760], [590, 745], [580, 730], [598, 712], [588, 700]], 9, '#ff2a3a'); g.restore(); } }
function rank10(t, u) { g.fillStyle = '#0a0c16'; g.fillRect(0, 0, W, H); glowAt(540, 300, 800, 'rgba(200,40,40,.25)'); textC('РЕЙТИНГ UFC', 540, 300, 78, '#fff', 900); textC('ТОП-10', 540, 390, 46, '#ffc83a', 900);
  const top = 500, rh = 92, r = lerp(11, 8, ss(seg(u, .1, .55))), N = ['ГРОМ', 'ВОЛК', 'ХАН', 'ТОРО', 'ЯСТРЕБ', 'ДЖЕКСОН', 'РЕЙ', 'ПАЛАЧ', 'БАРС', 'ЛИС'];
  const rowR = (pos, name, fill) => { const y = top + (pos - 1) * rh; P(R(150, y - 38, 800, 78, 18), fill, 5); textC(name, 560, y + 2, 44, '#fff', 900); };
  for (let i = 1; i <= 11; i++) textC(String(i), 95, top + (i - 1) * rh + 2, 42, i === 11 ? 'rgba(255,255,255,.3)' : 'rgba(255,255,255,.6)', 900);
  N.forEach((n, j) => { const i = j + 1, pos = i + clamp(i + 1 - r, 0, 1); g.save(); g.globalAlpha = clamp(11.6 - pos, 0, 1); rowR(pos, n, n === 'ПАЛАЧ' ? '#3a1a1e' : '#1c2034'); g.restore(); });
  const y = top + (r - 1) * rh; g.save(); g.shadowColor = '#ffd23a'; g.shadowBlur = 30; P(R(140, y - 44, 820, 90, 20), '#b8322a', 7); g.restore(); textC('ТЫ', 560, y + 2, 52, '#fff', 900); }
function combo(dt, seq) {   // seq: [start, move, dur]; moves: jab (left), cross (right), hook, upper, kick, knee; the opponent is rocked at each peak
  const me = { punch: 0, side: 1, style: undefined, kick: 0, knee: 0 }; let hit = 0;
  for (const [st, mv, d] of seq) { const k = (dt - st) / d; if (k <= 0 || k >= 1) continue; const v = Math.sin(Math.PI * k); if (v > .85) hit = 1;
    if (mv === 'kick') me.kick = v; else if (mv === 'knee') me.knee = v; else { me.punch = v; me.side = mv === 'jab' ? -1 : 1; me.style = mv === 'hook' ? 'hook' : mv === 'upper' ? 'upper' : undefined; } }
  return { me, hit };
}
function hallway(t) { g.fillStyle = '#1c2230'; g.fillRect(0, 0, W, H); P(R(0, 1400, W, 520), '#12161e', 0); line([[0, 1400], [W, 1400]], 6); for (let i = 0; i < 3; i++) { P(E(260 + i * 300, 180, 70, 22), '#e8eef8', 4); glowAt(260 + i * 300, 200, 360, 'rgba(230,240,255,.25)'); }
  P(R(0, 300, 230, 1110, 0), '#0c0f16', 0); P(R(220, 300, 26, 1110, 0), '#3a4252', 0); }
function aloneScene(t, u, t0) { g.fillStyle = '#1a1e28'; g.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) { P(R(20 + i * 178, 300, 170, 1000, 6), '#2e3644', 6); P(R(150 + i * 178, 800, 12, 60, 4), '#6a6a70', 3); }
      g.fillStyle = '#12151c'; g.fillRect(0, 1300, W, 620); const fl = Math.sin(t * 23) > .92 || Math.sin(t * 7.3) > .97 ? .35 : 1; const sw = Math.sin(t * .9) * .12;
      g.save(); g.translate(540, 0); g.rotate(sw); line([[0, 0], [0, 170]], 5); P(E(0, 200, 26, 34), fl > .5 ? '#fff4c8' : '#6a6450', 5); g.restore(); glowAt(540 + Math.sin(sw) * 200, 300, 900, `rgba(255,230,160,${.32 * fl})`);
      push(540, 1250, lerp(1.0, 1.14, u)); kid(560, 1080, 1.5, { ...ME, hood: SKIN, bare: true, look: [0, .9], brow: .9, mouth: 'flat', blink: blinkAt(t, 4), bruise: 1 }); bruiseAt(560, 1080, 1.5, 0, 1);
      P(R(40, 1440, 1000, 60, 14), '#6a4a34', 7); P(R(90, 1500, 30, 260, 6), '#4a3424', 5); P(R(960, 1500, 30, 260, 6), '#4a3424', 5);
      P(R(370, 1420, 380, 150, 50), '#1e2a4a', 7); for (const kx of [455, 665]) { P(R(kx - 52, 1540, 104, 230, 40), SKIN, 7); P(E(kx, 1790, 70, 30), '#f4f0e6', 7); }
      P(R(380, 1360, 360, 90, 40), '#f4f0e6', 7); line([[400, 1385], [720, 1392]], 4, 'rgba(0,0,0,.12)'); line([[400, 1420], [720, 1427]], 4, 'rgba(0,0,0,.12)');
      const tr = (t * .6) % 1; if (tr < .7) P(E(560 - 50 * 1.5, 1080 + 30 * 1.5 + tr * 160, 9, 13), 'rgba(120,190,255,.85)', 0);
      g.save(); g.translate(180, 1430); g.rotate(-.05); P(R(-80, -22, 160, 44, 10), '#16161c', 5); g.restore(); if (Math.sin(t * 5) > -.2) { glowAt(180, 1420, 150, 'rgba(80,160,255,.5)', 1); }
      g.setTransform(1, 0, 0, 1, 0, 0); { const kp = ss(seg(t, t0 + 1.2, t0 + 1.6)); if (kp > 0) { g.save(); g.globalAlpha = kp; P(R(110, 360, 420, 150, 24), 'rgba(16,20,30,.92)', 4, 'rgba(255,255,255,.25)'); textC('ПРОПУЩЕННЫЙ', 320, 410, 30, '#ff6a6a', 900); textC('СТАРЫЙ ТРЕНЕР', 320, 465, 36, '#fff', 900); g.restore(); } }
  vignette(.7);
}
