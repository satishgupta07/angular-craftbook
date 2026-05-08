import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';

/**
 * App-level route table.
 *
 * Each Route is matched against the URL by `RouterOutlet`. The first match
 * renders its `component`. `pathMatch: 'full'` on a redirect forces an exact
 * match (otherwise '' would match every URL prefix).
 */
export const routes: Routes = [
  { path: '', component: Home, title: 'Home — Angular Craftbook' },
  { path: 'about', component: About, title: 'About — Angular Craftbook' },
  // Wildcard: anything not matched above falls through to here.
  { path: '**', redirectTo: '' },
];
