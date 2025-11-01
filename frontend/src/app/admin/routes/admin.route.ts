import { Routes } from '@angular/router';

const ADMIN_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('../feature/admin.page').then((m) => m.AdminPage),
  },
];

export default ADMIN_ROUTES;
