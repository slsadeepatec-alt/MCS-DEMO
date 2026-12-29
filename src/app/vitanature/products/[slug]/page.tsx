import type { Metadata } from 'next';
import { Leaf } from 'lucide-react';
import {
  INITIAL_VITANATURE_PRODUCTS,
  getVitaNatureProductBySlug,
} from '@/data/vitanature';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { EmptyState } from '@/components/ui/States';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { VitaNatureStatusBanner } from '@/components/vitanature/VitaNatureStatusBanner';
import { VitaNatureProductDetailClient } from '@/components/vitanature/VitaNatureProductDetailClient';

export const metadata: Metadata = {
  title: 'Product Specifications (Preview) | MCS VitaNature',
  description:
    'Interactive product specification view for MCS VitaNature in Preview Mode.',
};

export async function generateStaticParams() {
  return INITIAL_VITANATURE_PRODUCTS.map((product) => ({ slug: product.slug }));
}

export default async function PreviewVitaNatureProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getVitaNatureProductBySlug(slug) ?? null;

  if (!product) {
    return (
      <>
        <section className="bg-[#174D32] py-14 sm:py-16 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Breadcrumb
              items={[
                { label: 'MCS VitaNature', href: '/vitanature' },
                { label: 'Product Categories', href: '/vitanature/products' },
                { label: 'Specification' },
              ]}
              light
            />
            <h1 className="animate-hero-delay-1 font-display text-3xl font-extrabold sm:text-4xl">
              Product Specification Pending Confirmation
            </h1>
          </div>
        </section>

        <section className="bg-[#F7F9F2] py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
            <MotionReveal yOffset={14}>
              <VitaNatureStatusBanner />
            </MotionReveal>
            <MotionReveal yOffset={16} effect="scale" delay={0.08}>
              <EmptyState
                title="No Approved Product Published Under This Identifier"
                description="MCS VitaNature publishes product pages after review. Browse our planned categories below."
                actionLabel="Browse Planned Product Categories"
                actionHref="/vitanature/products"
              />
            </MotionReveal>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="bg-[#174D32] py-12 sm:py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'MCS VitaNature', href: '/vitanature' },
              { label: 'Product Categories', href: '/vitanature/products' },
              {
                label: product.categoryName,
                href: `/vitanature/products/${product.categorySlug}`,
              },
              { label: product.name },
            ]}
            light
          />
          <span className="animate-hero-rise inline-flex items-center gap-1.5 rounded-full bg-[#2E7D32] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FFF8E8]">
            <Leaf className="h-3.5 w-3.5 text-[#E5B847]" aria-hidden="true" />
            {product.categoryName}
          </span>
          <h1 className="animate-hero-delay-1 mt-3 font-display text-3xl font-extrabold sm:text-5xl">
            {product.name}
          </h1>
          <p className="animate-hero-delay-2 mt-3 max-w-2xl text-base text-emerald-50">
            {product.shortDescription}
          </p>
        </div>
      </section>

      <section className="bg-[#F7F9F2] py-8 sm:py-14 lg:py-16 overflow-x-clip">
        <div className="mx-auto w-full min-w-0 max-w-7xl px-3.5 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <VitaNatureProductDetailClient initialProduct={product} />
        </div>
      </section>
    </>
  );
}
