import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// All validators are synchronous. Empty values are left to Validators.required.

/** Username: 4-15 characters, starting with a letter. */
export function usernameFormat({ value }: AbstractControl): ValidationErrors | null {
  return !value || /^[A-Za-z]\w{3,14}$/.test(value) ? null : { usernameFormat: true };
}

/** Username must not already be in the list (ignoring upper/lower case). */
export function uniqueUsername(taken: () => string[]): ValidatorFn {
  return ({ value }: AbstractControl): ValidationErrors | null => {
    const name = (value ?? '').toLowerCase();
    return taken().some((t) => t.toLowerCase() === name) ? { usernameTaken: true } : null;
  };
}

export function emailFormat({ value }: AbstractControl): ValidationErrors | null {
  const pattern = /^[A-Za-z0-9_%+-]+(\.[A-Za-z0-9_%+-]+)*@([A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;
  return !value || pattern.test(value) ? null : { emailFormat: true };
}

/** One entry per password rule, so each can be shown on screen. */
export const PASSWORD_RULES = [
  { key: 'length', label: '8 to 20 characters', test: (v: string) => v.length >= 8 && v.length <= 20 },
  { key: 'upper', label: 'One uppercase letter', test: (v: string) => /[A-Z]/.test(v) },
  { key: 'lower', label: 'One lowercase letter', test: (v: string) => /[a-z]/.test(v) },
  { key: 'digit', label: 'One number', test: (v: string) => /\d/.test(v) },
  { key: 'special', label: 'One special character', test: (v: string) => /[^A-Za-z0-9\s]/.test(v) },
  { key: 'space', label: 'No spaces', test: (v: string) => !/\s/.test(v) },
];

export function passwordStrength({ value }: AbstractControl): ValidationErrors | null {
  if (!value) return null;
  const failed = PASSWORD_RULES.filter((r) => !r.test(value)).map((r) => r.key);
  return failed.length ? { passwordStrength: failed } : null;
}

/** Phone format: +91, a space, then 10 digits starting with 6-9. */
export function phoneFormat({ value }: AbstractControl): ValidationErrors | null {
  return !value || /^\+91 [6-9]\d{9}$/.test(value) ? null : { phoneFormat: true };
}

/** Cross-field validator, applied to the whole FormGroup. */
export function passwordMatch(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  return confirm && password !== confirm ? { passwordMismatch: true } : null;
}
