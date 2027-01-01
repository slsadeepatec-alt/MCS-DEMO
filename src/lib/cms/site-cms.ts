import { z } from 'zod';
import { SITE_CONFIG } from '@/data/site-config';
import { MCS_GROUP_CONTENT } from '@/data/group';
import { MCS_ENGINEERING_PROFILE, RETAIL_PRODUCT_CATEGORIES } from '@/data/engineering';
import { MCS_TRAVELS_PROFILE } from '@/data/travels';
import { MCS_VITANATURE_PROFILE } from '@/data/vitanature';
import { ARTHA_ACADEMY_PROFILE } from '@/data/artha-academy';
import { DG_ENGINEERING_PROFILE } from '@/data/dg-engineering';

export type CmsPageKey =
  | 'home'
  | 'about'
  | 'engineering'
  | 'travels'
  | 'vitanature'
  | 'contact';

export interface CmsNavLink {
  id: string;
  label: string;
  href: string;
  accent?: 'blue' | 'teal' | 'green' | 'orange';
  visible?: boolean;
}

export interface CmsFooterLink {
  id: string;
  label: string;
  href: string;
  highlight?: boolean;
}

export interface CmsDivisionCard {
  id: 'engineering' | 'travels' | 'vitanature';
  name: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  statusLabel: string;
}

export interface CmsRetailItem {
  id: string;
  name: string;
  description: string;
  needsConfirmation?: boolean;
  confirmationNote?: string;
}

export interface CmsCustomBlock {
  id: string;
  page: CmsPageKey;
  eyebrow: string;
  title: string;
  body: string;
  image?: string;
  ctaLabel?: string;
  ctaHref?: string;
  theme?: 'light' | 'navy' | 'teal' | 'green';
}

export type FestivalThemeKey =
  | 'none'
  | 'christmas'
  | 'newyear'
  | 'avurudu'
  | 'vesak'
  | 'ramadan'
  | 'diwali';

export type FestivalIntensity = 'subtle' | 'medium' | 'festive';

export interface SiteCmsConfig {
  festival: {
    enabled: boolean;
    theme: FestivalThemeKey;
    intensity: FestivalIntensity;
    showBanner: boolean;
    greetingText: string;
    showCornerBadge: boolean;
  };
  header: {
    showTopUtilityBar: boolean;
    topUtilityTagline: string;
    showCtaButton: boolean;
    ctaLabel: string;
    ctaHref: string;
    navLinks: CmsNavLink[];
    quickNavItems: CmsNavLink[];
  };
  announcement: {
    enabled: boolean;
    badge: string;
    message: string;
    linkLabel: string;
    linkHref: string;
    theme: 'navy' | 'orange' | 'teal' | 'vitanature';
  };
  footer: {
    tagline: string;
    description: string;
    copyrightText: string;
    showAdminLink: boolean;
    columnTitles: {
      quickLinks: string;
      engineering: string;
      travels: string;
      vitanature: string;
      contact: string;
    };
    quickLinks: CmsFooterLink[];
    engineeringLinks: CmsFooterLink[];
    travelsLinks: CmsFooterLink[];
    vitanatureLinks: CmsFooterLink[];
  };
  contact: {
    groupName: string;
    groupTagline: string;
    whatsappNumber: string;
    whatsappDisplay: string;
    engineeringPrimaryEmail: string;
    engineeringAddress: string;
    engineeringPhones: Array<{ display: string; href: string; whatsapp?: boolean }>;
    engineeringOpeningHours: string;
    travelsEmail: string;
    travelsWebsiteStatus: string;
    mapEmbedQuery: string;
    socialLinks: {
      facebook: string;
      instagram: string;
      youtube: string;
      linkedin: string;
      tiktok: string;
    };
  };
  features: {
    showFloatingWhatsApp: boolean;
    showCookieNotice: boolean;
    showPreloader: boolean;
    homeSections: {
      welcome: boolean;
      businesses: boolean;
      coreValues: boolean;
      engineeringPreview: boolean;
      travelDestinations: boolean;
      seniorFocus: boolean;
      cta: boolean;
    };
  };
  pages: {
    home: {
      browserTitle: string;
      heroEyebrow: string;
      heroHeadline: string;
      heroDescription: string;
      heroImage: string;
      heroPrimaryCtaLabel: string;
      heroPrimaryCtaHref: string;
      heroSecondaryCtaLabel: string;
      heroSecondaryCtaHref: string;
      welcomeEyebrow: string;
      welcomeHeading: string;
      welcomeDescription: string;
      welcomeSecondaryParagraph: string;
      businessesEyebrow: string;
      businessesHeading: string;
      businessesDescription: string;
      divisions: CmsDivisionCard[];
      valuesEyebrow: string;
      valuesHeading: string;
      valuesDescription: string;
      engineeringEyebrow: string;
      engineeringHeading: string;
      engineeringDescription: string;
      travelsEyebrow: string;
      travelsHeading: string;
      travelsDescription: string;
      seniorBadge: string;
      seniorHeadline: string;
      seniorDescription: string;
      seniorImage: string;
      ctaEyebrow: string;
      ctaTitle: string;
      ctaDescription: string;
    };
    about: {
      browserTitle: string;
      heroEyebrow: string;
      heroTitle: string;
      heroDescription: string;
      whoWeAreEyebrow: string;
      whoWeAreTitle: string;
      whoWeAreDescription: string;
      whoWeAreSecondary: string;
      vision: string;
      mission: string;
      ctaTitle: string;
      ctaDescription: string;
    };
    engineering: {
      browserTitle: string;
      heroHeadline: string;
      heroDescription: string;
      heroImage: string;
      scopeHeading: string;
      scopeItems: string[];
      profileEyebrow: string;
      profileTitle: string;
      profileDescription: string;
      vision: string;
      mission: string;
      qualityCommitment: string;
      ehsPolicy: string;
      ctaTitle: string;
      ctaDescription: string;
      retailItems: CmsRetailItem[];
    };
    travels: {
      browserTitle: string;
      heroHeadline: string;
      heroDescription: string;
      heroImage: string;
      aboutEyebrow: string;
      aboutTitle: string;
      aboutDescription: string;
      aboutSecondary: string;
      vision: string;
      mission: string;
      seniorHeadline: string;
      seniorDescription: string;
      seniorImage: string;
      familyTitle: string;
      familyDescription: string;
      privateTitle: string;
      privateDescription: string;
      ctaTitle: string;
      ctaDescription: string;
    };
    vitanature: {
      browserTitle: string;
      statusBadgeText: string;
      statusNotice: string;
      heroHeadline: string;
      heroDescription: string;
      proposedSlogan: string;
      heroImage: string;
      aboutTitle: string;
      introduction: string;
      secondaryDescription: string;
      ctaTitle: string;
      ctaDescription: string;
    };
    contact: {
      browserTitle: string;
      heroEyebrow: string;
      heroTitle: string;
      heroDescription: string;
      formTitle: string;
      travelFormTitle: string;
      mapEyebrow: string;
      mapHeading: string;
    };
  };
  arthaAcademy: {
    enabled: boolean;
    brandName: string;
    parentLabel: string;
    underLabel: string;
    tagline: string;
    contactSubtitle: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string;
    address: string;
    logoPath: string;
    heroImage: string;
    aboutParagraphs: string[];
    mission: string;
    vision: string;
    commitmentParagraphs: string[];
    mathSubtitle: string;
    mathObjective: string;
    mathGrades: Array<{ id: string; label: string; shortLabel: string; level: string }>;
    mathTeachingApproach: string[];
    technicalCourses: Array<{
      id: string;
      title: string;
      shortTitle: string;
      description: string;
      trainingAreas: string[];
      image: string;
    }>;
  };
  dgEngineering: {
    enabled: boolean;
    brandName: string;
    parentLabel: string;
    specialtyLine: string;
    tagline: string;
    address: string;
    whatsappNumber: string;
    whatsappDisplay: string;
    email: string;
    heroImage: string;
    overviewParagraphs: string[];
    mission: string;
    vision: string;
    targetProjects: string[];
    whyChoose: string[];
    coreServices: Array<{
      id: string;
      title: string;
      description: string;
      items: string[];
      image: string;
    }>;
  };
  customBlocks: CmsCustomBlock[];
}

