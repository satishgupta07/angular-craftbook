import { Injectable, signal } from '@angular/core';

export interface LogEntry {
  level: 'info' | 'warn' | 'error';
  message: string;
  at: Date;
}

/**
 * Logger — app-wide singleton.
 *
 * `providedIn: 'root'` registers this service in the *root* injector. Angular gives
 * every consumer the same instance, and the service is tree-shakable: if no one
 * injects it, the bundler drops it from the build.
 *
 * Other valid values for providedIn:
 *   - 'platform' — singleton across multiple Angular apps on the same page (rare)
 *   - 'any' — a fresh instance per lazy-loaded module (legacy NgModule world)
 *   - SomeComponent — singleton scoped to that component's view tree
 */
@Injectable({
  providedIn: 'root',
})
export class Logger {
  private readonly _entries = signal<LogEntry[]>([]);
  readonly entries = this._entries.asReadonly();

  log(message: string, level: LogEntry['level'] = 'info') {
    const entry: LogEntry = { level, message, at: new Date() };
    this._entries.update(es => [...es, entry]);
    // eslint-disable-next-line no-console
    console.log(`[${level}] ${message}`);
  }

  clear() {
    this._entries.set([]);
  }
}
