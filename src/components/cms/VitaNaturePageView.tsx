'use client';

import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  Globe,
  Info,
  Leaf,
  ShieldCheck,
  Sprout,
  Store,
} from 'lucide-react';
import {
  MCS_VITANATURE_PROFILE,
  VITANATURE_CATEGORIES,
} from '@/data/vitanature';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { CtaSection } from '@/components/cards/DomainCards';
import { CustomCmsBlocks, useSiteCms } from '@/components/providers/SiteCmsProvider';

export function VitaNaturePageView() {
  const { cms } = useSiteCms();
  const vita = cms.pages.vitanature;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#174D32] py-20 sm:py-28 text-white">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={vita.heroImage}
            alt={MCS_VITANATURE_PROFILE.hero.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#174D32]/82 via-[#174D32]/66 to-[#174D32]/40" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'MCS VitaNature' }]} light />
          <div className="max-w-3xl">
            <span className="animate-hero-rise inline-flex items-center gap-2 rounded-full border border-[#E5B847]/60 bg-[#2E7D32]/70 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#FFF8E8]">
              <Leaf className="h-3.5 w-3.5 text-[#E5B847]" aria-hidden="true" />
              {vita.statusBadgeText}
            </span>
            <h1 className="animate-hero-delay-1 mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              {vita.heroHeadline}
            </h1>
            <p className="animate-hero-delay-2 mt-5 text-base sm:text-lg leading-relaxed text-emerald-50">
              {vita.heroDescription}
            </p>
            <p className="animate-hero-delay-2 mt-3 text-sm font-semibold text-[#E5B847]">
              Proposed Brand Slogan: &ldquo;{vita.proposedSlogan}&rdquo;
            </p>
            <div className="animate-hero-delay-3 mt-8 flex flex-wrap gap-3.5">
              <Button
                href="/vitanature/products"
                variant="gold"
                size="lg"
                iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Explore Product Categories
              </Button>
              <Button href="/vitanature/enquiry" variant="outline-light" size="lg">
                Standalone Export Form
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Status Banner + About */}
      <section className="bg-[#FFF8E8]/60 py-14 sm:py-16 border-b border-[#E9DDC7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <MotionReveal yOffset={14}>
            <div
              role="note"
              aria-label="MCS VitaNature Division Status Notice"
              className="rounded-2xl border border-[#E5B847]/60 bg-[#FFF8E8] p-5 sm:p-6 text-[#233126] shadow-xs"
            >
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]" aria-hidden="true" />
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#174D32] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                      {vita.statusBadgeText}
                    </span>
                    <span className="text-xs font-semibold text-[#174D32]">
                      MCS Group Business Expansion Initiative
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#233126]/90">
                    {vita.statusNotice}
                  </p>
                </div>
              </div>
            </div>
          </MotionReveal>

          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <MotionReveal effect="slide-left" className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2E7D32]">
                {MCS_VITANATURE_PROFILE.parentLabel}
              </p>
              <h2 className="font-display text-3xl font-bold text-[#174D32]">
                {vita.aboutTitle}
              </h2>
              <p className="text-base leading-relaxed text-[#233126]">{vita.introduction}</p>
              <p className="text-sm sm:text-base leading-relaxed text-[#667085]">
                {vita.secondaryDescription}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button href="/vitanature/markets" variant="vitanature" size="sm">
                  Domestic &amp; Export Markets
                </Button>
                <Button href="/vitanature/quality" variant="outline" size="sm">
                  Quality &amp; Sustainability
                </Button>
              </div>
            </MotionReveal>

            <div className="lg:col-span-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <MotionReveal effect="slide-right" delay={0.06}>
                <div className="rounded-2xl border border-[#79A94B]/30 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex items-center gap-2.5 text-[#174D32]">
                    <Store className="h-5 w-5 text-[#2E7D32]" aria-hidden="true" />
                    <h3 className="font-display font-bold">Domestic Retail &amp; HoReCa</h3>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-[#667085]">
                    Planned channels across Sri Lankan supermarkets, health food retailers, hotels, and direct supply.
                  </p>
                </div>
              </MotionReveal>
              <MotionReveal effect="slide-right" delay={0.14}>
                <div className="rounded-2xl border border-[#79A94B]/30 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex items-center gap-2.5 text-[#174D32]">
                    <Globe className="h-5 w-5 text-[#2E7D32]" aria-hidden="true" />
                    <h3 className="font-display font-bold">International Export Readiness</h3>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-[#667085]">
                    Structured to partner with overseas importers, wholesalers, and private-label nutrition brands.
                  </p>
                </div>
              </MotionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Product Categories */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Planned Product Portfolio"
            title="Six Natural Food & Wellness Categories"
            description="Value-added fruit, vegetable, beverage, and botanical product concepts designed for quality control and market readiness."
          />

          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {VITANATURE_CATEGORIES.map((category, idx) => (
              <MotionReveal
                key={category.id}
                delay={(idx % 3) * 0.07}
                effect="scale"
                className="h-full"
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9DDC7] bg-[#F7F9F2] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative h-52 overflow-hidden bg-[#FFF8E8]">
                    <ImageWithFallback
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#174D32]/75 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#174D32]">
                      {category.shortTitle}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold text-[#174D32]">
                      {category.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                      {category.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-[#E9DDC7] pt-4 text-xs text-[#233126]">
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

                    <div className="mt-6 pt-2">
                      <Link
                        href={`/vitanature/products/${category.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2E7D32] hover:text-[#174D32]"
                      >
                        Explore {category.shortTitle}
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Stage Manufacturing Workflow */}
      <section className="bg-[#174D32] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal yOffset={16}>
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5B847]">
                Proposed Value Chain
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
                Farm-to-Market Processing &amp; Traceability Workflow
              </h2>
              <p className="mt-3 text-sm sm:text-base text-emerald-100">
                End-to-end agricultural sourcing, hygienic processing, batch traceability, and market distribution planned under MCS Group standards.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {MCS_VITANATURE_PROFILE.manufacturingWorkflow.map((step, idx) => (
              <MotionReveal
                key={step.stage}
                delay={idx * 0.08}
                effect="scale"
                className="h-full"
              >
                <div className="h-full rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:bg-white/10">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#E5B847] px-3 py-0.5 text-xs font-extrabold text-[#174D32]">
                      {step.stage}
                    </span>
                    <Factory className="h-4 w-4 text-[#E5B847]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs text-emerald-200">{step.subtitle}</p>
                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs sm:text-sm text-emerald-50">
                    {step.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E5B847]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Sustainability Summary */}
      <section className="bg-[#F7F9F2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <MotionReveal effect="slide-left" className="h-full">
              <div className="h-full rounded-3xl border border-[#79A94B]/30 bg-white p-7 sm:p-9 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#174D32] text-white">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#174D32]">
                      Quality &amp; Food Safety Standards
                    </h2>
                    <p className="text-xs text-[#667085]">
                      Planned operational controls prior to commercial launch
                    </p>
                  </div>
                </div>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 text-sm text-[#233126]">
                  {MCS_VITANATURE_PROFILE.qualityCommitments.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D32]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Button href="/vitanature/quality" variant="vitanature" size="sm">
                    View Quality &amp; Regulatory Governance
                  </Button>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal effect="slide-right" delay={0.1} className="h-full">
              <div className="h-full rounded-3xl border border-[#E9DDC7] bg-[#FFF8E8] p-7 sm:p-9 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2E7D32] text-white">
                    <Sprout className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#174D32]">
                      Sustainability &amp; Farmer Impact
                    </h2>
                    <p className="text-xs text-[#667085]">
                      Supporting Sri Lankan agriculture and reducing post-harvest loss
                    </p>
                  </div>
                </div>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 text-sm text-[#233126]">
                  {MCS_VITANATURE_PROFILE.sustainabilityObjectives.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D32]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Button href="/vitanature/markets" variant="outline" size="sm">
                    Domestic &amp; Export Channels
                  </Button>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      <CustomCmsBlocks page="vitanature" />

      <CtaSection
        eyebrow="Business Expansion Enquiries"
        title={vita.ctaTitle}
        description={vita.ctaDescription}
        theme="vitanature"
        actions={
          <>
            <Button
              href="/contact?division=vitanature#enquiry-form"
              variant="gold"
              size="lg"
              iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              Submit Product Enquiry
            </Button>
            <Button href="/vitanature/products" variant="outline-light" size="lg">
              Browse Categories
            </Button>
          </>
        }
      />
    </>
  );
}