export const BUILT_IN_MEDIA_ASSETS: Array<{ label: string; url: string; group: string }> = [
  { label: 'MCS Group Hero', url: '/images/hero/mcs-group-hero.jpg', group: 'Brand & Hero' },
  { label: 'Engineering Division Banner', url: '/images/divisions/engineering-division.jpg', group: 'Engineering' },
  { label: 'Engineering Logo', url: '/images/brand/mcs-engineering-logo.jpg', group: 'Brand & Hero' },
  { label: 'Artha Academy Logo', url: '/images/brand/artha-academy-logo.jpg', group: 'Brand & Hero' },
  { label: 'Plumbing & Sanitary', url: '/images/engineering/plumbing.jpg', group: 'Engineering' },
  { label: 'HVAC Systems', url: '/images/engineering/hvac.jpg', group: 'Engineering' },
  { label: 'Electrical Systems', url: '/images/engineering/electrical.jpg', group: 'Engineering' },
  { label: 'Civil Construction', url: '/images/engineering/civil-construction.jpg', group: 'Engineering' },
  { label: 'Solar Systems', url: '/images/engineering/solar.jpg', group: 'Engineering' },
  { label: 'Fire Protection', url: '/images/engineering/fire-protection.jpg', group: 'Engineering' },
  { label: 'Steel Fabrication', url: '/images/engineering/steel-fabrication.jpg', group: 'Engineering' },
  { label: 'Retail Building Supplies', url: '/images/engineering/retail-items.jpg', group: 'Engineering' },
  { label: 'Sigiriya Rock Fortress', url: '/images/travels/sigiriya.jpg', group: 'Travels' },
  { label: 'Senior Citizen Tourism', url: '/images/travels/senior-tourism.jpg', group: 'Travels' },
  { label: 'Kandy Sacred City', url: '/images/travels/kandy.jpg', group: 'Travels' },
  { label: 'Ella Hill Country', url: '/images/travels/ella.jpg', group: 'Travels' },
  { label: 'Nuwara Eliya', url: '/images/travels/nuwara-eliya.jpg', group: 'Travels' },
  { label: 'Yala Wildlife', url: '/images/travels/yala.jpg', group: 'Travels' },
  { label: 'Galle Dutch Fort', url: '/images/travels/galle.jpg', group: 'Travels' },
  { label: 'Bentota Beach', url: '/images/travels/bentota.jpg', group: 'Travels' },
  { label: 'Anuradhapura', url: '/images/travels/anuradhapura.jpg', group: 'Travels' },
  { label: 'Mirissa Coast', url: '/images/travels/mirissa.jpg', group: 'Travels' },
  { label: 'VitaNature Hero', url: '/images/vitanature/hero.jpg', group: 'VitaNature' },
  { label: 'VitaNature Fruit Products', url: '/images/vitanature/fruit-products.jpg', group: 'VitaNature' },
  { label: 'VitaNature Dried Fruits', url: '/images/vitanature/dried-fruits.jpg', group: 'VitaNature' },
  { label: 'VitaNature Fruit Powders', url: '/images/vitanature/fruit-powders.jpg', group: 'VitaNature' },
  { label: 'VitaNature Beverages', url: '/images/vitanature/beverages.jpg', group: 'VitaNature' },
  { label: 'VitaNature Green Nutrition', url: '/images/vitanature/green-nutrition.jpg', group: 'VitaNature' },
  { label: 'VitaNature Herbal Wellness', url: '/images/vitanature/herbal-wellness.jpg', group: 'VitaNature' },
];

