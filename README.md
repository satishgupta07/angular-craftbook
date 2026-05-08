# Angular — Craftbook

A step-by-step learning journey through Angular, built as a single progressive project. Each commit in this repo is one step. Walk the `git log` from the first commit to the latest and you'll see Angular concepts unfold in dependency order.

The body of this README is a **step-wise concept guide** — read top to bottom and you'll have walked through the framework. Where Angular makes a fundamentally different choice from React, there's a short *Coming from React* callout; otherwise, this is straight Angular.

---

## Quick Reference

```
PHASE 0 — Setup
Step 0   ng new angular-craftbook                 Project scaffold
Step 1   README + theory                          Roadmap

PHASE 1 — Foundations (templates & bindings)
Step 2   src/app/app.html                         Interpolation {{ }} & template expressions
Step 3   src/app/app.html                         Property binding [src]="..." vs attributes
Step 4   src/app/app.html                         Event binding (click)="..."
Step 5   src/app/app.html                         Two-way binding [(ngModel)] with FormsModule
Step 6   src/app/app.ts                           Class fields, signals, computed, effect
Step 7   src/app/app.html                         @if / @for / @switch (new control flow)

PHASE 2 — Components deep dive
Step 8   src/app/components/counter/              ng generate component & standalone components
Step 9   src/app/components/counter/              Lifecycle hooks (ngOnInit, ngOnDestroy)
Step 10  src/app/components/greeting/             @Input — passing data down
Step 11  src/app/components/greeting/             @Output & EventEmitter — emitting events up
Step 12  src/app/components/card/                 Content projection with <ng-content>
Step 13  src/app/components/card/                 ViewEncapsulation & component styling

PHASE 3 — Directives & Pipes
Step 14  src/app/directives/highlight.ts             Custom attribute directive
Step 15  src/app/pipes/                              Built-in pipes (date, currency, async, json)
Step 16  src/app/pipes/truncate-pipe.ts              Custom pipe
Step 17  src/app/                                    Pure vs impure pipes

PHASE 4 — Services & Dependency Injection
Step 18  src/app/services/logger.ts                  Service + providedIn: 'root' & inject()
Step 19  src/app/                                    Hierarchical injectors & component-level DI
Step 20  src/app/services/posts.ts                   HttpClient & observables (provideHttpClient)

PHASE 5 — Routing
Step 21  src/app/app.routes.ts                       RouterOutlet, routerLink, basic routes
Step 22  src/app/                                    Route params & ActivatedRoute
Step 23  src/app/                                    Lazy loading with loadComponent
Step 24  src/app/guards/                             Route guards (CanActivate)

PHASE 6 — Forms
Step 25  src/app/pages/forms-demo/                   Template-driven forms (NgModel + ngForm)
Step 26  src/app/pages/forms-demo/                   Reactive forms (FormGroup, validators)

PHASE 7 — RxJS, Signals & state management
Step 27  src/app/                                    RxJS deep dive — operators, Subject, BehaviorSubject
Step 28  src/app/                                    Signals deep dive — interop with RxJS
Step 29  src/app/state/                              Service-based store pattern

PHASE 8 — Production concerns
Step 30  src/app/interceptors/auth-interceptor.ts    Functional HTTP interceptor
Step 31  src/app/                                    Unit testing components & services

PHASE 9 — Capstone: Blogging app
Step 32  src/app/features/blog/                      Capstone: routes, layout, mock API
Step 33  src/app/features/auth/                      Capstone: auth + guards
Step 34  src/app/features/blog/                      Capstone: detail page
Step 35  src/app/features/blog/                      Capstone: create / edit / delete
Step 36  src/app/                                    Capstone: polish & error handler
```

> Run `git log --oneline --reverse` to see every step in order.

---

## Big picture: how Angular thinks

Angular is a **framework**, not a library. It ships its own router, HTTP client, forms system, animations, RxJS-based async layer, and a CLI on top. Fewer choices to make; more opinions to follow.

Three pillars sit underneath everything below:

1. **Components are TypeScript classes** decorated with `@Component`. State lives on the instance; the template is a separate HTML file (or string).
2. **Templates are compiled**, not interpreted. The compiler statically analyses bindings, types, and control flow — many bugs become compile errors.
3. **Dependency injection is built in.** Services are typed; components ask for them by class. There's no provider tree to wrap manually.

