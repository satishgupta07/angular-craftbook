import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly title = signal('Angular Craftbook');
  readonly tagline = 'A step-by-step Angular learning project';
  readonly year = new Date().getFullYear();
}
