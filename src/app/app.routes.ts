import { Routes } from '@angular/router';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'catalog',
    pathMatch: 'full',
  },
  {
    path: 'catalog',
    loadComponent: () => import('./catalog/catalog').then((e) => e.Catalog),
  },
  {
    path: 'profile',
    loadComponent: () => import('./profile/profile').then((e) => e.Profile),
  },
  {
    path: '**',
    component: NotFound,
  },
];
