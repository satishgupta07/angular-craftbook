# Angular — Craftbook

A step-by-step learning journey through Angular, built as a single progressive project. Each commit in this repo is one step. Walk the `git log` from the first commit to the latest and you'll see Angular concepts unfold in dependency order.

If you already know React, the **Coming from React?** section below is your map. The mental models are different in important ways — once you internalize them, Angular stops feeling alien.

---

## Quick Reference

```
PHASE 0 — Setup
Step 0   ng new angular-craftbook                 Project scaffold
Step 1   README + theory                          Roadmap & React/Angular comparison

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
Step 14  src/app/directives/highlight.directive.ts   Custom attribute directive
Step 15  src/app/pipes/                              Built-in pipes (date, currency, async, json)
Step 16  src/app/pipes/truncate.pipe.ts              Custom pipe
Step 17  src/app/                                    Pure vs impure pipes

PHASE 4 — Services & Dependency Injection
Step 18  src/app/services/logger.service.ts          Service + providedIn: 'root' & inject()
Step 19  src/app/                                    Hierarchical injectors & component-level DI
Step 20  src/app/services/posts.service.ts           HttpClient & observables (provideHttpClient)

PHASE 5 — Routing
Step 21  src/app/app.routes.ts                       RouterOutlet, routerLink, basic routes
Step 22  src/app/                                    Route params & ActivatedRoute
Step 23  src/app/                                    Lazy loading with loadComponent
Step 24  src/app/guards/                             Route guards (CanActivate)

PHASE 6 — Forms
Step 25  src/app/forms/template-driven/              Template-driven forms (NgModel + ngForm)
Step 26  src/app/forms/reactive/                     Reactive forms (FormGroup, validators)

PHASE 7 — RxJS, Signals & state management
Step 27  src/app/                                    RxJS deep dive — operators, Subject, BehaviorSubject
Step 28  src/app/                                    Signals deep dive — interop with RxJS
Step 29  src/app/state/                              Service-based store pattern

PHASE 8 — Production concerns
Step 30  src/app/interceptors/auth.interceptor.ts    Functional HTTP interceptor
Step 31  src/app/                                    Unit testing components & services

PHASE 9 — Capstone: Blogging app
Step 32  src/app/features/blog/                      Capstone: routes, layout, mock API
Step 33  src/app/features/auth/                      Capstone: auth + guards + interceptor
Step 34  src/app/features/blog/                      Capstone: list & detail pages
Step 35  src/app/features/blog/                      Capstone: create / edit / delete
Step 36  src/app/                                    Capstone: polish & error boundaries
```

> Run `git log --oneline --reverse` to see every step in order.

---

## Coming from React?

Angular and React solve the same problem — *describe UI as a function of state* — but they make opposite trade-offs almost everywhere. Knowing where they diverge saves weeks of confusion.

### 1. Framework vs Library

**React** is a **library**. It renders UI. Routing, HTTP, forms, state management, build tooling — all of these are choices you bolt on (React Router, Axios, React Hook Form, Redux/Zustand, Vite/Next.js).

**Angular** is a **framework**. The Angular team ships a vertically integrated stack: `@angular/router`, `@angular/forms`, `@angular/common/http`, RxJS for async, the Angular CLI for tooling. There are fewer choices to make and less ecosystem fatigue, but you live inside Angular's opinions.

> **Mental shift:** Stop hunting for "the best Angular routing library." There is one. It's `@angular/router`. Same for HTTP, forms, animations.

### 2. Templates vs JSX

**React** uses **JSX** — JavaScript with HTML-like syntax. Logic and markup share the same expression language; you write `{items.map(i => <li>{i}</li>)}` directly in render.

**Angular** uses **HTML templates** with directives. The template is a separate language with its own syntax for control flow:

```html
<!-- React: JSX -->
{items.map(item => <li key={item.id}>{item.name}</li>)}

<!-- Angular: template + new control flow -->
@for (item of items; track item.id) {
  <li>{{ item.name }}</li>
}
```

Templates can't run arbitrary JavaScript — they support a restricted expression subset. This is by design: it lets the compiler statically analyze and AOT-compile your views into highly optimized code.

> **Mental shift:** A template is *not* JavaScript. `{{ }}` interpolation, `[prop]` for property binding, `(event)` for events, `[(ngModel)]` for two-way. Memorize the brackets.

### 3. Components: Composition vs Inheritance vs DI

In React, components are functions. State and effects are managed by **hooks** (`useState`, `useEffect`, `useContext`). Composition is the only mechanism — you compose hooks and components.

In Angular, components are **classes** decorated with `@Component`. They have lifecycle hooks as methods (`ngOnInit`, `ngOnDestroy`), and they receive collaborators (services, other components, the router) via **constructor injection** or the `inject()` function.

```ts
// React: hook composition
function Counter() {
  const [count, setCount] = useState(0);
  useEffect(() => { /* ... */ }, []);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}

// Angular: class + signal + DI
@Component({ selector: 'app-counter', template: `<button (click)="inc()">{{ count() }}</button>` })
export class Counter implements OnInit {
  private logger = inject(LoggerService);
  count = signal(0);
  ngOnInit() { this.logger.log('mounted'); }
  inc() { this.count.update(c => c + 1); }
}
```

### 4. State: Hooks vs Signals (and RxJS)

React's primitive is `useState`. Updates trigger a function-component re-run; React diffs the resulting tree against the previous virtual DOM.

