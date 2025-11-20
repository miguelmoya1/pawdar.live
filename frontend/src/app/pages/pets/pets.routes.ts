import { Routes } from '@angular/router';

const PETS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pets'),
  },
  {
    path: ':petId',
    loadChildren: () => import('./pages/pet-detail/pets.routes'),
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];

export default PETS_ROUTES;
