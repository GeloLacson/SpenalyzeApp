import { inject, Injectable } from '@angular/core';
import { ApiEndpointService } from '../common/api-endpoint.service';
import { AuthenticateService } from '../authentication/authenticate.service';
import { groupedIncome, income } from '../../models/core/income.interface';
import { ApiResponse, HttpParamValueInterface } from '../../models/common/api.interface';
import { Observable } from 'rxjs';
import { CurrencyPipe } from '@angular/common';


@Injectable({
  providedIn: 'root',
})

export class IncomeService {
  public apiEndpointService = inject(ApiEndpointService);
  public authService = inject(AuthenticateService);
  public currencyPipe = inject(CurrencyPipe);


  public incomeData: groupedIncome[] = [];
  public displayedColumnsDetails: string[] = [ 
      'strDate',
      'strCutoff',
      'dblAmount',
      'actions'
    ];
  
    public displayedColumns = [
      'expand',
      'strMonth',
      'strYear',
      'strCutoff',
      'dblTotalAmount'
     ];
  

  public expandedElement: groupedIncome | null = null;
  constructor() {}

  public toggleRow(row: groupedIncome): void {
    this.expandedElement = this.isExpanded(row) ? null : row;
  }

  public isExpanded(row: groupedIncome): boolean {
    return this.expandedElement === row;
  }

  public getUserIncome(data: HttpParamValueInterface | null, authtoken: string | null): Observable<ApiResponse<any>> {
    localStorage.getItem('auth_token');
    return this.apiEndpointService.executeQuery<{ income: income[] }>(
      'get',
      this.apiEndpointService.getFullApiUrl('/income/getuserincome'),
      data,
      null,
      authtoken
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

  public saveIncome(data: HttpParamValueInterface, authToken: string | null, isEdit: Boolean): Observable<any> {
    return this.apiEndpointService.executeQuery<any>(
      isEdit ? 'put' : 'post',
      isEdit ? this.apiEndpointService.getFullApiUrl('/income/EditIncome') : this.apiEndpointService.getFullApiUrl('/income/AddIncome'),
      data,
      null,
      authToken
    );
  }
}
