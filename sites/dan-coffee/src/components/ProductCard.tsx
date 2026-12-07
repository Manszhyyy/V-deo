import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { IMG, SIZES, fmt, type Item } from '../data';
import { useStore } from '../store';
import { Icon } from './ui';

/** A menu card: photo, name, short description, size picker, price and an add button */
export function ProductCard({ item, tall }: { item: Item; tall?: boolean }) {
  const { lang, t, add, cart } = useStore();
  const [s, setS] = useState(item.p.length > 1 ? 1 : 0);
  const [name, desc] = item[lang];
  const inCart = cart.some(l => l.id === item.id);
  const [pulse, setPulse] = useState(0);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_1px_0_rgba(61,39,24,.06)] ring-1 ring-espresso-900/5 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-soft">
      <div className={`relative overflow-hidden ${tall ? 'aspect-[4/5]' : 'aspect-[5/4]'}`}>
        <img src={IMG(item.img)} alt={name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07]" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />
        {item.hit && <span className="absolute left-4 top-4 rounded-full bg-cream-50/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[.14em] text-latte-600 backdrop-blur">{t.menu.hit}</span>}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-[1.7rem] font-semibold leading-tight text-espresso-900">{name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-espresso-700/75">{desc}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            {item.p.length > 1 && (
              <div role="radiogroup" aria-label={t.menu.size} className="mb-3 flex gap-1.5">
                {item.p.map((_, i) => (
                  <button key={i} type="button" role="radio" aria-checked={s === i} onClick={() => setS(i)}
                    className={`h-9 min-w-9 rounded-full px-2.5 text-xs font-bold transition-all duration-300 ${s === i ? 'bg-espresso-900 text-cream-50' : 'bg-cream-100 text-espresso-700 hover:bg-cream-200'}`}>{SIZES[i]}</button>
                ))}
              </div>
            )}
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p key={s} className="text-lg font-semibold text-espresso-900" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} transition={{ duration: .25 }}>{fmt(item.p[s])}</motion.p>
            </AnimatePresence>
          </div>
          <motion.button type="button" whileTap={{ scale: .9 }} onClick={() => { add(item.id, s); setPulse(p => p + 1); }} aria-label={`${t.menu.add}: ${name}`}
            className={`relative grid h-12 w-12 shrink-0 place-items-center rounded-full transition-colors duration-300 ${inCart ? 'bg-sage-600 text-white' : 'bg-espresso-900 text-cream-50 hover:bg-latte-600'}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={pulse} initial={{ rotate: -90, scale: .4, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 26 }}>
                {inCart ? <Icon.check /> : <Icon.plus />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </article>
  );
}
