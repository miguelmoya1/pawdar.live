import { inject } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { CanMatchFn, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { AUTH } from '../services/auth.contract';

export const isLoggedFn: CanMatchFn = () => {
  const auth = inject(AUTH);
  const router = inject(Router);
  const ready$ = toObservable(auth.isReady);
  return ready$.pipe(
    filter(Boolean),
    map(() => (auth.isLogged() ? true : router.createUrlTree(['/pets']))),
  );
};

export const isNotLoggedFn: CanMatchFn = () => {
  const auth = inject(AUTH);
  const router = inject(Router);
  const ready$ = toObservable(auth.isReady);
  return ready$.pipe(
    filter(Boolean),
    map(() => (!auth.isLogged() ? true : router.createUrlTree(['/pets']))),
  );
};
