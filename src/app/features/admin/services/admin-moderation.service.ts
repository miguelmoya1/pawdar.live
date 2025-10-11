import { inject, Injectable, resource } from '@angular/core';
import { executeQuery } from '@angular/fire/data-connect';
import { Functions, httpsCallable } from '@angular/fire/functions';
import { getArchivedPetsRef, getPetsUnderReviewRef } from '@dataconnect/generated';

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
  reloadUnderReview(): void;
  reloadArchived(): void;
  restorePet(petId: string): Promise<void>;
}

@Injectable({ providedIn: 'root' })
export class AdminModerationServiceImpl implements AdminModerationService {
  readonly #functions = inject(Functions);

  readonly #petsUnderReviewResource = resource({
    loader: async () => {
      const { data } = await executeQuery(getPetsUnderReviewRef());

      const items: ModerationPetItem[] = data.pets.map((pet) => {
        const parseDate = (val: unknown): Date => {
          if (val instanceof Date) return val;
          if (typeof val === 'string') return new Date(val);
          if (
            val &&
            typeof val === 'object' &&
            'toDate' in val &&
            typeof val.toDate === 'function'
          ) {
            return val.toDate();
          }
          return new Date(0);
        };

        return {
          id: pet.id,
          name: pet.name,
          images: pet.imagesUrl || [],
          description: pet.description,
          type: pet.type,
          status: pet.status,
          reportCount: pet.reportCount,
          isUnderReview: pet.isUnderReview,
          createdAt: parseDate(pet.createdAt),
          ownerName: pet.owner?.username ?? 'Unknown',
        };
      });

      items.sort((a, b) => b.reportCount - a.reportCount);
      return items;
    },
  });

  readonly #archivedPetsResource = resource({
    loader: async () => {
      const { data } = await executeQuery(getArchivedPetsRef());

      const items: ModerationPetItem[] = data.pets.map((pet) => {
        const parseDate = (val: unknown): Date => {
          if (val instanceof Date) return val;
          if (typeof val === 'string') return new Date(val);
          if (
            val &&
            typeof val === 'object' &&
            'toDate' in val &&
            typeof val.toDate === 'function'
          ) {
            return val.toDate();
          }
          return new Date(0);
        };

        return {
          id: pet.id,
          name: pet.name,
          images: pet.imagesUrl || [],
          description: pet.description,
          type: pet.type,
          status: pet.status,
          reportCount: pet.reportCount,
          isUnderReview: pet.isUnderReview,
          createdAt: parseDate(pet.createdAt),
          ownerName: pet.owner?.username ?? 'Unknown',
        };
      });

      items.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      return items;
    },
  });

  public readonly petsUnderReviewResource = this.#petsUnderReviewResource.asReadonly();
  public readonly archivedPetsResource = this.#archivedPetsResource.asReadonly();

  reloadUnderReview() {
    this.#petsUnderReviewResource.reload();
  }

  reloadArchived() {
    this.#archivedPetsResource.reload();
  }

  async restorePet(petId: string) {
    const onPetRestore = httpsCallable<{ petId: string }, { success: boolean }>(
      this.#functions,
      'onPetRestore',
    );

    try {
      await onPetRestore({ petId });
      this.reloadUnderReview();
      this.reloadArchived();
    } catch (error) {
      console.error('Failed to restore pet:', error);
      throw error;
    }
  }
}
