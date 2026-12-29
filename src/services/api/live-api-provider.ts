import { IDataProvider } from '../data-provider-types';

function disabledError(): never {
  throw new Error(
    'LiveApiProvider is strictly disabled in Frontend Preview Mode (NEXT_PUBLIC_APP_MODE=preview). Use the main full-stack project for Phase 4/6 live backend integration.'
  );
}

/**
 * Live API Provider interface stub.
 * Kept inactive in Preview Mode so preview builds never call production endpoints.
 */
export const LiveApiProvider: IDataProvider = {
  mode: 'live',
  getEngineeringServices: async () => disabledError(),
  getEngineeringProjects: async () => disabledError(),
  getTravelServices: async () => disabledError(),
  getDestinations: async () => disabledError(),
  getTravelPackages: async () => disabledError(),
  getVitaNatureCategories: async () => disabledError(),
  getVitaNatureProducts: async () => disabledError(),
  submitContactEnquiry: async () => disabledError(),
  submitTravelEnquiry: async () => disabledError(),
  submitProductEnquiry: async () => disabledError(),
  getDashboardStatistics: async () => disabledError(),
  getSampleEnquiries: async () => disabledError(),
  updateEnquiryStatus: async () => disabledError(),
  demoLogin: async () => disabledError(),
};
