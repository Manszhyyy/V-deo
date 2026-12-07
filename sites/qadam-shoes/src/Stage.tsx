import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useTransform, type MotionValue, type MotionStyle, type PanInfo } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { COLORS, CUT, MODEL, SIZES, fmt, type Color } from './data';
import { useStore } from './store';
import { Button, Icon } from './components/ui';

const ease = [0.22, 1, 0.36, 1] as const;
const N = COLORS.length;
export const STAGE_ID = 'colors';
/** scroll to the stage and put model i on it */
export function showColor(i: number) {
  document.getElementById(STAGE_ID)?.scrollIntoView({ behavior: 'smooth' });
  window.dispatchEvent(new CustomEvent('stage-go', { detail: i }));
}
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/** One model. d = its distance from the centre (0 = on the podium, ±1 = next/previous); it follows the finger continuously */
function Shoe({ c, i, pos }: { c: Color; i: number; pos: MotionValue<number> }) {
  const d = useTransform(pos, p => i - p);
  const x = useTransform(d, v => `${v * 78}%`), y = useTransform(d, v => `${Math.min(1, Math.abs(v)) * -10}%`);
  const rotate = useTransform(d, v => -8 + v * 22), scale = useTransform(d, v => 1 - Math.min(1, Math.abs(v)) * .4);
  const opacity = useTransform(d, v => 1 - Math.min(1, Math.abs(v) * .95));
  return (
    <motion.div className="absolute inset-0 flex items-end justify-center" style={{ x, y, rotate, scale, opacity }}>
      <div className="motion-safe:animate-[float_5s_ease-in-out_infinite]" style={{ width: `${(c.fit ?? 1) * 100}%` }}>
        <div className="[perspective:1100px]">
          <motion.img src={CUT(c.img)} alt={`${MODEL} ${c.name}`} draggable={false} className="pointer-events-none w-full select-none drop-shadow-[0_35px_30px_rgba(0,0,0,.3)]"
            animate={{ rotateY: [-10, 10] }} transition={{ duration: 3.4, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }} />
        </div>
      </div>
    </motion.div>
  );
}

/** The giant name behind slides the other way, a little slower: depth */
function Giant({ c, i, pos }: { c: Color; i: number; pos: MotionValue<number> }) {
  const d = useTransform(pos, p => i - p);
  const x = useTransform(d, v => `${v * 45}%`), opacity = useTransform(d, v => 1 - Math.min(1, Math.abs(v) * 1.4));
  return <motion.div className="absolute inset-x-0 whitespace-nowrap text-center font-display font-black leading-none tracking-[-.05em]" style={{ x, opacity, color: c.giant, fontSize: 'clamp(4.5rem, 19vw, 18rem)' }}>{c.name}</motion.div>;
}

/** A gallery podium; its colours follow the stage colour (CSS color-mix on --bg) */
function Podium() {
  return (
    <div className="relative mx-auto mt-[-3%] w-[76%]" aria-hidden>
      <div className="relative aspect-[3.2/1]">
        <div className="absolute inset-x-0 bottom-0 top-[22%] rounded-b-[50%/34%]" style={{ background: 'linear-gradient(90deg, color-mix(in srgb, var(--bg) 62%, #000) 0%, color-mix(in srgb, var(--bg) 88%, #fff) 42%, color-mix(in srgb, var(--bg) 94%, #fff) 55%, color-mix(in srgb, var(--bg) 58%, #000) 100%)' }} />
        <div className="absolute inset-x-0 top-0 h-[44%] rounded-[50%]" style={{ background: 'radial-gradient(ellipse at 50% 40%, color-mix(in srgb, var(--bg) 60%, #fff) 0%, color-mix(in srgb, var(--bg) 90%, #fff) 60%, color-mix(in srgb, var(--bg) 82%, #000) 100%)', boxShadow: 'inset 0 -6px 12px rgba(0,0,0,.12)' }} />
      </div>
      <div className="absolute -bottom-6 left-1/2 h-10 w-[110%] -translate-x-1/2 rounded-[50%] bg-black/25 blur-xl" />
    </div>
  );
}

