import { Component, computed, input, output } from '@angular/core';

@Component({
  selector: 'app-greeting',
  imports: [],
  templateUrl: './greeting.html',
  styleUrl: './greeting.scss',
})
export class Greeting {
  // input() — the modern signal-based @Input. The parent passes a value with [name]="...".
  // Reads as a signal: this.name(). Type-inferred from the default.
  readonly name = input('stranger');

  // input.required<T>() — fail compilation if the parent forgets to bind.
  readonly mood = input.required<'happy' | 'neutral' | 'grumpy'>();

  // Derive presentation from inputs with computed() — recalculates on input change.
  readonly emoji = computed(() => {
    switch (this.mood()) {
      case 'happy':   return '😄';
      case 'neutral': return '😐';
      case 'grumpy':  return '😒';
    }
  });

  // output() — the modern signal-era @Output. Returns an OutputEmitterRef.
  // Parent listens with (greet)="handler($event)". Type the payload as a generic.
  readonly greet = output<string>();

  sayHi() {
    this.greet.emit(`Hi from ${this.name()}!`);
  }
}
