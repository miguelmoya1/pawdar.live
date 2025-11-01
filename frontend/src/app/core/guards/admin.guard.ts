import { inject } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { CanActivateFn } from '@angular/router';
import { filter, map } from 'rxjs';
import { AUTH_SERVICE } from '@/core/data-access';

// Allow only admins to pass
export const isAdminFn: CanActivateFn = () => {
  const auth = inject(AUTH_SERVICE);
  const ready$ = toObservable(auth.isReady);

  return ready$.pipe(
    filter(Boolean),
    map(
      () =>
        auth.userResource.hasValue() &&
        auth.userResource.value()?.isAdmin() === true,
    ),
  );
};
