import { Injectable, computed, signal } from '@angular/core';

/**
 * FavoritesStore — a tiny "Redux without Redux" pattern using signals.
 *
 * Why this works as state management:
 *   - Single source of truth: a private writable signal holds the state.
 *   - Read-only API: expose the signal as `.asReadonly()` so consumers can read
 *     but only the store can write — same protection a Redux selector gives you.
 *   - Derived values: `computed()` selectors stay in sync automatically.
 *   - Actions: methods that call `.set` / `.update` — the equivalent of reducers.
 *
 * For larger apps, NgRx (full Redux pattern) or NgRx SignalStore are popular.
 * For most cases, this hand-rolled pattern is enough.
 */
@Injectable({ providedIn: 'root' })
export class FavoritesStore {
  private readonly _ids = signal<Set<number>>(new Set());

  // Public read-only signal of the current state.
  readonly ids = this._ids.asReadonly();

  // Selectors are just computed signals over the state.
  readonly count = computed(() => this._ids().size);
  readonly isEmpty = computed(() => this.count() === 0);

  has(id: number) { return this._ids().has(id); }

  toggle(id: number) {
    this._ids.update(set => {
      const next = new Set(set);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  clear() { this._ids.set(new Set()); }
}