export const DEFAULT_SITE_CMS: SiteCmsConfig = {
  festival: {
    enabled: false,
    theme: 'none',
    intensity: 'medium',
    showBanner: false,
    greetingText: '',
    showCornerBadge: false,
  },
  header: {
    showTopUtilityBar: true,
    topUtilityTagline: SITE_CONFIG.group.tagline,
    showCtaButton: true,
    ctaLabel: 'Make an Enquiry',
    ctaHref: '/contact',
    navLinks: [
      { id: 'home', label: 'Home', href: '/', accent: 'blue', visible: true },
      { id: 'about', label: 'About Us', href: '/about', accent: 'blue', visible: true },
      { id: 'engineering', label: 'MCS Engineering', href: '/engineering', accent: 'blue', visible: true },
      { id: 'travels', label: 'Ceylon Travels', href: '/travels', accent: 'teal', visible: true },
      { id: 'vitanature', label: 'VitaNature', href: '/vitanature', accent: 'green', visible: true },
      { id: 'contact', label: 'Contact Us', href: '/contact', accent: 'blue', visible: true },
    ],
    quickNavItems: [
      { id: 'q-home', label: 'Home', href: '/', accent: 'blue', visible: true },
      { id: 'q-eng', label: 'Engineering', href: '/engineering', accent: 'blue', visible: true },
      { id: 'q-trv', label: 'Ceylon Travels', href: '/travels', accent: 'teal', visible: true },
      { id: 'q-vita', label: 'VitaNature', href: '/vitanature', accent: 'green', visible: true },
      { id: 'q-about', label: 'About', href: '/about', accent: 'blue', visible: true },
      { id: 'q-contact', label: 'Contact', href: '/contact', accent: 'orange', visible: true },
    ],
  },
  announcement: {
    enabled: false,
    badge: 'Update',
    message:
      'Welcome to MCS Group Sri Lanka — Engineering, Ceylon Travels & VitaNature enquiries are open.',
    linkLabel: 'Contact Us',
    linkHref: '/contact',
    theme: 'navy',
  },
  footer: {
    tagline: SITE_CONFIG.group.tagline,
    description:
      'MCS Group is a Sri Lankan business organisation delivering professional engineering, construction, tourism services, and proposed natural food innovation through MCS Engineering, MCS Ceylon Travels, and MCS VitaNature.',
    copyrightText: '© {year} MCS Group. All Rights Reserved.',
    showAdminLink: true,
    columnTitles: {
      quickLinks: 'Quick Links',
      engineering: 'MCS Engineering',
      travels: 'MCS Ceylon Travels',
      vitanature: 'MCS VitaNature',
      contact: 'Contact Information',
    },
    quickLinks: [
      { id: 'f-home', label: 'Home', href: '/' },
      { id: 'f-about', label: 'About MCS Group', href: '/about' },
      { id: 'f-biz', label: 'Our Businesses', href: '/#businesses' },
      { id: 'f-contact', label: 'Contact Us', href: '/contact' },
      { id: 'f-privacy', label: 'Privacy Policy', href: '/privacy-policy' },
    ],
    engineeringLinks: [
      { id: 'fe-over', label: 'Engineering Overview', href: '/engineering' },
      { id: 'fe-plumb', label: 'Plumbing & Sanitary Systems', href: '/engineering/services/plumbing-sanitary-systems' },
      { id: 'fe-hvac', label: 'HVAC Systems', href: '/engineering/services/hvac-systems' },
      { id: 'fe-elec', label: 'Electrical Systems', href: '/engineering/services/electrical-systems' },
      { id: 'fe-solar', label: 'Solar Systems', href: '/engineering/services/solar-systems' },
      { id: 'fe-fire', label: 'Fire Protection', href: '/engineering/services/fire-protection-systems' },
      { id: 'fe-civil', label: 'Civil Construction', href: '/engineering/services/civil-engineering-construction' },
      { id: 'fe-steel', label: 'Steel Fabrication', href: '/engineering/services/steel-fabrication' },
      { id: 'fe-proj', label: 'Engineering Projects', href: '/engineering/projects' },
    ],
    travelsLinks: [
      { id: 'ft-over', label: 'Travel Overview', href: '/travels' },
      { id: 'ft-svc', label: 'Travel Services', href: '/travels/services' },
      { id: 'ft-dest', label: 'Destinations', href: '/travels/destinations' },
      { id: 'ft-pkg', label: 'Travel Packages', href: '/travels/packages' },
      { id: 'ft-snr', label: 'Senior Citizen Tourism', href: '/travels/senior-tourism', highlight: true },
      { id: 'ft-rel', label: 'Religious Tours', href: '/travels/destinations/anuradhapura' },
      { id: 'ft-wild', label: 'Wildlife & Nature Tours', href: '/travels/destinations/yala' },
      { id: 'ft-beach', label: 'Beach Holidays', href: '/travels/destinations/bentota' },
    ],
    vitanatureLinks: [
      { id: 'fv-over', label: 'VitaNature Overview', href: '/vitanature' },
      { id: 'fv-cats', label: 'Product Categories', href: '/vitanature/products' },
      { id: 'fv-dried', label: 'Dried Fruits', href: '/vitanature/products/dried-fruits' },
      { id: 'fv-powd', label: 'Fruit Powders', href: '/vitanature/products/fruit-powders' },
      { id: 'fv-green', label: 'Green Nutrition', href: '/vitanature/products/green-nutrition' },
      { id: 'fv-herb', label: 'Herbal Wellness', href: '/vitanature/products/herbal-wellness' },
      { id: 'fv-enq', label: 'Product Enquiries', href: '/vitanature/enquiry', highlight: true },
    ],
  },
  contact: {
    groupName: SITE_CONFIG.group.name,
    groupTagline: SITE_CONFIG.group.tagline,
    whatsappNumber: SITE_CONFIG.group.whatsappNumber,
    whatsappDisplay: SITE_CONFIG.group.whatsappDisplay,
    engineeringPrimaryEmail: SITE_CONFIG.engineering.primaryEmail,
    engineeringAddress: SITE_CONFIG.engineering.address,
    engineeringPhones: [...SITE_CONFIG.engineering.phones],
    engineeringOpeningHours: SITE_CONFIG.engineering.openingHoursNote,
    travelsEmail: SITE_CONFIG.travels.email,
    travelsWebsiteStatus: SITE_CONFIG.travels.websiteStatus,
    mapEmbedQuery: SITE_CONFIG.engineering.mapEmbedQuery,
    socialLinks: {
      facebook: SITE_CONFIG.socialLinks.facebook,
      instagram: SITE_CONFIG.socialLinks.instagram,
      youtube: SITE_CONFIG.socialLinks.youtube,
      linkedin: SITE_CONFIG.socialLinks.linkedin,
      tiktok: SITE_CONFIG.socialLinks.tiktok,
    },
  },
  features: {
    showFloatingWhatsApp: true,
    showCookieNotice: true,
    showPreloader: true,
    homeSections: {
      welcome: true,
      businesses: true,
      coreValues: true,
      engineeringPreview: true,
      travelDestinations: true,
      seniorFocus: true,
      cta: true,
    },
  },
  pages: {
    home: {
      browserTitle: 'MCS Group Sri Lanka | Engineering, Construction & Ceylon Travels',
      heroEyebrow: MCS_GROUP_CONTENT.hero.eyebrow,
      heroHeadline: MCS_GROUP_CONTENT.hero.headline,
      heroDescription: MCS_GROUP_CONTENT.hero.description,
      heroImage: MCS_GROUP_CONTENT.hero.image,
      heroPrimaryCtaLabel: 'Explore Our Businesses',
      heroPrimaryCtaHref: '#businesses',
      heroSecondaryCtaLabel: 'Contact Us',
      heroSecondaryCtaHref: '/contact',
      welcomeEyebrow: 'Corporate Overview',
      welcomeHeading: MCS_GROUP_CONTENT.welcome.heading,
      welcomeDescription: MCS_GROUP_CONTENT.welcome.description,
      welcomeSecondaryParagraph: MCS_GROUP_CONTENT.welcome.secondaryParagraph,
      businessesEyebrow: 'Our Businesses',
      businessesHeading: 'Three Dedicated Divisions Under MCS Group',
      businessesDescription:
        'Combining technical construction excellence, curated Sri Lankan tourism experiences, and proposed value-added natural foods.',
      divisions: MCS_GROUP_CONTENT.divisions.map((d) => ({
        id: d.id as 'engineering' | 'travels' | 'vitanature',
        name: d.name,
        subtitle: d.subtitle,
        description: d.description,
        image: d.image,
        imageAlt: d.imageAlt,
        ctaLabel: d.ctaLabel,
        statusLabel: d.statusLabel,
      })),
      valuesEyebrow: 'Why Choose MCS Group',
      valuesHeading: 'Built on Quality, Safety & Customer Trust',
      valuesDescription:
        'Consistent discipline across engineering execution, client care, and responsible travel.',
      engineeringEyebrow: 'MCS Engineering',
      engineeringHeading: 'Complete MEP, Civil, Solar & Maintenance Services',
      engineeringDescription:
        'From design & shop drawings to material supply, installation, testing, and ongoing maintenance.',
      travelsEyebrow: 'MCS Ceylon Travels',
      travelsHeading: 'Discover Sri Lanka With Comfort & Care',
      travelsDescription:
        'Curated heritage, pilgrimage, wildlife, highland, and coastal journeys—guided with warmth and reliability.',
      seniorBadge: 'Signature Travel Focus',
      seniorHeadline: MCS_TRAVELS_PROFILE.seniorTourism.headline,
      seniorDescription: MCS_TRAVELS_PROFILE.seniorTourism.description,
      seniorImage: '/images/travels/senior-tourism.jpg',
      ctaEyebrow: 'Partner With MCS Group',
      ctaTitle: 'Have an Engineering Project or Travel Plan in Mind?',
      ctaDescription:
        'Connect directly with our Engineering, Travel, or VitaNature team—or chat with us on WhatsApp (+94 76 275 4503).',
    },
    about: {
      browserTitle: 'About MCS Group | MCS Group Sri Lanka',
      heroEyebrow: 'Corporate Profile',
      heroTitle: 'About MCS Group',
      heroDescription: MCS_GROUP_CONTENT.welcome.description,
      whoWeAreEyebrow: 'Who We Are',
      whoWeAreTitle: 'A Diversified Sri Lankan Business Organisation',
      whoWeAreDescription: MCS_GROUP_CONTENT.welcome.secondaryParagraph,
      whoWeAreSecondary:
        'Headquartered in Polgahawela, Sri Lanka for engineering operations, MCS Group unites technical infrastructure delivery with customer-first hospitality and travel planning.',
      vision: MCS_GROUP_CONTENT.vision,
      mission: MCS_GROUP_CONTENT.mission,
      ctaTitle: 'Work With MCS Group',
      ctaDescription:
        'Reach out to our team for engineering proposals, travel planning, or VitaNature enquiries.',
    },
    engineering: {
      browserTitle: 'MCS Engineering | MEP, Civil Construction, Solar & Maintenance Sri Lanka',
      heroHeadline: 'Reliable MEP, Civil Construction & Engineering Solutions in Sri Lanka',
      heroDescription: MCS_ENGINEERING_PROFILE.introduction,
      heroImage: '/images/divisions/engineering-division.jpg',
      scopeHeading: 'Full Engineering Scope',
      scopeItems: [
        'Engineering Design & Consultancy',
        'Documentation & Submittals Approval',
        'Shop & Coordination Drawings',
        'Material Supply & Installation',
        'Testing, Servicing & Maintenance',
      ],
      profileEyebrow: 'Company Profile',
      profileTitle: 'Integrated MEP & Civil Contracting',
      profileDescription: MCS_ENGINEERING_PROFILE.scopeSummary,
      vision: MCS_ENGINEERING_PROFILE.vision,
      mission: MCS_ENGINEERING_PROFILE.mission,
      qualityCommitment: MCS_ENGINEERING_PROFILE.qualityCommitment,
      ehsPolicy: MCS_ENGINEERING_PROFILE.ehsPolicy,
      ctaTitle: 'Looking for Reliable Engineering Solutions?',
      ctaDescription:
        'Share your drawings, BOQ requirements, or maintenance request with our engineering team.',
      retailItems: RETAIL_PRODUCT_CATEGORIES.map((item) => ({
        id: item.id,
        name: item.name,
        description: item.description,
        needsConfirmation: item.needsConfirmation,
        confirmationNote: item.confirmationNote,
      })),
    },
    travels: {
      browserTitle: 'MCS Ceylon Travels | Sri Lanka Tourism & Senior Citizen Tours',
      heroHeadline: 'EXPLORE SRI LANKA. EXPERIENCE THE WORLD.',
      heroDescription:
        "Discover Sri Lanka's cultural heritage, natural beauty, wildlife, beaches and unforgettable travel experiences with MCS Ceylon Travels.",
      heroImage: '/images/travels/sigiriya.jpg',
      aboutEyebrow: 'About MCS Ceylon Travels',
      aboutTitle: 'Safe, Comfortable & Memorable Sri Lankan Journeys',
      aboutDescription: MCS_TRAVELS_PROFILE.introduction,
      aboutSecondary: MCS_TRAVELS_PROFILE.missionFocus,
      vision: MCS_TRAVELS_PROFILE.vision,
      mission: MCS_TRAVELS_PROFILE.mission,
      seniorHeadline: MCS_TRAVELS_PROFILE.seniorTourism.headline,
      seniorDescription: MCS_TRAVELS_PROFILE.seniorTourism.description,
      seniorImage: '/images/travels/senior-tourism.jpg',
      familyTitle: 'Family & Group Tours',
      familyDescription:
        'Whether planning a multi-generational family vacation, temple pilgrimage group, or community excursion, we balance comfort, rest intervals, and memorable sightseeing for all ages.',
      privateTitle: 'Customised Private Travel',
      privateDescription:
        'Prefer your own dates, pace, and destinations? Share your ideas with MCS Ceylon Travels and we will coordinate a tailored private Sri Lankan itinerary.',
      ctaTitle: 'Ready to Discover Sri Lanka With Us?',
      ctaDescription:
        'Send a travel enquiry or chat directly on WhatsApp (+94 76 275 4503) to start planning.',
    },
    vitanature: {
      browserTitle: 'MCS VitaNature – Natural Foods, Nutrition & Wellness',
      statusBadgeText: MCS_VITANATURE_PROFILE.statusBadgeText,
      statusNotice: MCS_VITANATURE_PROFILE.statusNotice,
      heroHeadline: MCS_VITANATURE_PROFILE.hero.headline,
      heroDescription: MCS_VITANATURE_PROFILE.hero.description,
      proposedSlogan: MCS_VITANATURE_PROFILE.proposedSlogan,
      heroImage: MCS_VITANATURE_PROFILE.hero.image,
      aboutTitle: "Adding Value to Sri Lanka's Agricultural Abundance",
      introduction: MCS_VITANATURE_PROFILE.introduction,
      secondaryDescription: MCS_VITANATURE_PROFILE.secondaryDescription,
      ctaTitle: 'Partner with MCS VitaNature',
      ctaDescription:
        'Connect with MCS Group for domestic retail distribution, international export sourcing, private-label enquiries, or agricultural supplier partnerships.',
    },
    contact: {
      browserTitle: 'Contact Us | MCS Group Sri Lanka',
      heroEyebrow: 'Connect With MCS Group',
      heroTitle: 'Contact Us',
      heroDescription:
        'Reach MCS Engineering for MEP, civil construction, solar, and quotation requests, MCS Ceylon Travels for Sri Lankan holidays and senior citizen tours, or MCS VitaNature for natural foods and export product enquiries.',
      formTitle: 'Send Us a Message',
      travelFormTitle: 'Plan Your Sri Lankan Journey',
      mapEyebrow: 'Engineering Office Location',
      mapHeading: SITE_CONFIG.engineering.address,
    },
  },
  arthaAcademy: {
    enabled: true,
    brandName: ARTHA_ACADEMY_PROFILE.brandName,
    parentLabel: ARTHA_ACADEMY_PROFILE.parentLabel,
    underLabel: ARTHA_ACADEMY_PROFILE.underLabel,
    tagline: ARTHA_ACADEMY_PROFILE.tagline,
    contactSubtitle: ARTHA_ACADEMY_PROFILE.contactSubtitle,
    phoneDisplay: ARTHA_ACADEMY_PROFILE.contact.phoneDisplay,
    phoneHref: ARTHA_ACADEMY_PROFILE.contact.phoneHref,
    whatsappNumber: ARTHA_ACADEMY_PROFILE.contact.whatsappNumber,
    address: ARTHA_ACADEMY_PROFILE.contact.address,
    logoPath: ARTHA_ACADEMY_PROFILE.logoPath,
    heroImage: ARTHA_ACADEMY_PROFILE.heroImage,
    aboutParagraphs: [...ARTHA_ACADEMY_PROFILE.about.paragraphs],
    mission: ARTHA_ACADEMY_PROFILE.mission,
    vision: ARTHA_ACADEMY_PROFILE.vision,
    commitmentParagraphs: [...ARTHA_ACADEMY_PROFILE.commitment.paragraphs],
    mathSubtitle: ARTHA_ACADEMY_PROFILE.mathClasses.subtitle,
    mathObjective: ARTHA_ACADEMY_PROFILE.mathClasses.objective,
    mathGrades: ARTHA_ACADEMY_PROFILE.mathClasses.grades.map((g) => ({ ...g })),
    mathTeachingApproach: [...ARTHA_ACADEMY_PROFILE.mathClasses.teachingApproach],
    technicalCourses: ARTHA_ACADEMY_PROFILE.technicalCourses.map((c) => ({
      id: c.id,
      title: c.title,
      shortTitle: c.shortTitle,
      description: c.description,
      trainingAreas: [...c.trainingAreas],
      image: c.image,
    })),
  },
  dgEngineering: {
    enabled: true,
    brandName: DG_ENGINEERING_PROFILE.brandName,
    parentLabel: DG_ENGINEERING_PROFILE.parentLabel,
    specialtyLine: DG_ENGINEERING_PROFILE.specialtyLine,
    tagline: DG_ENGINEERING_PROFILE.tagline,
    address: DG_ENGINEERING_PROFILE.contact.address,
    whatsappNumber: DG_ENGINEERING_PROFILE.contact.whatsappNumber,
    whatsappDisplay: DG_ENGINEERING_PROFILE.contact.whatsappDisplay,
    email: DG_ENGINEERING_PROFILE.contact.email,
    heroImage: DG_ENGINEERING_PROFILE.heroImage,
    overviewParagraphs: [...DG_ENGINEERING_PROFILE.overview.paragraphs],
    mission: DG_ENGINEERING_PROFILE.mission,
    vision: DG_ENGINEERING_PROFILE.vision,
    targetProjects: [...DG_ENGINEERING_PROFILE.targetProjects],
    whyChoose: [...DG_ENGINEERING_PROFILE.whyChoose],
    coreServices: DG_ENGINEERING_PROFILE.coreServices.map((s) => ({
      id: s.id,
      title: s.title,
      description: s.description,
      items: [...s.items],
      image: s.image,
    })),
  },
  customBlocks: [],
};

