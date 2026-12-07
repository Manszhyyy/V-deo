import { AnimatePresence, motion, type MotionStyle, useMotionValue, useScroll, useSpring, useTransform, useVelocity, useInView } from 'framer-motion';
import { useEffect, useMemo, useRef, useState, type PointerEvent as RPE } from 'react';
import { CUT, PRODUCTS, SHOP, byId, fmt, sizeLabel, type Cat, type Product } from './data';
import { useStore } from './store';
import { Button, Icon } from './components/ui';

const ease = [0.22, 1, 0.36, 1] as const;

// ---------------------------------------------------------------- the catalogue: filter by category, add with a size sheet
function SizeSheet({ p, onClose }: { p: Product; onClose: () => void }) {
  const { t, lang, add } = useStore();
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); document.body.style.overflow = 'hidden'; return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; }; }, [onClose]);
  return (
    <motion.div className="fixed inset-0 z-[75] flex items-end justify-center sm:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/45 backdrop-blur-sm" onClick={onClose} aria-hidden />
      <motion.div role="dialog" aria-modal="true" aria-label={t.catalog.pick} className="relative w-full max-w-md rounded-t-[28px] bg-paper p-6 sm:rounded-[28px]" initial={{ y: 60 }} animate={{ y: 0 }} exit={{ y: 60 }} transition={{ type: 'spring', stiffness: 320, damping: 32 }}>
        <div className="flex items-center gap-4">
          <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl" style={{ background: p.bg }}><img src={CUT(p.img)} alt="" className="max-h-[80%] max-w-[85%] object-contain" /></div>
          <div className="min-w-0 flex-1"><p className="font-display text-xl font-black">{p.name}</p><p className="text-sm text-smoke">{p[lang]}</p><p className="mt-1 font-bold">{fmt(p.price)}</p></div>
          <button type="button" onClick={onClose} aria-label={t.catalog.close} className="grid h-10 w-10 place-items-center self-start rounded-full bg-ink/5"><Icon.close /></button>
        </div>
        <p className="mt-6 text-sm font-semibold text-smoke">{t.catalog.pick}</p>
        <div className={`mt-2 grid gap-2 ${p.cat === 'shoes' ? 'grid-cols-5' : 'grid-cols-6'}`}>
          {p.sizes.map(s => <button key={s} type="button" onClick={() => { add(p.id, s); onClose(); }} className="h-12 rounded-xl bg-white text-sm font-bold ring-1 ring-black/10 transition-all hover:bg-ink hover:text-paper active:scale-95">{s}</button>)}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Catalog() {
  const { t, lang, openView } = useStore();
  const [cat, setCat] = useState<'all' | Cat>('all');
  const [sheet, setSheet] = useState<Product | null>(null);
  const list = useMemo(() => PRODUCTS.filter(p => cat === 'all' || p.cat === cat), [cat]);
  const tabs: ['all' | Cat, string][] = [['all', t.catalog.all], ['shoes', t.catalog.shoes], ['wear', t.catalog.wear], ['thermal', t.catalog.thermal]];
  return (
    <section id="lineup" className="scroll-mt-24 py-28 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .8, ease }}>
            <p className="text-xs font-bold uppercase tracking-[.3em] text-smoke">{t.catalog.kick} · {PRODUCTS.length} {t.catalog.count}</p>
            <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[.95] tracking-[-.03em] sm:text-6xl">{t.catalog.title}</h2>
          </motion.div>
          <div role="tablist" aria-label={t.catalog.kick} className="-mx-6 flex gap-2 overflow-x-auto px-6 sm:mx-0 sm:px-0 [scrollbar-width:none]">
            {tabs.map(([id, l]) => <button key={id} role="tab" type="button" aria-selected={cat === id} onClick={() => setCat(id)} className={`min-h-[44px] shrink-0 rounded-full px-5 text-sm font-bold transition-colors duration-300 ${cat === id ? 'bg-ink text-paper' : 'bg-ink/5 hover:bg-ink/10'}`}>{l}</button>)}
          </div>
        </div>
        <motion.div layout className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => (
              <motion.article key={p.id} layout initial={{ opacity: 0, y: 30, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: Math.min(i, 8) * .04, duration: .5, ease } }} exit={{ opacity: 0, scale: .95, transition: { duration: .2 } }}
                onClick={() => openView(p.id)} onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), openView(p.id))} tabIndex={0} role="link" aria-label={`${t.product.open}: ${p.name}`}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-[22px] bg-white ring-1 ring-black/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-soft sm:rounded-[26px]">
                <div className="relative aspect-square overflow-hidden" style={{ background: p.bg }}>
                  <img src={CUT(p.img)} alt={p.name} loading="lazy" className={`absolute inset-0 m-auto object-contain drop-shadow-[0_18px_18px_rgba(0,0,0,.22)] transition-transform duration-700 ease-out group-hover:scale-110 ${p.tall ? 'h-[78%] w-[78%]' : 'h-[86%] w-[86%] -rotate-6 group-hover:-rotate-12'}`} />
                </div>
                <div className="flex flex-1 flex-col p-3.5 sm:p-5">
                  <h3 className="font-display text-sm font-black sm:text-lg">{p.name}</h3>
                  <p className="mt-0.5 line-clamp-2 text-xs text-smoke sm:text-sm">{p[lang]}</p>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-3"><span className="text-sm font-bold sm:text-base">{fmt(p.price)}</span>
                    <button type="button" onClick={e => { e.stopPropagation(); setSheet(p); }} onKeyDown={e => e.stopPropagation()} aria-label={`${t.catalog.add}: ${p.name}`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-paper transition-transform duration-300 hover:scale-110 active:scale-95"><Icon.plus /></button></div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      <AnimatePresence>{sheet && <SizeSheet p={sheet} onClose={() => setSheet(null)} />}</AnimatePresence>
    </section>
  );
}

