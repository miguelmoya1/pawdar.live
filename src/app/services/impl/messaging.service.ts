import { effect, inject, Injectable, signal } from '@angular/core';
import { executeMutation, executeQuery } from '@angular/fire/data-connect';
import { getMessaging, getToken, onMessage } from '@angular/fire/messaging';
import { getCurrentUserRef, updateUserFcmTokensRef } from '@dataconnect/generated';
import { AUTH_SERVICE } from '../../features/auth';
import type {
  MessagingPermissionState,
  MessagingService,
  MessagingState,
} from './messaging.service.contract';

const FCM_TOKEN_KEY = 'msg_fcm_token';
const SOFT_PROMPT_ACCEPTED_KEY = 'msg_soft_prompt_accepted';
const SOFT_PROMPT_DISMISSED_KEY = 'msg_soft_prompt_dismissed';
const VAPID_KEY = undefined as string | undefined;

@Injectable({ providedIn: 'root' })
export class MessagingServiceImpl implements MessagingService {
  readonly #auth = inject(AUTH_SERVICE);
  readonly #state = signal<MessagingState>(this.#initial());

  readonly state = this.#state.asReadonly();

  constructor() {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        const messaging = getMessaging();
        onMessage(messaging, (payload) => {
          // Show a native notification if possible; rely on payload.notification when provided
          try {
            const permission = Notification.permission;
            if (permission === 'granted') {
              const title = payload.notification?.title ?? 'Pawdar';
              const body = payload.notification?.body ?? undefined;
              const icon = payload.notification?.icon ?? '/imgs/pawdar.webp';
              const data = payload.data ?? undefined;
              const n = new Notification(title, { body, icon, data });
              // Optional: focus tab on click
              n.onclick = () => {
                window?.focus?.();
                n.close();
              };
            }
          } catch {}
        });
      } catch {}
    }
    const existing = this.#getLocalToken();
    if (existing) this.#patch({ hasToken: true });
    // If user had previously accepted soft prompt but permission still default (user ignored native?),
    // we can attempt to request again only when app triggers explicit flow, not automatically here.

    // React to auth user changes: if user logs out, ensure we disable locally (best-effort cleanup)
    effect(() => {
      const hasUser = this.#auth.userResource.hasValue() && !!this.#auth.userResource.value();
      if (!hasUser) {
        // Unified cleanup path
        this.disable().catch(() => void 0);
      }
    });
  }

  async requestPermissionAndRegister() {
    if (!this.#ensureUser()) return false;
    const perm = await this.#ensurePermission();
    if (perm !== 'granted') return false;
    return this.registerToken();
  }

  async registerToken() {
    if (!this.#ensureUser()) return false;
    if (this.#state().permission !== 'granted') return false;
    try {
      const messaging = getMessaging();
      // Ensure the dedicated messaging SW is registered (must not redirect)
      const swReg = await this.#ensureServiceWorkerReady();

      const token = await this.#getTokenWithRetry(messaging, swReg);
      if (!token) {
        this.#patch({ hasToken: false });
        return false;
      }
      this.#storeLocalToken(token);
      await this.#saveTokenToUser(token);
      this.#patch({ hasToken: true, error: undefined });
      return true;
    } catch (e) {
      this.#patch({ hasToken: false, error: (e as Error).message });
      return false;
    }
  }

  async #ensureServiceWorkerReady() {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return undefined;
    try {
      // If already controlling the page, use ready directly
      if (navigator.serviceWorker.controller) {
        return await navigator.serviceWorker.ready;
      }
      // Register (idempotent if already registered with same script+scope)
      await navigator.serviceWorker.register('/firebase-messaging-sw.js');
      return await navigator.serviceWorker.ready;
    } catch (err) {
      console.error('[MessagingService] SW ready/registration failed', err);
      return undefined;
    }
  }

  async #getTokenWithRetry(
    messaging: ReturnType<typeof getMessaging>,
    swReg?: ServiceWorkerRegistration,
  ) {
    const baseOpts = VAPID_KEY ? { vapidKey: VAPID_KEY } : {};
    const attempt = (reg?: ServiceWorkerRegistration) =>
      getToken(messaging, { ...baseOpts, serviceWorkerRegistration: reg });
    try {
      return await attempt(swReg);
    } catch (err) {
      const msg = (err as Error)?.message || '';
      if (/no active service worker/i.test(msg) || /failed to (register|update)/i.test(msg)) {
        try {
          const ready = await navigator.serviceWorker.ready;
          return await attempt(ready);
        } catch (e2) {
          console.error('[MessagingService] Retry after SW activation failed', e2);
          throw e2;
        }
      }
      throw err;
    }
  }

  async disable(): Promise<void> {
    // Try remote cleanup only if we still have a user
    const hasUser = this.#ensureUser();
    const token = this.#getLocalToken();
    if (hasUser && token) {
      try {
        await this.#removeTokenFromUser(token);
      } catch {}
    }
    if (token) this.#clearLocalToken();
    this.#patch({ hasToken: false });
  }

  // --- Soft prompt API ---
  shouldShowSoftPrompt(): boolean {
    if (typeof Notification === 'undefined') return false;
    if (Notification.permission !== 'default') return false;
    if (typeof localStorage === 'undefined') return false;
    if (localStorage.getItem(SOFT_PROMPT_ACCEPTED_KEY)) return false;
    if (localStorage.getItem(SOFT_PROMPT_DISMISSED_KEY)) return false;
    return true;
  }

  async markSoftPromptAccepted(): Promise<boolean> {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SOFT_PROMPT_ACCEPTED_KEY, '1');
    }
    // When user accepts our soft prompt, we immediately go to native permission + register
    return this.requestPermissionAndRegister();
  }

  markSoftPromptDismissed(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SOFT_PROMPT_DISMISSED_KEY, '1');
    }
  }

  async #ensurePermission(): Promise<MessagingPermissionState> {
    if (typeof Notification === 'undefined') return 'denied';
    let perm = Notification.permission as MessagingPermissionState;
    if (perm === 'default') {
      perm = (await Notification.requestPermission()) as MessagingPermissionState;
    }
    this.#patch({ permission: perm });
    return perm;
  }

  #initial(): MessagingState {
    return {
      permission:
        typeof Notification === 'undefined'
          ? 'denied'
          : (Notification.permission as MessagingPermissionState),
      hasToken: false,
      isEnabled: false,
    };
  }

  #patch(partial: Partial<MessagingState>) {
    this.#state.update((s) => {
      const next: MessagingState = { ...s, ...partial } as MessagingState;
      next.isEnabled = next.permission === 'granted' && next.hasToken;
      return next;
    });
  }

  #getLocalToken(): string | null {
    if (typeof localStorage === 'undefined') return null;
    return localStorage.getItem(FCM_TOKEN_KEY);
  }

  #storeLocalToken(token: string) {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(FCM_TOKEN_KEY, token);
  }

  #clearLocalToken() {
    if (typeof localStorage === 'undefined') return;
    localStorage.removeItem(FCM_TOKEN_KEY);
  }

  #ensureUser(): boolean {
    const userRes = this.#auth.userResource;
    if (!userRes.hasValue()) return false;
    return !!userRes.value();
  }

  async #saveTokenToUser(token: string) {
    const user = this.#auth.userResource.value();
    if (!user) return;

    try {
      // Get current tokens from Data Connect
      const { data } = await executeQuery(getCurrentUserRef());
      const currentTokens = ((data?.user as any)?.fcmTokens as string[] | undefined) ?? [];

      // Add token if not already present
      if (!currentTokens.includes(token)) {
        await executeMutation(updateUserFcmTokensRef({ fcmTokens: [...currentTokens, token] }));
      }
    } catch (error) {
      console.error('[MessagingService] Failed to save token to user:', error);
      throw error;
    }
  }

  async #removeTokenFromUser(token: string) {
    const user = this.#auth.userResource.value();
    if (!user) return;

    try {
      // Get current tokens from Data Connect
      const { data } = await executeQuery(getCurrentUserRef());
      const currentTokens = ((data?.user as any)?.fcmTokens as string[] | undefined) ?? [];

      // Remove token if present
      if (currentTokens.includes(token)) {
        const newTokens = currentTokens.filter((t: string) => t !== token);
        await executeMutation(updateUserFcmTokensRef({ fcmTokens: newTokens }));
      }
    } catch (error) {
      console.error('[MessagingService] Failed to remove token from user:', error);
      // Don't throw on cleanup failures
    }
  }
}
