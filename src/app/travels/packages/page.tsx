import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { PackagesExplorer } from '@/components/travels/PackagesExplorer';
import { Button } from '@/components/ui/Button';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { CtaSection } from '@/components/cards/DomainCards';

export const metadata: Metadata = {
  title: 'Travel Packages | MCS Ceylon Travels',
  description:
    'Suggested Sri Lankan travel routes and customisable tour packages from MCS Ceylon Travels including Buddhist Pilgrimage, Hill Country, Beach & Relaxation, and Wildlife Tours.',
  alternates: { canonical: '/travels/packages' },
};

export default function TravelPackagesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#0F4C81] py-14 sm:py-18 text-white">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="/images/travels/kandy.jpg"
            alt="Kandy sacred temple and scenic Sri Lankan holiday circuits"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F4C81]/92 via-[#0F4C81]/78 to-[#0D9488]/50" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'MCS Ceylon Travels', href: '/travels' },
              { label: 'Travel Packages' },
            ]}
            light
          />
          <div className="max-w-3xl">
            <p className="animate-hero-rise text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
              MCS Ceylon Travels
            </p>
            <h1 className="animate-hero-delay-1 mt-2 font-display text-3xl font-extrabold sm:text-5xl">
              Travel Packages &amp; Suggested Itineraries
            </h1>
            <p className="animate-hero-delay-2 mt-4 text-base sm:text-lg leading-relaxed text-slate-200">
              Discover suggested travel circuits across Sri Lanka—customised to your schedule, comfort needs, and travel group size.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FB] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PackagesExplorer />
        </div>
      </section>

      <CtaSection
        eyebrow="Custom Travel Planning"
        title="Want to Customise One of These Routes?"
        description="Reach out with your preferred dates and number of travellers—our team will coordinate stay options, transport, and pacing."
        theme="teal"
        actions={
          <Button
            href="/contact?division=travels#enquiry-form"
            variant="accent"
            size="lg"
          >
            Enquire Now
          </Button>
        }
      />
    </>
  );
}
