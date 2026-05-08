import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

interface SignupForm {
  name: string;
  email: string;
  age: number | null;
  acceptTerms: boolean;
}

@Component({
  selector: 'app-forms-demo',
  imports: [FormsModule, JsonPipe],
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
}
