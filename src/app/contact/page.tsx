import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ContactPageClient } from '@/components/cms/ContactPageClient';
import { ContactPageView } from '@/components/cms/ContactPageView';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact MCS Group, MCS Engineering in Polgahawela, MCS Ceylon Travels, and MCS VitaNature via enquiry form, telephone, email, or WhatsApp (+94 76 275 4503).',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <ContactPageView
          defaultDivision="engineering"
          defaultSubject=""
          defaultServiceSlug=""
          defaultCategory=""
          defaultDestination=""
          defaultPackageSlug=""
          defaultProductName=""
          defaultMarketType="domestic"
        />
      }
    >
      <ContactPageClient />
    </Suspense>
  );
}
