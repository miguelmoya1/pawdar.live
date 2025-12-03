import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AUTH } from '../services/auth/auth';

export const isLoggedFn: CanMatchFn = async () => {
  const auth = inject(AUTH);
  const router = inject(Router);

  await auth.waitForAuthReady();

  if (auth.isLoggedIn()) {
    return true;
  }

  return router.createUrlTree(['/pets']);
};

export const isNotLoggedFn: CanMatchFn = async () => {
  const auth = inject(AUTH);
  const router = inject(Router);

  await auth.waitForAuthReady();

  if (!auth.isLoggedIn()) {
    return true;
  }

  return router.createUrlTree(['/pets']);
};
