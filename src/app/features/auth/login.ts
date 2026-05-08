import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  template: `
    <section class="login">
      <h2>Log in</h2>
      <p class="muted">Any username works — this is a demo.</p>
      <form [formGroup]="form" (ngSubmit)="submit()">
        <label>
          Username
          <input type="text" formControlName="username" autocomplete="username" />
        </label>
        <button type="submit" [disabled]="form.invalid">Log in</button>
      </form>
    </section>
  `,
  styles: [`
    .login { max-width: 360px; margin: 3rem auto; padding: 1.5rem; background: #fff; border: 1px solid #e5e5e5; border-radius: 8px; }
    h2 { margin: 0 0 0.5rem; }
    .muted { color: #666; font-size: 0.85rem; margin-bottom: 1rem; }
    label { display: flex; flex-direction: column; gap: 0.25rem; margin-bottom: 0.75rem; }
    input { padding: 0.4rem 0.5rem; border: 1px solid #ccc; border-radius: 4px; font: inherit; }
    button { background: #0066cc; color: #fff; border: 0; padding: 0.5rem 1rem; border-radius: 5px; cursor: pointer; }
    button:disabled { background: #aaa; }
  `],
})
export class Login {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly form = this.fb.nonNullable.group({
    username: ['', [Validators.required, Validators.minLength(2)]],
  });

  submit() {
    if (this.form.invalid) return;
    this.auth.login(this.form.controls.username.value);
    const returnTo = this.route.snapshot.queryParamMap.get('returnTo') ?? '/blog';
    this.router.navigateByUrl(returnTo);
  }
}
