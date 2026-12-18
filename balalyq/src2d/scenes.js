// ---------------------------------------------------------------- one line per bar (104 bpm → 2.308 s): number, emoji, the Kazakh line, a small Russian line.
const BAR = 4 * 60 / 104, YEL = '#ffcf4a';
const HOOK = ['Сен нағыз', 'қазақ баласысың,', 'егер…'], HOOK_RU = 'Ты настоящий казахский ребёнок, если…';
const LIST = [
  ['👵', 'Әжең «аш қалдың ғой» деп тағы тамақ береді', 'Бабушка: «ты же голодный» — и снова кормит'],
  ['🫖', '«Бір шай» = 10 кесе шай', '«Один чай» = 10 пиал'],
  ['🙋', 'Көрген үлкеннің бәріне «Сәлеметсіз бе!» дейсің', 'Здороваешься со всеми взрослыми подряд'],
  ['🏡', 'Жазғы демалыс = ауыл', 'Летние каникулы = аул'],
  ['🩹', 'Асық ойнап, тізеңді сырып алғансың', 'Содрал колени, играя в асыки'],
  ['🎉', 'Тойдан түнгі 2-де ғана қайтасың', 'С тоя — только в 2 ночи'],
  ['🍖', 'Етті қолмен жейсің', 'Мясо ешь руками'],
  ['👪', 'Туыстарыңның жартысын танымайсың', 'Половину родни не знаешь'],
  ['🤔', '«Кімнің баласысың?» деген сұраққа жауап бере аласың', 'Знаешь, что ответить на «Ты чей?»'],
];
const DUR = 12 * BAR + .6;
function wrap(s, maxW) { const w = s.split(' '), out = []; let cur = '';
  for (const x of w) { const t = cur ? cur + ' ' + x : x; if (g.measureText(t).width > maxW && cur) { out.push(cur); cur = x; } else cur = t; } out.push(cur); return out; }
function pop(t, t0) { const a = clamp((t - t0) / .16, 0, 1); return { a, s: .86 + .14 * eo(a) }; }
function block(lines, y, size, col, a, s, lh = 1.22) {
  g.save(); g.globalAlpha = a; g.translate(W / 2, y); g.scale(s, s); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `800 ${size}px Inter`; lines.forEach((l, i) => g.fillText(l, 0, (i - (lines.length - 1) / 2) * size * lh)); g.restore(); }
function emoji(e, y, size, a, s) { g.save(); g.globalAlpha = a; g.translate(W / 2, y); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `${size}px "Noto Color Emoji"`; g.fillText(e, 0, 0); g.restore(); }
function render(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); t = Math.min(t, DUR - .01);
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  const gr = g.createRadialGradient(W / 2, H * .45, 100, W / 2, H * .45, 1100); gr.addColorStop(0, 'rgba(255,190,90,.10)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const b = Math.floor(t / BAR), t0 = b * BAR;
  if (b === 0) {   // hook: word by word on the beats
    HOOK.forEach((h, i) => { const p = pop(t, i * BAR / 4 * 1.2); block([h], 760 + i * 120, 96, i === 1 ? YEL : '#fff', p.a, p.s); });
    const p = pop(t, BAR * .7); block([HOOK_RU], 1150, 38, '#9a9a9a', p.a, 1);
    return; }
  if (b <= LIST.length) {
    const [e, kk, ru] = LIST[b - 1], p = pop(t, t0);
    g.font = '800 40px Inter'; g.fillStyle = '#777'; g.textAlign = 'center'; g.fillText('Сен нағыз қазақ баласысың, егер…', W / 2, 330);
    block([String(b)], 520, 150, YEL, p.a, p.s);
    emoji(e, 760, 190, p.a, p.s);
    g.font = '800 76px Inter'; const lines = wrap(kk, 940); block(lines, 1070 + (lines.length - 1) * 30, 76, '#fff', p.a, p.s);
    block([ru], 1070 + lines.length * 60 + 110, 40, '#9a9a9a', pop(t, t0 + .25).a, 1);
    // progress dots
    for (let i = 0; i < LIST.length; i++) { g.fillStyle = i < b ? YEL : '#333'; g.beginPath(); g.arc(W / 2 + (i - 4) * 44, 1560, 11, 0, TAU); g.fill(); }
    return; }
  const p = pop(t, t0), q = pop(t, t0 + BAR / 2);   // ending
  block(['Нешеуі', 'сен туралы?'], 820, 104, '#fff', p.a, p.s);
  block(['Комментке жаз 👇'], 1080, 70, YEL, q.a, q.s);
  block(['Сколько из этого про тебя? Пиши в комменты'], 1200, 38, '#9a9a9a', q.a, 1);
}
await document.fonts.load('800 76px Inter'); await document.fonts.load('100px "Noto Color Emoji"', '👵🫖🙋🏡🩹🎉🍖👪🤔👇');
window.render = render; window.DUR = DUR; window.EV = [];
window.SUBS_CUES = [{ t0: 0, t1: DUR, text: HOOK.join(' ') }];
render(+(QS.get('t') ?? 3)); window.READY = true;
