import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),

    // Configura el Router con las rutas definidas.
    // withComponentInputBinding() permite pasar parámetros de ruta como @Input()
    provideRouter(routes, withComponentInputBinding()),

    // Configura HttpClient y registra el interceptor JWT globalmente.
    // Ahora TODAS las peticiones HTTP llevarán el token automáticamente.
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
};
