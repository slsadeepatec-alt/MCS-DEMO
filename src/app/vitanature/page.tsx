import type { Metadata } from 'next';
import { VitaNaturePageView } from '@/components/cms/VitaNaturePageView';

export const metadata: Metadata = {
  title: 'MCS VitaNature – Natural Foods, Nutrition & Wellness',
  description:
    'Proposed MCS Group division focused on Sri Lankan tropical fruit products, dried fruits, fruit powders, natural beverages, green nutrition powders, and herbal wellness.',
  alternates: { canonical: '/vitanature' },
};

export default function VitaNaturePage() {
  return <VitaNaturePageView />;
}
