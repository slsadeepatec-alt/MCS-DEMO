'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { DEFAULT_COMMERCE_CONFIG } from '@/lib/commerce/defaults';
import type {
  CommerceConfig,
  CouponCode,
  CouponDivision,
  EditablePortfolioProject,
  EditablePriceItem,
  TravelPlaceRate,
  WelcomePopupConfig,
} from '@/lib/commerce/types';

export interface CouponValidationResult {
  valid: boolean;
  coupon?: CouponCode;
  discountAmountLkr: number;
  finalAmountLkr: number;
  message: string;
}

interface CommerceContextValue {
  popup: WelcomePopupConfig;
  coupons: CouponCode[];
  travelRates: TravelPlaceRate[];
  priceItems: EditablePriceItem[];
  portfolioProjects: EditablePortfolioProject[];
  refresh: () => Promise<void>;
  applyCoupon: (
    code: string,
    amountLkr: number,
    division: CouponDivision
  ) => CouponValidationResult;
  getRateForDestination: (destinationId: string) => TravelPlaceRate | undefined;
}

const STORAGE_KEY = 'mcs_preview_commerce_config_v1';
const CommerceContext = createContext<CommerceContextValue | null>(null);

export function CommerceProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<Pick<
    CommerceConfig,
    'popup' | 'coupons' | 'travelRates' | 'priceItems' | 'portfolioProjects'
  >>({
    popup: DEFAULT_COMMERCE_CONFIG.popup,
    coupons: DEFAULT_COMMERCE_CONFIG.coupons,
    travelRates: DEFAULT_COMMERCE_CONFIG.travelRates,
    priceItems: DEFAULT_COMMERCE_CONFIG.priceItems,
    portfolioProjects: DEFAULT_COMMERCE_CONFIG.portfolioProjects,
  });

  const refresh = useCallback(async () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        setConfig({
          popup: parsed.popup ?? DEFAULT_COMMERCE_CONFIG.popup,
          coupons: Array.isArray(parsed.coupons)
            ? parsed.coupons
            : DEFAULT_COMMERCE_CONFIG.coupons,
          travelRates: Array.isArray(parsed.travelRates)
            ? parsed.travelRates
            : DEFAULT_COMMERCE_CONFIG.travelRates,
          priceItems: Array.isArray(parsed.priceItems)
            ? parsed.priceItems
            : DEFAULT_COMMERCE_CONFIG.priceItems,
          portfolioProjects: Array.isArray(parsed.portfolioProjects)
            ? parsed.portfolioProjects
            : DEFAULT_COMMERCE_CONFIG.portfolioProjects,
        });
      }
    } catch {
      // Keep default config
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const applyCoupon = useCallback(
    (code: string, amountLkr: number, division: CouponDivision): CouponValidationResult => {
      const clean = code.trim().toUpperCase();
      if (!clean) {
        return {
          valid: false,
          discountAmountLkr: 0,
          finalAmountLkr: amountLkr,
          message: 'Please enter a coupon code.',
        };
      }
      const found = config.coupons.find(
        (c) => c.active && c.code.trim().toUpperCase() === clean
      );
      if (!found) {
        return {
          valid: false,
          discountAmountLkr: 0,
          finalAmountLkr: amountLkr,
          message: 'Invalid or inactive coupon code.',
        };
      }
      if (found.expiryDate && new Date(`${found.expiryDate}T23:59:59`).getTime() < Date.now()) {
        return {
          valid: false,
          discountAmountLkr: 0,
          finalAmountLkr: amountLkr,
          message: `Coupon ${found.code} has expired.`,
        };
      }
      if (found.division !== 'all' && found.division !== division) {
        return {
          valid: false,
          discountAmountLkr: 0,
          finalAmountLkr: amountLkr,
          message: `Coupon ${found.code} is only valid for ${found.division.toUpperCase()}.`,
        };
      }
      if (amountLkr < found.minAmount) {
        return {
          valid: false,
          discountAmountLkr: 0,
          finalAmountLkr: amountLkr,
          message: `Minimum amount of LKR ${found.minAmount.toLocaleString()} required for ${found.code}.`,
        };
      }
      const rawDiscount =
        found.discountType === 'percent'
          ? Math.round((amountLkr * found.discountValue) / 100)
          : found.discountValue;
      const discountAmountLkr = Math.min(amountLkr, Math.max(0, rawDiscount));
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
    [config.coupons]
  );

  const getRateForDestination = useCallback(
    (destinationId: string) =>
      config.travelRates.find((r) => r.destinationId === destinationId),
    [config.travelRates]
  );

  const value = useMemo(
    () => ({
      ...config,
      refresh,
      applyCoupon,
      getRateForDestination,
    }),
    [config, refresh, applyCoupon, getRateForDestination]
  );

  return (
    <CommerceContext.Provider value={value}>{children}</CommerceContext.Provider>
  );
}

export function useCommerce(): CommerceContextValue {
  const ctx = useContext(CommerceContext);
  if (!ctx) {
    return {
      popup: DEFAULT_COMMERCE_CONFIG.popup,
      coupons: DEFAULT_COMMERCE_CONFIG.coupons,
      travelRates: DEFAULT_COMMERCE_CONFIG.travelRates,
      priceItems: DEFAULT_COMMERCE_CONFIG.priceItems,
      portfolioProjects: DEFAULT_COMMERCE_CONFIG.portfolioProjects,
      refresh: async () => {},
      applyCoupon: (_code, amountLkr) => ({
        valid: false,
        discountAmountLkr: 0,
        finalAmountLkr: amountLkr,
        message: 'Coupon service unavailable.',
      }),
      getRateForDestination: (id) =>
        DEFAULT_COMMERCE_CONFIG.travelRates.find((r) => r.destinationId === id),
    };
  }
  return ctx;
}