Angular today has **three** state primitives, in roughly historical order:
- **Class fields** — plain `count = 0`. Mutations are picked up by Zone.js (see §6).
- **Signals** — `count = signal(0)`; `count.set(5)`; `count.update(c => c + 1)`. Read with `count()` (call-site reactivity). The recommended modern primitive — granular, predictable, no Zone.js dependency.
- **RxJS observables** — `count$ = new BehaviorSubject(0)`. Powerful for streams, async, cross-component pub/sub. Subscribed via the `async` pipe in templates or manually in code.

> **Mental shift:** Signals are *not* `useState`. They live on the class instance and persist across renders by default — there's no re-running the component function. Reads inside templates and `computed()` blocks are tracked automatically.

```ts
// React useState — re-runs the function each render
const [count, setCount] = useState(0);
const doubled = count * 2;             // recomputed every render

// Angular signals — never re-runs the class
count = signal(0);
doubled = computed(() => this.count() * 2);  // recomputed only when count changes
```

### 5. Dependency Injection: Context vs Angular DI

In React, sharing instances across the tree means `useContext`, prop drilling, or a global module. There's no built-in mechanism for "give me an instance of `LoggerService` configured for this part of the tree."

Angular has a **hierarchical DI container** built in. Services declare where they live (`providedIn: 'root'` for app-wide singleton, or scoped to a component or route). Components ask for them by type:

```ts
// Service — singleton across the whole app
@Injectable({ providedIn: 'root' })
export class LoggerService { log(msg: string) { console.log(msg); } }

// Anywhere in any component or service
private logger = inject(LoggerService);
```

DI is the secret sauce of Angular testability and modularity. There is no direct React analogue — `useContext` is the closest, but Angular's resolver supports type-based lookup, hierarchical overrides, and tree-shakable providers.

> **Mental shift:** Don't `new Service()`. Always `inject(Service)` (or take it as a constructor parameter). Let the DI container hand you an instance.

### 6. Change detection: Virtual DOM vs Zone.js vs Signals

React rebuilds a virtual DOM tree on every state change and diffs it against the previous tree. The diff drives the minimal set of real DOM updates. You opt out of unnecessary work with `React.memo`, `useMemo`, `useCallback`.

Angular historically used **Zone.js** — a monkey-patched version of every async API in the browser. After any async event (click, timeout, HTTP), Angular runs **change detection**: walks the component tree, checks every binding expression, updates the DOM where values changed. You opt out with `ChangeDetectionStrategy.OnPush`.

Modern Angular (v17+) is migrating to **signal-based reactivity**: when a signal you read in a template changes, Angular schedules an update for *only the components that depend on it*. No tree walk, no Zone.js needed (Zoneless mode). This is conceptually closer to Solid.js or Vue 3 than to React.

```
React:        setState → schedule render → rebuild VDOM → diff → patch DOM
Angular:      event → Zone.js notices → CD walks component tree → patch DOM
Angular+Sig:  signal.set → only dependent views re-render → patch DOM
```

### 7. Side effects

| Concern | React | Angular |
|---|---|---|
| On mount | `useEffect(() => {}, [])` | `ngOnInit()` |
| On unmount | return cleanup from `useEffect` | `ngOnDestroy()` or `DestroyRef` |
| Reactive to value change | `useEffect(() => {}, [dep])` | `effect(() => /* reads signal */)` |
| Async data fetch | inside `useEffect` | observable + `async` pipe, or `inject(HttpClient)` in `ngOnInit` |

Angular `effect()` reads signals and re-runs only when *their* values change — no dependency array to maintain.

### 8. Routing

React Router is community-maintained and competes with Next.js / TanStack Router. Angular's `@angular/router` is canonical. Concepts map roughly:

| React Router | Angular Router |
|---|---|
| `<Routes>` + `<Route>` | `provideRouter(routes)` + `RouterOutlet` |
| `useParams()` | `inject(ActivatedRoute).snapshot.paramMap` |
| `useNavigate()` | `inject(Router).navigate(...)` |
| `<Link to="...">` | `<a [routerLink]="...">` |
| `loader` (data router) | resolvers + functional guards |
| `lazy()` | `loadComponent: () => import(...)` |

### 9. Forms

React: every input is **controlled** by component state. `value={x} onChange={e => setX(e.target.value)}`. Validation is hand-rolled or via React Hook Form / Formik.

Angular: two **first-class** form systems.
- **Template-driven** — `[(ngModel)]` in the template; Angular builds the form model implicitly. Good for simple forms.
- **Reactive forms** — `new FormGroup({ name: new FormControl('', Validators.required) })` in code; bind with `[formGroup]`. Better for complex forms, dynamic fields, custom validators.

### 10. HTTP

React: pick `fetch`, `axios`, `tanstack/query`, etc.

Angular: `HttpClient` is built in. Returns observables, integrates with the `async` pipe, and supports **interceptors** (cross-cutting middleware for auth, logging, retries) out of the box.

### 11. Tooling: CRA/Vite vs Angular CLI

React: pick a tool. Vite for SPAs, Next.js for SSR/RSC, Remix, etc.

Angular CLI is one tool that owns build, dev server, code generation, testing, deployment, schematics. `ng generate component foo` writes the component, the spec file, the styles, *and* updates the parent's imports. `ng update @angular/core` runs migrations between versions automatically.

### 12. TypeScript

React works fine without TS. Angular is **TypeScript-first** — `.ts` everywhere, decorators, strict template type-checking. If TS feels heavy in React, expect it to feel heavier in Angular at first, but the payoff in refactoring safety is large.

---

## How to use this craftbook

1. Clone and `npm install`.
2. `git log --oneline --reverse` — read the steps in order.
3. For any step, `git checkout <commit-sha>` puts the project at exactly that state. Run `ng serve` to see it.
4. Read this README's roadmap above. Each step's commit message names the file(s) it touched.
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

