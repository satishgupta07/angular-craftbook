import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

/**
 * Posts — thin wrapper around the JSONPlaceholder REST API.
 *
 * HttpClient methods return cold Observables — nothing fires until *someone*
 * subscribes. The async pipe in templates is the easiest subscriber: it kicks
 * off the request when the template renders and unsubscribes on destroy.
 */
@Injectable({ providedIn: 'root' })
export class Posts {
  private readonly http = inject(HttpClient);
  private readonly base = 'https://jsonplaceholder.typicode.com';

  list(): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.base}/posts`);
  }

  get(id: number): Observable<Post> {
    return this.http.get<Post>(`${this.base}/posts/${id}`);
  }
}
