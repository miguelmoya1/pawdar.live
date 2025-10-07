import { InjectionToken, Signal } from '@angular/core';
import { MessagingServiceImpl } from './messaging.service';

export type MessagingPermissionState = 'default' | 'granted' | 'denied';

export interface MessagingState {
  permission: MessagingPermissionState;
  hasToken: boolean;
  error?: string;
  isEnabled: boolean; // permission granted && hasToken
}

export interface MessagingService {
  state: Signal<MessagingState>;

  // Requests permission (if needed) then registers token in Firestore user doc
  requestPermissionAndRegister(): Promise<boolean>; // returns true if enabled
  // Just register token if already have permission
  registerToken(): Promise<boolean>;
  // Disable => remove token from Firestore user doc and local storage
  disable(): Promise<void>;

  // --- Soft prompt helpers ---
  // We show a custom in-app prompt (instead of the browser native) once after meaningful engagement
  // while Notification.permission === 'default'. Once accepted or dismissed we do not
  // show it again (unless in future we decide to reset flags on major version).
  shouldShowSoftPrompt(): boolean; // true only if permission === 'default' and not accepted/dismissed
  markSoftPromptAccepted(): Promise<boolean>; // triggers requestPermissionAndRegister()
  markSoftPromptDismissed(): void;
}

export const MESSAGING_SERVICE = new InjectionToken<MessagingService>('MESSAGING_SERVICE', {
  providedIn: 'root',
  factory: () => new MessagingServiceImpl(),
});
