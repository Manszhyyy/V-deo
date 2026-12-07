import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { SHOP, T, byId, sizeLabel, type Lang } from './data';

export type Line = { id: string; size: number | string; q: number }; // product, size (EU or S/M/L), quantity
type Ctx = {
  lang: Lang; setLang: (l: Lang) => void; t: (typeof T)['ru'];
  cart: Line[]; add: (id: string, size: number | string) => void; inc: (i: number, d: number) => void; clear: () => void;
  count: number; total: number; cartOpen: boolean; setCartOpen: (v: boolean) => void; waLink: (text?: string) => string; toast: string | null;
  print: number; showReceipt: () => void; // bump → the receipt prints again
  view: string | null; openView: (id: string) => void; closeView: () => void; // product page, mirrored in the URL hash (#p/<id>) so Back closes it
};
const C = createContext<Ctx | null>(null);
const load = <V,>(k: string, d: V): V => { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as V) : d; } catch { return d; } };
const save = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (load<string>('qadam-lang', 'ru') === 'kk' ? 'kk' : 'ru'));
  const [cart, setCart] = useState<Line[]>(() => load<Line[]>('qadam-cart', []).filter(l => !!byId(l.id)));
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [print, setPrint] = useState(0);
  const fromHash = () => { const m = location.hash.match(/^#p\/(.+)$/); return m && byId(decodeURIComponent(m[1])) ? decodeURIComponent(m[1]) : null; };
  const [view, setView] = useState<string | null>(fromHash);
  const pushed = useRef(false);
  useEffect(() => { const h = () => { const v = fromHash(); setView(v); if (!v) pushed.current = false; }; window.addEventListener('hashchange', h); return () => window.removeEventListener('hashchange', h); }, []);
  const t = T[lang];
  useEffect(() => { document.documentElement.lang = lang; save('qadam-lang', lang); }, [lang]);
  useEffect(() => save('qadam-cart', cart), [cart]);
  useEffect(() => { if (!toast) return; const h = setTimeout(() => setToast(null), 1800); return () => clearTimeout(h); }, [toast]);

  const value = useMemo<Ctx>(() => {
    const count = cart.reduce((a, l) => a + l.q, 0), total = cart.reduce((a, l) => a + l.q * byId(l.id)!.price, 0);
    const order = () => [t.cartUI.hi, ...cart.map(l => `• ${byId(l.id)!.name}, ${t.cartUI.size} ${sizeLabel(byId(l.id)!, l.size)} × ${l.q} — ${(l.q * byId(l.id)!.price).toLocaleString('ru-RU')} ₸`),
      `${t.cartUI.total}: ${total.toLocaleString('ru-RU')} ₸`].join('\n');
    return {
      lang, setLang, t, cart, count, total, cartOpen, setCartOpen, toast, print, view,
      showReceipt: () => { setCartOpen(false); setTimeout(() => { document.getElementById('receipt')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); setPrint(n => n + 1); }, 350); },
      openView: id => { if (pushed.current) history.replaceState(null, '', `#p/${id}`); else { location.hash = `p/${id}`; pushed.current = true; } setView(id); },
      closeView: () => { if (pushed.current) history.back(); else { history.replaceState(null, '', location.pathname + location.search); setView(null); } },
      waLink: (text = order()) => `https://wa.me/${SHOP.phone ?? ''}?text=${encodeURIComponent(text)}`,
      add: (id, size) => { setCart(c => { const i = c.findIndex(l => l.id === id && l.size === size); return i >= 0 ? c.map((l, j) => (j === i ? { ...l, q: l.q + 1 } : l)) : [...c, { id, size, q: 1 }]; }); setToast(t.toast); },
      inc: (i, d) => setCart(c => c.map((l, j) => (j === i ? { ...l, q: l.q + d } : l)).filter(l => l.q > 0)),
      clear: () => setCart([]),
    };
  }, [lang, t, cart, cartOpen, toast, print, view]);
  return <C.Provider value={value}>{children}</C.Provider>;
}
export const useStore = () => { const v = useContext(C); if (!v) throw new Error('StoreProvider missing'); return v; };
