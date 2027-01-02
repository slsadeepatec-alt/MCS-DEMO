import type { Metadata } from 'next';
import { HomePageView } from '@/components/cms/HomePageView';

export const metadata: Metadata = {
  title: { absolute: 'MCS Group Sri Lanka | Engineering, Travel, HVAC & Education' },
  description:
    'Explore MCS Engineering, Ceylon Travels, D&G Engineering and Artha Academy in Sri Lanka, and learn about the proposed VitaNature division.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return <HomePageView />;
}
