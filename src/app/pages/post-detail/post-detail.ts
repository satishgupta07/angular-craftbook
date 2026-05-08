import { Component, computed, inject } from '@angular/core';
import { AsyncPipe, TitleCasePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap, catchError, of } from 'rxjs';
import { Posts, type Post } from '../../services/posts';

@Component({
  selector: 'app-post-detail',
  imports: [AsyncPipe, TitleCasePipe, RouterLink],
  templateUrl: './post-detail.html',
  styleUrl: './post-detail.scss',
})
export class PostDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly posts = inject(Posts);

  // ActivatedRoute exposes `paramMap` as an observable (params can change without
  // remounting the component — e.g. /posts/1 → /posts/2). Convert to a signal for
  // ergonomic use in templates and `computed()`.
  readonly id = toSignal(this.route.paramMap, { initialValue: null });

  // Whenever the id changes, re-fetch the post. switchMap cancels the previous
  // in-flight request when a new one starts — exactly the right operator for
  // "refetch on input change" workflows.
  readonly post$ = this.route.paramMap.pipe(
    switchMap(p => {
      const id = Number(p.get('id'));
      return this.posts.get(id).pipe(catchError(() => of<Post | null>(null)));
    }),
  );

  readonly currentId = computed(() => this.id()?.get('id') ?? '?');
}
