import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { CURRENT_USER } from '../services/current-user.contract';

export const isAdminGuard: CanActivateFn = (_route, _state) => {
  const currentUser = inject(CURRENT_USER);

  const current = currentUser.current;

  return current.hasValue() && current.value().isAdmin();
};
