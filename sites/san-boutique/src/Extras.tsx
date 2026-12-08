import { motion, useInView, useMotionValue, useScroll, useSpring, useVelocity, type MotionStyle } from 'framer-motion';
import { useEffect, useMemo, useRef, useState, type PointerEvent as RPE } from 'react';
import { byId, fmt } from './data';
import { useStore } from './store';

export const GOLD = '#a8834f';
export function Barcode({ className = '' }: { className?: string }) {
  const bars = useMemo(() => Array.from({ length: 34 }, (_, i) => ((i * 7919) % 5) + 1), []); let x = 0;
  return <svg viewBox="0 0 120 30" className={className} aria-hidden preserveAspectRatio="none">{bars.map((w, i) => { const r = <rect key={i} x={x} y="0" width={w * .9} height="30" fill={i % 2 ? 'transparent' : '#1a1714'} />; x += w * .9 + .6; return r; })}</svg>;
}

// ---------------------------------------------------------------- the price tag hanging from the rail on a silk cord: swings by itself, with the scroll, and when pushed
export function HangTag({ price }: { price: number }) {
  const { t } = useStore();
  const angle = useMotionValue(0), swing = useSpring(angle, { stiffness: 34, damping: 3, mass: 1 });
  const { scrollY } = useScroll(), vel = useVelocity(scrollY);
  useEffect(() => vel.on('change', v => { if (Math.abs(v) > 60) { angle.set(Math.max(-24, Math.min(24, v / 70))); setTimeout(() => angle.set(0), 60); } }), [vel, angle]);
  useEffect(() => { const h = setTimeout(() => { angle.set(18); setTimeout(() => angle.set(0), 90); }, 1100); return () => clearTimeout(h); }, [angle]);
  const start = useRef<number | null>(null);
  const down = (e: RPE) => { start.current = e.clientX; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); };
  const move = (e: RPE) => { if (start.current !== null) angle.set(Math.max(-55, Math.min(55, (e.clientX - start.current) * .4))); };
  const up = () => { start.current = null; angle.set(0); };
  return <motion.div className="pointer-events-none absolute left-6 top-[22px] z-20 origin-top sm:left-10" style={{ rotate: swing }} initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .5, duration: 1.1, ease: [0.16, 1.3, 0.3, 1] }}>
    <div className="mx-auto h-16 w-px bg-[#7a6a52] sm:h-24" aria-hidden />
    <div className="pointer-events-auto relative -mt-1 w-[112px] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:w-[136px]" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={up} aria-label={t.tag.hint}>
      <div className="relative bg-[#f3ece0] px-4 pb-4 pt-8 text-center text-[#1a1714] shadow-[0_20px_30px_-14px_rgba(0,0,0,.4)]" style={{ clipPath: 'polygon(20% 0, 80% 0, 100% 11%, 100% 100%, 0 100%, 0 11%)' }}>
        <span className="absolute left-1/2 top-2.5 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-paper ring-[3px]" style={{ '--tw-ring-color': GOLD } as React.CSSProperties} aria-hidden />
        <p className="text-[8px] font-semibold uppercase tracking-[.35em]" style={{ color: GOLD }}>{t.tag.top}</p>
        <p className="mt-1.5 font-display text-2xl font-semibold tracking-[.14em]">SÁN</p>
        <div className="my-2.5 h-px bg-[#1a1714]/15" />
        <p className="text-[9px] uppercase tracking-[.25em] text-[#1a1714]/60">{t.tag.from}</p>
        <p className="font-display text-lg italic">{fmt(price)}</p>
        <Barcode className="mx-auto mt-2.5 h-5 w-[78%]" />
      </div>
    </div>
  </motion.div>;
}

