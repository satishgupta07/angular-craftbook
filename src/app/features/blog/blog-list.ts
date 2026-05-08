import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BlogService } from './blog.service';

@Component({
  selector: 'app-blog-list',
  imports: [DatePipe, RouterLink],
  template: `
    <section class="page">
      <header class="page-head">
        <h2>Blog</h2>
        <a routerLink="/blog/new" class="btn-primary">+ New post</a>
      </header>

      <p class="muted">{{ blog.count() }} post(s).</p>

      @for (post of blog.posts(); track post.id) {
        <article class="entry">
          <h3>
            <a [routerLink]="['/blog', post.slug]">{{ post.title }}</a>
          </h3>
          <p class="meta">by {{ post.author }} · {{ post.createdAt | date:'mediumDate' }}</p>
          <p>{{ post.body }}</p>
        </article>
      } @empty {
        <p>No posts yet — be the first to <a routerLink="/blog/new">write one</a>.</p>
      }
    </section>
  `,
  styles: [`
    .page { max-width: 720px; margin: 1.5rem auto; padding: 0 1rem; }
    .page-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; }
    .muted { color: #666; font-size: 0.9rem; }
    .entry {
      background: #fff;
      border: 1px solid #e5e5e5;
      border-radius: 8px;
      padding: 1rem 1.25rem;
      margin-bottom: 0.75rem;
    }
    .entry h3 { margin: 0 0 0.25rem; }
    .entry h3 a { color: #0066cc; text-decoration: none; }
    .entry h3 a:hover { text-decoration: underline; }
    .meta { color: #888; font-size: 0.85rem; margin: 0 0 0.5rem; }
    .btn-primary {
      background: #0066cc; color: #fff; padding: 0.4rem 0.85rem;
      border-radius: 5px; text-decoration: none; font-size: 0.9rem;
    }
    .btn-primary:hover { background: #0055aa; }
  `],
})
export class BlogList {
  readonly blog = inject(BlogService);
}
