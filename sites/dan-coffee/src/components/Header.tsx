import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { CAFE, type Lang } from '../data';
import { useStore } from '../store';
import { Icon } from './ui';

export type Go = (target: string) => void; // 'menu-page' | section id

export function Logo({ light }: { light?: boolean }) {
  return (
    <span className={`flex items-baseline gap-2 ${light ? 'text-cream-50' : 'text-espresso-900'}`}>
      <span className="font-display text-[2rem] font-semibold leading-none tracking-tight">{CAFE.name}</span>
      <span className="text-[10px] font-semibold uppercase tracking-[.28em] opacity-60">coffee</span>
    </span>
  );
}

function LangSwitch({ className = '', pill = 'lang-pill' }: { className?: string; pill?: string | false }) {
  const { lang, setLang, t } = useStore();
  return (
    <div role="group" aria-label={t.langLabel} className={`relative flex rounded-full border border-espresso-900/15 bg-cream-50/60 p-1 text-xs font-bold tracking-wider ${className}`}>
      {(['ru', 'kk'] as Lang[]).map(l => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)} className="relative z-10 min-h-[36px] min-w-[44px] rounded-full px-3 transition-colors duration-300" style={{ color: lang === l ? '#fdfaf5' : '#3d2718' }}>
          {lang === l && (pill ? <motion.span layoutId={pill} className="absolute inset-0 -z-10 rounded-full bg-espresso-900" transition={{ type: 'spring', stiffness: 420, damping: 34 }} /> : <span className="absolute inset-0 -z-10 rounded-full bg-espresso-900" />)}
          {l === 'ru' ? 'RU' : 'KZ'}
        </button>
      ))}
    </div>
  );
}

export function Header({ go }: { go: Go }) {
  const { t, count, setCartOpen } = useStore();
  const [scrolled, setScrolled] = useState(false), [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 24); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [open]);
  const links: [string, string][] = [['about', t.nav.about], ['popular', t.nav.popular], ['menu', t.nav.menu], ['desserts', t.nav.desserts], ['gallery', t.nav.gallery], ['visit', t.nav.visit]];
  const nav = (id: string) => { setOpen(false); go(id); };

  return (
    <>
      <motion.header initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .9, delay: .2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${scrolled ? 'bg-cream-50/80 shadow-[0_1px_0_rgba(61,39,24,.08)] backdrop-blur-xl' : 'bg-transparent'}`}>
        <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-6 px-5 sm:px-8">
          <a href="#top" onClick={e => { e.preventDefault(); nav('top'); }} aria-label={CAFE.name} className="rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-latte-500"><Logo /></a>
          <nav aria-label="Main" className="ml-6 hidden items-center gap-1 lg:flex">
            {links.map(([id, l]) => (
              <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); nav(id); }} className="group relative rounded-full px-3.5 py-2 text-sm font-medium text-espresso-800/80 transition-colors hover:text-espresso-900">
                {l}<span className="absolute inset-x-3.5 bottom-1 h-px origin-left scale-x-0 bg-latte-500 transition-transform duration-500 ease-out group-hover:scale-x-100" aria-hidden />
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2.5">
            <LangSwitch className="hidden sm:flex" />
            <button type="button" onClick={() => setCartOpen(true)} aria-label={`${t.cart}: ${count}`} className="relative grid h-11 w-11 place-items-center rounded-full bg-espresso-900 text-cream-50 transition-transform duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-latte-500">
              <Icon.bag />
              <AnimatePresence>{count > 0 && <motion.span key={count} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-latte-500 px-1 text-[11px] font-bold text-white">{count}</motion.span>}</AnimatePresence>
            </button>
            <button type="button" onClick={() => setOpen(true)} aria-label={t.openMenu} aria-expanded={open} className="grid h-11 w-11 place-items-center rounded-full border border-espresso-900/15 text-espresso-900 lg:hidden"><Icon.menu /></button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 flex flex-col bg-espresso-900 text-cream-50 lg:hidden" role="dialog" aria-modal="true" aria-label={t.openMenu}
            initial={{ clipPath: 'circle(0% at 90% 36px)' }} animate={{ clipPath: 'circle(150% at 90% 36px)' }} exit={{ clipPath: 'circle(0% at 90% 36px)' }} transition={{ duration: .7, ease: [0.76, 0, 0.24, 1] }}>
            <div className="flex h-[72px] items-center px-5"><Logo light /><button type="button" onClick={() => setOpen(false)} aria-label={t.closeMenu} className="ml-auto grid h-11 w-11 place-items-center rounded-full border border-cream-50/20"><Icon.close /></button></div>
            <nav className="flex flex-1 flex-col justify-center gap-1 px-7" aria-label="Mobile">
              {links.map(([id, l], i) => (
                <motion.a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); nav(id); }} className="font-display text-5xl font-semibold leading-tight" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 + i * .06, duration: .6, ease: [0.22, 1, 0.36, 1] }}>
                  <span className="mr-4 align-middle font-sans text-xs text-latte-400">0{i + 1}</span>{l}
                </motion.a>
              ))}
            </nav>
            <motion.div className="flex items-center justify-between px-7 pb-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .6 }}>
              <div className="rounded-full bg-cream-50 p-0.5"><LangSwitch className="border-0" pill={false} /></div>
              <span className="text-xs uppercase tracking-[.2em] text-cream-200/60">Астана</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
