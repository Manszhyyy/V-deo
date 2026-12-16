// ---------------------------------------------------------------- the edit
const GOLD = '#ffcf4a', SKY = '#00afca';
// [start, length, image, colour?, word, word colour, move]
const SH = [[0, 2.6, 1, 0, 'ҰЛЫ ДАЛА'], [2.6, 2.2, 2, 0], [4.8, 2.8, 3, 0, 'БАБАЛАР АМАНАТЫ'], [7.6, 2.0, 4, 0], [9.6, 2.4, 5, 0, 'ҚАЗАҚПЫН'],
  [12.0, 2.4, 6, 1, 'ТӘУЕЛСІЗ ЕЛ', GOLD], [14.4, 1.6, 7, 1], [16.0, 1.6, 8, 1],
  [17.6, 1.05, 9, 1, 'АСТАНА'], [18.65, 1.05, 10, 1, 'БОЛАШАҚ'], [19.7, 1.05, 11, 1, 'АЛМАТЫ'], [20.75, 1.05, 12, 1, 'ДӘСТҮР'], [21.8, 1.05, 13, 1, 'ӨНЕР'], [22.85, 1.05, 16, 1, 'БІРЛІК'], [23.9, 1.4, 14, 1, 'РУХ'],
  [25.3, 6.2, 15, 1]];
const DUR = 31.5, WAKE = 12.0, NOW = 17.6, END = 25.3;
const VO = [['v1', .5, 'Бұл — Ұлы Дала.'], ['v2', 4.95, 'Бабаларымыз бұл жерді бізге аманат етті.'], ['v3', 10.0, 'Біз — қазақпыз.'], ['v4', 12.15, 'Біз — тәуелсіз елміз!'], ['v5', 27.0, 'Тәуелсіздік күні құтты болсын!']].map(([id, t, text]) => ({ id, t, text }));
const IMG = {}; const loads = [...new Set(SH.map(s => s[2]))].map(n => new Promise(r => { const im = new Image(); im.onload = () => { IMG[n] = im; r(); }; im.onerror = r; im.src = `img/${String(n).padStart(2, '0')}.jpg`; }));
function photo(n, u, k, colour, dir, a = 1) {   // Ken Burns: slow zoom and pan; black-and-white or graded colour
  const im = IMG[n]; if (!im || a <= 0) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a;
  const z = (1 + (dir % 2 ? .1 * (1 - u) : .1 * u)) * k, w = W * 1.2 * z, h = H * 1.2 * z, px = (dir % 3 - 1) * 40 * (u - .5);
  g.filter = colour ? 'saturate(1.18) contrast(1.06)' : 'grayscale(1) contrast(1.2) brightness(.92)'; g.drawImage(im, W / 2 - w / 2 + px, H / 2 - h / 2, w, h); g.filter = 'none'; g.restore(); }
function word(txt, a, col = '#fff', y = 760, big = 132) { if (a <= 0 || !txt) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const k = 1.25 - .25 * eo(Math.min(1, a)); g.globalAlpha = Math.min(1, a * 1.6);
  g.translate(W / 2, y); g.scale(k, k); g.font = `900 ${big}px Rubik`; const fit = Math.min(1, 940 / g.measureText(txt).width); g.scale(fit, fit); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = 'rgba(0,0,0,.65)'; g.shadowBlur = 40; g.fillStyle = col; g.fillText(txt, 0, 0); g.shadowBlur = 0; g.restore(); }
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); t = Math.min(t, DUR - .01);
  let i = 0; SH.forEach((s, j) => { if (t >= s[0]) i = j; }); const s = SH[i], u = clamp((t - s[0]) / s[1], 0, 1), past = t < WAKE;
  const punch = t >= NOW && t < END ? 1 + .05 * Math.max(0, 1 - (t - s[0]) * 6) : 1;   // fast part: a small zoom punch on every cut
  photo(s[2], u, punch, s[3], i);
  if (past && i > 0) { const p = SH[i - 1], d = t - s[0]; if (d < .35) photo(p[2], 1, 1, p[3], i - 1, 1 - d / .35); }   // soft dissolves in the past
  if (!past) { g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(255,170,90,.18)'; g.fillRect(0, 0, W, H); g.restore(); }   // warm grade
  vignette(past ? .55 : .4); grain(t, past ? .1 : .05);
  if (past) { g.fillStyle = 'rgba(255,255,255,.06)'; for (let k = 0; k < 2; k++) g.fillRect(hash(Math.floor(t * 14) + k) * W, 0, 2, H); }   // old film scratches
  // the words
  if (s[4]) { const a = eo(seg(t, s[0] + .05, s[0] + .35)) * (1 - ss(seg(t, s[0] + s[1] - .12, s[0] + s[1]))); word(s[4], a, s[5] || (past ? '#f2ead8' : '#fff')); }
  if (t >= END) { const a1 = eo(seg(t, END + .6, END + 1.2)), a2 = eo(seg(t, END + 1.6, END + 2.2)); word('35 ЖЫЛ', a1, GOLD, 640, 220); word('Тәуелсіздік күні', a2, '#fff', 1180, 92); word('құтты болсын!', a2, GOLD, 1290, 92); }
  // the hit into colour, and the cuts
  const fl = Math.max(1 - Math.abs(t - WAKE) / .25, 0); if (fl > 0) { g.fillStyle = `rgba(255,255,255,${fl})`; g.fillRect(0, 0, W, H); }
  for (const c of SH.slice(1).map(x => x[0])) { const d = t - c; if (c >= NOW && d > -.03 && d < .07) { g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(0, 0, W, H); } }
  const fo = ss(seg(t, DUR - .8, DUR)); if (fo > 0) { g.fillStyle = `rgba(0,0,0,${fo})`; g.fillRect(0, 0, W, H); }
}
function events() {
  const ev = [{ t: 0, type: 'sting' }, { t: WAKE, type: 'hit' }, { t: WAKE + .02, type: 'sting' }, { t: END + .6, type: 'hit' }, { t: END + 1.6, type: 'ding' }];
  for (const s of SH) if (s[0] >= NOW && s[0] < END) ev.push({ t: s[0], type: 'hit' });
  VO.forEach(v => ev.push({ t: v.t, type: 'vo', id: v.id }));
  for (const [n, t0] of [['past', 0], ['wake', WAKE], ['now', NOW], ['end', END]]) ev.push({ t: t0, type: 'cue', name: n });
  return ev.sort((a, b) => a.t - b.t);
}
await Promise.all(loads); await document.fonts.load('900 96px Rubik');
window.render = render; window.DUR = DUR; window.EV = events();
window.SUBS_CUES = VO.map(v => ({ t0: v.t, t1: v.t + (DURS[v.id] ?? 1.5) + .2, text: v.text }));
render(+(QS.get('t') ?? 5)); window.READY = true;
