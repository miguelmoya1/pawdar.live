import { InjectionToken, Resource } from '@angular/core';
import { AdminModerationServiceImpl } from './admin-moderation.service';

export type ModerationPetItem = {
  id: string;
  name: string;
  images: string[];
  description: string;
  type: string;
  status: string;
  reportCount: number;
  isUnderReview: boolean;
  createdAt: Date;
  ownerName: string;
};

export interface AdminModerationService {
  readonly petsUnderReviewResource: Resource<ModerationPetItem[] | undefined>;
  readonly archivedPetsResource: Resource<ModerationPetItem[] | undefined>;

  reloadUnderReview(): void;
  reloadArchived(): void;
  restorePet(petId: string): Promise<void>;
}

export const ADMIN_MODERATION_SERVICE = new InjectionToken<AdminModerationService>(
  'ADMIN_MODERATION_SERVICE',
  {
    providedIn: 'root',
    factory: () => new AdminModerationServiceImpl(),
  },
);
