import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue, type MotionStyle } from 'framer-motion';
import { useRef, useState, type PointerEvent as RPE } from 'react';
import { COLORS, CUT, MODEL, OBJ, SIZES, fmt, type Color } from './data';
import { useStore } from './store';
import { Button, Icon } from './components/ui';

const ease = [0.22, 1, 0.36, 1] as const;
const N = COLORS.length;
export const STAGE_ID = 'colors';
/** scroll the page so that model i is centred on stage */
export function showColor(i: number) {
  const el = document.getElementById(STAGE_ID); if (!el) return;
  const top = el.getBoundingClientRect().top + scrollY, run = el.offsetHeight - innerHeight;
  window.scrollTo({ top: top + run * ((i + .5) / N), behavior: 'smooth' });
}
// q = where model i is relative to the centre of its scroll segment: -1 entering … 0 on stage … +1 leaving.
// The middle part is a "hold" so each model rests on the podium for a while before the next one slides in.
const HOLD = .3;
const qOf = (p: number, i: number) => { const q = p * N - i - .5, a = Math.max(0, Math.abs(q) - HOLD) / (1 - HOLD); return Math.sign(q) * Math.min(a, 1.6); };
function useQ(p: MotionValue<number>, i: number) { return useTransform(p, v => qOf(v, i)); }

/** Drag to turn the shoe; let go and it springs back. The glare is masked by the shoe itself, so no box shows around it */
function Spin({ src, alt, active }: { src: string; alt: string; active: MotionValue<number> }) {
  const ry = useMotionValue(0), rx = useMotionValue(0);
  const sy = useSpring(ry, { stiffness: 140, damping: 11 }), sx = useSpring(rx, { stiffness: 140, damping: 11 });
  const glare = useTransform(sy, [-55, 0, 55], ['120%', '0%', '-120%']);
  const pe = useTransform(active, v => (Math.abs(v) < .2 ? 'auto' : 'none'));
  const start = useRef<{ x: number; y: number } | null>(null);
  const move = (e: RPE) => { if (!start.current) return; ry.set(Math.max(-55, Math.min(55, (e.clientX - start.current.x) * .35))); rx.set(Math.max(-18, Math.min(18, -(e.clientY - start.current.y) * .15))); };
  const end = () => { start.current = null; ry.set(0); rx.set(0); };
  const mask = { WebkitMaskImage: `url(${src})`, maskImage: `url(${src})`, WebkitMaskSize: '100% 100%', maskSize: '100% 100%' } as React.CSSProperties;
  return (
    <motion.div style={{ pointerEvents: pe }} className="relative cursor-grab touch-pan-y select-none active:cursor-grabbing [perspective:1100px]"
      onPointerDown={e => { start.current = { x: e.clientX, y: e.clientY }; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); }} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onPointerLeave={end}>
      <motion.div style={{ rotateY: sy, rotateX: sx, transformStyle: 'preserve-3d' }} whileTap={{ scale: 1.04 }} className="relative">
        <img src={src} alt={alt} draggable={false} className="pointer-events-none w-full drop-shadow-[0_35px_30px_rgba(0,0,0,.3)]" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" style={mask} aria-hidden>
          <motion.div className="absolute inset-y-0 -left-1/2 w-[200%]" style={{ x: glare, background: 'linear-gradient(105deg, transparent 42%, rgba(255,255,255,.55) 50%, transparent 58%)' }} />
        </div>
      </motion.div>
    </motion.div>
  );
}

/** One model on the podium: it slides in from the right, rests, and leaves to the left — all tied to the scroll */
function Shoe({ c, i, p }: { c: Color; i: number; p: MotionValue<number> }) {
  const q = useQ(p, i);
  const x = useTransform(q, v => `${-v * 95}%`), y = useTransform(q, v => `${Math.abs(v) * -18}%`);
  const rotate = useTransform(q, v => -8 - v * 32), scale = useTransform(q, v => 1 - Math.min(1, Math.abs(v)) * .35);
  const opacity = useTransform(q, v => 1 - Math.min(1, Math.abs(v) * 1.15)), blur = useTransform(q, v => `blur(${Math.min(10, Math.abs(v) * 14)}px)`);
  return (
    <motion.div className="absolute inset-0 flex items-end justify-center" style={{ x, y, rotate, scale, opacity, filter: blur }}>
      <div className="motion-safe:animate-[float_5s_ease-in-out_infinite]" style={{ width: `${(c.fit ?? 1) * 100}%` }}><Spin src={CUT(c.img)} alt={`${MODEL} ${c.name}`} active={q} /></div>
    </motion.div>
  );
}

/** The giant name behind: rises from below while the model arrives, leaves upwards */
function Giant({ c, i, p }: { c: Color; i: number; p: MotionValue<number> }) {
  const q = useQ(p, i);
  const y = useTransform(q, v => `${v * -120}%`), opacity = useTransform(q, v => 1 - Math.min(1, Math.abs(v) * 1.3)), x = useTransform(q, v => `${v * -10}%`);
  return <motion.div className="absolute inset-x-0 whitespace-nowrap text-center font-display font-black leading-none tracking-[-.05em]" style={{ y, x, opacity, color: c.giant, fontSize: 'clamp(4.5rem, 19vw, 18rem)' }}>{c.name}</motion.div>;
}

