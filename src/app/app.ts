import { Component, signal } from '@angular/core';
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
}
