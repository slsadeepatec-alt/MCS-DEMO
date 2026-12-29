import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Globe, Leaf, Mail, Phone } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { VitaNatureEnquiryFormClient } from '@/components/forms/VitaNatureEnquiryFormClient';
import { VitaNatureStatusBanner } from '@/components/vitanature/VitaNatureStatusBanner';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { SITE_CONFIG, WHATSAPP_MESSAGES, getWhatsAppUrl } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Product & Export Enquiry | MCS VitaNature',
  description:
    'Submit wholesale, domestic distribution, export, or private-label enquiries for MCS VitaNature natural food and wellness products.',
  alternates: { canonical: '/vitanature/enquiry' },
};

export default function VitaNatureEnquiryPage() {
  return (
    <>
      <section className="bg-[#174D32] py-14 sm:py-18 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'MCS VitaNature', href: '/vitanature' },
              { label: 'Product Enquiry' },
            ]}
            light
          />
          <div className="max-w-3xl">
            <span className="animate-hero-rise inline-flex items-center gap-1.5 rounded-full bg-[#2E7D32] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FFF8E8]">
              <Leaf className="h-3.5 w-3.5 text-[#E5B847]" aria-hidden="true" />
              MCS VitaNature Enquiries
            </span>
            <h1 className="animate-hero-delay-1 mt-3 font-display text-3xl font-extrabold sm:text-5xl">
              Product, Wholesale &amp; Export Enquiries
            </h1>
            <p className="animate-hero-delay-2 mt-4 text-base sm:text-lg leading-relaxed text-emerald-50">
              Connect with MCS Group regarding Sri Lankan domestic retail, hospitality supply, bulk food ingredients, international exports, or agricultural sourcing.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9F2] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <MotionReveal yOffset={14}>
            <VitaNatureStatusBanner />
          </MotionReveal>

          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <MotionReveal effect="slide-left" className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="h-96 animate-pulse rounded-2xl bg-white border border-slate-200" />
                }
              >
                <VitaNatureEnquiryFormClient />
              </Suspense>
            </MotionReveal>

            <MotionReveal effect="slide-right" delay={0.1} className="lg:col-span-4 space-y-6">
              <aside className="space-y-6">
              <div className="rounded-2xl border border-[#79A94B]/30 bg-white p-6 shadow-xs space-y-4">
                <h2 className="font-display text-xl font-bold text-[#174D32]">
                  Direct MCS Group Contact
                </h2>
                <p className="text-sm text-[#667085]">
                  MCS VitaNature enquiries are coordinated through MCS Group head office until standalone division channels are announced.
                </p>
                <div className="space-y-3 border-t border-slate-100 pt-4 text-sm text-[#233126]">
                  <div className="flex items-start gap-2.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D32]" aria-hidden="true" />
                    <a
                      href={`tel:${SITE_CONFIG.group.whatsappNumber}`}
                      className="font-semibold text-[#174D32] hover:underline"
                    >
                      {SITE_CONFIG.group.whatsappDisplay}
                    </a>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D32]" aria-hidden="true" />
                    <a
                      href={`mailto:${SITE_CONFIG.engineering.primaryEmail}`}
                      className="font-semibold text-[#174D32] hover:underline break-all"
                    >
                      {SITE_CONFIG.engineering.primaryEmail}
                    </a>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D32]" aria-hidden="true" />
                    <span>{SITE_CONFIG.group.address}</span>
                  </div>
                </div>
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.vitanature)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2E7D32] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#174D32] transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>WhatsApp MCS VitaNature</span>
                </a>
              </div>
              </aside>
            </MotionReveal>
          </div>
        </div>
      </section>
    </>
  );
}
