import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Employee, EmployeeService } from './employee.service';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, CurrencyPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly fb = inject(FormBuilder);
  readonly service = inject(EmployeeService);

  readonly departments = ['Engineering', 'Finance', 'Human Resources', 'Marketing', 'Sales'];
  readonly today = new Date().toLocaleDateString('en-CA'); // yyyy-mm-dd, local time
  readonly selectedId = signal('');
  readonly message = signal('');
  readonly demoResult = signal('');

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50),
      Validators.pattern(/^\p{L}[\p{L}\p{M} .'-]*$/u)]],
    email: ['', [Validators.required, Validators.email,
      Validators.pattern(/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/)]],
    phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
    department: ['', Validators.required],
    designation: ['', [Validators.required, Validators.pattern(/.*\S.*/)]],
    salary: [0, [Validators.required, Validators.min(100000), Validators.max(10000000)]],
    joiningDate: ['', Validators.required],
  });

  /** The saved values of the selected employee, used to detect and undo changes. */
  private original = this.form.getRawValue();

  constructor() {
    this.load(this.service.employees()[0].id);
  }

  get hasChanges(): boolean {
    return JSON.stringify(this.form.getRawValue()) !== JSON.stringify(this.original);
  }

  select(id: string): void {
    if (id === this.selectedId()) return;
    if (this.hasChanges && !confirm('Discard unsaved changes?')) return;
    this.load(id);
  }

  private load(id: string): void {
    const employee = this.service.getById(id);
    if (!employee) return;

    this.selectedId.set(id);
    this.message.set('');
    this.demoResult.set('');

    this.form.reset();
    // patchValue: the extra `id` property in the record is simply ignored.
    this.form.patchValue(employee);
    this.original = this.form.getRawValue();
  }

  resetChanges(): void {
    // setValue: needs a value for every control, so nothing can be missed.
    this.form.setValue(this.original);
    this.form.markAsPristine();
    this.form.markAsUntouched();
    this.message.set('');
    this.demoResult.set('');
  }

  demoPatchValue(): void {
    this.form.patchValue({ designation: 'Team Lead' });
    this.form.controls.designation.markAsDirty();
    this.message.set('');
    this.demoResult.set('patchValue({ designation }) worked: only Designation changed.');
  }

  demoSetValue(): void {
    this.message.set('');
    try {
      // Deliberately incomplete. The cast lets TypeScript compile it.
      this.form.setValue({ designation: 'Team Lead' } as ReturnType<typeof this.form.getRawValue>);
    } catch (error) {
      this.demoResult.set(
        `setValue({ designation }) threw an error and changed nothing, because it needs a value for every control. (${(error as Error).message})`,
      );
    }
  }

  error(name: keyof typeof this.form.controls, label: string): string {
    const control = this.form.controls[name];
    const errors = control.errors;
    if (!errors || !(control.touched || control.dirty)) return '';
    if (errors['required']) return `${label} is required.`;
    if (errors['minlength']) return 'Use at least 3 characters.';
    if (errors['maxlength']) return 'Use no more than 50 characters.';
    if (errors['min']) return 'Salary must be at least ₹1,00,000.';
    if (errors['max']) return 'Salary cannot exceed ₹1,00,00,000.';
    if (name === 'email') return 'Enter a valid email, like name@company.com.';
    if (name === 'phone') return 'Enter 10 digits starting with 6, 7, 8 or 9.';
    if (name === 'name') return 'Use letters, spaces, dots, apostrophes or hyphens.';
    return `${label} cannot be blank.`;
  }

  onSubmit(formElement: HTMLFormElement): void {
    this.demoResult.set('');
    // A date later than today is rejected here and by the input's max attribute.
    if (this.form.invalid || this.form.controls.joiningDate.value > this.today) {
      this.form.markAllAsTouched();
      formElement.querySelector<HTMLElement>('input.ng-invalid, select.ng-invalid')?.focus();
      return;
    }
    const value = this.form.getRawValue();
    const updated: Employee = { id: this.selectedId(), ...value, name: value.name.trim() };
    this.service.update(updated);
    this.load(updated.id);
    this.message.set(`${updated.name}'s record was updated.`);
  }
}
