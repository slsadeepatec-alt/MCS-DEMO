import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/plus-jakarta-sans';
import './globals.css';
import { PreviewBanner } from '@/components/layout/PreviewBanner';
import { CookieNotice } from '@/components/layout/CookieNotice';
import { WelcomeOfferPopup } from '@/components/layout/WelcomeOfferPopup';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { McsEngineeringPreloader } from '@/components/layout/McsEngineeringPreloader';
import { ScrollRevealSections } from '@/components/ui/ScrollRevealSections';
import { ToastProvider } from '@/components/ui/ToastProvider';
import { SiteCmsProvider } from '@/components/providers/SiteCmsProvider';
import { CommerceProvider } from '@/components/providers/CommerceProvider';
import { PreviewCatalogProvider } from '@/components/providers/PreviewCatalogProvider';

export const metadata: Metadata = {
  title: {
    default: 'MCS Group Sri Lanka – Frontend Preview Environment',
    template: '%s | MCS Group Preview',
  },
  description:
    'Private frontend-only preview environment for MCS Group Sri Lanka (MCS Engineering & MCS Ceylon Travels).',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[#19263A]">
        <ToastProvider>
          <SiteCmsProvider>
            <CommerceProvider>
              <PreviewCatalogProvider>
                <McsEngineeringPreloader />
                <a
                  href="#main-content"
                  className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#142747] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
                >
                  Skip to main content
                </a>
                <PreviewBanner />
                <Header />
                <main id="main-content" className="flex-1">
                  <ScrollRevealSections>{children}</ScrollRevealSections>
                </main>
                <Footer />
                <FloatingActions />
                <WelcomeOfferPopup />
                <CookieNotice />
              </PreviewCatalogProvider>
            </CommerceProvider>
          </SiteCmsProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
