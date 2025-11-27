import { Routes } from '@angular/router';

const PROFILE_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./profile'),
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];

export default PROFILE_ROUTES;
