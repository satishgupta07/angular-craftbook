import { Component, inject, signal } from '@angular/core';
import { CommonModule, AsyncPipe, CurrencyPipe, DatePipe, JsonPipe, PercentPipe, TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { interval, map } from 'rxjs';
import { Counter } from './components/counter/counter';
import { Greeting } from './components/greeting/greeting';
import { Card } from './components/card/card';
import { ScopedCounter } from './components/scoped-counter/scoped-counter';
import { Highlight } from './directives/highlight';
import { TruncatePipe } from './pipes/truncate-pipe';
import { TimeNowPipe } from './pipes/time-now-pipe';
import { Logger } from './services/logger';
import { Posts } from './services/posts';
import { take } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [
    FormsModule,
    Counter, Greeting, Card, ScopedCounter,
    Highlight,
    // Pipes — each one is a standalone import:
    AsyncPipe, CurrencyPipe, DatePipe, JsonPipe, PercentPipe, TitleCasePipe,
    // Or, in legacy code, a single CommonModule import covers them all:
    CommonModule,
    // Custom pipes are imported and listed here too:
    TruncatePipe,
    TimeNowPipe,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly title = signal('Angular Craftbook');
  readonly tagline = 'A step-by-step Angular learning project';
  readonly year = new Date().getFullYear();

  // Step 3 — Property binding fields
  readonly logoUrl = 'https://angular.dev/assets/images/press-kit/angular_icon_gradient.gif';
  readonly buttonDisabled = true;
  readonly highlightClass = 'highlight';

  // Step 4 — Event binding state
  clickCount = signal(0);
  lastKey = signal<string>('—');

  handleClick() {
    this.clickCount.update(n => n + 1);
  }

  handleKeydown(event: KeyboardEvent) {
    this.lastKey.set(event.key);
  }

  // Step 5 — Two-way binding [(ngModel)]
  username = '';

  // Step 6 demo (signal/computed/effect) was extracted into <app-counter> in Step 8.

  // Step 7 — Built-in control flow @if / @for / @switch
  isLoggedIn = signal(false);
  toggleLogin() { this.isLoggedIn.update(v => !v); }

  fruits = signal([
    { id: 1, name: 'Apple', color: 'red' },
    { id: 2, name: 'Banana', color: 'yellow' },
    { id: 3, name: 'Grape', color: 'purple' },
  ]);

  status = signal<'idle' | 'loading' | 'success' | 'error'>('idle');
  setStatus(s: 'idle' | 'loading' | 'success' | 'error') { this.status.set(s); }

  // Step 11 — receive (greet) output from <app-greeting>
  lastWave = signal<string>('');
  onGreet(message: string) { this.lastWave.set(message); }

  // Step 15 — built-in pipes
  readonly now = new Date();
  readonly price = 12345.6789;
  readonly progress = 0.764;
  readonly user = { id: 42, name: 'ada lovelace', roles: ['admin', 'user'] };

  // An observable to demo the async pipe — emits an incrementing tick every second.
  readonly tick$ = interval(1000).pipe(map(n => n + 1));

  // Step 16 — Custom pipe demo
  readonly longCopy =
    'Angular ships a vertically integrated stack — router, forms, HTTP, RxJS — and an opinionated CLI on top. ' +
    'Once you internalize the dependency injection model, the rest of the framework clicks into place.';

  // Step 18 — inject() the Logger singleton.
  // No constructor parameter, no decorator — just call inject(Type) at field-init time.
  // Both styles work; inject() is preferred in modern Angular (cleaner, plays better with
  // generics and is required for functional guards/interceptors/resolvers).
  private readonly logger = inject(Logger);
  readonly logEntries = this.logger.entries;

  emitLog(level: 'info' | 'warn' | 'error') {
    this.logger.log(`Hello from App — level=${level}`, level);
  }

  clearLog() { this.logger.clear(); }

  // Step 20 — HttpClient via the Posts service.
  // Two patterns shown:
  //   posts$  — cold observable; consume via | async in the template.
  //   loadFirst() — manual subscribe with take(1) for one-shot fetches.
  private readonly postsApi = inject(Posts);
  readonly posts$ = this.postsApi.list();

  firstPostTitle = signal<string>('');
  loadFirst() {
    this.postsApi.get(1).pipe(take(1)).subscribe(post => {
      this.firstPostTitle.set(post.title);
    });
  }
}
