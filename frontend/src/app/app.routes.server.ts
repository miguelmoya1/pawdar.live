import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'pets',
    renderMode: RenderMode.Client,
  },
  {
    path: 'pets/new',
    renderMode: RenderMode.Client,
  },
  {
    path: 'pets/:petId',
    renderMode: RenderMode.Client,
  },
  {
    path: '**',
    renderMode: RenderMode.Client,
  },
];
