import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { BaseService } from '../common/base.service';

import { FinancialPlanner } from '../../models/core/planner.interface';

@Injectable({
  providedIn: 'root',
})
export class PlannerService extends BaseService {
  constructor() {
    super();
  }

  public getPlanners(): Observable<any> {
    return this.executeQuery<FinancialPlanner[]>(
      'get',
      this.getFullApiUrl('/financialplanner'),
    );
  }

  public getPlannerById(intFinancialPlannerId: number): Observable<any> {
    return this.executeQuery<FinancialPlanner>(
      'get',
      this.getFullApiUrl(`/financialplanner/${intFinancialPlannerId}`),
    );
  }

  public savePlanner(data: FinancialPlanner, isEdit: boolean): Observable<any> {
    return this.executeQuery<FinancialPlanner>(
      isEdit ? 'put' : 'post',
      this.getFullApiUrl('/financialplanner'),
      data,
    );
  }

  public deletePlanner(intFinancialPlannerId: number): Observable<any> {
    return this.executeQuery<any>(
      'delete',
      this.getFullApiUrl(`/financialplanner/${intFinancialPlannerId}`),
    );
  }

  public getActivePlanner(dtmIncomeDate: Date | string): Observable<any> {
    return this.executeQuery<FinancialPlanner>(
      'get',
      this.getFullApiUrl(
        `/financialplanner/active?dtmIncomeDate=${dtmIncomeDate}`,
      ),
    );
  }
}
