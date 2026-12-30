import { DatePipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MaxCharsDirective, PasswordMatchDirective } from './validators';

interface Registration {
  fullName: string;
  email: string;
  phone: string;
  gender: string;
  dob: string;
  password: string;
  confirmPassword: string;
}

const emptyModel = (): Registration => ({
  fullName: '',
  email: '',
  phone: '',
  gender: '',
  dob: '',
  password: '',
  confirmPassword: '',
});

/** Today's date in local time, as yyyy-mm-dd. */
function localToday(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule, DatePipe, MaxCharsDirective, PasswordMatchDirective],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  model = emptyModel();
  readonly today = localToday();
  readonly genders = ['Female', 'Male', 'Other'];

  // Letters in any language, plus spaces, dots, apostrophes and hyphens.
  readonly namePattern = /^\p{L}[\p{L}\p{M} .'-]*$/u;

  showPassword = false;
  readonly submitted = signal<Omit<Registration, 'password' | 'confirmPassword'> | null>(null);

  onSubmit(form: NgForm, formElement: HTMLFormElement): void {
    // The future-date check lives here as well as in the template.
    if (form.invalid || this.model.dob > this.today) {
      form.control.markAllAsTouched();
      formElement
        .querySelector<HTMLElement>('input.ng-invalid, .radios input.ng-invalid')
        ?.focus();
      return;
    }

    // Keep passwords out of the summary.
    const { password, confirmPassword, ...details } = this.model;
    this.submitted.set({ ...details, fullName: details.fullName.trim() });
  }

  startAgain(): void {
    this.model = emptyModel();
    this.showPassword = false;
    this.submitted.set(null);
  }
}
