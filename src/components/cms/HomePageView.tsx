'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Compass,
  GraduationCap,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Sparkles,
  Users,
  Wind,
} from 'lucide-react';
import { ArthaAcademyLogo } from '@/components/ui/BrandMark';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { CtaSection } from '@/components/cards/DomainCards';
import {
  EngineeringPreviewCard,
  type EngineeringPreviewIcon,
} from '@/components/engineering/EngineeringPreviewCard';
import { CustomCmsBlocks, useSiteCms } from '@/components/providers/SiteCmsProvider';
import { CorporateStatsStrip } from '@/components/cms/CorporateStatsStrip';
import { MCS_GROUP_CONTENT } from '@/data/group';
import { ENGINEERING_SERVICES } from '@/data/engineering';
import { DESTINATIONS } from '@/data/travels';
import { VITANATURE_CATEGORIES } from '@/data/vitanature';
import { WHATSAPP_MESSAGES } from '@/data/site-config';

const WHY_ICONS = {
  award: Award,
  check: CheckCircle2,
  heart: HeartHandshake,
  shield: ShieldCheck,
  sparkles: Sparkles,
  users: Users,
};

const ENGINEERING_PREVIEW_ITEMS = ([
  {
    title: 'Plumbing',
    slug: 'plumbing-sanitary-systems',
    desc: 'Sanitary, drainage, rainwater, sewage treatment & LPG systems.',
    icon: 'plumbing',
  },
  {
    title: 'HVAC',
    slug: 'hvac-systems',
    desc: 'GI/PI ducting, chilled water piping, DX, package & FCU systems.',
    icon: 'hvac',
  },
  {
    title: 'Electrical',
    slug: 'electrical-systems',
    desc: 'Power distribution, wiring, LV, CCTV, PA & data infrastructure.',
    icon: 'electrical',
  },
  {
    title: 'Civil Construction',
    slug: 'civil-engineering-construction',
    desc: 'House & commercial design, construction, BOQ & council approvals.',
    icon: 'civil',
  },
  {
    title: 'Solar Systems',
    slug: 'solar-systems',
    desc: 'Commercial & large-scale photovoltaic plants and solar O&M.',
    icon: 'solar',
  },
  {
    title: 'Fire Protection',
    slug: 'fire-protection-systems',
    desc: 'Sprinklers, fire alarms, emergency & exit lighting systems.',
    icon: 'fire',
  },
  {
    title: 'Steel Fabrication',
    slug: 'steel-fabrication',
    desc: 'Steel buildings, roof trusses, handrails & custom gates.',
    icon: 'steel',
  },
  {
    title: 'Maintenance',
    slug: 'hvac-systems',
    desc: 'Residential, commercial & industrial MEP servicing and upgrades.',
    icon: 'maintenance',
  },
] satisfies Array<{
  title: string;
  slug: string;
  desc: string;
  icon: EngineeringPreviewIcon;
}>).map((item) => {
  const service = ENGINEERING_SERVICES.find((entry) => entry.slug === item.slug);
  if (!service) {
    throw new Error(`Missing engineering service image for "${item.slug}".`);
  }

  return { ...item, image: service.image, imageAlt: service.imageAlt };
});

const FEATURED_DESTINATION_SLUGS = [
  'sigiriya',
  'kandy',
  'ella',
  'nuwara-eliya',
  'yala',
  'galle',
  'bentota',
  'anuradhapura',
];

