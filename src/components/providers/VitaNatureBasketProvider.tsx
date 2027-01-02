'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { VitaNatureProduct } from '@/types';

export interface BasketItem {
  id: string;
  slug: string;
  name: string;
  categoryName: string;
  image: string;
  netWeight: string | null;
  priceLkr: number;
  quantity: number;
}

interface BasketContextValue {
  items: BasketItem[];
  totalCount: number;
  subtotalLkr: number;
  isOpen: boolean;
  openBasket: () => void;
  closeBasket: () => void;
  addItem: (product: VitaNatureProduct, qty?: number) => void;
  updateQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  clearBasket: () => void;
}

const STORAGE_KEY = 'mcs_vitanature_basket_v1';
const BasketContext = createContext<BasketContextValue | null>(null);

export function VitaNatureBasketProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [items, setItems] = useState<BasketItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let mounted = true;
    queueMicrotask(() => {
      if (!mounted) return;
      try {
        const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        if (Array.isArray(parsed)) {
          setItems(parsed.filter(item => item && typeof item.id === 'string' &&
            Number.isSafeInteger(item.quantity) && item.quantity > 0));
        }
      } catch {
        // Storage is optional.
      } finally {
        setHydrated(true);
      }
    });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore
    }
  }, [items, hydrated]);

  const addItem = useCallback((product: VitaNatureProduct, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          categoryName: product.categoryName,
          image: product.image,
          netWeight: product.netWeight,
          priceLkr: Number(product.priceLkr ?? 0),
          quantity: qty,
        },
      ];
    });
  }, []);

  const updateQty = useCallback((id: string, qty: number) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity: qty } : i))
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearBasket = useCallback(() => setItems([]), []);
  const openBasket = useCallback(() => setIsOpen(true), []);
  const closeBasket = useCallback(() => setIsOpen(false), []);

  const totalCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );
  const subtotalLkr = useMemo(
    () => items.reduce((sum, i) => sum + i.priceLkr * i.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      totalCount,
      subtotalLkr,
      isOpen,
      openBasket,
      closeBasket,
      addItem,
      updateQty,
      removeItem,
      clearBasket,
    }),
    [
      items,
      totalCount,
      subtotalLkr,
      isOpen,
      openBasket,
      closeBasket,
      addItem,
      updateQty,
      removeItem,
      clearBasket,
    ]
  );

  return (
    <BasketContext.Provider value={value}>{children}</BasketContext.Provider>
  );
}

export function useVitaNatureBasket(): BasketContextValue {
  const ctx = useContext(BasketContext);
  if (!ctx) {
    return {
      items: [],
      totalCount: 0,
      subtotalLkr: 0,
      isOpen: false,
      openBasket: () => {},
      closeBasket: () => {},
      addItem: () => {},
      updateQty: () => {},
      removeItem: () => {},
      clearBasket: () => {},
    };
  }
  return ctx;
}
