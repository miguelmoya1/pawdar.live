import { resource } from '@angular/core';
import { AdminModerationService, ModerationPetItem } from './admin-moderation.service.contract';

export const ADMIN_MODERATION_SERVICE_MOCK: AdminModerationService = {
  petsUnderReviewResource: resource({
    loader: async () => [] as ModerationPetItem[],
  }).asReadonly(),
  archivedPetsResource: resource({
    loader: async () => [] as ModerationPetItem[],
  }).asReadonly(),
  reloadUnderReview: () => {
    /* no-op */
  },
  reloadArchived: () => {
    /* no-op */
  },
  restorePet: async () => {
    /* no-op */
  },
};
