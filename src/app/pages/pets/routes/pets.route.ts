import { Routes } from '@angular/router';
import { isLoggedFn } from '../../../features/auth';

const PETS_ROUTES: Routes = [
  {
    path: '',
    title: 'Pets',
    loadComponent: () => import('../pets').then((m) => m.PetsPage),
  },
  {
    path: 'new',
    title: 'New Pet',
    canMatch: [isLoggedFn],
    loadComponent: () =>
      import('../pages/new-pet/new-pet').then((m) => m.NewPet),
  },
  {
    path: ':petId',
    title: 'Pet Detail',
    loadComponent: () =>
      import('../pages/pet-detail/pet-detail').then((m) => m.PetDetail),
  },
  {
    path: ':petId/edit',
    title: 'Edit Pet',
    canMatch: [isLoggedFn],
    loadComponent: () =>
      import('../pages/edit-pet/edit-pet').then((m) => m.EditPet),
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];

export default PETS_ROUTES;
