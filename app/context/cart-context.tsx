import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { MenuItem } from "~/data/menu-items";
import { SITE_CONFIG, formatPrice } from "~/config/site";

export interface CartLine {
  key: string;
  item: MenuItem;
  quantity: number;
  addOns: string[];
}

interface CartContextValue {
  items: CartLine[];
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (item: MenuItem, addOns?: string[]) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  totalCount: number;
  subtotal: number;
  buildOrderMessage: () => string;
}

const STORAGE_KEY = "yasirs_cafe_cart_v1";
const CartContext = createContext<CartContextValue | null>(null);

function makeLineKey(itemId: string, addOns: string[]): string {
  const sorted = [...addOns].sort();
  return `${itemId}::${sorted.join("|")}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // ignore corrupt storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }, [items, hydrated]);

  const addItem = (item: MenuItem, addOns: string[] = []) => {
    const key = makeLineKey(item.id, addOns);
    setItems((prev) => {
      const existing = prev.find((l) => l.key === key);
      if (existing) {
        return prev.map((l) => (l.key === key ? { ...l, quantity: l.quantity + 1 } : l));
      }
      return [...prev, { key, item, quantity: 1, addOns: [...addOns].sort() }];
    });
  };

  const updateQuantity = (key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((l) => (l.key === key ? { ...l, quantity: l.quantity + delta } : l))
        .filter((l) => l.quantity > 0)
    );
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((l) => l.key !== key));
  };

  const clearCart = () => setItems([]);

  const totalCount = items.reduce((sum, l) => sum + l.quantity, 0);
  const subtotal = items.reduce((sum, l) => sum + l.item.price * l.quantity, 0);

  const buildOrderMessage = () => {
    const lines = items.map((l) => {
      const extras = l.addOns.length ? ` (${l.addOns.join(", ")})` : "";
      return `- ${l.quantity}x ${l.item.name}${extras} — ${formatPrice(l.item.price * l.quantity)}`;
    });
    return [
      `Hi ${SITE_CONFIG.brandName}, I'd like to place an order:`,
      "",
      ...lines,
      "",
      `Total: ${formatPrice(subtotal)}`,
    ].join("\n");
  };

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        setIsOpen,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        totalCount,
        subtotal,
        buildOrderMessage,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
