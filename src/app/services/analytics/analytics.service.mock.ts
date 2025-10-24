import { AnalyticsService } from './analytics.service.contract';

export const ANALYTICS_SERVICE_MOCK: AnalyticsService = {
  logEvent: () => Promise.resolve(),
  setUserId: () => Promise.resolve(),

  screenView: () => Promise.resolve(),
  petCreated: () => Promise.resolve(),
  imageUploaded: () => Promise.resolve(),
  sightingCreated: () => Promise.resolve(),
  reportCreated: () => Promise.resolve(),
  reportLoginAbandoned: () => Promise.resolve(),
  sightingLoginAbandoned: () => Promise.resolve(),
  authLogin: () => Promise.resolve(),
  authLogout: () => Promise.resolve(),
  languageChanged: () => Promise.resolve(),

  error: () => Promise.resolve(),
};
