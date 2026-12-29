import type { Metadata } from 'next';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { CtaSection } from '@/components/cards/DomainCards';
import { TRAVEL_SERVICES } from '@/data/travels';
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Travel Services | MCS Ceylon Travels',
  description:
    'Explore all ten MCS Ceylon Travels services: Senior Citizen Tourism, Domestic & Inbound Tours, Buddhist Pilgrimages, Cultural Heritage, Wildlife, Hill Country, Beaches, Family & Customised Travel.',
  alternates: { canonical: '/travels/services' },
};

export default function TravelServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#0F4C81] py-14 sm:py-18 text-white">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="/images/travels/ella.jpg"
            alt="Nine Arch Bridge and scenic Sri Lanka travel experiences"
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
              { label: 'Travel Services' },
            ]}
            light
          />
          <div className="max-w-3xl">
            <p className="animate-hero-rise text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
              MCS Ceylon Travels
            </p>
            <h1 className="animate-hero-delay-1 mt-2 font-display text-3xl font-extrabold sm:text-5xl">
              Our Travel &amp; Tourism Services
            </h1>
            <p className="animate-hero-delay-2 mt-4 text-base sm:text-lg leading-relaxed text-slate-200">
              Thoughtfully organised tourism services across Sri Lanka—tailored for senior citizens, families, local travellers, and international visitors.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F1E5]/45 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {TRAVEL_SERVICES.map((service, idx) => (
              <MotionReveal
                key={service.id}
                delay={(idx % 2) * 0.08}
                effect="scale"
                className="h-full"
              >
                <article
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E6D5B8] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                <div className="relative h-60 w-full overflow-hidden bg-slate-100">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F4C81]/75 via-transparent to-transparent" />
                  {service.featuredForSeniors && (
                    <span className="absolute top-4 left-4 rounded-full bg-[#0D9488] px-3 py-1 text-xs font-bold text-white shadow-xs">
                      Senior Citizen Friendly
                    </span>
                  )}
                  <h2 className="absolute bottom-4 left-5 right-5 font-display text-2xl font-bold text-white drop-shadow-xs">
                    {service.title}
                  </h2>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-sm sm:text-base leading-relaxed text-[#667085]">
                      {service.shortDescription}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-[#19263A]">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button
                      href={`/contact?division=travels&category=${encodeURIComponent(
                        service.title
                      )}#enquiry-form`}
                      variant="teal"
                      size="md"
                      className="flex-1"
                      iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                    >
                      Enquire Now
                    </Button>
                    <Button
                      href={getWhatsAppUrl(
                        `Hello MCS Ceylon Travels, I would like to enquire about ${service.title}.`
                      )}
                      external
                      variant="outline"
                      size="md"
                      iconLeft={
                        <WhatsAppIcon className="h-4 w-4 text-[#15803D]" />
                      }
                    >
                      WhatsApp
                    </Button>
                  </div>
                </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Customised Journeys"
        title="Looking for a Personalised Sri Lanka Itinerary?"
        description="Tell us your preferred destinations, group size, and travel dates—our team will coordinate the details."
        theme="teal"
        actions={
          <>
            <Button
              href="/contact?division=travels#enquiry-form"
              variant="accent"
              size="lg"
            >
              Send Travel Enquiry
            </Button>
            <Button
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.travels)}
              external
              variant="outline-light"
              size="lg"
              iconLeft={<WhatsAppIcon className="h-4 w-4" />}
            >
              Chat on WhatsApp
            </Button>
          </>
        }
      />
    </>
  );
}