> *Coming from React, briefly:* React is a library; Angular is a framework. JSX is JavaScript with HTML; Angular templates are a separate compiled language. `useState` re-runs the function; signals don't. `useContext` is approximate; Angular DI is type-driven and hierarchical. The rest of this README assumes those four shifts and won't repeat them.

---

## Project structure

```
angular-craftbook/
├── README.md                            ← you are here
├── angular.json                         ← CLI build/serve/test config (rarely edited)
├── package.json
├── tsconfig.json / .app.json / .spec.json
├── public/
│   └── favicon.ico                      ← assets served as-is
└── src/
    ├── main.ts                          ← bootstraps App with appConfig
    ├── index.html                       ← <app-root /> mount point
    ├── styles.scss                      ← global styles
    └── app/
        ├── app.ts / .html / .scss        ← root shell: navbar + <router-outlet>
        ├── app.config.ts                 ← app-level providers (router, HttpClient, ErrorHandler)
        ├── app.routes.ts                 ← route table (eager + lazy)
        ├── app.spec.ts
        │
        ├── error-handler.ts              ← global ErrorHandler                 (Step 36)
        │
        ├── components/                   ← reusable presentational components
        │   ├── counter/                    Counter — signal/computed/lifecycle (Steps 6, 8, 9)
        │   ├── greeting/                   @Input + @Output                    (Steps 10, 11)
        │   ├── card/                       Content projection / encapsulation  (Steps 12, 13)
        │   └── scoped-counter/             Component-level DI                  (Step 19)
        │
        ├── directives/
        │   └── highlight.ts              ← appHighlight attribute directive    (Step 14)
        │
        ├── pipes/
        │   ├── truncate-pipe.ts          ← custom pure pipe                    (Step 16)
        │   └── time-now-pipe.ts          ← impure pipe demo                    (Step 17)
        │
        ├── services/                     ← app-wide injectables (providedIn:'root')
        │   ├── logger.ts                   in-memory log buffer                (Step 18)
        │   ├── posts.ts                    HttpClient wrapper                  (Step 20)
        │   └── local-counter.ts            component-scoped service            (Step 19)
        │
        ├── state/
        │   └── favorites-store.ts        ← signal-based store pattern          (Step 29)
        │
        ├── guards/
        │   └── auth-guard.ts             ← functional CanActivate (demo)       (Step 24)
        │
        ├── interceptors/
        │   └── auth-interceptor.ts       ← functional HTTP interceptor         (Step 30)
        │
        ├── pages/                        ← route-targeted view components
        │   ├── home/                       all Steps 2–20 demos in one page
        │   ├── about/                      lazy-loaded marketing page          (Step 23)
        │   ├── admin/                      auth-guarded page                   (Step 24)
        │   ├── post-detail/                /posts/:id with route param         (Step 22)
        │   ├── forms-demo/                 template-driven + reactive forms    (Steps 25, 26)
        │   └── rx-demo/                    RxJS + Signals playground           (Steps 27, 28)
        │
        └── features/                     ← capstone — end-to-end vertical slices
            ├── auth/
            │   ├── auth.service.ts         signal-backed user store            (Step 33)
            │   ├── auth.guard.ts           returnTo redirect guard             (Step 33)
            │   └── login.ts                login page (reactive form)          (Step 33)
            └── blog/
                ├── blog.service.ts         in-memory CRUD mock API             (Step 32)
                ├── blog-list.ts            list view at /blog                  (Step 32)
                ├── blog-detail.ts          detail view at /blog/:slug          (Step 34)
                └── blog-edit.ts            shared create/edit form             (Step 35)
```

**Reading the layout:**

- **`components/`** holds *reusable* UI building blocks — pure presentation, no routing.
- **`pages/`** holds components mounted by the **app-level** router. Most are demos for the early steps.
- **`features/`** holds *self-contained vertical slices* — a feature owns its service, components, and (where useful) its own guards. The capstone follows this pattern; for a real app, this is the layout that scales.
- **`services/`, `state/`, `guards/`, `interceptors/`** are cross-cutting — used from anywhere. The split is by *role*, not by feature.

