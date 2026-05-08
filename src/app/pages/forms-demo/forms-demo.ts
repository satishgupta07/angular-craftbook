import { Component, inject, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import {
  FormBuilder,
  FormsModule,
  NgForm,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

interface SignupForm {
  name: string;
  email: string;
  age: number | null;
  acceptTerms: boolean;
}

@Component({
  selector: 'app-forms-demo',
  imports: [FormsModule, ReactiveFormsModule, JsonPipe],
  templateUrl: './forms-demo.html',
  styleUrl: './forms-demo.scss',
})
export class FormsDemo {
  // Step 25 — Template-driven form.
  //
  // The template binds each field with [(ngModel)] and `name="..."`. Angular
  // builds the form model from the template. We just hold the source-of-truth
  // object here.
  readonly model = signal<SignupForm>({
    name: '',
    email: '',
    age: null,
    acceptTerms: false,
  });

  lastSubmit = signal<SignupForm | null>(null);

  onSubmit(form: NgForm) {
    if (form.invalid) return;
    this.lastSubmit.set({ ...this.model() });
  }

  // Helper to update one field from the template — keeps the model immutable.
  patch<K extends keyof SignupForm>(key: K, value: SignupForm[K]) {
    this.model.update(m => ({ ...m, [key]: value }));
  }

  // Step 26 — Reactive form.
  //
  // FormBuilder is sugar over `new FormGroup({ name: new FormControl(...) })`.
  // The form model lives in TypeScript, fully typed; the template binds to it
  // by name. Validation is composable and synchronous/async-aware.
  private readonly fb = inject(FormBuilder);

  readonly profile = this.fb.nonNullable.group({
    handle: ['', [Validators.required, Validators.pattern(/^[a-z0-9_]+$/)]],
    bio: ['', [Validators.maxLength(140)]],
    notify: this.fb.nonNullable.group({
      email: [true],
      sms: [false],
    }),
  });

  reactiveSubmit = signal<typeof this.profile.value | null>(null);

  submitProfile() {
    if (this.profile.invalid) {
      this.profile.markAllAsTouched();
      return;
    }
    this.reactiveSubmit.set(this.profile.getRawValue());
  }

  resetProfile() {
    this.profile.reset();
    this.reactiveSubmit.set(null);
  }
}
