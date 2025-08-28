import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const Months: string[] = [
    'January', 'February', 'March', 'April', 'May', 'June', 
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

export const IncomeCategory: Record<string, any>[] =[
  { category: 'Net Amount', percentage: 100 },
  { category: 'FFA', percentage: 5 },
  { category: 'LTSS', percentage: 5 },
  { category: 'EDUC', percentage: 0 },
  { category: 'GIVE', percentage: 18 },
  { category: 'PLAY', percentage: 5 },
  { category: 'NEC', percentage: 67 }
];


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