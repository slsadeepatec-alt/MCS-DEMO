import type { Metadata } from 'next';
import { AboutPageView } from '@/components/cms/AboutPageView';

export const metadata: Metadata = {
  title: 'About MCS Group',
  description:
    'Learn about MCS Group Sri Lanka, our vision, mission, core values, organisational structure, and business divisions: MCS Engineering, MCS Ceylon Travels, and MCS VitaNature.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return <AboutPageView />;
}
