import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const Months: string[] = [
    'January', 'February', 'March', 'April', 'May', 'June', 
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

export const IncomeCategory: Record<string, any>[] =[
  { category: 'FFA', percentage: 0 },
  { category: 'LTSS', percentage: 0 },
  { category: 'EDUC', percentage: 0 },
  { category: 'GIVE', percentage: 0 },
  { category: 'PLAY', percentage: 0 },
  { category: 'NEC', percentage: 0 }
];