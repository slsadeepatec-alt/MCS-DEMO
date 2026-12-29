import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { CtaSection } from '@/components/cards/DomainCards';
import { ProjectsPortfolioClient } from '@/components/engineering/ProjectsPortfolioClient';
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Engineering Projects | MCS Engineering Sri Lanka',
  description:
    'Verified project portfolio for MCS Engineering across MEP, HVAC, plumbing, electrical, solar, fire protection, civil construction, and steel fabrication.',
  alternates: { canonical: '/engineering/projects' },
};

export default function EngineeringProjectsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#142747] py-14 sm:py-18 text-white">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="/images/engineering/civil-construction.jpg"
            alt="MCS Engineering civil construction and MEP project portfolio"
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
              { label: 'Projects' },
            ]}
            light
          />
          <div className="max-w-3xl">
            <p className="animate-hero-rise text-xs font-bold uppercase tracking-[0.2em] text-[#FF8A5C]">
              MCS Engineering Portfolio
            </p>
            <h1 className="animate-hero-delay-1 mt-2 font-display text-3xl font-extrabold sm:text-5xl">
              Engineering Projects
            </h1>
            <p className="animate-hero-delay-2 mt-4 text-base sm:text-lg leading-relaxed text-slate-200">
              Completed and ongoing MEP, civil construction, solar, and steel fabrication projects managed by MCS Engineering.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FB] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectsPortfolioClient />
        </div>
      </section>

      <CtaSection
        eyebrow="Start Your Project"
        title="Looking for Reliable Engineering Solutions?"
        description="Contact our team to discuss your residential, commercial, or industrial project requirements."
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
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.engineering)}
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
