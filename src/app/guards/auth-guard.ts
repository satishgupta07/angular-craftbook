import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

/**
 * authGuard — a functional CanActivate guard.
 *
 * Functional guards are the modern Angular pattern (since v14.2): a plain
 * function that returns true / false / a UrlTree / Observable / Promise of
 * the same. `inject()` works inside because Angular runs the guard within
 * an injection context.
 *
 * For the demo we look for a `loggedIn` flag in localStorage. Try the
 * /admin link without it; you'll be bounced to /about. Then run
 * `localStorage.setItem('loggedIn', '1')` in DevTools and reload.
 */
export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const loggedIn = typeof localStorage !== 'undefined' && localStorage.getItem('loggedIn') === '1';
  if (loggedIn) return true;

  // Returning a UrlTree redirects without throwing.
  return router.createUrlTree(['/about'], { queryParams: { reason: 'auth' } });
};