> **Convention**: Angular CLI v17+ no longer adds `.service.ts` / `.directive.ts` / `.pipe.ts` suffixes by default. File names are just `logger.ts`, `highlight.ts`, etc. — the role is implied by the directory.

---

## Step-wise concept guide

### Phase 0 — Setup

#### Step 0 — Project scaffold

```bash
npm install -g @angular/cli
ng new angular-craftbook --routing --style=scss --ssr=false --skip-git
```

The CLI scaffolds a runnable project. Key files:

- `src/main.ts` — the entry point that bootstraps the root component.
- `src/app/app.ts` / `app.html` / `app.scss` — the root `App` component.
- `src/app/app.config.ts` — application-level providers (router, HttpClient, error handlers).
- `src/app/app.routes.ts` — the route table.
- `angular.json` — build/test configuration. You rarely touch this directly.

#### Step 1 — Project README and roadmap

The roadmap above is the master plan. Each step is one commit; checking out a commit puts the project at exactly that state.

---

### Phase 1 — Foundations

#### Step 2 — Interpolation `{{ }}`

Inject a value from the component class into the template:

```html
<h1>{{ title() }}</h1>
<p>2 + 2 = {{ 2 + 2 }}</p>
<p>{{ title().toUpperCase() }}</p>
```

The expression is a **restricted JavaScript subset**: no assignments, no `new`, no `;`, no `++`. Angular evaluates it against the component instance and renders the result.

#### Step 3 — Property binding `[prop]="expr"`

```html
<img [src]="logoUrl" />
<button [disabled]="buttonDisabled">…</button>
<span [class]="highlightClass">…</span>
```

Brackets mean "evaluate the right side as a TypeScript expression and assign it to the DOM **property**." Without brackets, the value is treated as a literal string. `[disabled]="false"` correctly does nothing; `disabled="false"` disables the button (the string `"false"` is truthy as an attribute).

For attributes that have no DOM property: `[attr.aria-label]="..."`. For classes/styles: `[class.foo]="bool"`, `[style.color]="expr"`.

#### Step 4 — Event binding `(event)="handler($event)"`

```html
<button (click)="handleClick()">Click me</button>
<input (keydown)="handleKeydown($event)" />
```

Parentheses bind a DOM event (lowercased name) to a method on the component. `$event` is the magic template-only variable holding the event object.

#### Step 5 — Two-way binding `[(ngModel)]`

```html
<input [(ngModel)]="username" name="username" />
```

The "banana in a box" syntax: sugar for `[ngModel]="x"` + `(ngModelChange)="x = $event"`. Requires `FormsModule` in the component's `imports` array. There are no controlled/uncontrolled inputs in Angular — two-way binding is built in.

#### Step 6 — Signals, `computed`, `effect`

Signals are Angular's modern reactive primitive (v17+). Read with a function call, write through methods.

```ts
count = signal(0);
doubled = computed(() => this.count() * 2);

increment() { this.count.update(n => n + 1); }
reset()     { this.count.set(0); }

constructor() {
  effect(() => console.log('count =', this.count()));
}
```

- `signal(initial)` — writable reactive cell. `count.set(5)`, `count.update(n => n+1)`, read with `count()`.
- `computed(fn)` — derived signal. Recomputes only when the signals it reads change.
- `effect(fn)` — side-effect that re-runs whenever any signal it reads changes. Must run in an injection context (constructor, field initializer). Auto-cleans on destroy.
- `untracked(fn)` — read a signal *without* registering it as a dependency. Use inside `effect()` to break write-causes-re-run loops.

> *Coming from React:* a signal is closer to MobX's `observable` than to `useState`. Reads are tracked at call sites; writes don't re-run the whole component function. `computed()` ≈ `useMemo` without a dependency array.

#### Step 7 — Built-in control flow `@if`, `@for`, `@switch`

Compiler-level template control flow. No imports needed.

```html
@if (isLoggedIn()) { Welcome! } @else { Please log in }

@for (fruit of fruits(); track fruit.id) {
  <li>{{ fruit.name }}</li>
} @empty {
  <li>No fruits</li>
}

@switch (status()) {
  @case ('idle')    { ⚪ idle }
  @case ('loading') { ⏳ loading }
  @case ('success') { ✅ success }
}
```

