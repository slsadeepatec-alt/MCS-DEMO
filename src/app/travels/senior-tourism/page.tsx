import type { Metadata } from 'next';
import {
  CheckCircle2,
  Heart,
  Info,
  Phone,
  Sparkles,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { PackageCard } from '@/components/cards/DomainCards';
import { TravelEnquiryForm } from '@/components/forms/TravelEnquiryForm';
import { MCS_TRAVELS_PROFILE, TRAVEL_PACKAGES } from '@/data/travels';
import { SITE_CONFIG, WHATSAPP_MESSAGES, getWhatsAppUrl } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Senior Citizen Tourism Sri Lanka | MCS Ceylon Travels',
  description:
    'Comfortable, safe, and relaxed Sri Lankan tours thoughtfully coordinated for senior citizens by MCS Ceylon Travels — pilgrimages, hill country, coastal leisure, and family group trips.',
  alternates: { canonical: '/travels/senior-tourism' },
};

export default function SeniorTourismPage() {
  return (
    <>
      {/* Accessible Senior-Friendly Hero */}
      <section className="relative overflow-hidden bg-[#0F4C81] py-18 sm:py-24 text-white">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="/images/travels/senior-tourism.jpg"
            alt="Senior travellers enjoying peaceful Sri Lankan hill-country scenery"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F4C81]/95 via-[#0F4C81]/85 to-[#0D9488]/45" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'MCS Ceylon Travels', href: '/travels' },
              { label: 'Senior Citizen Tourism' },
            ]}
            light
          />

          <div className="max-w-3xl space-y-6">
            <span className="animate-hero-rise inline-flex items-center gap-2 rounded-full bg-[#0D9488] px-4 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
              <Heart className="h-4 w-4" aria-hidden="true" />
              <span>Signature Focus · Senior Citizen Tourism</span>
            </span>

            <h1 className="animate-hero-delay-1 font-display text-3xl font-extrabold tracking-tight sm:text-5xl leading-[1.12]">
              {MCS_TRAVELS_PROFILE.seniorTourism.headline}
            </h1>

            <p className="animate-hero-delay-2 text-lg sm:text-2xl font-semibold text-teal-200">
              {MCS_TRAVELS_PROFILE.seniorTourism.subheadline}
            </p>

            <p className="animate-hero-delay-2 text-base sm:text-lg leading-relaxed text-slate-100">
              {MCS_TRAVELS_PROFILE.seniorTourism.description}
            </p>

            <div className="animate-hero-delay-3 flex flex-wrap gap-4 pt-2">
              <Button href="#senior-enquiry" variant="accent" size="lg">
                Request Senior Tour Planning
              </Button>
              <Button
                href={getWhatsAppUrl(WHATSAPP_MESSAGES.seniorTourism)}
                external
                variant="whatsapp"
                size="lg"
                iconLeft={<WhatsAppIcon className="h-5 w-5" />}
              >
                WhatsApp: {SITE_CONFIG.travels.phones[0].display}
              </Button>
              <Button
                href={SITE_CONFIG.travels.phones[0].href}
                variant="outline-light"
                size="lg"
                iconLeft={<Phone className="h-5 w-5" aria-hidden="true" />}
              >
                Call Us Directly
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Nine Pillars of Senior Citizen Travel Comfort */}
      <section className="bg-[#F7F1E5] py-16 sm:py-22 border-b border-[#E6D5B8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Thoughtful Travel Coordination"
            title="Designed Around Comfort, Pace & Peace of Mind"
            description="Every detail is arranged so senior travellers and their families can focus on enjoying Sri Lanka’s sacred sites, nature, and culture."
            theme="travels"
            align="center"
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MCS_TRAVELS_PROFILE.seniorTourism.highlights.map((item, idx) => (
              <MotionReveal
                key={item.title}
                delay={(idx % 3) * 0.06}
                effect="scale"
                className="h-full"
              >
                <div className="h-full rounded-2xl border border-[#E6D5B8] bg-white p-6 sm:p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0D9488] text-white">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-[#0F4C81]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-base leading-relaxed text-[#19263A]/85">
                    {item.description}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>

          <MotionReveal yOffset={14} delay={0.08}>
            <div className="mt-10 flex items-start gap-3 rounded-2xl border border-[#0F4C81]/20 bg-white p-5 text-sm sm:text-base text-[#19263A]">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C81]"
                aria-hidden="true"
              />
              <p>
                <strong>Important Transparency Note:</strong>{' '}
                {MCS_TRAVELS_PROFILE.seniorTourism.clarificationNote}
              </p>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Suggested Senior-Friendly Route Ideas */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Suggested Routes"
            title="Popular Senior-Friendly Sri Lanka Circuits"
            description="Flexible route ideas tailored to unhurried sightseeing, pilgrimages, hill-country rest, and coastal relaxation."
            theme="travels"
          />

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {TRAVEL_PACKAGES.filter((p) => p.seniorFriendly).map((pkg, idx) => (
              <PackageCard key={pkg.id} pkg={pkg} delay={(idx % 2) * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* Accessible Senior Tour Enquiry Form */}
      <section
        id="senior-enquiry"
        className="bg-[#F5F7FB] py-16 sm:py-22 border-t border-slate-200"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <MotionReveal yOffset={16}>
            <div className="mb-8 text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Personalised Assistance</span>
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#0F4C81]">
                Enquire About Senior Citizen Travel
              </h2>
              <p className="mt-2 text-base text-[#667085]">
                Share your preferred destinations, rest preferences, or group requirements—or speak with us directly on {SITE_CONFIG.travels.phones[0].display}.
              </p>
            </div>
          </MotionReveal>

          <MotionReveal yOffset={20} delay={0.08}>
            <TravelEnquiryForm defaultCategory="Senior Citizen Tourism" />
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
