import type { Metadata } from 'next';
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  PackageCheck,
  Store,
} from 'lucide-react';
import { MCS_VITANATURE_PROFILE } from '@/data/vitanature';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { VitaNatureStatusBanner } from '@/components/vitanature/VitaNatureStatusBanner';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { CtaSection } from '@/components/cards/DomainCards';

export const metadata: Metadata = {
  title: 'Domestic & Export Markets | MCS VitaNature',
  description:
    'Proposed domestic retail, hospitality, wholesale, and international export pathways for Sri Lankan natural food products by MCS VitaNature.',
  alternates: { canonical: '/vitanature/markets' },
};

export default function VitaNatureMarketsPage() {
  const { domestic, export: exportMarket } = MCS_VITANATURE_PROFILE.markets;

  return (
    <>
      <section className="bg-[#174D32] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'MCS VitaNature', href: '/vitanature' },
              { label: 'Domestic & Export Markets' },
            ]}
            light
          />
          <div className="max-w-3xl">
            <p className="animate-hero-rise text-xs font-bold uppercase tracking-[0.2em] text-[#E5B847]">
              Market Distribution Strategy
            </p>
            <h1 className="animate-hero-delay-1 mt-2 font-display text-3xl font-extrabold sm:text-5xl">
              {exportMarket.headline}
            </h1>
            <p className="animate-hero-delay-2 mt-4 text-base sm:text-lg leading-relaxed text-emerald-50">
              MCS VitaNature is structured to serve both Sri Lankan domestic consumers and international food importers once production lines and regulatory clearances are active.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9F2] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <MotionReveal yOffset={14}>
            <VitaNatureStatusBanner />
          </MotionReveal>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Domestic Market */}
            <MotionReveal effect="slide-left" className="h-full">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-[#79A94B]/30 bg-white p-7 sm:p-9 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2E7D32] text-white">
                    <Store className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">
                      Local Channels
                    </span>
                    <h2 className="font-display text-2xl font-bold text-[#174D32]">
                      {domestic.title}
                    </h2>
                  </div>
                </div>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#667085]">
                  {domestic.description}
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 text-sm text-[#233126]">
                  {domestic.channels.map((channel) => (
                    <li key={channel} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D32]"
                        aria-hidden="true"
                      />
                      <span>{channel}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <Button
                  href="/vitanature/enquiry?market=domestic"
                  variant="vitanature"
                  iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Domestic Retail &amp; Wholesale Enquiry
                </Button>
              </div>
              </div>
            </MotionReveal>

            {/* International Export Market */}
            <MotionReveal effect="slide-right" delay={0.1} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-[#E9DDC7] bg-[#FFF8E8] p-7 sm:p-9 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#174D32] text-white">
                    <Globe className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
                      Global Trade Readiness
                    </span>
                    <h2 className="font-display text-2xl font-bold text-[#174D32]">
                      {exportMarket.title}
                    </h2>
                  </div>
                </div>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#233126]/85">
                  {exportMarket.description}
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-[#E9DDC7] pt-5 text-sm text-[#233126]">
                  {exportMarket.channels.map((channel) => (
                    <li key={channel} className="flex items-start gap-2.5">
                      <PackageCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#174D32]"
                        aria-hidden="true"
                      />
                      <span>{channel}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <Button
                  href="/vitanature/enquiry?market=export"
                  variant="gold"
                  iconRight={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  International Export &amp; Private-Label Enquiry
                </Button>
              </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Export & Wholesale Partnerships"
        title="Ready to Discuss Supply, Packaging, or Distribution?"
        description="Contact our team to register your domestic retail, wholesale, or international import interest as MCS VitaNature prepares commercial operations."
        theme="vitanature"
        actions={
          <>
            <Button
              href="/vitanature/enquiry?market=export"
              variant="gold"
              size="lg"
            >
              Submit Export Enquiry
            </Button>
            <Button href="/vitanature/quality" variant="outline-light" size="lg">
              Review Quality Governance
            </Button>
          </>
        }
      />
    </>
  );
}
