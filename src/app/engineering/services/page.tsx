import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { CtaSection } from '@/components/cards/DomainCards';
import { EngineeringServicesExplorer } from '@/components/engineering/EngineeringServicesExplorer';
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Engineering Services | MCS Engineering Sri Lanka',
  description:
    'Explore all eight MCS Engineering service divisions: Plumbing & Sanitary, HVAC, Electrical, Solar, Fire Protection, Civil Construction, Steel Fabrication, and Retail Items.',
  alternates: { canonical: '/engineering/services' },
};

export default function EngineeringServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#142747] py-14 sm:py-18 text-white">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="/images/divisions/engineering-division.jpg"
            alt="MCS Engineering MEP and infrastructure services"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#142747]/92 via-[#142747]/80 to-[#274A9B]/55" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'MCS Engineering', href: '/engineering' },
              { label: 'Engineering Services' },
            ]}
            light
          />
          <div className="max-w-3xl">
            <p className="animate-hero-rise text-xs font-bold uppercase tracking-[0.2em] text-[#FF8A5C]">
              MCS Engineering
            </p>
            <h1 className="animate-hero-delay-1 mt-2 font-display text-3xl font-extrabold sm:text-5xl">
              Engineering Services &amp; Capabilities
            </h1>
            <p className="animate-hero-delay-2 mt-4 text-base sm:text-lg leading-relaxed text-slate-200">
              Complete Mechanical, Electrical, Plumbing, Solar, Fire Protection, Civil Construction, Steel Fabrication, and Building Supply solutions across Sri Lanka.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FB] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <EngineeringServicesExplorer />
        </div>
      </section>

      <section id="maintenance" aria-labelledby="maintenance-title" className="scroll-mt-28 border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          <h2 id="maintenance-title" className="font-display text-2xl font-bold text-[#142747]">Maintenance and servicing</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-700">
            Choose a system for service details or request a maintenance quotation below.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {[
              ['Plumbing', 'plumbing-sanitary-systems'],
              ['HVAC', 'hvac-systems'],
              ['Electrical', 'electrical-systems'],
              ['Solar', 'solar-systems'],
            ].map(([label, slug]) => (
              <Button key={slug} href={`/engineering/services/${slug}`} variant="outline">{label}</Button>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Need a Project Quotation?"
        title="Looking for Reliable Engineering Solutions?"
        description="Share your drawings, BOQ requirements, or maintenance request with our engineering team."
        actions={
          <>
            <Button
              href="/contact?division=engineering#enquiry-form"
              variant="accent"
              size="lg"
            >
              Request a Quote
            </Button>
            <Button
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.engineeringQuote)}
              external
              variant="whatsapp"
              size="lg"
              iconLeft={<WhatsAppIcon className="h-4 w-4" />}
            >
              WhatsApp Engineering
            </Button>
          </>
        }
      />
    </>
  );
}
