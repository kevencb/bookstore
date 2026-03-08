import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

// loadComponent() carga el componente de forma lazy (solo cuando se navega a esa ruta).
// Esto mejora el rendimiento porque no carga todo al inicio.
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'books',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register/register').then((m) => m.Register),
  },
  {
    path: 'books',
    loadComponent: () =>
      import('./pages/catalog/catalog').then((m) => m.Catalog),
  },
  {
    path: 'books/:id',
    loadComponent: () =>
      import('./pages/book-detail/book-detail').then((m) => m.BookDetail),
  },
  {
    path: 'wishlist',
    loadComponent: () =>
      import('./pages/wishlist/wishlist').then((m) => m.Wishlist),
    canActivate: [authGuard], // solo usuarios autenticados
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./pages/admin/admin').then((m) => m.Admin),
    canActivate: [authGuard, adminGuard], // solo administradores
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];
