import { CURRENT_USER } from '@/users';
import { inject } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { CanMatchFn, Router } from '@angular/router';
import { filter, map, take } from 'rxjs';

export const isAdminFn: CanMatchFn = () => {
  const currentUser = inject(CURRENT_USER);
  const router = inject(Router);

  return toObservable(currentUser.current.value).pipe(
    filter((user) => user !== undefined),
    take(1),
    map((user) => {
      if (user?.role === 'ADMIN') {
        return true;
      }
      return router.createUrlTree(['/pets']);
    }),
  );
};