// 3D shapes around the shoe: position (% of the stage box), size, depth blur, how fast it drifts with the scroll
const SLOTS = [
  { l: 2, t: 6, w: 15, b: 0, img: 0, sp: 1.6 }, { l: 78, t: 2, w: 12, b: 0, img: 1, sp: 2.4 }, { l: 86, t: 52, w: 9, b: 1.5, img: 0, sp: 3.2 },
  { l: 0, t: 60, w: 11, b: 0, img: 1, sp: 2 }, { l: 62, t: 80, w: 20, b: 6, img: 0, sp: 4.5 }, { l: 32, t: -4, w: 7, b: 2.5, img: 1, sp: 3.6 },
];
function Shape({ c, i, p, s, k }: { c: Color; i: number; p: MotionValue<number>; s: (typeof SLOTS)[number]; k: number }) {
  const q = useQ(p, i);
  const y = useTransform(q, v => `${v * -s.sp * 60}%`), x = useTransform(q, v => `${v * -s.sp * 25}%`);
  const rotate = useTransform(q, v => v * 140 * (k % 2 ? 1 : -1)), opacity = useTransform(q, v => 1 - Math.min(1, Math.abs(v) * 1.4));
  const pe = useTransform(q, v => (Math.abs(v) < .2 ? 'auto' : 'none'));
  return (
    <motion.div className="absolute" style={{ left: `${s.l}%`, top: `${s.t}%`, width: `${s.w}%`, y, x, rotate, opacity, pointerEvents: pe, filter: s.b ? `blur(${s.b}px)` : undefined, zIndex: s.b > 3 ? 30 : 25 }}>
      <div className="motion-safe:animate-[float_6s_ease-in-out_infinite]" style={{ animationDelay: `${-k * 1.3}s` }}>
        <motion.img src={OBJ(c.decor[s.img])} alt="" draggable={false} drag dragSnapToOrigin dragElastic={.7} dragTransition={{ bounceStiffness: 260, bounceDamping: 12 }}
          whileHover={{ scale: 1.08 }} whileDrag={{ scale: 1.2, cursor: 'grabbing' }} className="w-full cursor-grab touch-none drop-shadow-[0_25px_25px_rgba(0,0,0,.25)]" />
      </div>
    </motion.div>
  );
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
      initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -16, filter: 'blur(6px)', transition: { duration: .25 } }} transition={{ duration: .55, ease }}>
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

/** One sticky stage for all models. Everything is driven by the scroll position, so the change is as smooth as your finger */
export function Stage() {
  const { t } = useStore();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: .4 });   // a touch of inertia: glides instead of stepping
  const [idx, setIdx] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', v => setIdx(Math.max(0, Math.min(N - 1, Math.floor(v * N)))));
  const stops = COLORS.flatMap((_, i) => [(i + .5 - HOLD / 2) / N, (i + .5 + HOLD / 2) / N]);
  const bg = useTransform(p, stops, COLORS.flatMap(c => [c.bg, c.bg]));
  const c = COLORS[idx];
  return (
    <section ref={ref} id={STAGE_ID} className="relative scroll-mt-0" style={{ height: `${N * 130}vh` }} aria-label={MODEL}>
      <motion.div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden" style={{ transition: 'color .6s', backgroundColor: bg, color: c.ink, '--bg': bg, '--ink': c.ink, '--line': c.dark ? 'rgba(255,255,255,.28)' : 'rgba(0,0,0,.22)' } as unknown as MotionStyle}>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_42%_48%,rgba(255,255,255,.22),transparent_70%)]" aria-hidden />
        <div className="pointer-events-none absolute inset-x-0 top-[15%] h-[24vw] max-h-[19rem] lg:top-[24%]" aria-hidden>{COLORS.map((x, i) => <Giant key={x.id} c={x} i={i} p={p} />)}</div>

        <div className="relative mx-auto grid h-full w-full max-w-7xl grid-rows-[1fr_auto] items-center gap-3 px-5 pb-5 pt-24 sm:px-10 lg:grid-cols-[1.4fr_.6fr] lg:grid-rows-1 lg:gap-10 lg:pb-0">
          <div className="relative mx-auto w-full max-w-[680px]">
            <div className="absolute inset-0">{COLORS.map((x, i) => SLOTS.map((s, k) => <Shape key={x.id + k} c={x} i={i} p={p} s={s} k={k} />))}</div>
            <div className="pointer-events-none relative z-20 mx-auto w-[84%]">
              <div className="relative aspect-[2/1.05]">{COLORS.map((x, i) => <Shoe key={x.id} c={x} i={i} p={p} />)}</div>
              <div className="mx-auto mt-5 h-5 w-[60%] rounded-[50%] bg-black/30 blur-md motion-safe:animate-[shadow_5s_ease-in-out_infinite]" aria-hidden />
              <Podium />
            </div>
            <p className="relative z-20 mt-4 text-center text-[11px] font-semibold uppercase tracking-[.2em] opacity-60">{t.card.hint}</p>
          </div>
          <div className="relative z-30 w-full lg:max-w-sm lg:justify-self-end">
            <Card key={c.id} c={c} i={idx} />
          </div>
        </div>

        <nav aria-label={t.card.goto} className="absolute right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 sm:flex">
          {COLORS.map((x, i) => <button key={x.id} type="button" onClick={() => showColor(i)} aria-label={`${t.card.goto}: ${x.name}`} aria-current={i === idx}
            className={`h-3 w-3 rounded-full ring-2 ring-current transition-all duration-300 ${i === idx ? 'scale-125 bg-current' : 'bg-transparent opacity-50 hover:opacity-100'}`} />)}
        </nav>
      </motion.div>
    </section>
  );
}