// ---------------------------------------------------------------- the hanging tag (like a price tag on a string): swings by itself, react to scroll, can be pushed
export function HangTag({ price }: { price: number }) {
  const { t } = useStore();
  const angle = useMotionValue(0);
  const swing = useSpring(angle, { stiffness: 38, damping: 3.2, mass: 1 });   // low damping → a long pendulum swing
  const { scrollY } = useScroll(); const vel = useVelocity(scrollY);
  useEffect(() => vel.on('change', v => { if (Math.abs(v) > 50) { angle.set(Math.max(-28, Math.min(28, v / 60))); setTimeout(() => angle.set(0), 60); } }), [vel, angle]);
  useEffect(() => { const h = setTimeout(() => { angle.set(22); setTimeout(() => angle.set(0), 80); }, 900); return () => clearTimeout(h); }, [angle]);
  const start = useRef<number | null>(null);
  const down = (e: RPE) => { start.current = e.clientX; (e.target as HTMLElement).setPointerCapture?.(e.pointerId); };
  const move = (e: RPE) => { if (start.current !== null) angle.set(Math.max(-60, Math.min(60, (e.clientX - start.current) * .4))); };
  const up = () => { start.current = null; angle.set(0); };
  const strLen = useTransform(swing, a => 1 + Math.abs(a) / 400);
  return (
    <motion.div className="pointer-events-none absolute right-[6%] top-0 z-20 origin-top sm:right-[10%]" style={{ rotate: swing }} initial={{ y: '-100%' }} animate={{ y: 0 }} transition={{ delay: .4, duration: 1.2, ease: [0.16, 1.3, 0.3, 1] }}>
      <motion.div className="mx-auto h-[9vh] w-[2px] origin-top bg-black/50 sm:h-[24vh]" style={{ scaleY: strLen }} aria-hidden />
      <div className="pointer-events-auto relative -mt-1 w-[118px] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:w-[150px]" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={up} aria-label={t.tag.hint}>
        <div className="relative rounded-[14px] bg-[#f7f2e8] px-4 pb-4 pt-8 text-center text-ink shadow-[0_18px_30px_-12px_rgba(0,0,0,.45)] ring-1 ring-black/10" style={{ clipPath: 'polygon(22% 0, 78% 0, 100% 12%, 100% 100%, 0 100%, 0 12%)' }}>
          <span className="absolute left-1/2 top-2.5 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-paper ring-[3px] ring-[#c9a46a]" aria-hidden />
          <p className="text-[9px] font-bold tracking-[.3em] text-[#ff4d2e]">{t.tag.top}</p>
          <p className="mt-1 font-display text-xl font-black leading-none tracking-tight sm:text-2xl">{SHOP.name}</p>
          <div className="my-3 h-px bg-black/15" />
          <p className="text-[10px] uppercase tracking-[.2em] text-smoke">{t.tag.from}</p>
          <p className="font-display text-base font-black sm:text-lg">{fmt(price)}</p>
          <Barcode className="mx-auto mt-3 h-6 w-[80%]" />
        </div>
      </div>
      <p className="mt-2 hidden text-center text-[10px] font-semibold uppercase tracking-[.2em] opacity-60 sm:block">↔ {t.tag.hint}</p>
    </motion.div>
  );
}
function Barcode({ className = '' }: { className?: string }) {
  const bars = useMemo(() => Array.from({ length: 34 }, (_, i) => ((i * 7919) % 5) + 1), []);
  let x = 0;
  return <svg viewBox="0 0 120 30" className={className} aria-hidden preserveAspectRatio="none">{bars.map((w, i) => { const r = <rect key={i} x={x} y="0" width={w * .9} height="30" fill={i % 2 ? 'transparent' : '#111'} />; x += w * .9 + .6; return r; })}</svg>;
}

