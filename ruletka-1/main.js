// «Математическая рулетка» — кадр по времени t: window.render(t). Время событий — timeline.json (timeline.py).
const W = 1080, H = 1920, CX = 520, CY = 760, RW = 360, c = document.getElementById('o'), x = c.getContext('2d');
const COL = ['#ff4d5e', '#ffb020', '#27c26c', '#2f8cff', '#a95cff', '#ff6fb5', '#15151f'];
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), E = u => 1 - (1 - cl(u)) ** 3, B = u => { u = cl(u); const s = 1.7; return 1 + (s + 1) * (u - 1) ** 3 + s * (u - 1) ** 2; };
let TL;
function font(s, w = 900) { x.font = `${w} ${s}px R, sans-serif`; }
function txt(s, X, Y, size, fill, { w = 900, stroke = 0, align = 'center', sc = 1 } = {}) {
  x.save(); x.translate(X, Y); x.scale(sc, sc); font(size, w); x.textAlign = align; x.textBaseline = 'middle';
  if (stroke) { x.lineJoin = 'round'; x.lineWidth = stroke; x.strokeStyle = '#06071a'; x.strokeText(s, 0, 0); }
  x.fillStyle = fill; x.fillText(s, 0, 0); x.restore();
}
function angle(t) {
  let a = TL.spins[0].a;
  for (const s of TL.spins) { if (t >= s.s + s.d) a = s.b; else if (t >= s.s) { const u = (t - s.s) / s.d; return s.a + (s.b - s.a) * (1 - (1 - u) ** 3); } else break; }
  return a;
}
function bg(t, boss) {
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, boss ? '#2a0612' : '#141650'); g.addColorStop(1, boss ? '#0a0206' : '#06071c'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.save(); x.translate(CX, CY); x.rotate(t * .12); x.fillStyle = boss ? 'rgba(255,60,80,.07)' : 'rgba(140,160,255,.07)';
  for (let i = 0; i < 18; i++) { x.rotate(Math.PI * 2 / 18); x.beginPath(); x.moveTo(0, 0); x.lineTo(1500, -130); x.lineTo(1500, 130); x.fill(); }
  x.restore();
  const v = x.createRadialGradient(CX, CY, 300, CX, CY, 1200); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.6)'); x.fillStyle = v; x.fillRect(0, 0, W, H);
}
function wheel(t, hi, glitch) {
  const N = TL.seg.length, A = Math.PI * 2 / N, th = angle(t);
  x.save(); x.translate(CX, CY);
  x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 50; x.beginPath(); x.arc(0, 0, RW + 34, 0, 7); x.fillStyle = '#1b1d52'; x.fill(); x.shadowBlur = 0;
  x.lineWidth = 6; x.strokeStyle = '#ffd46b'; x.stroke();
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, on = (Math.floor(t * 6) + i) % 2; x.beginPath(); x.arc(Math.cos(a) * (RW + 18), Math.sin(a) * (RW + 18), 8, 0, 7); x.fillStyle = on ? '#fff6c8' : '#9a7a2a'; x.fill(); }
  x.rotate(th);
  for (let k = 0; k < N; k++) {
    x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, RW, k * A, (k + 1) * A); x.closePath();
    let col = COL[k]; if (glitch && Math.random() < .5) col = k % 2 ? '#ff2040' : '#140008'; x.fillStyle = col; x.fill();
    if (k === hi) { x.fillStyle = `rgba(255,255,255,${.25 + .15 * Math.sin(t * 14)})`; x.fill(); }
    x.lineWidth = 5; x.strokeStyle = 'rgba(255,255,255,.85)'; x.stroke();
    x.save(); x.rotate((k + .5) * A); const boss = k === N - 1, flip = Math.cos(th + (k + .5) * A) < 0; if (flip) x.rotate(Math.PI);
    txt(TL.seg[k].toUpperCase(), flip ? -RW * .6 : RW * .6, 0, boss ? 50 : 36, boss ? '#ff3b4f' : '#fff', { stroke: boss ? 0 : 7 }); x.restore();
  }
  x.restore();
  x.beginPath(); x.arc(CX, CY, 74, 0, 7); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 8; x.strokeStyle = '#ffd46b'; x.stroke();
  txt('×÷', CX, CY + 4, 56, '#141650');
  x.save(); x.translate(CX, CY - RW - 28); x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 16;
  x.beginPath(); x.moveTo(-38, -46); x.lineTo(38, -46); x.lineTo(0, 30); x.closePath(); x.fillStyle = '#fff'; x.fill(); x.shadowBlur = 0; x.lineWidth = 6; x.strokeStyle = '#ff3b4f'; x.stroke(); x.restore();
}
function exprW(ex, s) { let w = 0; for (const p of ex) { if (p[0] === '^') { font(s * .55); w += x.measureText(p[1]).width + 6; } else if (p[0] === '√') { font(s); w += x.measureText(p[1]).width + s * .62; } else { font(s); w += x.measureText(p[0]).width; } } return w; }
function expr(ex, X, Y, s, col, tail, tailCol, tailK) {
  font(s); const tw = tail ? (font(s), x.measureText(tail).width) : 0; let w = exprW(ex, s) + tw, px = X - w / 2;
  x.fillStyle = col; x.textBaseline = 'middle'; x.textAlign = 'left';
  for (const p of ex) {
    if (p[0] === '^') { font(s * .55); x.fillStyle = col; x.fillText(p[1], px + 4, Y - s * .42); px += x.measureText(p[1]).width + 6; }
    else if (p[0] === '√') {
      font(s); const nw = x.measureText(p[1]).width, r = s * .62; x.lineWidth = s * .075; x.strokeStyle = col; x.lineJoin = 'round';
      x.beginPath(); x.moveTo(px + 4, Y + s * .02); x.lineTo(px + r * .3, Y - s * .06); x.lineTo(px + r * .55, Y + s * .38); x.lineTo(px + r * .9, Y - s * .52); x.lineTo(px + r + nw + 6, Y - s * .52); x.stroke();
      x.fillStyle = col; x.fillText(p[1], px + r, Y + s * .04); px += r + nw;
    } else { font(s); x.fillStyle = col; x.fillText(p[0], px, Y + s * .04); px += x.measureText(p[0]).width; }
  }
  if (tail) { x.save(); x.translate(px + tw / 2, Y + s * .04); x.scale(tailK, tailK); font(s); x.textAlign = 'center'; x.fillStyle = tailCol; x.fillText(tail, 0, 0); x.restore(); }
}
function rr(X, Y, w, h, r) { x.beginPath(); x.roundRect(X, Y, w, h, r); }
function card(t, R) {
  const u = E((t - R.card) / .35), out = R.boss ? 0 : E((t - R.end + .25) / .25); if (u <= 0 || out >= 1) return;
  const X = 80, Y = 1150 + (1 - u) * 500 + out * 500, w = 860, h = 300, boss = R.boss, col = COL[R.seg];
  x.save(); x.globalAlpha = cl(u * 1.5) * (1 - out);
  const ok = t >= R.t1 && !boss; x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 40; rr(X, Y, w, h, 44); x.fillStyle = boss ? '#22050c' : '#ffffff'; x.fill(); x.shadowBlur = 0;
  x.lineWidth = 10; x.strokeStyle = ok ? '#22c36b' : boss ? '#ff3b4f' : col; x.stroke();
  rr(X + 40, Y - 30, 0, 60, 30); font(38); const lab = boss ? 'БОСС · ЛОВУШКА' : TL.seg[R.seg].toUpperCase(), lw = x.measureText(lab).width + 60;
  rr(X + 40, Y - 30, lw, 60, 30); x.fillStyle = boss ? '#ff3b4f' : col; x.fill(); txt(lab, X + 40 + lw / 2, Y + 2, 38, '#fff');
  const k = t >= R.t1 ? B((t - R.t1) / .4) : 0; let s = boss ? 150 : 140; font(s); const fw = exprW(R.ex, s) + x.measureText(' = ' + R.ans).width; if (fw > w - 110) s *= (w - 110) / fw;
  expr(R.ex, X + w / 2 - 10, Y + h / 2 - 12, s, boss ? '#fff' : '#141650', t >= R.t1 ? ' = ' + R.ans : ' = ?', t >= R.t1 ? (boss ? '#ffd23f' : '#18a957') : (boss ? '#ff8a96' : '#9aa0c8'), t >= R.t1 ? .6 + .4 * k : 1);
  const p = cl((t - R.t0) / (R.t1 - R.t0)); if (t >= R.t0 - .1) {
    rr(X + 50, Y + h - 46, w - 100, 18, 9); x.fillStyle = boss ? '#4a1020' : '#e6e8f5'; x.fill();
    if (p < 1) { rr(X + 50, Y + h - 46, (w - 100) * (1 - p), 18, 9); x.fillStyle = p < .5 ? '#22c36b' : p < .8 ? '#ffb020' : '#ff3b4f'; x.fill(); }
  }
  if (t >= R.t0 && t < R.t1) { const n = Math.ceil(R.t1 - t), f = 1 - ((R.t1 - t) % 1); x.beginPath(); x.arc(X + w - 20, Y - 10, 62, 0, 7); x.fillStyle = '#ff3b4f'; x.fill(); x.lineWidth = 8; x.strokeStyle = '#fff'; x.stroke(); txt(String(n), X + w - 20, Y - 6, 70, '#fff', { sc: 1 + .25 * Math.max(0, 1 - f * 4) }); }
  x.restore();
}
function header(t) {
  const R = TL.rounds.find(r => t >= r.s && t < (r.boss ? 1e9 : r.end)) || (t >= TL.rounds[0].s ? TL.rounds.at(-1) : null);
  if (!R) { const u = B(t / .5); txt('МАТЕМАТИЧЕСКАЯ', CX, 215, 80, '#fff', { stroke: 14, sc: u }); txt('РУЛЕТКА', CX, 300, 96, '#ffc83d', { stroke: 16, sc: u }); return null; }
  txt(R.boss ? 'ФИНАЛ' : `РАУНД ${R.n} / 5`, CX, 215, 70, R.boss ? '#ff3b4f' : '#fff', { stroke: 14 });
  for (let i = 0; i < 5; i++) { const X = CX - 2 * 64 + i * 64, done = TL.rounds[i].t1 <= t && !TL.rounds[i].boss, cur = TL.rounds[i] === R;
    x.beginPath(); x.arc(X, 290, cur ? 20 + 3 * Math.sin(t * 8) : 17, 0, 7); x.fillStyle = done ? '#ffc83d' : cur ? (R.boss ? '#ff3b4f' : '#fff') : 'rgba(255,255,255,.2)'; x.fill(); }
  return R;
}
function subs(t) { for (const s of TL.subs) if (t >= s.s && t < s.e + .2 && !s.t.startsWith('Пиши') && !s.t.startsWith('Это')) wrap(s.t, CX, 1290, 64, t - s.s); }
function wrap(s, X, Y, size, age) {
  font(size); const words = s.split(' '), lines = []; let l = '';
  for (const w of words) { const n = l ? l + ' ' + w : w; if (x.measureText(n).width > 820 && l) { lines.push(l); l = w; } else l = n; } lines.push(l);
  lines.forEach((ln, i) => txt(ln, X, Y + (i - (lines.length - 1) / 2) * size * 1.15, size, i === 0 && /РУЛЕТКА|БОССА/.test(ln) ? '#ffc83d' : '#fff', { stroke: 14, sc: B(age / .3) }));
}
function ending(t) {
  const R = TL.rounds.at(-1); if (t < R.t1 + .15) return; const u = B((t - R.t1 - .15) / .45);
  x.fillStyle = `rgba(6,3,12,${.82 * cl((t - R.t1) / .3)})`; x.fillRect(0, 330, W, 800);
  txt('ПИШИ ОТВЕТ', CX, 600, 110, '#ffc83d', { stroke: 18, sc: u }); txt('В КОММЕНТАХ', CX, 720, 110, '#ffc83d', { stroke: 18, sc: u });
  const y = 850 + 18 * Math.sin(t * 6); x.save(); x.translate(CX, y); x.scale(u, u); x.beginPath(); x.moveTo(-50, -40); x.lineTo(50, -40); x.lineTo(0, 30); x.closePath(); x.fillStyle = '#fff'; x.fill(); x.restore();
  if (t > R.t1 + 1.2) txt('А сколько решил ты из 4?', CX, 990, 56, '#fff', { stroke: 12, sc: B((t - R.t1 - 1.2) / .4), w: 700 });
}
window.render = t => {
  const R = TL.rounds.find(r => t >= r.s && t < (r.boss ? 1e9 : r.end)), boss = R && R.boss && t >= R.land - .05;
  let sh = 0; if (R && R.boss && t >= R.land && t < R.land + .45) sh = (1 - (t - R.land) / .45) * 26;
  x.save(); if (sh) x.translate((Math.random() - .5) * sh, (Math.random() - .5) * sh);
  bg(t, boss); header(t);
  const hi = R && t >= R.land ? R.seg : -1, gl = R && R.boss && t > R.s + 1.6 && t < R.land;
  wheel(t, hi, gl); subs(t); for (const r of TL.rounds) card(t, r); ending(t);
  if (R && R.boss && t >= R.land && t < R.land + .15) { x.fillStyle = `rgba(255,40,60,${.5 * (1 - (t - R.land) / .15)})`; x.fillRect(0, 0, W, H); }
  x.restore();
};
(async () => {
  TL = await (await fetch('timeline.json')).json(); window.DUR = TL.dur;
  await Promise.all(['900 40px R', '700 40px R'].map(f => document.fonts.load(f, 'АБВabc123'))); render(+(new URLSearchParams(location.search).get('t') || 0)); window.READY = true;
})();
