import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ITEMS, SHOP, SIZES, byId, fmt, type Item, type Lang } from './data';
import { Garment } from './Garment';
import { useStore } from './store';
import { Button, Icon } from './components/ui';

const ease = [0.22, 1, 0.36, 1] as const;
const spring = { type: 'spring', stiffness: 170, damping: 24 } as const;

function LangSw() {
  const { lang, setLang, t } = useStore();
  return <div role="group" aria-label={t.langLabel} className="flex w-max rounded-full bg-black/5 p-1 text-[11px] font-bold">
    {(['ru', 'kk'] as Lang[]).map(l => <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)} className={`min-h-[32px] min-w-[40px] rounded-full px-2 transition-colors ${lang === l ? 'bg-ink text-paper' : 'opacity-60 hover:opacity-100'}`}>{l === 'ru' ? 'RU' : 'KZ'}</button>)}
  </div>;
}
function Header({ onHome }: { onHome: () => void }) {
  const { t, count, setCartOpen } = useStore();
  return <header className="fixed inset-x-0 top-0 z-40 bg-paper/80 backdrop-blur-md">
    <div className="mx-auto grid h-16 max-w-7xl grid-cols-3 items-center px-4 sm:px-8">
      <div><LangSw /></div>
      <button type="button" onClick={onHome} className="justify-self-center font-display text-2xl font-black tracking-[.18em]">SÁN</button>
      <button type="button" onClick={() => setCartOpen(true)} aria-label={`${t.bag}: ${count}`} className="relative grid h-11 w-11 place-items-center justify-self-end rounded-full hover:bg-black/5"><Icon.bag />
        {count > 0 && <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[10px] font-bold text-paper">{count}</span>}</button>
    </div>
  </header>;
}

// ---------------------------------------------------------------- the rail: the clothes hang in a row and sway; hover lifts one and dims the rest; click sends it to the centre
function Rail({ open, onOpen, colorOf }: { open: string | null; onOpen: (id: string) => void; colorOf: (it: Item) => string }) {
  const { t, lang } = useStore(); const [hov, setHov] = useState<string | null>(null);
  return <section className="relative flex min-h-[100svh] flex-col justify-center pt-16" aria-label={t.kick}>
    <motion.div className="text-center" animate={{ opacity: open ? 0 : 1 }} transition={{ duration: .3 }}>
      <p className="text-[11px] font-bold uppercase tracking-[.35em] text-smoke">{t.kick}</p>
    </motion.div>
    <div className="relative mt-8 overflow-x-auto pb-6 [scrollbar-width:none]">
      <div className="relative mx-auto flex w-max items-start gap-1 px-8 pt-3 sm:gap-2">
        <motion.div className="absolute inset-x-4 top-3 h-[3px] rounded-full bg-[#b9b4aa]" animate={{ opacity: open ? 0 : 1 }} aria-hidden />
        {ITEMS.map((it, i) => {
          const dim = (hov && hov !== it.id) || (open && open !== it.id);
          return <motion.button key={it.id} type="button" onClick={() => onOpen(it.id)} onHoverStart={() => setHov(it.id)} onHoverEnd={() => setHov(null)} onFocus={() => setHov(it.id)} onBlur={() => setHov(null)}
            aria-label={`${it.name[lang]}, ${fmt(it.price)}`} className="relative w-[118px] shrink-0 sm:w-[132px] lg:w-[168px]"
            animate={{ opacity: open ? 0 : dim ? .35 : 1, y: open ? 30 : hov === it.id ? -10 : 0, filter: dim && !open ? 'grayscale(.6)' : 'grayscale(0)' }} transition={{ duration: .45, ease }}>
            {open !== it.id && <motion.div layoutId={`g-${it.id}`} transition={spring} className="origin-top">
              <motion.div className="origin-[50%_2%]" animate={hov === it.id ? { rotate: [0, -7, 5, -3, 1.5, 0] } : { rotate: [0, 1.4, 0, -1.4, 0] }}
                transition={hov === it.id ? { duration: 1.4, ease: 'easeOut' } : { duration: 5 + (i % 3), repeat: Infinity, ease: 'easeInOut', delay: i * .3 }}>
                <Garment kind={it.kind} color={colorOf(it)} id={'r' + it.id} className="w-full drop-shadow-[0_18px_14px_rgba(0,0,0,.12)]" />
              </motion.div>
            </motion.div>}
            {open === it.id && <div className="aspect-[200/340]" />}
            <motion.p className="mt-2 text-center text-xs font-semibold" animate={{ opacity: hov === it.id ? 1 : 0 }}>{it.name[lang]}<br /><span className="text-smoke">{fmt(it.price)}</span></motion.p>
          </motion.button>;
        })}
      </div>
    </div>
    <motion.p className="text-center text-[11px] font-semibold uppercase tracking-[.25em] text-smoke" animate={{ opacity: open ? 0 : .8 }}>{t.hint}<span className="sm:hidden"> · ← →</span></motion.p>
  </section>;
}

// ---------------------------------------------------------------- the chosen piece in the centre: colour swatches recolour it in place, sizes, into the bag
function Detail({ it, ci, setCi, onClose }: { it: Item; ci: number; setCi: (i: number) => void; onClose: () => void }) {
  const { t, lang, add } = useStore(); const [s, setS] = useState<string | null>(null), [warn, setWarn] = useState(false), [done, setDone] = useState(false);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [onClose]);
  return <div className="fixed inset-0 z-30 overflow-y-auto pt-16" role="dialog" aria-modal="true" aria-label={it.name[lang]}>
    <motion.button type="button" onClick={onClose} className="fixed left-4 top-20 z-10 flex min-h-[44px] items-center gap-2 rounded-full bg-white/80 px-4 text-sm font-semibold ring-1 ring-black/5 backdrop-blur sm:left-8" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ delay: .25 }}><Icon.back />{t.back}</motion.button>
    <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-6 px-6 pb-10 md:grid-cols-[1.1fr_.9fr]">
      <motion.div layoutId={`g-${it.id}`} transition={spring} className="mx-auto mt-10 w-[min(68vw,380px)] origin-top md:mt-0">
        <motion.div className="origin-[50%_2%]" animate={{ rotate: [0, 1, 0, -1, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
          <Garment kind={it.kind} color={it.colors[ci][1]} id={'d' + it.id} className="w-full drop-shadow-[0_30px_24px_rgba(0,0,0,.16)]" />
        </motion.div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16, transition: { duration: .15 } }} transition={{ delay: .2, duration: .5, ease }}>
        <p className="text-[11px] font-bold uppercase tracking-[.3em] text-smoke">SÁN · {String(ITEMS.indexOf(it) + 1).padStart(2, '0')}</p>
        <h1 className="mt-2 font-display text-4xl font-black uppercase tracking-tight sm:text-5xl">{it.name[lang]}</h1>
        <p className="mt-2 text-2xl font-bold">{fmt(it.price)}</p><p className="mt-3 max-w-sm leading-relaxed text-smoke">{it[lang]}</p>
        <p className="mt-6 text-sm font-semibold">{t.color}: <span className="text-smoke">{it.colors[ci][2][lang]}</span></p>
        <div className="mt-2 flex gap-3">{it.colors.map(([k, hex, nm], i) => <button key={k} type="button" onClick={() => setCi(i)} aria-label={nm[lang]} aria-pressed={ci === i}
          className={`h-10 w-10 rounded-full ring-offset-2 ring-offset-paper transition-all ${ci === i ? 'scale-110 ring-2 ring-ink' : 'ring-1 ring-black/15 hover:scale-105'}`} style={{ background: hex }} />)}</div>
        <p className="mt-6 text-sm font-semibold">{t.size}</p>
        <div className="mt-2 flex flex-wrap gap-2">{SIZES.map(z => <button key={z} type="button" aria-pressed={s === z} onClick={() => { setS(z); setWarn(false); }} className={`h-11 min-w-[52px] rounded-full px-3 text-sm font-bold ring-1 transition-colors ${s === z ? 'bg-ink text-paper ring-ink' : 'bg-white ring-black/10 hover:ring-black/30'}`}>{z}</button>)}</div>
        <AnimatePresence>{warn && <motion.p role="alert" className="mt-2 text-sm font-semibold text-[#b8232b]" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>{t.pick}</motion.p>}</AnimatePresence>
        <button type="button" onClick={() => { if (!s) return setWarn(true); add(it.id, ci, s); setDone(true); setTimeout(() => setDone(false), 1500); }} className="mt-6 flex h-14 w-full max-w-sm items-center justify-center gap-2 rounded-full bg-ink font-bold text-paper transition-transform active:scale-95">
          {done ? <><Icon.check />{t.added}</> : <><Icon.bag />{t.add}</>}</button>
      </motion.div>
    </div>
  </div>;
}

