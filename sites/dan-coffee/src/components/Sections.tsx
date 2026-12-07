import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CAFE, CATS, DESSERTS, GALLERY, IMG, MENU, POPULAR, byId, type CatId } from '../data';
import { useStore } from '../store';
import { MenuRow, ProductCard } from './ProductCard';
import { Button, Icon, Reveal, SectionHead } from './ui';
import { Logo, type Go } from './Header';

gsap.registerPlugin(ScrollTrigger);
const Wrap = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => <div className={`mx-auto max-w-7xl px-6 sm:px-10 ${className}`}>{children}</div>;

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

/** The big statement: each word lights up from dim to bright as you scroll through it */
function ScrollWords({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null); const reduce = useReducedMotion();
  useLayoutEffect(() => {
    if (reduce || !ref.current) return;
    const ctx = gsap.context(() => { gsap.fromTo('.w', { opacity: .14 }, { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom 45%', scrub: true } }); }, ref);
    return () => ctx.revert();
  }, [reduce, text]);
  return <p ref={ref} className="font-display text-[2rem] font-medium leading-[1.18] text-bone-50 sm:text-5xl lg:text-[3.6rem]">{text.split(' ').map((w, i) => <span key={i} className="w">{w} </span>)}</p>;
}

export function About() {
  const { t } = useStore();
  const ref = useRef<HTMLElement>(null); useParallax(ref);
  const icons = [Icon.bean, Icon.oven, Icon.clock];
  return (
    <section ref={ref} id="about" className="scroll-mt-20 py-28 sm:py-40">
      <Wrap>
        <p className="kicker mb-10"><span className="h-px w-10 bg-gold-500" aria-hidden />{t.about.kick}</p>
        <h2 className="sr-only">{t.about.title}</h2>
        <ScrollWords text={`${t.about.title}. ${t.about.text}`} />
        <div className="mt-20 grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
          <div className="relative h-[440px] sm:h-[560px]">
            <div className="absolute left-0 top-0 h-[85%] w-[78%] overflow-hidden rounded-[32px]"><img data-speed="8" src={IMG('room')} alt="" loading="lazy" className="h-[120%] w-full object-cover" /><div className="absolute inset-0 bg-ink-950/25" /></div>
            <div className="absolute bottom-0 right-0 h-[55%] w-[46%] overflow-hidden rounded-[32px] border border-gold-400/30 shadow-soft"><img data-speed="14" src={IMG('pour')} alt="" loading="lazy" className="h-[125%] w-full object-cover" /></div>
          </div>
          <ul className="space-y-3">
            {t.about.p.map(([h, d], i) => { const I = icons[i]; return (
              <Reveal as="li" key={h} delay={i * .1} className="group flex items-center gap-5 border-b border-bone-50/10 py-6">
                <span className="font-display text-4xl italic text-gold-500/70">0{i + 1}</span>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold-400/30 text-gold-300 transition-colors duration-500 group-hover:bg-gold-400/10"><I /></span>
                <div><p className="text-lg font-semibold text-bone-50">{h}</p><p className="mt-1 text-sm leading-relaxed text-bone-300">{d}</p></div>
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
    <section id="popular" className="relative scroll-mt-20 overflow-hidden bg-ink-900 py-28 sm:py-36">
      <div className="pointer-events-none absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-gold-500/10 blur-[120px]" aria-hidden />
      <Wrap>
        <SectionHead kick={t.popular.kick} title={t.popular.title} />
        <div className="-mx-6 mt-16 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4 [scrollbar-width:none]">
          {POPULAR.map((id, i) => <Reveal key={id} delay={i * .1} className={`w-[80%] shrink-0 snap-start sm:w-auto ${i % 2 ? 'lg:mt-16' : ''}`}><ProductCard item={byId(id)} /></Reveal>)}
        </div>
      </Wrap>
    </section>
  );
}

export function CatTabs({ cat, setCat }: { cat: CatId; setCat: (c: CatId) => void; sticky?: boolean }) {
  const { t } = useStore();
  return (
    <div role="tablist" aria-label={t.menu.kick} className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:px-0 [scrollbar-width:none]">
      {CATS.map(c => (
        <button key={c} role="tab" type="button" aria-selected={cat === c} onClick={() => setCat(c)}
          className={`min-h-[46px] shrink-0 rounded-full px-5 text-[12px] font-bold uppercase tracking-[.14em] transition-all duration-300 ease-out active:scale-95 ${cat === c ? 'bg-gold-400 text-ink-950' : 'border border-bone-50/15 text-bone-200 hover:border-gold-400/50 hover:text-gold-300'}`}>
          {t.menu.cats[c]}
        </button>
      ))}
    </div>
  );
}

export function MenuGrid({ cat, limit }: { cat: CatId; limit?: number }) {
  const items = MENU[cat].slice(0, limit);
  return (
    <div className="grid gap-x-16 lg:grid-cols-2">
      <AnimatePresence mode="popLayout" initial={false}>
        {items.map((it, i) => (
          <motion.div key={cat + it.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: i * .05, duration: .5, ease: [0.22, 1, 0.36, 1] } }} exit={{ opacity: 0, transition: { duration: .15 } }}>
            <MenuRow item={it} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export function MenuSection({ go }: { go: Go }) {
  const { t } = useStore();
  const [cat, setCat] = useState<CatId>('coffee');
  return (
    <section id="menu" className="scroll-mt-20 py-28 sm:py-36">
      <Wrap>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHead kick={t.menu.kick} title={t.menu.title} text={t.menu.sub} />
          <Button variant="ghost" onClick={() => go('menu-page')} className="self-start lg:self-auto">{t.menu.all}<Icon.arrow className="transition-transform duration-300 group-hover:translate-x-1" /></Button>
        </div>
        <div className="mb-6 mt-14"><CatTabs cat={cat} setCat={setCat} /></div>
        <MenuGrid cat={cat} limit={6} />
        {CAFE.demo && <p className="mt-10 text-center text-xs uppercase tracking-[.2em] text-bone-400">{t.menu.note}</p>}
      </Wrap>
    </section>
  );
}

export function Desserts() {
  const { t, lang } = useStore();
  const ref = useRef<HTMLElement>(null); useParallax(ref);
  const [a, ...rest] = DESSERTS.map(byId);
  return (
    <section ref={ref} id="desserts" className="relative scroll-mt-20 overflow-hidden py-28 sm:py-36">
      <div className="absolute inset-0 overflow-hidden"><img data-speed="10" src={IMG(a.img)} alt="" loading="lazy" className="h-[125%] w-full object-cover opacity-30 blur-[2px]" /><div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-950/70 to-ink-950" /></div>
      <Wrap className="relative">
        <SectionHead kick={t.desserts.kick} title={t.desserts.title} text={t.desserts.text} center />
        <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {rest.map((it, i) => (
            <Reveal key={it.id} delay={i * .08} className={`group relative overflow-hidden rounded-[28px] border border-gold-400/15 ${i % 2 ? 'mt-10' : ''}`}>
              <div className="aspect-[3/4] overflow-hidden"><img src={IMG(it.img)} alt={it[lang][0]} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110" /></div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5"><p className="font-display text-xl font-medium leading-tight text-bone-50 sm:text-2xl">{it[lang][0]}</p><p className="mt-1 text-sm text-gold-300">{(it.p[0]).toLocaleString('ru-RU')} ₸</p></div>
            </Reveal>
          ))}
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
    <section ref={ref} id="gallery" className="scroll-mt-20 bg-ink-900 py-28 sm:py-36">
      <Wrap>
        <SectionHead kick={t.gallery.kick} title={t.gallery.title} center />
        <div className="mt-16 grid auto-rows-[240px] grid-cols-1 gap-4 sm:auto-rows-[210px] sm:grid-cols-4 lg:auto-rows-[260px]">
          {GALLERY.map((g, i) => (
            <Reveal key={g.img} delay={(i % 3) * .08} className={span[i]}>
              <motion.button type="button" layoutId={`g-${g.img}`} onClick={() => setOpen(i)} aria-label={`${t.gallery.open}: ${g[lang]}`} className="group relative block h-full w-full overflow-hidden rounded-[28px]">
                <img data-speed="5" src={IMG(g.img)} alt={g[lang]} loading="lazy" className="h-[112%] w-full object-cover brightness-[.8] transition-all duration-[1.2s] ease-out group-hover:scale-105 group-hover:brightness-100" />
                <span className="absolute inset-0 rounded-[28px] ring-1 ring-inset ring-gold-400/0 transition-all duration-500 group-hover:ring-gold-400/50" aria-hidden />
                <span className="absolute bottom-5 left-5 translate-y-2 text-sm font-semibold uppercase tracking-[.16em] text-bone-50 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">{g[lang]}</span>
              </motion.button>
            </Reveal>
          ))}
        </div>
      </Wrap>
      <AnimatePresence>
        {open !== null && (
          <motion.div className="fixed inset-0 z-[60] grid place-items-center bg-ink-950/90 p-5 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={GALLERY[open][lang]}>
            <motion.img layoutId={`g-${GALLERY[open].img}`} src={IMG(GALLERY[open].img)} alt={GALLERY[open][lang]} className="max-h-[82vh] w-auto max-w-full rounded-[28px] object-contain shadow-soft" />
            <button type="button" aria-label={t.gallery.close} className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full border border-gold-400/40 text-bone-50"><Icon.close /></button>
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
  const Card = ({ icon, h, v }: { icon: JSX.Element; h: string; v: string }) => <Reveal className="flex gap-4 border-b border-bone-50/10 py-5">{icon}<div><p className="text-[11px] font-semibold uppercase tracking-[.2em] text-gold-400">{h}</p><p className="mt-1 text-bone-50">{v}</p></div></Reveal>;
  return (
    <section id="visit" className="scroll-mt-20 py-28 sm:py-36">
      <Wrap className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHead kick={t.visit.kick} title={t.visit.title} />
          <div className="mt-10">
            {CAFE.address && <Card icon={<Icon.pin className="mt-0.5 shrink-0 text-gold-300" />} h={t.visit.addr} v={CAFE.address[lang]} />}
            {CAFE.hours && <Card icon={<Icon.clock className="mt-0.5 shrink-0 text-gold-300" />} h={t.visit.hours} v={CAFE.hours[lang]} />}
            {CAFE.demo && <Reveal className="flex gap-4 rounded-3xl border border-dashed border-gold-400/40 bg-ink-900/60 p-5"><Icon.pin className="mt-0.5 shrink-0 text-gold-300" /><p className="text-sm leading-relaxed text-bone-200">{t.visit.demoNote}</p></Reveal>}
          </div>
          <Button variant="ghost" href={mapLink} external className="mt-8">{t.visit.openMap}<Icon.arrow /></Button>
        </div>
        <Reveal className="relative overflow-hidden rounded-[32px] border border-gold-400/20 shadow-soft">
          <iframe title={t.visit.map} src={mapSrc} loading="lazy" className="block h-[380px] w-full [filter:invert(.92)_hue-rotate(180deg)_sepia(.35)_saturate(.7)_brightness(.85)] sm:h-[500px]" />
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
    <section id="contacts" className="pb-28 sm:pb-36">
      <Wrap>
        <Reveal className="relative overflow-hidden rounded-[40px] border border-gold-400/25 px-6 py-20 text-center sm:px-14 sm:py-28">
          <img src={IMG('two')} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_100%,rgba(209,170,106,.28),rgba(11,9,7,.85))]" aria-hidden />
          <div className="relative">
            <SectionHead kick={t.contacts.kick} title={t.contacts.title} text={t.contacts.text} center />
            <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
              <Button variant="wa" href={waLink(t.cartUI.hi)} external><Icon.wa />{t.contacts.wa}</Button>
              {CAFE.instagram && <Button variant="ghost" href={`https://instagram.com/${CAFE.instagram}`} external><Icon.ig />{t.contacts.ig}</Button>}
              <Button variant="ghost" href={`https://t.me/share/url?url=${share}`} external><Icon.tg className="text-[#3fb0e8]" />{t.contacts.tg}</Button>
              <Button variant="ghost" onClick={copy}>{copied ? <Icon.check className="text-sage-500" /> : <Icon.link />}<span aria-live="polite">{copied ? t.contacts.copied : t.contacts.copy}</span></Button>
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
    <footer className="border-t border-gold-400/15 py-14">
      <Wrap className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div><Logo /><p className="mt-4 max-w-sm text-sm leading-relaxed text-bone-400">{t.footer}</p></div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-2 text-[12px] font-semibold uppercase tracking-[.16em] text-bone-300">
          {links.map(([id, l]) => <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); go(id); }} className="hover:text-gold-300">{l}</a>)}
        </nav>
      </Wrap>
    </footer>
  );
}
