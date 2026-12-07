import { motion, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef } from 'react';
import { CAFE, IMG } from '../data';
import { useStore } from '../store';
import { Button, Icon } from './ui';
import type { Go } from './Header';

gsap.registerPlugin(ScrollTrigger);
const ease = [0.22, 1, 0.36, 1] as const;

/** Full-screen, cinematic: the photo slowly zooms in, the title rises out of masks, a gold line draws itself */
export function Hero({ go }: { go: Go }) {
  const { t, waLink, lang } = useStore();
  const root = useRef<HTMLElement>(null), img = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useLayoutEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(img.current, { scale: 1.18 }, { scale: 1.04, duration: 3.2, ease: 'power2.out' });   // the slow "camera" settle on load
      gsap.to(img.current, { yPercent: 18, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero-copy', { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: '80% top', scrub: true } });
      gsap.to('.hero-shade', { opacity: .92, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
    }, root);
    return () => ctx.revert();
  }, [reduce]);
  const lines = [t.hero.l1, t.hero.l2, t.hero.l3];

  return (
    <section ref={root} id="top" className="relative flex min-h-[100svh] items-end overflow-hidden">
      <div ref={img} className="absolute inset-0 will-change-transform"><img src={IMG('hero')} alt="" className="h-full w-full object-cover object-[60%_40%]" fetchPriority="high" /></div>
      <div className="hero-shade absolute inset-0 bg-ink-950 opacity-40" aria-hidden />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,9,7,.55)_0%,rgba(11,9,7,.1)_35%,rgba(11,9,7,.75)_75%,#0b0907_100%)]" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_30%,rgba(209,170,106,.18),transparent)]" aria-hidden />
      {/* a thin gold frame, like a print in a gallery */}
      <motion.div className="pointer-events-none absolute inset-3 rounded-[28px] border border-gold-400/25 sm:inset-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1.2 }} aria-hidden />

      <div className="hero-copy relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-32 sm:px-10 sm:pb-24">
        <motion.p className="kicker mb-7" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .5, duration: .9, ease }}>
          <motion.span className="h-px w-12 origin-left bg-gold-400" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: .6, duration: 1.1, ease }} aria-hidden />{t.hero.kick}
        </motion.p>
        <h1 key={lang} className="font-display text-[3.6rem] font-medium leading-[.9] tracking-[-.02em] text-bone-50 sm:text-[6.2rem] lg:text-[8.4rem]">
          {lines.map((l, i) => (
            <span key={i} className="block overflow-hidden pb-[.06em]">
              <motion.span className={`block ${i === 2 ? 'gold-text italic' : ''}`} initial={{ y: '110%', rotate: 2 }} animate={{ y: 0, rotate: 0 }} transition={{ delay: .7 + i * .14, duration: 1.3, ease }}>{l}</motion.span>
            </span>
          ))}
        </h1>
        <div className="mt-9 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <motion.p className="max-w-md text-base leading-relaxed text-bone-200 sm:text-lg" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25, duration: 1, ease }}>{t.hero.lead}</motion.p>
          <motion.div className="flex flex-col gap-3 sm:flex-row" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 1, ease }}>
            <Button onClick={() => go('menu')}>{t.hero.cta1}<Icon.arrow className="transition-transform duration-300 group-hover:translate-x-1" /></Button>
            <Button variant="ghost" href={waLink(t.cartUI.hi)} external><Icon.wa className="text-[#25d366]" />{t.hero.cta2}</Button>
          </motion.div>
        </div>
      </div>

      <motion.div className="absolute right-8 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-4 text-[10px] font-semibold uppercase tracking-[.4em] text-gold-300/80 [writing-mode:vertical-rl] xl:flex" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} aria-hidden>
        {CAFE.name} · coffee & bakery · Астана
      </motion.div>
      <motion.button type="button" onClick={() => go('about')} className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-[10px] font-semibold uppercase tracking-[.32em] text-bone-300 lg:flex" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
        {t.hero.scroll}<span className="relative h-12 w-px overflow-hidden bg-bone-50/15"><span className="absolute inset-x-0 top-0 h-1/2 bg-gold-400 motion-safe:animate-[drop_1.8s_ease-in-out_infinite]" /></span>
      </motion.button>
    </section>
  );
}

export function Marquee() {
  const { t } = useStore();
  const row = [...t.marquee, ...t.marquee];
  return (
    <div className="relative overflow-hidden border-y border-gold-400/15 bg-ink-950 py-7" aria-hidden>
      <div className="flex w-max motion-safe:animate-[marquee_45s_linear_infinite]">
        {[0, 1].map(k => <div key={k} className="flex shrink-0 items-center">{row.map((w, i) => (
          <span key={i} className="flex items-center font-display text-3xl italic sm:text-5xl">
            <span className={`px-8 ${i % 2 ? 'text-transparent [-webkit-text-stroke:1px_rgba(209,170,106,.7)]' : 'gold-text'}`}>{w}</span><span className="text-xl text-gold-500">✦</span>
          </span>))}</div>)}
      </div>
    </div>
  );
}
