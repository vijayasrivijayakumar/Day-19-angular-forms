import { Directive, input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

/**
 * Maximum length check that shows a message.
 * The built-in `maxlength` also sets the HTML attribute, which silently stops
 * typing at the limit, so its error message would never appear.
 */
@Directive({
  selector: '[appMaxChars][ngModel]',
  providers: [{ provide: NG_VALIDATORS, useExisting: MaxCharsDirective, multi: true }],
})
export class MaxCharsDirective implements Validator {
  readonly appMaxChars = input.required<number>();

  validate(control: AbstractControl): ValidationErrors | null {
    const length = (control.value ?? '').length;
    return length > this.appMaxChars()
      ? { maxChars: { max: this.appMaxChars(), actual: length } }
      : null;
  }
}

/** Form-level check: `password` and `confirmPassword` must be the same. */
@Directive({
  selector: 'form[appPasswordMatch]',
  providers: [{ provide: NG_VALIDATORS, useExisting: PasswordMatchDirective, multi: true }],
})
export class PasswordMatchDirective implements Validator {
  validate(form: AbstractControl): ValidationErrors | null {
    const password = form.get('password')?.value;
    const confirm = form.get('confirmPassword')?.value;
    return confirm && password !== confirm ? { passwordMismatch: true } : null;
  }
}
