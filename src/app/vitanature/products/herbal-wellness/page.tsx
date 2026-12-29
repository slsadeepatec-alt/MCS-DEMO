import type { Metadata } from 'next';
import { getVitaNatureCategoryBySlug } from '@/data/vitanature';
import { VitaNatureCategoryPage } from '@/components/vitanature/VitaNatureCategoryPage';

const category = getVitaNatureCategoryBySlug('herbal-wellness')!;

export const metadata: Metadata = {
  title: `${category.name} | MCS VitaNature`,
  description: category.description,
  alternates: { canonical: '/vitanature/products/herbal-wellness' },
};

export default function HerbalWellnessPage() {
  return <VitaNatureCategoryPage category={category} />;
}
