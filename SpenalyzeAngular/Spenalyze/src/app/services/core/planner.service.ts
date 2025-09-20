import { CurrencyPipe } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { HttpParamValueInterface } from '../../models/common/api.interface';
import { Observable } from 'rxjs';
import { groupedIncome } from '../../models/core/income.interface';
import { ApiEndpointService } from '../common/api-endpoint.service';

@Injectable({
  providedIn: 'root',
})
export class PlannerService {
  public currencyPipe = inject(CurrencyPipe);
  public apiEndpointService = inject(ApiEndpointService);
  private readonly authToken = localStorage.getItem('auth_token');

  public CalculateAmount(percentage: number, base: number): string | null {
    const amount = (percentage / 100) * base;
    return this.currencyPipe.transform(amount, 'PHP', 'symbol', '1.2-2');
  }

  public GetTotalAmount(dblTotalAmount: string | undefined): number {
    return Number(dblTotalAmount) ?? 0.0;
  }

  public generateIncome(data: HttpParamValueInterface): Observable<any> {
    return this.apiEndpointService.executeQuery<{ income: groupedIncome[] }>(
      'get',
      this.apiEndpointService.getFullApiUrl('/income/getuserincome'),
      null,
      data,
      this.authToken
    );
  }
}
