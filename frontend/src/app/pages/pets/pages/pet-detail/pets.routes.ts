import { Routes } from '@angular/router';

const PETS_DETAILS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pet-detail').then((m) => m.PetDetail),
  },
];

export default PETS_DETAILS_ROUTES;
