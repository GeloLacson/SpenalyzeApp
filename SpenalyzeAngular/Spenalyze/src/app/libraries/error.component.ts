import { Component, Input } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { MaterialModule } from './material.module';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-error-message',
    imports: [
        MaterialModule,
        CommonModule
    ],
    template:`{{ getErrorMessage() }}`
  })

  export class ErrorMessageComponent {
    @Input() control: AbstractControl | null = null;
  
  
    getErrorMessage(): string {
      if (this.control?.hasError('required')) {
        return 'This field is required.';
      }
      if (this.control?.hasError('min')) {
        return 'The value is too low.';
      }
      if (this.control?.hasError('maxlength')) {
        return `Maximum length is ${this.control.getError('maxlength').requiredLength}.`;
      }
      if (this.control?.hasError('pattern')) {
        return 'Invalid format.';
      }
      if (this.control?.hasError('email')) {
        return 'Invalid email address.';
      }
      return '';
    }
  }