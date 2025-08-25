import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import {
  Subscription,
  pipe,
  map,
  catchError,
  finalize,
  of,
  Observable,
  debounceTime,
  filter,
  switchMap,
} from 'rxjs';
import { ApiEndpointService } from '../../../services/common/api-endpoint.service';
import {
  ApiResponse,
  HttpParamValueInterface,
} from '../../../models/common/api.interface';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthenticateService } from '../../../services/authentication/authenticate.service';
import { HttpErrorResponse } from '@angular/common/http';
import { MaterialModule } from '../../../libraries/material.module';
import { BaseComponent } from '../../base/base.component';
import { Months, generateYears } from '../../../models/common/app.constants';
import { groupedIncome } from '../../../models/core/income.interface';

@Component({
  selector: 'planner',
  imports: [MaterialModule, ReactiveFormsModule],
  templateUrl: './planner.html',
  styleUrls: ['./planner.scss'],
})
export class PlannerComponent extends BaseComponent implements OnInit {
  private apiGetIncomeAllocationUrl: string = '';

  public months = Months;
  public years = generateYears();

  constructor() {
    super();
  }

  private apiIncomeGetUrl: string = '';

  public override ngOnInit(): void {
    this.apiIncomeGetUrl = this.apiEndpointService.getFullApiUrl(
      '/income/getuserincome'
    );
    this.dataSubscription = this.plannerForm.valueChanges
      .pipe(
        debounceTime(300),
        filter(() => this.plannerForm.valid),
        switchMap((formValues) => {
          let params: HttpParamValueInterface = {};
          params['strMonth'] = formValues.strMonth;
          params['strYear'] = formValues.strYear;
          return this.generateIncome(params).pipe(
            map((res: ApiResponse<any>) => this.loadIncome(res.Data)),
            catchError((error: Error) => of(this.throwApiError(error)))
          );
        })
      )
      .subscribe();
  }

  private fb = inject(FormBuilder);

  public plannerForm = this.fb.nonNullable.group({
    strMonth: ['', Validators.required],
    strYear: ['', Validators.required],
  });

  private generateIncome(data: HttpParamValueInterface): Observable<any> {
    localStorage.getItem('auth_token');
    return this.apiEndpointService.executeQuery<{ income: groupedIncome[] }>(
      'get',
      this.apiIncomeGetUrl,
      null,
      data,
      this.authToken
    );
  }

  private loadIncome(data: groupedIncome[]) {
    data.forEach((income, index) => {
      alert(
        `test ${income.strMonth} ${income.strYear} - ${income.dblTotalAmount}`
      );
    });
  }
}
