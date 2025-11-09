import { inject, Injectable, resource } from '@angular/core';
import { Functions, httpsCallable } from '@angular/fire/functions';
import { AdminModerationService } from './admin-moderation.service.contract';

@Injectable()
export class AdminModerationServiceImpl implements AdminModerationService {
  readonly #functions = inject(Functions);

  readonly #petsUnderReviewResource = resource({
    loader: async () => {
      // TODO: implement when API is ready
      // const { data } = await executeQuery(getPetsUnderReviewRef());

      // const items: ModerationPetItem[] = data.pets.map((pet) => {
      //   const parseDate = (val: unknown): Date => {
      //     if (val instanceof Date) return val;
      //     if (typeof val === 'string') return new Date(val);
      //     if (
      //       val &&
      //       typeof val === 'object' &&
      //       'toDate' in val &&
      //       typeof val.toDate === 'function'
      //     ) {
      //       return val.toDate();
      //     }
      //     return new Date(0);
      //   };

      //   return {
      //     id: pet.id,
      //     name: pet.name,
      //     images: pet.imagesUrl || [],
      //     description: pet.description,
      //     type: pet.type,
      //     status: pet.status,
      //     reportCount: pet.reportCount,
      //     isUnderReview: pet.isUnderReview,
      //     createdAt: parseDate(pet.createdAt),
      //     ownerName: pet.owner?.username ?? 'Unknown',
      //   };
      // });

      // items.sort((a, b) => b.reportCount - a.reportCount);
      // return items;
      return [];
    },
  });

  readonly #archivedPetsResource = resource({
    loader: async () => {
      return [];
      // TODO: implement when API is ready
      // const { data } = await executeQuery(getArchivedPetsRef());

      // const items: ModerationPetItem[] = data.pets.map((pet) => {
      //   const parseDate = (val: unknown): Date => {
      //     if (val instanceof Date) return val;
      //     if (typeof val === 'string') return new Date(val);
      //     if (
      //       val &&
      //       typeof val === 'object' &&
      //       'toDate' in val &&
      //       typeof val.toDate === 'function'
      //     ) {
      //       return val.toDate();
      //     }
      //     return new Date(0);
      //   };

      //   return {
      //     id: pet.id,
      //     name: pet.name,
      //     images: pet.imagesUrl || [],
      //     description: pet.description,
      //     type: pet.type,
      //     status: pet.status,
      //     reportCount: pet.reportCount,
      //     isUnderReview: pet.isUnderReview,
      //     createdAt: parseDate(pet.createdAt),
      //     ownerName: pet.owner?.username ?? 'Unknown',
      //   };
      // });

      // items.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      // return items;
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
