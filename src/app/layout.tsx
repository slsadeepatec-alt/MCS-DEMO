import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/plus-jakarta-sans';
import './globals.css';
import { PreviewBanner } from '@/components/layout/PreviewBanner';
import { CookieNotice } from '@/components/layout/CookieNotice';
import { MobileActionBar } from '@/components/layout/MobileActionBar';
import { WelcomeOfferPopup } from '@/components/layout/WelcomeOfferPopup';
import { FestivalEffects } from '@/components/layout/FestivalEffects';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { McsEngineeringPreloader } from '@/components/layout/McsEngineeringPreloader';
import { GlobalSearchModal } from '@/components/ui/GlobalSearchModal';
import { VitaNatureBasketDrawer } from '@/components/vitanature/VitaNatureBasketDrawer';
import { ScrollRevealSections } from '@/components/ui/ScrollRevealSections';
import { ToastProvider } from '@/components/ui/ToastProvider';
import { SiteCmsProvider } from '@/components/providers/SiteCmsProvider';
import { CommerceProvider } from '@/components/providers/CommerceProvider';
import { VitaNatureBasketProvider } from '@/components/providers/VitaNatureBasketProvider';
import { PreviewCatalogProvider } from '@/components/providers/PreviewCatalogProvider';

export const metadata: Metadata = {
  metadataBase: new URL('https://slsadeepatec-alt.github.io'),
  title: {
    default: 'MCS Group Sri Lanka | Engineering, Ceylon Travels & VitaNature',
    template: '%s | MCS Group Sri Lanka',
  },
  description:
    'MCS Group – Sri Lanka operates MCS Engineering (MEP, civil construction, solar & maintenance), MCS Ceylon Travels (tourism & senior citizen tours), and MCS VitaNature (natural tropical foods & wellness).',
  openGraph: {
    type: 'website',
    locale: 'en_LK',
    siteName: 'MCS Group Sri Lanka',
    title: 'MCS Group Sri Lanka | Building the Future. Discovering the World.',
    description:
      'Explore MCS Engineering, MCS Ceylon Travels, and MCS VitaNature — complete corporate showcase with interactive Admin Panel Demo.',
    images: [
      {
        url: '/MCS-DEMO/images/hero/mcs-group-hero.jpg',
        width: 1200,
        height: 675,
        alt: 'MCS Group Sri Lanka Corporate Showcase',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MCS Group Sri Lanka | Engineering, Ceylon Travels & VitaNature',
    description:
      'Engineering & MEP contracting, Sri Lankan tourism & senior travel, and natural food products.',
  },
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
              <VitaNatureBasketProvider>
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
                  <main id="main-content" className="flex-1 pb-12 md:pb-0">
                    <ScrollRevealSections>{children}</ScrollRevealSections>
                  </main>
                  <Footer />
                  <FloatingActions />
                  <MobileActionBar />
                  <GlobalSearchModal />
                  <VitaNatureBasketDrawer />
                  <WelcomeOfferPopup />
                  <CookieNotice />
                  <FestivalEffects />
                </PreviewCatalogProvider>
              </VitaNatureBasketProvider>
            </CommerceProvider>
          </SiteCmsProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