// ---------------------------------------------------------------- the receipt: prints itself out of a slot when it comes into view; reprints when the bag changes
export function Receipt({ lines }: { lines: string[] }) {
  const { t, lang, cart, total } = useStore();
  const ref = useRef<HTMLDivElement>(null), inView = useInView(ref, { once: true, amount: .1 });
  const [late, setLate] = useState(false);   // safety net if the observer never fires (some embedded viewers)
  useEffect(() => { const h = () => { const r = ref.current?.getBoundingClientRect(); if (r && r.top < innerHeight * .95) setLate(true); }; h(); addEventListener('scroll', h, { passive: true }); return () => removeEventListener('scroll', h); }, []);
  const seen = inView || late, key = cart.map(l => l.id + l.c + l.s + l.q).join('|');
  const no = useMemo(() => 1000 + Math.floor(Math.random() * 9000), []), today = new Date().toLocaleDateString(lang === 'kk' ? 'kk-KZ' : 'ru-RU');
  const zig = { WebkitMaskImage: 'linear-gradient(-45deg, transparent 8px, #000 0), linear-gradient(45deg, transparent 8px, #000 0)', WebkitMaskPosition: 'left bottom', WebkitMaskSize: '16px 100%', WebkitMaskRepeat: 'repeat-x', maskImage: 'linear-gradient(-45deg, transparent 8px, #000 0), linear-gradient(45deg, transparent 8px, #000 0)', maskPosition: 'left bottom', maskSize: '16px 100%', maskRepeat: 'repeat-x' } as unknown as MotionStyle;
  return <div ref={ref} className="relative mx-auto w-full max-w-[360px]">
    <div className="mx-auto h-3.5 w-[108%] -translate-x-[3.7%] rounded-full bg-[#1a1714] shadow-[0_10px_20px_-8px_rgba(0,0,0,.5)]" aria-hidden />
    <motion.div key={key} className="-mt-1.5 overflow-hidden" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={seen ? { clipPath: 'inset(0 0 0% 0)' } : {}} transition={{ duration: 1.8, ease: [0.45, 0, 0.2, 1] }}>
      <motion.div initial={{ y: -30 }} animate={seen ? { y: 0 } : {}} transition={{ duration: 1.8, ease: [0.45, 0, 0.2, 1] }} className="bg-[#fbf9f4] px-6 pb-10 pt-6 font-mono text-[12.5px] text-[#1a1714] shadow-[0_25px_50px_-22px_rgba(0,0,0,.4)]" style={zig}>
        <p className="text-center font-display text-2xl font-semibold tracking-[.18em]">SÁN</p>
        <p className="mt-1 text-center text-[10px] uppercase tracking-[.3em]" style={{ color: GOLD }}>{t.receipt.title}</p>
        <div className="mt-4 flex justify-between text-[11px] text-[#1a1714]/60"><span>№{no}</span><span>{today}</span></div>
        <div className="my-3 border-t border-dashed border-[#1a1714]/30" />
        <ul className="space-y-2">{cart.map(l => { const it = byId(l.id)!; return <li key={l.id + l.c + l.s}><div className="flex justify-between gap-3"><span className="truncate">{it.name[lang]}</span><span className="shrink-0">{(it.price * l.q).toLocaleString('ru-RU')}</span></div><p className="text-[11px] text-[#1a1714]/55">{it.colors[l.c][2][lang]} · {l.s} · {l.q} {t.receipt.pcs}</p></li>; })}</ul>
        <div className="my-3 border-t border-dashed border-[#1a1714]/30" />
        {lines.map(x => <p key={x} className="truncate text-[11px] text-[#1a1714]/70">{x}</p>)}
        <div className="mt-2 flex justify-between text-base font-bold"><span>{t.receipt.total}</span><span>{fmt(total)}</span></div>
        <Barcode className="mx-auto mt-5 h-9 w-[82%]" />
        <p className="mt-3 text-center text-[10px] uppercase tracking-[.25em]">{t.receipt.thanks}</p>
      </motion.div>
    </motion.div>
  </div>;
}
