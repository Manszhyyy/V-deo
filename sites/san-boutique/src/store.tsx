import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { SHOP, T, byId, type Lang } from './data';

export type Line = { id: string; c: number; s: string; q: number }; // item, colour index, size, quantity
type Ctx = {
  lang: Lang; setLang: (l: Lang) => void; t: (typeof T)['ru'];
  cart: Line[]; add: (id: string, c: number, s: string) => void; inc: (i: number, d: number) => void; clear: () => void;
  count: number; total: number; cartOpen: boolean; setCartOpen: (v: boolean) => void; waLink: () => string;
};
const C = createContext<Ctx | null>(null);
const load = <V,>(k: string, d: V): V => { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as V) : d; } catch { return d; } };
const save = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (load<string>('san-lang', 'ru') === 'kk' ? 'kk' : 'ru'));
  const [cart, setCart] = useState<Line[]>(() => load<Line[]>('san-cart', []).filter(l => !!byId(l.id)));
  const [cartOpen, setCartOpen] = useState(false);
  const t = T[lang];
  useEffect(() => { document.documentElement.lang = lang; save('san-lang', lang); }, [lang]);
  useEffect(() => save('san-cart', cart), [cart]);
  const value = useMemo<Ctx>(() => {
    const count = cart.reduce((a, l) => a + l.q, 0), total = cart.reduce((a, l) => a + l.q * byId(l.id)!.price, 0);
    const order = () => [t.cartUI.hi, ...cart.map(l => { const it = byId(l.id)!; return `• ${it.name[lang]}, ${it.colors[l.c][2][lang]}, ${l.s} × ${l.q} — ${(l.q * it.price).toLocaleString('ru-RU')} ₸`; }),
      `${t.cartUI.total}: ${total.toLocaleString('ru-RU')} ₸`, t.cartUI.pay].join('\n');
    return {
      lang, setLang, t, cart, count, total, cartOpen, setCartOpen,
      waLink: () => `https://wa.me/${SHOP.phone ?? ''}?text=${encodeURIComponent(order())}`,
      add: (id, c, s) => setCart(cc => { const i = cc.findIndex(l => l.id === id && l.c === c && l.s === s); return i >= 0 ? cc.map((l, j) => (j === i ? { ...l, q: l.q + 1 } : l)) : [...cc, { id, c, s, q: 1 }]; }),
      inc: (i, d) => setCart(cc => cc.map((l, j) => (j === i ? { ...l, q: l.q + d } : l)).filter(l => l.q > 0)),
      clear: () => setCart([]),
    };
  }, [lang, t, cart, cartOpen]);
  return <C.Provider value={value}>{children}</C.Provider>;
}
export const useStore = () => { const v = useContext(C); if (!v) throw new Error('StoreProvider missing'); return v; };
