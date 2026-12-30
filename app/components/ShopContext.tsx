"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type ShopState = {
  cart: Record<string, number>;
  count: number;
  add: (id: string) => void;
  query: string;
  setQuery: (q: string) => void;
};

const ShopContext = createContext<ShopState | null>(null);

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [query, setQuery] = useState("");

  const add = useCallback((id: string) => {
    setCart((prev) => ({ ...prev, [id]: Math.min((prev[id] ?? 0) + 1, 9) }));
  }, []);

  const value = useMemo<ShopState>(
    () => ({
      cart,
      add,
      query,
      setQuery,
      count: Object.values(cart).reduce((s, n) => s + n, 0),
    }),
    [cart, add, query],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
}
