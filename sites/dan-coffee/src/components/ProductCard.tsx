import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { IMG, SIZES, fmt, type Item } from '../data';
import { useStore } from '../store';
import { Icon } from './ui';

function useItem(item: Item) {
  const { lang, t, add, cart } = useStore();
  const [s, setS] = useState(item.p.length > 1 ? 1 : 0);
  const [pulse, setPulse] = useState(0);
  const inCart = cart.some(l => l.id === item.id);
  return { lang, t, s, setS, pulse, inCart, name: item[lang][0], desc: item[lang][1], add: () => { add(item.id, s); setPulse(p => p + 1); } };
}

function Sizes({ item, s, setS, label }: { item: Item; s: number; setS: (i: number) => void; label: string }) {
  if (item.p.length < 2) return null;
  return (
    <div role="radiogroup" aria-label={label} className="flex gap-1.5">
      {item.p.map((_, i) => (
        <button key={i} type="button" role="radio" aria-checked={s === i} onClick={() => setS(i)}
          className={`h-9 min-w-9 rounded-full px-2.5 text-[11px] font-bold transition-all duration-300 ${s === i ? 'bg-gold-400 text-ink-950' : 'border border-bone-50/15 text-bone-300 hover:border-gold-400/60 hover:text-gold-300'}`}>{SIZES[i]}</button>
      ))}
    </div>
  );
}

function AddBtn({ inCart, pulse, onClick, label }: { inCart: boolean; pulse: number; onClick: () => void; label: string }) {
  return (
    <motion.button type="button" whileTap={{ scale: .88 }} onClick={onClick} aria-label={label}
      className={`grid h-12 w-12 shrink-0 place-items-center rounded-full transition-all duration-300 ${inCart ? 'bg-sage-500 text-ink-950' : 'bg-gradient-to-br from-gold-300 to-gold-500 text-ink-950 hover:shadow-glow'}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={pulse} initial={{ rotate: -90, scale: .4, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 26 }}>{inCart ? <Icon.check /> : <Icon.plus />}</motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

const Price = ({ v }: { v: number }) => (
  <AnimatePresence mode="popLayout" initial={false}>
    <motion.span key={v} className="inline-block font-display text-2xl font-semibold text-gold-300" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} transition={{ duration: .25 }}>{fmt(v)}</motion.span>
  </AnimatePresence>
);

/** A tall photo card (popular drinks) */
export function ProductCard({ item }: { item: Item; tall?: boolean }) {
  const { t, s, setS, pulse, inCart, name, desc, add } = useItem(item);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[30px] border border-gold-400/15 bg-ink-900 transition-all duration-700 ease-out hover:-translate-y-2 hover:border-gold-400/40 hover:shadow-soft">
      <div className="relative aspect-[4/5] overflow-hidden">
        <img src={IMG(item.img)} alt={name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/20 to-transparent" aria-hidden />
        {item.hit && <span className="absolute left-5 top-5 rounded-full border border-gold-300/50 bg-ink-950/60 px-3 py-1 text-[10px] font-bold uppercase tracking-[.2em] text-gold-200 backdrop-blur">{t.menu.hit}</span>}
        <div className="absolute inset-x-0 bottom-0 p-6"><h3 className="font-display text-[2rem] font-medium leading-none text-bone-50">{name}</h3><p className="mt-2 text-sm text-bone-300">{desc}</p></div>
      </div>
      <div className="mt-auto flex items-end justify-between gap-3 p-6 pt-4">
        <div className="space-y-3"><Sizes item={item} s={s} setS={setS} label={t.menu.size} /><Price v={item.p[s]} /></div>
        <AddBtn inCart={inCart} pulse={pulse} onClick={add} label={`${t.menu.add}: ${name}`} />
      </div>
    </article>
  );
}

/** A restaurant-menu row: round photo, name …… dotted leader …… price, sizes and add */
export function MenuRow({ item }: { item: Item }) {
  const { t, s, setS, pulse, inCart, name, desc, add } = useItem(item);
  return (
    <article className="group flex items-center gap-4 border-b border-bone-50/10 py-5 sm:gap-6">
      <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-full ring-1 ring-gold-400/30 sm:h-24 sm:w-24">
        <img src={IMG(item.img)} alt={name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-115 group-hover:scale-[1.15]" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-3">
          <h3 className="font-display text-[1.6rem] font-medium leading-tight text-bone-50 transition-colors duration-300 group-hover:text-gold-200 sm:text-[1.9rem]">{name}</h3>
          {item.hit && <span className="shrink-0 text-[10px] font-bold uppercase tracking-[.2em] text-gold-400">{t.menu.hit}</span>}
          <span className="mb-1.5 hidden flex-1 border-b border-dotted border-gold-400/35 sm:block" aria-hidden />
          <span className="hidden sm:block"><Price v={item.p[s]} /></span>
        </div>
        <p className="mt-1 text-sm text-bone-300">{desc}</p>
        <div className="mt-3 flex items-center gap-4"><Sizes item={item} s={s} setS={setS} label={t.menu.size} /><span className="sm:hidden"><Price v={item.p[s]} /></span></div>
      </div>
      <AddBtn inCart={inCart} pulse={pulse} onClick={add} label={`${t.menu.add}: ${name}`} />
    </article>
  );
}
