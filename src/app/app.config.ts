import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { routes } from './app.routes';
import { redirectionInterceptor } from './core/interceptors/redirection.interceptor';
import { provideClientHydration } from '@angular/platform-browser';
import { ThemeService } from './core/services/theme.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([
        (req, next) => {
          req = req.clone({
            headers: req.headers
              .set('Content-Type', 'application/json')
              .set('Accept', '*/*')
          });
          return next(req);
        },
        redirectionInterceptor
      ])
    ),
    provideAnimations(),
    provideClientHydration(),
    ThemeService
  ]
};
