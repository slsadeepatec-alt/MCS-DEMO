import { IDataProvider } from './data-provider-types';
import { MockDataProvider } from './mock/mock-provider';
import { LiveApiProvider } from './api/live-api-provider';

const APP_MODE = process.env.NEXT_PUBLIC_APP_MODE ?? 'preview';

/**
 * Central data access provider.
 * Preview builds always enforce MockDataProvider and block live production APIs.
 */
export function getDataProvider(): IDataProvider {
  if (APP_MODE === 'preview') {
    return MockDataProvider;
  }
  // Safety guard: even if misconfigured in this preview codebase, refuse live calls unless explicitly enabled outside preview
  if (APP_MODE === 'live') {
    return LiveApiProvider;
  }
  return MockDataProvider;
}

export const dataProvider = getDataProvider();
export const IS_PREVIEW_MODE = APP_MODE !== 'live';
