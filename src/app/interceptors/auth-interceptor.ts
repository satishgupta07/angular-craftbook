import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Logger } from '../services/logger';

/**
 * authInterceptor — a functional HTTP interceptor.
 *
 * Functional interceptors (Angular v15+) are plain functions that take a request
 * and a `next` handler and return an Observable<HttpEvent>. They're the clean
 * modern replacement for class-based `HttpInterceptor` services.
 *
 * What we do here:
 *   - Attach an `X-Demo-Token` header (the place you'd put `Authorization: Bearer ...`).
 *   - Log every outgoing request via the Logger service from Step 18.
 *
 * Wire it up in app.config.ts:
 *   provideHttpClient(withFetch(), withInterceptors([authInterceptor]))
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const logger = inject(Logger);

  const cloned = req.clone({
    setHeaders: { 'X-Demo-Token': 'craftbook-demo' },
  });

  logger.log(`HTTP ${cloned.method} ${cloned.url}`);
  return next(cloned);
};
