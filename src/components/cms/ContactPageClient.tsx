'use client';

import { useSearchParams } from 'next/navigation';
import { ContactPageView } from '@/components/cms/ContactPageView';
import { BusinessDivision } from '@/types';

export function ContactPageClient() {
  const params = useSearchParams();
  const rawDivision = params.get('division');
  const defaultDivision: BusinessDivision =
    rawDivision === 'travels' ||
    rawDivision === 'vitanature' ||
    rawDivision === 'group'
      ? rawDivision
      : 'engineering';
  const rawMarket = params.get('market');
  const defaultMarketType =
    rawMarket === 'export' || rawMarket === 'both' ? rawMarket : 'domestic';

  return (
    <ContactPageView
      key={params.toString()}
      defaultDivision={defaultDivision}
      defaultSubject={params.get('subject') ?? ''}
      defaultServiceSlug={params.get('service') ?? ''}
      defaultCategory={params.get('category') ?? ''}
      defaultDestination={params.get('destination') ?? ''}
      defaultPackageSlug={params.get('package') ?? ''}
      defaultProductName={params.get('product') ?? ''}
      defaultMarketType={defaultMarketType}
    />
  );
}
