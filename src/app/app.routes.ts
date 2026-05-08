import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { PostDetail } from './pages/post-detail/post-detail';
import { authGuard } from './guards/auth-guard';
import { blogAuthGuard } from './features/auth/auth.guard';

/**
 * App-level route table.
 *
 * Each Route is matched against the URL by `RouterOutlet`. The first match
 * renders its `component`. `pathMatch: 'full'` on a redirect forces an exact
 * match (otherwise '' would match every URL prefix).
 */
export const routes: Routes = [
  { path: '', component: Home, title: 'Home — Angular Craftbook' },

  // Step 23 — Lazy-loaded route.
  // `loadComponent` returns a dynamic import. Angular puts the About component
  // (and everything it transitively imports) into a separate JS chunk that's
  // fetched only when the user navigates to /about. Open DevTools → Network →
  // click "About" and watch a new chunk download.
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then(m => m.About),
    title: 'About — Angular Craftbook',
  },

  // Step 22 — `:id` is a dynamic param. Read it via ActivatedRoute.paramMap.
  { path: 'posts/:id', component: PostDetail, title: 'Post — Angular Craftbook' },

  // Step 25/26 — Forms playground.
  {
    path: 'forms',
    loadComponent: () => import('./pages/forms-demo/forms-demo').then(m => m.FormsDemo),
    title: 'Forms — Angular Craftbook',
  },

  // Step 27/28 — RxJS + Signals playground.
  {
    path: 'rx',
    loadComponent: () => import('./pages/rx-demo/rx-demo').then(m => m.RxDemo),
    title: 'RxJS — Angular Craftbook',
  },

  // Step 32 — Capstone blog. Lazy-loaded.
  {
    path: 'blog',
    loadComponent: () => import('./features/blog/blog-list').then(m => m.BlogList),
    title: 'Blog — Angular Craftbook',
  },

  // Step 33 — Login.
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login').then(m => m.Login),
    title: 'Log in — Angular Craftbook',
  },

  // Step 35 — Authoring routes (auth-guarded). Order matters: 'blog/new' must
  // come before 'blog/:slug', otherwise 'new' would match the slug param.
  {
    path: 'blog/new',
    canActivate: [blogAuthGuard],
    loadComponent: () => import('./features/blog/blog-edit').then(m => m.BlogEdit),
    title: 'New post — Angular Craftbook',
  },
  {
    path: 'blog/:slug/edit',
    canActivate: [blogAuthGuard],
    loadComponent: () => import('./features/blog/blog-edit').then(m => m.BlogEdit),
    title: 'Edit post — Angular Craftbook',
  },

  // Step 34 — Blog detail by slug.
  {
    path: 'blog/:slug',
    loadComponent: () => import('./features/blog/blog-detail').then(m => m.BlogDetail),
    title: 'Post — Angular Craftbook',
  },

  // Step 24 — Guarded + lazy route. Guard returns false / UrlTree to block,
  // true to allow. canMatch and canActivate accept arrays of guards.
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/admin/admin').then(m => m.Admin),
    title: 'Admin — Angular Craftbook',
  },

  // Wildcard: anything not matched above falls through to here.
  { path: '**', redirectTo: '' },
];
