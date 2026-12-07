import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCallback, useEffect, useState } from 'react';
import { CAFE, CATS, MENU, type CatId } from './data';
import { useStore } from './store';
import { Header, type Go } from './components/Header';
import { Hero, Marquee } from './components/Hero';
import { About, CatTabs, Contacts, Desserts, Footer, Gallery, MenuGrid, MenuSection, Popular, Visit } from './components/Sections';
import { Cart, CartFab } from './components/Cart';
import { Button, Icon } from './components/ui';

type Route = 'home' | 'menu';
const routeOf = (): Route => (location.hash.startsWith('#/menu') ? 'menu' : 'home');

/** The full menu as its own page: every category, a sticky tab bar that follows the scroll */
function MenuPage({ go }: { go: Go }) {
  const { t } = useStore();
  const [cat, setCat] = useState<CatId>('coffee');
  const jump = (c: CatId) => { setCat(c); document.getElementById(`cat-${c}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setCat(e.target.id.slice(4) as CatId)), { rootMargin: '-40% 0px -55% 0px' });
    CATS.forEach(c => { const el = document.getElementById(`cat-${c}`); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <main id="main" className="mx-auto max-w-7xl px-5 pb-28 pt-28 sm:px-8">
      <Button variant="ghost" onClick={() => go('home')} className="mb-8"><Icon.back />{t.page.back}</Button>
      <h1 className="font-display text-6xl font-medium leading-none text-bone-50 sm:text-9xl gold-text">{t.page.title}</h1>
      <p className="mt-4 max-w-xl text-bone-300">{t.menu.sub}</p>
      <div className="sticky top-[72px] z-20 -mx-5 mt-10 bg-ink-950/85 px-5 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-full sm:px-2"><CatTabs cat={cat} setCat={jump} sticky /></div>
      {CATS.map(c => (
        <section key={c} id={`cat-${c}`} className="scroll-mt-40 pt-14" aria-labelledby={`h-${c}`}>
          <h2 id={`h-${c}`} className="mb-7 font-display text-4xl font-semibold text-bone-50">{t.menu.cats[c]} <span className="align-top font-sans text-sm text-bone-400">{MENU[c].length}</span></h2>
          <MenuGrid cat={c} />
        </section>
      ))}
      {CAFE.demo && <p className="mt-12 text-center text-sm text-bone-400">{t.menu.note}</p>}
    </main>
  );
}

export default function App() {
  const { t } = useStore();
  const [route, setRoute] = useState<Route>(routeOf);
  const [pending, setPending] = useState<string | null>(null);
  useEffect(() => { const f = () => setRoute(routeOf()); window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); }, []);

  const scrollTo = (id: string) => { if (id === 'top') return window.scrollTo({ top: 0, behavior: 'smooth' }); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };
  const go: Go = useCallback(target => {
    if (target === 'menu-page') { location.hash = '#/menu'; return; }
    if (route === 'menu') { setPending(target === 'home' ? null : target); history.pushState(null, '', location.pathname); setRoute('home'); return; }
    if (target !== 'home') scrollTo(target);
  }, [route]);
  // after the page transition: back to the top (or to the section that was asked for), then recalc the scroll animations
  const onEnter = () => setTimeout(() => { ScrollTrigger.refresh(); if (pending) { const id = pending; setPending(null); requestAnimationFrame(() => scrollTo(id)); } }, 120);
  useEffect(() => { window.scrollTo(0, 0); }, [route]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain" aria-hidden />
      <a href="#main" className="sr-only z-[100] rounded-full bg-gold-400 px-5 py-3 text-ink-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">{t.skip}</a>
      <Header go={go} />
      {CAFE.demo && <div className="fixed bottom-5 left-5 z-20 hidden rounded-full bg-ink-900/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[.16em] text-bone-300 ring-1 ring-gold-400/20 backdrop-blur md:block">{t.demo}</div>}
      <AnimatePresence mode="wait" onExitComplete={onEnter}>
        <motion.div key={route} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: .45, ease: [0.22, 1, 0.36, 1] }}>
          {route === 'home'
            ? <main id="main"><Hero go={go} /><Marquee /><About /><Popular /><MenuSection go={go} /><Desserts /><Gallery /><Visit /><Contacts /></main>
            : <MenuPage go={go} />}
          <Footer go={go} />
        </motion.div>
      </AnimatePresence>
      <Cart /><CartFab />
    </MotionConfig>
  );
}
