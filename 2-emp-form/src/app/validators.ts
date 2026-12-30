import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/** Date as yyyy-mm-dd in local time, optionally shifted by some days. */
export function isoDate(daysFromToday = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Custom validator: the joining date must fall inside the allowed range. */
export function dateRange(min: string, max: string): ValidatorFn {
  return ({ value }: AbstractControl): ValidationErrors | null => {
    if (!value) return null; // `required` handles empty values
    if (value < min) return { tooEarly: true };
    if (value > max) return { tooLate: true };
    return null;
  };
}

/** Custom validator: an Employee ID can be registered only once. */
export function uniqueId(existing: () => string[]): ValidatorFn {
  return ({ value }: AbstractControl): ValidationErrors | null =>
    existing().includes(value) ? { duplicateId: true } : null;
}
