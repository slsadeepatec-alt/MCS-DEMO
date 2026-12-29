import type { Metadata } from 'next';
import { TravelsPageView } from '@/components/cms/TravelsPageView';

export const metadata: Metadata = {
  title: 'MCS Ceylon Travels | Sri Lanka Tourism & Senior Citizen Tours',
  description:
    'Explore Sri Lanka with MCS Ceylon Travels — senior citizen tourism, domestic & inbound tours, Buddhist pilgrimages, cultural heritage, wildlife safaris, hill country & beach holidays.',
  alternates: { canonical: '/travels' },
};

export default function TravelsPage() {
  return <TravelsPageView />;
}
