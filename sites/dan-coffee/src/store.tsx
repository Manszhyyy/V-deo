import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { CAFE, T, byId, type Lang } from './data';

export type Line = { id: string; s: number; q: number }; // item, size index, quantity
type Ctx = {
  lang: Lang; setLang: (l: Lang) => void; t: (typeof T)['ru'];
  cart: Line[]; add: (id: string, s: number) => void; inc: (i: number, d: number) => void; clear: () => void;
  count: number; total: number; cartOpen: boolean; setCartOpen: (v: boolean) => void; waLink: (text?: string) => string; orderText: () => string;
  toast: string | null;
};
const C = createContext<Ctx | null>(null);
const load = <V,>(k: string, d: V): V => { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as V) : d; } catch { return d; } };
const save = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lang, setLangS] = useState<Lang>(() => (load<string>('dan-lang', 'ru') === 'kk' ? 'kk' : 'ru'));
  const [cart, setCart] = useState<Line[]>(() => load<Line[]>('dan-cart', []).filter(l => { try { return !!byId(l.id); } catch { return false; } }));
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const t = T[lang];

  useEffect(() => { document.documentElement.lang = lang === 'kk' ? 'kk' : 'ru'; save('dan-lang', lang); }, [lang]);
  useEffect(() => save('dan-cart', cart), [cart]);
  useEffect(() => { if (!toast) return; const h = setTimeout(() => setToast(null), 1800); return () => clearTimeout(h); }, [toast]);

  const value = useMemo<Ctx>(() => {
    const price = (l: Line) => byId(l.id).p[l.s] ?? byId(l.id).p[0];
    const count = cart.reduce((a, l) => a + l.q, 0), total = cart.reduce((a, l) => a + l.q * price(l), 0);
    const orderText = () => {
      const lines = cart.map(l => { const it = byId(l.id); const sz = it.p.length > 1 ? ` (${'SML'[l.s]})` : ''; return `• ${it[lang][0]}${sz} × ${l.q} — ${(l.q * price(l)).toLocaleString('ru-RU')} ₸`; });
      return [t.cartUI.hi, ...lines, `${t.cartUI.sum}: ${total.toLocaleString('ru-RU')} ₸`].join('\n');
    };
    // with a phone the message goes to the café; without one (demo) WhatsApp asks whom to send it to
    const waLink = (text = orderText()) => `https://wa.me/${CAFE.phone ?? ''}?text=${encodeURIComponent(text)}`;
    return {
      lang, setLang: setLangS, t, cart, cartOpen, setCartOpen, count, total, orderText, waLink, toast,
      add: (id, s) => { setCart(c => { const i = c.findIndex(l => l.id === id && l.s === s); if (i >= 0) return c.map((l, j) => (j === i ? { ...l, q: l.q + 1 } : l)); return [...c, { id, s, q: 1 }]; }); setToast(t.addedToast); },
      inc: (i, d) => setCart(c => c.map((l, j) => (j === i ? { ...l, q: l.q + d } : l)).filter(l => l.q > 0)),
      clear: () => setCart([]),
    };
  }, [lang, t, cart, cartOpen, toast]);
  return <C.Provider value={value}>{children}</C.Provider>;
}
export const useStore = () => { const v = useContext(C); if (!v) throw new Error('StoreProvider missing'); return v; };
