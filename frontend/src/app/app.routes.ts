import { Routes } from '@angular/router';
import { isAdminFn } from './features/admin';
import { isLoggedFn } from './features/auth';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/landing/landing').then((m) => m.LandingPage),
  },
  {
    path: 'pets',
    loadChildren: () => import('./pages/pets/routes/pets.route'),
  },
  {
    path: 'profile',
    canMatch: [isLoggedFn],
    loadChildren: () => import('./pages/profile/routes/profile.route'),
  },
  {
    path: 'settings',
    canMatch: [isLoggedFn],
    loadComponent: () => import('./pages/settings/settings.page').then((m) => m.SettingsPage),
  },
  {
    path: 'notifications',
    canMatch: [isLoggedFn],
    loadComponent: () =>
      import('./pages/notifications/notifications.page').then((m) => m.NotificationsPage),
  },
  {
    path: 'admin',
    canMatch: [isAdminFn],
    loadChildren: () => import('./pages/admin/routes/admin.route'),
  },
  {
    path: 'guidelines',
    loadComponent: () => import('./pages/guidelines/guidelines').then((m) => m.GuidelinesPage),
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];
