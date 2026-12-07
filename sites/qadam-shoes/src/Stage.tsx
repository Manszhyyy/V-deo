import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionStyle } from 'framer-motion';
import { useRef, useState, type PointerEvent as RPE, type ReactNode } from 'react';
import { COLORS, CUT, MODEL, OBJ, SIZES, fmt, type Color } from './data';
import { useStore } from './store';
import { Button, Icon } from './components/ui';

const ease = [0.22, 1, 0.36, 1] as const;
const N = COLORS.length;
export const STAGE_ID = 'colors';
/** scroll the page so that colourway i is on stage */
export function showColor(i: number) {
  const el = document.getElementById(STAGE_ID); if (!el) return;
  const top = el.getBoundingClientRect().top + scrollY, run = el.offsetHeight - innerHeight;
  window.scrollTo({ top: top + run * ((i + .5) / N), behavior: 'smooth' });
}

/** Drag to turn the shoe left / right (and tilt a little); let go and it springs back */
function Spin({ children }: { children: ReactNode }) {
  const ry = useMotionValue(0), rx = useMotionValue(0);
  const sy = useSpring(ry, { stiffness: 140, damping: 11 }), sx = useSpring(rx, { stiffness: 140, damping: 11 });
  const shine = useTransform(sy, [-55, 0, 55], ['60%', '0%', '-60%']);
  const start = useRef<{ x: number; y: number } | null>(null);
  const move = (e: RPE) => { if (!start.current) return; ry.set(Math.max(-55, Math.min(55, (e.clientX - start.current.x) * .35))); rx.set(Math.max(-18, Math.min(18, -(e.clientY - start.current.y) * .15))); };
  const end = () => { start.current = null; ry.set(0); rx.set(0); };
  return (
    <div className="pointer-events-auto relative cursor-grab touch-pan-y select-none active:cursor-grabbing [perspective:1100px]"
      onPointerDown={e => { start.current = { x: e.clientX, y: e.clientY }; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); }} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onPointerLeave={end}>
      <motion.div style={{ rotateY: sy, rotateX: sx, transformStyle: 'preserve-3d' }} whileTap={{ scale: 1.04 }} className="relative">
        {children}
        <motion.div className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,.55) 50%, transparent 65%)', x: shine }} aria-hidden />
      </motion.div>
    </div>
  );
}

