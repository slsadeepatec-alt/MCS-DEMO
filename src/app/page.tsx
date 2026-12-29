import type { Metadata } from 'next';
import { HomePageView } from '@/components/cms/HomePageView';

export const metadata: Metadata = {
  title: 'MCS Group Sri Lanka | Engineering, Construction & Ceylon Travels',
  description:
    'MCS Group delivers professional MEP & civil engineering solutions through MCS Engineering and comfortable Sri Lankan tourism & senior citizen travel through MCS Ceylon Travels.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return <HomePageView />;
}
