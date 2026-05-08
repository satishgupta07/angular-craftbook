import { Component, inject, signal } from '@angular/core';
import { CommonModule, AsyncPipe, CurrencyPipe, DatePipe, JsonPipe, PercentPipe, TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { interval, map, take } from 'rxjs';
import { Counter } from '../../components/counter/counter';
import { Greeting } from '../../components/greeting/greeting';
import { Card } from '../../components/card/card';
import { ScopedCounter } from '../../components/scoped-counter/scoped-counter';
import { Highlight } from '../../directives/highlight';
import { TruncatePipe } from '../../pipes/truncate-pipe';
import { TimeNowPipe } from '../../pipes/time-now-pipe';
import { Logger } from '../../services/logger';
import { Posts } from '../../services/posts';
import { FavoritesStore } from '../../state/favorites-store';

@Component({
  selector: 'app-home',
  imports: [
    FormsModule,
    RouterLink,
    Counter, Greeting, Card, ScopedCounter,
    Highlight,
    AsyncPipe, CurrencyPipe, DatePipe, JsonPipe, PercentPipe, TitleCasePipe,
    CommonModule,
    TruncatePipe,
    TimeNowPipe,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  readonly title = signal('Angular Craftbook');
  readonly tagline = 'A step-by-step Angular learning project';
  readonly year = new Date().getFullYear();

  // Step 3
  readonly logoUrl = 'https://angular.dev/assets/images/press-kit/angular_icon_gradient.gif';
  readonly buttonDisabled = true;
  readonly highlightClass = 'highlight';

  // Step 4
  clickCount = signal(0);
  lastKey = signal<string>('—');
  handleClick() { this.clickCount.update(n => n + 1); }
  handleKeydown(event: KeyboardEvent) { this.lastKey.set(event.key); }

  // Step 5
  username = '';

  // Step 7
  isLoggedIn = signal(false);
  toggleLogin() { this.isLoggedIn.update(v => !v); }
  fruits = signal([
    { id: 1, name: 'Apple', color: 'red' },
    { id: 2, name: 'Banana', color: 'yellow' },
    { id: 3, name: 'Grape', color: 'purple' },
  ]);
  status = signal<'idle' | 'loading' | 'success' | 'error'>('idle');
  setStatus(s: 'idle' | 'loading' | 'success' | 'error') { this.status.set(s); }

  // Step 11
  lastWave = signal<string>('');
  onGreet(message: string) { this.lastWave.set(message); }

  // Step 15
  readonly now = new Date();
  readonly price = 12345.6789;
  readonly progress = 0.764;
  readonly user = { id: 42, name: 'ada lovelace', roles: ['admin', 'user'] };
  readonly tick$ = interval(1000).pipe(map(n => n + 1));

  // Step 16
  readonly longCopy =
    'Angular ships a vertically integrated stack — router, forms, HTTP, RxJS — and an opinionated CLI on top. ' +
    'Once you internalize the dependency injection model, the rest of the framework clicks into place.';

  // Step 18
  private readonly logger = inject(Logger);
  readonly logEntries = this.logger.entries;
  emitLog(level: 'info' | 'warn' | 'error') {
    this.logger.log(`Hello from Home — level=${level}`, level);
  }
  clearLog() { this.logger.clear(); }

  // Step 20
  private readonly postsApi = inject(Posts);
  readonly posts$ = this.postsApi.list();
  firstPostTitle = signal<string>('');
  loadFirst() {
    this.postsApi.get(1).pipe(take(1)).subscribe(post => {
      this.firstPostTitle.set(post.title);
    });
  }

  // Step 29 — service-based store for favorites.
  readonly favs = inject(FavoritesStore);
  toggleFav(id: number) { this.favs.toggle(id); }
  clearFavs() { this.favs.clear(); }
}
