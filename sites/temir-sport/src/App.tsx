import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { HERO, PRODUCTS, SHOP, byId, fmt, type Goal, type Lang, type Product } from './data';
import { JarCarousel, useJarShots } from './Jars';
import { linePrice, useStore } from './store';
import { Button, Icon } from './components/ui';

const ease = [0.22, 1, 0.36, 1] as const;
const RED = '#c8231f', CREAM = '#fff3e2';
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
const Wrap = ({ children, className = '' }: { children: ReactNode; className?: string }) => <div className={`mx-auto w-full max-w-7xl px-5 sm:px-10 ${className}`}>{children}</div>;
const Up = ({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) =>
  <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: .7, delay, ease }}>{children}</motion.div>;
const from = (p: Product) => Math.min(...p.packs.map(x => x[1]));

function LangSw() {
  const { lang, setLang, t } = useStore();
  return <div role="group" aria-label={t.langLabel} className="flex rounded-full bg-black/10 p-1 text-[11px] font-bold">
    {(['ru', 'kk'] as Lang[]).map(l => <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)} className={`min-h-[34px] min-w-[42px] rounded-full px-2.5 transition-colors ${lang === l ? 'bg-ink text-paper' : 'opacity-70 hover:opacity-100'}`}>{l === 'ru' ? 'RU' : 'KZ'}</button>)}
  </div>;
}
function Header() {
  const { t, count, setCartOpen } = useStore();
  return <motion.header className="fixed inset-x-3 top-3 z-40 sm:inset-x-6" initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .2, duration: .7, ease }}>
    <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 rounded-full bg-white/85 pl-6 pr-2 shadow-[0_10px_30px_-15px_rgba(0,0,0,.35)] ring-1 ring-black/5 backdrop-blur-xl">
      <a href="#top" onClick={e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); }} className="font-display text-xl font-black tracking-tight">TEMIR<span style={{ color: RED }}>.</span></a>
      <nav aria-label="Main" className="ml-5 hidden gap-1 md:flex">{([['goals', t.nav.goals], ['catalog', t.nav.catalog], ['order', t.nav.order]] as const).map(([id, l]) =>
        <a key={id} href={`#${id}`} onClick={e => { e.preventDefault(); go(id); }} className="rounded-full px-3.5 py-2 text-sm font-semibold text-ink/70 hover:bg-black/5 hover:text-ink">{l}</a>)}</nav>
      <div className="ml-auto flex items-center gap-2"><LangSw />
        <button type="button" onClick={() => setCartOpen(true)} aria-label={`${t.cart}: ${count}`} className="relative grid h-12 w-12 place-items-center rounded-full bg-ink text-paper transition-transform hover:scale-105"><Icon.bag />
          {count > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px] font-bold text-white" style={{ background: RED }}>{count}</span>}</button></div>
    </div>
  </motion.header>;
}

