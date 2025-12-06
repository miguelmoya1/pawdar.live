import { isLoggedFn } from '@/core/guards';
import { Routes } from '@angular/router';
import { editPetGuard } from '../../guards/edit-pet.guard';

const PETS_DETAILS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pet-detail').then((m) => m.PetDetail),
  },
  {
    path: 'edit',
    canActivate: [isLoggedFn, editPetGuard],
    loadComponent: () => import('./pages/pet-edit/pet-edit.component'),
  },
];

export default PETS_DETAILS_ROUTES;