`track` in `@for` is required — Angular uses it to identify items across renders, the same way React's `key` does. Use a stable id; never the loop index for re-orderable lists.

The legacy structural directives `*ngIf`, `*ngFor`, `*ngSwitch` still work but are no longer recommended.

---

### Phase 2 — Components deep dive

#### Step 8 — `ng generate component` and standalone components

```bash
ng generate component components/counter
```

The CLI scaffolds four files (`.ts`, `.html`, `.scss`, `.spec.ts`) and emits a working component:

```ts
@Component({
  selector: 'app-counter',
  imports: [],                       // explicit dependencies
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class Counter { /* ... */ }
```

Modern Angular components are **standalone** — no `NgModule` registration. To use a component elsewhere, import the class and add it to the parent's `imports` array, then drop `<app-counter />` in the template. The selector comes from the `@Component` decorator.

#### Step 9 — Lifecycle hooks

| Hook | Runs when |
|---|---|
| `ngOnInit` | Once, after first inputs are set. The right place for one-shot init. |
| `ngOnChanges(changes)` | Every time an `@Input`/`input()` changes. |
| `ngAfterViewInit` | Once, after the view (and children) are rendered. |
| `ngOnDestroy` | Once, before the component is removed. |

Implement the matching interface (`OnInit`, `OnDestroy`, …) so the compiler verifies your method signature.

**Modern alternative — `DestroyRef`:** instead of implementing `OnDestroy`, register cleanup callbacks anywhere:

```ts
constructor() {
  inject(DestroyRef).onDestroy(() => clearInterval(handle));
}
```

Composes better than the interface — useful inside helper functions and `effect`s.

#### Step 10 — `@Input` (signal-based)

```ts
readonly name = input('stranger');                              // optional, default
readonly mood = input.required<'happy' | 'neutral' | 'grumpy'>(); // required at compile time
readonly tags = input<string[]>([], { transform: v => v });     // transform on assignment
```

Reads are signal calls (`this.name()`); template reads are too (`{{ name() }}`). The compiler auto-tracks them inside templates and `computed()`.

Parent passes values:

```html
<app-greeting [name]="username || 'friend'" mood="happy" />
```

The bracket distinction matters: `mood="happy"` passes the literal string `"happy"`; `[mood]="moodVar"` evaluates the expression. Forget the brackets and you'll pass the string `"moodVar"`.

The legacy `@Input() name = ''` decorator still works.

#### Step 11 — `@Output` / `output()`

```ts
readonly greet = output<string>();
sayHi() { this.greet.emit(`Hi from ${this.name()}!`); }
```

Parent listens with `(greet)="onGreet($event)"`. Outputs are emitter refs, not signals. Naming convention: present-tense verb (`save`, `select`), no `on` prefix.

#### Step 12 — Content projection with `<ng-content>`

`<ng-content>` is the slot where children get inserted. Multi-slot via the `select` attribute:

```html
<!-- card.html -->
<header><ng-content select="[card-title]" /></header>
<div class="body"><ng-content /></div>            <!-- default slot -->
<footer><ng-content select="[card-actions]" /></footer>
```

```html
<!-- usage -->
<app-card>
  <h3 card-title>Did you know?</h3>
  <p>Body paragraph</p>
  <button card-actions>OK</button>
</app-card>
```

`select` accepts any CSS selector — element, class, attribute. Anything that doesn't match a named slot lands in the default `<ng-content />`.

#### Step 13 — `ViewEncapsulation` and `:host`

Component styles are scoped by default. Three modes via `@Component({ encapsulation: ... })`:

| Mode | Behavior |
|---|---|
| `Emulated` (default) | Selectors get rewritten with `_ngcontent-…` attributes. Looks like Shadow DOM, works without it. |
| `None` | Styles leak globally. Useful for theming third-party libs. |
| `ShadowDom` | Real Shadow DOM — maximum isolation; global styles can't leak in. |

Inside a component's stylesheet:

- `:host` — the host element itself.
- `:host(.foo)` — the host when it has class `foo`.
- `::ng-deep` — pierce encapsulation (deprecated; use sparingly).

