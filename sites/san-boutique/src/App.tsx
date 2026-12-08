import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'framer-motion';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { CHART, ITEMS, SHOP, SIZES, byId, fmt, type Cat, type Item, type Lang } from './data';
import { Wear } from './Wear';
import { GOLD, HangTag, Receipt } from './Extras';
import { useStore } from './store';
import { Button, Icon } from './components/ui';

const ease = [0.22, 1, 0.36, 1] as const;
const spring = { type: 'spring', stiffness: 170, damping: 24 } as const;
// ---------------------------------------------------------------- tiny hash router: #/  #/catalog?cat=top  #/item/tee  #/checkout  #/about
type Route = { page: 'home' | 'catalog' | 'item' | 'checkout' | 'about'; id?: string; cat?: string };
const parse = (): Route => { const h = location.hash.replace(/^#\/?/, ''); const [path, qs] = h.split('?'); const [a, b] = path.split('/'); const cat = new URLSearchParams(qs || '').get('cat') || undefined;
  if (a === 'item' && b && byId(b)) return { page: 'item', id: b }; if (a === 'catalog') return { page: 'catalog', cat }; if (a === 'checkout') return { page: 'checkout' }; if (a === 'about') return { page: 'about' }; return { page: 'home' }; };
export const nav = (to: string) => { location.hash = to; };
function useRoute() { const [r, setR] = useState(parse); useEffect(() => { const h = () => { setR(parse()); scrollTo({ top: 0 }); }; addEventListener('hashchange', h); return () => removeEventListener('hashchange', h); }, []); return r; }
const Wrap = ({ children, className = '' }: { children: ReactNode; className?: string }) => <div className={`mx-auto w-full max-w-7xl px-5 sm:px-10 ${className}`}>{children}</div>;
const Up = ({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) =>
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: .6, delay, ease }}>{children}</motion.div>;
const Page = ({ children }: { children: ReactNode }) => <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .35 }}>{children}</motion.div>;

function LangSw() {
  const { lang, setLang, t } = useStore();
  return <div role="group" aria-label={t.langLabel} className="flex w-max rounded-full bg-black/5 p-1 text-[11px] font-bold">
    {(['ru', 'kk'] as Lang[]).map(l => <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)} className={`min-h-[32px] min-w-[40px] rounded-full px-2 transition-colors ${lang === l ? 'bg-ink text-paper' : 'opacity-60 hover:opacity-100'}`}>{l === 'ru' ? 'RU' : 'KZ'}</button>)}
  </div>;
}
function Header({ r }: { r: Route }) {
  const { t, count } = useStore(); const [open, setOpen] = useState(false);
  const links: [string, string, Route['page']][] = [['#/', t.nav.home, 'home'], ['#/catalog', t.nav.catalog, 'catalog'], ['#/about', t.nav.about, 'about']];
  useEffect(() => setOpen(false), [r]);
  return <header className="fixed inset-x-0 top-0 z-40 border-b border-black/5 bg-paper/85 backdrop-blur-md">
    <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-8">
      <nav aria-label="Main" className="hidden gap-1 md:flex">{links.map(([h, l, p]) => <a key={h} href={h} aria-current={r.page === p ? 'page' : undefined} className={`rounded-full px-3 py-2 text-sm font-semibold transition-colors ${r.page === p ? 'text-ink' : 'text-ink/55 hover:text-ink'}`}>{l}</a>)}</nav>
      <button type="button" onClick={() => setOpen(true)} aria-label={t.menu} className="grid h-11 w-11 place-items-center rounded-full hover:bg-black/5 md:hidden"><Icon.menu /></button>
      <a href="#/" className="font-display text-2xl font-semibold tracking-[.24em]">SÁN</a>
      <div className="flex items-center justify-end gap-2"><div className="hidden sm:block"><LangSw /></div>
        <a href="#/checkout" aria-label={`${t.bag}: ${count}`} className="relative grid h-11 w-11 place-items-center rounded-full hover:bg-black/5"><Icon.bag />
          {count > 0 && <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[10px] font-bold text-paper">{count}</span>}</a></div>
    </div>
    <AnimatePresence>{open && <motion.div className="fixed inset-0 z-50 flex flex-col bg-paper md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="flex h-16 items-center justify-between px-4"><span className="font-display text-2xl font-semibold tracking-[.24em]">SÁN</span><button type="button" onClick={() => setOpen(false)} aria-label="×" className="grid h-11 w-11 place-items-center rounded-full bg-black/5"><Icon.close /></button></div>
      <nav className="flex flex-1 flex-col justify-center gap-3 px-8">{[...links, ['#/checkout', t.nav.checkout, 'checkout'] as [string, string, Route['page']]].map(([h, l], i) =>
        <motion.a key={h} href={h} className="font-display text-4xl font-medium" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .05 + i * .05 }}>{l}</motion.a>)}</nav>
      <div className="px-8 pb-10"><LangSw /></div>
    </motion.div>}</AnimatePresence>
  </header>;
}

