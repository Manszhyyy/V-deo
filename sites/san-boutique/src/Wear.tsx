import type { Item } from './data';
// A real photo on a wooden hanger. A tint dyes the garment in place: a colour layer cut to the photo's own shape, blended with "multiply" (realistic on light fabrics).
export function Hanger({ clip }: { clip?: boolean }) {
  return <svg viewBox="0 0 200 70" className="relative z-10 mx-auto -mb-[9%] block w-[74%]" aria-hidden>
    <defs><linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c99a62" /><stop offset="1" stopColor="#8a5f34" /></linearGradient>
      <linearGradient id="brass" x1="0" x2="1"><stop offset="0" stopColor="#8a7a5a" /><stop offset=".5" stopColor="#e8d8a8" /><stop offset="1" stopColor="#7a6a48" /></linearGradient></defs>
    <path d="M100 34 L100 16 Q100 4 110 5 Q119 7 116 16" fill="none" stroke="url(#brass)" strokeWidth="4.5" strokeLinecap="round" />
    {clip ? <><path d="M30 50 Q100 30 170 50" fill="none" stroke="url(#wood)" strokeWidth="9" strokeLinecap="round" /><rect x="44" y="48" width="10" height="20" rx="2" fill="#5a5e68" /><rect x="146" y="48" width="10" height="20" rx="2" fill="#5a5e68" /></>
      : <path d="M18 62 Q22 52 40 47 L100 32 L160 47 Q178 52 182 62" fill="none" stroke="url(#wood)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />}
  </svg>;
}
export function Wear({ it, c = 0, hanger = true, className = '', fit = false }: { it: Item; c?: number; hanger?: boolean; className?: string; fit?: boolean }) {
  const src = `./img/${it.img}`, tint = it.colors[c]?.[1];
  const mask = { WebkitMaskImage: `url(${src})`, maskImage: `url(${src})`, WebkitMaskSize: '100% 100%', maskSize: '100% 100%' } as React.CSSProperties;
  return <div className={fit ? `flex h-full items-center justify-center ${className}` : className}>
    {hanger && <Hanger clip={it.clip} />}
    <div className={fit ? 'relative h-full' : 'relative'}>
      <img src={src} alt={it.name.ru} draggable={false} className={`block select-none drop-shadow-[0_22px_18px_rgba(0,0,0,.18)] ${fit ? 'h-full w-auto' : 'w-full'}`} />
      <div className="pointer-events-none absolute inset-0 transition-[background-color,opacity] duration-500" style={{ ...mask, backgroundColor: tint ?? 'transparent', mixBlendMode: 'multiply', opacity: tint ? 1 : 0 }} />
    </div>
  </div>;
}