const safeHrefSchema = z
  .string()
  .trim()
  .min(1)
  .max(400)
  .refine(
    (v) => v.startsWith('/') || v.startsWith('#') || v.startsWith('https://') || v.startsWith('http://'),
    'Link must start with /, #, http://, or https://'
  );

const safeImageSchema = z
  .string()
  .trim()
  .min(1)
  .max(600)
  .refine(
    (v) => v.startsWith('/') || v.startsWith('https://'),
    'Image must be a site path (/images/...) or https:// URL'
  );

const navLinkSchema = z.object({
  id: z.string().trim().min(1).max(60),
  label: z.string().trim().min(1).max(60),
  href: safeHrefSchema,
  accent: z.enum(['blue', 'teal', 'green', 'orange']).optional(),
  visible: z.boolean().optional(),
});

const footerLinkSchema = z.object({
  id: z.string().trim().min(1).max(60),
  label: z.string().trim().min(1).max(80),
  href: safeHrefSchema,
  highlight: z.boolean().optional(),
});

export const siteCmsSchema = z.object({
  festival: z
    .object({
      enabled: z.boolean(),
      theme: z.enum(['none', 'christmas', 'newyear', 'avurudu', 'vesak', 'ramadan', 'diwali']),
      intensity: z.enum(['subtle', 'medium', 'festive']),
      showBanner: z.boolean(),
      greetingText: z.string().trim().max(220),
      showCornerBadge: z.boolean(),
    })
    .optional(),
  header: z.object({
    showTopUtilityBar: z.boolean(),
    topUtilityTagline: z.string().trim().min(1).max(180),
    showCtaButton: z.boolean(),
    ctaLabel: z.string().trim().min(1).max(50),
    ctaHref: safeHrefSchema,
    navLinks: z.array(navLinkSchema).min(1).max(12),
    quickNavItems: z.array(navLinkSchema).min(1).max(10),
  }),
  announcement: z.object({
    enabled: z.boolean(),
    badge: z.string().trim().max(30),
    message: z.string().trim().min(1).max(240),
    linkLabel: z.string().trim().max(50),
    linkHref: safeHrefSchema,
    theme: z.enum(['navy', 'orange', 'teal', 'vitanature']),
  }),
  footer: z.object({
    tagline: z.string().trim().min(1).max(180),
    description: z.string().trim().min(10).max(800),
    copyrightText: z.string().trim().min(4).max(160),
    showAdminLink: z.boolean(),
    columnTitles: z.object({
      quickLinks: z.string().trim().min(1).max(60),
      engineering: z.string().trim().min(1).max(60),
      travels: z.string().trim().min(1).max(60),
      vitanature: z.string().trim().min(1).max(60),
      contact: z.string().trim().min(1).max(60),
    }),
    quickLinks: z.array(footerLinkSchema).max(15),
    engineeringLinks: z.array(footerLinkSchema).max(15),
    travelsLinks: z.array(footerLinkSchema).max(15),
    vitanatureLinks: z.array(footerLinkSchema).max(15),
  }),
  contact: z.object({
    groupName: z.string().trim().min(1).max(100),
    groupTagline: z.string().trim().min(1).max(180),
    whatsappNumber: z.string().trim().min(7).max(25),
    whatsappDisplay: z.string().trim().min(5).max(30),
    engineeringPrimaryEmail: z.string().trim().email().max(200),
    engineeringAddress: z.string().trim().min(5).max(300),
    engineeringPhones: z
      .array(
        z.object({
          display: z.string().trim().min(5).max(30),
          href: z.string().trim().min(5).max(40),
          whatsapp: z.boolean().optional(),
        })
      )
      .min(1)
      .max(6),
    engineeringOpeningHours: z.string().trim().min(2).max(200),
    travelsEmail: z.string().trim().email().max(200),
    travelsWebsiteStatus: z.string().trim().min(2).max(180),
    mapEmbedQuery: z.string().trim().min(3).max(300),
    socialLinks: z.object({
      facebook: z.string().trim().url().or(z.literal('')),
      instagram: z.string().trim().url().or(z.literal('')),
      youtube: z.string().trim().url().or(z.literal('')),
      linkedin: z.string().trim().url().or(z.literal('')),
      tiktok: z.string().trim().url().or(z.literal('')),
    }),
  }),
  features: z.object({
    showFloatingWhatsApp: z.boolean(),
    showCookieNotice: z.boolean(),
    showPreloader: z.boolean(),
    homeSections: z.object({
      welcome: z.boolean(),
      businesses: z.boolean(),
      coreValues: z.boolean(),
      engineeringPreview: z.boolean(),
      travelDestinations: z.boolean(),
      seniorFocus: z.boolean(),
      cta: z.boolean(),
    }),
  }),
  pages: z.object({
    home: z.object({
      browserTitle: z.string().trim().min(2).max(160),
      heroEyebrow: z.string().trim().min(1).max(120),
      heroHeadline: z.string().trim().min(2).max(220),
      heroDescription: z.string().trim().min(10).max(800),
      heroImage: safeImageSchema,
      heroPrimaryCtaLabel: z.string().trim().min(1).max(60),
      heroPrimaryCtaHref: safeHrefSchema,
      heroSecondaryCtaLabel: z.string().trim().min(1).max(60),
      heroSecondaryCtaHref: safeHrefSchema,
      welcomeEyebrow: z.string().trim().min(1).max(80),
      welcomeHeading: z.string().trim().min(2).max(180),
      welcomeDescription: z.string().trim().min(10).max(1000),
      welcomeSecondaryParagraph: z.string().trim().min(10).max(1200),
      businessesEyebrow: z.string().trim().min(1).max(80),
      businessesHeading: z.string().trim().min(2).max(180),
      businessesDescription: z.string().trim().min(5).max(600),
      divisions: z
        .array(
          z.object({
            id: z.enum(['engineering', 'travels', 'vitanature']),
            name: z.string().trim().min(2).max(80),
            subtitle: z.string().trim().min(2).max(140),
            description: z.string().trim().min(10).max(600),
            image: safeImageSchema,
            imageAlt: z.string().trim().min(2).max(200),
            ctaLabel: z.string().trim().min(1).max(50),
            statusLabel: z.string().trim().min(1).max(60),
          })
        )
        .length(3),
      valuesEyebrow: z.string().trim().min(1).max(80),
      valuesHeading: z.string().trim().min(2).max(180),
      valuesDescription: z.string().trim().min(5).max(600),
      engineeringEyebrow: z.string().trim().min(1).max(80),
      engineeringHeading: z.string().trim().min(2).max(180),
      engineeringDescription: z.string().trim().min(5).max(600),
      travelsEyebrow: z.string().trim().min(1).max(80),
      travelsHeading: z.string().trim().min(2).max(180),
      travelsDescription: z.string().trim().min(5).max(600),
      seniorBadge: z.string().trim().min(1).max(80),
      seniorHeadline: z.string().trim().min(2).max(220),
      seniorDescription: z.string().trim().min(10).max(800),
      seniorImage: safeImageSchema,
      ctaEyebrow: z.string().trim().min(1).max(80),
      ctaTitle: z.string().trim().min(2).max(180),
      ctaDescription: z.string().trim().min(10).max(600),
    }),
    about: z.object({
      browserTitle: z.string().trim().min(2).max(160),
      heroEyebrow: z.string().trim().min(1).max(80),
      heroTitle: z.string().trim().min(2).max(160),
      heroDescription: z.string().trim().min(10).max(800),
      whoWeAreEyebrow: z.string().trim().min(1).max(80),
      whoWeAreTitle: z.string().trim().min(2).max(180),
      whoWeAreDescription: z.string().trim().min(10).max(1000),
      whoWeAreSecondary: z.string().trim().min(10).max(1000),
      vision: z.string().trim().min(10).max(800),
      mission: z.string().trim().min(10).max(800),
      ctaTitle: z.string().trim().min(2).max(180),
      ctaDescription: z.string().trim().min(5).max(600),
    }),
    engineering: z.object({
      browserTitle: z.string().trim().min(2).max(160),
      heroHeadline: z.string().trim().min(2).max(220),
      heroDescription: z.string().trim().min(10).max(800),
      heroImage: safeImageSchema,
      scopeHeading: z.string().trim().min(2).max(80),
      scopeItems: z.array(z.string().trim().min(2).max(140)).min(1).max(10),
      profileEyebrow: z.string().trim().min(1).max(80),
      profileTitle: z.string().trim().min(2).max(180),
      profileDescription: z.string().trim().min(10).max(1000),
      vision: z.string().trim().min(10).max(800),
      mission: z.string().trim().min(10).max(800),
      qualityCommitment: z.string().trim().min(10).max(800),
      ehsPolicy: z.string().trim().min(10).max(800),
      ctaTitle: z.string().trim().min(2).max(180),
      ctaDescription: z.string().trim().min(5).max(600),
      retailItems: z
        .array(
          z.object({
            id: z.string().trim().min(1).max(80),
            name: z.string().trim().min(2).max(140),
            description: z.string().trim().min(5).max(600),
            needsConfirmation: z.boolean().optional(),
            confirmationNote: z.string().trim().max(300).optional(),
          })
        )
        .max(30),
    }),
    travels: z.object({
      browserTitle: z.string().trim().min(2).max(160),
      heroHeadline: z.string().trim().min(2).max(220),
      heroDescription: z.string().trim().min(10).max(800),
      heroImage: safeImageSchema,
      aboutEyebrow: z.string().trim().min(1).max(80),
      aboutTitle: z.string().trim().min(2).max(180),
      aboutDescription: z.string().trim().min(10).max(1000),
      aboutSecondary: z.string().trim().min(10).max(800),
      vision: z.string().trim().min(10).max(800),
      mission: z.string().trim().min(10).max(800),
      seniorHeadline: z.string().trim().min(2).max(220),
      seniorDescription: z.string().trim().min(10).max(800),
      seniorImage: safeImageSchema,
      familyTitle: z.string().trim().min(2).max(120),
      familyDescription: z.string().trim().min(10).max(600),
      privateTitle: z.string().trim().min(2).max(120),
      privateDescription: z.string().trim().min(10).max(600),
      ctaTitle: z.string().trim().min(2).max(180),
      ctaDescription: z.string().trim().min(5).max(600),
    }),
    vitanature: z.object({
      browserTitle: z.string().trim().min(2).max(160),
      statusBadgeText: z.string().trim().min(2).max(80),
      statusNotice: z.string().trim().min(10).max(1000),
      heroHeadline: z.string().trim().min(2).max(220),
      heroDescription: z.string().trim().min(10).max(800),
      proposedSlogan: z.string().trim().min(2).max(160),
      heroImage: safeImageSchema,
      aboutTitle: z.string().trim().min(2).max(180),
      introduction: z.string().trim().min(10).max(1000),
      secondaryDescription: z.string().trim().min(10).max(1000),
      ctaTitle: z.string().trim().min(2).max(180),
      ctaDescription: z.string().trim().min(5).max(600),
    }),
    contact: z.object({
      browserTitle: z.string().trim().min(2).max(160),
      heroEyebrow: z.string().trim().min(1).max(80),
      heroTitle: z.string().trim().min(2).max(160),
      heroDescription: z.string().trim().min(10).max(800),
      formTitle: z.string().trim().min(2).max(120),
      travelFormTitle: z.string().trim().min(2).max(120),
      mapEyebrow: z.string().trim().min(1).max(80),
      mapHeading: z.string().trim().min(2).max(240),
    }),
  }),
  arthaAcademy: z
    .object({
      enabled: z.boolean(),
      brandName: z.string().trim().min(2).max(120),
      parentLabel: z.string().trim().min(2).max(180),
      underLabel: z.string().trim().min(2).max(120),
      tagline: z.string().trim().min(2).max(200),
      contactSubtitle: z.string().trim().min(2).max(160),
      phoneDisplay: z.string().trim().min(5).max(30),
      phoneHref: z.string().trim().min(5).max(40),
      whatsappNumber: z.string().trim().min(7).max(25),
      address: z.string().trim().min(4).max(300),
      logoPath: safeImageSchema,
      heroImage: safeImageSchema,
      aboutParagraphs: z.array(z.string().trim().min(5).max(1200)).min(1).max(6),
      mission: z.string().trim().min(5).max(1000),
      vision: z.string().trim().min(5).max(1000),
      commitmentParagraphs: z.array(z.string().trim().min(5).max(1000)).min(1).max(5),
      mathSubtitle: z.string().trim().min(5).max(300),
      mathObjective: z.string().trim().min(5).max(500),
      mathGrades: z
        .array(
          z.object({
            id: z.string().trim().min(1).max(40),
            label: z.string().trim().min(1).max(80),
            shortLabel: z.string().trim().min(1).max(40),
            level: z.string().trim().min(1).max(60),
          })
        )
        .min(1)
        .max(12),
      mathTeachingApproach: z.array(z.string().trim().min(2).max(300)).min(1).max(12),
      technicalCourses: z
        .array(
          z.object({
            id: z.string().trim().min(1).max(60),
            title: z.string().trim().min(2).max(160),
            shortTitle: z.string().trim().min(2).max(80),
            description: z.string().trim().min(5).max(800),
            trainingAreas: z.array(z.string().trim().min(2).max(240)).min(1).max(12),
            image: safeImageSchema,
          })
        )
        .min(1)
        .max(10),
    })
    .optional(),
  dgEngineering: z
    .object({
      enabled: z.boolean(),
      brandName: z.string().trim().min(2).max(120),
      parentLabel: z.string().trim().min(2).max(120),
      specialtyLine: z.string().trim().min(2).max(180),
      tagline: z.string().trim().min(2).max(200),
      address: z.string().trim().min(4).max(300),
      whatsappNumber: z.string().trim().min(7).max(25),
      whatsappDisplay: z.string().trim().min(5).max(30),
      email: z.string().trim().email().max(200),
      heroImage: safeImageSchema,
      overviewParagraphs: z.array(z.string().trim().min(5).max(1200)).min(1).max(6),
      mission: z.string().trim().min(5).max(1000),
      vision: z.string().trim().min(5).max(1000),
      targetProjects: z.array(z.string().trim().min(2).max(200)).min(1).max(12),
      whyChoose: z.array(z.string().trim().min(2).max(240)).min(1).max(14),
      coreServices: z
        .array(
          z.object({
            id: z.string().trim().min(1).max(60),
            title: z.string().trim().min(2).max(120),
            description: z.string().trim().min(5).max(800),
            items: z.array(z.string().trim().min(2).max(240)).min(1).max(12),
            image: safeImageSchema,
          })
        )
        .min(1)
        .max(8),
    })
    .optional(),
  customBlocks: z
    .array(
      z.object({
        id: z.string().trim().min(1).max(80),
        page: z.enum(['home', 'about', 'engineering', 'travels', 'vitanature', 'contact']),
        eyebrow: z.string().trim().max(80),
        title: z.string().trim().min(2).max(180),
        body: z.string().trim().min(5).max(2000),
        image: safeImageSchema.optional().or(z.literal('')),
        ctaLabel: z.string().trim().max(60).optional(),
        ctaHref: safeHrefSchema.optional().or(z.literal('')),
        theme: z.enum(['light', 'navy', 'teal', 'green']).optional(),
      })
    )
    .max(24),
});

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

