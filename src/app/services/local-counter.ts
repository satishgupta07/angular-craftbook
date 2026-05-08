import { Injectable, signal } from '@angular/core';

/**
 * LocalCounter — a service with NO providedIn.
 *
 * This service is only available when a parent component explicitly registers it
 * in its `providers: [LocalCounter]` array. That registration creates a fresh
 * instance scoped to that component (and its descendants). Two sibling components
 * each registering it get their own instance.
 *
 * This is the lever you pull when "I want this state to live only inside this
 * component subtree" — finer-grained than `providedIn: 'root'`, more reusable
 * than putting state directly on the component class.
 */
@Injectable()
export class LocalCounter {
  readonly count = signal(0);
  inc() { this.count.update(n => n + 1); }
  dec() { this.count.update(n => n - 1); }
  reset() { this.count.set(0); }
}
