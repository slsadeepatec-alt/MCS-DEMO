'use client';

import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Heart,
  Sparkles,
  Users,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { McsTravelsWordmark } from '@/components/ui/BrandMark';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { MotionReveal } from '@/components/ui/MotionReveal';
import {
  CtaSection,
  DestinationCard,
  PackageCard,
} from '@/components/cards/DomainCards';
import { CustomCmsBlocks, useSiteCms } from '@/components/providers/SiteCmsProvider';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { TRAVELS_FAQS } from '@/data/faqs';
import {
  DESTINATIONS,
  MCS_TRAVELS_PROFILE,
  TRAVEL_PACKAGES,
  TRAVEL_SERVICES,
} from '@/data/travels';
import { WHATSAPP_MESSAGES } from '@/data/site-config';

export function TravelsPageView() {
  const { cms } = useSiteCms();
  const trv = cms.pages.travels;
  const popularDestinations = DESTINATIONS.filter((d) => d.featured).slice(0, 6);
  const waDigits = cms.contact.whatsappNumber.replace(/\D/g, '') || '94762754503';
  const waHref = (msg: string) =>
    `https://wa.me/${waDigits}?text=${encodeURIComponent(msg)}`;

  return (
    <>
      {/* Travel Hero */}
      <section className="relative overflow-hidden bg-[#0F4C81] py-20 sm:py-28 text-white">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={trv.heroImage}
            alt="Sigiriya Rock Fortress overlooking lush jungle in Sri Lanka"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F4C81]/82 via-[#0F4C81]/60 to-[#0D9488]/32" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'MCS Ceylon Travels' }]} light />

          <div className="max-w-3xl space-y-6">
            <div className="animate-hero-rise">
              <McsTravelsWordmark inverted />
            </div>
            <h1 className="animate-hero-delay-1 font-display text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.3rem] lg:leading-[1.1]">
              {trv.heroHeadline}
            </h1>
            <p className="animate-hero-delay-2 text-base sm:text-xl leading-relaxed text-slate-100">
              {trv.heroDescription}
            </p>

            <div className="animate-hero-delay-3 flex flex-wrap gap-3.5 pt-2">
              <Button
                href="/travels/destinations"
                variant="teal"
                size="lg"
                iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Explore Destinations
              </Button>
              <Button
                href="/contact?division=travels#enquiry-form"
                variant="outline-light"
                size="lg"
              >
                Enquire Now
              </Button>
              <Button href="/travels/senior-tourism" variant="accent" size="lg">
                Senior Citizen Tours
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About MCS Ceylon Travels */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeading
                eyebrow={trv.aboutEyebrow}
                title={trv.aboutTitle}
                description={trv.aboutDescription}
                theme="travels"
              />
              <MotionReveal delay={0.05}>
                <p className="text-base leading-relaxed text-[#667085]">
                  {trv.aboutSecondary}
                </p>
              </MotionReveal>
              <div className="grid gap-4 sm:grid-cols-2 pt-2">
                <MotionReveal delay={0.06} effect="scale" className="h-full">
                  <div className="h-full rounded-2xl border border-[#E6D5B8] bg-[#F7F1E5]/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                    <h3 className="font-display text-base font-bold text-[#0F4C81]">
                      Our Vision
                    </h3>
                    <p className="mt-1.5 text-sm text-[#667085]">{trv.vision}</p>
                  </div>
                </MotionReveal>
                <MotionReveal delay={0.14} effect="scale" className="h-full">
                  <div className="h-full rounded-2xl border border-[#E6D5B8] bg-[#F7F1E5]/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                    <h3 className="font-display text-base font-bold text-[#0F4C81]">
                      Our Mission
                    </h3>
                    <p className="mt-1.5 text-sm text-[#667085]">{trv.mission}</p>
                  </div>
                </MotionReveal>
              </div>
            </div>

            <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
              {MCS_TRAVELS_PROFILE.coreValues.map((val, idx) => (
                <MotionReveal
                  key={val.title}
                  delay={(idx % 2) * 0.08 + Math.floor(idx / 2) * 0.04}
                  effect="scale"
                  className="h-full"
                >
                  <div className="h-full rounded-2xl border border-slate-200 bg-[#F5F7FB]/50 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0D9488]/40 hover:bg-white hover:shadow-md">
                    <h3 className="font-display text-base font-bold text-[#0F4C81]">
                      {val.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#667085]">{val.description}</p>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Travel Services Preview */}
      <section className="bg-[#F7F1E5]/60 py-16 sm:py-24 border-y border-[#E6D5B8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="What We Offer"
              title="Travel Services Across Sri Lanka"
              description="From senior-friendly pilgrimages and family holidays to inbound international tours and wildlife safaris."
              theme="travels"
            />
            <MotionReveal delay={0.08}>
              <Button
                href="/travels/services"
                variant="teal"
                size="md"
                iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                className="w-fit shrink-0"
              >
                All 10 Travel Services
              </Button>
            </MotionReveal>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TRAVEL_SERVICES.slice(0, 6).map((svc, idx) => (
              <MotionReveal
                key={svc.id}
                delay={(idx % 3) * 0.07}
                effect="scale"
                className="h-full"
              >
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#E6D5B8] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D9488]/10 text-[#0D9488] transition-transform duration-300 group-hover:scale-110">
                      <Compass className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#0F4C81]">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#667085]">{svc.shortDescription}</p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-100">
                    <Link
                      href={`/contact?division=travels&category=${encodeURIComponent(
                        svc.title
                      )}#enquiry-form`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] hover:text-[#0F4C81]"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Destinations"
              title="Popular Sri Lankan Destinations"
              description="Explore UNESCO heritage cities, sacred temples, cool tea highlands, national parks, and golden coastlines."
              theme="travels"
            />
            <MotionReveal delay={0.08}>
              <Button
                href="/travels/destinations"
                variant="outline"
                size="md"
                iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                className="w-fit shrink-0"
              >
                Browse All {DESTINATIONS.length} Destinations
              </Button>
            </MotionReveal>
          </div>

          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {popularDestinations.map((dest, idx) => (
              <DestinationCard key={dest.id} destination={dest} delay={(idx % 3) * 0.07} />
            ))}
          </div>
        </div>
      </section>

      {/* Senior Citizen Tourism Feature */}
      <section className="bg-[#0F4C81] py-16 sm:py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <MotionReveal effect="slide-left" className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                <Heart className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Signature Service</span>
              </span>
              <h2 className="font-display text-3xl font-extrabold sm:text-4xl leading-tight">
                {trv.seniorHeadline}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-slate-200">
                {trv.seniorDescription}
              </p>
              <ul className="grid gap-2.5 sm:grid-cols-2 text-sm text-teal-100">
                {[
                  'Comfortable transportation',
                  'Carefully selected stays',
                  'Relaxed travel schedules',
                  'Planned rest periods',
                  'Assistance at religious visits',
                  'Personalised coordination',
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 flex flex-wrap gap-3">
                <Button href="/travels/senior-tourism" variant="teal" size="lg">
                  Explore Senior Citizen Tourism
                </Button>
                <Button
                  href={waHref(WHATSAPP_MESSAGES.seniorTourism)}
                  external
                  variant="outline-light"
                  size="lg"
                  iconLeft={<WhatsAppIcon className="h-4 w-4" />}
                >
                  WhatsApp Us
                </Button>
              </div>
            </MotionReveal>

            <MotionReveal effect="slide-right" delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-16/10 overflow-hidden rounded-3xl border border-white/20 shadow-2xl">
                <ImageWithFallback
                  src={trv.seniorImage}
                  alt="Senior couple enjoying peaceful tea plantation views in Sri Lanka"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Suggested Travel Experiences */}
      <section className="bg-[#F5F7FB] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Sample Itineraries"
              title="Suggested Travel Experiences"
              description="Route ideas from our company profile—fully customisable around your preferred dates, group size, and comfort requirements."
              theme="travels"
            />
            <MotionReveal delay={0.08}>
              <Button href="/travels/packages" variant="teal" size="md" className="w-fit shrink-0">
                View Tour Packages Page
              </Button>
            </MotionReveal>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {TRAVEL_PACKAGES.map((pkg, idx) => (
              <PackageCard key={pkg.id} pkg={pkg} delay={(idx % 2) * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* Family & Group Tours + Customised Travel */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <MotionReveal effect="slide-left" className="h-full">
              <div className="h-full rounded-3xl border border-[#E6D5B8] bg-[#F7F1E5]/70 p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F4C81] text-white">
                  <Users className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#0F4C81]">
                  {trv.familyTitle}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[#667085]">
                  {trv.familyDescription}
                </p>
              </div>
            </MotionReveal>

            <MotionReveal effect="slide-right" delay={0.1} className="h-full">
              <div className="h-full rounded-3xl border border-teal-200 bg-teal-50/60 p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0D9488] text-white">
                  <Sparkles className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#0F4C81]">
                  {trv.privateTitle}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[#667085]">
                  {trv.privateDescription}
                </p>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Ceylon Travels FAQs */}
      <section className="bg-[#F7F1E5]/65 py-16 sm:py-20 border-t border-[#E6D5B8]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeading
            eyebrow="Travel Planning Help"
            title="MCS Ceylon Travels FAQs"
            description="Helpful answers on senior-friendly pacing, custom itineraries, cost estimates, and tour bookings."
          />
          <MotionReveal yOffset={14}>
            <FaqAccordion items={TRAVELS_FAQS} accent="teal" />
          </MotionReveal>
        </div>
      </section>

      <CustomCmsBlocks page="travels" />

      {/* Travel CTA */}
      <CtaSection
        eyebrow="MCS Ceylon Travels"
        title={trv.ctaTitle}
        description={trv.ctaDescription}
        theme="teal"
        actions={
          <>
            <Button
              href="/contact?division=travels#enquiry-form"
              variant="accent"
              size="lg"
            >
              Submit Travel Enquiry
            </Button>
            <Button
              href={waHref(WHATSAPP_MESSAGES.travels)}
              external
              variant="outline-light"
              size="lg"
              iconLeft={<WhatsAppIcon className="h-4 w-4" />}
            >
              WhatsApp Travel Team
            </Button>
          </>
        }
      />
    </>
  );
}