// ---------------------------------------------------------------- hero: a red stage, a slowly turning ring of words, the jars orbiting in 3D
function Ring({ text }: { text: string }) {
  return <svg viewBox="0 0 1000 1000" className="absolute left-1/2 top-[46%] h-[150vw] max-h-[1150px] w-[150vw] max-w-[1150px] -translate-x-1/2 -translate-y-1/2 motion-safe:animate-[spin_60s_linear_infinite]" aria-hidden>
    <defs><path id="ring" d="M500,500 m-380,0 a380,380 0 1,1 760,0 a380,380 0 1,1 -760,0" /></defs>
    <text fill="rgba(255,243,226,.32)" style={{ font: '900 76px "Unbounded Variable", system-ui', letterSpacing: '6px' }}><textPath href="#ring">{text.repeat(3)}</textPath></text>
  </svg>;
}
function Hero({ onPick }: { onPick: (p: Product) => void }) {
  const { t, lang } = useStore();
  const [act, setAct] = useState(0), [nav, setNav] = useState({ n: 0, d: 0 });
  const onActive = useCallback((i: number) => setAct(i), []);
  const p = byId(HERO[act])!;
  return <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden text-[var(--ink)]" style={{ background: `radial-gradient(120% 80% at 50% 40%, #e0332c 0%, ${RED} 55%, #8f1414 100%)`, '--ink': CREAM, '--bg': RED, '--line': 'rgba(255,243,226,.35)' } as CSSProperties}>
    <Ring text={t.ring} />
    <Wrap className="relative z-10 pt-28 text-center sm:pt-32">
      <motion.p className="text-xs font-bold uppercase tracking-[.3em] opacity-80" initial={{ opacity: 0 }} animate={{ opacity: .8 }} transition={{ delay: .4 }}>{t.hero.kick}</motion.p>
      <h1 className="mt-3 font-display text-[2.4rem] font-black uppercase leading-[.95] tracking-[-.03em] sm:text-7xl">{t.hero.title.split(' ').map((w, i) => <span key={i} className="inline-block overflow-hidden"><motion.span className="inline-block" initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ delay: .3 + i * .1, duration: .9, ease }}>{w}&nbsp;</motion.span></span>)}</h1>
    </Wrap>
    <div className="relative z-0 mx-auto -mt-4 h-[52svh] w-full max-w-5xl sm:h-[56svh]"><JarCarousel ids={HERO} lang={lang} onActive={onActive} go={nav} /></div>
    <Wrap className="relative z-10 pb-10">
      <div className="mx-auto flex max-w-xl items-center gap-3 rounded-[28px] bg-black/20 p-3 pl-6 ring-1 ring-white/15 backdrop-blur-md">
        <button type="button" onClick={() => setNav(v => ({ n: v.n + 1, d: -1 }))} aria-label={t.hero.prev} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/15 hover:bg-white/25"><Icon.back /></button>
        <AnimatePresence mode="wait"><motion.div key={p.id} className="min-w-0 flex-1 text-left" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .3 }}>
          <p className="truncate font-display text-xl font-black">{p.name}</p><p className="truncate text-sm opacity-80">{p.sub[lang]} · {t.catalog.from} {fmt(from(p))}</p></motion.div></AnimatePresence>
        <button type="button" onClick={() => setNav(v => ({ n: v.n + 1, d: 1 }))} aria-label={t.hero.next} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/15 hover:bg-white/25"><Icon.arrow /></button>
        <button type="button" onClick={() => onPick(p)} className="h-12 shrink-0 rounded-full bg-[var(--ink)] px-5 text-sm font-bold text-[var(--bg)] transition-transform hover:scale-105">{t.hero.pick}</button>
      </div>
      <p className="mt-3 text-center text-[11px] font-semibold uppercase tracking-[.2em] opacity-60">{t.hero.drag}</p>
    </Wrap>
  </section>;
}

function Strip() {
  const { t } = useStore(); const row = [...t.why, ...t.why, ...t.why];
  return <div className="overflow-hidden bg-ink py-5 text-paper" aria-label={t.why.map(w => w[0]).join(', ')}>
    <div className="flex w-max motion-safe:animate-[marquee_36s_linear_infinite]" aria-hidden>{[0, 1].map(k => <div key={k} className="flex shrink-0 items-center">{row.map(([h, d], i) =>
      <span key={i} className="flex items-center gap-4 px-8"><span className="font-display text-lg font-black uppercase">{h}</span><span className="text-sm text-paper/60">{d}</span><span className="ml-6 h-2 w-2 rounded-full" style={{ background: RED }} /></span>)}</div>)}</div>
  </div>;
}

