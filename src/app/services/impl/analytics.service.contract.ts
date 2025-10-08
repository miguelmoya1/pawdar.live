import { InjectionToken } from '@angular/core';
import { AnalyticsServiceImpl } from './analytics.service';

export type AnalyticsParams = Record<string, unknown> | undefined;

export interface AnalyticsService {
  logEvent(eventName: string, params?: AnalyticsParams): void;
  setUserId(userId: string | null): void;

  // Domain helpers
  screenView(name: string, params?: AnalyticsParams): void;
  petCreated(petId: string): void;
  imageUploaded(path: string, bytes?: number): void;
  sightingCreated(petId: string): void;
  reportCreated(petId: string, reason?: string): void;
  reportLoginAbandoned(petId: string, source: 'detail' | 'list'): void;
  sightingLoginAbandoned(petId: string, source: 'detail' | 'list'): void;
  authLogin(method: string): void;
  authLogout(): void;
  languageChanged(code: string): void;

  // Errors
  error(
    feature: string,
    action: string,
    error: unknown,
    extras?: AnalyticsParams,
  ): void;
}

export const ANALYTICS_SERVICE = new InjectionToken<AnalyticsService>(
  'ANALYTICS_SERVICE',
  {
    providedIn: 'root',
    factory: () => new AnalyticsServiceImpl(),
  },
);
