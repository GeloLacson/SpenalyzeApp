import { inject, Injectable } from '@angular/core';
import { AuthenticateService } from '../base/authenticate.service';
import { groupedIncome, income } from '../../models/core/income.interface';
import { ApiResponse, HttpParamValueInterface } from '../../models/common/api.interface';
import { Observable } from 'rxjs';
import { CurrencyPipe } from '@angular/common';
import { COLUMN_DEFINITIONS } from '../../models/common/column.definitions';
import { BaseService } from '../common/base.service';


@Injectable({
  providedIn: 'root',
})

export class IncomeService extends BaseService {
  public authService = inject(AuthenticateService);
  public currencyPipe = inject(CurrencyPipe);
  
  private readonly authToken = localStorage.getItem('auth_token');
  public incomeData: groupedIncome[] = [];

  public displayedColumnsDetails = COLUMN_DEFINITIONS.incomeColumnsDetails;
  public displayedColumns = COLUMN_DEFINITIONS.incomeColumns;
  
  public expandedElement: groupedIncome | null = null;
  
  constructor() {
    super();
  }

  public toggleRow(row: groupedIncome): void {
    this.expandedElement = this.isExpanded(row) ? null : row;
  }

  public isExpanded(row: groupedIncome): boolean {
    return this.expandedElement === row;
  }

  public getUserIncome(data: HttpParamValueInterface | null): Observable<ApiResponse<any>> {
    return this.executeQuery<{ income: income[] }>(
      'get',
      this.getFullApiUrl('/income/getuserincome'),
      data,
      null,
      this.authToken
    );
  }

  public loadIncomeTable(data: groupedIncome[]): void {
      this.incomeData = data.map(group => {
        group.dblTotalAmount = this.currencyPipe.transform(group.dblTotalAmount, 'PHP', 'symbol', '1.2-2') || '';
    
        group.Details.map(d => {
          d.dblAmount = this.currencyPipe.transform(d.dblAmount, 'PHP', 'symbol', '1.2-2') || '';
        });
    
        return group;
      });
  }

  public saveIncome(data: HttpParamValueInterface, isEdit: Boolean): Observable<any> {
    return this.executeQuery<any>(
      isEdit ? 'put' : 'post',
      isEdit ? this.getFullApiUrl('/income/EditIncome') : this.getFullApiUrl('/income/AddIncome'),
      data,
      null,
      this.authToken
    );
  }
}
