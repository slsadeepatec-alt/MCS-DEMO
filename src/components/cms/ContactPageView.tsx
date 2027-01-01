'use client';

import { Suspense } from 'react';
import {
  AlertCircle,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { ContactCard } from '@/components/cards/DomainCards';
import { UnifiedEnquiryStudio } from '@/components/forms/UnifiedEnquiryStudio';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { CustomCmsBlocks, useSiteCms } from '@/components/providers/SiteCmsProvider';
import { SITE_CONFIG, WHATSAPP_MESSAGES } from '@/data/site-config';
import { BusinessDivision } from '@/types';

export function ContactPageView({
  defaultDivision,
  defaultSubject,
  defaultServiceSlug,
  defaultCategory,
  defaultDestination,
  defaultPackageSlug,
  defaultProductName,
  defaultMarketType,
}: {
  defaultDivision: BusinessDivision;
  defaultSubject: string;
  defaultServiceSlug?: string;
  defaultCategory: string;
  defaultDestination: string;
  defaultPackageSlug?: string;
  defaultProductName?: string;
  defaultMarketType?: 'domestic' | 'export' | 'both';
}) {
  const { cms } = useSiteCms();
  const page = cms.pages.contact;
  const contact = cms.contact;
  const waDigits = contact.whatsappNumber.replace(/\D/g, '') || '94762754503';
  const waHref = (msg: string) =>
    `https://wa.me/${waDigits}?text=${encodeURIComponent(msg)}`;

  return (
    <>
      {/* Hero */}
      <section className="bg-[#142747] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Contact Us' }]} light />
          <div className="max-w-3xl">
            <p className="animate-hero-rise text-xs font-bold uppercase tracking-[0.2em] text-[#FF8A5C]">
              {page.heroEyebrow}
            </p>
            <h1 className="animate-hero-delay-1 mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              {page.heroTitle}
            </h1>
            <p className="animate-hero-delay-2 mt-4 text-base sm:text-lg leading-relaxed text-slate-200">
              {page.heroDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Three Contact Areas */}
      <section className="bg-[#F5F7FB] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* 1. MCS Group */}
            <ContactCard title={contact.groupName} badge="Corporate Umbrella" delay={0}>
              <p>
                Diversified Sri Lankan corporate group operating MCS Engineering, MCS Ceylon Travels, and MCS VitaNature.
              </p>
              <div className="flex items-start gap-2.5 pt-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#274A9B]" aria-hidden="true" />
                <a
                  href={`tel:${contact.whatsappNumber}`}
                  className="font-semibold text-[#142747] hover:text-[#274A9B]"
                >
                  {contact.whatsappDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#274A9B]" aria-hidden="true" />
                <span>{contact.engineeringAddress}</span>
              </div>
              <div className="pt-3">
                <a
                  href={waHref(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#166534] transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp {contact.groupName}</span>
                </a>
              </div>
            </ContactCard>

            {/* 2. MCS Engineering */}
            <ContactCard title="MCS Engineering" badge="Engineering & MEP" delay={0.08}>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F15A24]" aria-hidden="true" />
                <span>{contact.engineeringAddress}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F15A24]" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  {contact.engineeringPhones.map((p) => (
                    <a
                      key={p.display}
                      href={p.href}
                      className="font-semibold text-[#142747] hover:text-[#274A9B]"
                    >
                      {p.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F15A24]" aria-hidden="true" />
                <div className="space-y-1">
                  <a
                    href={`mailto:${contact.engineeringPrimaryEmail}`}
                    className="block font-semibold text-[#142747] hover:text-[#274A9B] break-all"
                  >
                    {contact.engineeringPrimaryEmail}
                  </a>
                  <p className="inline-flex items-start gap-1 rounded-lg bg-amber-50 p-2 text-[11px] text-amber-900 border border-amber-200">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      Note: Profile page 2 also lists{' '}
                      <span className="font-semibold">
                        {SITE_CONFIG.engineering.alternateEmailFromProfile}
                      </span>
                      ; configurable in Admin Settings.
                    </span>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#F15A24]" aria-hidden="true" />
                <span>{SITE_CONFIG.engineering.website}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F15A24]" aria-hidden="true" />
                <span className="text-xs">{contact.engineeringOpeningHours}</span>
              </div>
              <div className="pt-2">
                <a
                  href={waHref(WHATSAPP_MESSAGES.engineering)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#274A9B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1E3A7E] transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp Engineering Team</span>
                </a>
              </div>
            </ContactCard>

            {/* 3. MCS Ceylon Travels */}
            <ContactCard title="MCS Ceylon Travels" badge="Tourism & Senior Tours" delay={0.16}>
              <p>
                Tourism &amp; Travel Services under MCS Group, with special focus on senior citizen and family travel.
              </p>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                <a
                  href={`tel:${contact.whatsappNumber}`}
                  className="font-semibold text-[#142747] hover:text-[#0D9488]"
                >
                  {contact.whatsappDisplay} (Telephone / WhatsApp)
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                <a
                  href={`mailto:${contact.travelsEmail}`}
                  className="font-semibold text-[#142747] hover:text-[#0D9488] break-all"
                >
                  {contact.travelsEmail}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                <span>Website: {contact.travelsWebsiteStatus}</span>
              </div>
              <div className="pt-3">
                <a
                  href={waHref(WHATSAPP_MESSAGES.travels)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0B7B71] transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp Ceylon Travels</span>
                </a>
              </div>
            </ContactCard>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {/* 4. D&G Engineering */}
            <ContactCard title="D&G Engineering" badge="HVAC Solutions" delay={0.2}>
              <p>
                Specialised HVAC Design, Installation, Testing &amp; Commissioning under MCS Group.
              </p>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
                <span>{SITE_CONFIG.dgEngineering.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
                <a
                  href={`tel:${SITE_CONFIG.dgEngineering.whatsappNumber}`}
                  className="font-semibold text-[#142747] hover:text-[#0284C7]"
                >
                  {SITE_CONFIG.dgEngineering.whatsappDisplay} (WhatsApp)
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.dgEngineering.email}`}
                  className="font-semibold text-[#142747] hover:text-[#0284C7] break-all"
                >
                  {SITE_CONFIG.dgEngineering.email}
                </a>
              </div>
              <div className="pt-2">
                <a
                  href={waHref(WHATSAPP_MESSAGES.dgEngineering)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0369A1] transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp D&amp;G Engineering</span>
                </a>
              </div>
            </ContactCard>

            {/* 5. Artha Academy */}
            <ContactCard title="Artha Academy" badge="Education & Training" delay={0.24}>
              <p>
                Mathematics Classes (Grades 6–11) and AC &amp; Electrical Technician Certificate Courses under MCS Group of Companies.
              </p>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.arthaAcademy.phoneHref}
                  className="font-semibold text-[#142747] hover:text-[#DC2626]"
                >
                  {SITE_CONFIG.arthaAcademy.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
                <span>{contact.engineeringAddress}</span>
              </div>
              <div className="pt-2">
                <a
                  href={`https://wa.me/94767670510?text=${encodeURIComponent(WHATSAPP_MESSAGES.arthaAcademy)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#B91C1C] transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp Artha Academy</span>
                </a>
              </div>
            </ContactCard>
          </div>
        </div>
      </section>

      {/* Unified Context-Aware Enquiry Form Studio */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="h-96 rounded-3xl bg-slate-100 animate-pulse" />}>
            <UnifiedEnquiryStudio
              key={`${defaultDivision}-${defaultServiceSlug}-${defaultSubject}-${defaultCategory}-${defaultDestination}-${defaultPackageSlug}-${defaultProductName}-${defaultMarketType}`}
              defaultDivision={defaultDivision}
              defaultSubject={defaultSubject}
              defaultServiceSlug={defaultServiceSlug}
              defaultCategory={defaultCategory}
              defaultDestination={defaultDestination}
              defaultPackageSlug={defaultPackageSlug}
              defaultProductName={defaultProductName}
              defaultMarketType={defaultMarketType}
            />
          </Suspense>
        </div>
      </section>

      <CustomCmsBlocks page="contact" />

      {/* Google Maps Location for Engineering Office */}
      <section className="bg-[#F5F7FB] py-14 sm:py-16 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal yOffset={14}>
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#274A9B]">
                  {page.mapEyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#142747]">
                  {page.mapHeading || contact.engineeringAddress}
                </h2>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.mapEmbedQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#274A9B] underline hover:text-[#142747]"
              >
                Open in Google Maps
              </a>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08} effect="scale">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <iframe
                title="MCS Engineering Office — Polgahawela, Sri Lanka"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(contact.mapEmbedQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                className="h-80 w-full border-0 sm:h-96"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
