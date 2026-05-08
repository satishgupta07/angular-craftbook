import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Counter } from './components/counter/counter';
import { Greeting } from './components/greeting/greeting';
import { Card } from './components/card/card';
import { Highlight } from './directives/highlight';

@Component({
  selector: 'app-root',
  imports: [FormsModule, Counter, Greeting, Card, Highlight],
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
}
