import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

// Guard que protege rutas exclusivas del administrador.
// Requiere que el usuario esté autenticado Y tenga rol 'admin'.
export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn() && authService.isAdmin()) {
    return true;
  }

  // Si está logueado pero no es admin, redirige al catálogo
  if (authService.isLoggedIn()) {
    return router.createUrlTree(['/books']);
  }

  return router.createUrlTree(['/login']);
};