function Card({ c, i }: { c: Color; i: number }) {
  const { t, lang, add, cart } = useStore();
  const [size, setSize] = useState<number | null>(null), [warn, setWarn] = useState(false);
  const inCart = cart.some(l => l.id === c.id);
  return (
    <motion.div className={`rounded-[26px] p-5 ring-1 backdrop-blur-xl sm:p-7 ${c.dark ? 'bg-white/[.08] ring-white/15' : 'bg-white/45 ring-black/10'}`}
      initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45, ease }}>
      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[.24em] opacity-70"><span>{MODEL}</span><span>0{i + 1} / 0{N}</span></div>
      <div className="mt-2 flex items-end justify-between gap-3 sm:block"><h3 className="font-display text-3xl font-black tracking-tight sm:text-4xl">{c.name}</h3><p className="font-display text-xl font-bold sm:mt-4 sm:text-2xl">{fmt(c.price)}</p></div>
      <p className="mt-2 hidden text-sm leading-relaxed opacity-80 sm:block">{c[lang]}</p>
      <div className="mt-4 flex items-center justify-between text-xs font-semibold opacity-80"><span id={`sz-${c.id}`}>{t.card.size}</span><a href="#sizes" onClick={e => { e.preventDefault(); document.getElementById('sizes')?.scrollIntoView({ behavior: 'smooth' }); }} className="underline underline-offset-4">{t.card.chart}</a></div>
      <div role="radiogroup" aria-labelledby={`sz-${c.id}`} className="mt-2 grid grid-cols-5 gap-1.5">
        {SIZES.map(s => <button key={s} type="button" role="radio" aria-checked={size === s} onClick={() => { setSize(s); setWarn(false); }}
          className={`h-10 rounded-xl text-sm font-bold transition-all duration-200 sm:h-11 ${size === s ? 'scale-105 bg-[var(--ink)] text-[var(--bg)]' : c.dark ? 'bg-white/10 hover:bg-white/20' : 'bg-black/5 hover:bg-black/10'}`}>{s}</button>)}
      </div>
      <AnimatePresence>{warn && <motion.p role="alert" className="mt-3 text-sm font-semibold" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>{t.card.pick}</motion.p>}</AnimatePresence>
      <Button className="mt-4 w-full" onClick={() => (size ? add(c.id, size) : setWarn(true))} label={`${t.card.add}: ${MODEL} ${c.name}`}>
        {inCart ? <Icon.check /> : <Icon.bag />}{inCart ? t.card.added : t.card.add}{size ? ` · EU ${size}` : ''}
      </Button>
    </motion.div>
  );
}