export function HomePageView() {
  const { cms } = useSiteCms();
  const home = cms.pages.home;
  const sections = cms.features.homeSections;

  const featuredDestinations = FEATURED_DESTINATION_SLUGS.map((slug) =>
    DESTINATIONS.find((d) => d.slug === slug)
  ).filter((d): d is NonNullable<typeof d> => Boolean(d));

  const waDigits = cms.contact.whatsappNumber.replace(/\D/g, '') || '94762754503';
  const waHref = (msg: string) =>
    `https://wa.me/${waDigits}?text=${encodeURIComponent(msg)}`;

  const engDiv = home.divisions.find((d) => d.id === 'engineering') ?? home.divisions[0];
  const trvDiv = home.divisions.find((d) => d.id === 'travels') ?? home.divisions[1];
  const vitaDiv = home.divisions.find((d) => d.id === 'vitanature') ?? home.divisions[2];

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#142747] text-white">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={home.heroImage}
            alt={MCS_GROUP_CONTENT.hero.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#142747]/95 via-[#142747]/80 to-[#142747]/70 lg:to-[#142747]/35" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
          <div className="grid items-center gap-8 sm:gap-10 lg:gap-12 lg:grid-cols-12">
            <MotionReveal className="lg:col-span-7 space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-slate-100 backdrop-blur-sm">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#F15A24]" />
                <span>{home.heroEyebrow}</span>
              </div>

              <h1 className="font-display max-w-[21ch] text-balance text-2xl min-[360px]:text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
                {home.heroHeadline}
              </h1>

              <p className="max-w-[58ch] text-pretty text-base leading-relaxed text-slate-100 sm:text-lg">
                {home.heroDescription}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 pt-1 sm:pt-2">
                <Button
                  href={home.heroPrimaryCtaHref}
                  variant="accent"
                  size="lg"
                  iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  {home.heroPrimaryCtaLabel}
                </Button>
                <Button href={home.heroSecondaryCtaHref} variant="outline-light" size="lg">
                  {home.heroSecondaryCtaLabel}
                </Button>
                <Button
                  href={waHref(WHATSAPP_MESSAGES.general)}
                  external
                  variant="whatsapp"
                  size="lg"
                  iconLeft={<WhatsAppIcon className="h-4 w-4" />}
                >
                  WhatsApp
                </Button>
              </div>
            </MotionReveal>

            {/* Dual-Division Visual Card */}
            <MotionReveal delay={0.12} className="lg:col-span-5">
              <div className="grid gap-3 sm:gap-4 rounded-2xl sm:rounded-3xl border border-white/15 bg-white/10 p-3.5 sm:p-5 backdrop-blur-md">
                <Link
                  href="/engineering"
                  className="group flex items-center gap-4 rounded-2xl bg-white p-4 text-[#142747] shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                    <ImageWithFallback
                      src={engDiv.image}
                      alt={engDiv.imageAlt}
                      fill
                      sizes="120px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#F15A24]">
                      Engineering Division
                    </span>
                    <h2 className="font-display text-lg font-bold text-[#142747]">
                      {engDiv.name}
                    </h2>
                    <p className="text-xs text-[#667085] line-clamp-2">{engDiv.subtitle}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-[#274A9B] group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/travels"
                  className="group flex items-center gap-4 rounded-2xl bg-[#F7F1E5] p-4 text-[#142747] shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                    <ImageWithFallback
                      src={trvDiv.image}
                      alt={trvDiv.imageAlt}
                      fill
                      sizes="120px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0D9488]">
                      Tourism Division
                    </span>
                    <h2 className="font-display text-lg font-bold text-[#0F4C81]">
                      {trvDiv.name}
                    </h2>
                    <p className="text-xs text-[#667085] line-clamp-2">{trvDiv.subtitle}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-[#0D9488] group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/vitanature"
                  className="group flex items-center gap-4 rounded-2xl bg-[#F7F9F2] p-4 text-[#233126] shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                    <ImageWithFallback
                      src={vitaDiv.image}
                      alt={vitaDiv.imageAlt}
                      fill
                      sizes="120px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#2E7D32]">
                      {vitaDiv.statusLabel}
                    </span>
                    <h2 className="font-display text-lg font-bold text-[#174D32]">
                      {vitaDiv.name}
                    </h2>
                    <p className="text-xs text-[#667085] line-clamp-2">{vitaDiv.subtitle}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-[#2E7D32] group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      <CorporateStatsStrip />

      {/* SECTION 1 – INTRODUCTION */}
      {sections.welcome && (
        <section className="border-b border-slate-100 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <MotionReveal className="lg:col-span-7">
                <SectionHeading
                  eyebrow={home.welcomeEyebrow}
                  title={home.welcomeHeading}
                  description={home.welcomeDescription}
                />
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#667085]">
                  {home.welcomeSecondaryParagraph}
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button href="/about" variant="outline" size="md">
                    About MCS Group
                  </Button>
                  <Button href="/contact" variant="primary" size="md">
                    Connect With Us
                  </Button>
                </div>
              </MotionReveal>

              <MotionReveal delay={0.1} className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-6 sm:p-8 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#274A9B] text-white">
                      <Building2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#142747]">
                        {engDiv.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#667085]">{engDiv.description}</p>
                    </div>
                  </div>
                  <div className="border-t border-slate-200 pt-5 flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0D9488] text-white">
                      <Compass className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#0F4C81]">
                        {trvDiv.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#667085]">{trvDiv.description}</p>
                    </div>
                  </div>
                  <div className="border-t border-slate-200 pt-5 flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2E7D32] text-white">
                      <Leaf className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#174D32]">
                        {vitaDiv.name}{' '}
                        <span className="text-xs font-semibold text-amber-700">
                          ({vitaDiv.statusLabel})
                        </span>
                      </h3>
                      <p className="mt-1 text-sm text-[#667085]">{vitaDiv.description}</p>
                    </div>
                  </div>
                </div>
              </MotionReveal>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 2 – OUR BUSINESSES */}
      {sections.businesses && (
        <section id="businesses" className="bg-[#F5F7FB] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow={home.businessesEyebrow}
              title={home.businessesHeading}
              description={home.businessesDescription}
              align="center"
            />

            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {/* MCS Engineering Card */}
              <MotionReveal>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative h-60 w-full overflow-hidden bg-slate-100">
                    <ImageWithFallback
                      src={engDiv.image}
                      alt={engDiv.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#142747]/80 via-[#142747]/20 to-transparent" />
                    <div className="absolute bottom-5 left-6 right-6 text-white">
                      <span className="inline-block rounded-full bg-[#F15A24] px-3 py-1 text-xs font-bold uppercase tracking-wider">
                        {engDiv.subtitle}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-bold">{engDiv.name}</h3>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <p className="text-sm sm:text-base leading-relaxed text-[#667085]">
                      {engDiv.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2.5">
                      <Button
                        href="/engineering"
                        variant="primary"
                        size="md"
                        iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                      >
                        {engDiv.ctaLabel}
                      </Button>
                      <Button href="/engineering/services" variant="outline" size="md">
                        Services
                      </Button>
                    </div>
                  </div>
                </article>
              </MotionReveal>

              {/* MCS Ceylon Travels Card */}
              <MotionReveal delay={0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E6D5B8] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative h-60 w-full overflow-hidden bg-[#F7F1E5]">
                    <ImageWithFallback
                      src={trvDiv.image}
                      alt={trvDiv.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F4C81]/80 via-[#0F4C81]/20 to-transparent" />
                    <div className="absolute bottom-5 left-6 right-6 text-white">
                      <span className="inline-block rounded-full bg-[#0D9488] px-3 py-1 text-xs font-bold uppercase tracking-wider">
                        {trvDiv.subtitle}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-bold">{trvDiv.name}</h3>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <p className="text-sm sm:text-base leading-relaxed text-[#667085]">
                      {trvDiv.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2.5">
                      <Button
                        href="/travels"
                        variant="teal"
                        size="md"
                        iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                      >
                        {trvDiv.ctaLabel}
                      </Button>
                      <Button href="/travels/senior-tourism" variant="outline" size="md">
                        Senior Tours
                      </Button>
                    </div>
                  </div>
                </article>
              </MotionReveal>

              {/* MCS VitaNature Card */}
              <MotionReveal delay={0.16}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E9DDC7] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative h-60 w-full overflow-hidden bg-[#FFF8E8]">
                    <ImageWithFallback
                      src={vitaDiv.image}
                      alt={vitaDiv.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#174D32]/85 via-[#174D32]/25 to-transparent" />
                    <div className="absolute bottom-5 left-6 right-6 text-white">
                      <span className="inline-block rounded-full bg-[#E5B847] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#174D32]">
                        {vitaDiv.statusLabel}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-bold">{vitaDiv.name}</h3>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <p className="text-sm sm:text-base leading-relaxed text-[#667085]">
                      {vitaDiv.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2.5">
                      <Button
                        href="/vitanature"
                        variant="vitanature"
                        size="md"
                        iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                      >
                        {vitaDiv.ctaLabel}
                      </Button>
                      <Button href="/vitanature/enquiry" variant="outline" size="md">
                        Enquire
                      </Button>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            </div>

            {/* Specialist HVAC & Education Initiatives */}
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <MotionReveal delay={0.08}>
                <article className="group flex h-full flex-col sm:flex-row overflow-hidden rounded-3xl border border-sky-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative h-48 sm:h-auto sm:w-52 shrink-0 overflow-hidden bg-slate-100">
                    <ImageWithFallback
                      src="/images/engineering/hvac.jpg"
                      alt="D&G Engineering HVAC design and installation"
                      fill
                      sizes="(max-width: 640px) 100vw, 220px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#142747]/70 to-transparent sm:bg-gradient-to-r" />
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#0284C7] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      <Wind className="h-3 w-3" aria-hidden="true" />
                      <span>Specialist HVAC</span>
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
                        A Member of MCS Group
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold text-[#142747]">
                        D&amp;G Engineering
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                        Specialised HVAC system design, supply, installation (Split, Inverter, VRF/VRV &amp; Chilled Water), testing, commissioning, and AMC maintenance.
                      </p>
                    </div>
                    <div className="mt-5">
                      <Button
                        href="/dg-engineering"
                        variant="primary"
                        size="sm"
                        className="!bg-[#0284C7] hover:!bg-[#0369A1]"
                        iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                      >
                        Explore D&amp;G Engineering
                      </Button>
                    </div>
                  </div>
                </article>
              </MotionReveal>

              <MotionReveal delay={0.14}>
                <article className="group flex h-full flex-col sm:flex-row overflow-hidden rounded-3xl border border-red-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex sm:w-52 shrink-0 flex-col items-center justify-center bg-gradient-to-br from-red-50 via-white to-slate-50 p-6 border-b sm:border-b-0 sm:border-r border-red-100">
                    <ArthaAcademyLogo size="md" className="border-slate-100 shadow-xs" />
                    <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#DC2626] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      <GraduationCap className="h-3 w-3" aria-hidden="true" />
                      <span>Education</span>
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#DC2626]">
                        Under MCS Group of Companies
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold text-[#142747]">
                        Artha Academy
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                        Mathematics Classes (Grades 6–11) and practical AC &amp; Electrical Technician Certificate Courses. Empowering knowledge and building skills.
                      </p>
                    </div>
                    <div className="mt-5">
                      <Button
                        href="/artha-academy"
                        variant="accent"
                        size="sm"
                        className="!bg-[#DC2626] hover:!bg-[#B91C1C]"
                        iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                      >
                        Explore Artha Academy
                      </Button>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 3 – WHY CHOOSE MCS GROUP */}
      {sections.coreValues && (
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow={home.valuesEyebrow}
              title={home.valuesHeading}
              description={home.valuesDescription}
              align="center"
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {MCS_GROUP_CONTENT.whyChoose.map((value, idx) => {
                const Icon = WHY_ICONS[value.iconName];
                return (
                  <MotionReveal key={value.id} delay={idx * 0.05}>
                    <div className="h-full rounded-2xl border border-slate-200 bg-[#F5F7FB]/60 p-6 transition-colors hover:border-[#274A9B]/40 hover:bg-white hover:shadow-md">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#274A9B] text-white">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-bold text-[#142747]">
                        {value.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                        {value.description}
                      </p>
                    </div>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 4 – ENGINEERING PREVIEW */}
      {sections.engineeringPreview && (
        <section className="bg-[#142747] py-16 sm:py-24 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                eyebrow={home.engineeringEyebrow}
                title={home.engineeringHeading}
                description={home.engineeringDescription}
                theme="dark"
              />
              <Button
                href="/engineering/services"
                variant="accent"
                size="md"
                iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                className="shrink-0 w-fit"
              >
                View Engineering Services
              </Button>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ENGINEERING_PREVIEW_ITEMS.map((item, index) => (
                <EngineeringPreviewCard
                  href={item.icon === 'maintenance' ? '/engineering/services#maintenance' : undefined}
                  key={item.title}
                  {...item}
                  delay={index * 0.05}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 5 – DISCOVER SRI LANKA */}
      {sections.travelDestinations && (
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                eyebrow={home.travelsEyebrow}
                title={home.travelsHeading}
                description={home.travelsDescription}
                theme="travels"
              />
              <Button
                href="/travels"
                variant="teal"
                size="md"
                iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                className="shrink-0 w-fit"
              >
                Explore MCS Ceylon Travels
              </Button>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredDestinations.map((dest, index) => (
                <MotionReveal key={dest.id} delay={index * 0.06} className="h-full">
                  <Link
                    href={`/travels/destinations/${dest.slug}`}
                    className="group relative block aspect-4/5 overflow-hidden rounded-2xl bg-slate-100 shadow-sm"
                  >
                    <ImageWithFallback
                      src={dest.image}
                      alt={dest.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F4C81]/90 via-[#0F4C81]/20 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-teal-200">
                        {dest.category}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold">{dest.name}</h3>
                    </div>
                  </Link>
                </MotionReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 6 – SENIOR CITIZEN TOURISM */}
      {sections.seniorFocus && (
        <section className="bg-[#F7F1E5] py-16 sm:py-24 border-y border-[#E6D5B8]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <MotionReveal className="lg:col-span-6">
                <div className="relative aspect-16/10 overflow-hidden rounded-3xl shadow-xl border border-[#E6D5B8]">
                  <ImageWithFallback
                    src={home.seniorImage}
                    alt="Senior travellers relaxing on a Sri Lankan tea garden terrace"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </MotionReveal>

              <MotionReveal delay={0.1} className="lg:col-span-6 space-y-5">
                <span className="inline-flex rounded-full bg-[#0D9488]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#0D9488]">
                  {home.seniorBadge}
                </span>
                <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F4C81] sm:text-4xl">
                  {home.seniorHeadline}
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-[#19263A]">
                  {home.seniorDescription}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button
                    href="/travels/senior-tourism"
                    variant="teal"
                    size="lg"
                    iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    Explore Senior Citizen Tourism
                  </Button>
                  <Button
                    href={waHref(WHATSAPP_MESSAGES.seniorTourism)}
                    external
                    variant="whatsapp"
                    size="lg"
                    iconLeft={<WhatsAppIcon className="h-4 w-4" />}
                  >
                    Speak With Us
                  </Button>
                </div>
              </MotionReveal>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 6B – MCS VITANATURE PREVIEW */}
      <section className="bg-[#F7F9F2] py-16 sm:py-24 border-b border-[#E9DDC7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl space-y-2">
              <span className="inline-flex rounded-full bg-[#E5B847]/30 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#174D32]">
                {cms.pages.vitanature.statusBadgeText}
              </span>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#174D32] sm:text-4xl">
                Growing with Nature. Creating Better Living.
              </h2>
              <p className="text-base text-[#667085] sm:text-lg">
                Proposed natural food &amp; wellness concepts adding value to Sri Lankan agricultural resources—pending final operational confirmation and regulatory product approvals.
              </p>
            </div>
            <Button
              href="/vitanature"
              variant="vitanature"
              size="md"
              iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              className="shrink-0 w-fit"
            >
              Explore MCS VitaNature
            </Button>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VITANATURE_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/vitanature/products/${cat.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-[#E9DDC7] bg-white p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-[#FFF8E8]">
                  <ImageWithFallback
                    src={cat.image}
                    alt={cat.imageAlt}
                    fill
                    sizes="120px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-base font-bold text-[#174D32] group-hover:text-[#2E7D32]">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#667085] line-clamp-2">
                    {cat.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CustomCmsBlocks page="home" />

      {/* SECTION 7 – FINAL CTA */}
      {sections.cta && (
        <CtaSection
          eyebrow={home.ctaEyebrow}
          title={home.ctaTitle}
          description={home.ctaDescription}
          theme="navy"
          actions={
            <>
              <Button
                href="/contact?division=engineering#enquiry-form"
                variant="accent"
                size="lg"
                iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Engineering Enquiry
              </Button>
              <Button
                href="/contact?division=travels#enquiry-form"
                variant="teal"
                size="lg"
                iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Travel Enquiry
              </Button>
              <Button
                href="/contact?division=vitanature#enquiry-form"
                variant="vitanature"
                size="lg"
                iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                VitaNature Enquiry
              </Button>
              <Button
                href={waHref(WHATSAPP_MESSAGES.general)}
                external
                variant="outline-light"
                size="lg"
                iconLeft={<WhatsAppIcon className="h-4 w-4" />}
              >
                WhatsApp {cms.contact.whatsappDisplay}
              </Button>
            </>
          }
        />
      )}
    </>
  );
}
