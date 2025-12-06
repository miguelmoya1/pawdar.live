import { APP_ROUTES } from '@/core/constants';
import { CURRENT_USER } from '@/core/services';
import { PET } from '@/pets';
import { computed, inject } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { CanActivateFn, Router } from '@angular/router';
import { PetDto } from '@pawdar/shared';
import { filter, map, take } from 'rxjs';

export const editPetGuard: CanActivateFn = (route) => {
  const petId = route.paramMap.get('petId') || route.parent?.paramMap.get('petId');
  const router = inject(Router);
  const petService = inject(PET);
  const currentUser = inject(CURRENT_USER);

  if (!petId) {
    return router.createUrlTree(APP_ROUTES.HOME());
  }

  petService.petId.set(petId);

  const petSignal = computed(() => {
    if (petService.current.hasValue()) {
      return petService.current.value();
    }

    return undefined;
  });

  return toObservable(petSignal).pipe(
    filter((pet): pet is PetDto => pet !== undefined),
    take(1),
    map((pet) => {
      if (!pet) {
        return router.createUrlTree(APP_ROUTES.HOME());
      }

      if (!currentUser.current.hasValue()) {
        return router.createUrlTree(APP_ROUTES.HOME());
      }

      const user = currentUser.current.value();

      if (!user) {
        return router.createUrlTree(APP_ROUTES.HOME());
      }

      if (user.role === 'ADMIN' || user.id === pet.ownerId) {
        return true;
      }

      return router.createUrlTree(APP_ROUTES.PETS.DETAIL(petId));
    }),
  );
};
