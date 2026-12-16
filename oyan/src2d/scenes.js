// ---------------------------------------------------------------- the edit
const RED = '#e3262b', BLUE = '#1592e6', DARK = '#111';
// each line: voice id, start, the Latin words [word, time in the line (s) or Cyrillic word index, colour], photo boxes [image, appears at (s), colour?]
const SEQ = [
  ['v1', .3, [['Nege', 0], ['ünsizsin,', 1], ['qazaq?', 2, RED]], [[5, 0, 0]]],
  ['v2', 2.6, [['Bul', 0], ['—', 0], ['senin', 1], ['jerin.', 2, BLUE], ['Senin', 3], ['tilin.', 4, BLUE], ['Senin', 5], ['tarihyn.', 6, BLUE]], [[1, 'w2', 0], [13, 'w4', 0], [3, 'w6', 0]]],
  ['v3', 7.5, [['Babalaryn', 0], ['bul', 1], ['dalany', 2], ['janyn', 3], ['qiyp', 4], ['qorgady.', 5, RED]], [[4, 0, 0], [2, 'w3', 0]]],
  ['v4', 10.6, [['ALASH', 0, BLUE], ['arystary', .25], ['el', .94], ['ushin', 1.38], ['basyn', 1.6], ['tikti.', 1.98, RED]], [[3, 0, 0]]],
  ['v5', 13.4, [['1991', .05, BLUE], ['jyl.', .9], ['16', 2.3, BLUE], ['jeltoqsan.', 2.75, BLUE], ['Biz', 3.95], ['azat', 4.3], ['boldyq!', 4.8, BLUE]], [[6, 0, 1], [16, 2.3, 1]]],
  ['v6', 19.2, [['Közindi', 0], ['ash!', .6], ['OYAN,', 1.3, RED], ['QAZAQ!', 1.68, RED], ['Köter', 2.64], ['basyndy!', 2.98]], [[14, 0, 1], [9, 1.3, 1], [10, 2.64, 1]]],
  ['v7', 23.3, [['Ultqa', 0], ['qyzmet', 1], ['etu', 2], ['bilimnen', 3], ['emes,', 4], ['minezden.', 5, BLUE]], [[3, 0, 0]]],
  ['v8', 27.0, [['Täuelsizdik', 0, BLUE], ['küni', 1, BLUE], ['qutty', 2, BLUE], ['bolsyn!', 3, BLUE]], [[11, 0, 1], [15, 'w2', 1], [8, 'w3', 1]]],
];
const END = 29.6, DUR = 31.8;
const VO = SEQ.map(([id, t]) => ({ id, t, text: LINES.find(l => l.id === id)?.text || '' }));
const wt = (id, k) => (WORDS[id]?.[k]?.[1] ?? k * .4);
const at = (id, x) => typeof x === 'string' ? wt(id, +x.slice(1)) : (Number.isInteger(x) && x > 0 && x < 20 && WORDS[id] && SEQ.find(s => s[0] === id)[2].some(w => w[1] === x) ? x : x);
const IMG = {}; const loads = [...new Set(SEQ.flatMap(s => s[3].map(b => b[0])))].map(n => new Promise(r => { const im = new Image(); im.onload = () => { IMG[n] = im; r(); }; im.onerror = r; im.src = `img/${String(n).padStart(2, '0')}.jpg`; }));
function box(n, x, y, w, h, colour, age) {   // a framed photo: a landscape crop of the photo, slow push-in
  const im = IMG[n]; if (!im) return; const FOC = { 16: .88, 6: .3, 14: .5, 9: .4, 10: .55 }, z = 1 + .06 * clamp(age / 3, 0, 1), sw = im.width / z, sh = sw * h / w, sx = (im.width - sw) / 2, sy = (im.height - sh) * (FOC[n] ?? .42);
  g.save(); g.filter = colour ? 'saturate(1.1) contrast(1.05)' : 'grayscale(1) contrast(1.25) brightness(.85)'; g.drawImage(im, sx, sy, sw, sh, x, y, w, h); g.filter = 'none'; g.restore(); }
