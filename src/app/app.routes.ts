import { Routes } from '@angular/router';
import { isAdminFn } from './admin';
import { isLoggedFn } from '@/core/guards';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./public/feature/landing/landing').then((m) => m.LandingPage),
  },
  {
    path: 'pets',
    loadChildren: () => import('./pets/routes/pets.route'),
  },
  {
    path: 'profile',
    canMatch: [isLoggedFn],
    loadChildren: () => import('./users/routes/profile.route'),
  },
  {
    path: 'settings',
    canMatch: [isLoggedFn],
    loadComponent: () =>
      import('./users/feature/settings/settings.page').then((m) => m.SettingsPage),
  },
  {
    path: 'notifications',
    canMatch: [isLoggedFn],
    loadComponent: () =>
      import('./notifications/feature/notifications.page').then((m) => m.NotificationsPage),
  },
  {
    path: 'admin',
    canMatch: [isAdminFn],
    loadChildren: () => import('./admin/routes/admin.route'),
  },
  {
    path: 'guidelines',
    loadComponent: () =>
      import('./public/feature/guidelines/guidelines').then((m) => m.GuidelinesPage),
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];
