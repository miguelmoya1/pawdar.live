import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./landing').then((m) => m.LANDING_ROUTES),
  },
];
