export const Months: string[] = [
    'January', 'February', 'March', 'April', 'May', 'June', 
    'July', 'August', 'September', 'October', 'November', 'December'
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
  