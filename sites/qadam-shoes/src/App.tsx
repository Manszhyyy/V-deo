import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { CHART, COLORS, IMG, MODEL, SHOP, SIZES, byId, fmt, type Color, type Lang } from './data';
import { useStore } from './store';
import { Button, Icon } from './components/ui';

gsap.registerPlugin(ScrollTrigger);
const ease = [0.22, 1, 0.36, 1] as const;
const vars = (c: Color) => ({ '--bg': c.bg, '--ink': c.ink, '--line': c.dark ? 'rgba(255,255,255,.28)' : 'rgba(0,0,0,.22)', background: c.bg, color: c.ink }) as CSSProperties;
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
const Wrap = ({ children, className = '' }: { children: ReactNode; className?: string }) => <div className={`mx-auto w-full max-w-7xl px-6 sm:px-10 ${className}`}>{children}</div>;
const Up = ({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) =>
  <motion.div className={className} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: .8, delay, ease }}>{children}</motion.div>;

/** Scroll-scrubbed motion inside a section: [data-rot] spins, [data-x] slides, [data-y] drifts */
function useScrub(ref: React.RefObject<HTMLElement>) {
  const reduce = useReducedMotion();
  useLayoutEffect(() => {
    if (reduce || !ref.current) return;
    const ctx = gsap.context(() => {
      const st = { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true };
      gsap.utils.toArray<HTMLElement>('[data-rot]').forEach(el => { const r = +el.dataset.rot!; gsap.fromTo(el, { rotate: -r, yPercent: 12, scale: .9 }, { rotate: r * .5, yPercent: -12, scale: 1.04, ease: 'none', scrollTrigger: st }); });
      gsap.utils.toArray<HTMLElement>('[data-x]').forEach(el => { const x = +el.dataset.x!; gsap.fromTo(el, { xPercent: x }, { xPercent: -x, ease: 'none', scrollTrigger: st }); });
    }, ref);
    return () => ctx.revert();
  }, [reduce, ref]);
}

// ---------------------------------------------------------------- header
function Lang() {
  const { lang, setLang, t } = useStore();
  return (
    <div role="group" aria-label={t.langLabel} className="flex rounded-full bg-ink/5 p-1 text-[11px] font-bold">
      {(['ru', 'kk'] as Lang[]).map(l => <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)} className={`min-h-[34px] min-w-[42px] rounded-full px-2.5 transition-colors duration-300 ${lang === l ? 'bg-ink text-paper' : 'text-ink/70 hover:text-ink'}`}>{l === 'ru' ? 'RU' : 'KZ'}</button>)}
    </div>
  );
}
function Header() {
  const { t, count, setCartOpen } = useStore();
  const [open, setOpen] = useState(false);
  const links: [string, string][] = [['colors', t.nav.colors], ['lineup', t.nav.lineup], ['sizes', t.nav.sizes], ['order', t.nav.order]];
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);
  const nav = (id: string) => { setOpen(false); setTimeout(() => go(id), 50); };
  return (
    <>
      <motion.header className="fixed inset-x-3 top-3 z-40 sm:inset-x-6" initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .3, duration: .8, ease }}>
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 rounded-full bg-white/70 pl-6 pr-2 shadow-[0_10px_30px_-15px_rgba(0,0,0,.35)] ring-1 ring-black/5 backdrop-blur-xl">
          <a href="#top" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="font-display text-xl font-black tracking-tight text-ink">QADAM</a>
          <nav aria-label="Main" className="ml-6 hidden gap-1 md:flex">{links.map(([id, l]) => <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); go(id); }} className="rounded-full px-3.5 py-2 text-sm font-semibold text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink">{l}</a>)}</nav>
          <div className="ml-auto flex items-center gap-2">
            <div className="hidden sm:block"><Lang /></div>
            <button type="button" onClick={() => setCartOpen(true)} aria-label={`${t.cart}: ${count}`} className="relative grid h-12 w-12 place-items-center rounded-full bg-ink text-paper transition-transform hover:scale-105">
              <Icon.bag />{count > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-[#ff4d2e] px-1 text-[11px] font-bold text-white">{count}</span>}
            </button>
            <button type="button" onClick={() => setOpen(true)} aria-label={t.openMenu} aria-expanded={open} className="grid h-12 w-12 place-items-center rounded-full bg-ink/5 md:hidden"><Icon.menu /></button>
          </div>
        </div>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal="true" aria-label={t.openMenu} className="fixed inset-0 z-50 flex flex-col bg-ink text-paper md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .3 }}>
            <div className="flex h-20 items-center px-6"><span className="font-display text-xl font-black">QADAM</span><button type="button" onClick={() => setOpen(false)} aria-label={t.closeMenu} className="ml-auto grid h-12 w-12 place-items-center rounded-full bg-white/10"><Icon.close /></button></div>
            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-2 px-6">
              {links.map(([id, l], i) => <motion.a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); nav(id); }} className="font-display text-4xl font-black uppercase" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .1 + i * .06, duration: .5, ease }}>{l}</motion.a>)}
            </nav>
            <div className="flex items-center justify-between px-6 pb-10"><div className="rounded-full bg-paper"><Lang /></div><span className="text-xs uppercase tracking-[.3em] text-paper/50">Астана</span></div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ---------------------------------------------------------------- hero: the giant word behind, the shoe drops in and keeps floating
