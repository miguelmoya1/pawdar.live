import { isLoggedFn } from '@/core/guards';
import { isAdminGuard } from '@/users';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./public/pages/landing/landing').then((m) => m.LandingPage),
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
    loadComponent: () => import('./users/pages/settings/settings.page').then((m) => m.SettingsPage),
  },
  {
    path: 'notifications',
    canMatch: [isLoggedFn],
    loadComponent: () =>
      import('./notifications/pages/notifications.page').then((m) => m.NotificationsPage),
  },
  {
    path: 'admin',
    canMatch: [isAdminGuard],
    loadChildren: () => import('./admin/routes/admin.route'),
  },
  {
    path: 'guidelines',
    loadComponent: () =>
      import('./public/pages/guidelines/guidelines').then((m) => m.GuidelinesPage),
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];
