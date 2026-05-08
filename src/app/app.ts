import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FavoritesStore } from './state/favorites-store';
import { AuthService } from './features/auth/auth.service';

/**
 * App — the root shell. Now that we have routing, this component is just a
 * navbar plus a <router-outlet>; per-route content lives in `pages/`.
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly year = new Date().getFullYear();
  // Step 29 — read favorites count from the global store.
  readonly favCount = inject(FavoritesStore).count;
  // Step 33 — auth state in the navbar.
  readonly auth = inject(AuthService);
}
