import type { Metadata } from 'next';
import { ArthaAcademyPageView } from '@/components/cms/ArthaAcademyPageView';

export const metadata: Metadata = {
  title: 'Artha Academy | Mathematics Classes & Technical Certificate Courses',
  description:
    'Artha Academy — An Education & Technical Training Initiative of MCS Group of Companies. Mathematics Classes (Grades 6–11) and AC & Electrical Technician Certificate Courses. Contact 076 767 0510.',
};

export default function ArthaAcademyPage() {
  return <ArthaAcademyPageView />;
}
