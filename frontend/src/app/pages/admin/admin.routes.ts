import { Routes } from '@angular/router';

export default [
  {
    path: '',
    loadComponent: () => import('./admin'),
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard'),
      },
      {
        path: 'reports',
        loadComponent: () => import('./pages/reports/reports'),
      },
      {
        path: 'reports/:id',
        loadComponent: () => import('./pages/reports/report-detail'),
      },
      {
        path: 'users',
        loadComponent: () => import('./pages/users/users'),
      },
      {
        path: 'pets',
        loadComponent: () => import('./pages/pets/pets'),
      },
    ],
  },
] as Routes;
