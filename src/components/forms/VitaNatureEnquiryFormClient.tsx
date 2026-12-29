'use client';

import { useSearchParams } from 'next/navigation';
import { ProductEnquiryForm } from '@/components/forms/ProductEnquiryForm';

export function VitaNatureEnquiryFormClient() {
  const params = useSearchParams();
  const rawMarket = params.get('market');
  const defaultMarket =
    rawMarket === 'export' || rawMarket === 'both' ? rawMarket : 'domestic';

  return (
    <ProductEnquiryForm
      key={params.toString()}
      defaultCategory={params.get('category') || 'fruit-products'}
      defaultProductName={params.get('product') || ''}
      defaultMarketType={defaultMarket}
    />
  );
}