Most components benefit from `:host { display: block; }` so layout works as expected.

---

### Phase 3 — Directives & Pipes

#### Step 14 — Custom attribute directive

A directive is a component without a template — it adds behaviour to an existing element.

```ts
@Directive({ selector: '[appHighlight]' })
export class Highlight {
  readonly colour = input<string>('#fff3a3', { alias: 'appHighlight' });
  private host = inject(ElementRef<HTMLElement>);

  @HostListener('mouseenter') onEnter() {
    this.host.nativeElement.style.backgroundColor = this.colour();
  }
  @HostListener('mouseleave') onLeave() {
    this.host.nativeElement.style.backgroundColor = '';
  }
}
```

- `@HostListener('event')` — wire a DOM event on the host element.
- `@HostBinding('attr.aria-pressed')` — bind a host attribute/property/class to a class field.
- The selector pattern `[appHighlight]` matches any element carrying that attribute. Selectors can also be element names (`'app-foo'`) or classes (`'.foo'`).

#### Step 15 — Built-in pipes

Pipes are pure transforms in the template. Names are camelCase; arguments come after `:`. Chain left to right.

```html
{{ now    | date }}
{{ now    | date:'fullDate' }}
{{ price  | currency:'USD' }}
{{ price  | currency:'EUR':'symbol':'1.0-0' }}
{{ ratio  | percent:'1.1-1' }}
{{ name   | titlecase }}
{{ user   | json }}
{{ posts$ | async }}                         <!-- subscribes + auto-unsubscribes -->
```

Built-in: `date`, `currency`, `decimal`, `percent`, `uppercase`, `lowercase`, `titlecase`, `slice`, `json`, `keyvalue`, `async`. The `async` pipe is the killer feature — it subscribes to an Observable, renders the latest emission, and cleans up on destroy.

#### Step 16 — Custom pipe

```ts
@Pipe({ name: 'truncate' })
export class TruncatePipe implements PipeTransform {
  transform(value: string | null, max = 30, ellipsis = '…'): string {
    if (value == null) return '';
    if (value.length <= max) return value;
    return value.slice(0, max).trimEnd() + ellipsis;
  }
}
```

The first argument is the value left of the `|`; later args come from `:arg1:arg2`. Add the pipe class to the parent component's `imports` array, then use it in templates.

#### Step 17 — Pure vs impure pipes

| | Pure (default) | Impure (`pure: false`) |
|---|---|---|
| Re-runs when | Input identity changes | Every change-detection cycle |
| Performance | Memoized — cheap | Hot — expensive |
| Use for | Stateless transforms | Async / time-based / mutable inputs |

The `async` pipe is impure under the hood (it has to react to async emissions). For your own reactive values, prefer signals + `computed()` over impure pipes.

---

### Phase 4 — Services & Dependency Injection

#### Step 18 — Service + `providedIn` + `inject()`

A service is a class with `@Injectable()`. Where you register it controls who shares the instance.

```ts
@Injectable({ providedIn: 'root' })
export class Logger {
  private _entries = signal<LogEntry[]>([]);
  readonly entries = this._entries.asReadonly();

  log(message: string, level = 'info') {
    this._entries.update(es => [...es, { level, message, at: new Date() }]);
  }
}
```

| Provider | Scope |
|---|---|
| `providedIn: 'root'` | App-wide singleton, tree-shakable. The default. |
| `providers: [MyService]` on a `@Component` | One instance per matching component subtree. |
| `providedIn: 'platform'` | Across multiple Angular apps on the same page. Rare. |

**Injection styles:**

```ts
private logger = inject(Logger);              // modern, preferred
constructor(private logger: Logger) {}         // legacy, still works
```

`inject()` is required inside functional guards, interceptors, and resolvers. It only works inside an *injection context* — class field initializers, constructors, factories.

> *Coming from React:* there's no real React analogue. Context lets you share a value across the tree, but Angular DI is type-driven (you ask for `Logger`, you get a `Logger`), hierarchical, and tree-shakable, with no provider component to wrap your app.

#### Step 19 — Hierarchical DI

Component-level providers create one instance per matching component subtree:

