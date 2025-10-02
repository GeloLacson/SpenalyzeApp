import { CurrencyPipe } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { HttpParamValueInterface } from '../../models/common/api.interface';
import { Observable } from 'rxjs';
import {
  groupedIncome,
  IncomeAllocation,
} from '../../models/core/income.interface';
import { COLUMN_DEFINITIONS } from '../../models/common/column.definitions';
import { IncomeCategory } from '../../models/common/app.constants';
import { BaseService } from '../common/base.service';

@Injectable({
  providedIn: 'root',
})
export class PlannerService extends BaseService {
  public currencyPipe = inject(CurrencyPipe);
  public incomeRefColumns = COLUMN_DEFINITIONS.plannerColumns;
  private readonly authToken = localStorage.getItem('auth_token');
  public allocations = IncomeCategory;
  public totalPercentage: number = 0.0;
  public totalCutoff1: string | null = '';
  public totalCutoff2: string | null = '';

  public CalculateAmount(percentage: number, base: number): string | null {
    const amount = (percentage / 100) * base;
    return this.currencyPipe.transform(amount, 'PHP', 'symbol', '1.2-2');
  }

  public GetTotalAmount(dblTotalAmount: string | undefined): number {
    return Number(dblTotalAmount) ?? 0.0;
  }

  public generateIncome(data: HttpParamValueInterface): Observable<any> {
    return this.executeQuery<{ income: groupedIncome[] }>(
      'get',
      this.getFullApiUrl('/income/getuserincome'),
      null,
      data,
      this.authToken
    );
  }

  public getTotalAmountForCutoff(
    cutoffNumber: number,
    currentIncome: any
  ): number {
    return currentIncome?.[cutoffNumber]?.dblTotalAmount || 0;
  }

  public getCutoff(
    index: number,
    cutoffNumber: number,
    currentIncome: any
  ): string | null {
    const allocation = this.allocations[index];
    const percentage = allocation['percentage'];
    const totalAmount = this.getTotalAmountForCutoff(
      cutoffNumber,
      currentIncome
    );

    return this.CalculateAmount(percentage, totalAmount);
  }

  public getTotalCutoff(
    cutoffNumber: number,
    currentIncome: any
  ): string | null {
    let totalCutoff = 0;
    this.allocations.forEach((allocation, index) => {
      const cutoff = this.getCutoff(index, cutoffNumber, currentIncome);
      if (cutoff !== null) {
        totalCutoff += parseFloat(cutoff.replace(/[^0-9.-]+/g, ''));
      }
    });

    return this.currencyPipe.transform(totalCutoff, 'PHP', 'symbol', '1.2-2');
  }

  public validateAllocation(strMonth?: string, strYear?: string) : any {
    if (this.totalPercentage !== 100) {
      this.allocations = IncomeCategory; // replace this with DB values
      alert('Allocation total should be equal to 100%');
      return this.allocations;
    } else {
      const allocationsToSave = this.allocations.map((allocation) => ({
        intIncomeAllocationId: null,
        guiUserId: null,
        strAllocationCategory: allocation['category'],
        strMonth: strMonth,
        strYear: strYear,
        dblPercentAllocation: allocation['percentage'].toString(),
      }));
      return allocationsToSave;
    }
  }

  public saveAllocationForCutOff(data: HttpParamValueInterface) {
    return this.executeQuery<{
      incomeAllocation: IncomeAllocation;
    }>(
      'post',
      this.getFullApiUrl('/income/saveincomeallocation'),
      data,
      null,
      this.authToken
    );
  }
}