// ---------------------------------------------------------------- goals + catalogue in one: pick a goal, the grid filters
function Catalog({ shots, onPick }: { shots: Record<string, string>; onPick: (p: Product) => void }) {
  const { t, lang } = useStore(); const [goal, setGoal] = useState<'all' | Goal>('all');
  const list = useMemo(() => PRODUCTS.filter(p => goal === 'all' || p.goals.includes(goal)), [goal]);
  const tabs: ['all' | Goal, string, string][] = [['all', t.goals.all, '✦'], ['mass', t.goals.mass, '💪'], ['dry', t.goals.dry, '🔥'], ['power', t.goals.power, '⚡'], ['health', t.goals.health, '❤️']];
  return <section id="goals" className="scroll-mt-24 py-24 sm:py-32">
    <Wrap>
      <Up><p className="text-xs font-bold uppercase tracking-[.3em] text-smoke">{t.goals.kick}</p><h2 className="mt-3 font-display text-4xl font-black uppercase leading-[.95] tracking-[-.03em] sm:text-6xl">{t.goals.title}</h2></Up>
      <div role="tablist" aria-label={t.goals.title} className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0 [scrollbar-width:none]">
        {tabs.map(([id, l, e]) => <button key={id} role="tab" type="button" aria-selected={goal === id} onClick={() => setGoal(id)} className={`flex min-h-[48px] shrink-0 items-center gap-2 rounded-full px-5 text-sm font-bold transition-colors ${goal === id ? 'text-white' : 'bg-black/5 hover:bg-black/10'}`} style={goal === id ? { background: RED } : undefined}><span aria-hidden>{e}</span>{l}</button>)}
      </div>
      <motion.div id="catalog" layout className="mt-8 grid scroll-mt-28 grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>{list.map((p, i) => (
          <motion.button type="button" key={p.id} layout onClick={() => onPick(p)} initial={{ opacity: 0, y: 24, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: Math.min(i, 8) * .04, duration: .45, ease } }} exit={{ opacity: 0, scale: .95, transition: { duration: .2 } }}
            className="group flex flex-col overflow-hidden rounded-[24px] bg-white text-left ring-1 ring-black/5 transition-shadow duration-500 hover:shadow-soft">
            <div className="relative aspect-[4/5] overflow-hidden" style={{ background: `radial-gradient(80% 70% at 50% 60%, ${p.color}33, ${p.color}10 70%)` }}>
              {shots[p.id] ? <img src={shots[p.id]} alt={p.name} className="absolute inset-0 h-full w-full object-contain p-2 transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:rotate-[-4deg] group-hover:scale-105" />
                : <div className="absolute inset-[22%] animate-pulse rounded-[30%]" style={{ background: p.color }} />}
            </div>
            <div className="flex flex-1 flex-col p-4"><p className="font-display text-sm font-black sm:text-lg">{p.name}</p><p className="mt-0.5 text-xs text-smoke sm:text-sm">{p.sub[lang]}</p>
              <div className="mt-auto flex items-center justify-between pt-3"><span className="text-sm font-bold sm:text-base">{t.catalog.from} {fmt(from(p))}</span><span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-paper transition-transform group-hover:scale-110"><Icon.plus /></span></div></div>
          </motion.button>))}</AnimatePresence>
      </motion.div>
    </Wrap>
  </section>;
}

