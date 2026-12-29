import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Leaf } from 'lucide-react';
import { VITANATURE_CATEGORIES } from '@/data/vitanature';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { VitaNatureStatusBanner } from '@/components/vitanature/VitaNatureStatusBanner';
import { CtaSection } from '@/components/cards/DomainCards';

export const metadata: Metadata = {
  title: 'Product Categories | MCS VitaNature',
  description:
    'Explore six proposed MCS VitaNature natural food and wellness categories: Fruit Products, Dried Fruits, Fruit Powders, Beverages, Green Nutrition, and Herbal Wellness.',
  alternates: { canonical: '/vitanature/products' },
};

export default function VitaNatureProductsIndexPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#174D32] py-16 sm:py-20 text-white">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="/images/vitanature/hero.jpg"
            alt="MCS VitaNature fresh Sri Lankan tropical fruits and herbal wellness ingredients"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#174D32]/92 via-[#174D32]/82 to-[#2E7D32]/55" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'MCS VitaNature', href: '/vitanature' },
              { label: 'Product Categories' },
            ]}
            light
          />
          <div className="max-w-3xl">
            <span className="animate-hero-rise inline-flex items-center gap-1.5 rounded-full border border-[#E5B847]/60 bg-[#2E7D32]/70 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FFF8E8]">
              <Leaf className="h-3.5 w-3.5 text-[#E5B847]" aria-hidden="true" />
              MCS VitaNature Portfolio
            </span>
            <h1 className="animate-hero-delay-1 mt-3 font-display text-3xl font-extrabold sm:text-5xl">
              Natural Food &amp; Wellness Categories
            </h1>
            <p className="animate-hero-delay-2 mt-4 text-base sm:text-lg leading-relaxed text-emerald-50">
              Six value-added Sri Lankan product verticals under active evaluation and development by MCS Group.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9F2] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <MotionReveal yOffset={14}>
            <VitaNatureStatusBanner />
          </MotionReveal>

          <SectionHeading
            eyebrow="Browse By Category"
            title="Select a Product Category"
            description="Open each category to inspect planned focus products, potential culinary or commercial applications, and regulatory approval requirements."
          />

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {VITANATURE_CATEGORIES.map((category, idx) => (
              <MotionReveal
                key={category.id}
                delay={(idx % 3) * 0.07}
                effect="scale"
                className="h-full"
              >
                <article
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9DDC7] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                <div className="relative h-52 overflow-hidden bg-[#FFF8E8]">
                  <ImageWithFallback
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-xl font-bold text-[#174D32]">
                    {category.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                    {category.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-[#233126]">
                    {category.sampleItems.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2E7D32]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-2 flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={`/vitanature/products/${category.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2E7D32] hover:text-[#174D32]"
                    >
                      View Details
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/contact?division=vitanature&category=${encodeURIComponent(category.slug)}#enquiry-form`}
                      className="inline-flex items-center rounded-xl border border-[#79A94B]/45 bg-[#F7F9F2] px-3 py-1.5 text-xs font-semibold text-[#174D32] hover:bg-[#2E7D32] hover:text-white transition-colors"
                    >
                      Enquire
                    </Link>
                  </div>
                </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Wholesale & Export"
        title="Interested in Future Product Supply or Private Label?"
        description="Submit your product category or international import requirements to our development team."
        theme="vitanature"
        actions={
          <>
            <Button
              href="/contact?division=vitanature#enquiry-form"
              variant="gold"
              iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              Product &amp; Export Enquiry
            </Button>
            <Button href="/vitanature/quality" variant="outline-light">
              Quality &amp; Regulatory Governance
            </Button>
          </>
        }
      />
    </>
  );
}
