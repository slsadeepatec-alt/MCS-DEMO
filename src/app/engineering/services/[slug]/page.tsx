import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  Sun,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { RetailProductGrid } from '@/components/cms/RetailProductGrid';
import {
  ENGINEERING_SERVICES,
  getEngineeringServiceBySlug,
} from '@/data/engineering';
import { SITE_CONFIG, getWhatsAppUrl } from '@/data/site-config';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ENGINEERING_SERVICES.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getEngineeringServiceBySlug(slug);
  if (!service) {
    return { title: 'Service Not Found' };
  }
  return {
    title: `${service.title} | MCS Engineering`,
    description: service.summary,
    alternates: { canonical: `/engineering/services/${service.slug}` },
  };
}

export default async function EngineeringServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getEngineeringServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const otherServices = ENGINEERING_SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <section className="bg-[#142747] py-14 sm:py-18 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'MCS Engineering', href: '/engineering' },
              { label: 'Services', href: '/engineering/services' },
              { label: service.title },
            ]}
            light
          />
          <div className="max-w-3xl">
            <span className="animate-hero-rise inline-flex rounded-full bg-[#F15A24] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              {service.category}
            </span>
            <h1 className="animate-hero-delay-1 mt-3 font-display text-3xl font-extrabold sm:text-5xl">
              {service.title}
            </h1>
            <p className="animate-hero-delay-2 mt-4 text-base sm:text-lg leading-relaxed text-slate-200">
              {service.summary}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Main Content */}
            <div className="lg:col-span-8 space-y-10">
              <MotionReveal effect="scale">
                <div className="relative aspect-16/9 overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-md">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover"
                  />
                </div>
              </MotionReveal>

              <MotionReveal>
                <div className="space-y-4">
                  <h2 className="font-display text-2xl font-bold text-[#142747]">
                    Service Overview
                  </h2>
                  <p className="text-base leading-relaxed text-[#667085]">
                    {service.description}
                  </p>
                </div>
              </MotionReveal>

              {service.slug === 'solar-systems' && (
                <MotionReveal delay={0.05}>
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8">
                    <div className="flex items-center gap-2.5 text-[#15803D]">
                      <Sun className="h-6 w-6" aria-hidden="true" />
                      <h3 className="font-display text-xl font-bold">
                        End-to-End Photovoltaic Solar Capabilities
                      </h3>
                    </div>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#19263A]">
                      As described in our company profile, MCS Engineering covers the full photovoltaic value chain—project development, turnkey construction, financing coordination, and operations &amp; maintenance—focusing on technical and economical optimisation for commercial and investor-backed solar plants.
                    </p>
                  </div>
                </MotionReveal>
              )}

              {/* Scope of Works */}
              <MotionReveal delay={0.06}>
                <div className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-6 sm:p-8">
                  <h2 className="font-display text-xl font-bold text-[#142747]">
                    Scope of Works &amp; Capabilities
                  </h2>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {service.scopeItems.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl bg-white p-3.5 text-sm font-medium text-[#19263A] border border-slate-200/70"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#F15A24]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionReveal>

              {service.deliverables && (
                <MotionReveal delay={0.08}>
                  <div className="space-y-4">
                    <h2 className="font-display text-xl font-bold text-[#142747]">
                      Engineering Deliverables
                    </h2>
                    <div className="grid gap-4 sm:grid-cols-3">
                      {service.deliverables.map((del) => (
                        <div
                          key={del}
                          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                        >
                          <CheckCircle2
                            className="h-5 w-5 text-[#274A9B]"
                            aria-hidden="true"
                          />
                          <p className="mt-2.5 text-sm font-semibold text-[#142747]">
                            {del}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </MotionReveal>
              )}

              {/* Editable Retail Product Categories */}
              {service.isRetail && (
                <MotionReveal delay={0.08}>
                  <div className="space-y-5">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-[#142747]">
                        Supply &amp; Retail Product Categories
                      </h2>
                      <p className="mt-1.5 text-sm text-[#667085]">
                        Product categories can be managed via the Administration Dashboard. Pricing and stock availability are confirmed upon enquiry.
                      </p>
                    </div>

                    <RetailProductGrid />
                  </div>
                </MotionReveal>
              )}
            </div>

            {/* Sticky Sidebar CTA */}
            <aside className="lg:col-span-4 space-y-6">
              <MotionReveal delay={0.1} effect="slide-right">
                <div className="sticky top-28 space-y-6">
                <div className="rounded-2xl border border-[#274A9B]/20 bg-[#142747] p-6 text-white shadow-lg">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#FF8A5C]">
                    Request a Quote
                  </p>
                  <h2 className="mt-2 font-display text-xl font-bold">
                    Enquire About {service.shortTitle}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Share your drawings, site location, or project scope with MCS Engineering for a tailored quotation.
                  </p>
                  <div className="mt-6 space-y-3">
                    <Button
                      href={`/contact?division=engineering&service=${encodeURIComponent(service.slug)}&subject=${encodeURIComponent(
                        `Quotation Request: ${service.title}`
                      )}#enquiry-form`}
                      variant="accent"
                      size="md"
                      className="w-full"
                      iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                    >
                      Request a Quote
                    </Button>
                    <Button
                      href={getWhatsAppUrl(
                        `Hello MCS Engineering, I would like to request a quote for ${service.title}.`
                      )}
                      external
                      variant="whatsapp"
                      size="md"
                      className="w-full"
                      iconLeft={<WhatsAppIcon className="h-4 w-4" />}
                    >
                      WhatsApp Engineering
                    </Button>
                    <Button
                      href={SITE_CONFIG.engineering.phones[0].href}
                      variant="outline-light"
                      size="md"
                      className="w-full"
                      iconLeft={<Phone className="h-4 w-4" aria-hidden="true" />}
                    >
                      Call {SITE_CONFIG.engineering.phones[0].display}
                    </Button>
                  </div>
                </div>

                {/* Other Services Navigation */}
                <div className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-6">
                  <h3 className="font-display text-base font-bold text-[#142747]">
                    Other Engineering Services
                  </h3>
                  <ul className="mt-4 space-y-1.5">
                    {otherServices.map((other) => (
                      <li key={other.slug}>
                        <Link
                          href={`/engineering/services/${other.slug}`}
                          className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-[#19263A] hover:bg-white hover:text-[#274A9B] transition-colors"
                        >
                          <span>{other.title}</span>
                          <ArrowRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                </div>
              </MotionReveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
