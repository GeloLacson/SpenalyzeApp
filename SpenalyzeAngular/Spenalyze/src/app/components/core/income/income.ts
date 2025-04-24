import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import {
  Subscription,
  pipe,
  map,
  catchError,
  finalize,
  Observable,
  of,
} from 'rxjs';
import { ApiEndpointService } from '../../../services/common/api-endpoint.service';
import { AuthenticateService } from '../../../services/authentication/authenticate.service';
import { HttpErrorResponse } from '@angular/common/http';
import { HttpParamValueInterface } from '../../../models/common/api.interface';

@Component({
  selector: 'income',
  imports: [],
  templateUrl: './income.html',
})
export class IncomeComponent implements OnInit, OnDestroy {
  apiEndpointService = inject(ApiEndpointService);
  dataSubscription: Subscription | undefined;
  apiIncomeAddUrl: string = '';
  apiIncomeEditUrl: string = '';
  apiIncomeGetUrl: string = '';

  ngOnInit(): void {
    this.apiIncomeAddUrl = this.apiEndpointService.getFullApiUrl('/income/AddIncome');
    this.apiIncomeGetUrl = this.apiEndpointService.getFullApiUrl('/income/GetUserIncome')
    this.apiIncomeEditUrl = this.apiEndpointService.getFullApiUrl('/income/EditIncome');
  }
  private cancelDataSubscription(): void {
    if (!this.dataSubscription) {
      return;
    }
    this.dataSubscription.unsubscribe();
    this.dataSubscription = undefined;
  }

//   private getUserIncome(data: HttpParamValueInterface) :  Observable<any> {
//       return this.apiEndpointService.executeQuery<{ user: authDto }>(
//         'get',
//         this.apiIncomeGetUrl,
//         data
//       );
//   }

  ngOnDestroy(): void {
    this.cancelDataSubscription();
  }
}