function Hero() {
  const { t, waLink } = useStore();
  const ref = useRef<HTMLElement>(null); useScrub(ref);
  const c = COLORS[0];
  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden" style={vars(c)}>
      <div className="pointer-events-none absolute inset-x-0 top-[24%] flex justify-center sm:top-[16%]" aria-hidden>
        <div data-x="4" className="flex font-display font-black leading-[.8] tracking-[-.06em]" style={{ color: c.giant, fontSize: 'clamp(6.5rem, 27vw, 26rem)' }}>
          {'QADAM'.split('').map((ch, i) => <motion.span key={i} initial={{ y: '60%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .15 + i * .07, duration: 1.1, ease }}>{ch}</motion.span>)}
        </div>
      </div>
      <motion.div className="pointer-events-none relative z-10 mx-auto mt-[16svh] w-[min(94vw,880px)] sm:mt-[8svh]" initial={{ y: '-60vh', rotate: -40 }} animate={{ y: 0, rotate: -10 }} transition={{ delay: .5, duration: 1.4, ease: [0.16, 1.2, 0.3, 1] }}>
        <div data-rot="10"><img src={IMG(c.img)} alt={`${MODEL} ${c.name}`} className="shoe w-full motion-safe:animate-[float_5s_ease-in-out_infinite]" fetchPriority="high" /></div>
      </motion.div>
      <Wrap className="relative z-10 mt-auto pb-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <motion.p className="mb-4 text-xs font-bold uppercase tracking-[.3em] opacity-70" initial={{ opacity: 0 }} animate={{ opacity: .7 }} transition={{ delay: 1 }}>{t.hero.kick}</motion.p>
            <h1 className="font-display text-[2.6rem] font-black uppercase leading-[.95] tracking-[-.03em] sm:text-6xl">
              {[t.hero.l1, t.hero.l2].map((l, i) => <span key={l} className="block overflow-hidden"><motion.span className="block" initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ delay: 1 + i * .12, duration: 1, ease }}>{l}</motion.span></span>)}
            </h1>
          </div>
          <motion.div className="max-w-md" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: .9, ease }}>
            <p className="text-base leading-relaxed opacity-80">{t.hero.lead}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button onClick={() => go('colors')}>{t.hero.cta1}<Icon.arrow className="transition-transform group-hover:translate-x-1" /></Button>
              <Button variant="ghost" href={waLink(t.cartUI.hi)} external><Icon.wa />{t.hero.cta2}</Button>
            </div>
          </motion.div>
        </div>
      </Wrap>
    </section>
  );
}