function Cart({ colorOf }: { colorOf: (it: Item, c?: number) => string }) {
  const { t, lang, cart, inc, clear, total, count, cartOpen, setCartOpen, waLink } = useStore();
  useEffect(() => { if (!cartOpen) return; document.body.style.overflow = 'hidden'; const k = (e: KeyboardEvent) => e.key === 'Escape' && setCartOpen(false); addEventListener('keydown', k); return () => { document.body.style.overflow = ''; removeEventListener('keydown', k); }; }, [cartOpen, setCartOpen]);
  return <AnimatePresence>{cartOpen && <motion.div className="fixed inset-0 z-[70]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setCartOpen(false)} aria-hidden />
    <motion.aside role="dialog" aria-modal="true" aria-label={t.cartUI.title} className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-paper" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 320, damping: 36 }}>
      <div className="flex items-center justify-between border-b border-black/10 px-6 py-5"><h2 className="font-display text-xl font-black uppercase tracking-wider">{t.cartUI.title}</h2><button type="button" onClick={() => setCartOpen(false)} aria-label={t.cartUI.close} className="grid h-11 w-11 place-items-center rounded-full bg-black/5"><Icon.close /></button></div>
      <div className="flex-1 overflow-y-auto px-6 py-4">{!cart.length && <p className="py-16 text-center text-smoke">{t.cartUI.empty}</p>}
        <ul className="space-y-3">{cart.map((l, i) => { const it = byId(l.id)!; return <li key={l.id + l.c + l.s} className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-black/5">
          <div className="w-14 shrink-0"><Garment kind={it.kind} color={colorOf(it, l.c)} id={'k' + i} className="w-full" /></div>
          <div className="min-w-0 flex-1"><p className="font-bold">{it.name[lang]}</p><p className="text-xs text-smoke">{it.colors[l.c][2][lang]} · {l.s}</p><p className="text-sm font-semibold">{fmt(it.price * l.q)}</p></div>
          <div className="flex items-center gap-1.5"><button type="button" onClick={() => inc(i, -1)} aria-label="−" className="grid h-9 w-9 place-items-center rounded-full bg-black/5"><Icon.minus width={16} /></button><span className="w-6 text-center font-bold tabular-nums">{l.q}</span><button type="button" onClick={() => inc(i, 1)} aria-label="+" className="grid h-9 w-9 place-items-center rounded-full bg-black/5"><Icon.plus width={16} /></button></div>
        </li>; })}</ul></div>
      {count > 0 && <div className="space-y-4 border-t border-black/10 px-6 py-5"><div className="flex items-baseline justify-between"><span className="text-smoke">{t.cartUI.total}</span><span className="font-display text-2xl font-black">{fmt(total)}</span></div>
        <Button variant="wa" href={waLink()} external className="w-full"><Icon.wa />{t.cartUI.send}</Button><button type="button" onClick={clear} className="w-full py-1 text-sm text-smoke hover:underline">{t.cartUI.clear}</button></div>}
    </motion.aside></motion.div>}</AnimatePresence>;
}

