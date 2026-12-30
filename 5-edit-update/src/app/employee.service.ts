import { Injectable, signal } from '@angular/core';

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  salary: number;
  joiningDate: string;
}

/** Local in-memory data store. Changes last until the page is refreshed. */
@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private readonly records = signal<Employee[]>([
    { id: 'EMP1001', name: 'Priya Sharma', email: 'priya@company.com', phone: '9876543210',
      department: 'Engineering', designation: 'Software Engineer', salary: 850000, joiningDate: '2023-06-12' },
    { id: 'EMP1002', name: 'Arjun Kumar', email: 'arjun@company.com', phone: '9123456780',
      department: 'Finance', designation: 'Financial Analyst', salary: 720000, joiningDate: '2022-01-17' },
    { id: 'EMP1003', name: 'Meena Ravi', email: 'meena@company.com', phone: '9988776655',
      department: 'Human Resources', designation: 'HR Manager', salary: 980000, joiningDate: '2020-09-01' },
  ]);

  readonly employees = this.records.asReadonly();

  /** Returns a copy, so editing never changes the stored record directly. */
  getById(id: string): Employee | undefined {
    const found = this.records().find((e) => e.id === id);
    return found && { ...found };
  }

  update(updated: Employee): void {
    this.records.update((list) => list.map((e) => (e.id === updated.id ? { ...updated } : e)));
  }
}
