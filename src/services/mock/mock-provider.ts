import engineeringServicesJson from '@/data/mock/engineering-services.json';
import engineeringProjectsJson from '@/data/mock/engineering-projects.json';
import travelServicesJson from '@/data/mock/travel-services.json';
import destinationsJson from '@/data/mock/destinations.json';
import travelPackagesJson from '@/data/mock/travel-packages.json';
import dashboardStatisticsJson from '@/data/mock/dashboard-statistics.json';
import sampleEnquiriesJson from '@/data/mock/sample-enquiries.json';
import vitanatureCategoriesJson from '@/data/mock/vitanature-categories.json';
import vitanatureProductsJson from '@/data/mock/vitanature-products.json';
import vitanatureEnquiriesJson from '@/data/mock/vitanature-enquiries.json';
import {
  AdminUser,
  ApiResponse,
  ContactEnquiry,
  ContactEnquiryPayload,
  DashboardStatistics,
  Destination,
  EngineeringProject,
  EngineeringService,
  ProductEnquiry,
  ProductEnquiryPayload,
  TravelEnquiry,
  TravelEnquiryPayload,
  TravelPackage,
  TravelService,
  VitaNatureCategory,
  VitaNatureProduct,
} from '@/types';
import { IDataProvider } from '../data-provider-types';

const DEMO_CONTACT_STORAGE_KEY = 'mcs_preview_demo_contact_enquiries';
const DEMO_TRAVEL_STORAGE_KEY = 'mcs_preview_demo_travel_enquiries';
const DEMO_PRODUCT_STORAGE_KEY = 'mcs_preview_demo_product_enquiries';

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function getStoredDemoContactEnquiries(): ContactEnquiry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(DEMO_CONTACT_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ContactEnquiry[]) : [];
  } catch {
    return [];
  }
}

export function getStoredDemoTravelEnquiries(): TravelEnquiry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(DEMO_TRAVEL_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as TravelEnquiry[]) : [];
  } catch {
    return [];
  }
}

export function getStoredDemoProductEnquiries(): ProductEnquiry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(DEMO_PRODUCT_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ProductEnquiry[]) : [];
  } catch {
    return [];
  }
}

export function clearStoredDemoEnquiries(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(DEMO_CONTACT_STORAGE_KEY);
  window.localStorage.removeItem(DEMO_TRAVEL_STORAGE_KEY);
  window.localStorage.removeItem(DEMO_PRODUCT_STORAGE_KEY);
}

