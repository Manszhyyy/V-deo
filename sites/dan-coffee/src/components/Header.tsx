import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { CAFE, type Lang } from '../data';
import { useStore } from '../store';
import { Icon } from './ui';

export type Go = (target: string) => void; // 'menu-page' | section id

export function Logo({ light }: { light?: boolean }) {
  return (
    <span className="flex items-baseline gap-2 text-bone-50" data-light={light ? 1 : 0}>
      <span className="gold-text font-display text-[2.1rem] font-semibold leading-none tracking-tight">{CAFE.name}</span>
      <span className="text-[10px] font-semibold uppercase tracking-[.32em] text-bone-300">coffee</span>
    </span>
  );
}

function LangSwitch({ className = '', pill = 'lang-pill' }: { className?: string; pill?: string | false }) {
  const { lang, setLang, t } = useStore();
  return (
    <div role="group" aria-label={t.langLabel} className={`relative flex rounded-full border border-gold-400/30 bg-ink-900/60 p-1 text-xs font-bold tracking-wider ${className}`}>
      {(['ru', 'kk'] as Lang[]).map(l => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)} className="relative z-10 min-h-[36px] min-w-[44px] rounded-full px-3 transition-colors duration-300" style={{ color: lang === l ? '#0b0907' : '#d8ccbb' }}>
          {lang === l && (pill ? <motion.span layoutId={pill} className="absolute inset-0 -z-10 rounded-full bg-gold-400" transition={{ type: 'spring', stiffness: 420, damping: 34 }} /> : <span className="absolute inset-0 -z-10 rounded-full bg-gold-400" />)}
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
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${scrolled ? 'bg-ink-950/75 shadow-[0_1px_0_rgba(209,170,106,.15)] backdrop-blur-xl' : 'bg-gradient-to-b from-ink-950/60 to-transparent'}`}>
        <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-6 px-5 sm:px-8">
          <a href="#top" onClick={e => { e.preventDefault(); nav('top'); }} aria-label={CAFE.name} className="rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-400"><Logo /></a>
          <nav aria-label="Main" className="ml-6 hidden items-center gap-1 lg:flex">
            {links.map(([id, l]) => (
              <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); nav(id); }} className="group relative rounded-full px-3.5 py-2 text-[13px] font-medium uppercase tracking-[.12em] text-bone-200 transition-colors hover:text-gold-300">
                {l}<span className="absolute inset-x-3.5 bottom-1 h-px origin-left scale-x-0 bg-gold-400 transition-transform duration-500 ease-out group-hover:scale-x-100" aria-hidden />
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2.5">
            <LangSwitch className="hidden sm:flex" />
            <button type="button" onClick={() => setCartOpen(true)} aria-label={`${t.cart}: ${count}`} className="relative grid h-11 w-11 place-items-center rounded-full border border-gold-400/40 text-gold-300 transition-all duration-300 hover:scale-105 hover:bg-gold-400/10">
              <Icon.bag />
              <AnimatePresence>{count > 0 && <motion.span key={count} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold-400 px-1 text-[11px] font-bold text-ink-950">{count}</motion.span>}</AnimatePresence>
            </button>
            <button type="button" onClick={() => setOpen(true)} aria-label={t.openMenu} aria-expanded={open} className="grid h-11 w-11 place-items-center rounded-full border border-gold-400/40 text-bone-50 lg:hidden"><Icon.menu /></button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 flex flex-col bg-ink-950 text-bone-50 lg:hidden" role="dialog" aria-modal="true" aria-label={t.openMenu}
            initial={{ clipPath: 'circle(0% at 90% 36px)' }} animate={{ clipPath: 'circle(150% at 90% 36px)' }} exit={{ clipPath: 'circle(0% at 90% 36px)' }} transition={{ duration: .7, ease: [0.76, 0, 0.24, 1] }}>
            <div className="flex h-[72px] items-center px-5"><Logo light /><button type="button" onClick={() => setOpen(false)} aria-label={t.closeMenu} className="ml-auto grid h-11 w-11 place-items-center rounded-full border border-gold-400/40"><Icon.close /></button></div>
            <nav className="flex flex-1 flex-col justify-center gap-1 px-7" aria-label="Mobile">
              {links.map(([id, l], i) => (
                <motion.a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); nav(id); }} className="font-display text-5xl font-medium leading-tight hover:text-gold-300" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 + i * .06, duration: .6, ease: [0.22, 1, 0.36, 1] }}>
                  <span className="mr-4 align-middle font-sans text-xs text-gold-400">0{i + 1}</span>{l}
                </motion.a>
              ))}
            </nav>
            <motion.div className="flex items-center justify-between px-7 pb-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .6 }}>
              <LangSwitch pill={false} />
              <span className="text-xs uppercase tracking-[.3em] text-gold-400">Астана</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
