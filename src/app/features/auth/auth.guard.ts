import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';

/**
 * blogAuthGuard — protects authoring routes (new / edit / delete).
 * If unauthed, redirect to /login with a `returnTo` query param so the user
 * lands back where they wanted after logging in.
 */
export const blogAuthGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (auth.isAuthed()) return true;
  return router.createUrlTree(['/login'], { queryParams: { returnTo: state.url } });
};