// ---------------------------------------------------------------- the product sheet: flavour + pack, then into the cart
function Sheet({ p, shot, onClose }: { p: Product; shot?: string; onClose: () => void }) {
  const { t, lang, add } = useStore(); const [f, setF] = useState(0), [k, setK] = useState(0), [done, setDone] = useState(false);
  useEffect(() => { const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); addEventListener('keydown', h); document.body.style.overflow = 'hidden'; return () => { removeEventListener('keydown', h); document.body.style.overflow = ''; }; }, [onClose]);
  return <motion.div className="fixed inset-0 z-[75] flex items-end justify-center sm:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} aria-hidden />
    <motion.div role="dialog" aria-modal="true" aria-label={p.name} className="relative max-h-[92svh] w-full max-w-lg overflow-y-auto rounded-t-[30px] bg-paper sm:rounded-[30px]" initial={{ y: 80 }} animate={{ y: 0 }} exit={{ y: 80 }} transition={{ type: 'spring', stiffness: 300, damping: 32 }}>
      <div className="relative h-64" style={{ background: `radial-gradient(80% 80% at 50% 60%, ${p.color}55, ${p.color}18)` }}>
        {shot && <motion.img src={shot} alt="" className="absolute inset-0 h-full w-full object-contain p-3" initial={{ y: 30, rotate: 8, opacity: 0 }} animate={{ y: 0, rotate: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 160, damping: 14 }} />}
        <button type="button" onClick={onClose} aria-label={t.catalog.close} className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/80"><Icon.close /></button>
      </div>
      <div className="p-6">
        <h3 className="font-display text-3xl font-black">{p.name}</h3><p className="text-sm text-smoke">{p.sub[lang]}</p><p className="mt-3 leading-relaxed">{p[lang]}</p>
        {p.flavors.length > 1 && <><p className="mt-5 text-sm font-semibold text-smoke">{t.catalog.flavor}</p><div className="mt-2 flex flex-wrap gap-2">{p.flavors.map((x, i) => <button key={i} type="button" aria-pressed={f === i} onClick={() => setF(i)} className={`min-h-[44px] rounded-full px-4 text-sm font-bold ring-1 transition-colors ${f === i ? 'bg-ink text-paper ring-ink' : 'bg-white ring-black/10'}`}>{x[lang]}</button>)}</div></>}
        <p className="mt-5 text-sm font-semibold text-smoke">{t.catalog.pack}</p>
        <div className="mt-2 grid grid-cols-2 gap-2">{p.packs.map(([l, pr], i) => <button key={i} type="button" aria-pressed={k === i} onClick={() => setK(i)} className={`rounded-2xl p-3 text-left ring-1 transition-colors ${k === i ? 'bg-ink text-paper ring-ink' : 'bg-white ring-black/10'}`}><span className="block font-bold">{l}</span><span className="text-sm opacity-80">{fmt(pr)}</span></button>)}</div>
        <button type="button" onClick={() => { add(p.id, f, k); setDone(true); setTimeout(onClose, 650); }} className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-full font-bold text-white transition-transform active:scale-95" style={{ background: RED }}>
          {done ? <><Icon.check />{t.catalog.added}</> : <><Icon.bag />{t.catalog.add} · {fmt(p.packs[k][1])}</>}</button>
      </div>
    </motion.div>
  </motion.div>;
}

function Order() {
  const { t, waLink, count, setCartOpen } = useStore();
  return <section id="order" className="scroll-mt-24 py-24 text-[var(--ink)] sm:py-32" style={{ background: RED, '--ink': CREAM, '--bg': RED, '--line': 'rgba(255,243,226,.35)' } as CSSProperties}>
    <Wrap>
      <Up><p className="text-xs font-bold uppercase tracking-[.3em] opacity-70">{t.order.kick}</p><h2 className="mt-3 font-display text-4xl font-black uppercase leading-[.95] tracking-[-.03em] sm:text-6xl">{t.order.title}</h2></Up>
      <div className="mt-10 grid gap-4 md:grid-cols-3">{t.order.steps.map(([h, d], i) => <Up key={h} delay={i * .08} className="rounded-[26px] bg-black/15 p-6 ring-1 ring-white/10"><span className="font-display text-5xl font-black opacity-40">0{i + 1}</span><p className="mt-3 font-display text-2xl font-black">{h}</p><p className="mt-1 opacity-80">{d}</p></Up>)}</div>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">{count > 0 ? <Button variant="wa" href={waLink()} external><Icon.wa />{t.cartUI.send}</Button> : <Button onClick={() => go('goals')}>{t.nav.catalog}<Icon.arrow /></Button>}
        {count > 0 && <Button variant="ghost" onClick={() => setCartOpen(true)}><Icon.bag />{t.cart}</Button>}</div>
    </Wrap>
  </section>;
}

