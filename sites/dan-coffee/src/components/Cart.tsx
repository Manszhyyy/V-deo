import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { IMG, SIZES, byId, fmt } from '../data';
import { useStore } from '../store';
import { Button, Icon } from './ui';

export function Cart() {
  const { t, lang, cart, inc, clear, total, count, cartOpen, setCartOpen, waLink } = useStore();
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!cartOpen) return; document.body.style.overflow = 'hidden'; closeRef.current?.focus();
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setCartOpen(false); window.addEventListener('keydown', k);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k); };
  }, [cartOpen, setCartOpen]);
  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div className="fixed inset-0 z-[70]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-espresso-900/50 backdrop-blur-sm" onClick={() => setCartOpen(false)} aria-hidden />
          <motion.aside role="dialog" aria-modal="true" aria-label={t.cartUI.title} className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-cream-50 shadow-soft"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 320, damping: 36 }}>
            <div className="flex items-center justify-between border-b border-espresso-900/10 px-6 py-5">
              <h2 className="font-display text-3xl font-semibold text-espresso-900">{t.cartUI.title}</h2>
              <button ref={closeRef} type="button" onClick={() => setCartOpen(false)} aria-label={t.cartUI.close} className="grid h-11 w-11 place-items-center rounded-full border border-espresso-900/15"><Icon.close /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {!cart.length && <p className="py-16 text-center text-espresso-700/70">{t.cartUI.empty}</p>}
              <ul className="space-y-3">
                <AnimatePresence initial={false}>
                  {cart.map((l, i) => { const it = byId(l.id); return (
                    <motion.li key={l.id + l.s} layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30, height: 0, marginTop: 0 }} className="flex items-center gap-4 rounded-2xl bg-white p-3 ring-1 ring-espresso-900/5">
                      <img src={IMG(it.img)} alt="" className="h-16 w-16 rounded-xl object-cover" />
                      <div className="min-w-0 flex-1"><p className="truncate font-semibold text-espresso-900">{it[lang][0]}{it.p.length > 1 && <span className="ml-1.5 text-xs text-espresso-700/60">{SIZES[l.s]}</span>}</p><p className="text-sm text-latte-600">{fmt(it.p[l.s] * l.q)}</p></div>
                      <div className="flex items-center gap-1.5">
                        <button type="button" onClick={() => inc(i, -1)} aria-label={`${t.cartUI.less}: ${it[lang][0]}`} className="grid h-9 w-9 place-items-center rounded-full bg-cream-100 hover:bg-cream-200"><Icon.minus width={16} /></button>
                        <span className="w-6 text-center font-semibold tabular-nums" aria-live="polite">{l.q}</span>
                        <button type="button" onClick={() => inc(i, 1)} aria-label={`${t.cartUI.more}: ${it[lang][0]}`} className="grid h-9 w-9 place-items-center rounded-full bg-cream-100 hover:bg-cream-200"><Icon.plus width={16} /></button>
                      </div>
                    </motion.li>); })}
                </AnimatePresence>
              </ul>
            </div>
            {count > 0 && (
              <div className="space-y-4 border-t border-espresso-900/10 px-6 py-5">
                <div className="flex items-baseline justify-between"><span className="text-espresso-700/70">{t.cartUI.total}</span><span className="font-display text-3xl font-semibold text-espresso-900">{fmt(total)}</span></div>
                <Button variant="wa" href={waLink()} external className="w-full"><Icon.wa />{t.cartUI.send}</Button>
                <button type="button" onClick={clear} className="w-full py-1 text-sm text-espresso-700/60 underline-offset-4 hover:underline">{t.cartUI.clear}</button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Small floating button that appears once something is in the order */
export function CartFab() {
  const { t, count, total, setCartOpen, toast } = useStore();
  return (
    <>
      <AnimatePresence>
        {count > 0 && (
          <motion.button type="button" onClick={() => setCartOpen(true)} initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="fixed bottom-5 left-1/2 z-30 flex min-h-[56px] -translate-x-1/2 items-center gap-3 rounded-full bg-espresso-900 py-2 pl-5 pr-2 text-cream-50 shadow-soft sm:left-auto sm:right-6 sm:translate-x-0">
            <Icon.bag /><span className="hidden text-sm font-semibold sm:inline">{t.cartUI.title}</span><span className="sr-only sm:hidden">{t.cartUI.title}</span>
            <span className="rounded-full bg-latte-500 px-3.5 py-2 text-sm font-bold">{fmt(total)}</span>
          </motion.button>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && <motion.div role="status" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="fixed left-1/2 top-24 z-[80] flex -translate-x-1/2 items-center gap-2 rounded-full bg-sage-600 px-5 py-2.5 text-sm font-semibold text-white shadow-card"><Icon.check width={16} />{toast}</motion.div>}
      </AnimatePresence>
    </>
  );
}
