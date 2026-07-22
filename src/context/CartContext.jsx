import { createContext, useContext, useMemo, useState, useCallback } from 'react';

const CartContext = createContext(null);

const itemKey = (gameId, capacity) => `${gameId}:${capacity}`;

export function CartProvider({ children }) {
  /** @type {[{ gameId: string, capacity: number }]} */
  const [items, setItems] = useState([]);

  const add = useCallback((gameId, capacity = 2) => {
    setItems((prev) => {
      const exists = prev.some((i) => i.gameId === gameId);
      if (exists) {
        return prev.map((i) =>
          i.gameId === gameId ? { gameId, capacity: Number(capacity) } : i
        );
      }
      return [...prev, { gameId, capacity: Number(capacity) }];
    });
  }, []);

  const remove = useCallback((gameId) => {
    setItems((prev) => prev.filter((i) => i.gameId !== gameId));
  }, []);

  const toggle = useCallback((gameId, capacity = 2) => {
    setItems((prev) => {
      if (prev.some((i) => i.gameId === gameId)) {
        return prev.filter((i) => i.gameId !== gameId);
      }
      return [...prev, { gameId, capacity: Number(capacity) }];
    });
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const has = useCallback(
    (gameId) => items.some((i) => i.gameId === gameId),
    [items]
  );

  const getCapacity = useCallback(
    (gameId) => items.find((i) => i.gameId === gameId)?.capacity,
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      add,
      remove,
      toggle,
      clear,
      has,
      getCapacity,
      count: items.length,
      itemKey,
    }),
    [items, add, remove, toggle, clear, has, getCapacity]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
