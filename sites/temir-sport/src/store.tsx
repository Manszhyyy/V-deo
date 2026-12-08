import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { SHOP, T, byId, type Lang } from './data';

export type Line = { id: string; f: number; p: number; q: number }; // product, flavour index, pack index, quantity
type Ctx = {
  lang: Lang; setLang: (l: Lang) => void; t: (typeof T)['ru'];
  cart: Line[]; add: (id: string, f: number, p: number) => void; inc: (i: number, d: number) => void; clear: () => void;
  count: number; total: number; cartOpen: boolean; setCartOpen: (v: boolean) => void; waLink: () => string; toast: string | null;
};
const C = createContext<Ctx | null>(null);
const load = <V,>(k: string, d: V): V => { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as V) : d; } catch { return d; } };
const save = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };
export const linePrice = (l: Line) => byId(l.id)!.packs[l.p][1];

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (load<string>('temir-lang', 'ru') === 'kk' ? 'kk' : 'ru'));
  const [cart, setCart] = useState<Line[]>(() => load<Line[]>('temir-cart', []).filter(l => !!byId(l.id)));
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const t = T[lang];
  useEffect(() => { document.documentElement.lang = lang; save('temir-lang', lang); }, [lang]);
  useEffect(() => save('temir-cart', cart), [cart]);
  useEffect(() => { if (!toast) return; const h = setTimeout(() => setToast(null), 1600); return () => clearTimeout(h); }, [toast]);
  const value = useMemo<Ctx>(() => {
    const count = cart.reduce((a, l) => a + l.q, 0), total = cart.reduce((a, l) => a + l.q * linePrice(l), 0);
    const order = () => [t.cartUI.hi, ...cart.map(l => { const p = byId(l.id)!; return `• ${p.name}, ${p.flavors[l.f][lang]}, ${p.packs[l.p][0]} × ${l.q} — ${(l.q * linePrice(l)).toLocaleString('ru-RU')} ₸`; }),
      `${t.cartUI.total}: ${total.toLocaleString('ru-RU')} ₸`, t.cartUI.pay].join('\n');
    return {
      lang, setLang, t, cart, count, total, cartOpen, setCartOpen, toast,
      waLink: () => `https://wa.me/${SHOP.phone ?? ''}?text=${encodeURIComponent(order())}`,
      add: (id, f, p) => { setCart(c => { const i = c.findIndex(l => l.id === id && l.f === f && l.p === p); return i >= 0 ? c.map((l, j) => (j === i ? { ...l, q: l.q + 1 } : l)) : [...c, { id, f, p, q: 1 }]; }); setToast(t.toast); },
      inc: (i, d) => setCart(c => c.map((l, j) => (j === i ? { ...l, q: l.q + d } : l)).filter(l => l.q > 0)),
      clear: () => setCart([]),
    };
  }, [lang, t, cart, cartOpen, toast]);
  return <C.Provider value={value}>{children}</C.Provider>;
}
export const useStore = () => { const v = useContext(C); if (!v) throw new Error('StoreProvider missing'); return v; };
