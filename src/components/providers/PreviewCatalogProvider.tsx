'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { INITIAL_VITANATURE_PRODUCTS } from '@/data/vitanature';
import type { VitaNatureProduct } from '@/types';

export interface DemoCoupon {
  id: string;
  code: string;
  label: string;
  discountType: 'percent' | 'fixed';
  discountValue: number;
  minAmount: number;
  active: boolean;
}

export interface CouponValidationResult {
  valid: boolean;
  coupon?: DemoCoupon;
  discountAmountLkr: number;
  finalAmountLkr: number;
  message: string;
}

const PRODUCTS_KEY = 'mcs_preview_vitanature_products_v1';
const COUPONS_KEY = 'mcs_preview_coupons_v1';

export const DEFAULT_DEMO_COUPONS: DemoCoupon[] = [
  {
    id: 'cpn-vita12',
    code: 'VITA12',
    label: 'VitaNature Launch 12% Off',
    discountType: 'percent',
    discountValue: 12,
    minAmount: 500,
    active: true,
  },
  {
    id: 'cpn-mcs10',
    code: 'MCS10',
    label: 'MCS Welcome 10% Off',
    discountType: 'percent',
    discountValue: 10,
    minAmount: 500,
    active: true,
  },
  {
    id: 'cpn-save250',
    code: 'SAVE250',
    label: 'Flat LKR 250 Off',
    discountType: 'fixed',
    discountValue: 250,
    minAmount: 1000,
    active: true,
  },
];

interface PreviewCatalogContextValue {
  products: VitaNatureProduct[];
  coupons: DemoCoupon[];
  updateProduct: (id: string, patch: Partial<VitaNatureProduct>) => void;
  addProduct: (product: VitaNatureProduct) => void;
  deleteProduct: (id: string) => void;
  setCoupons: (next: DemoCoupon[]) => void;
  resetAll: () => void;
  getProductsByCategory: (categorySlug: string) => VitaNatureProduct[];
  getProductBySlug: (slug: string) => VitaNatureProduct | undefined;
  applyCoupon: (code: string, amountLkr: number) => CouponValidationResult;
}

const PreviewCatalogContext = createContext<PreviewCatalogContextValue | null>(null);

export function PreviewCatalogProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<VitaNatureProduct[]>(
    INITIAL_VITANATURE_PRODUCTS
  );
  const [coupons, setCouponsState] = useState<DemoCoupon[]>(DEFAULT_DEMO_COUPONS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let mounted = true;
    queueMicrotask(() => {
      if (!mounted) return;
        try {
          const savedProds = localStorage.getItem(PRODUCTS_KEY);
          if (savedProds) {
            const parsed = JSON.parse(savedProds);
            if (Array.isArray(parsed)) {
              setProducts(parsed);
            }
          }
          const savedCoupons = localStorage.getItem(COUPONS_KEY);
          if (savedCoupons) {
            const parsed = JSON.parse(savedCoupons);
            if (Array.isArray(parsed)) {
              setCouponsState(parsed);
            }
          }
        } catch {
          // Ignore storage errors
        } finally {
          setHydrated(true);
        }
    });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    } catch {
      // Ignore quota errors
    }
  }, [products, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(COUPONS_KEY, JSON.stringify(coupons));
    } catch {
      // Ignore quota errors
    }
  }, [coupons, hydrated]);

  const updateProduct = useCallback(
    (id: string, patch: Partial<VitaNatureProduct>) => {
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...patch } : p))
      );
    },
    []
  );

  const addProduct = useCallback((product: VitaNatureProduct) => {
    setProducts((prev) => [product, ...prev]);
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const setCoupons = useCallback((next: DemoCoupon[]) => {
    setCouponsState(next);
  }, []);

  const resetAll = useCallback(() => {
    setProducts(INITIAL_VITANATURE_PRODUCTS);
    setCouponsState(DEFAULT_DEMO_COUPONS);
    try {
      localStorage.removeItem(PRODUCTS_KEY);
      localStorage.removeItem(COUPONS_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const getProductsByCategory = useCallback(
    (categorySlug: string) =>
      products.filter((p) => p.categorySlug === categorySlug),
    [products]
  );

  const getProductBySlug = useCallback(
    (slug: string) => products.find((p) => p.slug === slug),
    [products]
  );

  const applyCoupon = useCallback(
    (code: string, amountLkr: number): CouponValidationResult => {
      const clean = code.trim().toUpperCase();
      if (!clean) {
        return {
          valid: false,
          discountAmountLkr: 0,
          finalAmountLkr: amountLkr,
          message: 'Please enter a discount code.',
        };
      }
      const found = coupons.find(
        (c) => c.active && c.code.trim().toUpperCase() === clean
      );
      if (!found) {
        return {
          valid: false,
          discountAmountLkr: 0,
          finalAmountLkr: amountLkr,
          message: 'Invalid or inactive discount code.',
        };
      }
      if (amountLkr < found.minAmount) {
        return {
          valid: false,
          discountAmountLkr: 0,
          finalAmountLkr: amountLkr,
          message: `Minimum order of LKR ${found.minAmount.toLocaleString()} required for ${found.code}.`,
        };
      }
      const raw =
        found.discountType === 'percent'
          ? Math.round((amountLkr * found.discountValue) / 100)
          : found.discountValue;
      const discountAmountLkr = Math.min(amountLkr, Math.max(0, raw));
      return {
        valid: true,
        coupon: found,
        discountAmountLkr,
        finalAmountLkr: Math.max(0, amountLkr - discountAmountLkr),
        message: `${found.code} applied: ${
          found.discountType === 'percent'
            ? `${found.discountValue}% off`
            : `LKR ${found.discountValue.toLocaleString()} off`
        } (-LKR ${discountAmountLkr.toLocaleString()})`,
      };
    },
    [coupons]
  );

  const value = useMemo(
    () => ({
      products,
      coupons,
      updateProduct,
      addProduct,
      deleteProduct,
      setCoupons,
      resetAll,
      getProductsByCategory,
      getProductBySlug,
      applyCoupon,
    }),
    [
      products,
      coupons,
      updateProduct,
      addProduct,
      deleteProduct,
      setCoupons,
      resetAll,
      getProductsByCategory,
      getProductBySlug,
      applyCoupon,
    ]
  );

  return (
    <PreviewCatalogContext.Provider value={value}>
      {children}
    </PreviewCatalogContext.Provider>
  );
}

export function usePreviewCatalog(): PreviewCatalogContextValue {
  const ctx = useContext(PreviewCatalogContext);
  if (!ctx) {
    return {
      products: INITIAL_VITANATURE_PRODUCTS,
      coupons: DEFAULT_DEMO_COUPONS,
      updateProduct: () => {},
      addProduct: () => {},
      deleteProduct: () => {},
      setCoupons: () => {},
      resetAll: () => {},
      getProductsByCategory: (slug) =>
        INITIAL_VITANATURE_PRODUCTS.filter((p) => p.categorySlug === slug),
      getProductBySlug: (slug) =>
        INITIAL_VITANATURE_PRODUCTS.find((p) => p.slug === slug),
      applyCoupon: (_code, amountLkr) => ({
        valid: false,
        discountAmountLkr: 0,
        finalAmountLkr: amountLkr,
        message: 'Discount service unavailable.',
      }),
    };
  }
  return ctx;
}