// ---------------------------------------------------------------- the receipt: prints itself when it scrolls into view and lists the order
export function Receipt() {
  const { t, lang, cart, total, waLink, count, print } = useStore();
  const ref = useRef<HTMLDivElement>(null); const inView = useInView(ref, { once: true, amount: .15 });
  const [late, setLate] = useState(false);   // safety net: if the observer never fires (some embedded viewers), print anyway once it is near the screen
  useEffect(() => { const h = () => { const r = ref.current?.getBoundingClientRect(); if (r && r.top < innerHeight * .9) setLate(true); }; h(); addEventListener('scroll', h, { passive: true }); const id = setInterval(h, 800); return () => { removeEventListener('scroll', h); clearInterval(id); }; }, []);
  const seen = inView || late;
  const today = new Date().toLocaleDateString(lang === 'kk' ? 'kk-KZ' : 'ru-RU');
  const no = useMemo(() => 1000 + Math.floor(Math.random() * 9000), []);
  const sample = !cart.length;
  const lines = sample ? [{ id: 'retro', size: 41 as number | string, q: 1 }, { id: 'c-hoodie', size: 'M' as number | string, q: 1 }] : cart;
  const rows = lines.map(l => { const p = byId(l.id)!; return { k: l.id + l.size, name: p.name, sz: sizeLabel(p, l.size), q: l.q, sum: p.price * l.q }; });
  const sum = sample ? rows.reduce((a, r) => a + r.sum, 0) : total;
  return (
    <div ref={ref} id="receipt" className="relative mx-auto w-[300px] scroll-mt-28 sm:w-[340px]">
      <div className="mx-auto h-4 w-[110%] -translate-x-[4.5%] rounded-full bg-ink shadow-soft" aria-hidden />{/* the printer slot */}
      <motion.div key={print} className="-mt-2 overflow-hidden" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={seen ? { clipPath: 'inset(0 0 0% 0)' } : {}} transition={{ duration: 2.2, ease: [0.45, 0, 0.2, 1] }}>
        <motion.div initial={{ y: -40 }} animate={seen ? { y: 0 } : {}} transition={{ duration: 2.2, ease: [0.45, 0, 0.2, 1] }}
          className="bg-[#fbfaf6] px-6 pb-10 pt-6 font-mono text-[13px] text-ink shadow-[0_25px_50px_-20px_rgba(0,0,0,.45)]"
          style={{ WebkitMaskImage: 'linear-gradient(-45deg, transparent 8px, #000 0), linear-gradient(45deg, transparent 8px, #000 0)', WebkitMaskPosition: 'left bottom', WebkitMaskSize: '16px 100%', WebkitMaskRepeat: 'repeat-x', maskImage: 'linear-gradient(-45deg, transparent 8px, #000 0), linear-gradient(45deg, transparent 8px, #000 0)', maskPosition: 'left bottom', maskSize: '16px 100%', maskRepeat: 'repeat-x' } as unknown as MotionStyle}>
          <p className="text-center font-display text-2xl font-black tracking-tight">{SHOP.name}</p>
          <p className="mt-1 text-center text-[11px] uppercase tracking-[.25em] text-smoke">{t.receipt.title}</p>
          <div className="mt-4 flex justify-between text-[11px] text-smoke"><span>{t.receipt.order} №{no}</span><span>{t.receipt.date}: {today}</span></div>
          <div className="my-3 border-t border-dashed border-black/30" />
          <ul className={`space-y-2 ${sample ? 'opacity-45' : ''}`}>{rows.map((r, i) => (
            <motion.li key={r.k} initial={{ opacity: 0 }} animate={seen ? { opacity: 1 } : {}} transition={{ delay: .6 + i * .25 }}>
              <div className="flex justify-between gap-3"><span className="truncate">{r.name}</span><span className="shrink-0">{r.sum.toLocaleString('ru-RU')}</span></div>
              <p className="text-[11px] text-smoke">{r.sz} · {r.q} {t.receipt.pcs}</p>
            </motion.li>))}</ul>
          <div className="my-3 border-t border-dashed border-black/30" />
          <div className={`flex justify-between text-base font-bold ${sample ? 'opacity-45' : ''}`}><span>{t.receipt.total}</span><span>{fmt(sum)}</span></div>
          {sample && <p className="mt-3 rounded-lg bg-[#ff4d2e]/10 px-3 py-2 text-center text-[11px] font-semibold text-[#c2361d]">{t.receipt.sample}</p>}
          <Barcode className="mx-auto mt-5 h-10 w-[85%]" />
          <p className="mt-3 text-center text-[11px] uppercase tracking-[.2em]">{t.receipt.thanks}</p>
        </motion.div>
      </motion.div>
      {count > 0 ? <Button variant="wa" href={waLink()} external className="mt-6 w-full"><Icon.wa />{t.receipt.send}</Button>
        : <Button className="mt-6 w-full" onClick={() => document.getElementById('lineup')?.scrollIntoView({ behavior: 'smooth' })}>{t.receipt.go}<Icon.arrow /></Button>}
    </div>
  );
}
