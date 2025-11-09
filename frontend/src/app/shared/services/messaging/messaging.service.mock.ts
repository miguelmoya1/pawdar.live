import { signal } from '@angular/core';
import { MessagingService } from './messaging.service.contract';

export const MESSAGING_SERVICE_MOCK: MessagingService = {
  state: signal({
    permission: 'default' as const,
    hasToken: false,
    isEnabled: false,
  }),
  requestPermissionAndRegister: () => Promise.resolve(false),
  registerToken: () => Promise.resolve(false),
  disable: () => Promise.resolve(),
  shouldShowSoftPrompt: () => false,
  markSoftPromptAccepted: () => Promise.resolve(false),
  markSoftPromptDismissed: () => {
    /* no-op */
  },
};
