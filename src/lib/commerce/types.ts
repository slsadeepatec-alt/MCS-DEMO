export type CouponDivision = 'all' | 'engineering' | 'travels' | 'vitanature';
export type CouponDiscountType = 'percent' | 'fixed';

export interface CouponCode {
  id: string;
  code: string;
  label: string;
  division: CouponDivision;
  discountType: CouponDiscountType;
  discountValue: number;
  currency: 'LKR' | 'USD';
  minAmount: number;
  active: boolean;
  expiryDate: string;
  usageNote: string;
}

export interface WelcomePopupConfig {
  enabled: boolean;
  badge: string;
  title: string;
  message: string;
  imageUrl: string;
  ctaLabel: string;
  ctaHref: string;
  delaySeconds: number;
  showOncePerSession: boolean;
  theme: 'ocean' | 'navy' | 'nature' | 'gold';
}

export interface TravelPlaceRate {
  destinationId: string;
  name: string;
  bestSeason: string;
  accessibilityNotes: string;
  baseAdultRateLkr: number;
  baseChildRateLkr: number;
  hotelPerNightStandardLkr: number;
  hotelPerNightComfortLkr: number;
  hotelPerNightLuxuryLkr: number;
  transportPerDayLkr: number;
  guidePerDayLkr: number;
  currency: 'LKR' | 'USD';
  usdExchangeRate: number;
}

export interface EditablePriceItem {
  id: string;
  division: 'engineering' | 'travels' | 'vitanature';
  name: string;
  category: string;
  unitLabel: string;
  priceLkr: number;
  badge?: string;
  description?: string;
  active: boolean;
}

export interface ProjectTimelineStep {
  phase: string;
  date: string;
  title: string;
  details: string;
}

export interface ProjectAttachment {
  label: string;
  url: string;
  type: 'pdf' | 'drawing' | 'video' | 'link';
}

export interface EditablePortfolioProject {
  id: string;
  title: string;
  category:
    | 'Plumbing'
    | 'HVAC'
    | 'Electrical'
    | 'Solar'
    | 'Civil Construction'
    | 'Fire Protection'
    | 'Steel Fabrication';
  location: string;
  client: string;
  completionYear: string;
  description: string;
  clientRequirements?: string;
  executionApproach?: string;
  performedBy?: string;
  duration?: string;
  plansSummary?: string;
  planImages?: string[];
  timeline?: ProjectTimelineStep[];
  attachments?: ProjectAttachment[];
  videoUrls?: string[];
  highlights: string[];
  images: string[];
  status: 'published' | 'draft';
  estimatedValueLkr?: number;
}

export interface QuotationLogEntry {
  id: string;
  createdAt: string;
  division: 'engineering' | 'travels' | 'vitanature' | 'group';
  channel: 'whatsapp_primary' | 'whatsapp_secondary' | 'email' | 'calculator' | 'web_form';
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  subject: string;
  summary: string;
  destination?: string;
  guests?: number;
  days?: number;
  couponCode?: string;
  originalAmountLkr?: number;
  discountAmountLkr?: number;
  finalAmountLkr?: number;
  status: 'new' | 'reviewed' | 'responded' | 'archived';
}

export interface DestinationTimelineOverride {
  era: string;
  date: string;
  title: string;
  description: string;
}

export interface DestinationGalleryOverride {
  src: string;
  caption: string;
  credit?: string;
}

export interface DestinationAdminOverride {
  bloggerUrl?: string;
  bestSeason?: string;
  accessibilityNotes?: string;
  timeline?: DestinationTimelineOverride[];
  gallery?: DestinationGalleryOverride[];
}

export interface CommerceConfig {
  popup: WelcomePopupConfig;
  coupons: CouponCode[];
  travelRates: TravelPlaceRate[];
  priceItems: EditablePriceItem[];
  portfolioProjects: EditablePortfolioProject[];
  quotationLogs: QuotationLogEntry[];
  destinationOverrides?: Record<string, DestinationAdminOverride>;
  updatedAt: string;
}