export default function App() {
  const { t } = useStore();
  const [open, setOpen] = useState<string | null>(null);
  const [ci, setCi] = useState<Record<string, number>>({});
  const colorOf = (it: Item, c?: number) => it.colors[c ?? ci[it.id] ?? 0][1];
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);
  const it = open ? byId(open)! : null;
  return <MotionConfig reducedMotion="user">
    <a href="#main" className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4">{t.skip}</a>
    <Header onHome={() => setOpen(null)} />
    <main id="main"><LayoutGroup>
      <Rail open={open} onOpen={setOpen} colorOf={colorOf} />
      <AnimatePresence>{it && <Detail key={it.id} it={it} ci={ci[it.id] ?? 0} setCi={i => setCi(v => ({ ...v, [it.id]: i }))} onClose={() => setOpen(null)} />}</AnimatePresence>
    </LayoutGroup>
      <motion.section className="border-t border-black/10 py-14" animate={{ opacity: open ? 0 : 1 }}>
        <div className="mx-auto grid max-w-5xl gap-6 px-6 sm:grid-cols-3">{t.info.map(([h, d]) => <div key={h} className="text-center"><p className="font-display text-lg font-black uppercase tracking-wider">{h}</p><p className="mt-1 text-sm text-smoke">{d}</p></div>)}</div>
      </motion.section>
    </main>
    <footer className="border-t border-black/10 py-8 text-center"><p className="font-display text-xl font-black tracking-[.18em]">SÁN</p><p className="mx-auto mt-2 max-w-md px-6 text-xs text-smoke">{t.footer}</p></footer>
    {SHOP.demo && <div className="fixed bottom-5 left-5 z-20 hidden rounded-full bg-white/85 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[.16em] text-smoke ring-1 ring-black/10 md:block">{t.demo}</div>}
    <Cart colorOf={colorOf} />
  </MotionConfig>;
}
