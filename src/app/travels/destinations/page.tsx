import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { DestinationsExplorer } from '@/components/travels/DestinationsExplorer';
import { Button } from '@/components/ui/Button';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { CtaSection } from '@/components/cards/DomainCards';

export const metadata: Metadata = {
  title: 'Sri Lanka Destinations | MCS Ceylon Travels',
  description:
    'Discover Sri Lankan destinations with MCS Ceylon Travels across Ancient Cities, Religious Sites, Hill Country, Wildlife National Parks, Beaches, and Traditional Villages.',
  alternates: { canonical: '/travels/destinations' },
};

export default function DestinationsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#0F4C81] py-14 sm:py-18 text-white">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="/images/travels/sigiriya.jpg"
            alt="Sigiriya Rock Fortress and heritage destinations across Sri Lanka"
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
              { label: 'Destinations' },
            ]}
            light
          />
          <div className="max-w-3xl">
            <p className="animate-hero-rise text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
              Explore Sri Lanka
            </p>
            <h1 className="animate-hero-delay-1 mt-2 font-display text-3xl font-extrabold sm:text-5xl">
              Tourist Destinations Across Sri Lanka
            </h1>
            <p className="animate-hero-delay-2 mt-4 text-base sm:text-lg leading-relaxed text-slate-200">
              From ancient UNESCO heritage capitals and sacred Buddhist shrines to misty hill-country towns, national parks, beaches, and rural villages.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F1E5]/40 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DestinationsExplorer />
        </div>
      </section>

      <CtaSection
        eyebrow="Plan Your Route"
        title="Combine Your Favourite Sri Lankan Destinations"
        description="Enquire about a private, family, or senior citizen tour linking heritage sites, hills, wildlife, or beaches."
        theme="teal"
        actions={
          <Button
            href="/contact?division=travels#enquiry-form"
            variant="accent"
            size="lg"
          >
            Request Custom Itinerary
          </Button>
        }
      />
    </>
  );
}
