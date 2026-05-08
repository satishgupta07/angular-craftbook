import { Injectable, computed, signal } from '@angular/core';
import { delay, of } from 'rxjs';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  body: string;
  author: string;
  createdAt: string;
}

const SEED: BlogPost[] = [
  {
    id: '1',
    slug: 'hello-angular',
    title: 'Hello Angular',
    body: 'This is the first post. Angular ships a vertically integrated stack — router, HTTP, forms, RxJS.',
    author: 'ada',
    createdAt: '2026-04-22',
  },
  {
    id: '2',
    slug: 'signals-are-great',
    title: 'Signals are great',
    body: 'Granular reactivity without the dependency-array dance. Read with `count()`; write with `count.set(...)`.',
    author: 'grace',
    createdAt: '2026-04-30',
  },
  {
    id: '3',
    slug: 'why-templates',
    title: 'Why templates beat JSX (sometimes)',
    body: 'Templates are statically analyzable. The compiler can warn you about missing inputs, type errors and dead bindings.',
    author: 'ada',
    createdAt: '2026-05-04',
  },
];

/**
 * BlogService — the capstone's mock backend.
 *
 * Holds an in-memory list of posts in a writable signal. Real apps would call
 * HttpClient here; the API surface (list/get/create/update/remove) is identical,
 * so swapping in a real backend is a one-file change.
 *
 * Methods that "would" be async return wrapped Observables with a small delay
 * to simulate network latency — gives the UI a chance to show loading states.
 */
@Injectable({ providedIn: 'root' })
export class BlogService {
  private readonly _posts = signal<BlogPost[]>(SEED);
  readonly posts = this._posts.asReadonly();
  readonly count = computed(() => this._posts().length);

  list() {
    return of(this._posts()).pipe(delay(150));
  }

  getBySlug(slug: string) {
    const post = this._posts().find(p => p.slug === slug) ?? null;
    return of(post).pipe(delay(150));
  }

  create(input: Omit<BlogPost, 'id' | 'createdAt' | 'slug'>): BlogPost {
    const id = (Math.max(0, ...this._posts().map(p => Number(p.id))) + 1).toString();
    const slug = input.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const post: BlogPost = {
      id,
      slug,
      ...input,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    this._posts.update(ps => [post, ...ps]);
    return post;
  }

  update(slug: string, patch: Partial<Omit<BlogPost, 'id' | 'slug' | 'createdAt'>>): BlogPost | null {
    let updated: BlogPost | null = null;
    this._posts.update(ps =>
      ps.map(p => {
        if (p.slug === slug) {
          updated = { ...p, ...patch };
          return updated;
        }
        return p;
      }),
    );
    return updated;
  }

  remove(slug: string) {
    this._posts.update(ps => ps.filter(p => p.slug !== slug));
  }
}