export const MockDataProvider: IDataProvider = {
  mode: 'preview',

  async getEngineeringServices(): Promise<EngineeringService[]> {
    return engineeringServicesJson as EngineeringService[];
  },

  async getEngineeringProjects(): Promise<EngineeringProject[]> {
    return engineeringProjectsJson as EngineeringProject[];
  },

  async getTravelServices(): Promise<TravelService[]> {
    return travelServicesJson as TravelService[];
  },

  async getDestinations(): Promise<Destination[]> {
    return destinationsJson as Destination[];
  },

  async getTravelPackages(): Promise<TravelPackage[]> {
    return travelPackagesJson as TravelPackage[];
  },

  async getVitaNatureCategories(): Promise<VitaNatureCategory[]> {
    return vitanatureCategoriesJson as VitaNatureCategory[];
  },

  async getVitaNatureProducts(categorySlug?: string): Promise<VitaNatureProduct[]> {
    const all = vitanatureProductsJson as VitaNatureProduct[];
    if (!categorySlug) return all;
    return all.filter((item) => item.categorySlug === categorySlug);
  },

  async submitContactEnquiry(
    payload: ContactEnquiryPayload
  ): Promise<ApiResponse<ContactEnquiry>> {
    await delay(400);
    const record: ContactEnquiry = {
      id: `demo-contact-${Date.now()}`,
      fullName: payload.fullName.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      businessDivision: payload.businessDivision,
      subject: payload.subject.trim(),
      message: payload.message.trim(),
      status: 'new',
      createdAt: new Date().toISOString(),
      isDemoRecord: true,
    };

    if (typeof window !== 'undefined') {
      const existing = getStoredDemoContactEnquiries();
      window.localStorage.setItem(
        DEMO_CONTACT_STORAGE_KEY,
        JSON.stringify([record, ...existing].slice(0, 15))
      );
    }

    return {
      ok: true,
      demoMode: true,
      data: record,
      message:
        'DEMO MODE: This is a test submission. Your enquiry has not been sent to MCS Group.',
    };
  },

  async submitTravelEnquiry(
    payload: TravelEnquiryPayload
  ): Promise<ApiResponse<TravelEnquiry>> {
    await delay(400);
    const record: TravelEnquiry = {
      id: `demo-travel-${Date.now()}`,
      fullName: payload.fullName.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      travelCategory: payload.travelCategory,
      preferredDestination: payload.preferredDestination.trim(),
      preferredTravelDate: payload.preferredTravelDate,
      numberOfTravellers: payload.numberOfTravellers,
      specialRequests: payload.specialRequests.trim(),
      message: payload.message.trim(),
      status: 'new',
      createdAt: new Date().toISOString(),
      isDemoRecord: true,
    };

    if (typeof window !== 'undefined') {
      const existing = getStoredDemoTravelEnquiries();
      window.localStorage.setItem(
        DEMO_TRAVEL_STORAGE_KEY,
        JSON.stringify([record, ...existing].slice(0, 15))
      );
    }

    return {
      ok: true,
      demoMode: true,
      data: record,
      message:
        'DEMO MODE: This is a test submission. Your enquiry has not been sent to MCS Group.',
    };
  },

  async submitProductEnquiry(
    payload: ProductEnquiryPayload
  ): Promise<ApiResponse<ProductEnquiry>> {
    await delay(400);
    const record: ProductEnquiry = {
      id: `demo-vita-${Date.now()}`,
      fullName: payload.fullName.trim(),
      companyName: payload.companyName?.trim() ?? '',
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      country: payload.country.trim(),
      marketType: payload.marketType,
      productCategory: payload.productCategory,
      productName: payload.productName.trim(),
      estimatedQuantity: payload.estimatedQuantity?.trim() ?? '',
      enquiryType: payload.enquiryType,
      message: payload.message.trim(),
      status: 'new',
      createdAt: new Date().toISOString(),
      isDemoRecord: true,
    };

    if (typeof window !== 'undefined') {
      const existing = getStoredDemoProductEnquiries();
      window.localStorage.setItem(
        DEMO_PRODUCT_STORAGE_KEY,
        JSON.stringify([record, ...existing].slice(0, 15))
      );
    }

    return {
      ok: true,
      demoMode: true,
      data: record,
      message:
        'DEMO MODE: This is a test submission. Your VitaNature product enquiry has not been sent to MCS Group.',
    };
  },

  async getDashboardStatistics(): Promise<DashboardStatistics> {
    return dashboardStatisticsJson as DashboardStatistics;
  },

  async getSampleEnquiries(): Promise<{
    contactEnquiries: ContactEnquiry[];
    travelEnquiries: TravelEnquiry[];
    productEnquiries: ProductEnquiry[];
  }> {
    const sample = sampleEnquiriesJson as {
      contactEnquiries: ContactEnquiry[];
      travelEnquiries: TravelEnquiry[];
    };
    return {
      contactEnquiries: [
        ...getStoredDemoContactEnquiries(),
        ...sample.contactEnquiries,
      ],
      travelEnquiries: [
        ...getStoredDemoTravelEnquiries(),
        ...sample.travelEnquiries,
      ],
      productEnquiries: [
        ...getStoredDemoProductEnquiries(),
        ...(vitanatureEnquiriesJson as ProductEnquiry[]),
      ],
    };
  },

  async updateEnquiryStatus(): Promise<ApiResponse<null>> {
    await delay(200);
    return {
      ok: true,
      demoMode: true,
      message: 'DEMO MODE: Status updated locally for UI testing only.',
    };
  },

  async demoLogin(email: string, password: string): Promise<ApiResponse<AdminUser>> {
    await delay(300);
    if (!email.includes('@') || password.length < 4) {
      return {
        ok: false,
        demoMode: true,
        code: 'DEMO_VALIDATION',
        message:
          'Enter any valid email format and at least 4 characters to open the Demo Admin Preview.',
      };
    }
    return {
      ok: true,
      demoMode: true,
      data: {
        id: 'demo-reviewer-1',
        email: email.trim(),
        displayName: 'Preview Tester',
        role: 'demo_reviewer',
        isDemoSession: true,
      },
      message:
        'DEMO MODE: Simulated preview session opened. No real authentication or database is connected.',
    };
  },
};
