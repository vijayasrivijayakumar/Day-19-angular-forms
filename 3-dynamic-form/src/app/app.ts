import { Component, inject, signal } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

interface Qualification {
  degree: string;
  institution: string;
  passingYear: number;
  percentage: number;
}

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly fb = inject(FormBuilder);

  readonly minYear = 1950;
  readonly maxYear = new Date().getFullYear();
  readonly saved = signal(false);

  // The FormArray holds one FormGroup for each qualification.
  readonly form = this.fb.group({
    qualifications: this.fb.array([this.createQualification()]),
  });

  get qualifications() {
    return this.form.controls.qualifications;
  }

  /** Entries to display. Empty cards are left out. */
  get added(): Qualification[] {
    return (this.qualifications.getRawValue() as Qualification[]).filter(
      (q) => q.degree || q.institution || q.passingYear != null || q.percentage != null,
    );
  }

  createQualification() {
    return this.fb.group({
      degree: ['', [Validators.required, Validators.pattern(/.*\S.*/)]],
      institution: ['', [Validators.required, Validators.pattern(/.*\S.*/)]],
      passingYear: [null as number | null, [
        Validators.required,
        Validators.pattern(/^\d{4}$/),
        Validators.min(this.minYear),
        Validators.max(this.maxYear),
      ]],
      percentage: [null as number | null, [
        Validators.required,
        Validators.min(0),
        Validators.max(100),
      ]],
    });
  }

  addQualification(): void {
    this.saved.set(false);
    this.qualifications.push(this.createQualification());
  }

  removeQualification(index: number): void {
    this.saved.set(false);
    this.qualifications.removeAt(index);
  }

  error(index: number, field: string, label: string): string {
    const control = this.qualifications.at(index).get(field)!;
    const errors = control.errors;
    if (!errors || !control.touched) return '';
    if (errors['required']) return `${label} is required.`;
    if (field === 'passingYear') return `Enter a year from ${this.minYear} to ${this.maxYear}.`;
    if (field === 'percentage') return 'Enter a value from 0 to 100.';
    return `${label} cannot be blank.`;
  }

  onSubmit(formElement: HTMLFormElement): void {
    if (this.form.invalid || this.qualifications.length === 0) {
      this.saved.set(false);
      this.form.markAllAsTouched();
      formElement.querySelector<HTMLElement>('input.ng-invalid')?.focus();
      return;
    }
    this.saved.set(true);
  }

  onReset(): void {
    this.saved.set(false);
    this.qualifications.clear();
    this.qualifications.push(this.createQualification());
  }
}
