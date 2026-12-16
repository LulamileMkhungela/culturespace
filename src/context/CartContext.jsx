import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { fromMinorUnits, toMinorUnits } from '../utils/format.js';

const CartContext = createContext(null);
const STORAGE_KEY = 'culturespace_cart_v1';

const loadCart = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const showToast = (message) => setToast({ id: Date.now(), message });

  const addItem = (product, { size = 'One Size', color = 'Default', qty = 1 } = {}) => {
    setItems((prev) => {
      const key = `${product.id}__${size}__${color}`;
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.images[0],
          size,
          color,
          qty,
          category: product.category,
        },
      ];
    });
    setIsCartOpen(true);
    showToast(`${product.name} added to your bag`);
  };

  const removeItem = (key) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  };

  const updateQty = (key, qty) => {
    const next = Math.max(1, Math.min(99, qty));
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty: next } : i)));
  };

  const clearCart = () => setItems([]);

  const count = useMemo(() => items.reduce((s, i) => s + i.qty, 0), [items]);
  const subtotal = useMemo(() => fromMinorUnits(items.reduce((sum, item) => sum + toMinorUnits(item.price) * item.qty, 0)), [items]);

  const value = {
    items,
    count,
    subtotal,
    isCartOpen,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    toggleCart: () => setIsCartOpen((v) => !v),
    addItem,
    removeItem,
    updateQty,
    clearCart,
    toast,
    showToast,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
