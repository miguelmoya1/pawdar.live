import { AnalyticsService } from './analytics.service.contract';

export const ANALYTICS_SERVICE_MOCK: AnalyticsService = {
  logEvent: () => {},
  setUserId: () => {},

  screenView: () => {},
  petCreated: () => {},
  imageUploaded: () => {},
  sightingCreated: () => {},
  reportCreated: () => {},
  reportLoginAbandoned: () => {},
  sightingLoginAbandoned: () => {},
  authLogin: () => {},
  authLogout: () => {},
  languageChanged: () => {},

  error: () => {},
};
