'use client';

import {
  ArrowRight,
  Award,
  CheckCircle2,
  Eye,
  FileCheck2,
  FolderKanban,
  Leaf,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { McsEngineeringLogoBanner } from '@/components/ui/BrandMark';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { CtaSection, ServiceCard } from '@/components/cards/DomainCards';
import { CustomCmsBlocks, useSiteCms } from '@/components/providers/SiteCmsProvider';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { ENGINEERING_FAQS } from '@/data/faqs';
import { ENGINEERING_SERVICES, MCS_ENGINEERING_PROFILE } from '@/data/engineering';
import { WHATSAPP_MESSAGES } from '@/data/site-config';

export function EngineeringPageView() {
  const { cms } = useSiteCms();
  const eng = cms.pages.engineering;
  const waDigits = cms.contact.whatsappNumber.replace(/\D/g, '') || '94762754503';
  const waHref = (msg: string) =>
    `https://wa.me/${waDigits}?text=${encodeURIComponent(msg)}`;

  return (
    <>
      {/* Engineering Hero */}
      <section className="relative overflow-hidden bg-[#142747] py-16 sm:py-24 text-white">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={eng.heroImage}
            alt="MCS Engineering commercial architecture and MEP infrastructure"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#142747]/80 via-[#142747]/60 to-[#274A9B]/35" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'MCS Engineering' }]} light />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-6">
              <div className="animate-hero-rise">
                <McsEngineeringLogoBanner />
              </div>
              <h1 className="animate-hero-delay-1 font-display text-3xl font-extrabold tracking-tight sm:text-5xl leading-[1.12]">
                {eng.heroHeadline}
              </h1>
              <p className="animate-hero-delay-2 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200">
                {eng.heroDescription}
              </p>

              <div className="animate-hero-delay-3 flex flex-wrap gap-3.5 pt-2">
                <Button
                  href="/contact?division=engineering#enquiry-form"
                  variant="accent"
                  size="lg"
                  iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Request a Quote
                </Button>
                <Button href="/engineering/services" variant="outline-light" size="lg">
                  Explore Services
                </Button>
                <Button
                  href={waHref(WHATSAPP_MESSAGES.engineering)}
                  external
                  variant="whatsapp"
                  size="lg"
                  iconLeft={<WhatsAppIcon className="h-4 w-4" />}
                >
                  WhatsApp Us
                </Button>
              </div>
            </div>

            <div className="lg:col-span-4 animate-hero-card">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md space-y-4 shadow-xl transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-2 text-[#FF8A5C]">
                  <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                  <h2 className="font-display text-base font-bold uppercase tracking-wider">
                    {eng.scopeHeading}
                  </h2>
                </div>
                <ul className="space-y-2.5 text-sm text-slate-100">
                  {eng.scopeItems.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#F15A24]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction, Vision & Mission */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-4">
              <SectionHeading
                eyebrow={eng.profileEyebrow}
                title={eng.profileTitle}
                description={eng.profileDescription}
                theme="engineering"
              />
              <MotionReveal delay={0.05}>
                <p className="text-base leading-relaxed text-[#667085]">
                  {MCS_ENGINEERING_PROFILE.standardsCommitment}
                </p>
              </MotionReveal>
            </div>

            <div className="lg:col-span-6 grid gap-6 sm:grid-cols-2">
              <MotionReveal delay={0.06} className="h-full">
                <div className="h-full rounded-2xl border border-slate-200 bg-[#F5F7FB] p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#274A9B] text-white">
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-[#142747]">
                    Our Vision
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                    {eng.vision}
                  </p>
                </div>
              </MotionReveal>

              <MotionReveal delay={0.16} className="h-full">
                <div className="h-full rounded-2xl border border-slate-200 bg-[#F5F7FB] p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F15A24] text-white">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-[#142747]">
                    Our Mission
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                    {eng.mission}
                  </p>
                </div>
              </MotionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Main Engineering Service Categories */}
      <section className="bg-[#F5F7FB] py-16 sm:py-24 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Core Capabilities"
              title="Engineering Service Categories"
              description="Eight specialised engineering, construction, solar, fabrication, and retail supply divisions."
              theme="engineering"
            />
            <MotionReveal delay={0.08}>
              <Button
                href="/engineering/services"
                variant="primary"
                size="md"
                iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                className="w-fit shrink-0"
              >
                All 8 Service Categories
              </Button>
            </MotionReveal>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {ENGINEERING_SERVICES.slice(0, 6).map((service, idx) => (
              <ServiceCard key={service.id} service={service} delay={(idx % 3) * 0.07} />
            ))}
          </div>

          <MotionReveal delay={0.08} className="mt-10 text-center">
            <Button href="/engineering/services" variant="outline" size="lg">
              View All Services Including Steel Fabrication &amp; Retail Items
            </Button>
          </MotionReveal>
        </div>
      </section>

      {/* Projects Preview + Quality & EHS Commitment */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <MotionReveal className="h-full">
              <div className="h-full rounded-2xl border border-slate-200 bg-[#F5F7FB] p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#274A9B] text-white">
                  <Award className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-[#142747]">
                  Commitment to Quality
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#667085]">
                  {eng.qualityCommitment}
                </p>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.1} className="h-full">
              <div className="h-full rounded-2xl border border-slate-200 bg-[#F5F7FB] p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#15803D] text-white">
                  <Leaf className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-[#142747]">
                  Environment, Health &amp; Safety
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#667085]">
                  {eng.ehsPolicy}
                </p>
                <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#19263A]">
                  {MCS_ENGINEERING_PROFILE.ehsObjectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-2">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]"
                        aria-hidden="true"
                      />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.2} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#274A9B]/20 bg-[#142747] p-7 text-white">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F15A24] text-white">
                    <FolderKanban className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold">
                    Project Portfolio
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Explore our verified project portfolio section, managed directly by administrators so only authentic completed works are showcased.
                  </p>
                </div>
                <div className="mt-6">
                  <Button
                    href="/engineering/projects"
                    variant="accent"
                    size="md"
                    className="w-full"
                    iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    Open Projects Portfolio
                  </Button>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Engineering FAQs */}
      <section className="bg-[#F5F7FB] py-16 sm:py-20 border-t border-slate-200/80">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeading
            eyebrow="Common Questions"
            title="MCS Engineering FAQs"
            description="Quick answers about our MEP, civil construction, solar, quotation, and islandwide service process."
          />
          <MotionReveal yOffset={14}>
            <FaqAccordion items={ENGINEERING_FAQS} accent="blue" />
          </MotionReveal>
        </div>
      </section>

      <CustomCmsBlocks page="engineering" />

      {/* Engineering CTA */}
      <CtaSection
        eyebrow="MCS Engineering"
        title={eng.ctaTitle}
        description={eng.ctaDescription}
        theme="navy"
        actions={
          <>
            <Button
              href="/contact?division=engineering#enquiry-form"
              variant="accent"
              size="lg"
            >
              Request a Quote
            </Button>
            <Button href="/contact" variant="outline-light" size="lg">
              Contact Engineering Team
            </Button>
            <Button
              href={waHref(WHATSAPP_MESSAGES.engineeringQuote)}
              external
              variant="whatsapp"
              size="lg"
              iconLeft={<WhatsAppIcon className="h-4 w-4" />}
            >
              WhatsApp Us
            </Button>
          </>
        }
      />
    </>
  );
}
