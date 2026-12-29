import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { MotionReveal } from '@/components/ui/MotionReveal';
import { SITE_CONFIG } from '@/data/site-config';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy and website terms draft for MCS Group Sri Lanka, MCS Engineering, and MCS Ceylon Travels.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-[#142747] py-14 sm:py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Privacy Policy' }]} light />
          <h1 className="animate-hero-rise font-display text-3xl font-extrabold sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="animate-hero-delay-1 mt-3 text-sm sm:text-base text-slate-300">
            MCS Group – Sri Lanka (MCS Engineering &amp; MCS Ceylon Travels)
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8 text-sm sm:text-base leading-relaxed text-[#19263A]">
          <MotionReveal yOffset={14}>
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
              <strong>Review Notice:</strong> This policy outlines standard enquiry data-handling practices for MCS Group. Final legal phrasing should be confirmed by company management prior to public launch.
            </div>
          </MotionReveal>

          <MotionReveal yOffset={16}>
            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-[#142747]">
                1. Information We Collect
              </h2>
              <p className="text-[#667085]">
                When you submit a contact, engineering quotation, or travel enquiry through this website, we collect the information you voluntarily provide—such as your full name, email address, phone or WhatsApp number, preferred business division, travel preferences, and enquiry message.
              </p>
            </div>
          </MotionReveal>

          <MotionReveal yOffset={16}>
            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-[#142747]">
                2. How We Use Your Information
              </h2>
              <p className="text-[#667085]">
                Your details are used strictly to respond to your engineering or travel enquiries, prepare requested quotations or itinerary proposals, and coordinate communication between you and MCS Engineering or MCS Ceylon Travels. We do not sell or rent your personal contact details to third parties.
              </p>
            </div>
          </MotionReveal>

          <MotionReveal yOffset={16}>
            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-[#142747]">
                3. Data Security &amp; Retention
              </h2>
              <p className="text-[#667085]">
                Enquiries are validated server-side and stored only for authorised staff handling via protected administrative access controls. You may request correction or deletion of your enquiry details at any time.
              </p>
            </div>
          </MotionReveal>

          <MotionReveal yOffset={16}>
            <div id="terms-review" className="space-y-3 border-t border-slate-200 pt-8">
              <h2 className="font-display text-xl font-bold text-[#142747]">
                4. Website Terms of Use (Placeholder for Review)
              </h2>
              <p className="text-[#667085]">
                Content on this website, including engineering service scopes and suggested Sri Lankan travel itineraries, is provided for general informational and enquiry purposes. Formal project quotations, BOQ estimates, travel pricing, accommodation arrangements, and schedules are confirmed only through official written agreements issued by MCS Engineering or MCS Ceylon Travels.
              </p>
            </div>
          </MotionReveal>

          <MotionReveal yOffset={16}>
            <div className="space-y-2 border-t border-slate-200 pt-8">
              <h2 className="font-display text-xl font-bold text-[#142747]">
                5. Contact Regarding Privacy
              </h2>
              <p className="text-[#667085]">
                Address: {SITE_CONFIG.engineering.address}
                <br />
                Engineering Email: {SITE_CONFIG.engineering.primaryEmail}
                <br />
                Travels Email: {SITE_CONFIG.travels.email}
                <br />
                Telephone / WhatsApp: {SITE_CONFIG.group.whatsappDisplay}
              </p>
              <p className="pt-2">
                <Link
                  href="/contact"
                  className="font-semibold text-[#274A9B] underline hover:text-[#142747]"
                >
                  Return to Contact Page
                </Link>
              </p>
            </div>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
