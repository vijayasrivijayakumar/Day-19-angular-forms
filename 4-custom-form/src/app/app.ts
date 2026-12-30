import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  PASSWORD_RULES, emailFormat, passwordMatch, passwordStrength,
  phoneFormat, uniqueUsername, usernameFormat,
} from './validators';

type Field = 'username' | 'email' | 'phone' | 'password' | 'confirmPassword';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly fb = inject(FormBuilder);

  readonly rules = PASSWORD_RULES;
  /** Predefined local list of usernames that are already taken. */
  readonly takenUsernames = ['admin', 'user', 'testuser', 'john_doe', 'priya'];
  readonly created = signal<{ username: string; email: string; phone: string } | null>(null);
  showPassword = false;

  readonly form = this.fb.nonNullable.group(
    {
      username: ['', [Validators.required, usernameFormat, uniqueUsername(() => this.takenUsernames)]],
      email: ['', [Validators.required, emailFormat]],
      phone: ['', [Validators.required, phoneFormat]],
      password: ['', [Validators.required, passwordStrength]],
      confirmPassword: ['', Validators.required],
    },
    { validators: passwordMatch },
  );

  passes(rule: (typeof PASSWORD_RULES)[number]): boolean {
    const value = this.form.controls.password.value;
    return !!value && rule.test(value);
  }

  error(name: Field): string {
    const control = this.form.controls[name];
    // Username errors appear while typing; other errors wait until the field is left.
    const show = control.touched || (name === 'username' && control.dirty);
    if (!show) return '';

    const errors = control.errors;
    if (errors?.['required']) {
      const labels: Record<Field, string> = {
        username: 'Username is required.',
        email: 'Email is required.',
        phone: 'Phone number is required.',
        password: 'Password is required.',
        confirmPassword: 'Please confirm your password.',
      };
      return labels[name];
    }
    if (errors?.['usernameFormat']) return 'Use 4-15 letters, numbers or _, starting with a letter.';
    if (errors?.['usernameTaken']) return 'This username is already taken.';
    if (errors?.['emailFormat']) return 'Enter a valid email, like name@example.com.';
    if (errors?.['phoneFormat']) return 'Use the format +91 9876543210.';
    if (errors?.['passwordStrength']) return 'Password does not meet all the rules below.';
    if (name === 'confirmPassword' && this.form.hasError('passwordMismatch')) {
      return 'Passwords do not match.';
    }
    return '';
  }

  onSubmit(formElement: HTMLFormElement): void {
    // Check again, in case the username list changed since it was typed.
    this.form.controls.username.updateValueAndValidity();
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      const first = (Object.keys(this.form.controls) as Field[]).find((n) => this.error(n));
      formElement.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }
    const { username, email, phone } = this.form.getRawValue();
    this.takenUsernames.push(username);
    this.created.set({ username, email, phone });
    this.form.reset();
  }

  createAnother(): void {
    this.showPassword = false;
    this.created.set(null);
  }
}