function Cart({ shots }: { shots: Record<string, string> }) {
  const { t, lang, cart, inc, clear, total, count, cartOpen, setCartOpen, waLink } = useStore();
  useEffect(() => { if (!cartOpen) return; document.body.style.overflow = 'hidden'; const k = (e: KeyboardEvent) => e.key === 'Escape' && setCartOpen(false); addEventListener('keydown', k); return () => { document.body.style.overflow = ''; removeEventListener('keydown', k); }; }, [cartOpen, setCartOpen]);
  return <AnimatePresence>{cartOpen && <motion.div className="fixed inset-0 z-[70]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setCartOpen(false)} aria-hidden />
    <motion.aside role="dialog" aria-modal="true" aria-label={t.cartUI.title} className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-paper" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 320, damping: 36 }}>
      <div className="flex items-center justify-between border-b border-black/10 px-6 py-5"><h2 className="font-display text-2xl font-black uppercase">{t.cartUI.title}</h2><button type="button" onClick={() => setCartOpen(false)} aria-label={t.catalog.close} className="grid h-11 w-11 place-items-center rounded-full bg-black/5"><Icon.close /></button></div>
      <div className="flex-1 overflow-y-auto px-6 py-4">{!cart.length && <p className="py-16 text-center text-smoke">{t.cartUI.empty}</p>}
        <ul className="space-y-3">{cart.map((l, i) => { const p = byId(l.id)!; return <li key={l.id + l.f + l.p} className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-black/5">
          <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-xl" style={{ background: p.color + '22' }}>{shots[p.id] && <img src={shots[p.id]} alt="" className="h-full w-full object-contain" />}</div>
          <div className="min-w-0 flex-1"><p className="font-display font-bold">{p.name}</p><p className="truncate text-xs text-smoke">{p.flavors[l.f][lang]} · {p.packs[l.p][0]}</p><p className="text-sm font-semibold">{fmt(linePrice(l) * l.q)}</p></div>
          <div className="flex items-center gap-1.5"><button type="button" onClick={() => inc(i, -1)} aria-label={`${t.cartUI.less}: ${p.name}`} className="grid h-9 w-9 place-items-center rounded-full bg-black/5"><Icon.minus width={16} /></button><span className="w-6 text-center font-bold tabular-nums">{l.q}</span><button type="button" onClick={() => inc(i, 1)} aria-label={`${t.cartUI.more}: ${p.name}`} className="grid h-9 w-9 place-items-center rounded-full bg-black/5"><Icon.plus width={16} /></button></div>
        </li>; })}</ul></div>
      {count > 0 && <div className="space-y-4 border-t border-black/10 px-6 py-5"><div className="flex items-baseline justify-between"><span className="text-smoke">{t.cartUI.total}</span><span className="font-display text-2xl font-black">{fmt(total)}</span></div>
        <Button variant="wa" href={waLink()} external className="w-full"><Icon.wa />{t.cartUI.send}</Button><button type="button" onClick={clear} className="w-full py-1 text-sm text-smoke hover:underline">{t.cartUI.clear}</button></div>}
    </motion.aside></motion.div>}</AnimatePresence>;
}

export default function App() {
  const { t, lang, count, total, setCartOpen, toast } = useStore();
  const shots = useJarShots(PRODUCTS, lang);
  const [sheet, setSheet] = useState<Product | null>(null);
  return <MotionConfig reducedMotion="user">
    <a href="#main" className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4">{t.skip}</a>
    <Header />
    <main id="main"><Hero onPick={setSheet} /><Strip /><Catalog shots={shots} onPick={setSheet} /><Order /></main>
    <footer className="border-t border-black/10 py-10"><Wrap className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><span className="font-display text-2xl font-black">TEMIR<span style={{ color: RED }}>.</span></span><p className="max-w-md text-sm text-smoke">{t.footer}</p></Wrap></footer>
    {SHOP.demo && <div className="fixed bottom-5 left-5 z-20 hidden rounded-full bg-white/85 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-smoke ring-1 ring-black/10 backdrop-blur md:block">{t.demo}</div>}
    <AnimatePresence>{sheet && <Sheet p={sheet} shot={shots[sheet.id]} onClose={() => setSheet(null)} />}</AnimatePresence>
    <Cart shots={shots} />
    <AnimatePresence>{count > 0 && <motion.button type="button" onClick={() => setCartOpen(true)} initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} className="fixed bottom-5 left-1/2 z-30 flex min-h-[56px] -translate-x-1/2 items-center gap-3 rounded-full bg-ink py-2 pl-5 pr-2 text-paper shadow-soft sm:left-auto sm:right-6 sm:translate-x-0"><Icon.bag /><span className="sr-only">{t.cartUI.title}</span><span className="rounded-full px-3.5 py-2 text-sm font-bold text-white" style={{ background: RED }}>{fmt(total)}</span></motion.button>}</AnimatePresence>
    <AnimatePresence>{toast && <motion.div role="status" className="fixed left-1/2 top-24 z-[80] flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper shadow-soft" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}><Icon.check width={16} />{toast}</motion.div>}</AnimatePresence>
  </MotionConfig>;
}
