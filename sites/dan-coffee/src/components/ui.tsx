import { motion } from 'framer-motion';
import type { ReactNode, SVGProps } from 'react';

const ease = [0.22, 1, 0.36, 1] as const;
export const fadeUp = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .8, ease } } };

/** Fades its children up the first time they scroll into view */
export function Reveal({ children, delay = 0, className = '', as = 'div' }: { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'li' | 'article' }) {
  const M = motion[as];
  return <M className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -12% 0px' }} variants={fadeUp} transition={{ delay }}>{children}</M>;
}

export function SectionHead({ kick, title, text, center, light }: { kick: string; title: string; text?: string; center?: boolean; light?: boolean }) {
  return (
    <motion.div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`} initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ staggerChildren: .1 }}>
      <motion.p variants={fadeUp} className={`mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[.22em] ${light ? 'text-latte-400' : 'text-latte-600'}`}>
        <span className="h-px w-8 bg-current" aria-hidden />{kick}
      </motion.p>
      <motion.h2 variants={fadeUp} className={`font-display text-[2.6rem] font-semibold leading-[1.02] tracking-[-.01em] sm:text-6xl ${light ? 'text-cream-50' : 'text-espresso-900'}`}>{title}</motion.h2>
      {text && <motion.p variants={fadeUp} className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-cream-200/80' : 'text-espresso-700/80'}`}>{text}</motion.p>}
    </motion.div>
  );
}

type IP = SVGProps<SVGSVGElement>;
const S = (p: IP & { shape: ReactNode }) => { const { shape, ...r } = p; return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden width={20} height={20} {...r}>{shape}</svg>; };
export const Icon = {
  bag: (p: IP) => <S {...p} shape={<><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>} />,
  menu: (p: IP) => <S {...p} shape={<><path d="M4 8h16" /><path d="M4 16h10" /></>} />,
  close: (p: IP) => <S {...p} shape={<><path d="M6 6l12 12" /><path d="M18 6 6 18" /></>} />,
  arrow: (p: IP) => <S {...p} shape={<><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>} />,
  back: (p: IP) => <S {...p} shape={<><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></>} />,
  plus: (p: IP) => <S {...p} shape={<><path d="M12 5v14" /><path d="M5 12h14" /></>} />,
  minus: (p: IP) => <S {...p} shape={<path d="M5 12h14" />} />,
  check: (p: IP) => <S {...p} shape={<path d="m5 12 4.5 4.5L19 7" />} />,
  bean: (p: IP) => <S {...p} shape={<><ellipse cx="12" cy="12" rx="6" ry="8.5" transform="rotate(35 12 12)" /><path d="M9 6.5c3 2.5 3 8.5 6 11" /></>} />,
  oven: (p: IP) => <S {...p} shape={<><path d="M4 15c0-5 3.6-9 8-9s8 4 8 9" /><path d="M3 15h18" /><path d="M8.5 15c0-2.5 1.5-5 3.5-5s3.5 2.5 3.5 5" /></>} />,
  clock: (p: IP) => <S {...p} shape={<><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>} />,
  pin: (p: IP) => <S {...p} shape={<><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>} />,
  link: (p: IP) => <S {...p} shape={<><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>} />,
  wa: (p: IP) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden width={20} height={20} {...p}><path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.3 21.8l4.9-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.8c-1.5 0-3-.4-4.2-1.2l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.9 2c0 1.2.9 2.4 1 2.5.1.2 1.8 2.7 4.3 3.8 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2l-.6-.3Z" /></svg>,
  tg: (p: IP) => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden width={20} height={20} {...p}><path d="M21.5 4.3 18.3 19.6c-.2 1-.9 1.3-1.8.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2l-11 6.9-4.7-1.5c-1-.3-1-1 .2-1.5l18.5-7.1c.9-.3 1.6.2 1.3 1.5Z" /></svg>,
  ig: (p: IP) => <S {...p} shape={<><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".8" fill="currentColor" /></>} />,
};

/** Primary pill button with a soft sheen on hover */
export function Button({ children, href, onClick, variant = 'dark', className = '', external, label }: { children: ReactNode; href?: string; onClick?: () => void; variant?: 'dark' | 'light' | 'ghost' | 'wa'; className?: string; external?: boolean; label?: string }) {
  const v = { dark: 'bg-espresso-900 text-cream-50 hover:bg-espresso-800', light: 'bg-cream-50 text-espresso-900 hover:bg-white', ghost: 'border border-espresso-900/20 text-espresso-900 hover:border-espresso-900/50 hover:bg-espresso-900/[.04]', wa: 'bg-[#1f9d55] text-white hover:bg-[#1b8a4b]' }[variant];
  const cls = `group relative inline-flex min-h-[52px] items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 text-[15px] font-semibold transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-card active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-latte-500 ${v} ${className}`;
  const inner = <><span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/20 opacity-0 transition-all duration-700 ease-out group-hover:left-[120%] group-hover:opacity-100" aria-hidden />{children}</>;
  return href
    ? <a href={href} className={cls} aria-label={label} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} onClick={onClick}>{inner}</a>
    : <button type="button" className={cls} aria-label={label} onClick={onClick}>{inner}</button>;
}