// where the decor sits around the shoe (in % of the stage box), how big, how blurred (depth)
const SLOTS = [
  { l: 4, t: 10, w: 17, r: -18, b: 0, img: 0, d: 0 }, { l: 76, t: 4, w: 13, r: 24, b: 0, img: 1, d: .1 }, { l: 84, t: 54, w: 11, r: -8, b: 1.5, img: 0, d: .2 },
  { l: 0, t: 62, w: 12, r: 30, b: 0, img: 1, d: .15 }, { l: 60, t: 82, w: 22, r: -30, b: 5, img: 0, d: .05 }, { l: 30, t: 0, w: 8, r: 12, b: 2.5, img: 1, d: .25 },
];
function Decor({ c }: { c: Color }) {
  return (
    <div className="pointer-events-none absolute inset-0">
      {SLOTS.map((s, i) => (
        <motion.div key={c.id + i} className="pointer-events-auto absolute" style={{ left: `${s.l}%`, top: `${s.t}%`, width: `${s.w}%`, filter: s.b ? `blur(${s.b}px)` : undefined, zIndex: s.b > 3 ? 30 : 25 }}
          initial={{ opacity: 0, scale: .2, x: `${(50 - s.l) * 4}%`, y: `${(45 - s.t) * 4}%`, rotate: s.r - 90 }} animate={{ opacity: 1, scale: 1, x: 0, y: 0, rotate: s.r }}
          exit={{ opacity: 0, scale: .4, y: '-80%', rotate: s.r + 60, transition: { duration: .45, ease } }} transition={{ delay: .1 + s.d, duration: 1.1, ease: [0.16, 1.15, 0.3, 1] }}>
          <div className="motion-safe:animate-[float_6s_ease-in-out_infinite]" style={{ animationDelay: `${-i * 1.3}s` }}>
            <motion.img src={OBJ(c.decor[s.img])} alt="" draggable={false} drag dragSnapToOrigin dragElastic={.7} dragTransition={{ bounceStiffness: 260, bounceDamping: 12 }}
              whileHover={{ scale: 1.08 }} whileDrag={{ scale: 1.2, rotate: 15, cursor: 'grabbing' }}
              className="w-full cursor-grab touch-none drop-shadow-[0_25px_25px_rgba(0,0,0,.28)]" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/** A museum podium with a spotlight; its colours follow the stage colour (CSS color-mix on --bg) */
function Podium() {
  return (
    <div className="relative mx-auto mt-[-4%] w-[78%]" aria-hidden>
      <div className="relative aspect-[3.2/1]">
        <div className="absolute inset-x-0 bottom-0 top-[22%] rounded-b-[50%/34%]" style={{ background: 'linear-gradient(90deg, color-mix(in srgb, var(--bg) 60%, #000) 0%, color-mix(in srgb, var(--bg) 85%, #fff) 42%, color-mix(in srgb, var(--bg) 92%, #fff) 55%, color-mix(in srgb, var(--bg) 55%, #000) 100%)' }} />
        <div className="absolute inset-x-0 top-0 h-[44%] rounded-[50%]" style={{ background: 'radial-gradient(ellipse at 50% 40%, color-mix(in srgb, var(--bg) 55%, #fff) 0%, color-mix(in srgb, var(--bg) 88%, #fff) 60%, color-mix(in srgb, var(--bg) 80%, #000) 100%)', boxShadow: 'inset 0 -6px 12px rgba(0,0,0,.12)' }} />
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
    <motion.div className={`rounded-[26px] p-5 ring-1 backdrop-blur-xl sm:p-7 ${c.dark ? 'bg-white/[.07] ring-white/15' : 'bg-white/45 ring-black/10'}`}
      initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30, transition: { duration: .3 } }} transition={{ delay: .15, duration: .7, ease }}>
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

/** One sticky stage for all colourways: as you scroll, the colour blends, the name, shoe, decor and card swap smoothly */
export function Stage() {
  const { t } = useStore();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [idx, setIdx] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', v => setIdx(Math.max(0, Math.min(N - 1, Math.floor(v * N)))));
  const stops = COLORS.flatMap((_, i) => [i / N + .06, (i + 1) / N - .06]);
  const bg = useTransform(scrollYProgress, stops, COLORS.flatMap(c => [c.bg, c.bg]));
  const giantCol = useTransform(scrollYProgress, stops, COLORS.flatMap(c => [c.giant, c.giant]));
  const c = COLORS[idx];
  return (
    <section ref={ref} id={STAGE_ID} className="relative scroll-mt-0" style={{ height: `${N * 120}vh` }} aria-label={MODEL}>
      <motion.div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden" style={{ transition: 'color .7s', backgroundColor: bg, color: c.ink, '--bg': bg, '--ink': c.ink, '--line': c.dark ? 'rgba(255,255,255,.28)' : 'rgba(0,0,0,.22)' } as unknown as MotionStyle}>
        {/* spotlight from above */}
        <div className="pointer-events-none absolute left-1/2 top-0 h-[90%] w-[70vw] max-w-[900px] -translate-x-1/2 lg:left-[34%]" style={{ background: 'conic-gradient(from 180deg at 50% 0%, transparent 157deg, rgba(255,255,255,.16) 172deg, rgba(255,255,255,.22) 180deg, rgba(255,255,255,.16) 188deg, transparent 203deg)', maskImage: 'linear-gradient(#000 30%, transparent)', WebkitMaskImage: 'linear-gradient(#000 30%, transparent)', filter: 'blur(22px)', opacity: c.dark ? .6 : 1 }} aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,rgba(255,255,255,.14),transparent_70%)]" aria-hidden />
        {/* the giant name */}
        <div className="pointer-events-none absolute inset-x-0 top-[13%] flex justify-center overflow-hidden lg:top-[22%]" aria-hidden>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={c.id} className="whitespace-nowrap font-display font-black leading-none tracking-[-.05em]" style={{ color: giantCol, fontSize: 'clamp(5rem, 21vw, 20rem)' }}
              initial={{ y: '70%', opacity: 0, filter: 'blur(10px)' }} animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }} exit={{ y: '-70%', opacity: 0, filter: 'blur(10px)' }} transition={{ duration: .8, ease }}>{c.name}</motion.div>
          </AnimatePresence>
        </div>

        <div className="relative mx-auto grid h-full w-full max-w-7xl grid-rows-[1fr_auto] items-center gap-3 px-5 pb-5 pt-24 sm:px-10 lg:grid-cols-[1.4fr_.6fr] lg:grid-rows-1 lg:gap-10 lg:pb-0">
          <div className="relative mx-auto w-full max-w-[680px]">
            <AnimatePresence initial={false}><Decor key={c.id} c={c} /></AnimatePresence>
            <div className="pointer-events-none relative z-20 mx-auto w-[86%]">
              <div className="relative aspect-[2/1]">
                <AnimatePresence initial={false}>
                  <motion.div key={c.id} className="absolute inset-0 flex items-end justify-center"
                    initial={{ opacity: 0, x: '-40%', rotate: -28, scale: .7 }} animate={{ opacity: 1, x: 0, rotate: -8, scale: 1 }} exit={{ opacity: 0, x: '40%', rotate: 20, scale: .75, transition: { duration: .5, ease } }} transition={{ duration: .95, ease: [0.16, 1.1, 0.3, 1] }}>
                    <div className="w-full motion-safe:animate-[float_5s_ease-in-out_infinite]"><Spin><img src={CUT(c.img)} alt={`${MODEL} ${c.name}`} draggable={false} className="pointer-events-none w-full drop-shadow-[0_30px_30px_rgba(0,0,0,.35)]" /></Spin></div>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mx-auto mt-6 h-5 w-[62%] rounded-[50%] bg-black/30 blur-md motion-safe:animate-[shadow_5s_ease-in-out_infinite]" aria-hidden />
              <Podium />
            </div>
            <p className="relative z-20 mt-4 text-center text-[11px] font-semibold uppercase tracking-[.2em] opacity-60">{t.card.hint}</p>
          </div>
          <div className="relative z-30 w-full lg:max-w-sm lg:justify-self-end">
            <AnimatePresence mode="wait" initial={false}><Card key={c.id} c={c} i={idx} /></AnimatePresence>
          </div>
        </div>

        {/* progress: one dot per colourway */}
        <nav aria-label={t.card.goto} className="absolute right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 sm:flex">
          {COLORS.map((x, i) => <button key={x.id} type="button" onClick={() => showColor(i)} aria-label={`${t.card.goto}: ${x.name}`} aria-current={i === idx}
            className={`h-3 w-3 rounded-full ring-2 ring-current transition-all duration-300 ${i === idx ? 'scale-125 bg-current' : 'bg-transparent opacity-50 hover:opacity-100'}`} />)}
        </nav>
      </motion.div>
    </section>
  );
}
