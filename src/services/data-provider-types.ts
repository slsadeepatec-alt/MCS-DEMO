import {
  AdminUser,
  ApiResponse,
  ContactEnquiry,
  ContactEnquiryPayload,
  DashboardStatistics,
  Destination,
  EngineeringProject,
  EngineeringService,
  EnquiryStatus,
  ProductEnquiry,
  ProductEnquiryPayload,
  TravelEnquiry,
  TravelEnquiryPayload,
  TravelPackage,
  TravelService,
  VitaNatureCategory,
  VitaNatureProduct,
} from '@/types';

/**
 * Common Data Provider contract shared by both Preview Mock Provider
 * and the planned Phase 4/6 Live Backend API Provider.
 */
export interface IDataProvider {
  readonly mode: 'preview' | 'live';
  getEngineeringServices(): Promise<EngineeringService[]>;
  getEngineeringProjects(): Promise<EngineeringProject[]>;
  getTravelServices(): Promise<TravelService[]>;
  getDestinations(): Promise<Destination[]>;
  getTravelPackages(): Promise<TravelPackage[]>;
  getVitaNatureCategories(): Promise<VitaNatureCategory[]>;
  getVitaNatureProducts(categorySlug?: string): Promise<VitaNatureProduct[]>;
  submitContactEnquiry(
    payload: ContactEnquiryPayload
  ): Promise<ApiResponse<ContactEnquiry>>;
  submitTravelEnquiry(
    payload: TravelEnquiryPayload
  ): Promise<ApiResponse<TravelEnquiry>>;
  submitProductEnquiry(
    payload: ProductEnquiryPayload
  ): Promise<ApiResponse<ProductEnquiry>>;
  getDashboardStatistics(): Promise<DashboardStatistics>;
  getSampleEnquiries(): Promise<{
    contactEnquiries: ContactEnquiry[];
    travelEnquiries: TravelEnquiry[];
    productEnquiries: ProductEnquiry[];
  }>;
  updateEnquiryStatus(
    id: string,
    kind: 'contact' | 'travel' | 'vitanature',
    status: EnquiryStatus
  ): Promise<ApiResponse<null>>;
  demoLogin(email: string, password: string): Promise<ApiResponse<AdminUser>>;
}
