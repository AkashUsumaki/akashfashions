import * as React from "react";
import { productMap, type Product } from "@/data/catalog";

type CartItem = { productId: string; size: string; qty: number };

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  recent: string[];
  cartCount: number;
  cartTotal: number;
  addToCart: (productId: string, size: string, qty?: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateQty: (productId: string, size: string, qty: number) => void;
  toggleWishlist: (productId: string) => void;
  inWishlist: (productId: string) => boolean;
  trackRecent: (productId: string) => void;
  clearCart: () => void;
}

const StoreContext = React.createContext<StoreContextValue | null>(null);

function loadLS<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function saveLS<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try { window.localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = React.useState<CartItem[]>([]);
  const [wishlist, setWishlist] = React.useState<string[]>([]);
  const [recent, setRecent] = React.useState<string[]>([]);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    setCart(loadLS<CartItem[]>("akash:cart", []));
    setWishlist(loadLS<string[]>("akash:wishlist", []));
    setRecent(loadLS<string[]>("akash:recent", []));
    setHydrated(true);
  }, []);

  React.useEffect(() => { if (hydrated) saveLS("akash:cart", cart); }, [cart, hydrated]);
  React.useEffect(() => { if (hydrated) saveLS("akash:wishlist", wishlist); }, [wishlist, hydrated]);
  React.useEffect(() => { if (hydrated) saveLS("akash:recent", recent); }, [recent, hydrated]);

  const value: StoreContextValue = React.useMemo(() => ({
    cart, wishlist, recent,
    cartCount: cart.reduce((s, c) => s + c.qty, 0),
    cartTotal: cart.reduce((s, c) => {
      const p = productMap[Object.values(productMap).find(p => p.id === c.productId)?.slug ?? ""] as Product | undefined;
      const prod = Object.values(productMap).find(p => p.id === c.productId);
      return s + (prod ? prod.price * c.qty : 0);
    }, 0),
    addToCart: (productId, size, qty = 1) => {
      setCart(prev => {
        const idx = prev.findIndex(i => i.productId === productId && i.size === size);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], qty: next[idx].qty + qty };
          return next;
        }
        return [...prev, { productId, size, qty }];
      });
    },
    removeFromCart: (productId, size) =>
      setCart(prev => prev.filter(i => !(i.productId === productId && i.size === size))),
    updateQty: (productId, size, qty) =>
      setCart(prev => qty <= 0
        ? prev.filter(i => !(i.productId === productId && i.size === size))
        : prev.map(i => i.productId === productId && i.size === size ? { ...i, qty } : i)),
    toggleWishlist: (productId) =>
      setWishlist(prev => prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]),
    inWishlist: (productId) => wishlist.includes(productId),
    trackRecent: (productId) =>
      setRecent(prev => [productId, ...prev.filter(id => id !== productId)].slice(0, 8)),
    clearCart: () => setCart([]),
  }), [cart, wishlist, recent]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = React.useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}