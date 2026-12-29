import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Heart,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { DestinationHistoryTimeline } from '@/components/travels/DestinationHistoryTimeline';
import { DestinationJumpBar } from '@/components/travels/DestinationJumpBar';
import { DestinationPhotoGallery } from '@/components/travels/DestinationPhotoGallery';
import { TravelCostCalculator } from '@/components/travels/TravelCostCalculator';
import { DESTINATIONS, getDestinationBySlug } from '@/data/travels';
import { getDestinationBloggerUrl } from '@/data/destination-timelines';
import {
  SITE_CONFIG,
  getSecondaryWhatsAppUrl,
  getWhatsAppUrl,
} from '@/data/site-config';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) return { title: 'Destination Not Found' };
  return {
    title: `${dest.name} Tours & Travel | MCS Ceylon Travels`,
    description: dest.shortDescription,
    alternates: { canonical: `/travels/destinations/${dest.slug}` },
  };
}

export default async function DestinationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) {
    notFound();
  }

  const related = DESTINATIONS.filter(
    (d) => d.category === dest.category && d.slug !== dest.slug
  ).slice(0, 3);

  return (
    <>
      <section className="bg-[#0F4C81] py-14 sm:py-18 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'MCS Ceylon Travels', href: '/travels' },
              { label: 'Destinations', href: '/travels/destinations' },
              { label: dest.name },
            ]}
            light
          />
          <div className="max-w-3xl">
            <span className="animate-hero-rise inline-flex rounded-full bg-[#0D9488] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              {dest.category}
            </span>
            <h1 className="animate-hero-delay-1 mt-3 font-display text-3xl font-extrabold sm:text-5xl">
              {dest.name}
            </h1>
            <p className="animate-hero-delay-2 mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-teal-200">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>{dest.region}</span>
            </p>
            <p className="animate-hero-delay-2 mt-4 text-base sm:text-lg leading-relaxed text-slate-100">
              {dest.shortDescription}
            </p>
          </div>
        </div>
      </section>

      <DestinationJumpBar
        destinationName={dest.name}
        enquireHref={`/contact?division=travels&destination=${encodeURIComponent(dest.name)}#enquiry-form`}
      />

      <section id="overview" className="scroll-mt-32 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-8">
              <MotionReveal effect="scale">
                <div className="relative aspect-16/9 overflow-hidden rounded-3xl border border-[#E6D5B8] shadow-md">
                  <ImageWithFallback
                    src={dest.image}
                    alt={dest.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover"
                  />
                </div>
              </MotionReveal>

              <MotionReveal>
                <div className="space-y-3">
                  <h2 className="font-display text-2xl font-bold text-[#0F4C81]">
                    Discover {dest.name}
                  </h2>
                  <p className="text-base leading-relaxed text-[#667085]">
                    {dest.fullDescription}
                  </p>
                </div>
              </MotionReveal>

              <MotionReveal delay={0.05}>
                <div className="rounded-2xl border border-[#E6D5B8] bg-[#F7F1E5]/60 p-6 sm:p-8">
                  <h3 className="font-display text-xl font-bold text-[#0F4C81]">
                    Destination Highlights
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-[#19263A]">
                    {dest.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionReveal>

              <MotionReveal delay={0.08}>
                <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-6">
                  <div className="flex items-center gap-2 text-[#0D9488]">
                    <Heart className="h-5 w-5" aria-hidden="true" />
                    <h3 className="font-display text-lg font-bold text-[#0F4C81]">
                      Senior Citizen &amp; Comfort Notes
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#19263A]">
                    {dest.seniorFriendlyNotes}
                  </p>
                </div>
              </MotionReveal>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <MotionReveal delay={0.1} effect="slide-right">
                <div className="sticky top-28 space-y-6">
                <div className="rounded-2xl bg-[#0F4C81] p-6 text-white shadow-lg">
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
                    Visit {dest.name}
                  </p>
                  <h2 className="mt-2 font-display text-xl font-bold">
                    Enquire About {dest.name} Tours
                  </h2>
                  <p className="mt-2 text-sm text-slate-200">
                    Include {dest.name} in a custom family, pilgrimage, or senior-friendly Sri Lankan journey.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {dest.bestFor.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-teal-100"
                      >
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 space-y-3">
                    <Button
                      href={`/contact?division=travels&destination=${encodeURIComponent(
                        dest.name
                      )}#enquiry-form`}
                      variant="teal"
                      size="md"
                      className="w-full"
                      iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                    >
                      Enquire About {dest.name}
                    </Button>
                    <Button
                      href={getWhatsAppUrl(
                        `Hello MCS Ceylon Travels, I would like to enquire about visiting ${dest.name}.`
                      )}
                      external
                      variant="whatsapp"
                      size="md"
                      className="w-full"
                      iconLeft={<WhatsAppIcon className="h-4 w-4" />}
                    >
                      WhatsApp ({SITE_CONFIG.group.whatsappDisplay})
                    </Button>
                    <Button
                      href={getSecondaryWhatsAppUrl(
                        `Hello MCS Ceylon Travels, I would like to enquire about visiting ${dest.name}.`
                      )}
                      external
                      variant="whatsapp"
                      size="md"
                      className="w-full bg-[#15803D]/90 hover:bg-[#15803D] text-white"
                      iconLeft={<WhatsAppIcon className="h-4 w-4" />}
                    >
                      WhatsApp ({SITE_CONFIG.group.secondaryWhatsappDisplay})
                    </Button>
                    <a
                      href={getDestinationBloggerUrl(dest.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/12 px-4 py-2.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/25"
                    >
                      <BookOpen className="h-4 w-4 text-teal-200" aria-hidden="true" />
                      <span>Read in Blogger</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {related.length > 0 && (
                  <div className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-6">
                    <h3 className="font-display text-base font-bold text-[#0F4C81]">
                      More in {dest.category}
                    </h3>
                    <ul className="mt-3 space-y-1.5">
                      {related.map((r) => (
                        <li key={r.slug}>
                          <Link
                            href={`/travels/destinations/${r.slug}`}
                            className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-[#19263A] hover:bg-white hover:text-[#0D9488]"
                          >
                            <span>{r.name}</span>
                            <ArrowRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                </div>
              </MotionReveal>
            </aside>
          </div>

          <div className="mt-12 w-full space-y-10">
            <DestinationPhotoGallery
              destinationId={dest.id}
              destinationName={dest.name}
              fallbackImage={dest.image}
            />

            <DestinationHistoryTimeline
              destinationId={dest.id}
              destinationName={dest.name}
              heroImage={dest.image}
            />

            <TravelCostCalculator
              destinationId={dest.id}
              destinationName={dest.name}
            />
          </div>
        </div>
      </section>
    </>
  );
}
