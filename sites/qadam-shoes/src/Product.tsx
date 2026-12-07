import { AnimatePresence, motion, type MotionStyle } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { CUT, PRODUCTS, byId, fmt, type Product } from './data';
import { useStore } from './store';
import { Button, Icon } from './components/ui';

const ease = [0.22, 1, 0.36, 1] as const;
/** is a hex colour dark? (then the text on it goes light) */
export const isDark = (hex: string) => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * .299 + ((n >> 8) & 255) * .587 + (n & 255) * .114) < 140; };

function View({ p }: { p: Product }) {
  const { t, lang, add, cart, closeView, openView } = useStore();
  const [size, setSize] = useState<number | string | null>(null), [warn, setWarn] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => { setSize(null); setWarn(false); scroller.current?.scrollTo({ top: 0 }); }, [p.id]);
  const dark = isDark(p.bg), ink = dark ? '#fff8f2' : '#111111';
  const inCart = cart.some(l => l.id === p.id);
  const more = PRODUCTS.filter(x => x.id !== p.id && x.cat === p.cat).concat(PRODUCTS.filter(x => x.cat !== p.cat)).slice(0, 8);
  return (
    <motion.div ref={scroller} role="dialog" aria-modal="true" aria-label={p.name} className="fixed inset-0 z-[72] overflow-y-auto overscroll-contain"
      initial={{ clipPath: 'circle(0% at 50% 60%)' }} animate={{ clipPath: 'circle(150% at 50% 60%)' }} exit={{ opacity: 0, transition: { duration: .3 } }} transition={{ duration: .7, ease }}
      style={{ background: p.bg, color: ink, transition: 'background-color .5s', '--bg': p.bg, '--ink': ink, '--line': dark ? 'rgba(255,255,255,.28)' : 'rgba(0,0,0,.22)' } as unknown as MotionStyle}>
      <div className="sticky top-0 z-10 flex items-center justify-between px-4 py-4 sm:px-8">
        <button type="button" onClick={closeView} className="flex min-h-[48px] items-center gap-2 rounded-full bg-white/70 px-5 text-sm font-bold text-ink shadow-soft backdrop-blur"><Icon.back />{t.product.back}</button>
        <span className="rounded-full bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-ink backdrop-blur">{t.catalog[p.cat]}</span>
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-16 sm:px-10 lg:min-h-[80vh] lg:grid-cols-[1.3fr_.7fr]">
        <div className="relative">
          <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden text-center" aria-hidden>
            <motion.p key={p.id} className="whitespace-nowrap font-display font-black leading-none tracking-[-.05em] opacity-[.12]" style={{ fontSize: 'clamp(4rem, 15vw, 13rem)' }}
              initial={{ x: '30%', opacity: 0 }} animate={{ x: 0, opacity: .12 }} transition={{ duration: 1, ease }}>{p.name}</motion.p>
          </div>
          <AnimatePresence mode="popLayout">
            <motion.div key={p.id} className="relative mx-auto aspect-square w-full max-w-[640px]"
              initial={{ x: 120, rotate: 18, opacity: 0, scale: .8 }} animate={{ x: 0, rotate: p.tall ? 0 : -8, opacity: 1, scale: 1 }} exit={{ x: -120, opacity: 0, transition: { duration: .25 } }} transition={{ type: 'spring', stiffness: 120, damping: 16, delay: .15 }}>
              <div className="h-full w-full motion-safe:animate-[float_5s_ease-in-out_infinite]">
                <motion.img src={CUT(p.img)} alt={p.name} draggable={false} className="h-full w-full select-none object-contain drop-shadow-[0_40px_35px_rgba(0,0,0,.3)]"
                  drag dragSnapToOrigin dragElastic={.25} whileDrag={{ scale: 1.05, rotate: 6 }} style={{ cursor: 'grab' }} />
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mx-auto -mt-6 h-5 w-[45%] rounded-[50%] bg-black/25 blur-md" aria-hidden />
        </div>

        <motion.div key={p.id + 'i'} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3, duration: .6, ease }}
          className={`rounded-[28px] p-6 ring-1 backdrop-blur-xl sm:p-8 ${dark ? 'bg-white/10 ring-white/15' : 'bg-white/55 ring-black/10'}`}>
          <h1 className="font-display text-4xl font-black uppercase leading-[.95] tracking-[-.03em] sm:text-5xl">{p.name}</h1>
          <p className="mt-3 text-base leading-relaxed opacity-80">{p[lang]}</p>
          <p className="mt-5 font-display text-3xl font-black">{fmt(p.price)}</p>
          <div className="mt-6 flex items-center justify-between text-xs font-semibold opacity-80"><span id="pv-size">{t.product.size}{p.cat === 'shoes' ? ' (EU)' : ''}</span>
            {p.cat === 'shoes' && <button type="button" onClick={() => { closeView(); setTimeout(() => document.getElementById('sizes')?.scrollIntoView({ behavior: 'smooth' }), 400); }} className="underline underline-offset-4">{t.product.table}</button>}</div>
          <div role="radiogroup" aria-labelledby="pv-size" className={`mt-2 grid gap-1.5 ${p.cat === 'shoes' ? 'grid-cols-5' : 'grid-cols-6'}`}>
            {p.sizes.map(s => <button key={s} type="button" role="radio" aria-checked={size === s} onClick={() => { setSize(s); setWarn(false); }}
              className={`h-11 rounded-xl text-sm font-bold transition-all duration-200 ${size === s ? 'scale-105 shadow-soft' : dark ? 'bg-white/10 hover:bg-white/20' : 'bg-black/5 hover:bg-black/10'}`}
              style={size === s ? { background: ink, color: p.bg } : undefined}>{s}</button>)}
          </div>
          <AnimatePresence>{warn && <motion.p role="alert" className="mt-3 text-sm font-semibold" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>{t.product.pick}</motion.p>}</AnimatePresence>
          <Button className="mt-5 w-full" onClick={() => (size !== null ? add(p.id, size) : setWarn(true))}>{inCart ? <Icon.check /> : <Icon.bag />}{t.product.add}{size !== null ? ` · ${size}` : ''}</Button>
          <p className="mt-4 text-center text-xs opacity-70">{t.product.delivery}</p>
        </motion.div>
      </div>

      <div className="bg-paper py-12 text-ink">
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <h2 className="font-display text-2xl font-black uppercase">{t.product.more}</h2>
          <div className="-mx-5 mt-6 flex snap-x gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 [scrollbar-width:none]">
            {more.map(x => <button key={x.id} type="button" onClick={() => openView(x.id)} className="group w-40 shrink-0 snap-start overflow-hidden rounded-[20px] bg-white text-left ring-1 ring-black/5 sm:w-48">
              <div className="relative aspect-square" style={{ background: x.bg }}><img src={CUT(x.img)} alt="" loading="lazy" className={`absolute inset-0 m-auto h-[80%] w-[80%] object-contain transition-transform duration-500 group-hover:scale-110 ${x.tall ? '' : '-rotate-6'}`} /></div>
              <div className="p-3"><p className="font-display text-sm font-black">{x.name}</p><p className="text-xs text-smoke">{fmt(x.price)}</p></div>
            </button>)}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/** The product page: opens over the site (URL #p/<id>), Back closes it */
export function ProductPage() {
  const { view, closeView } = useStore();
  const p = view ? byId(view) : undefined;
  useEffect(() => {
    if (!p) return;
    document.body.style.overflow = 'hidden';
    const k = (e: KeyboardEvent) => e.key === 'Escape' && closeView();
    window.addEventListener('keydown', k);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k); };
  }, [p, closeView]);
  return <AnimatePresence>{p && <View key="pv" p={p} />}</AnimatePresence>;
}
