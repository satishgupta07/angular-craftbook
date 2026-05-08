import { Component, inject, input } from '@angular/core';
import { LocalCounter } from '../../services/local-counter';

@Component({
  selector: 'app-scoped-counter',
  imports: [],
  templateUrl: './scoped-counter.html',
  styleUrl: './scoped-counter.scss',
  // KEY LINE: register LocalCounter at the *component* level. Each instance of this
  // component gets its own LocalCounter — siblings do NOT share state.
  providers: [LocalCounter],
})
export class ScopedCounter {
  readonly label = input.required<string>();
  readonly counter = inject(LocalCounter);
}
