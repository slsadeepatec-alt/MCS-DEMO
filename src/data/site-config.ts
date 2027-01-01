export type SupportedLocale = 'en';

export interface PhoneEntry {
  display: string;
  href: string;
  whatsapp?: boolean;
}

export const SITE_CONFIG = {
  locale: 'en' as SupportedLocale,
  futureLocalesNote: 'Architecture prepared for future Sinhala (si) localisation.',
  group: {
    name: 'MCS GROUP',
    legalLabel: 'MCS Group – Sri Lanka',
    tagline: 'Building the Future. Discovering the World.',
    description:
      'A diversified Sri Lankan business organisation uniting MCS Engineering (MEP & civil construction), D&G Engineering (specialist HVAC solutions), MCS Ceylon Travels (Sri Lankan & senior tourism), MCS VitaNature (proposed natural food & wellness products), and Artha Academy (education & technical training).',
    whatsappNumber: '+94762754503',
    whatsappDisplay: '076 275 4503',
    secondaryWhatsappNumber: '+94774026850',
    secondaryWhatsappDisplay: '+94 77 402 6850',
    paymentMethods: 'Bank, cash, card.',
    warrantyNote: 'Warranties and food safety standards apply.',
    email: 'mcs.imv.engineering@gmail.com',
    address: 'No 108/B, Colombo Road, Polgahawela, Sri Lanka.',
    country: 'Sri Lanka',
  },
  engineering: {
    name: 'MCS Engineering',
    tagline: 'Building Design, Construction, All The MEP Work and Maintenance Services',
    logoPath: '/images/brand/mcs-engineering-logo.jpg',
    address: 'No 108/B, Colombo Road, Polgahawela, Sri Lanka.',
    phones: [
      { display: '076 275 4503', href: 'tel:+94762754503', whatsapp: true },
      { display: '+94 77 402 6850', href: 'tel:+94774026850', whatsapp: true },
    ] as PhoneEntry[],
    primaryEmail: 'mcs.imv.engineering@gmail.com',
    alternateEmailFromProfile: 'mcsengineering@gmail.com',
    emailConfirmationNote:
      'Company profile page 2 lists mcsengineering@gmail.com while page 11 lists mcs.imv.engineering@gmail.com. Configurable in central config / admin settings pending owner confirmation.',
    website: 'www.mcsengineering.lk',
    websiteUrl: 'https://www.mcsengineering.lk',
    mapEmbedQuery: 'No+108/B,+Colombo+Road,+Polgahawela,+Sri+Lanka',
    openingHoursNote: 'Kindly contact us for opening hours and site visits.',
  },
  travels: {
    name: 'MCS Ceylon Travels',
    parentLabel: 'A Member of MCS Group',
    tagline: 'Explore Sri Lanka. Experience the World.',
    phones: [
      { display: '076 275 4503', href: 'tel:+94762754503', whatsapp: true },
      { display: '+94 77 402 6850', href: 'tel:+94774026850', whatsapp: true },
    ] as PhoneEntry[],
    email: 'mcschamith@gmail.com',
    websiteStatus: 'Domain to be confirmed',
    proposedDomainNote: 'www.mcsceylontravels.lk (domain to be confirmed)',
  },
  dgEngineering: {
    name: 'D&G Engineering',
    parentLabel: 'A Member of MCS Group',
    tagline: 'ENGINEERING COMFORT. DELIVERING QUALITY.',
    specialty: 'HVAC DESIGN | INSTALLATION | TESTING & COMMISSIONING',
    address: '108/B, Colombo Road, Polgahawela, Sri Lanka.',
    whatsappNumber: '+94762754503',
    whatsappDisplay: '076 275 4503',
    email: 'mcs.imv.engineering@gmail.com',
  },
  arthaAcademy: {
    name: 'Artha Academy',
    parentLabel: 'An Education & Technical Training Initiative of MCS Group of Companies',
    tagline: 'Empowering Knowledge. Building Skills. Creating Futures.',
    logoPath: '/images/brand/artha-academy-logo.jpg',
    phoneDisplay: '076 767 0510',
    phoneHref: 'tel:+94767670510',
    whatsappNumber: '+94767670510',
    whatsappDisplay: '076 767 0510',
  },
  /**
   * Official social media URLs — leave empty until confirmed by MCS Group management.
   * Unconfigured profiles are automatically omitted from public display.
   */
  socialLinks: {
    facebook: '' as string,
    instagram: '' as string,
    youtube: '' as string,
    linkedin: '' as string,
    tiktok: '' as string,
  },
} as const;

export function getWhatsAppUrl(message: string, phoneNumber?: string): string {
  const digits = (phoneNumber || SITE_CONFIG.group.whatsappNumber).replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getSecondaryWhatsAppUrl(message: string): string {
  return getWhatsAppUrl(message, SITE_CONFIG.group.secondaryWhatsappNumber);
}

export function getMailtoUrl(email: string, subject: string, body: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const WHATSAPP_MESSAGES = {
  general: 'Hello MCS Group, I would like to make an enquiry.',
  engineering: 'Hello MCS Engineering, I would like to enquire about your engineering services.',
  engineeringQuote: 'Hello MCS Engineering, I would like to request a quotation for a project.',
  travels: 'Hello MCS Ceylon Travels, I would like to enquire about your travel services.',
  seniorTourism:
    'Hello MCS Ceylon Travels, I would like to enquire about Senior Citizen Tourism packages.',
  vitanature:
    'Hello MCS Group / MCS VitaNature, I would like to enquire about your natural food & wellness division.',
  dgEngineering:
    'Hello D&G Engineering, I would like to enquire about your HVAC design, installation, testing & commissioning services.',
  arthaAcademy:
    'Hello Artha Academy, I would like to enquire about Mathematics classes or Technical Certificate courses.',
} as const;
