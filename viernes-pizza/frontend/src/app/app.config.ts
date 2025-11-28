import { ApplicationConfig, provideZoneChangeDetection, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch, withInterceptors, HttpInterceptorFn } from '@angular/common/http';
import { LucideAngularModule, Pizza, Calendar, User, LogOut, Plus, ChevronRight, MapPin, Clock, Lock } from 'lucide-angular';

import { routes } from './app.routes';

const credentialsInterceptor: HttpInterceptorFn = (req, next) => {
  const clonedRequest = req.clone({
    withCredentials: true
  });
  return next(clonedRequest);
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(
      withFetch(),
      withInterceptors([credentialsInterceptor])
    ),
    importProvidersFrom(LucideAngularModule.pick({ Pizza, Calendar, User, LogOut, Plus, ChevronRight, MapPin, Clock, Lock }))
  ]
};
