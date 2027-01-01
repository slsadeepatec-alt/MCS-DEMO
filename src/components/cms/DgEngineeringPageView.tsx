'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  Factory,
  Gauge,
  Hotel,
  Mail,
  MapPin,
  Phone,
  Settings,
  ShoppingBag,
  Stethoscope,
  Target,
  Wind,
  Wrench,
} from 'lucide-react';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { CtaSection } from '@/components/cards/DomainCards';
import { useSiteCms } from '@/components/providers/SiteCmsProvider';
import { DG_ENGINEERING_PROFILE } from '@/data/dg-engineering';
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from '@/data/site-config';

const PROJECT_ICONS = [
  Building2,
  Hotel,
  Building2,
  ShoppingBag,
  Factory,
  Stethoscope,
] as const;

export function DgEngineeringPageView() {
  const { cms } = useSiteCms();
  const data = cms.dgEngineering ?? {
    enabled: true,
    brandName: DG_ENGINEERING_PROFILE.brandName,
    parentLabel: DG_ENGINEERING_PROFILE.parentLabel,
    specialtyLine: DG_ENGINEERING_PROFILE.specialtyLine,
    tagline: DG_ENGINEERING_PROFILE.tagline,
    address: DG_ENGINEERING_PROFILE.contact.address,
    whatsappNumber: DG_ENGINEERING_PROFILE.contact.whatsappNumber,
    whatsappDisplay: DG_ENGINEERING_PROFILE.contact.whatsappDisplay,
    email: DG_ENGINEERING_PROFILE.contact.email,
    heroImage: DG_ENGINEERING_PROFILE.heroImage,
    overviewParagraphs: [...DG_ENGINEERING_PROFILE.overview.paragraphs],
    mission: DG_ENGINEERING_PROFILE.mission,
    vision: DG_ENGINEERING_PROFILE.vision,
    targetProjects: [...DG_ENGINEERING_PROFILE.targetProjects],
    whyChoose: [...DG_ENGINEERING_PROFILE.whyChoose],
    coreServices: DG_ENGINEERING_PROFILE.coreServices.map((s) => ({
      id: s.id,
      title: s.title,
      description: s.description,
      items: [...s.items],
      image: s.image,
    })),
  };

  const waHref = getWhatsAppUrl(
    WHATSAPP_MESSAGES.dgEngineering,
    data.whatsappNumber
  );

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#142747] text-white">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={data.heroImage}
            alt="Commercial HVAC ductwork and air conditioning engineering by D&G Engineering"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1D36]/96 via-[#142747]/88 to-[#0369A1]/65" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-22 lg:px-8 lg:py-28">
          <Breadcrumb items={[{ label: 'D&G Engineering' }]} light />

          <div className="mt-4 max-w-4xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-sky-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-sky-100">
              <Wind className="h-4 w-4 text-sky-300" aria-hidden="true" />
              <span>{data.parentLabel}</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              {data.brandName}
            </h1>

            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#FF8A5C]">
              {data.specialtyLine}
            </p>

            <p className="max-w-2xl text-base sm:text-xl leading-relaxed text-slate-200">
              {data.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                href={waHref}
                external
                variant="whatsapp"
                size="lg"
                iconLeft={<WhatsAppIcon className="h-4 w-4" />}
              >
                WhatsApp {data.whatsappDisplay}
              </Button>
              <Button
                href="/contact?division=engineering#enquiry-form"
                variant="accent"
                size="lg"
                iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Request HVAC Quotation
              </Button>
              <Button href="#core-services" variant="outline-light" size="lg">
                Our Core Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Company Overview */}
      <section className="bg-white py-16 sm:py-20 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <MotionReveal className="lg:col-span-7 space-y-4">
              <SectionHeading
                eyebrow="01 · Company Overview"
                title="Specialised HVAC Engineering Solutions"
                description={data.overviewParagraphs[0] || ''}
              />
              {data.overviewParagraphs.slice(1).map((para, i) => (
                <p key={i} className="text-base leading-relaxed text-[#667085]">
                  {para}
                </p>
              ))}
            </MotionReveal>

            <MotionReveal delay={0.1} className="lg:col-span-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-5">
                  <Settings className="h-6 w-6 text-[#0284C7]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-base font-bold text-[#142747]">
                    System Design
                  </h3>
                  <p className="mt-1 text-xs text-[#667085]">
                    Cooling loads, equipment sizing &amp; ducting drawings.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-5">
                  <Wind className="h-6 w-6 text-[#274A9B]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-base font-bold text-[#142747]">
                    Installation
                  </h3>
                  <p className="mt-1 text-xs text-[#667085]">
                    Split, Inverter, VRF/VRV &amp; Chilled Water systems.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-5">
                  <ClipboardCheck className="h-6 w-6 text-[#0D9488]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-base font-bold text-[#142747]">
                    Commissioning
                  </h3>
                  <p className="mt-1 text-xs text-[#667085]">
                    Testing, air balancing &amp; handover reporting.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-5">
                  <Wrench className="h-6 w-6 text-[#F15A24]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-base font-bold text-[#142747]">
                    AMC &amp; Support
                  </h3>
                  <p className="mt-1 text-xs text-[#667085]">
                    Preventive servicing, repairs &amp; upgrades.
                  </p>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 2. Core Services */}
      <section id="core-services" className="bg-[#F5F7FB] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="02 · Our Core Services"
            title="End-to-End HVAC Engineering Capabilities"
            description="Complete lifecycle delivery from initial cooling load design through installation, commissioning, and ongoing maintenance."
            align="center"
          />

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {data.coreServices.map((service, index) => {
              const Icon =
                index === 0
                  ? Settings
                  : index === 1
                    ? Wind
                    : index === 2
                      ? Gauge
                      : Wrench;
              return (
                <MotionReveal key={service.id} delay={index * 0.06} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                      <ImageWithFallback
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#142747]/85 via-[#142747]/30 to-transparent" />
                      <div className="absolute bottom-4 left-6 right-6 flex items-center gap-3 text-white">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0284C7]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="font-display text-xl font-bold">{service.title}</h3>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-sm leading-relaxed text-[#667085]">
                        {service.description}
                      </p>
                      <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-[#19263A]">
                        {service.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Target Projects */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="03 · Our Target Projects"
            title="Building Sectors We Serve"
            description="Engineered air conditioning and ventilation solutions tailored for diverse residential, hospitality, commercial, industrial, and institutional environments."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.targetProjects.map((project, index) => {
              const Icon = PROJECT_ICONS[index % PROJECT_ICONS.length];
              return (
                <MotionReveal key={project} delay={index * 0.05}>
                  <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-[#F5F7FB] p-5 transition-colors hover:border-[#0284C7]/50 hover:bg-white">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#142747] text-sky-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="text-sm sm:text-base font-semibold text-[#142747]">
                      {project}
                    </p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 & 5. Mission & Vision + 6. Why Choose */}
      <section className="bg-[#142747] py-16 sm:py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 grid gap-6 sm:grid-cols-2">
              <MotionReveal className="h-full">
                <div className="h-full rounded-3xl border border-white/15 bg-white/8 p-7 backdrop-blur-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0284C7] text-white">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-sky-300">
                    04 · Our Mission
                  </p>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-200">
                    {data.mission}
                  </p>
                </div>
              </MotionReveal>

              <MotionReveal delay={0.08} className="h-full">
                <div className="h-full rounded-3xl border border-white/15 bg-white/8 p-7 backdrop-blur-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F15A24] text-white">
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF8A5C]">
                    05 · Our Vision
                  </p>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-200">
                    {data.vision}
                  </p>
                </div>
              </MotionReveal>
            </div>

            <MotionReveal delay={0.1} className="lg:col-span-6">
              <div className="h-full rounded-3xl border border-white/15 bg-white p-7 sm:p-8 text-[#142747] shadow-xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0284C7]">
                  06 · Why Choose D&amp;G Engineering?
                </p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {data.whyChoose.map((reason) => (
                    <li key={reason} className="flex items-start gap-2.5 text-sm font-medium">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]"
                        aria-hidden="true"
                      />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 7. MCS Group – Our Parent Company */}
      <section className="bg-[#F5F7FB] py-16 sm:py-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="07 · MCS Group – Our Parent Company"
            title="Operating Under the MCS Group Umbrella"
            description="D&G Engineering collaborates alongside our sibling business divisions across engineering, tourism, natural foods, and technical education."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DG_ENGINEERING_PROFILE.parentCompanyDivisions.map((div) => (
              <Link
                key={div.name}
                href={div.href}
                className={`group flex flex-col justify-between rounded-2xl border p-5 transition-all hover:-translate-y-0.5 hover:shadow-md ${
                  div.href === '/dg-engineering'
                    ? 'border-[#0284C7] bg-sky-50/60'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div>
                  <h3 className="font-display text-base font-bold text-[#142747] group-hover:text-[#0284C7]">
                    {div.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#667085]">{div.description}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#274A9B]">
                  <span>View Division</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contact Information */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-6">
              <MapPin className="h-5 w-5 text-[#0284C7]" aria-hidden="true" />
              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#667085]">
                Address
              </p>
              <p className="mt-1 text-sm font-semibold text-[#142747]">{data.address}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-6">
              <Phone className="h-5 w-5 text-[#15803D]" aria-hidden="true" />
              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#667085]">
                WhatsApp
              </p>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-sm font-semibold text-[#142747] hover:text-[#15803D]"
              >
                {data.whatsappDisplay}
              </a>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-6">
              <Mail className="h-5 w-5 text-[#F15A24]" aria-hidden="true" />
              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#667085]">
                Email
              </p>
              <a
                href={`mailto:${data.email}`}
                className="mt-1 block break-all text-sm font-semibold text-[#142747] hover:text-[#274A9B]"
              >
                {data.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow={data.parentLabel}
        title={data.tagline}
        description="Speak with D&G Engineering for HVAC system design, VRF/VRV or chilled water installation, testing & commissioning, and Annual Maintenance Contracts."
        theme="navy"
        actions={
          <>
            <Button
              href={waHref}
              external
              variant="whatsapp"
              size="lg"
              iconLeft={<WhatsAppIcon className="h-4 w-4" />}
            >
              WhatsApp {data.whatsappDisplay}
            </Button>
            <Button
              href={`mailto:${data.email}`}
              variant="accent"
              size="lg"
              iconLeft={<Mail className="h-4 w-4" aria-hidden="true" />}
            >
              Email Us
            </Button>
          </>
        }
      />
    </>
  );
}
