import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AsyncPipe, DatePipe } from '@angular/common';
import { switchMap } from 'rxjs';
import { BlogService } from './blog.service';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-blog-detail',
  imports: [AsyncPipe, DatePipe, RouterLink],
  template: `
    <section class="page">
      <p><a routerLink="/blog">← all posts</a></p>

      @if (post$ | async; as post) {
        @if (post) {
          <h2>{{ post.title }}</h2>
          <p class="meta">by {{ post.author }} · {{ post.createdAt | date:'mediumDate' }}</p>
          <p>{{ post.body }}</p>

          @if (auth.isAuthed()) {
            <div class="actions">
              <a [routerLink]="['/blog', post.slug, 'edit']" class="btn">Edit</a>
              <button (click)="remove(post.slug)" class="btn danger">Delete</button>
            </div>
          }
        } @else {
          <p>Post not found.</p>
        }
      } @else {
        <p><em>Loading…</em></p>
      }
    </section>
  `,
  styles: [`
    .page { max-width: 720px; margin: 1.5rem auto; padding: 0 1rem; }
    .meta { color: #888; font-size: 0.9rem; }
    .actions { display: flex; gap: 0.5rem; margin-top: 1.5rem; }
    .btn { padding: 0.4rem 0.85rem; border-radius: 5px; text-decoration: none; background: #eef1f5; color: #1a1a1a; border: 0; cursor: pointer; font: inherit; }
    .btn:hover { background: #e0e5eb; }
    .btn.danger { background: #fee; color: #b91c1c; }
    .btn.danger:hover { background: #fdd; }
  `],
})
export class BlogDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly blog = inject(BlogService);
  readonly auth = inject(AuthService);

  readonly post$ = this.route.paramMap.pipe(
    switchMap(p => this.blog.getBySlug(p.get('slug') ?? '')),
  );

  remove(slug: string) {
    if (!confirm('Delete this post?')) return;
    this.blog.remove(slug);
    this.router.navigate(['/blog']);
  }
}