// ---------------------------------------------------------------- home: the rail of clothes (hover lifts one, dims the rest; click flies it to its page), new in, categories
function Rail({ ci }: { ci: Record<string, number> }) {
  const { t, lang } = useStore(); const [hov, setHov] = useState<string | null>(null);
  const list = ITEMS.filter(i => i.rail);
  return <section className="relative flex min-h-[92svh] flex-col justify-center pt-20" aria-label={t.kick}>
    <p className="text-center text-[11px] font-semibold uppercase tracking-[.4em]" style={{ color: GOLD }}>{t.kick}</p>
    <div className="relative mt-8 overflow-x-auto pb-4 [scrollbar-width:none]">
      <div className="relative mx-auto flex w-max items-start gap-2 pb-2 pl-[150px] pr-8 pt-3 sm:gap-4 sm:pl-[190px]">
        <HangTag price={Math.min(...ITEMS.map(i => i.price))} />
        <div className="absolute inset-x-4 top-[22px] h-[4px] rounded-full bg-gradient-to-b from-[#d8d4cc] to-[#a9a49a] shadow-[0_2px_3px_rgba(0,0,0,.15)]" aria-hidden />
        {list.map((it, i) => { const dim = hov && hov !== it.id;
          return <motion.a key={it.id} href={`#/item/${it.id}`} onHoverStart={() => setHov(it.id)} onHoverEnd={() => setHov(null)} onFocus={() => setHov(it.id)} onBlur={() => setHov(null)}
            aria-label={`${it.name[lang]}, ${fmt(it.price)}`} className="relative block w-[140px] shrink-0 sm:w-[150px] lg:w-[158px]"
            animate={{ opacity: dim ? .35 : 1, y: hov === it.id ? -10 : 0, filter: dim ? 'grayscale(.7)' : 'grayscale(0)' }} transition={{ duration: .45, ease }}>
            <motion.div layoutId={`w-${it.id}`} transition={spring} className="origin-top">
              <motion.div className="origin-[50%_2%]" animate={hov === it.id ? { rotate: [0, -6, 4, -2.5, 1, 0] } : { rotate: [0, 1.2, 0, -1.2, 0] }}
                transition={hov === it.id ? { duration: 1.4, ease: 'easeOut' } : { duration: 5 + (i % 3), repeat: Infinity, ease: 'easeInOut', delay: i * .3 }}>
                <Wear it={it} c={ci[it.id] ?? 0} />
              </motion.div>
            </motion.div>
            <motion.p className="mt-3 text-center text-xs font-semibold" animate={{ opacity: hov === it.id ? 1 : 0 }}>{it.name[lang]}<br /><span className="text-smoke">{fmt(it.price)}</span></motion.p>
          </motion.a>; })}
      </div>
    </div>
    <p className="mt-2 text-center text-[11px] font-semibold uppercase tracking-[.25em] text-smoke">{t.hint}<span className="sm:hidden"> · ← →</span></p>
  </section>;
}
function Card({ it, ci, i = 0 }: { it: Item; ci: Record<string, number>; i?: number }) {
  const { lang } = useStore();
  return <motion.a href={`#/item/${it.id}`} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: Math.min(i, 8) * .04, duration: .45, ease } }} exit={{ opacity: 0, scale: .96, transition: { duration: .2 } }}
    className="group block overflow-hidden rounded-[22px] bg-white ring-1 ring-black/5 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,.35)]">
    <div className="relative grid aspect-[4/5] place-items-center overflow-hidden bg-[#efece6] p-6">
      <motion.div layoutId={`w-${it.id}`} transition={spring} className="w-[78%] transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-105"><Wear it={it} c={ci[it.id] ?? 0} hanger={false} /></motion.div>
      {it.colors.length > 1 && <div className="absolute bottom-3 left-3 flex gap-1">{it.colors.map(([k, tint]) => <span key={k} className="h-3 w-3 rounded-full ring-1 ring-black/15" style={{ background: tint ?? '#f4f2ee' }} />)}</div>}
    </div>
    <div className="flex items-center justify-between gap-2 p-4"><p className="text-sm font-semibold">{it.name[lang]}</p><p className="shrink-0 text-sm font-bold">{fmt(it.price)}</p></div>
  </motion.a>;
}
function Home({ ci }: { ci: Record<string, number> }) {
  const { t, lang } = useStore();
  const cats: Cat[] = ['top', 'outer', 'suit', 'bottom'], catImg: Record<Cat, string> = { top: 'tee', outer: 'puffer', suit: 'set', bottom: 'shorts' };
  return <Page>
    <Rail ci={ci} />
    <Wrap className="py-16 sm:py-24">
      <div className="flex items-end justify-between gap-4"><Up><h2 className="font-display text-3xl font-medium tracking-[-.015em] sm:text-5xl">{t.home.newTitle}</h2></Up><a href="#/catalog" className="hidden text-sm font-semibold underline underline-offset-4 sm:block">{t.all}</a></div>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{ITEMS.slice(0, 4).map((it, i) => <Card key={it.id} it={it} ci={ci} i={i} />)}</div>
      <div className="mt-8 text-center sm:hidden"><a href="#/catalog" className="text-sm font-semibold underline underline-offset-4">{t.all}</a></div>
    </Wrap>
    <Wrap className="pb-16 sm:pb-24">
      <Up><h2 className="font-display text-3xl font-medium tracking-[-.015em] sm:text-5xl">{t.home.catsTitle}</h2></Up>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{cats.map((c, i) => { const it = byId(catImg[c])!; return <Up key={c} delay={i * .06}>
        <a href={`#/catalog?cat=${c}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[22px] bg-ink text-paper"><div className="absolute inset-0 grid place-items-center p-8 opacity-90 transition-transform duration-700 group-hover:scale-110"><Wear it={it} hanger={false} className="w-[80%]" /></div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5"><p className="font-display text-2xl font-medium italic">{t.cats[c]}</p></div></a></Up>; })}</div>
    </Wrap>
    <section className="bg-[#1a1714] py-20 text-paper sm:py-28"><div className="mx-auto mb-12 h-px w-24" style={{ background: GOLD }} /><Wrap className="grid gap-10 lg:grid-cols-2 lg:items-center">
      <Up><h2 className="font-display text-3xl font-medium leading-[1] tracking-[-.015em] sm:text-5xl">{t.home.aboutTitle}</h2><p className="mt-5 max-w-md text-lg leading-relaxed text-paper/75">{t.home.aboutText}</p></Up>
      <div className="grid gap-4 sm:grid-cols-3">{t.info.map(([h, d], i) => <Up key={h} delay={i * .06} className="rounded-[20px] bg-white/[.06] p-5 ring-1 ring-white/10"><p className="font-display text-lg font-medium">{h}</p><p className="mt-1 text-sm text-paper/65">{d}</p></Up>)}</div>
      <span className="sr-only">{lang}</span>
    </Wrap></section>
  </Page>;
}

// ---------------------------------------------------------------- catalogue: category tabs + sort
function Catalog({ ci, cat }: { ci: Record<string, number>; cat?: string }) {
  const { t } = useStore(); const [sort, setSort] = useState<'pop' | 'cheap' | 'exp'>('pop'); const c = (cat && cat in t.cats ? cat : 'all') as 'all' | Cat;
  const list = useMemo(() => { const l = ITEMS.filter(i => c === 'all' || i.cat === c); return sort === 'cheap' ? [...l].sort((a, b) => a.price - b.price) : sort === 'exp' ? [...l].sort((a, b) => b.price - a.price) : l; }, [c, sort]);
  return <Page><Wrap className="pb-20 pt-28">
    <h1 className="font-display text-4xl font-medium tracking-[-.015em] sm:text-6xl">{t.nav.catalog}</h1>
    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div role="tablist" className="-mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0 [scrollbar-width:none]">{(['all', 'top', 'outer', 'suit', 'bottom'] as const).map(k =>
        <a key={k} role="tab" aria-selected={c === k} href={k === 'all' ? '#/catalog' : `#/catalog?cat=${k}`} className={`flex min-h-[44px] shrink-0 items-center rounded-full px-5 text-sm font-bold transition-colors ${c === k ? 'bg-ink text-paper' : 'bg-black/5 hover:bg-black/10'}`}>{t.cats[k]}</a>)}</div>
      <label className="flex items-center gap-2 text-sm"><span className="text-smoke">{t.sort.label}</span>
        <select value={sort} onChange={e => setSort(e.target.value as typeof sort)} className="min-h-[44px] rounded-full bg-white px-4 font-semibold ring-1 ring-black/10"><option value="pop">{t.sort.pop}</option><option value="cheap">{t.sort.cheap}</option><option value="exp">{t.sort.exp}</option></select></label>
    </div>
    <motion.div layout className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4"><AnimatePresence mode="popLayout" initial={false}>{list.map((it, i) => <Card key={it.id} it={it} ci={ci} i={i} />)}</AnimatePresence></motion.div>
  </Wrap></Page>;
}

// ---------------------------------------------------------------- the item page: big photo (arrives from the rail / card), colours, sizes, size chart, fit & care, "wear it with"
function ItemPage({ it, ci, setC }: { it: Item; ci: Record<string, number>; setC: (i: number) => void }) {
  const { t, lang, add } = useStore(); const c = ci[it.id] ?? 0;
  const [s, setS] = useState<string | null>(null), [warn, setWarn] = useState(false), [done, setDone] = useState(false), [chart, setChart] = useState(false);
  useEffect(() => { setS(null); setWarn(false); setDone(false); }, [it.id]);
  const withIt = ITEMS.filter(x => x.id !== it.id && x.cat !== it.cat).slice(0, 4);
  return <Page><Wrap className="pb-16 pt-24">
    <button type="button" onClick={() => history.length > 1 ? history.back() : nav('#/catalog')} className="flex min-h-[44px] items-center gap-2 text-sm font-semibold text-smoke hover:text-ink"><Icon.back />{t.item.back}</button>
    <div className="mt-2 grid gap-8 md:grid-cols-[1.1fr_.9fr] md:items-start">
      <div className="relative grid place-items-center rounded-[28px] bg-[#efece6] px-8 pb-10 pt-6 md:sticky md:top-24">
        <motion.div layoutId={`w-${it.id}`} transition={spring} className="w-[min(70vw,400px)] origin-top">
          <motion.div className="origin-[50%_2%]" animate={{ rotate: [0, 1, 0, -1, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}><Wear it={it} c={c} /></motion.div>
        </motion.div>
      </div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15, duration: .5, ease }}>
        <p className="text-[11px] font-semibold uppercase tracking-[.35em]" style={{ color: GOLD }}>SÁN · {t.cats[it.cat]}</p>
        <h1 className="mt-2 font-display text-3xl font-medium tracking-[-.015em] sm:text-5xl">{it.name[lang]}</h1>
        <p className="mt-2 text-2xl font-bold">{fmt(it.price)}</p><p className="mt-3 max-w-md leading-relaxed text-smoke">{it[lang]}</p>
        <p className="mt-6 text-sm font-semibold">{t.item.color}: <span className="text-smoke">{it.colors[c][2][lang]}</span></p>
        <div className="mt-2 flex gap-3">{it.colors.map(([k, tint, nm], i) => <button key={k} type="button" onClick={() => setC(i)} aria-label={nm[lang]} aria-pressed={c === i}
          className={`h-10 w-10 rounded-full ring-offset-2 ring-offset-paper transition-all ${c === i ? 'scale-110 ring-2 ring-ink' : 'ring-1 ring-black/15 hover:scale-105'}`} style={{ background: tint ?? (k === 'black' ? '#1c1c20' : k === 'navy' ? '#1f2a4a' : k === 'grey' ? '#9a9ca2' : '#f4f2ee') }} />)}</div>
        <div className="mt-6 flex items-center justify-between max-w-md"><p className="text-sm font-semibold">{t.item.size}</p><button type="button" onClick={() => setChart(v => !v)} aria-expanded={chart} className="text-sm font-semibold underline underline-offset-4">{t.item.chart}</button></div>
        <div className="mt-2 flex flex-wrap gap-2">{SIZES.map(z => <button key={z} type="button" aria-pressed={s === z} onClick={() => { setS(z); setWarn(false); }} className={`h-11 min-w-[52px] rounded-full px-3 text-sm font-bold ring-1 transition-colors ${s === z ? 'bg-ink text-paper ring-ink' : 'bg-white ring-black/10 hover:ring-black/30'}`}>{z}</button>)}</div>
        <AnimatePresence>{chart && <motion.div className="mt-3 max-w-md overflow-hidden rounded-2xl bg-white ring-1 ring-black/5" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
          <table className="w-full text-left text-sm"><thead><tr className="bg-ink text-paper">{t.item.chartCols.map(h => <th key={h} className="px-3 py-2 font-semibold">{h}</th>)}</tr></thead><tbody>{CHART.map(r => <tr key={r[0]} className="border-t border-black/5">{r.map((v, j) => <td key={j} className="px-3 py-2">{v}</td>)}</tr>)}</tbody></table></motion.div>}</AnimatePresence>
        <AnimatePresence>{warn && <motion.p role="alert" className="mt-2 text-sm font-semibold text-[#b8232b]" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>{t.item.pick}</motion.p>}</AnimatePresence>
        <button type="button" onClick={() => { if (!s) return setWarn(true); add(it.id, c, s); setDone(true); setTimeout(() => setDone(false), 1500); }} className="mt-6 flex h-14 w-full max-w-md items-center justify-center gap-2 rounded-full bg-ink font-bold text-paper transition-transform active:scale-95">
          {done ? <><Icon.check />{t.item.added}</> : <><Icon.bag />{t.item.add}</>}</button>
        <dl className="mt-8 max-w-md divide-y divide-black/10 border-y border-black/10 text-sm">{[[t.item.fit, it.fit[lang]], [t.item.care, it.care[lang]]].map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-3"><dt className="font-semibold">{k}</dt><dd className="text-right text-smoke">{v}</dd></div>)}</dl>
      </motion.div>
    </div>
    <h2 className="mt-16 font-display text-2xl font-medium tracking-[-.015em] sm:text-4xl">{t.item.with}</h2>
    <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{withIt.map((x, i) => <MiniCard key={x.id} it={x} ci={ci} i={i} />)}</div>
  </Wrap></Page>;
}
function MiniCard({ it, ci, i }: { it: Item; ci: Record<string, number>; i: number }) {   // like Card but without a layoutId (the big photo above owns this page's shared element)
  const { lang } = useStore();
  return <Up delay={i * .05}><a href={`#/item/${it.id}`} className="group block overflow-hidden rounded-[22px] bg-white ring-1 ring-black/5">
    <div className="grid aspect-[4/5] place-items-center bg-[#efece6] p-6"><Wear it={it} c={ci[it.id] ?? 0} hanger={false} className="w-[78%] transition-transform duration-700 group-hover:scale-105" /></div>
    <div className="flex items-center justify-between gap-2 p-4"><p className="text-sm font-semibold">{it.name[lang]}</p><p className="shrink-0 text-sm font-bold">{fmt(it.price)}</p></div></a></Up>;
}

// ---------------------------------------------------------------- checkout: the bag + a short form → the order goes to WhatsApp
function Checkout() {
  const { t, lang, cart, inc, clear, total, count, waLink } = useStore();
  const [f, setF] = useState({ name: '', phone: '', way: 'pickup', addr: '', note: '' }), [warn, setWarn] = useState(false);
  const extra = [`${t.checkout.name}: ${f.name}`, `${t.checkout.phone}: ${f.phone}`, `${t.checkout.delivery}: ${f.way === 'pickup' ? t.checkout.pickup : t.checkout.courier}`, ...(f.way === 'courier' && f.addr ? [`${t.checkout.address}: ${f.addr}`] : []), ...(f.note ? [`${t.checkout.note}: ${f.note}`] : [])];
  const ok = f.name.trim().length > 1 && f.phone.replace(/\D/g, '').length >= 10;
  const field = 'mt-1 min-h-[48px] w-full rounded-2xl bg-white px-4 ring-1 ring-black/10 focus:outline-none focus:ring-2 focus:ring-ink';
  return <Page><Wrap className="pb-20 pt-28">
    <h1 className="font-display text-4xl font-medium tracking-[-.015em] sm:text-6xl">{t.checkout.title}</h1>
    {!count ? <div className="mt-10 rounded-[24px] bg-white p-10 text-center ring-1 ring-black/5"><p className="text-smoke">{t.checkout.empty}</p><a href="#/catalog" className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-ink px-6 font-bold text-paper">{t.nav.catalog}<Icon.arrow /></a></div> :
    <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
      <ul className="space-y-3">{cart.map((l, i) => { const it = byId(l.id)!; return <li key={l.id + l.c + l.s} className="flex items-center gap-4 rounded-2xl bg-white p-3 ring-1 ring-black/5">
        <a href={`#/item/${it.id}`} className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#efece6] p-2"><Wear it={it} c={l.c} hanger={false} fit /></a>
        <div className="min-w-0 flex-1"><p className="font-semibold">{it.name[lang]}</p><p className="text-xs text-smoke">{it.colors[l.c][2][lang]} · {l.s}</p><p className="mt-1 text-sm font-bold">{fmt(it.price * l.q)}</p></div>
        <div className="flex items-center gap-1.5"><button type="button" onClick={() => inc(i, -1)} aria-label="−" className="grid h-9 w-9 place-items-center rounded-full bg-black/5"><Icon.minus width={16} /></button><span className="w-6 text-center font-bold tabular-nums">{l.q}</span><button type="button" onClick={() => inc(i, 1)} aria-label="+" className="grid h-9 w-9 place-items-center rounded-full bg-black/5"><Icon.plus width={16} /></button></div>
      </li>; })}<li><button type="button" onClick={clear} className="py-2 text-sm text-smoke hover:underline">{t.checkout.clear}</button></li></ul>
      <div className="space-y-8 lg:sticky lg:top-24"><Receipt lines={extra.slice(2)} />
      <form className="rounded-[24px] bg-white p-6 ring-1 ring-black/5" onSubmit={e => e.preventDefault()}>
        <label className="block text-sm font-semibold">{t.checkout.name}<input className={field} value={f.name} onChange={e => setF({ ...f, name: e.target.value })} autoComplete="name" /></label>
        <label className="mt-4 block text-sm font-semibold">{t.checkout.phone}<input className={field} value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} inputMode="tel" autoComplete="tel" placeholder="+7 7__ ___ __ __" /></label>
        <fieldset className="mt-4"><legend className="text-sm font-semibold">{t.checkout.delivery}</legend><div className="mt-1 grid grid-cols-2 gap-2">{(['pickup', 'courier'] as const).map(w =>
          <button key={w} type="button" aria-pressed={f.way === w} onClick={() => setF({ ...f, way: w })} className={`min-h-[48px] rounded-2xl px-3 text-sm font-bold ring-1 transition-colors ${f.way === w ? 'bg-ink text-paper ring-ink' : 'ring-black/10'}`}>{w === 'pickup' ? t.checkout.pickup : t.checkout.courier}</button>)}</div></fieldset>
        <AnimatePresence>{f.way === 'courier' && <motion.label className="mt-4 block overflow-hidden text-sm font-semibold" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>{t.checkout.address}<input className={field} value={f.addr} onChange={e => setF({ ...f, addr: e.target.value })} autoComplete="street-address" /></motion.label>}</AnimatePresence>
        <label className="mt-4 block text-sm font-semibold">{t.checkout.note}<textarea className={`${field} min-h-[80px] py-3`} value={f.note} onChange={e => setF({ ...f, note: e.target.value })} /></label>
        <div className="mt-6 flex items-baseline justify-between"><span className="text-smoke">{t.checkout.total}</span><span className="font-display text-2xl font-semibold">{fmt(total)}</span></div>
        <p className="mt-1 text-xs text-smoke">{t.checkout.pay}</p>
        {warn && !ok && <p role="alert" className="mt-3 text-sm font-semibold text-[#b8232b]">{t.checkout.fill}</p>}
        <div className="mt-4" onClickCapture={e => { if (!ok) { e.preventDefault(); setWarn(true); } }}><Button variant="wa" href={waLink(extra)} external className="w-full"><Icon.wa />{t.checkout.send}</Button></div>
      </form></div>
    </div>}
  </Wrap></Page>;
}

function About() {
  const { t, waLink } = useStore();
  return <Page><Wrap className="pb-20 pt-28">
    <h1 className="font-display text-4xl font-medium tracking-[-.015em] sm:text-6xl">{t.about.title}</h1>
    <p className="mt-5 max-w-2xl text-lg leading-relaxed text-smoke">{t.about.text}</p>
    <div className="mt-10 grid gap-4 sm:grid-cols-3">{[[t.about.hours, t.about.hoursV], [t.about.addr, t.about.addrV], [t.about.contact, 'WhatsApp']].map(([h, v]) => <div key={h} className="rounded-[22px] bg-white p-6 ring-1 ring-black/5"><p className="text-sm font-semibold text-smoke">{h}</p><p className="mt-2 font-display text-lg font-medium">{v}</p></div>)}</div>
    <div className="mt-8"><Button variant="wa" href={waLink([])} external><Icon.wa />{t.about.write}</Button></div>
  </Wrap></Page>;
}

export default function App() {
  const { t } = useStore(); const r = useRoute();
  const [ci, setCi] = useState<Record<string, number>>({});
  const it = r.page === 'item' ? byId(r.id!)! : null;
  return <MotionConfig reducedMotion="user">
    <a href="#main" className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4">{t.skip}</a>
    <Header r={r} />
    <main id="main" className="min-h-[100svh]"><LayoutGroup>
      {r.page === 'home' && <Home ci={ci} />}
      {r.page === 'catalog' && <Catalog key={r.cat || 'all'} ci={ci} cat={r.cat} />}
      {it && <ItemPage key={it.id} it={it} ci={ci} setC={i => setCi(v => ({ ...v, [it.id]: i }))} />}
      {r.page === 'checkout' && <Checkout />}
      {r.page === 'about' && <About />}
    </LayoutGroup></main>
    <footer className="border-t border-black/10 py-10"><Wrap className="flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
      <a href="#/" className="font-display text-xl font-semibold tracking-[.24em]">SÁN</a>
      <nav className="flex gap-4 text-sm font-semibold text-smoke"><a href="#/catalog">{t.nav.catalog}</a><a href="#/about">{t.nav.about}</a><a href="#/checkout">{t.nav.checkout}</a></nav>
      <p className="max-w-sm text-xs text-smoke">{t.footer}</p></Wrap></footer>
    {SHOP.demo && <div className="fixed bottom-5 left-5 z-20 hidden rounded-full bg-white/85 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-smoke ring-1 ring-black/10 md:block">{t.demo}</div>}
  </MotionConfig>;
}
