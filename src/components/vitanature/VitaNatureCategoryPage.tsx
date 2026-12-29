'use client';

import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Leaf,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { VitaNatureCategory } from '@/types';
import { VITANATURE_CATEGORIES } from '@/data/vitanature';
import { usePreviewCatalog } from '@/components/providers/PreviewCatalogProvider';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { EmptyState } from '@/components/ui/States';
import { VitaNatureStatusBanner } from '@/components/vitanature/VitaNatureStatusBanner';
import { VitaNatureProductCard } from '@/components/vitanature/VitaNatureProductCard';
import { CtaSection } from '@/components/cards/DomainCards';

interface VitaNatureCategoryPageProps {
  category: VitaNatureCategory;
}

export function VitaNatureCategoryPage({ category }: VitaNatureCategoryPageProps) {
  const { getProductsByCategory } = usePreviewCatalog();
  const products = getProductsByCategory(category.slug);

  const otherCategories = VITANATURE_CATEGORIES.filter(
    (c) => c.slug !== category.slug
  ).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-[#174D32] py-16 sm:py-20 text-white">
        <div className="absolute inset-0 opacity-30">
          <ImageWithFallback
            src={category.image}
            alt={category.imageAlt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#174D32]/90 via-[#174D32]/75 to-[#2E7D32]/50" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'MCS VitaNature', href: '/vitanature' },
              { label: 'Product Categories', href: '/vitanature/products' },
              { label: category.shortTitle },
            ]}
            light
          />
          <div className="max-w-3xl">
            <span className="animate-hero-rise inline-flex items-center gap-1.5 rounded-full border border-[#E5B847]/50 bg-[#2E7D32]/60 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FFF8E8]">
              <Leaf className="h-3.5 w-3.5 text-[#E5B847]" aria-hidden="true" />
              MCS VitaNature · {products.length} Product{products.length === 1 ? '' : 's'}
            </span>
            <h1 className="animate-hero-delay-1 mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              {category.name}
            </h1>
            <p className="animate-hero-delay-2 mt-4 text-base sm:text-lg leading-relaxed text-emerald-50">
              {category.description}
            </p>
            <div className="animate-hero-delay-3 mt-7 flex flex-wrap gap-3">
              <Button
                href={`/contact?division=vitanature&category=${encodeURIComponent(category.slug)}#enquiry-form`}
                variant="gold"
                iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Enquire About This Category
              </Button>
              <Button href="#product-catalogue" variant="outline-light">
                Browse Products
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9F2] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <MotionReveal yOffset={14}>
            <VitaNatureStatusBanner />
          </MotionReveal>

          <div id="product-catalogue" className="scroll-mt-24 space-y-6">
            <MotionReveal yOffset={14}>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2E7D32]">
                    Final Packaging Collection
                  </p>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#174D32]">
                    {category.shortTitle} Products
                  </h2>
                  <p className="mt-1 text-sm text-[#667085]">
                    Tap any card to browse all packaging &amp; product photos, view pricing, apply discount codes, and send an enquiry.
                  </p>
                </div>
                <Button
                  href="/admin"
                  variant="outline"
                  size="sm"
                >
                  Edit in Admin Demo
                </Button>
              </div>
            </MotionReveal>

            {products.length === 0 ? (
              <EmptyState
                title={`No Confirmed ${category.shortTitle} Published Yet`}
                description="Use the Admin Panel Demo to add or edit products in this category."
                actionLabel="Open Admin Demo"
                actionHref="/admin"
              />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {products.map((product, idx) => (
                  <VitaNatureProductCard
                    key={product.id}
                    product={product}
                    index={idx}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="grid gap-10 lg:grid-cols-12 items-start border-t border-[#E9DDC7] pt-12">
            <MotionReveal effect="slide-left" className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 overflow-hidden rounded-3xl border border-[#E9DDC7] bg-white shadow-md">
                <ImageWithFallback
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </MotionReveal>

            <MotionReveal
              effect="slide-right"
              delay={0.08}
              className="lg:col-span-6 space-y-6"
            >
              <div className="rounded-2xl border border-[#79A94B]/30 bg-white p-6 sm:p-7 shadow-xs">
                <h2 className="font-display text-xl font-bold text-[#174D32]">
                  Planned Product Focus Areas
                </h2>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {category.sampleItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 rounded-xl bg-[#F7F9F2] px-3.5 py-2.5 text-sm font-medium text-[#233126]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D32]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {category.potentialUses && category.potentialUses.length > 0 && (
                <div className="rounded-2xl border border-[#79A94B]/30 bg-white p-6 shadow-xs">
                  <h3 className="flex items-center gap-2 font-display text-lg font-bold text-[#174D32]">
                    <Sparkles className="h-4 w-4 text-[#2E7D32]" aria-hidden="true" />
                    Potential Commercial &amp; Culinary Uses
                  </h3>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2 text-sm text-[#233126]">
                    {category.potentialUses.map((use) => (
                      <li key={use} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#79A94B]"
                          aria-hidden="true"
                        />
                        <span>{use}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-2xl border border-amber-200 bg-amber-50/90 p-5 text-sm text-amber-950">
                <div className="flex items-start gap-3">
                  <ShieldAlert
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-amber-950">
                      Regulatory &amp; Publishing Governance
                    </p>
                    <p className="mt-1 leading-relaxed">{category.regulatoryNote}</p>
                  </div>
                </div>
              </div>
            </MotionReveal>
          </div>

          <div className="border-t border-[#E9DDC7] pt-10">
            <h3 className="font-display text-xl font-bold text-[#174D32]">
              Explore Other VitaNature Categories
            </h3>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              {otherCategories.map((item) => (
                <Link
                  key={item.slug}
                  href={`/vitanature/products/${item.slug}`}
                  className="group block h-full rounded-2xl border border-[#79A94B]/25 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2E7D32] hover:shadow-md"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">
                    {item.shortTitle}
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-[#142747] group-hover:text-[#174D32]">
                    {item.name}
                  </p>
                  <p className="mt-2 text-xs text-[#667085] line-clamp-2">
                    {item.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Domestic & Export Supply"
        title="Interested in Domestic Distribution or Export Supply?"
        description="Connect with MCS Group regarding proposed natural food sourcing, packaging formats, wholesale distribution, or private-label partnerships."
        theme="vitanature"
        actions={
          <>
            <Button
              href={`/contact?division=vitanature&category=${encodeURIComponent(category.slug)}#enquiry-form`}
              variant="gold"
              iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              Make a Product Enquiry
            </Button>
            <Button href="/vitanature/markets" variant="outline-light">
              Explore Export Markets
            </Button>
          </>
        }
      />
    </>
  );
}
