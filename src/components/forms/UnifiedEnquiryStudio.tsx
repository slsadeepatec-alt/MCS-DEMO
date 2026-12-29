'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Compass,
  FlaskConical,
  Globe,
  Leaf,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';
import {
  BusinessDivision,
  ContactEnquiryPayload,
  ProductEnquiryPayload,
  TravelEnquiryPayload,
} from '@/types';
import { ENGINEERING_SERVICES } from '@/data/engineering';
import { DESTINATIONS, TRAVEL_PACKAGES, TRAVEL_SERVICES } from '@/data/travels';
import { VITANATURE_CATEGORIES } from '@/data/vitanature';
import { dataProvider } from '@/services/data-provider';
import {
  validateContactEnquiry,
  validateProductEnquiry,
  validateTravelEnquiry,
} from '@/lib/validation';
import { FormInput, SelectInput, TextareaField } from '@/components/ui/FormFields';
import { Button } from '@/components/ui/Button';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { useToast } from '@/components/ui/ToastProvider';
import { useSiteCms } from '@/components/providers/SiteCmsProvider';

export interface UnifiedEnquiryStudioProps {
  defaultDivision?: BusinessDivision;
  defaultSubject?: string;
  defaultServiceSlug?: string;
  defaultCategory?: string;
  defaultDestination?: string;
  defaultPackageSlug?: string;
  defaultProductName?: string;
  defaultMarketType?: 'domestic' | 'export' | 'both';
}

interface DivisionTheme {
  label: string;
  shortLabel: string;
  tagline: string;
  headerGradient: string;
  pillActive: string;
  borderAccent: string;
  cardTint: string;
  badgeClass: string;
  checkAccent: string;
  submitVariant: 'primary' | 'teal' | 'vitanature' | 'navy';
}

const DIVISION_THEMES: Record<BusinessDivision, DivisionTheme> = {
  engineering: {
    label: 'MCS Engineering',
    shortLabel: 'Engineering',
    tagline: 'MEP, Civil, Solar, Fire & Steel Quotations (Preview Demo)',
    headerGradient: 'from-[#142747] via-[#1C366B] to-[#274A9B]',
    pillActive: 'bg-[#274A9B] text-white shadow-sm',
    borderAccent: 'border-[#274A9B]/25',
    cardTint: 'bg-[#F5F7FB]',
    badgeClass: 'bg-[#F15A24] text-white',
    checkAccent: 'text-[#F15A24]',
    submitVariant: 'primary',
  },
  travels: {
    label: 'MCS Ceylon Travels',
    shortLabel: 'Ceylon Travels',
    tagline: 'Sri Lanka Holidays, Pilgrimages & Senior Tours (Preview Demo)',
    headerGradient: 'from-[#0F4C81] via-[#0E648A] to-[#0D9488]',
    pillActive: 'bg-[#0D9488] text-white shadow-sm',
    borderAccent: 'border-[#E6D5B8]',
    cardTint: 'bg-[#F7F1E5]/70',
    badgeClass: 'bg-[#0D9488] text-white',
    checkAccent: 'text-[#0D9488]',
    submitVariant: 'teal',
  },
  vitanature: {
    label: 'MCS VitaNature',
    shortLabel: 'VitaNature',
    tagline: 'Natural Foods, Wholesale & Export Inquiries (Preview Demo)',
    headerGradient: 'from-[#174D32] via-[#1F633F] to-[#2E7D32]',
    pillActive: 'bg-[#2E7D32] text-white shadow-sm',
    borderAccent: 'border-[#79A94B]/40',
    cardTint: 'bg-[#F7F9F2]',
    badgeClass: 'bg-[#E5B847] text-[#174D32]',
    checkAccent: 'text-[#2E7D32]',
    submitVariant: 'vitanature',
  },
  group: {
    label: 'MCS Group',
    shortLabel: 'MCS Group',
    tagline: 'Corporate Partnerships & General Enquiries (Preview Demo)',
    headerGradient: 'from-[#142747] via-[#1F355E] to-[#274A9B]',
    pillActive: 'bg-[#142747] text-white shadow-sm',
    borderAccent: 'border-slate-300',
    cardTint: 'bg-slate-50',
    badgeClass: 'bg-[#274A9B] text-white',
    checkAccent: 'text-[#F15A24]',
    submitVariant: 'navy',
  },
};

function findEngineeringService(serviceSlug?: string, subject?: string) {
  if (serviceSlug) {
    const bySlug = ENGINEERING_SERVICES.find(
      (s) => s.slug.toLowerCase() === serviceSlug.toLowerCase()
    );
    if (bySlug) return bySlug;
  }
  if (subject) {
    const lower = subject.toLowerCase();
    const byTitle = ENGINEERING_SERVICES.find(
      (s) =>
        lower.includes(s.title.toLowerCase()) ||
        lower.includes(s.shortTitle.toLowerCase()) ||
        lower.includes(s.category.toLowerCase())
    );
    if (byTitle) return byTitle;
  }
  return null;
}