/** The stage: swipe left / right (or arrows, thumbnails, keyboard) to change the model. The shoe, the name and the colour follow the finger */
export function Stage() {
  const { t } = useStore();
  const box = useRef<HTMLDivElement>(null);
  const pos = useMotionValue(0);           // float index of the model on the podium
  const [idx, setIdx] = useState(0);
  useMotionValueEvent(pos, 'change', v => setIdx(clamp(Math.round(v), 0, N - 1)));
  const go = (i: number) => { const to = (i + N) % N; animate(pos, to, { type: 'spring', stiffness: 170, damping: 24 }); };
  useEffect(() => { const h = (e: Event) => go((e as CustomEvent<number>).detail); window.addEventListener('stage-go', h); return () => window.removeEventListener('stage-go', h); });
  const start = useRef(0);
  const onPan = (_: unknown, info: PanInfo) => { const w = box.current?.offsetWidth || 600; pos.set(clamp(start.current - info.offset.x / (w * .7), -.35, N - .65)); };
  const onPanEnd = (_: unknown, info: PanInfo) => {
    const w = box.current?.offsetWidth || 600, v = -info.velocity.x / w;
    let to = Math.round(pos.get() + clamp(v * .25, -.6, .6));
    if (to === start.current && Math.abs(info.offset.x) > w * .12) to += info.offset.x < 0 ? 1 : -1;   // a short swipe is enough
    animate(pos, clamp(to, 0, N - 1), { type: 'spring', stiffness: 170, damping: 24, velocity: v });
  };
  const bg = useTransform(pos, COLORS.map((_, i) => i), COLORS.map(c => c.bg));
  const c = COLORS[idx];
  return (
    <section id={STAGE_ID} className="relative scroll-mt-0" aria-label={MODEL} aria-roledescription="carousel">
      <motion.div className="relative flex min-h-[100svh] flex-col overflow-hidden" style={{ transition: 'color .5s', backgroundColor: bg, color: c.ink, '--bg': bg, '--ink': c.ink, '--line': c.dark ? 'rgba(255,255,255,.28)' : 'rgba(0,0,0,.22)' } as unknown as MotionStyle}
        tabIndex={-1} onKeyDown={e => { if (e.key === 'ArrowRight') go(idx + 1); if (e.key === 'ArrowLeft') go(idx - 1); }}>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_42%_48%,rgba(255,255,255,.22),transparent_70%)]" aria-hidden />
        <div className="pointer-events-none absolute inset-x-0 top-[15%] h-[24vw] max-h-[19rem] lg:top-[24%]" aria-hidden>{COLORS.map((x, i) => <Giant key={x.id} c={x} i={i} pos={pos} />)}</div>

        <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-6 px-5 pb-8 pt-24 sm:px-10 lg:grid-cols-[1.4fr_.6fr] lg:gap-10">
          <div className="relative mx-auto w-full max-w-[680px]">
            <motion.div ref={box} className="relative z-20 mx-auto w-[88%] cursor-grab touch-pan-y select-none active:cursor-grabbing" onPanStart={() => { pos.stop(); start.current = Math.round(pos.get()); }} onPan={onPan} onPanEnd={onPanEnd}>
              <div className="relative aspect-[2/1.05]">{COLORS.map((x, i) => <Shoe key={x.id} c={x} i={i} pos={pos} />)}</div>
              <div className="mx-auto mt-5 h-5 w-[60%] rounded-[50%] bg-black/30 blur-md motion-safe:animate-[shadow_5s_ease-in-out_infinite]" aria-hidden />
              <Podium />
            </motion.div>
            <div className="relative z-30 mt-5 flex items-center justify-center gap-3">
              <button type="button" onClick={() => go(idx - 1)} aria-label={t.card.prev} className="grid h-12 w-12 place-items-center rounded-full bg-[var(--ink)] text-[var(--bg)] transition-transform hover:scale-110 active:scale-95"><Icon.back /></button>
              <div className="flex gap-2" role="tablist" aria-label={t.card.goto}>
                {COLORS.map((x, i) => <button key={x.id} type="button" role="tab" aria-selected={i === idx} aria-label={`${t.card.goto}: ${x.name}`} onClick={() => go(i)}
                  className={`grid h-12 w-14 place-items-center rounded-2xl ring-2 transition-all duration-300 sm:w-16 ${i === idx ? 'scale-110 ring-[var(--ink)]' : 'opacity-60 ring-transparent hover:opacity-100'}`} style={{ background: x.bg }}>
                  <img src={CUT(x.img)} alt="" className="w-[80%] -rotate-6" draggable={false} /></button>)}
              </div>
              <button type="button" onClick={() => go(idx + 1)} aria-label={t.card.next} className="grid h-12 w-12 place-items-center rounded-full bg-[var(--ink)] text-[var(--bg)] transition-transform hover:scale-110 active:scale-95"><Icon.arrow /></button>
            </div>
            <p className="relative z-20 mt-3 text-center text-[11px] font-semibold uppercase tracking-[.2em] opacity-60">{t.card.hint}</p>
          </div>
          <div className="relative z-30 w-full lg:max-w-sm lg:justify-self-end">
            <Card key={c.id} c={c} i={idx} />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
