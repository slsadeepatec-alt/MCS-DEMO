import type { Metadata } from 'next';
import { EngineeringPageView } from '@/components/cms/EngineeringPageView';

export const metadata: Metadata = {
  title: 'MCS Engineering | MEP, Civil Construction, Solar & Maintenance Sri Lanka',
  description:
    'MCS Engineering is a Sri Lankan Mechanical, Electrical, Plumbing (MEP) and Civil construction company offering design, supply, installation, solar systems, fire protection, steel fabrication, and maintenance.',
  alternates: { canonical: '/engineering' },
};

export default function EngineeringPage() {
  return <EngineeringPageView />;
}
