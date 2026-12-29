import type { Metadata } from 'next';
import { getVitaNatureCategoryBySlug } from '@/data/vitanature';
import { VitaNatureCategoryPage } from '@/components/vitanature/VitaNatureCategoryPage';

const category = getVitaNatureCategoryBySlug('green-nutrition')!;

export const metadata: Metadata = {
  title: `${category.name} | MCS VitaNature`,
  description: category.description,
  alternates: { canonical: '/vitanature/products/green-nutrition' },
};

export default function GreenNutritionPage() {
  return <VitaNatureCategoryPage category={category} />;
}
