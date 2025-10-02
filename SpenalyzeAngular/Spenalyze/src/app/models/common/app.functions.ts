import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export function generateYears(): string[] {
    const currentYear = new Date().getFullYear();
    const years: string[] = [];
  
    for (let year = currentYear - 3; year <= currentYear + 10; year++) {
      years.push(year.toString());
    }
  
    return years;
  }

  export function convertToUTC(date: Date): Date {
    return new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  }
  
  
export function EmailValidator(): ValidatorFn {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (!value) {
      return null;
    }
    const valid = emailRegex.test(value);
    return valid ? null : { invalidEmail: true };
  };
}

export function OrdinalFormat(num: number | undefined): string {
  if (num == null || isNaN(num)) return '';

  const suffixes = ['th', 'st', 'nd', 'rd'];
  const v = Math.abs(num);
  const n = v % 100;

  const suffix = (n >= 11 && n <= 13) ? 'th' :
    suffixes[(n % 10)] || 'th';

  return `${num}${suffix}`;
}

export function confirmPasswordValidator(passwordControlName: string, confirmPasswordControlName: string): ValidatorFn {
    return (formGroup: AbstractControl): ValidationErrors | null => {
        const passwordControl = formGroup.get(passwordControlName);
        const confirmPasswordControl = formGroup.get(confirmPasswordControlName);

        if (!passwordControl || !confirmPasswordControl) {
            return null;
        }

        return passwordControl.value !== confirmPasswordControl.value
      ? { passwordMismatch: true } 
      : null;
    };
}

export function passwordValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;

      const minLength = /^(?=.{8,})/;
      const hasLowerCase = /[a-z]/;
      const hasUpperCase = /[A-Z]/;
      const hasNumber = /\d/;
      const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/;
      let validator: ValidationErrors = {};

      if (!minLength.test(value)) {
        validator['minLength'] =  true;
      }
      if (!hasLowerCase.test(value)) {
        validator['hasLowerCase'] =  true;
      }
      if (!hasUpperCase.test(value)) {
        validator['hasUpperCase'] =  true;
      }
      if (!hasNumber.test(value)) {
        validator['hasNumber'] =  true;
      }
      if (!hasSpecialChar.test(value)) {
        validator['hasSpecialChar'] =  true;
      }
  
      return Object.keys(validator).length > 0 ? validator : null;
    }
}