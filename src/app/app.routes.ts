import { Routes } from '@angular/router';
import { AuthenticatedGuard } from './auth/guard/authenticated.guard';

export const routes: Routes = [
  {
    path: 'productos',
    loadComponent: () =>
      import(`./productos/pages/productos/productos.component`),
    canActivate: [AuthenticatedGuard],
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
