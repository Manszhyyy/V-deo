import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CAFE, CATS, DESSERTS, GALLERY, IMG, MENU, POPULAR, byId, type CatId } from '../data';
import { useStore } from '../store';
import { ProductCard } from './ProductCard';
import { Button, Icon, Reveal, SectionHead } from './ui';
import { Logo, type Go } from './Header';

gsap.registerPlugin(ScrollTrigger);
const Wrap = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => <div className={`mx-auto max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;

/** Elements with data-speed drift at their own pace while the section scrolls by */
function useParallax(ref: React.RefObject<HTMLElement>) {
  const reduce = useReducedMotion();
  useLayoutEffect(() => {
    if (reduce || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-speed]').forEach(el => gsap.fromTo(el, { yPercent: -+el.dataset.speed! }, { yPercent: +el.dataset.speed!, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }));
    }, ref);
    return () => ctx.revert();
  }, [reduce, ref]);
}

export function About() {
  const { t } = useStore();
  const ref = useRef<HTMLElement>(null); useParallax(ref);
  const icons = [Icon.bean, Icon.oven, Icon.clock];
  return (
    <section ref={ref} id="about" className="scroll-mt-20 py-24 sm:py-32">
      <Wrap className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div className="relative order-2 h-[460px] sm:h-[560px] lg:order-1">
          <div className="absolute left-0 top-0 h-[78%] w-[72%] overflow-hidden rounded-[36px] shadow-soft"><img data-speed="6" src={IMG('room')} alt="" loading="lazy" className="h-[115%] w-full object-cover" /></div>
          <div className="absolute bottom-0 right-0 h-[56%] w-[52%] overflow-hidden rounded-[36px] border-[10px] border-cream-50 shadow-soft"><img data-speed="10" src={IMG('pour')} alt="" loading="lazy" className="h-[120%] w-full object-cover" /></div>
          <div data-speed="-20" className="absolute bottom-[18%] left-[6%] rounded-2xl bg-espresso-900 px-5 py-4 text-cream-50 shadow-card"><p className="font-display text-3xl italic leading-none">{CAFE.name}</p><p className="mt-1 text-[11px] uppercase tracking-[.2em] text-cream-200/70">coffee & bakery</p></div>
        </div>
        <div className="order-1 lg:order-2">
          <SectionHead kick={t.about.kick} title={t.about.title} text={t.about.text} />
          <ul className="mt-10 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {t.about.p.map(([h, d], i) => { const I = icons[i]; return (
              <Reveal as="li" key={h} delay={i * .08} className="flex flex-col gap-4 rounded-3xl bg-cream-100 p-5 lg:flex-row lg:items-center">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream-50 text-latte-600"><I /></span>
                <div><p className="font-semibold text-espresso-900">{h}</p><p className="mt-1 text-sm leading-relaxed text-espresso-700/75">{d}</p></div>
              </Reveal>); })}
          </ul>
        </div>
      </Wrap>
    </section>
  );
}

export function Popular() {
  const { t } = useStore();
  return (
    <section id="popular" className="scroll-mt-20 bg-cream-100 py-24 sm:py-32">
      <Wrap>
        <SectionHead kick={t.popular.kick} title={t.popular.title} />
        <div className="-mx-5 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4 [scrollbar-width:none]">
          {POPULAR.map((id, i) => <Reveal key={id} delay={i * .08} className="w-[78%] shrink-0 snap-start sm:w-auto"><ProductCard item={byId(id)} tall /></Reveal>)}
        </div>
      </Wrap>
    </section>
  );
}

export function CatTabs({ cat, setCat }: { cat: CatId; setCat: (c: CatId) => void; sticky?: boolean }) {
  const { t } = useStore();
  return (
    <div>
      <div role="tablist" aria-label={t.menu.kick} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0 [scrollbar-width:none]">
        {CATS.map(c => (
          <button key={c} role="tab" type="button" aria-selected={cat === c} onClick={() => setCat(c)}
            className={`min-h-[46px] shrink-0 rounded-full px-5 text-sm font-semibold transition-all duration-300 ease-out active:scale-95 ${cat === c ? 'bg-espresso-900 text-cream-50 shadow-card' : 'text-espresso-800 hover:bg-espresso-900/5'}`}>
            {t.menu.cats[c]}
          </button>
        ))}
      </div>
    </div>
  );
}

export function MenuGrid({ cat, limit }: { cat: CatId; limit?: number }) {
  const items = MENU[cat].slice(0, limit);
  return (
    <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence mode="popLayout" initial={false}>
        {items.map((it, i) => (
          <motion.div key={cat + it.id} layout initial={{ opacity: 0, y: 24, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: i * .05, duration: .5, ease: [0.22, 1, 0.36, 1] } }} exit={{ opacity: 0, scale: .96, transition: { duration: .2 } }}>
            <ProductCard item={it} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

export function MenuSection({ go }: { go: Go }) {
  const { t } = useStore();
  const [cat, setCat] = useState<CatId>('coffee');
  return (
    <section id="menu" className="scroll-mt-20 py-24 sm:py-32">
      <Wrap>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHead kick={t.menu.kick} title={t.menu.title} text={t.menu.sub} />
          <Button variant="ghost" onClick={() => go('menu-page')} className="self-start lg:self-auto">{t.menu.all}<Icon.arrow className="transition-transform duration-300 group-hover:translate-x-1" /></Button>
        </div>
        <div className="mb-10 mt-12"><CatTabs cat={cat} setCat={setCat} /></div>
        <MenuGrid cat={cat} limit={6} />
        {CAFE.demo && <p className="mt-8 text-center text-sm text-espresso-700/60">{t.menu.note}</p>}
      </Wrap>
    </section>
  );
}

export function Desserts() {
  const { t, lang } = useStore();
  const [a, ...rest] = DESSERTS.map(byId);
  return (
    <section id="desserts" className="scroll-mt-20 bg-espresso-900 py-24 text-cream-50 sm:py-32">
      <Wrap>
        <SectionHead kick={t.desserts.kick} title={t.desserts.title} text={t.desserts.text} light />
        <div className="mt-14 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="group relative min-h-[420px] overflow-hidden rounded-[32px] lg:min-h-full">
            <img src={IMG(a.img)} alt={a[lang][0]} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/85 via-espresso-900/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7"><p className="font-display text-4xl font-semibold">{a[lang][0]}</p><p className="mt-1 text-cream-200/80">{a[lang][1]}</p></div>
          </Reveal>
          <div className="grid grid-cols-2 gap-5">
            {rest.map((it, i) => (
              <Reveal key={it.id} delay={i * .06} className="group relative aspect-square overflow-hidden rounded-[28px]">
                <img src={IMG(it.img)} alt={it[lang][0]} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/80 to-transparent" />
                <p className="absolute inset-x-0 bottom-0 p-4 font-display text-xl font-semibold leading-tight sm:p-5 sm:text-2xl">{it[lang][0]}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Wrap>
    </section>
  );
}

export function Gallery() {
  const { t, lang } = useStore();
  const ref = useRef<HTMLElement>(null); useParallax(ref);
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
  const span = ['sm:col-span-2 sm:row-span-2', '', '', '', '', 'sm:col-span-4'];
  return (
    <section ref={ref} id="gallery" className="scroll-mt-20 py-24 sm:py-32">
      <Wrap>
        <SectionHead kick={t.gallery.kick} title={t.gallery.title} center />
        <div className="mt-14 grid auto-rows-[220px] grid-cols-1 gap-4 sm:auto-rows-[200px] sm:grid-cols-4 lg:auto-rows-[240px]">
          {GALLERY.map((g, i) => (
            <Reveal key={g.img} delay={(i % 3) * .07} className={span[i]}>
              <motion.button type="button" layoutId={`g-${g.img}`} onClick={() => setOpen(i)} aria-label={`${t.gallery.open}: ${g[lang]}`} className="group relative block h-full w-full overflow-hidden rounded-[28px]">
                <img data-speed="5" src={IMG(g.img)} alt={g[lang]} loading="lazy" className="h-[112%] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
                <span className="absolute bottom-4 left-4 translate-y-2 rounded-full bg-cream-50/90 px-3.5 py-1.5 text-xs font-semibold text-espresso-900 opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">{g[lang]}</span>
              </motion.button>
            </Reveal>
          ))}
        </div>
      </Wrap>
      <AnimatePresence>
        {open !== null && (
          <motion.div className="fixed inset-0 z-[60] grid place-items-center bg-espresso-900/80 p-5 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={GALLERY[open][lang]}>
            <motion.img layoutId={`g-${GALLERY[open].img}`} src={IMG(GALLERY[open].img)} alt={GALLERY[open][lang]} className="max-h-[82vh] w-auto max-w-full rounded-[28px] object-contain shadow-soft" />
            <button type="button" aria-label={t.gallery.close} className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-cream-50 text-espresso-900"><Icon.close /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function Visit() {
  const { t, lang } = useStore();
  const { lat, lon, zoom } = CAFE.map, d = .09 * 2 ** (12 - zoom);
  const bbox = `${lon - d * 1.6},${lat - d},${lon + d * 1.6},${lat + d}`;
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik${CAFE.address ? `&marker=${lat},${lon}` : ''}`;
  const mapLink = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=${CAFE.address ? 17 : zoom}/${lat}/${lon}`;
  return (
    <section id="visit" className="scroll-mt-20 bg-cream-100 py-24 sm:py-32">
      <Wrap className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHead kick={t.visit.kick} title={t.visit.title} />
          <div className="mt-10 space-y-4">
            {CAFE.address && <Reveal className="flex gap-4 rounded-3xl bg-cream-50 p-5"><Icon.pin className="mt-0.5 shrink-0 text-latte-600" /><div><p className="text-xs font-semibold uppercase tracking-[.16em] text-espresso-700/60">{t.visit.addr}</p><p className="mt-1 font-semibold text-espresso-900">{CAFE.address[lang]}</p></div></Reveal>}
            {CAFE.hours && <Reveal className="flex gap-4 rounded-3xl bg-cream-50 p-5"><Icon.clock className="mt-0.5 shrink-0 text-latte-600" /><div><p className="text-xs font-semibold uppercase tracking-[.16em] text-espresso-700/60">{t.visit.hours}</p><p className="mt-1 font-semibold text-espresso-900">{CAFE.hours[lang]}</p></div></Reveal>}
            {CAFE.demo && <Reveal className="flex gap-4 rounded-3xl border border-dashed border-latte-500/50 bg-cream-50/60 p-5"><Icon.pin className="mt-0.5 shrink-0 text-latte-600" /><p className="text-sm leading-relaxed text-espresso-700/85">{t.visit.demoNote}</p></Reveal>}
          </div>
          <Button variant="ghost" href={mapLink} external className="mt-8">{t.visit.openMap}<Icon.arrow /></Button>
        </div>
        <Reveal className="overflow-hidden rounded-[32px] shadow-soft ring-1 ring-espresso-900/10">
          <iframe title={t.visit.map} src={mapSrc} loading="lazy" className="block h-[380px] w-full grayscale-[.35] sepia-[.15] sm:h-[480px]" />
        </Reveal>
      </Wrap>
    </section>
  );
}

export function Contacts() {
  const { t, waLink } = useStore();
  const [copied, setCopied] = useState(false);
  const share = encodeURIComponent(CAFE.url);
  const copy = async () => { try { await navigator.clipboard.writeText(CAFE.url); } catch { /* old browser */ } setCopied(true); setTimeout(() => setCopied(false), 1800); };
  return (
    <section id="contacts" className="py-24 sm:py-32">
      <Wrap>
        <Reveal className="relative overflow-hidden rounded-[40px] bg-espresso-900 px-6 py-16 text-center sm:px-14 sm:py-24">
          <img src={IMG('two')} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_100%,rgba(181,135,92,.35),transparent)]" aria-hidden />
          <div className="relative">
            <SectionHead kick={t.contacts.kick} title={t.contacts.title} text={t.contacts.text} center light />
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
              <Button variant="wa" href={waLink(t.cartUI.hi)} external><Icon.wa />{t.contacts.wa}</Button>
              {CAFE.instagram && <Button variant="light" href={`https://instagram.com/${CAFE.instagram}`} external><Icon.ig />{t.contacts.ig}</Button>}
              <Button variant="light" href={`https://t.me/share/url?url=${share}`} external><Icon.tg className="text-[#229ED9]" />{t.contacts.tg}</Button>
              <Button variant="light" onClick={copy}>{copied ? <Icon.check className="text-sage-600" /> : <Icon.link />}<span aria-live="polite">{copied ? t.contacts.copied : t.contacts.copy}</span></Button>
            </div>
          </div>
        </Reveal>
      </Wrap>
    </section>
  );
}

export function Footer({ go }: { go: Go }) {
  const { t } = useStore();
  const links: [string, string][] = [['about', t.nav.about], ['menu', t.nav.menu], ['gallery', t.nav.gallery], ['visit', t.nav.visit]];
  return (
    <footer className="border-t border-espresso-900/10 py-12">
      <Wrap className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div><Logo /><p className="mt-3 max-w-sm text-sm leading-relaxed text-espresso-700/60">{t.footer}</p></div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-espresso-800/80">
          {links.map(([id, l]) => <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); go(id); }} className="hover:text-espresso-900">{l}</a>)}
        </nav>
      </Wrap>
    </footer>
  );
}
