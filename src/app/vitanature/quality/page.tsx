import type { Metadata } from 'next';
import {
  CheckCircle2,
  ClipboardCheck,
  ShieldAlert,
  ShieldCheck,
  Sprout,
} from 'lucide-react';
import { MCS_VITANATURE_PROFILE } from '@/data/vitanature';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { VitaNatureStatusBanner } from '@/components/vitanature/VitaNatureStatusBanner';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { CtaSection } from '@/components/cards/DomainCards';

export const metadata: Metadata = {
  title: 'Quality, Food Safety & Sustainability | MCS VitaNature',
  description:
    'Proposed food safety controls, regulatory classification rules, sustainability commitments, and future GMP/HACCP/ISO targets for MCS VitaNature.',
  alternates: { canonical: '/vitanature/quality' },
};

export default function VitaNatureQualityPage() {
  return (
    <>
      <section className="bg-[#174D32] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: 'MCS VitaNature', href: '/vitanature' },
              { label: 'Quality & Sustainability' },
            ]}
            light
          />
          <div className="max-w-3xl">
            <p className="animate-hero-rise text-xs font-bold uppercase tracking-[0.2em] text-[#E5B847]">
              Governance &amp; Standards
            </p>
            <h1 className="animate-hero-delay-1 mt-2 font-display text-3xl font-extrabold sm:text-5xl">
              Quality Control, Regulatory Compliance &amp; Sustainability
            </h1>
            <p className="animate-hero-delay-2 mt-4 text-base sm:text-lg leading-relaxed text-emerald-50">
              How MCS VitaNature structures responsible sourcing, hygiene controls, traceability, and strict regulatory separation between foods and regulated herbal or medicinal categories.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9F2] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <MotionReveal yOffset={14}>
            <VitaNatureStatusBanner />
          </MotionReveal>

          {/* Commitments */}
          <div className="grid gap-8 lg:grid-cols-2">
            <MotionReveal effect="slide-left" className="h-full">
              <div className="h-full rounded-3xl border border-[#79A94B]/30 bg-white p-7 sm:p-8 shadow-xs">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-6 w-6 text-[#2E7D32]" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-bold text-[#174D32]">
                    Quality &amp; Traceability Commitments
                  </h2>
                </div>
                <ul className="mt-5 space-y-2.5 text-sm text-[#233126]">
                  {MCS_VITANATURE_PROFILE.qualityCommitments.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D32]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionReveal>

            {/* Future Standards Targets */}
            <MotionReveal effect="slide-right" delay={0.1} className="h-full">
              <div className="h-full rounded-3xl border border-[#E9DDC7] bg-[#FFF8E8] p-7 sm:p-8 shadow-xs">
                <div className="flex items-center gap-3">
                  <ClipboardCheck className="h-6 w-6 text-[#B45309]" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#174D32]">
                      Future Quality System Targets
                    </h2>
                    <p className="text-xs font-semibold text-[#B45309]">
                      Planned operational milestones — not claimed as currently certified
                    </p>
                  </div>
                </div>
                <div className="mt-5 space-y-4">
                  {MCS_VITANATURE_PROFILE.futureQualityTargets.map((target) => (
                    <div
                      key={target.name}
                      className="rounded-2xl border border-[#E5B847]/40 bg-white p-4"
                    >
                      <p className="font-display text-base font-bold text-[#174D32]">
                        {target.name} (Target Framework)
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-[#667085]">
                        {target.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </MotionReveal>
          </div>

          {/* 5 Regulatory Categories */}
          <div>
            <SectionHeading
              eyebrow="Regulatory Classification"
              title="Strict Separation of Food & Regulated Products"
              description="Every future SKU is assigned to one of five regulatory classifications before administrator approval."
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {MCS_VITANATURE_PROFILE.regulatoryCategories.map((reg, idx) => (
                <MotionReveal
                  key={reg.category}
                  delay={(idx % 3) * 0.06}
                  effect="scale"
                  className="h-full"
                >
                  <div className="h-full rounded-2xl border border-[#79A94B]/30 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                    <div className="flex items-center gap-2 text-[#174D32]">
                      <ShieldAlert className="h-5 w-5 text-[#2E7D32]" aria-hidden="true" />
                      <h3 className="font-display text-lg font-bold">{reg.category}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                      {reg.note}
                    </p>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>

          {/* Sustainability & Core Values */}
          <div className="grid gap-8 lg:grid-cols-2">
            <MotionReveal effect="slide-left" className="h-full">
              <div className="h-full rounded-3xl border border-[#79A94B]/30 bg-white p-7 sm:p-8 shadow-xs">
                <div className="flex items-center gap-3">
                  <Sprout className="h-6 w-6 text-[#2E7D32]" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-bold text-[#174D32]">
                    Sustainability Objectives
                  </h2>
                </div>
                <ul className="mt-5 space-y-2.5 text-sm text-[#233126]">
                  {MCS_VITANATURE_PROFILE.sustainabilityObjectives.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D32]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionReveal>

            <MotionReveal effect="slide-right" delay={0.1} className="h-full">
              <div className="h-full rounded-3xl border border-[#79A94B]/30 bg-[#174D32] p-7 sm:p-8 text-white shadow-xs">
                <h2 className="font-display text-2xl font-bold">
                  MCS VitaNature Core Values
                </h2>
                <p className="mt-2 text-sm text-emerald-100">
                  Guiding principles across ingredient sourcing, value addition, and consumer trust.
                </p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2 text-sm">
                  {MCS_VITANATURE_PROFILE.coreValues.map((value) => (
                    <li
                      key={value}
                      className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-3 font-medium"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#E5B847]"
                        aria-hidden="true"
                      />
                      <span>{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Questions on Quality or Documentation?"
        title="Connect With MCS VitaNature"
        description="Reach out for supplier enquiries, export compliance discussions, or product development updates."
        theme="vitanature"
        actions={
          <>
            <Button href="/vitanature/enquiry" variant="gold">
              Submit Product Enquiry
            </Button>
            <Button href="/vitanature/products" variant="outline-light">
              View Product Categories
            </Button>
          </>
        }
      />
    </>
  );
}
