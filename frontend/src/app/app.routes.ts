import { isLoggedFn } from '@/core/guards';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./pages/landing/landing.routes'),
  },
  {
    path: 'pets',
    loadChildren: () => import('./pages/pets/pets.routes'),
  },
  {
    path: 'profile',
    canActivate: [isLoggedFn],
    loadChildren: () => import('./pages/profile/profile.routes'),
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];