function findVitaNatureCategory(categorySlug?: string) {
  if (!categorySlug) return VITANATURE_CATEGORIES[0];
  return (
    VITANATURE_CATEGORIES.find(
      (c) =>
        c.slug.toLowerCase() === categorySlug.toLowerCase() ||
        c.name.toLowerCase() === categorySlug.toLowerCase() ||
        c.shortTitle.toLowerCase() === categorySlug.toLowerCase()
    ) ?? VITANATURE_CATEGORIES[0]
  );
}

export function UnifiedEnquiryStudio({
  defaultDivision = 'engineering',
  defaultSubject = '',
  defaultServiceSlug = '',
  defaultCategory = '',
  defaultDestination = '',
  defaultPackageSlug = '',
  defaultProductName = '',
  defaultMarketType = 'domestic',
}: UnifiedEnquiryStudioProps) {
  const { showToast } = useToast();
  const { cms } = useSiteCms();
  const reduceMotion = useReducedMotion();

  const waDigits = cms.contact.whatsappNumber.replace(/\D/g, '') || '94762754503';

  const initialMatchedService = findEngineeringService(defaultServiceSlug, defaultSubject);
  const initialMatchedPackage = defaultPackageSlug
    ? TRAVEL_PACKAGES.find((p) => p.slug === defaultPackageSlug)
    : TRAVEL_PACKAGES.find(
        (p) =>
          defaultDestination &&
          p.route.toLowerCase() === defaultDestination.toLowerCase()
      );
  const initialTravelCategory =
    defaultCategory ||
    initialMatchedPackage?.category ||
    'Senior Citizen Tourism';
  const initialDestination =
    defaultDestination ||
    initialMatchedPackage?.route ||
    '';
  const initialVitaCat = findVitaNatureCategory(defaultCategory);

  const [division, setDivision] = useState<BusinessDivision>(defaultDivision);
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string>(
    initialMatchedService?.slug ?? ''
  );

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [demoNotice, setDemoNotice] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const [contactForm, setContactForm] = useState<ContactEnquiryPayload>({
    fullName: '',
    email: '',
    phone: '',
    businessDivision: defaultDivision === 'group' ? 'group' : 'engineering',
    subject:
      defaultSubject ||
      (initialMatchedService ? `Quotation Request: ${initialMatchedService.title}` : ''),
    message: initialMatchedService
      ? `Hello MCS Engineering team, I would like to request technical advice and a quotation for ${initialMatchedService.title}.`
      : '',
    privacyConsent: false,
    honeypot: '',
  });

  const [travelForm, setTravelForm] = useState<TravelEnquiryPayload>({
    fullName: '',
    email: '',
    phone: '',
    travelCategory: initialTravelCategory,
    preferredDestination: initialDestination,
    preferredTravelDate: '',
    numberOfTravellers: 2,
    specialRequests: '',
    message: initialMatchedPackage
      ? `Hello MCS Ceylon Travels team, I would like to enquire about customising the "${initialMatchedPackage.packageName}" itinerary (${initialMatchedPackage.route}).`
      : initialDestination
        ? `Hello MCS Ceylon Travels team, I would like to plan a ${initialTravelCategory} trip visiting ${initialDestination}.`
        : defaultCategory && defaultDivision === 'travels'
          ? `Hello MCS Ceylon Travels team, I would like to enquire about ${defaultCategory}.`
          : '',
    privacyConsent: false,
    honeypot: '',
  });

  const [vitaForm, setVitaForm] = useState<ProductEnquiryPayload>({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    country: 'Sri Lanka',
    marketType: defaultMarketType,
    productCategory: initialVitaCat.slug,
    productName: defaultProductName,
    estimatedQuantity: '',
    enquiryType: defaultMarketType === 'export' ? 'export' : 'wholesale',
    message:
      defaultDivision === 'vitanature'
        ? `Hello MCS VitaNature team, I would like to enquire about ${
            defaultProductName ? `${defaultProductName} (${initialVitaCat.name})` : initialVitaCat.name
          } for ${defaultMarketType === 'export' ? 'international export' : 'Sri Lankan supply / distribution'}.`
        : '',
    privacyConsent: false,
    honeypot: '',
  });

  function handleDivisionSwitch(next: BusinessDivision) {
    setDivision(next);
    setErrors({});
    setDemoNotice(null);
    if (next === 'engineering' || next === 'group') {
      setContactForm((prev) => ({ ...prev, businessDivision: next }));
    }
  }

  function handleServicePickerChange(slug: string) {
    setSelectedServiceSlug(slug);
    const svc = ENGINEERING_SERVICES.find((s) => s.slug === slug);
    if (svc) {
      setContactForm((prev) => ({
        ...prev,
        subject: `Quotation Request: ${svc.title}`,
        message:
          prev.message.trim().length === 0 ||
          prev.message.startsWith('Hello MCS Engineering team, I would like to request')
            ? `Hello MCS Engineering team, I would like to request technical advice and a quotation for ${svc.title}.`
            : prev.message,
      }));
    }
  }

  const activeContext = useMemo(() => {
    if (division === 'engineering') {
      const svc =
        ENGINEERING_SERVICES.find((s) => s.slug === selectedServiceSlug) ??
        findEngineeringService(undefined, contactForm.subject);
      if (svc) {
        return {
          key: `eng-${svc.slug}`,
          eyebrow: `Selected Service · ${svc.category}`,
          title: svc.title,
          subtitle: svc.summary,
          image: svc.image,
          imageAlt: svc.imageAlt,
          highlights: svc.highlights.slice(0, 4),
          badge: 'Auto-Filled Service Context',
        };
      }
      return {
        key: 'eng-default',
        eyebrow: 'MCS Engineering Division',
        title: 'MEP, Civil Construction & Solar Engineering',
        subtitle:
          'Request engineering consultancy, BOQ estimates, system installations, or maintenance contracts from our Polgahawela office.',
        image: '/images/divisions/engineering-division.jpg',
        imageAlt: 'MCS Engineering infrastructure and construction expertise',
        highlights: [
          'Engineering Design & Shop Drawings',
          'Plumbing, HVAC, Electrical & Fire Protection',
          'Commercial & Large-Scale Solar PV',
          'Civil Building Design & Steel Fabrication',
        ],
        badge: 'Polgahawela Engineering Office',
      };
    }

    if (division === 'travels') {
      const matchedDest = DESTINATIONS.find(
        (d) =>
          d.name.toLowerCase() === travelForm.preferredDestination.trim().toLowerCase() ||
          travelForm.preferredDestination
            .toLowerCase()
            .includes(d.name.toLowerCase())
      );
      const matchedPkg = TRAVEL_PACKAGES.find(
        (p) =>
          p.slug === defaultPackageSlug ||
          (travelForm.preferredDestination &&
            p.route.toLowerCase() === travelForm.preferredDestination.trim().toLowerCase())
      );
      const matchedTravelSvc = TRAVEL_SERVICES.find(
        (ts) => ts.title.toLowerCase() === travelForm.travelCategory.trim().toLowerCase()
      );

      if (matchedPkg) {
        return {
          key: `pkg-${matchedPkg.slug}`,
          eyebrow: `Itinerary Route · ${matchedPkg.category}`,
          title: matchedPkg.packageName,
          subtitle: `${matchedPkg.route} — ${matchedPkg.overview}`,
          image: matchedPkg.image,
          imageAlt: matchedPkg.imageAlt,
          highlights: matchedPkg.highlights.slice(0, 4),
          badge: matchedPkg.seniorFriendly ? 'Senior Citizen Friendly Route' : 'Customisable Route',
        };
      }

      if (matchedDest) {
        return {
          key: `dest-${matchedDest.slug}`,
          eyebrow: `Destination · ${matchedDest.category}`,
          title: `${matchedDest.name}, Sri Lanka`,
          subtitle: matchedDest.shortDescription,
          image: matchedDest.image,
          imageAlt: matchedDest.imageAlt,
          highlights: matchedDest.highlights.slice(0, 4),
          badge: matchedDest.region,
        };
      }

      if (matchedTravelSvc) {
        return {
          key: `tsvc-${matchedTravelSvc.slug}`,
          eyebrow: 'MCS Ceylon Travels Service',
          title: matchedTravelSvc.title,
          subtitle: matchedTravelSvc.shortDescription,
          image: matchedTravelSvc.image,
          imageAlt: matchedTravelSvc.imageAlt,
          highlights: matchedTravelSvc.features.slice(0, 4),
          badge: matchedTravelSvc.featuredForSeniors ? 'Senior Citizen Focus' : 'Tailored Sri Lanka Tour',
        };
      }

      return {
        key: 'travels-default',
        eyebrow: 'MCS Ceylon Travels',
        title: 'Customised Sri Lanka Holidays & Senior Tours',
        subtitle:
          'Thoughtfully paced journeys across Sri Lanka’s sacred temples, cultural triangle, misty hill country, wildlife reserves, and beaches.',
        image: '/images/travels/senior-tourism.jpg',
        imageAlt: 'Relaxed senior-friendly Sri Lankan hill-country scenery',
        highlights: [
          'Comfortable air-conditioned transport',
          'Senior citizen relaxed pacing & rest stops',
          'Buddhist pilgrimage & cultural circuits',
          'Family, group & private inbound itineraries',
        ],
        badge: 'Sri Lanka Tourism',
      };
    }

    if (division === 'vitanature') {
      const cat = findVitaNatureCategory(vitaForm.productCategory);
      return {
        key: `vita-${cat.slug}`,
        eyebrow: 'MCS VitaNature · Proposed Portfolio',
        title: cat.name,
        subtitle: cat.description,
        image: cat.image,
        imageAlt: cat.imageAlt,
        highlights: cat.sampleItems.slice(0, 4),
        badge: 'Proposed · Domestic & Export',
      };
    }

    return {
      key: 'group-default',
      eyebrow: 'MCS Group Sri Lanka',
      title: 'Corporate Head Office Enquiries',
      subtitle:
        'Reach the MCS Group corporate umbrella covering MCS Engineering, MCS Ceylon Travels, and MCS VitaNature.',
      image: '/images/hero/mcs-group-hero.jpg',
      imageAlt: 'MCS Group Sri Lanka corporate operations',
      highlights: [
        'Polgahawela Head Office: +94 76 275 4503',
        'Engineering, MEP & Solar Contracting',
        'Sri Lankan Tourism & Senior Citizen Travel',
        'Proposed Natural Food & Wellness Exports',
      ],
      badge: 'Corporate Umbrella',
    };
  }, [
    division,
    selectedServiceSlug,
    contactForm.subject,
    travelForm.preferredDestination,
    travelForm.travelCategory,
    defaultPackageSlug,
    vitaForm.productCategory,
  ]);

  const theme = DIVISION_THEMES[division];

  const activeWhatsAppHref = useMemo(() => {
    const waUrl = (msg: string) =>
      `https://wa.me/${waDigits}?text=${encodeURIComponent(msg)}`;

    if (division === 'engineering') {
      return waUrl(
        `Hello MCS Engineering, I would like to enquire about ${
          contactForm.subject || 'your engineering services'
        }.`
      );
    }
    if (division === 'travels') {
      return waUrl(
        `Hello MCS Ceylon Travels, I would like to enquire about ${travelForm.travelCategory}${
          travelForm.preferredDestination ? ` for ${travelForm.preferredDestination}` : ''
        }${
          travelForm.preferredTravelDate ? ` around ${travelForm.preferredTravelDate}` : ''
        } (${travelForm.numberOfTravellers} travellers).`
      );
    }
    if (division === 'vitanature') {
      return waUrl(
        `Hello MCS VitaNature team, I would like to enquire about ${vitaForm.productCategory}${
          vitaForm.productName ? ` (${vitaForm.productName})` : ''
        } for ${vitaForm.marketType} market.`
      );
    }
    return waUrl('Hello MCS Group Sri Lanka, I have a general enquiry.');
  }, [division, contactForm.subject, travelForm, vitaForm, waDigits]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setDemoNotice(null);

    if (division === 'travels') {
      const vErrors = validateTravelEnquiry(travelForm);
      if (Object.keys(vErrors).length > 0) {
        setErrors(vErrors);
        showToast({
          variant: 'warning',
          title: 'Validation Check',
          message: 'Please complete all required travel enquiry fields.',
        });
        return;
      }
      setErrors({});
      setSubmitting(true);
      const res = await dataProvider.submitTravelEnquiry(travelForm);
      setSubmitting(false);

      if (res.ok) {
        const msg =
          'DEMO MODE: This is a test submission. Your enquiry has not been sent to MCS Group.';
        setDemoNotice({ type: 'success', message: msg });
        showToast({
          variant: 'info',
          title: 'Demo Travel Enquiry Recorded Locally',
          message: 'Preview mode does not send emails or write to a live database.',
        });
      } else {
        setDemoNotice({ type: 'error', message: res.message });
      }
      return;
    }

    if (division === 'vitanature') {
      const vErrors = validateProductEnquiry(vitaForm);
      if (Object.keys(vErrors).length > 0) {
        setErrors(vErrors);
        showToast({
          variant: 'warning',
          title: 'Validation Check',
          message: 'Please review the highlighted fields before submitting.',
        });
        return;
      }
      setErrors({});
      setSubmitting(true);
      const res = await dataProvider.submitProductEnquiry(vitaForm);
      setSubmitting(false);

      if (res.ok) {
        const msg =
          'DEMO MODE: This is a test submission. Your enquiry has not been sent to MCS Group.';
        setDemoNotice({ type: 'success', message: msg });
        showToast({
          variant: 'info',
          title: 'Demo Product Enquiry Recorded Locally',
          message: 'This preview did not send an email or save to a live database.',
        });
      } else {
        setDemoNotice({ type: 'error', message: res.message });
      }
      return;
    }

    const cPayload: ContactEnquiryPayload = {
      ...contactForm,
      businessDivision: division === 'group' ? 'group' : 'engineering',
    };
    const vErrors = validateContactEnquiry(cPayload);
    if (Object.keys(vErrors).length > 0) {
      setErrors(vErrors);
      showToast({
        variant: 'warning',
        title: 'Validation Check',
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }
    setErrors({});
    setSubmitting(true);
    const res = await dataProvider.submitContactEnquiry(cPayload);
    setSubmitting(false);

    if (res.ok) {
      const msg =
        'DEMO MODE: This is a test submission. Your enquiry has not been sent to MCS Group.';
      setDemoNotice({ type: 'success', message: msg });
      showToast({
        variant: 'info',
        title: 'Demo Test Submission Recorded Locally',
        message: 'This preview did not send an email or save to a live database.',
      });
      setContactForm((prev) => ({
        ...prev,
        fullName: '',
        email: '',
        phone: '',
        message: '',
        privacyConsent: false,
      }));
    } else {
      setDemoNotice({ type: 'error', message: res.message });
    }
  }

  return (
    <div id="enquiry-form" className="scroll-mt-28 space-y-6">
      <div className="flex items-start gap-2.5 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950">
        <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
        <span>
          <strong>Preview Demo Mode:</strong> Interactive validation and local test storage are active. Submitting this studio does not send live emails to MCS Group.
        </span>
      </div>

      {/* Division Switcher Header + Smooth Animated Tabs */}
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50/90 p-5 sm:p-6 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#274A9B]">
            Unified Enquiry Desk
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#142747] sm:text-3xl">
            Send Your Enquiry Directly to the Right Team
          </h2>
          <p className="mt-1 text-sm text-[#667085]">
            Choose a business division below—or click any service, destination, or product card to auto-fill details.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Select MCS Group Business Division"
          className="thin-slider flex items-center gap-2 overflow-x-auto pb-1.5 lg:pb-0 shrink-0"
        >
          {(
            [
              { id: 'engineering', label: 'MCS Engineering', icon: Building2 },
              { id: 'travels', label: 'Ceylon Travels', icon: Compass },
              { id: 'vitanature', label: 'VitaNature', icon: Leaf },
              { id: 'group', label: 'MCS Group', icon: Globe },
            ] as const
          ).map((tab) => {
            const active = division === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleDivisionSwitch(tab.id)}
                className={`relative isolate inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'text-white'
                    : 'border border-slate-200 bg-white text-[#19263A] hover:bg-slate-100'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="unified-enquiry-division-pill"
                    className={`pointer-events-none absolute inset-0 z-0 rounded-full ${DIVISION_THEMES[tab.id].pillActive}`}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 450, damping: 34, mass: 0.8 }
                    }
                    aria-hidden="true"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Two-Column Contextual Preview + Dynamic Form Studio */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Left: Live Contextual Preview Card */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <AnimatePresence mode="wait">
            <motion.aside
              key={activeContext.key}
              initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8, scale: 0.985 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className={`overflow-hidden rounded-3xl border shadow-lg transition-colors ${theme.borderAccent} ${theme.cardTint}`}
            >
              <div className="relative h-60 sm:h-68 w-full overflow-hidden bg-slate-200">
                <ImageWithFallback
                  src={activeContext.image}
                  alt={activeContext.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${theme.headerGradient} opacity-80`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />

                <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider shadow-sm ${theme.badgeClass}`}
                  >
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>{activeContext.badge}</span>
                  </span>
                </div>

                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/85">
                    {activeContext.eyebrow}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-extrabold leading-tight drop-shadow-xs">
                    {activeContext.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 space-y-5 bg-white/80 backdrop-blur-sm">
                <p className="text-sm leading-relaxed text-[#667085]">
                  {activeContext.subtitle}
                </p>

                <div className="space-y-2 border-t border-slate-200/80 pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#142747]">
                    Included Scope &amp; Highlights
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#19263A]">
                    {activeContext.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${theme.checkAccent}`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {division === 'travels' && (
                  <div className="flex items-start gap-2.5 rounded-2xl border border-[#E6D5B8] bg-[#F7F1E5] p-3.5 text-xs text-[#0F4C81]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                    <span>
                      Tailored pacing available for senior citizens, families, and private groups across Sri Lanka.
                    </span>
                  </div>
                )}

                {division === 'vitanature' && (
                  <div className="flex items-start gap-2.5 rounded-2xl border border-[#E5B847]/60 bg-[#FFF8E8] p-3.5 text-xs text-[#174D32]">
                    <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D32]" aria-hidden="true" />
                    <span>
                      Proposed division concept—batch samples, private label &amp; regulatory compliance coordinated directly.
                    </span>
                  </div>
                )}

                <div className="pt-1 border-t border-slate-200/80">
                  <a
                    href={activeWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#166534] transition-colors"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>Quick Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </AnimatePresence>
        </div>

        {/* Right: Adaptive Dynamic Form */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.form
              key={`form-${division}`}
              onSubmit={handleSubmit}
              noValidate
              initial={reduceMotion ? false : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, x: -10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className={`overflow-hidden rounded-3xl border bg-white shadow-lg ${theme.borderAccent}`}
            >
              <div
                className={`bg-gradient-to-r ${theme.headerGradient} px-6 py-6 sm:px-8 text-white`}
              >
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
                  {theme.label}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold sm:text-[1.65rem]">
                  {division === 'engineering'
                    ? 'Engineering Quote & Consultation'
                    : division === 'travels'
                      ? 'Sri Lanka Travel & Tour Enquiry'
                      : division === 'vitanature'
                        ? 'Natural Food & Export Product Enquiry'
                        : 'Corporate Group Enquiry'}
                </h3>
                <p className="mt-1 text-sm text-white/85">{theme.tagline}</p>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={
                      division === 'travels'
                        ? travelForm.honeypot
                        : division === 'vitanature'
                          ? vitaForm.honeypot
                          : contactForm.honeypot
                    }
                    onChange={(e) => {
                      const val = e.target.value;
                      if (division === 'travels') setTravelForm({ ...travelForm, honeypot: val });
                      else if (division === 'vitanature') setVitaForm({ ...vitaForm, honeypot: val });
                      else setContactForm({ ...contactForm, honeypot: val });
                    }}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <FormInput
                    id={`unified-name-${division}`}
                    label="Full Name"
                    placeholder="e.g., Kamal Perera"
                    required
                    value={
                      division === 'travels'
                        ? travelForm.fullName
                        : division === 'vitanature'
                          ? vitaForm.fullName
                          : contactForm.fullName
                    }
                    error={errors.fullName}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (division === 'travels') setTravelForm({ ...travelForm, fullName: val });
                      else if (division === 'vitanature') setVitaForm({ ...vitaForm, fullName: val });
                      else setContactForm({ ...contactForm, fullName: val });
                    }}
                  />

                  <FormInput
                    id={`unified-phone-${division}`}
                    label="Phone / WhatsApp Number"
                    type="tel"
                    placeholder="e.g., +94 76 275 4503"
                    required
                    value={
                      division === 'travels'
                        ? travelForm.phone
                        : division === 'vitanature'
                          ? vitaForm.phone
                          : contactForm.phone
                    }
                    error={errors.phone}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (division === 'travels') setTravelForm({ ...travelForm, phone: val });
                      else if (division === 'vitanature') setVitaForm({ ...vitaForm, phone: val });
                      else setContactForm({ ...contactForm, phone: val });
                    }}
                  />
                </div>

                <FormInput
                  id={`unified-email-${division}`}
                  label="Email Address"
                  type="email"
                  placeholder="name@example.com"
                  required
                  value={
                    division === 'travels'
                      ? travelForm.email
                      : division === 'vitanature'
                        ? vitaForm.email
                        : contactForm.email
                  }
                  error={errors.email}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (division === 'travels') setTravelForm({ ...travelForm, email: val });
                    else if (division === 'vitanature') setVitaForm({ ...vitaForm, email: val });
                    else setContactForm({ ...contactForm, email: val });
                  }}
                />

                {division === 'engineering' && (
                  <>
                    <SelectInput
                      id="unified-eng-service"
                      label="Engineering Service Division (Auto-selects matching specs)"
                      value={selectedServiceSlug}
                      onChange={(e) => handleServicePickerChange(e.target.value)}
                      options={[
                        { value: '', label: 'General MEP / Multi-Service Enquiry' },
                        ...ENGINEERING_SERVICES.map((svc) => ({
                          value: svc.slug,
                          label: `${svc.title} (${svc.category})`,
                        })),
                      ]}
                    />

                    <FormInput
                      id="unified-eng-subject"
                      label="Subject / Project Reference"
                      placeholder="e.g., Commercial Solar Installation Quotation"
                      required
                      value={contactForm.subject}
                      error={errors.subject}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, subject: e.target.value })
                      }
                    />

                    <TextareaField
                      id="unified-eng-message"
                      label="Project Scope, Site Location & Requirements"
                      rows={4}
                      placeholder="Tell us about your building site, BOQ availability, timeline, or engineering requirements..."
                      required
                      value={contactForm.message}
                      error={errors.message}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, message: e.target.value })
                      }
                    />
                  </>
                )}

                {division === 'group' && (
                  <>
                    <FormInput
                      id="unified-group-subject"
                      label="Subject"
                      placeholder="e.g., Corporate Partnership or General Inquiry"
                      required
                      value={contactForm.subject}
                      error={errors.subject}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, subject: e.target.value })
                      }
                    />

                    <TextareaField
                      id="unified-group-message"
                      label="Message"
                      rows={4}
                      placeholder="Share how MCS Group can assist your organisation..."
                      required
                      value={contactForm.message}
                      error={errors.message}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, message: e.target.value })
                      }
                    />
                  </>
                )}

                {division === 'travels' && (
                  <>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <SelectInput
                        id="unified-travel-category"
                        label="Travel Category"
                        required
                        value={travelForm.travelCategory}
                        error={errors.travelCategory}
                        onChange={(e) =>
                          setTravelForm({ ...travelForm, travelCategory: e.target.value })
                        }
                        options={TRAVEL_SERVICES.map((svc) => ({
                          value: svc.title,
                          label: svc.title,
                        }))}
                      />

                      <FormInput
                        id="unified-travel-destination"
                        label="Destination / Route"
                        list="mcs-destination-suggestions-preview"
                        placeholder="e.g., Kandy, Ella, Sigiriya, Anuradhapura"
                        required
                        value={travelForm.preferredDestination}
                        error={errors.preferredDestination}
                        onChange={(e) =>
                          setTravelForm({
                            ...travelForm,
                            preferredDestination: e.target.value,
                          })
                        }
                      />
                      <datalist id="mcs-destination-suggestions-preview">
                        {TRAVEL_PACKAGES.map((p) => (
                          <option key={p.slug} value={p.route} />
                        ))}
                        {DESTINATIONS.map((d) => (
                          <option key={d.slug} value={d.name} />
                        ))}
                      </datalist>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <FormInput
                        id="unified-travel-date"
                        label="Preferred Travel Date"
                        type="date"
                        required
                        value={travelForm.preferredTravelDate}
                        error={errors.preferredTravelDate}
                        onChange={(e) =>
                          setTravelForm({
                            ...travelForm,
                            preferredTravelDate: e.target.value,
                          })
                        }
                      />

                      <FormInput
                        id="unified-travel-count"
                        label="Number of Travellers"
                        type="number"
                        min={1}
                        max={200}
                        required
                        value={travelForm.numberOfTravellers}
                        error={errors.numberOfTravellers}
                        onChange={(e) =>
                          setTravelForm({
                            ...travelForm,
                            numberOfTravellers: Math.max(1, Number(e.target.value) || 1),
                          })
                        }
                      />
                    </div>

                    <FormInput
                      id="unified-travel-special"
                      label="Special Comfort or Accessibility Requests (Optional)"
                      placeholder="e.g., Ground-floor rooms, relaxed pacing, wheelchair support, vegetarian meals"
                      value={travelForm.specialRequests}
                      onChange={(e) =>
                        setTravelForm({ ...travelForm, specialRequests: e.target.value })
                      }
                    />

                    <TextareaField
                      id="unified-travel-message"
                      label="Additional Itinerary Preferences"
                      rows={4}
                      placeholder="Share preferred trip length, pickup location, or destinations you would like to combine..."
                      required
                      value={travelForm.message}
                      error={errors.message}
                      onChange={(e) =>
                        setTravelForm({ ...travelForm, message: e.target.value })
                      }
                    />
                  </>
                )}

                {division === 'vitanature' && (
                  <>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <FormInput
                        id="unified-vita-company"
                        label="Company / Organisation (Optional)"
                        placeholder="e.g., Ceylon Natural Foods Ltd"
                        value={vitaForm.companyName}
                        onChange={(e) =>
                          setVitaForm({ ...vitaForm, companyName: e.target.value })
                        }
                      />

                      <FormInput
                        id="unified-vita-country"
                        label="Country"
                        placeholder="e.g., Sri Lanka, UAE, Germany"
                        required
                        value={vitaForm.country}
                        error={errors.country}
                        onChange={(e) =>
                          setVitaForm({ ...vitaForm, country: e.target.value })
                        }
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <SelectInput
                        id="unified-vita-market"
                        label="Target Market"
                        required
                        value={vitaForm.marketType}
                        error={errors.marketType}
                        onChange={(e) =>
                          setVitaForm({
                            ...vitaForm,
                            marketType: e.target.value as 'domestic' | 'export' | 'both',
                          })
                        }
                        options={[
                          { value: 'domestic', label: 'Sri Lankan Domestic Market' },
                          { value: 'export', label: 'International Export Market' },
                          { value: 'both', label: 'Both Domestic & Export' },
                        ]}
                      />

                      <SelectInput
                        id="unified-vita-category"
                        label="Product Category (Updates Preview Card)"
                        required
                        value={vitaForm.productCategory}
                        error={errors.productCategory}
                        onChange={(e) =>
                          setVitaForm({ ...vitaForm, productCategory: e.target.value })
                        }
                        options={VITANATURE_CATEGORIES.map((cat) => ({
                          value: cat.slug,
                          label: cat.name,
                        }))}
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <FormInput
                        id="unified-vita-product"
                        label="Specific Product Interest (Optional)"
                        placeholder="e.g., Dehydrated Mango, Moringa Leaf Powder"
                        value={vitaForm.productName}
                        onChange={(e) =>
                          setVitaForm({ ...vitaForm, productName: e.target.value })
                        }
                      />

                      <FormInput
                        id="unified-vita-qty"
                        label="Estimated Quantity / Scope (Optional)"
                        placeholder="e.g., 500 kg/month or Trial Retail Order"
                        value={vitaForm.estimatedQuantity}
                        onChange={(e) =>
                          setVitaForm({
                            ...vitaForm,
                            estimatedQuantity: e.target.value,
                          })
                        }
                      />
                    </div>

                    <SelectInput
                      id="unified-vita-type"
                      label="Enquiry Type"
                      required
                      value={vitaForm.enquiryType}
                      error={errors.enquiryType}
                      onChange={(e) =>
                        setVitaForm({
                          ...vitaForm,
                          enquiryType: e.target.value as ProductEnquiryPayload['enquiryType'],
                        })
                      }
                      options={[
                        { value: 'wholesale', label: 'Wholesale / Trade Distribution' },
                        { value: 'export', label: 'International Export Inquiry' },
                        { value: 'private_label', label: 'Private Label / OEM Manufacturing' },
                        { value: 'retail_interest', label: 'Retail / Consumer Interest' },
                        { value: 'supplier', label: 'Sri Lankan Farmer / Raw Material Supplier' },
                      ]}
                    />

                    <TextareaField
                      id="unified-vita-message"
                      label="Packaging, Market & Specification Requirements"
                      rows={4}
                      placeholder="Share your intended market, packaging preferences, or questions regarding MCS VitaNature..."
                      required
                      value={vitaForm.message}
                      error={errors.message}
                      onChange={(e) =>
                        setVitaForm({ ...vitaForm, message: e.target.value })
                      }
                    />
                  </>
                )}

                <div className="space-y-1">
                  <label className="flex items-start gap-3 text-sm text-[#19263A] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={
                        division === 'travels'
                          ? travelForm.privacyConsent
                          : division === 'vitanature'
                            ? vitaForm.privacyConsent
                            : contactForm.privacyConsent
                      }
                      onChange={(e) => {
                        const checked = e.target.checked;
                        if (division === 'travels') {
                          setTravelForm({ ...travelForm, privacyConsent: checked });
                        } else if (division === 'vitanature') {
                          setVitaForm({ ...vitaForm, privacyConsent: checked });
                        } else {
                          setContactForm({ ...contactForm, privacyConsent: checked });
                        }
                      }}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-[#274A9B] focus:ring-[#274A9B]"
                    />
                    <span>
                      I agree to the{' '}
                      <Link
                        href="/privacy-policy"
                        className="font-semibold text-[#274A9B] underline hover:text-[#142747]"
                      >
                        Privacy Policy
                      </Link>{' '}
                      and consent to preview testing of this enquiry flow.
                    </span>
                  </label>
                  {errors.privacyConsent && (
                    <p className="text-xs font-medium text-red-600" role="alert">
                      {errors.privacyConsent}
                    </p>
                  )}
                </div>

                {demoNotice && (
                  <div
                    role="status"
                    className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                      demoNotice.type === 'success'
                        ? 'border-blue-200 bg-blue-50 text-[#142747]'
                        : 'border-amber-200 bg-amber-50 text-amber-950'
                    }`}
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#274A9B]" aria-hidden="true" />
                    <div>
                      <p className="font-bold">Demo Test Submission Only</p>
                      <p className="mt-0.5">{demoNotice.message}</p>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button
                    type="submit"
                    variant={theme.submitVariant}
                    size="lg"
                    isLoading={submitting}
                    iconLeft={<Send className="h-4 w-4" aria-hidden="true" />}
                  >
                    {submitting
                      ? 'Simulating Submit...'
                      : division === 'engineering'
                        ? 'Submit Demo Engineering Quote'
                        : division === 'travels'
                          ? 'Submit Demo Travel Enquiry'
                          : division === 'vitanature'
                            ? 'Submit Demo Product Enquiry'
                            : 'Submit Demo Group Enquiry'}
                  </Button>

                  <Button
                    href={activeWhatsAppHref}
                    external
                    variant="whatsapp"
                    size="lg"
                    iconLeft={<WhatsAppIcon className="h-4 w-4" />}
                  >
                    Send via WhatsApp
                  </Button>
                </div>
              </div>
            </motion.form>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
