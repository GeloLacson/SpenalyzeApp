export interface FinancialPlanner {
  intFinancialPlannerId?: number;

  dtmEffectiveFrom: Date | string;

  dtmEffectiveTo: Date | string;

  allocations: PlannerAllocation[];
}

export interface PlannerAllocation {
  intPlannerAllocationId?: number;

  intCategoryId: number;

  strCategoryName?: string;

  dblAllocationPercentage: number;
}

export interface FinancialPlannerList {
  intFinancialPlannerId: number;

  dtmEffectiveFrom: Date | string;

  dtmEffectiveTo: Date | string;

  dblTotalAllocation: number;

  strStatus: string;
}
