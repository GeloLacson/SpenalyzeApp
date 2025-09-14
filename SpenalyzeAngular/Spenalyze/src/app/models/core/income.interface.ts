export interface income {
  intIncomeId: number;
  strMonth?: string;
  strYear?: string;
  strCutoff: string;
  dblAmount: string;
  dtmIncomeDate: string;
}

export interface groupedIncome {
  strMonth: string;
  strYear: string;
  strCutoff: string;
  dblTotalAmount: string;
  Details: income[];
}

export interface IncomeAllocation {
  intIncomeAllocationId: number | null;
  guiUserId: string;
  strAllocationCategory: string;
  intIncomeId: number;
  strCutOff: string;
  dblAmount: string;
}