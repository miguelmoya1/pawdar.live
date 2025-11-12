import { Injectable } from '@angular/core';
// import { Analytics, isSupported, logEvent, setUserId } from '@angular/fire/analytics';
import type { AnalyticsParams, AnalyticsService } from './analytics.service.contract';

// TODO: Re-enable when Firebase Analytics supports Angular 21
@Injectable()
export class AnalyticsServiceImpl implements AnalyticsService {
  // readonly #analytics = inject(Analytics, { optional: true });
  #enabled: boolean | null = null;

  public async logEvent(_eventName: string, _params?: AnalyticsParams) {
    // if (!(await this.supported()) || !this.#analytics) return;
    try {
      // logEvent(this.#analytics, eventName, params);
    } catch {
      // Ignore errors logging analytics
    }
  }

  public async setUserId(_userId: string | null) {
    // if (!(await this.supported()) || !this.#analytics) return;
    try {
      // setUserId(this.#analytics, userId ?? null);
    } catch {
      // Ignore errors setting user ID
    }
  }

  public async screenView(name: string, params?: AnalyticsParams) {
    this.logEvent('screen_view', { screen_name: name, ...params });
  }

  public async petCreated(petId: string) {
    this.logEvent('pet_created', { pet_id: petId });
  }

  public async imageUploaded(path: string, bytes?: number) {
    this.logEvent('image_uploaded', { path, bytes });
  }

  public async sightingCreated(petId: string) {
    this.logEvent('sighting_created', { pet_id: petId });
  }

  public async reportCreated(petId: string, reason?: string) {
    this.logEvent('report_created', { pet_id: petId, reason });
  }

  public async reportLoginAbandoned(petId: string, source: 'detail' | 'list') {
    this.logEvent('report_login_abandoned', { pet_id: petId, source });
  }

  public async sightingLoginAbandoned(petId: string, source: 'detail' | 'list') {
    this.logEvent('sighting_login_abandoned', { pet_id: petId, source });
  }

  public async authLogin(method: string) {
    this.logEvent('login', { method });
  }

  public async authLogout() {
    this.logEvent('logout');
  }

  public async languageChanged(code: string) {
    this.logEvent('language_changed', { code });
  }

  public async error(feature: string, action: string, error: unknown, extras?: AnalyticsParams) {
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
        // this.#enabled = this.#analytics != null && (await isSupported());
      } catch {
        this.#enabled = false;
      }
    }

    console.log('Analytics supported:', this.#enabled);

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
