import type { Metadata } from 'next';
import { getVitaNatureCategoryBySlug } from '@/data/vitanature';
import { VitaNatureCategoryPage } from '@/components/vitanature/VitaNatureCategoryPage';

const category = getVitaNatureCategoryBySlug('fruit-powders')!;

export const metadata: Metadata = {
  title: `${category.name} | MCS VitaNature`,
  description: category.description,
  alternates: { canonical: '/vitanature/products/fruit-powders' },
};

export default function FruitPowdersPage() {
  return <VitaNatureCategoryPage category={category} />;
}
