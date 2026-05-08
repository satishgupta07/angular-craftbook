import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BlogService } from './blog.service';
import { AuthService } from '../auth/auth.service';

/**
 * BlogEdit — handles both /blog/new and /blog/:slug/edit.
 *
 * The two routes share the same component; we just check the route's slug
 * param at construction to decide create vs edit.
 */
@Component({
  selector: 'app-blog-edit',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="page">
      <p><a routerLink="/blog">← all posts</a></p>
      <h2>{{ isEditing() ? 'Edit post' : 'New post' }}</h2>

      <form [formGroup]="form" (ngSubmit)="submit()" class="stack">
        <label>
          Title
          <input type="text" formControlName="title" />
          @if (form.controls.title.touched && form.controls.title.invalid) {
            <small class="err">Title is required.</small>
          }
        </label>

        <label>
          Body
          <textarea rows="6" formControlName="body"></textarea>
          @if (form.controls.body.touched && form.controls.body.invalid) {
            <small class="err">Body is required.</small>
          }
        </label>

        <div class="actions">
          <button type="submit" class="btn-primary" [disabled]="form.invalid">
            {{ isEditing() ? 'Save changes' : 'Publish' }}
          </button>
          <a routerLink="/blog" class="btn">Cancel</a>
        </div>
      </form>

      @if (errorMsg()) {
        <p class="err">{{ errorMsg() }}</p>
      }
    </section>
  `,
  styles: [`
    .page { max-width: 720px; margin: 1.5rem auto; padding: 0 1rem; }
    .stack { display: flex; flex-direction: column; gap: 0.75rem; }
    label { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.9rem; }
    input, textarea {
      padding: 0.45rem 0.6rem;
      border: 1px solid #ccc;
      border-radius: 4px;
      font: inherit;
    }
    .actions { display: flex; gap: 0.5rem; align-items: center; margin-top: 0.5rem; }
    .btn-primary {
      background: #0066cc; color: #fff; border: 0;
      padding: 0.5rem 1rem; border-radius: 5px; cursor: pointer;
    }
    .btn-primary:disabled { background: #aaa; cursor: not-allowed; }
    .btn {
      padding: 0.4rem 0.85rem; border-radius: 5px;
      text-decoration: none; background: #eef1f5; color: #1a1a1a;
    }
    .err { color: #b91c1c; font-size: 0.85rem; }
  `],
})
export class BlogEdit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly blog = inject(BlogService);
  private readonly auth = inject(AuthService);

  readonly slug = this.route.snapshot.paramMap.get('slug');
  readonly isEditing = signal(this.slug !== null);
  readonly errorMsg = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    body: ['', Validators.required],
  });

  constructor() {
    if (this.slug) {
      this.blog.getBySlug(this.slug).subscribe(post => {
        if (post) {
          this.form.patchValue({ title: post.title, body: post.body });
        } else {
          this.errorMsg.set(`Post "${this.slug}" not found.`);
        }
      });
    }
  }

  submit() {
    if (this.form.invalid) return;
    const { title, body } = this.form.getRawValue();

    if (this.slug) {
      const updated = this.blog.update(this.slug, { title, body });
      this.router.navigate(['/blog', updated?.slug ?? this.slug]);
    } else {
      const created = this.blog.create({
        title,
        body,
        author: this.auth.user()?.username ?? 'anonymous',
      });
      this.router.navigate(['/blog', created.slug]);
    }
  }
}
