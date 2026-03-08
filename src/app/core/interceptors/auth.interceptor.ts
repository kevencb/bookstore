import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

// En Angular 17+ los interceptors son funciones, no clases.
// Esta función se ejecuta ANTES de cada llamada HTTP.
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  // Si existe un token, clonamos la request y le agregamos el header
  if (token) {
    const authReq = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`),
    });
    return next(authReq); // enviamos la request modificada
  }

  return next(req); // si no hay token, enviamos la request original
};
