import type { Metadata } from 'next';
import { DgEngineeringPageView } from '@/components/cms/DgEngineeringPageView';

export const metadata: Metadata = {
  title: 'D&G Engineering | HVAC Design, Installation, Testing & Commissioning',
  description:
    'D&G Engineering — A Member of MCS Group. Specialised HVAC engineering solutions covering system design, installation, testing, commissioning and maintenance across Sri Lanka.',
};

export default function DgEngineeringPage() {
  return <DgEngineeringPageView />;
}
