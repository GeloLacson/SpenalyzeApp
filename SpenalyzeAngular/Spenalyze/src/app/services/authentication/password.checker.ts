import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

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