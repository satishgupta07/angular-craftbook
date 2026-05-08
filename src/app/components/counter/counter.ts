import { Component, DestroyRef, OnDestroy, OnInit, computed, effect, inject, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class Counter implements OnInit, OnDestroy {
  readonly count = signal(0);
  readonly doubled = computed(() => this.count() * 2);
  readonly parity = computed(() => (this.count() % 2 === 0 ? 'even' : 'odd'));

  // Step 9 — Lifecycle.
  // effect() and inject() must run inside an injection context — the constructor is one.
  // effect() auto-cleans up on destroy; DestroyRef.onDestroy is the modern hook for
  // arbitrary cleanup without implementing the OnDestroy interface.
  constructor() {
    effect(() => console.log(`[Counter effect] count = ${this.count()}`));

    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(() => console.log('[Counter] DestroyRef cleanup'));
  }

  // ngOnInit — called once after Angular has initialized inputs.
  // Right place for one-shot setup (data fetch, subscriptions you'll manage yourself).
  ngOnInit(): void {
    console.log('[Counter] ngOnInit — component ready');
  }

  // ngOnDestroy — called once before the component is removed from the DOM.
  // Right place to clean up things effect() can't auto-clean: timers, manual subscriptions, etc.
  ngOnDestroy(): void {
    console.log('[Counter] ngOnDestroy — component leaving');
  }

  increment() { this.count.update(n => n + 1); }
  decrement() { this.count.update(n => n - 1); }
  reset() { this.count.set(0); }
}
