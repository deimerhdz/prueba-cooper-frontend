import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'productos',
    loadComponent: () => import(`./pages/productos/productos.component`),
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/pages/login/login.component'),
  },
  {
    path: '**',
    pathMatch: 'full',
    redirectTo: 'login',
  },
];