```ts
@Component({
  selector: 'app-scoped-counter',
  providers: [LocalCounter],          // fresh instance per <app-scoped-counter>
})
export class ScopedCounter {
  readonly counter = inject(LocalCounter);
}
```

When a component asks for a service, Angular walks up the element tree until it finds a provider — so component-scoped providers naturally override root-level ones for that subtree. Two siblings each declaring `providers: [LocalCounter]` get independent state.

#### Step 20 — `HttpClient` and observables

Register `HttpClient` once in `app.config.ts`:

```ts
provideHttpClient(withFetch())
```

A typed wrapper around fetch:

```ts
@Injectable({ providedIn: 'root' })
export class Posts {
  private http = inject(HttpClient);
  list() { return this.http.get<Post[]>('https://jsonplaceholder.typicode.com/posts'); }
}
```

`http.get<T>(...)` returns a typed `Observable<T>` — **cold**, so nothing fires until something subscribes. The cleanest consumer is the `async` pipe in the template:

```html
@if (posts$ | async; as posts) {
  <p>{{ posts.length }} loaded.</p>
} @else {
  <p>Loading…</p>
}
```

For one-shot fetches in code, `subscribe()` once — the observable completes after one emission, no manual unsubscribe needed.

---

### Phase 5 — Routing

#### Step 21 — `RouterOutlet`, `routerLink`, and the route table

`provideRouter(routes)` wires up the router. Routes are matched top-to-bottom; first match wins.

```ts
export const routes: Routes = [
  { path: '',      component: Home,  title: 'Home' },
  { path: 'about', component: About, title: 'About' },
  { path: '**',    redirectTo: '' },           // wildcard fallback
];
```

The shell template:

```html
<nav>
  <a routerLink="/"      routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
  <a routerLink="/about" routerLinkActive="active">About</a>
</nav>
<router-outlet />
```

`routerLink` produces SPA-style navigation (no full page reload). `routerLinkActive="active"` adds the class when the link's URL matches the current route.

#### Step 22 — Route params

`:slug` and `:id` are dynamic segments. Read them via `ActivatedRoute`:

```ts
private route = inject(ActivatedRoute);
private posts = inject(Posts);

readonly post$ = this.route.paramMap.pipe(
  switchMap(p => this.posts.get(Number(p.get('id')))),
);
```

`paramMap` is an Observable — params can change without remounting the component (e.g. `/posts/1` → `/posts/2`). `switchMap` cancels the previous in-flight request when a new one starts — exactly the right operator for "refetch on input change."

#### Step 23 — Lazy loading with `loadComponent`

```ts
{
  path: 'about',
  loadComponent: () => import('./pages/about/about').then(m => m.About),
}
```

The component (and everything it transitively imports) ships in a separate chunk that downloads only when the user navigates to the route. Open DevTools → Network → click the lazy link to watch a new chunk fetch.

#### Step 24 — Functional route guards

```ts
export const authGuard: CanActivateFn = (_route, state) => {
  const router = inject(Router);
  if (isAuthed()) return true;
  return router.createUrlTree(['/login'], { queryParams: { returnTo: state.url } });
};
```

Return `true` to allow, `false` to silently block, or a `UrlTree` to redirect (works without throwing). Wire up:

```ts
{ path: 'admin', canActivate: [authGuard], component: Admin }
```

Guard variants: `CanActivate`, `CanActivateChild`, `CanDeactivate`, `CanMatch` (to gate route matching), and `Resolve` (to pre-fetch data).

---

### Phase 6 — Forms

Two parallel APIs. Pick one per form — don't mix.

#### Step 25 — Template-driven forms

The model lives in the template; Angular silently builds an `NgForm` you can grab with a template reference:

```html
<form #f="ngForm" (ngSubmit)="onSubmit(f)">
  <input
    name="email"
    [(ngModel)]="email"
    required
    email
    #emailField="ngModel" />
  @if (emailField.touched && emailField.invalid) {
    <small>Enter a valid email.</small>
  }
  <button type="submit" [disabled]="f.invalid">Submit</button>
</form>
```

Validation comes from HTML5 attributes (`required`, `minlength`, `email`, `pattern`). Quick to write, harder to test or compose dynamic fields with.

#### Step 26 — Reactive forms