export function mergeSiteCms(partial: unknown): SiteCmsConfig {
  if (!isPlainObject(partial)) return DEFAULT_SITE_CMS;
  const p = partial as Partial<SiteCmsConfig>;
  return {
    festival: {
      ...DEFAULT_SITE_CMS.festival,
      ...(isPlainObject(p.festival) ? p.festival : {}),
    },
    header: { ...DEFAULT_SITE_CMS.header, ...(isPlainObject(p.header) ? p.header : {}) },
    announcement: {
      ...DEFAULT_SITE_CMS.announcement,
      ...(isPlainObject(p.announcement) ? p.announcement : {}),
    },
    footer: {
      ...DEFAULT_SITE_CMS.footer,
      ...(isPlainObject(p.footer) ? p.footer : {}),
      columnTitles: {
        ...DEFAULT_SITE_CMS.footer.columnTitles,
        ...(isPlainObject(p.footer) && isPlainObject(p.footer.columnTitles)
          ? p.footer.columnTitles
          : {}),
      },
    },
    contact: (() => {
      const mergedContact = {
        ...DEFAULT_SITE_CMS.contact,
        ...(isPlainObject(p.contact) ? p.contact : {}),
        socialLinks: {
          ...DEFAULT_SITE_CMS.contact.socialLinks,
          ...(isPlainObject(p.contact) && isPlainObject(p.contact.socialLinks)
            ? p.contact.socialLinks
            : {}),
        },
      };
      const removedDigits = new Set(['94711308486', '0711308486', '94767670510', '0767670510']);
      const cleaned = (mergedContact.engineeringPhones || []).filter(
        (ph) => !removedDigits.has(ph.display.replace(/\D/g, ''))
      );
      const hasNew = cleaned.some((ph) => ph.display.replace(/\D/g, '').endsWith('774026850'));
      if (!hasNew) {
        cleaned.push({ display: '+94 77 402 6850', href: 'tel:+94774026850', whatsapp: true });
      }
      return { ...mergedContact, engineeringPhones: cleaned };
    })(),
    features: {
      ...DEFAULT_SITE_CMS.features,
      ...(isPlainObject(p.features) ? p.features : {}),
      homeSections: {
        ...DEFAULT_SITE_CMS.features.homeSections,
        ...(isPlainObject(p.features) && isPlainObject(p.features.homeSections)
          ? p.features.homeSections
          : {}),
      },
    },
    pages: {
      home: {
        ...DEFAULT_SITE_CMS.pages.home,
        ...(isPlainObject(p.pages) && isPlainObject(p.pages.home) ? p.pages.home : {}),
      },
      about: {
        ...DEFAULT_SITE_CMS.pages.about,
        ...(isPlainObject(p.pages) && isPlainObject(p.pages.about) ? p.pages.about : {}),
      },
      engineering: {
        ...DEFAULT_SITE_CMS.pages.engineering,
        ...(isPlainObject(p.pages) && isPlainObject(p.pages.engineering)
          ? p.pages.engineering
          : {}),
      },
      travels: {
        ...DEFAULT_SITE_CMS.pages.travels,
        ...(isPlainObject(p.pages) && isPlainObject(p.pages.travels)
          ? p.pages.travels
          : {}),
      },
      vitanature: {
        ...DEFAULT_SITE_CMS.pages.vitanature,
        ...(isPlainObject(p.pages) && isPlainObject(p.pages.vitanature)
          ? p.pages.vitanature
          : {}),
      },
      contact: {
        ...DEFAULT_SITE_CMS.pages.contact,
        ...(isPlainObject(p.pages) && isPlainObject(p.pages.contact)
          ? p.pages.contact
          : {}),
      },
    },
    arthaAcademy: {
      ...DEFAULT_SITE_CMS.arthaAcademy,
      ...(isPlainObject(p.arthaAcademy) ? p.arthaAcademy : {}),
    },
    dgEngineering: {
      ...DEFAULT_SITE_CMS.dgEngineering,
      ...(isPlainObject(p.dgEngineering) ? p.dgEngineering : {}),
    },
    customBlocks: Array.isArray(p.customBlocks)
      ? p.customBlocks
      : DEFAULT_SITE_CMS.customBlocks,
  };
}
