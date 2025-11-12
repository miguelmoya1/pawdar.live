import { InjectionToken } from '@angular/core';
import { AnalyticsServiceImpl } from './analytics.service';

export type AnalyticsParams = Record<string, unknown> | undefined;

export interface AnalyticsService {
  logEvent(eventName: string, params?: AnalyticsParams): Promise<void>;
  setUserId(userId: string | null): Promise<void>;

  // Domain helpers
  screenView(name: string, params?: AnalyticsParams): Promise<void>;
  petCreated(petId: string): Promise<void>;
  imageUploaded(path: string, bytes?: number): Promise<void>;
  sightingCreated(petId: string): Promise<void>;
  reportCreated(petId: string, reason?: string): Promise<void>;
  reportLoginAbandoned(petId: string, source: 'detail' | 'list'): Promise<void>;
  sightingLoginAbandoned(petId: string, source: 'detail' | 'list'): Promise<void>;
  authLogin(method: string): Promise<void>;
  authLogout(): Promise<void>;
  languageChanged(code: string): Promise<void>;

  // Errors
  error(feature: string, action: string, error: unknown, extras?: AnalyticsParams): Promise<void>;
}

export const ANALYTICS_SERVICE = new InjectionToken<AnalyticsService>('ANALYTICS_SERVICE', {
  providedIn: 'root',
  factory: () => new AnalyticsServiceImpl(),
});
