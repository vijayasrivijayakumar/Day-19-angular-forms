import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { dateRange, isoDate, uniqueId } from './validators';

interface Employee {
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  salary: number;
  joiningDate: string;
}

const DESIGNATIONS: Record<string, string[]> = {
  Engineering: ['Software Engineer', 'Senior Software Engineer', 'QA Engineer', 'Engineering Manager'],
  'Human Resources': ['HR Executive', 'Recruiter', 'HR Manager'],
  Finance: ['Accountant', 'Financial Analyst', 'Finance Manager'],
  Marketing: ['Marketing Executive', 'Content Strategist', 'Marketing Manager'],
  Sales: ['Sales Executive', 'Account Manager', 'Sales Manager'],
};

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, CurrencyPipe, DatePipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly fb = inject(FormBuilder);

  readonly employees = signal<Employee[]>([]);
  readonly message = signal('');
  readonly departments = Object.keys(DESIGNATIONS);
  readonly minSalary = 100000;
  readonly maxSalary = 10000000;
  readonly minDate = '2000-01-01';
  readonly maxDate = isoDate(90);

  // FormBuilder creates the FormGroup. `employeeId` uses an explicit FormControl.
  readonly form: FormGroup = this.fb.group({
    employeeId: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/^EMP\d{4}$/),
        uniqueId(() => this.employees().map((e) => e.employeeId)),
      ],
    }),
    name: ['', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(50),
      Validators.pattern(/^\p{L}[\p{L}\p{M} .'-]*$/u),
    ]],
    email: ['', [
      Validators.required,
      Validators.email,
      Validators.pattern(/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/),
    ]],
    phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
    department: ['', Validators.required],
    designation: [{ value: '', disabled: true }, Validators.required],
    salary: [null as number | null, [
      Validators.required,
      Validators.min(this.minSalary),
      Validators.max(this.maxSalary),
    ]],
    joiningDate: ['', [Validators.required, dateRange(this.minDate, this.maxDate)]],
  });

  constructor() {
    // Designation options depend on the chosen department.
    this.form.controls['department'].valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((department) => {
        const designation = this.form.controls['designation'];
        designation.reset('');
        department ? designation.enable() : designation.disable();
      });
  }

  get designations(): string[] {
    return DESIGNATIONS[this.form.controls['department'].value] ?? [];
  }

  get completed(): number {
    return Object.values(this.form.controls).filter((c) => c.valid).length;
  }

  get total(): number {
    return Object.keys(this.form.controls).length;
  }

  /** The message to show under a field, or an empty string. */
  error(name: string, label: string): string {
    const control = this.form.controls[name];
    const errors = control.errors;
    if (!errors || !control.touched) return '';

    if (errors['required']) return `${label} is required.`;
    if (errors['minlength']) return `Use at least ${errors['minlength'].requiredLength} characters.`;
    if (errors['maxlength']) return `Use no more than ${errors['maxlength'].requiredLength} characters.`;
    if (errors['min']) return 'Salary must be at least ₹1,00,000.';
    if (errors['max']) return 'Salary cannot exceed ₹1,00,00,000.';
    if (errors['duplicateId']) return 'This Employee ID is already registered.';
    if (errors['tooEarly']) return 'Joining date cannot be before 1 January 2000.';
    if (errors['tooLate']) return 'Joining date cannot be more than 90 days ahead.';

    const hints: Record<string, string> = {
      employeeId: 'Use EMP followed by 4 digits, like EMP1024.',
      name: "Use letters, spaces, dots, apostrophes or hyphens.",
      email: 'Enter a valid email, like name@company.com.',
      phone: 'Enter 10 digits starting with 6, 7, 8 or 9.',
    };
    return hints[name] ?? `${label} is invalid.`;
  }

  toUpperCase(): void {
    const id = this.form.controls['employeeId'];
    id.setValue(id.value.toUpperCase());
  }

  onSubmit(formElement: HTMLFormElement): void {
    this.message.set('');
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      formElement.querySelector<HTMLElement>('input.ng-invalid, select.ng-invalid')?.focus();
      return;
    }
    const employee = this.form.getRawValue() as Employee;
    this.employees.update((list) => [...list, { ...employee, name: employee.name.trim() }]);
    this.onReset();
    this.message.set(`${employee.name.trim()} was registered successfully.`);
  }

  onReset(): void {
    this.message.set('');
    this.form.reset({ employeeId: '', name: '', email: '', phone: '', department: '', salary: null, joiningDate: '' });
  }
}