function layout(n) { return n === 1 ? [[100, 760, 880, 560]] : n === 2 ? [[140, 640, 800, 450], [140, 1130, 800, 450]] : [[200, 560, 680, 383], [200, 983, 680, 383], [200, 1406, 680, 383]]; }
function words(list, id, t0, t) {   // condensed bold words, appear one by one, wrap into lines, centred near the top
  const shown = list.filter(w => t >= t0 + (typeof w[1] === 'number' && !Number.isInteger(w[1]) ? w[1] : (w[1] === 0 && list.indexOf(w) === 0 ? 0 : (Number.isInteger(w[1]) && WORDS[id] ? wt(id, w[1]) : w[1]))) - .03);
  if (!shown.length) return; g.save(); const FS = 92, SX = .74; g.font = `900 ${FS}px Rubik`; const sp = 22, maxW = 900 / SX;
  const lines = [[]]; let lw = 0; for (const w of list) { const ww = g.measureText(w[0]).width; if (lw + ww > maxW && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(w); lw += ww + sp; }
  const top = 330 - (lines.length - 1) * 50; g.textBaseline = 'middle';
  lines.forEach((ln, li) => { const tw = ln.reduce((a, w) => a + g.measureText(w[0]).width + sp, -sp); let x = (W / SX - tw) / 2;
    for (const w of ln) { const ww = g.measureText(w[0]).width; if (shown.includes(w)) { g.save(); g.scale(SX, 1); g.fillStyle = w[2] || DARK; g.fillText(w[0], x, top + li * 100); g.restore(); } x += ww + sp; } });
  g.restore(); }
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); t = Math.min(t, DUR - .01);
  if (t >= END) { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); const a = eo(seg(t, END + .2, END + .7)); g.globalAlpha = a; g.fillStyle = '#ddd'; g.font = '700 30px Rubik'; g.textAlign = 'center';
    g.fillText('Täuelsizdik küni qutty bolsyn!', W / 2, 960); g.font = '500 22px Rubik'; g.fillStyle = '#888'; g.fillText('16.12.1991 — 16.12.2026', W / 2, 1004); g.globalAlpha = 1; g.textAlign = 'left'; return; }
  g.fillStyle = '#f7f7f5'; g.fillRect(0, 0, W, H);
  let k = 0; SEQ.forEach((s, j) => { if (t >= s[1] - .05) k = j; }); const [id, t0, list, boxes] = SEQ[k];
  const vis = boxes.filter(b => t >= t0 + (typeof b[1] === 'string' ? wt(id, +b[1].slice(1)) : b[1]) - .03), L = layout(boxes.length);
  boxes.forEach((b, i) => { if (!vis.includes(b)) return; const [x, y, w, h] = L[i], age = t - t0 - (typeof b[1] === 'string' ? wt(id, +b[1].slice(1)) : b[1]); box(b[0], x, y, w, h, b[2], age); });
  words(list, id, t0, t);
  if (id === 'v7') { const a = eo(seg(t, t0 + wt('v7', 5) + .3, t0 + wt('v7', 5) + .7)); if (a > 0) { g.save(); g.globalAlpha = a; g.font = '700 40px Rubik'; g.fillStyle = '#555'; g.textAlign = 'center'; g.fillText('— Älihan Bökeihan', W / 2, 520); g.restore(); } }
  grain(t, .035);
  const cut = t - t0; if (cut >= 0 && cut < .06 && k > 0) { g.fillStyle = 'rgba(0,0,0,.85)'; g.fillRect(0, 0, W, H); }   // a one-frame black blink on every new line
}
function events() {
  const ev = [{ t: 0, type: 'sting' }];
  SEQ.forEach(([id, t0, list, boxes], j) => { if (j) ev.push({ t: t0, type: 'hit' }); boxes.forEach(b => { if (b[1] !== 0) ev.push({ t: t0 + (typeof b[1] === 'string' ? wt(id, +b[1].slice(1)) : b[1]), type: 'pop' }); }); });
  ev.push({ t: END, type: 'hit' });
  VO.forEach(v => ev.push({ t: v.t, type: 'vo', id: v.id }));
  for (const [n, t0] of [['wake', 13.4], ['now', 19.2], ['end', END]]) ev.push({ t: t0, type: 'cue', name: n });
  return ev.sort((a, b) => a.t - b.t);
}
await Promise.all(loads); await document.fonts.load('900 96px Rubik');
window.render = render; window.DUR = DUR; window.EV = events();
window.SUBS_CUES = VO.map(v => ({ t0: v.t, t1: v.t + (DURS[v.id] ?? 2) + .1, text: v.text }));
render(+(QS.get('t') ?? 5)); window.READY = true;
