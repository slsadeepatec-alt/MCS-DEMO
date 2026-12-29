'use client';

import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Route,
  Sparkles,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import {
  Destination,
  EngineeringProject,
  EngineeringService,
  TravelPackage,
} from '@/types';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { Button } from '@/components/ui/Button';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { CouponBox } from '@/components/ui/CouponBox';
import { getDestinationBloggerUrl } from '@/data/destination-timelines';
import { TRAVEL_JSON_META } from '@/lib/commerce/defaults';
import { WHATSAPP_MESSAGES, getWhatsAppUrl } from '@/data/site-config';

export function ServiceCard({
  service,
  delay = 0,
}: {
  service: EngineeringService;
  delay?: number;
}) {
  return (
    <MotionReveal delay={delay} yOffset={18} effect="scale" className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-52 w-full overflow-hidden bg-slate-100">
        <ImageWithFallback
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#142747]/70 via-transparent to-transparent" />
        <span className="absolute top-3.5 left-3.5 rounded-full border border-white/55 bg-white/85 px-3 py-1 text-xs font-bold text-[#274A9B] shadow-xs backdrop-blur-md">
          {service.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold text-[#142747] group-hover:text-[#274A9B] transition-colors">
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
          {service.summary}
        </p>

        <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs sm:text-sm text-[#19263A]">
          {service.highlights.slice(0, 4).map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#F15A24]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2.5 pt-2">
          <Button
            href={`/engineering/services/${service.slug}`}
            variant="primary"
            size="sm"
            className="flex-1"
            iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
          >
            View Details
          </Button>
          <Button
            href={`/contact?division=engineering&service=${encodeURIComponent(service.slug)}&subject=${encodeURIComponent(service.title)}#enquiry-form`}
            variant="outline"
            size="sm"
          >
            Request Quote
          </Button>
        </div>
      </div>
      </article>
    </MotionReveal>
  );
}

export function DestinationCard({
  destination,
  delay = 0,
}: {
  destination: Destination;
  delay?: number;
}) {
  return (
    <MotionReveal delay={delay} yOffset={18} effect="scale" className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-56 w-full overflow-hidden bg-slate-100">
        <ImageWithFallback
          src={destination.image}
          alt={destination.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F4C81]/80 via-[#0F4C81]/15 to-transparent" />
        <span className="absolute top-3.5 left-3.5 rounded-full border border-white/50 bg-white/80 px-3 py-1 text-xs font-bold text-[#0F4C81] shadow-xs backdrop-blur-md">
          {destination.category}
        </span>
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 rounded-2xl border border-white/25 bg-[#0F4C81]/45 px-3.5 py-2 text-white backdrop-blur-md shadow-xs">
          <h3 className="font-display text-lg sm:text-xl font-bold drop-shadow-xs truncate">
            {destination.name}
          </h3>
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-teal-100">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="truncate max-w-[125px]">{destination.region.split(',')[0]}</span>
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        {TRAVEL_JSON_META[destination.id]?.bestSeason && (
          <div className="mb-2.5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#0D9488]/25 bg-teal-50/90 px-2.5 py-0.5 text-[11px] font-bold text-[#0F4C81]">
              <Calendar className="h-3 w-3 text-[#0D9488]" aria-hidden="true" />
              <span>Best: {TRAVEL_JSON_META[destination.id].bestSeason}</span>
            </span>
          </div>
        )}
        <p className="text-sm leading-relaxed text-[#667085]">
          {destination.shortDescription}
        </p>

        <div className="mt-5 flex flex-col gap-2 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <Button
              href={`/travels/destinations/${destination.slug}`}
              variant="teal"
              size="sm"
              className="flex-1"
              iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              Timeline &amp; Details
            </Button>
            <Button
              href={`/contact?division=travels&destination=${encodeURIComponent(destination.name)}#enquiry-form`}
              variant="outline"
              size="sm"
            >
              Enquire
            </Button>
          </div>
          <a
            href={getDestinationBloggerUrl(destination.id)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#0F4C81]/20 bg-gradient-to-r from-[#F7F1E5]/80 to-teal-50/80 px-3 py-2 text-xs font-bold text-[#0F4C81] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#0D9488]/40 hover:shadow-sm"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
            <span>Read in Blogger</span>
            <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
          </a>
        </div>
      </div>
      </article>
    </MotionReveal>
  );
}

export function PackageCard({
  pkg,
  delay = 0,
}: {
  pkg: TravelPackage;
  delay?: number;
}) {
  const isConfirmedOffer = pkg.status === 'published' && Boolean(pkg.price || pkg.duration);

  return (
    <MotionReveal delay={delay} yOffset={18} effect="scale" className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6D5B8] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-56 w-full overflow-hidden bg-[#F7F1E5]">
        <ImageWithFallback
          src={pkg.image}
          alt={pkg.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#142747]/70 via-transparent to-transparent" />
        <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-[#0D9488] px-3 py-1 text-xs font-bold text-white shadow-xs">
            {pkg.category}
          </span>
          {pkg.seniorFriendly && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F7F1E5] px-3 py-1 text-xs font-semibold text-[#0F4C81] shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
              <span>Senior Friendly</span>
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-md px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
              isConfirmedOffer
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-amber-50 text-amber-800 border border-amber-200'
            }`}
          >
            {isConfirmedOffer
              ? 'Confirmed Tour Offer'
              : 'Suggested Itinerary Idea'}
          </span>
        </div>

        <h3 className="mt-3 font-display text-xl font-bold text-[#0F4C81]">
          {pkg.packageName}
        </h3>

        <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488]">
          <Route className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{pkg.route}</span>
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[#667085]">{pkg.overview}</p>

        <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs sm:text-sm text-[#19263A]">
          {pkg.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 rounded-xl bg-[#F7F1E5]/70 px-4 py-3 text-xs text-[#19263A]">
          {isConfirmedOffer ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              {pkg.duration && (
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Calendar className="h-3.5 w-3.5 text-[#0F4C81]" aria-hidden="true" />
                  {pkg.duration}
                </span>
              )}
              {pkg.price && (
                <span className="font-bold text-[#0F4C81]">{pkg.price}</span>
              )}
            </div>
          ) : (
            <p className="font-medium text-slate-700">
              Customised duration, hotels &amp; pricing confirmed upon enquiry.
            </p>
          )}
        </div>

        <div className="mt-4">
          <CouponBox
            division="travels"
            basePriceLkr={
              (() => {
                const numeric = Number((pkg.price || '').replace(/[^0-9]/g, ''));
                return numeric > 0 ? numeric : 45000;
              })()
            }
            label="Tour Coupon Code"
            compact
          />
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <Button
            href={`/contact?division=travels&package=${encodeURIComponent(pkg.slug)}&category=${encodeURIComponent(pkg.category)}&destination=${encodeURIComponent(
              pkg.route
            )}#enquiry-form`}
            variant="teal"
            size="md"
            className="flex-1"
          >
            Enquire Now
          </Button>
          <Button
            href={getWhatsAppUrl(
              `Hello MCS Ceylon Travels, I would like to enquire about the ${pkg.packageName} (${pkg.route}).`
            )}
            external
            variant="outline"
            size="md"
            iconLeft={<WhatsAppIcon className="h-4 w-4 text-[#15803D]" />}
          >
            WhatsApp
          </Button>
        </div>
      </div>
      </article>
    </MotionReveal>
  );
}

export function ProjectCard({
  project,
  onSelect,
  href,
  delay = 0,
}: {
  project: EngineeringProject;
  onSelect?: (project: EngineeringProject) => void;
  href?: string;
  delay?: number;
}) {
  const targetHref = href ?? `/engineering/projects/${project.id}`;
  return (
    <MotionReveal delay={delay} yOffset={18} effect="scale" className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link href={targetHref} className="relative h-56 w-full overflow-hidden bg-slate-100 block">
        <ImageWithFallback
          src={project.images[0] ?? ''}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3.5 left-3.5 rounded-full bg-[#142747]/90 px-3 py-1 text-xs font-semibold text-white">
          {project.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F15A24]">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{project.location}</span>
        </p>
        <Link href={targetHref}>
          <h3 className="mt-2 font-display text-lg font-bold text-[#142747] group-hover:text-[#274A9B] transition-colors">
            {project.title}
          </h3>
        </Link>
        <p className="mt-2 text-sm text-[#667085] line-clamp-3">{project.description}</p>
        <div className="mt-5 pt-2 flex gap-2">
          {onSelect ? (
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => onSelect(project)}
            >
              View Project Details
            </Button>
          ) : (
            <Button
              href={targetHref}
              variant="primary"
              size="sm"
              className="w-full"
              iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              View Full Project
            </Button>
          )}
        </div>
      </div>
      </article>
    </MotionReveal>
  );
}

export function ContactCard({
  title,
  badge,
  delay = 0,
  children,
}: {
  title: string;
  badge?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <MotionReveal delay={delay} yOffset={18} effect="scale" className="h-full">
      <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
        {badge && (
          <span className="mb-3 inline-flex w-fit rounded-full bg-[#F5F7FB] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#274A9B]">
            {badge}
          </span>
        )}
        <h3 className="font-display text-xl font-bold text-[#142747]">{title}</h3>
        <div className="mt-4 flex-1 space-y-3 text-sm text-[#667085]">{children}</div>
      </div>
    </MotionReveal>
  );
}

export function CtaSection({
  eyebrow,
  title,
  description,
  theme = 'navy',
  actions,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  theme?: 'navy' | 'teal' | 'sand' | 'vitanature';
  actions: React.ReactNode;
}) {
  const wrapperClass =
    theme === 'teal'
      ? 'bg-gradient-to-br from-[#0B355C] via-[#0F4C81] to-[#0D9488] text-white'
      : theme === 'vitanature'
        ? 'bg-gradient-to-br from-[#174D32] via-[#1E603B] to-[#2E7D32] text-white'
        : theme === 'sand'
          ? 'bg-[#F7F1E5] border border-[#E6D5B8] text-[#142747]'
          : 'bg-gradient-to-br from-[#142747] via-[#1B3566] to-[#274A9B] text-white';

  const isDarkTheme = theme !== 'sand';

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal yOffset={18}>
          <div
            className={`relative overflow-hidden rounded-3xl px-6 py-12 sm:px-12 sm:py-16 shadow-xl ${wrapperClass}`}
          >
            {isDarkTheme && (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-teal-300/15 blur-3xl"
                />
              </>
            )}
            <div
              className={`relative mx-auto max-w-3xl text-center ${
                isDarkTheme
                  ? 'rounded-3xl border border-white/18 bg-white/[0.07] px-5 py-8 sm:px-10 sm:py-10 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]'
                  : ''
              }`}
            >
              {eyebrow && (
                <p
                  className={`mb-2 inline-flex rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] ${
                    theme === 'sand'
                      ? 'text-[#0D9488]'
                      : theme === 'vitanature'
                        ? 'border border-[#E5B847]/35 bg-[#E5B847]/15 text-[#E5B847]'
                        : 'border border-white/20 bg-white/10 text-[#FFB08E]'
                  }`}
                >
                  {eyebrow}
                </p>
              )}
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-4xl">
                {title}
              </h2>
              <p
                className={`mt-4 text-base sm:text-lg leading-relaxed ${
                  theme === 'sand' ? 'text-[#667085]' : 'text-slate-100/95'
                }`}
              >
                {description}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                {actions}
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

export function QuickWhatsAppBanner() {
  return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div>
        <p className="font-display text-base font-bold text-[#142747]">
          Need immediate assistance?
        </p>
        <p className="text-sm text-[#667085]">
          Reach MCS Engineering or MCS Ceylon Travels directly on WhatsApp (+94 76 275 4503).
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Link
          href={getWhatsAppUrl(WHATSAPP_MESSAGES.engineering)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#166534] transition-colors"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>Engineering WhatsApp</span>
        </Link>
        <Link
          href={getWhatsAppUrl(WHATSAPP_MESSAGES.travels)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0B7B71] transition-colors"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>Travel WhatsApp</span>
        </Link>
      </div>
    </div>
  );
}
