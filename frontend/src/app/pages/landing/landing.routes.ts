import { Routes } from '@angular/router';

const LANDING_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./landing'),
  },
];

export default LANDING_ROUTES;