The model lives in TypeScript; the template binds by control name:

```ts
private fb = inject(FormBuilder);

readonly profile = this.fb.nonNullable.group({
  handle: ['', [Validators.required, Validators.pattern(/^[a-z0-9_]+$/)]],
  bio:    ['', [Validators.maxLength(140)]],
  notify: this.fb.nonNullable.group({
    email: [true],
    sms:   [false],
  }),
});
```

```html
<form [formGroup]="profile" (ngSubmit)="submit()">
  <input formControlName="handle" />
  <fieldset formGroupName="notify">
    <input type="checkbox" formControlName="email" />
  </fieldset>
</form>
```

Strongly typed (`nonNullable` gives non-undefined values), easy to unit-test, easy to build dynamic fields, plays well with cross-field validators. More ceremony for trivial forms.

---

### Phase 7 — RxJS, Signals, state management

#### Step 27 — RxJS subjects and operators

| Type | Holds current value? | Late subscribers see |
|---|---|---|
| `Observable` | No | Future emissions |
| `Subject` | No | Future emissions |
| `BehaviorSubject(seed)` | Yes | Current value, then future |
| `ReplaySubject(n)` | No (replays buffer) | Last *n* emissions, then future |
| `AsyncSubject` | No | Final value on complete |

Operator quick map:

| Operator | What it does |
|---|---|
| `map` / `filter` | Per-emission transform / drop |
| `debounceTime(ms)` | Wait for quiet — perfect for typed input |
| `distinctUntilChanged` | Drop consecutive duplicates |
| `switchMap` | Cancel previous inner subscription on new emission |
| `mergeMap` / `concatMap` | Don't cancel — run in parallel / serially |
| `scan` | Like `Array.reduce` over emissions |
| `shareReplay(1)` | Multi-cast + remember last (cheap caching) |
| `takeUntilDestroyed()` | Auto-unsubscribe on component destroy |

A real search input — debounced, deduped, cancellable:

```ts
this.searchResults$ = toObservable(this.query).pipe(
  map(q => q.trim().toLowerCase()),
  debounceTime(250),
  distinctUntilChanged(),
  switchMap(q => this.posts.list().pipe(map(ps => ps.filter(p => p.title.includes(q))))),
);
```

#### Step 28 — Signals deep dive and RxJS interop

From `@angular/core/rxjs-interop`:

```ts
const obs$ = toObservable(mySignal);                                 // signal → Observable
const sig  = toSignal(myObservable$, { initialValue: defaultValue }); // Observable → Signal
```

Inside `effect()`, write back to a signal without re-triggering yourself by wrapping the write in `untracked`:

```ts
effect(() => {
  const value = this.tagline();
  localStorage.setItem('tagline', value);
  untracked(() => this.saves.update(n => n + 1));
});
```

**When to choose what:**

- **Signals** — synchronous, component-local state, derivations, template reads.
- **RxJS** — multi-event streams: HTTP, websockets, debounced inputs, cancellation.

Interop bridges them; you don't have to pick one for the whole app.

#### Step 29 — Service-based store (signals)

For most apps, a hand-rolled signal store is enough — no library needed:

```ts
@Injectable({ providedIn: 'root' })
export class FavoritesStore {
  private _ids = signal<Set<number>>(new Set());
  readonly ids   = this._ids.asReadonly();              // public read-only
  readonly count = computed(() => this._ids().size);    // selector

  toggle(id: number) {
    this._ids.update(set => {
      const n = new Set(set);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  }
}
```

Four ingredients: private writable signal (state), `.asReadonly()` (encapsulation), `computed()` (selectors), methods (actions). For larger apps, look at **NgRx Store**, **NgRx SignalStore**, or **NGXS** — but don't reach for them until the hand-rolled pattern starts to hurt.

---

### Phase 8 — Production concerns

#### Step 30 — Functional HTTP interceptor

Cross-cutting middleware for every HTTP request. Modern functional form:

```ts
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const cloned = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  return next(cloned);
};
```

Wire up in `app.config.ts`:

```ts
provideHttpClient(withFetch(), withInterceptors([authInterceptor]))
```

`HttpRequest` is immutable — always `req.clone({...})` to modify. Common use cases: auth headers, logging, retry/backoff, error normalization, loading indicators.

