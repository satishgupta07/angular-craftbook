import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import {
  BehaviorSubject,
  ReplaySubject,
  Subject,
  debounceTime,
  distinctUntilChanged,
  filter,
  map,
  scan,
  startWith,
  switchMap,
} from 'rxjs';
import { Posts, type Post } from '../../services/posts';

@Component({
  selector: 'app-rx-demo',
  imports: [AsyncPipe, FormsModule],
  templateUrl: './rx-demo.html',
  styleUrl: './rx-demo.scss',
})
export class RxDemo {
  // Step 27 — Subjects.
  // Subject: pub/sub bus. New subscribers see only future emissions.
  // BehaviorSubject: keeps "current value"; new subscribers get it immediately.
  // ReplaySubject(n): replays the last n emissions to new subscribers.
  readonly clicks$ = new Subject<void>();
  readonly clickCount$ = this.clicks$.pipe(
    scan((n) => n + 1, 0),
    startWith(0),
  );

  readonly counter$ = new BehaviorSubject<number>(0);
  bump() { this.counter$.next(this.counter$.value + 1); }

  readonly chatlog$ = new ReplaySubject<string>(3);
  postChat() {
    this.chatlog$.next(`msg @ ${new Date().toLocaleTimeString()}`);
  }

  // Step 27 — Operators on a search input.
  query = signal('');
  // toObservable converts a signal into an Observable. We then debounce typing,
  // skip duplicates, and switchMap to a fresh API call (cancelling stale ones).
  private readonly posts = inject(Posts);
  readonly searchResults$ = toObservable(this.query).pipe(
    map(q => q.trim().toLowerCase()),
    debounceTime(250),
    distinctUntilChanged(),
    filter(q => q.length === 0 || q.length >= 2),
    switchMap(q =>
      this.posts.list().pipe(
        map(posts => q ? posts.filter(p => p.title.includes(q)) : []),
      ),
    ),
  );

  // Step 28 — Signals deep dive: derive from observable via toSignal.
  // (This is the inverse direction.) We materialize the search result list
  // into a signal for ergonomic computed derivations.
  readonly resultsSig = toSignal(this.searchResults$, { initialValue: [] as Post[] });
  readonly resultsCount = computed(() => this.resultsSig().length);

  // Step 28 — pure signal pipeline (no RxJS).
  // Read initial value from localStorage so the tagline persists across reloads.
  readonly tagline = signal(
    (typeof localStorage !== 'undefined' && localStorage.getItem('tagline')) || 'hello world',
  );
  readonly upperTagline = computed(() => this.tagline().toUpperCase());
  readonly wordCount = computed(() => this.tagline().trim().split(/\s+/).filter(Boolean).length);

  // Auto-save count — increments on tagline change but does NOT depend on the
  // value (untracked) so the effect re-runs on tagline change only.
  readonly saves = signal(0);

  constructor() {
    // effect() runs initially and re-runs whenever any signal it READS changes.
    // We read tagline() (tracked), then bump saves with untracked() so the saves
    // signal change doesn't itself re-trigger this effect — without untracked
    // it would infinite-loop.
    effect(() => {
      const value = this.tagline();
      if (typeof localStorage !== 'undefined') localStorage.setItem('tagline', value);
      untracked(() => this.saves.update(n => n + 1));
    });
  }
}
