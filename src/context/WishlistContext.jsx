import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products.js';

const WishlistContext = createContext(null);
const STORAGE_KEY = 'culturespace_wishlist_v1';

const load = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(load);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(ids)); } catch {}
  }, [ids]);

  const toggle = (productId) => {
    setIds((prev) => prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]);
  };

  const isSaved = (productId) => ids.includes(productId);

  const items = useMemo(() => {
    return ids.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
  }, [ids]);

  const value = { ids, items, count: ids.length, toggle, isSaved, clear: () => setIds([]) };
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
};
