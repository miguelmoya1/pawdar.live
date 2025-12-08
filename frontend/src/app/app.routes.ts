import { Routes } from '@angular/router';
import { isLoggedFn } from './core/guards';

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
    path: 'notifications',
    canActivate: [isLoggedFn],
    loadComponent: () => import('./pages/notifications/notifications'),
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];
