import { inject } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { CanMatchFn, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { AUTH_SERVICE } from '../data-access/auth.service.contract';

/**
 * Guard that allows access only to authenticated users.
 * Redirects to /pets if not authenticated.
 */
export const isLoggedFn: CanMatchFn = () => {
  const auth = inject(AUTH_SERVICE);
  const router = inject(Router);
  const ready$ = toObservable(auth.isReady);
  return ready$.pipe(
    filter(Boolean),
    map(() => (auth.userResource.hasValue() ? true : router.createUrlTree(['/pets']))),
  );
};

/**
 * Guard that allows access only to non-authenticated users.
 * Redirects to /pets if already authenticated.
 */
export const isNotLoggedFn: CanMatchFn = () => {
  const auth = inject(AUTH_SERVICE);
  const router = inject(Router);
  const ready$ = toObservable(auth.isReady);
  return ready$.pipe(
    filter(Boolean),
    map(() => (!auth.userResource.hasValue() ? true : router.createUrlTree(['/pets']))),
  );
};
