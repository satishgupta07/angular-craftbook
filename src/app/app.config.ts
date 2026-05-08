import { ApplicationConfig, ErrorHandler, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { authInterceptor } from './interceptors/auth-interceptor';
import { AppErrorHandler } from './error-handler';

/**
 * App-level providers.
 *
 * `provideHttpClient(withFetch())` makes HttpClient available everywhere.
 * The `withFetch()` feature swaps the legacy XHR backend for the modern Fetch API
 * (smaller bundle, plays better with SSR/streaming).
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withFetch(), withInterceptors([authInterceptor])),
    { provide: ErrorHandler, useClass: AppErrorHandler },
  ],
};
