export type BusinessDivision = 'group' | 'engineering' | 'travels' | 'vitanature';

export type VitaNatureBusinessStatus = 'proposed' | 'under_development' | 'active';

export type VitaNatureRegulatoryCategory =
  | 'ordinary_food'
  | 'food_ingredient'
  | 'food_supplement'
  | 'herbal_wellness'
  | 'medicinal_regulated';

export type VitaNatureApprovalStatus =
  | 'pending_review'
  | 'approved'
  | 'restricted'
  | 'rejected';

export type VitaNaturePublicationStatus =
  | 'draft'
  | 'pending_review'
  | 'approved'
  | 'published'
  | 'unpublished'
  | 'archived';

export interface VitaNatureCategory {
  id: string;
  name: string;
  slug: string;
  shortTitle: string;
  description: string;
  potentialUses?: string[];
  image: string;
  imageAlt: string;
  regulatoryNote: string;
  sampleItems: string[];
}

export interface VitaNatureProduct {
  id: string;
  name: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
  shortDescription: string;
  description: string;
  ingredients: string | null;
  productForm: string;
  netWeight: string | null;
  packagingDetails: string | null;
  variants: string[];
  storageInformation: string | null;
  nutritionalInformation: string | null;
  batchTraceability: string | null;
  image: string;
  imageAlt: string;
  gallery: string[];
  priceLkr?: number | null;
  currency?: string;
  marketAvailability: 'pending_confirmation' | 'domestic' | 'export' | 'both';
  publicationStatus: VitaNaturePublicationStatus;
  regulatoryCategory: VitaNatureRegulatoryCategory;
  approvalStatus: VitaNatureApprovalStatus;
  isDemoRecord?: boolean;
}

export interface ProductEnquiryPayload {
  fullName: string;
  companyName?: string;
  email: string;
  phone: string;
  country: string;
  marketType: 'domestic' | 'export' | 'both';
  productCategory: string;
  productName: string;
  estimatedQuantity?: string;
  enquiryType:
    | 'retail'
    | 'wholesale'
    | 'distribution'
    | 'export'
    | 'private_label'
    | 'product_info'
    | 'partnership'
    | 'other';
  message: string;
  privacyConsent: boolean;
  honeypot?: string;
  idempotencyKey?: string;
}

export interface ProductEnquiry
  extends Omit<ProductEnquiryPayload, 'privacyConsent' | 'honeypot' | 'idempotencyKey'> {
  id: string;
  status: EnquiryStatus;
  createdAt: string;
  isDemoRecord?: boolean;
}

export type ProductEnquiryRecord = ProductEnquiry;

export type EngineeringCategory =
  | 'Plumbing'
  | 'HVAC'
  | 'Electrical'
  | 'Solar'
  | 'Civil Construction'
  | 'Fire Protection'
  | 'Steel Fabrication'
  | 'Retail Items';

export interface EngineeringService {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: EngineeringCategory;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  scopeItems: string[];
  deliverables?: string[];
  isRetail?: boolean;
}

export interface RetailProductCategory {
  id: string;
  name: string;
  pdfOriginalLabel: string;
  description: string;
  needsConfirmation: boolean;
  confirmationNote?: string;
}

export interface EngineeringProject {
  id: string;
  title: string;
  category: Exclude<EngineeringCategory, 'Retail Items'>;
  location: string;
  description: string;
  images: string[];
  status: 'published' | 'draft';
  createdAt: string;
  isDemoRecord?: boolean;
}

export type DestinationCategory =
  | 'Ancient Cities & Heritage'
  | 'Religious Destinations'
  | 'Hill Country'
  | 'Wildlife & Jungle'
  | 'Beach Destinations'
  | 'Village Experiences';

export interface Destination {
  id: string;
  slug: string;
  name: string;
  category: DestinationCategory;
  region: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  bestFor: string[];
  seniorFriendlyNotes: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface TravelService {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  features: string[];
  image: string;
  imageAlt: string;
  featuredForSeniors?: boolean;
}

export interface TravelPackage {
  id: string;
  slug: string;
  packageName: string;
  category: string;
  route: string;
  destinations: string[];
  overview: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  duration: string | null;
  price: string | null;
  status: 'suggested' | 'published' | 'draft';
  seniorFriendly: boolean;
}

export type EnquiryStatus = 'new' | 'in_review' | 'responded' | 'archived';

export interface ContactEnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  businessDivision: BusinessDivision;
  subject: string;
  message: string;
  privacyConsent: boolean;
  honeypot?: string;
}

export interface TravelEnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  travelCategory: string;
  preferredDestination: string;
  preferredTravelDate: string;
  numberOfTravellers: number;
  specialRequests: string;
  message: string;
  privacyConsent: boolean;
  honeypot?: string;
}

export interface ContactEnquiry extends Omit<ContactEnquiryPayload, 'privacyConsent' | 'honeypot'> {
  id: string;
  status: EnquiryStatus;
  createdAt: string;
  isDemoRecord?: boolean;
}

export type EnquiryRecord = ContactEnquiry;

export interface TravelEnquiry extends Omit<TravelEnquiryPayload, 'privacyConsent' | 'honeypot'> {
  id: string;
  status: EnquiryStatus;
  createdAt: string;
  isDemoRecord?: boolean;
}

export type TravelEnquiryRecord = TravelEnquiry;

export interface AdminUser {
  id: string;
  email: string;
  displayName: string;
  role: 'demo_reviewer' | 'admin' | 'editor';
  isDemoSession: boolean;
}

export interface DashboardStatistics {
  isDemoData: boolean;
  label: string;
  totalEnquiries: number;
  engineeringEnquiries: number;
  travelEnquiries: number;
  publishedServices: number;
  publishedProjects: number;
  publishedPackages: number;
  suggestedItineraries: number;
}

export interface ApiResponse<T> {
  ok: boolean;
  data?: T;
  code?: string;
  message: string;
  errors?: Record<string, string>;
  demoMode?: boolean;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