#### Step 31 — Testing

Vitest is the default runner (Karma is gone in v17+). Three patterns to know:

**Pure class — no fixture:**

```ts
const pipe = new TruncatePipe();
expect(pipe.transform('hello world', 5)).toBe('hello…');
```

**Service with DI:**

```ts
TestBed.configureTestingModule({});
const store = TestBed.inject(FavoritesStore);
```

**Component with required inputs:**

```ts
const fixture = TestBed.createComponent(Greeting);
fixture.componentRef.setInput('mood', 'happy');     // required input
fixture.detectChanges();
```

**Directive — wrap in a host component:**

```ts
@Component({ imports: [Highlight], template: `<p [appHighlight]="'#abcdef'">x</p>` })
class HostCmp {}

const fixture = TestBed.createComponent(HostCmp);
fixture.detectChanges();
fixture.nativeElement.querySelector('p').dispatchEvent(new Event('mouseenter'));
```

For HTTP, use `provideHttpClientTesting()` and `HttpTestingController` to assert on requests without hitting the network.

---

### Phase 9 — Capstone: Blogging app

The capstone bundles every prior concept into a single feature. Code lives under `src/app/features/`.

#### Step 32 — Feature scaffold + mock backend

`BlogService` holds an in-memory `signal<BlogPost[]>` and exposes `list / getBySlug / create / update / remove`. Real apps swap this for `HttpClient` calls; the API surface stays identical.

`BlogList` is a lazy-loaded route at `/blog` that reads `blog.posts()` and renders each entry with a `routerLink` to its detail page.

#### Step 33 — Auth + login + guard

`AuthService` exposes a `user` signal persisted in localStorage. `Login` is a reactive form that calls `auth.login(...)` and redirects to the `returnTo` query param. `blogAuthGuard` redirects unauthed users to `/login?returnTo=...`.

#### Step 34 — Blog detail

`BlogDetail` reads the `:slug` param, looks up the post via `switchMap`, and conditionally renders Edit/Delete buttons based on `auth.isAuthed()`.

#### Step 35 — Create / edit / delete

One `BlogEdit` component handles both `/blog/new` and `/blog/:slug/edit` — the slug param decides which mode. Both routes are auth-guarded; the create button on the list page falls back to login automatically. Order matters: `blog/new` must come before `blog/:slug` in the route table, otherwise `new` would match the slug param.

#### Step 36 — Polish: global `ErrorHandler`

```ts
@Injectable()
export class AppErrorHandler implements ErrorHandler {
  private logger = inject(Logger);
  handleError(error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    this.logger.log(`UNCAUGHT: ${message}`, 'error');
    console.error(error);
  }
}
```

Wire up in `app.config.ts`:

```ts
{ provide: ErrorHandler, useClass: AppErrorHandler }
```

This catches uncaught errors anywhere in the app — templates, lifecycle hooks, RxJS subscriptions without manual error handlers, HTTP. Send to Sentry / Datadog / your logger of choice.

---

## How to use this craftbook

1. Clone and `npm install`.
2. `git log --oneline --reverse` — read the steps in order.
3. For any step, `git checkout <commit-sha>` puts the project at exactly that state. Run `ng serve` to see it.
4. Each step's commit message names the file(s) it touched.
5. When you're done, `git checkout main` to get back to the latest state.

---

## Run

```bash
npm install
ng serve
# open http://localhost:4200
```

```bash
ng test           # vitest unit tests
ng build          # production build
ng generate ...   # scaffold new components/services/etc.
```

---

## What's next

You finished the craftbook. From here:

- **Server-side rendering** — `ng add @angular/ssr` adds Angular's SSR/SSG support.
- **Internationalisation** — `@angular/localize` and the `i18n` template attribute.
- **Animations** — `@angular/animations` for declarative state-based animations.
- **Material / CDK** — `@angular/material` for a vetted component library; `@angular/cdk` for the un-styled primitives behind it.
- **Real backend** — replace `BlogService`'s in-memory store with HttpClient calls to your API of choice.
- **NgRx** — for apps where the signal-based store pattern in Step 29 stops scaling, NgRx Store / SignalStore offer a more structured alternative.