function Feats() {
  const { t } = useStore();
  const row = [...t.feats, ...t.feats, ...t.feats];
  return (
    <div className="overflow-hidden border-y border-black/10 bg-ink py-6 text-paper" aria-label={t.feats.map(f => f[0]).join(', ')}>
      <div className="flex w-max motion-safe:animate-[marquee_40s_linear_infinite]" aria-hidden>
        {[0, 1].map(k => <div key={k} className="flex shrink-0 items-center">{row.map(([h, d], i) => (
          <span key={i} className="flex items-center gap-4 px-8"><span className="font-display text-xl font-black uppercase">{h}</span><span className="text-sm text-paper/60">{d}</span><span className="ml-6 h-2 w-2 rounded-full bg-[#ff4d2e]" /></span>))}</div>)}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- one colourway = one full-screen scene: background, giant name, the shoe, a glass product card
function ProductCard({ c, i }: { c: Color; i: number }) {
  const { t, lang, add, cart } = useStore();
  const [size, setSize] = useState<number | null>(null);
  const [warn, setWarn] = useState(false);
  const inCart = cart.some(l => l.id === c.id);
  const glass = c.dark ? 'bg-white/[.07] ring-white/15' : 'bg-white/45 ring-black/10';
  return (
    <Up className={`rounded-[28px] p-6 ring-1 backdrop-blur-xl sm:p-7 ${glass}`}>
      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[.24em] opacity-70"><span>{MODEL}</span><span>0{i + 1} / 0{COLORS.length}</span></div>
      <h3 className="mt-3 font-display text-4xl font-black tracking-tight">{c.name}</h3>
      <p className="mt-2 text-sm leading-relaxed opacity-80">{c[lang]}</p>
      <p className="mt-5 font-display text-2xl font-bold">{fmt(c.price)}</p>
      <div className="mt-5 flex items-center justify-between text-xs font-semibold opacity-80"><span id={`sz-${c.id}`}>{t.card.size}</span><button type="button" onClick={() => go('sizes')} className="underline underline-offset-4">{t.card.chart}</button></div>
      <div role="radiogroup" aria-labelledby={`sz-${c.id}`} className="mt-2.5 grid grid-cols-5 gap-1.5">
        {SIZES.map(s => <button key={s} type="button" role="radio" aria-checked={size === s} onClick={() => { setSize(s); setWarn(false); }}
          className={`h-11 rounded-xl text-sm font-bold transition-all duration-200 ${size === s ? 'scale-105 bg-[var(--ink)] text-[var(--bg)]' : `${c.dark ? 'bg-white/10 hover:bg-white/20' : 'bg-black/5 hover:bg-black/10'}`}`}>{s}</button>)}
      </div>
      <AnimatePresence>{warn && <motion.p role="alert" className="mt-3 text-sm font-semibold" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>{t.card.pick}</motion.p>}</AnimatePresence>
      <Button className="mt-5 w-full" onClick={() => (size ? add(c.id, size) : setWarn(true))} label={`${t.card.add}: ${MODEL} ${c.name}`}>
        {inCart ? <Icon.check /> : <Icon.bag />}{inCart ? t.card.added : t.card.add}{size ? ` · EU ${size}` : ''}
      </Button>
    </Up>
  );
}
function Colorway({ c, i }: { c: Color; i: number }) {
  const ref = useRef<HTMLElement>(null); useScrub(ref);
  return (
    <section ref={ref} id={`c-${c.id}`} className="relative flex min-h-[100svh] items-center overflow-hidden" style={vars(c)} aria-label={`${MODEL} ${c.name}`}>
      <div className="pointer-events-none absolute inset-x-0 top-[14%] whitespace-nowrap lg:top-1/2 lg:-translate-y-1/2" aria-hidden>
        <div data-x={i % 2 ? -8 : 8} className="text-center font-display font-black leading-none tracking-[-.05em]" style={{ color: c.giant, fontSize: 'clamp(5.5rem, 22vw, 21rem)' }}>{c.name}</div>
      </div>
      <Wrap className="relative grid items-center gap-4 py-28 lg:grid-cols-[1.35fr_.65fr] lg:gap-10">
        <div data-rot={i % 2 ? -12 : 12} className="mx-auto w-[min(100%,760px)]"><img src={IMG(c.img)} alt={`${MODEL} ${c.name}`} loading="lazy" className="shoe w-full" style={{ transform: c.id === 'crimson' || c.id === 'night' ? 'scale(1.35)' : undefined }} /></div>
        <ProductCard c={c} i={i} />
      </Wrap>
    </section>
  );
}

// ---------------------------------------------------------------- the lineup: all four in a row on black
function Lineup() {
  const { t } = useStore();
  return (
    <section id="lineup" className="scroll-mt-24 bg-ink py-28 text-paper sm:py-36">
      <Wrap>
        <Up><p className="text-xs font-bold uppercase tracking-[.3em] text-paper/60">{t.lineup.kick}</p><h2 className="mt-4 max-w-3xl font-display text-4xl font-black uppercase leading-[.95] tracking-[-.03em] sm:text-6xl">{t.lineup.title}</h2></Up>
        <div className="-mx-6 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4 [scrollbar-width:none]">
          {COLORS.map((c, i) => (
            <Up key={c.id} delay={i * .08} className="w-[78%] shrink-0 snap-start sm:w-auto">
              <button type="button" onClick={() => go(`c-${c.id}`)} className="group block w-full overflow-hidden rounded-[28px] text-left" style={vars(c)}>
                <div className="relative aspect-square overflow-hidden"><img src={IMG(c.img)} alt="" loading="lazy" className="shoe h-full w-full object-cover transition-transform duration-700 ease-out group-hover:-rotate-6 group-hover:scale-110" style={{ scale: c.id === 'crimson' || c.id === 'night' ? '1.3' : undefined }} /></div>
                <div className="flex items-end justify-between p-5"><div><p className="font-display text-xl font-black">{c.name}</p><p className="mt-1 text-sm opacity-80">{fmt(c.price)}</p></div><span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--ink)] text-[var(--bg)] transition-transform duration-300 group-hover:translate-x-1" aria-label={t.lineup.look}><Icon.arrow /></span></div>
              </button>
            </Up>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

function Sizes() {
  const { t } = useStore();
  return (
    <section id="sizes" className="scroll-mt-24 py-28 sm:py-36">
      <Wrap className="grid gap-12 lg:grid-cols-2 lg:items-start">
        <Up><p className="text-xs font-bold uppercase tracking-[.3em] text-smoke">{t.sizes.kick}</p><h2 className="mt-4 font-display text-4xl font-black uppercase leading-[.95] tracking-[-.03em] sm:text-6xl">{t.sizes.title}</h2><p className="mt-6 max-w-md text-lg leading-relaxed text-smoke">{t.sizes.text}</p>{SHOP.demo && <p className="mt-6 text-sm text-smoke">{t.sizes.note}</p>}</Up>
        <Up delay={.1} className="overflow-hidden rounded-[28px] bg-white ring-1 ring-black/5">
          <table className="w-full text-left text-sm sm:text-base">
            <thead><tr className="bg-ink text-paper"><th className="px-5 py-4 font-bold">{t.sizes.eu}</th><th className="px-5 py-4 font-bold">{t.sizes.ru}</th><th className="px-5 py-4 font-bold">{t.sizes.cm}</th></tr></thead>
            <tbody>{CHART.map(([eu, r, cm]) => <tr key={eu} className="border-t border-black/5 transition-colors hover:bg-[#fad5a7]/40"><td className="px-5 py-3 font-display font-bold">{eu}</td><td className="px-5 py-3">{r}</td><td className="px-5 py-3">{cm.toLocaleString('ru-RU')}</td></tr>)}</tbody>
          </table>
        </Up>
      </Wrap>
    </section>
  );
}

// ---------------------------------------------------------------- the bag: "ready — just send it"
function Bag() {
  const { t, count, setCartOpen, waLink } = useStore();
  const ref = useRef<HTMLElement>(null); const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);
  useLayoutEffect(() => {
    if (reduce || !ref.current) return;
    const ctx = gsap.context(() => gsap.fromTo('.bag', { rotate: -14, y: -60 }, { rotate: 6, y: 20, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } }), ref);
    return () => ctx.revert();
  }, [reduce]);
  const copy = async () => { try { await navigator.clipboard.writeText(SHOP.url); } catch { /* old browser */ } setCopied(true); setTimeout(() => setCopied(false), 1800); };
  const c = COLORS[3];
  return (
    <section ref={ref} id="order" className="scroll-mt-24 overflow-hidden py-28 sm:py-36" style={vars(c)}>
      <Wrap className="grid items-center gap-14 lg:grid-cols-2">
        <div className="relative mx-auto h-[380px] w-[300px]" aria-hidden>
          <div className="bag absolute inset-0 origin-top">
            <div className="absolute left-1/2 top-0 h-28 w-36 -translate-x-1/2 rounded-t-full border-[10px] border-b-0 border-ink" />
            <div className="absolute inset-x-0 bottom-0 top-16 flex flex-col items-center justify-center rounded-b-[26px] rounded-t-[10px] bg-ink text-paper shadow-soft">
              <span className="font-display text-4xl font-black tracking-tight">QADAM</span><span className="mt-2 text-[10px] uppercase tracking-[.4em] text-paper/60">Астана</span>
              {count > 0 && <span className="absolute -right-4 -top-4 grid h-14 w-14 place-items-center rounded-full bg-[#ff4d2e] font-display text-xl font-black text-white">{count}</span>}
            </div>
          </div>
        </div>
        <Up>
          <p className="text-xs font-bold uppercase tracking-[.3em] opacity-70">{t.bag.kick}</p>
          <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[.95] tracking-[-.03em] sm:text-6xl">{t.bag.title}</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed opacity-80">{t.bag.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button onClick={() => setCartOpen(true)}><Icon.bag />{t.bag.open}</Button>
            <Button variant="wa" href={waLink(t.cartUI.hi)} external><Icon.wa />{t.bag.wa}</Button>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button variant="ghost" href={`https://t.me/share/url?url=${encodeURIComponent(SHOP.url)}`} external><Icon.tg />{t.bag.tg}</Button>
            <Button variant="ghost" onClick={copy}>{copied ? <Icon.check /> : <Icon.link />}<span aria-live="polite">{copied ? t.bag.copied : t.bag.copy}</span></Button>
          </div>
        </Up>
      </Wrap>
    </section>
  );
}

// ---------------------------------------------------------------- cart drawer, floating button, toast
function Cart() {
  const { t, cart, inc, clear, total, count, cartOpen, setCartOpen, waLink } = useStore();
  useEffect(() => { if (!cartOpen) return; document.body.style.overflow = 'hidden'; const k = (e: KeyboardEvent) => e.key === 'Escape' && setCartOpen(false); window.addEventListener('keydown', k); return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k); }; }, [cartOpen, setCartOpen]);
  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div className="fixed inset-0 z-[70]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setCartOpen(false)} aria-hidden />
          <motion.aside role="dialog" aria-modal="true" aria-label={t.cartUI.title} className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-paper" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 320, damping: 36 }}>
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-5"><h2 className="font-display text-2xl font-black uppercase">{t.cartUI.title}</h2><button type="button" onClick={() => setCartOpen(false)} aria-label={t.cartUI.close} className="grid h-11 w-11 place-items-center rounded-full bg-ink/5"><Icon.close /></button></div>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {!cart.length && <p className="py-16 text-center text-smoke">{t.cartUI.empty}</p>}
              <ul className="space-y-3">{cart.map((l, i) => { const c = byId(l.id)!; return (
                <li key={l.id + l.size} className="flex items-center gap-4 rounded-2xl bg-white p-3 ring-1 ring-black/5">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl" style={{ background: c.bg }}><img src={IMG(c.img)} alt="" className="shoe h-full w-full object-cover" /></div>
                  <div className="min-w-0 flex-1"><p className="font-display font-bold">{c.name}</p><p className="text-xs text-smoke">{MODEL} · EU {l.size}</p><p className="text-sm font-semibold">{fmt(c.price * l.q)}</p></div>
                  <div className="flex items-center gap-1.5">
                    <button type="button" onClick={() => inc(i, -1)} aria-label={`${t.cartUI.less}: ${c.name} EU ${l.size}`} className="grid h-9 w-9 place-items-center rounded-full bg-ink/5"><Icon.minus width={16} /></button>
                    <span className="w-6 text-center font-bold tabular-nums">{l.q}</span>
                    <button type="button" onClick={() => inc(i, 1)} aria-label={`${t.cartUI.more}: ${c.name} EU ${l.size}`} className="grid h-9 w-9 place-items-center rounded-full bg-ink/5"><Icon.plus width={16} /></button>
                  </div>
                </li>); })}</ul>
            </div>
            {count > 0 && (
              <div className="space-y-4 border-t border-black/10 px-6 py-5">
                <div className="flex items-baseline justify-between"><span className="text-smoke">{t.cartUI.total}</span><span className="font-display text-2xl font-black">{fmt(total)}</span></div>
                <Button variant="wa" href={waLink()} external className="w-full"><Icon.wa />{t.cartUI.send}</Button>
                <button type="button" onClick={clear} className="w-full py-1 text-sm text-smoke underline-offset-4 hover:underline">{t.cartUI.clear}</button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
function Fab() {
  const { t, count, total, setCartOpen, toast } = useStore();
  return (
    <>
      <AnimatePresence>{count > 0 && (
        <motion.button type="button" onClick={() => setCartOpen(true)} initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
          className="fixed bottom-5 left-1/2 z-30 flex min-h-[56px] -translate-x-1/2 items-center gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-paper shadow-soft sm:left-auto sm:right-6 sm:translate-x-0">
          <Icon.bag /><span className="sr-only">{t.cartUI.title}</span><span className="rounded-full bg-[#ff4d2e] px-3.5 py-2 text-sm font-bold">{fmt(total)}</span>
        </motion.button>)}
      </AnimatePresence>
      <AnimatePresence>{toast && <motion.div role="status" className="fixed left-1/2 top-24 z-[80] flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper shadow-soft" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}><Icon.check width={16} />{toast}</motion.div>}</AnimatePresence>
    </>
  );
}

export default function App() {
  const { t } = useStore();
  useEffect(() => { const h = () => ScrollTrigger.refresh(); window.addEventListener('load', h); return () => window.removeEventListener('load', h); }, []);
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4">{t.skip}</a>
      <Header />
      {SHOP.demo && <div className="fixed bottom-5 left-5 z-20 hidden rounded-full bg-white/80 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-smoke ring-1 ring-black/10 backdrop-blur md:block">{t.demo}</div>}
      <main id="main">
        <Hero /><Feats />
        <div id="colors" className="scroll-mt-0">{COLORS.map((c, i) => <Colorway key={c.id} c={c} i={i} />)}</div>
        <Lineup /><Sizes /><Bag />
      </main>
      <footer className="border-t border-black/10 py-12"><Wrap className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><span className="font-display text-2xl font-black">QADAM</span><p className="max-w-md text-sm text-smoke">{t.footer}</p></Wrap></footer>
      <Cart /><Fab />
    </MotionConfig>
  );
}
