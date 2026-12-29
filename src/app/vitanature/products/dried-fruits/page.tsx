import type { Metadata } from 'next';
import { getVitaNatureCategoryBySlug } from '@/data/vitanature';
import { VitaNatureCategoryPage } from '@/components/vitanature/VitaNatureCategoryPage';

const category = getVitaNatureCategoryBySlug('dried-fruits')!;

export const metadata: Metadata = {
  title: `${category.name} | MCS VitaNature`,
  description: category.description,
  alternates: { canonical: '/vitanature/products/dried-fruits' },
};

export default function DriedFruitsPage() {
  return <VitaNatureCategoryPage category={category} />;
}
