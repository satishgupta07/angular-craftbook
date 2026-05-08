import { Component, computed, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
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

  // Step 6 — Signals, computed, effect
  // signal — the unit of granular state. Read with calls: count().
  count = signal(0);
  // computed — derived signal. Recomputes only when its sources change.
  doubled = computed(() => this.count() * 2);
  parity = computed(() => (this.count() % 2 === 0 ? 'even' : 'odd'));

  constructor() {
    // effect — runs initially, then re-runs whenever any signal it reads changes.
    // Effects run inside an injection context — declare them in the constructor or via inject().
    effect(() => {
      console.log(`[effect] count is ${this.count()}, doubled is ${this.doubled()}`);
    });
  }

  increment() { this.count.update(n => n + 1); }
  decrement() { this.count.update(n => n - 1); }
  resetCount() { this.count.set(0); }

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
}
