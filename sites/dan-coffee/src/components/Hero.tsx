import { motion, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef } from 'react';
import { IMG, byId, fmt } from '../data';
import { useStore } from '../store';
import { Button, Icon } from './ui';
import type { Go } from './Header';

gsap.registerPlugin(ScrollTrigger);
const ease = [0.22, 1, 0.36, 1] as const;

export function Hero({ go }: { go: Go }) {
  const { t, waLink, lang } = useStore();
  const root = useRef<HTMLElement>(null), img = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useLayoutEffect(() => {   // the photo drifts slower than the page and gently zooms as you scroll away
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.to(img.current, { yPercent: 12, scale: 1.08, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero-text', { yPercent: -18, opacity: .2, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
    }, root);
    return () => ctx.revert();
  }, [reduce]);
  const lines = [t.hero.l1, t.hero.l2, t.hero.l3];
  const cap = byId('cap');

  return (
    <section ref={root} id="top" className="relative overflow-hidden bg-[radial-gradient(120%_80%_at_80%_0%,#f3e5cf_0%,#fdfaf5_55%)] pt-[72px]">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-latte-400/15 blur-3xl" aria-hidden />
      <div className="mx-auto grid min-h-[calc(100svh-72px)] max-w-7xl items-center gap-12 px-5 pb-16 pt-8 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-8 lg:pb-10">
        <div className="hero-text relative z-10">
          <motion.p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-espresso-900/10 bg-cream-50/70 px-4 py-2 text-xs font-semibold uppercase tracking-[.18em] text-espresso-700 backdrop-blur" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3, duration: .8, ease }}>
            <span className="h-1.5 w-1.5 rounded-full bg-sage-500" aria-hidden />{t.hero.kick}
          </motion.p>
          <h1 key={lang} className="font-display text-[3.4rem] font-semibold leading-[.95] tracking-[-.02em] text-espresso-900 sm:text-[5.2rem] xl:text-[6.4rem]">
            {lines.map((l, i) => (
              <span key={i} className="block overflow-hidden pb-[.08em]">
                <motion.span className={`block ${i === 2 ? 'italic text-latte-600' : ''}`} initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ delay: .45 + i * .12, duration: 1.1, ease }}>{l}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="mt-7 max-w-md text-base leading-relaxed text-espresso-700/85 sm:text-lg" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .9, duration: .9, ease }}>{t.hero.lead}</motion.p>
          <motion.div className="mt-9 flex flex-col gap-3 sm:flex-row" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: .9, ease }}>
            <Button onClick={() => go('menu')}>{t.hero.cta1}<Icon.arrow className="transition-transform duration-300 group-hover:translate-x-1" /></Button>
            <Button variant="ghost" href={waLink(t.cartUI.hi)} external><Icon.wa className="text-[#1f9d55]" />{t.hero.cta2}</Button>
          </motion.div>
        </div>

        <motion.div className="relative mx-auto w-full max-w-[520px]" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .3, duration: 1.4, ease }}>
          <div className="relative isolate aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[40px] shadow-soft [transform:translateZ(0)]">
            <div ref={img} className="absolute inset-[-6%] will-change-transform">
              <img src={IMG('hero')} alt="" className="h-full w-full object-cover" fetchPriority="high" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/35 via-transparent to-transparent" aria-hidden />
          </div>
          {/* the rotating badge */}
          <div className="absolute -left-4 top-10 grid h-28 w-28 place-items-center rounded-full bg-cream-50 shadow-card sm:-left-10 sm:h-32 sm:w-32" aria-hidden>
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full motion-safe:animate-[spin_18s_linear_infinite]">
              <defs><path id="circ" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" /></defs>
              <text className="fill-espresso-800 text-[9.5px] font-semibold uppercase" style={{ letterSpacing: '.18em' }}><textPath href="#circ" textLength="236" lengthAdjust="spacingAndGlyphs">{t.hero.badge}</textPath></text>
            </svg>
            <Icon.bean className="h-7 w-7 text-latte-600" />
          </div>
          {/* the price chip */}
          <motion.div className="absolute -bottom-5 right-3 flex items-center gap-3 rounded-2xl bg-cream-50/95 p-2.5 pr-5 shadow-card backdrop-blur sm:-right-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: .9, ease }}>
            <img src={IMG(cap.img)} alt="" className="h-14 w-14 rounded-xl object-cover" />
            <div><p className="text-sm font-semibold text-espresso-900">{t.hero.chip}</p><p className="text-sm text-latte-600">{fmt(cap.p[0])}</p></div>
          </motion.div>
        </motion.div>
      </div>
      <motion.button type="button" onClick={() => go('about')} className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[.22em] text-espresso-700/70 lg:flex" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
        {t.hero.scroll}<span className="relative h-10 w-px overflow-hidden bg-espresso-900/15"><span className="absolute inset-x-0 top-0 h-1/2 bg-espresso-900 motion-safe:animate-[drop_1.8s_ease-in-out_infinite]" /></span>
      </motion.button>
    </section>
  );
}

export function Marquee() {
  const { t } = useStore();
  const row = [...t.marquee, ...t.marquee];
  return (
    <div className="overflow-hidden border-y border-espresso-900/10 bg-espresso-900 py-5 text-cream-100" aria-hidden>
      <div className="flex w-max motion-safe:animate-[marquee_38s_linear_infinite]">
        {[0, 1].map(k => <div key={k} className="flex shrink-0 items-center">{row.map((w, i) => <span key={i} className="flex items-center font-display text-2xl italic sm:text-3xl"><span className="px-7">{w}</span><Icon.bean className="h-5 w-5 text-latte-400" /></span>)}</div>)}
      </div>
    </div>
  );
}
