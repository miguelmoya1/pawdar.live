import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // {
  //   path: '',
  //   renderMode: RenderMode.Prerender,
  // },
  // {
  //   path: 'pets',
  //   renderMode: RenderMode.Server,
  // },
  // {
  //   path: 'pets/:id',
  //   renderMode: RenderMode.Server,
  // },
  // {
  //   path: 'pets/:id/edit',
  //   renderMode: RenderMode.Client,
  // },
  // {
  //   path: 'profile',
  //   renderMode: RenderMode.Client,
  // },
  // {
  //   path: 'settings',
  //   renderMode: RenderMode.Client,
  // },
  // {
  //   path: 'notifications',
  //   renderMode: RenderMode.Client,
  // },
  // {
  //   path: 'admin',
  //   renderMode: RenderMode.Client,
  // },
  // {
  //   path: 'pets/new',
  //   renderMode: RenderMode.Client,
  // },
  // {
  //   path: 'guidelines',
  //   renderMode: RenderMode.Prerender,
  // },
  {
    path: '**',
    renderMode: RenderMode.Client,
  },
];
