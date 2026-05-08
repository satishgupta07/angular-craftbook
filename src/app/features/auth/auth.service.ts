import { Injectable, computed, signal } from '@angular/core';

export interface User {
  username: string;
}

const STORAGE_KEY = 'craftbook.auth.user';

/**
 * AuthService — capstone auth.
 *
 * Real apps would call an API; here we just persist a user object in
 * localStorage. The exposed `user` signal makes auth state reactive everywhere.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _user = signal<User | null>(this.read());

  readonly user = this._user.asReadonly();
  readonly isAuthed = computed(() => this._user() !== null);

  login(username: string) {
    const user = { username };
    this._user.set(user);
    this.write(user);
  }

  logout() {
    this._user.set(null);
    this.write(null);
  }

  private read(): User | null {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  }

  private write(user: User | null) {
    if (typeof localStorage === 'undefined') return;
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  }
}
