import type { Metadata } from 'next';
import { getVitaNatureCategoryBySlug } from '@/data/vitanature';
import { VitaNatureCategoryPage } from '@/components/vitanature/VitaNatureCategoryPage';

const category = getVitaNatureCategoryBySlug('fruit-products')!;

export const metadata: Metadata = {
  title: `${category.name} | MCS VitaNature`,
  description: category.description,
  alternates: { canonical: '/vitanature/products/fruit-products' },
};

export default function FruitProductsPage() {
  return <VitaNatureCategoryPage category={category} />;
}
