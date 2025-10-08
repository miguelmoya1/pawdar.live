import { inject, Injectable } from '@angular/core';
import {
  logEvent as afLogEvent,
  setUserId as afSetUserId,
  Analytics,
  isSupported,
} from '@angular/fire/analytics';
import type { AnalyticsParams, AnalyticsService } from './analytics.service.contract';

@Injectable({ providedIn: 'root' })
export class AnalyticsServiceImpl implements AnalyticsService {
  readonly #analytics = inject(Analytics, { optional: true });
  #enabled: boolean | null = null;

  public logEvent(eventName: string, params?: AnalyticsParams) {
    // Fire and forget; don't block UI on analytics
    void (async () => {
      if (!(await this.supported()) || !this.#analytics) return;
      try {
        afLogEvent(this.#analytics, eventName as any, params as any);
      } catch {}
    })();
  }

  public setUserId(userId: string | null) {
    void (async () => {
      if (!(await this.supported()) || !this.#analytics) return;
      try {
        afSetUserId(this.#analytics, userId ?? null);
      } catch {}
    })();
  }

  public screenView(name: string, params?: AnalyticsParams) {
    this.logEvent('screen_view', { screen_name: name, ...params });
  }

  public petCreated(petId: string) {
    this.logEvent('pet_created', { pet_id: petId });
  }

  public imageUploaded(path: string, bytes?: number) {
    this.logEvent('image_uploaded', { path, bytes });
  }

  public sightingCreated(petId: string) {
    this.logEvent('sighting_created', { pet_id: petId });
  }

  public reportCreated(petId: string, reason?: string) {
    this.logEvent('report_created', { pet_id: petId, reason });
  }

  public reportLoginAbandoned(petId: string, source: 'detail' | 'list') {
    this.logEvent('report_login_abandoned', { pet_id: petId, source });
  }

  public sightingLoginAbandoned(petId: string, source: 'detail' | 'list') {
    this.logEvent('sighting_login_abandoned', { pet_id: petId, source });
  }

  public authLogin(method: string) {
    this.logEvent('login', { method });
  }

  public authLogout() {
    this.logEvent('logout');
  }

  public languageChanged(code: string) {
    this.logEvent('language_changed', { code });
  }

  public error(feature: string, action: string, error: unknown, extras?: AnalyticsParams) {
    // Avoid sending PII. Reduce error to safe fields.
    const safe = normalizeError(error);
    this.logEvent('app_error', {
      feature,
      action,
      name: safe.name,
      message: safe.message,
      code: safe.code,
      ...extras,
    });
  }

  private async supported() {
    if (this.#enabled === null) {
      try {
        this.#enabled = this.#analytics != null && (await isSupported());
      } catch {
        this.#enabled = false;
      }
    }
    return this.#enabled;
  }
}

function normalizeError(err: unknown): {
  name?: string;
  message?: string;
  code?: string;
} {
  if (!err) return {};
  if (typeof err === 'string') return { message: err };
  if (err instanceof Error) return { name: err.name, message: err.message };
  try {
    const anyErr = err as any;
    return { name: anyErr?.name, message: anyErr?.message, code: anyErr?.code };
  } catch {
    return {};
  }
}
