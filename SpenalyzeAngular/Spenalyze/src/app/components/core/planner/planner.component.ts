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
import { CurrencyPipe } from '@angular/common';
import {
  Months,
  generateYears,
  IncomeCategory,
} from '../../../models/common/app.constants';
import { groupedIncome } from '../../../models/core/income.interface';
import { PlannerService } from '../../../services/core/planner.service';

@Component({
  selector: 'planner',
  imports: [MaterialModule, ReactiveFormsModule],
  templateUrl: './planner.component.html',
  styleUrls: ['./planner.component.scss'],
  providers: [CurrencyPipe, PlannerService]
})
export class PlannerComponent extends BaseComponent implements OnInit {
  public months = Months;
  public years = generateYears();
  public currentIncome: groupedIncome[] | null = null;
  public allocations = IncomeCategory;
  public income1st: number = 0.0;
  public income2nd: number = 0.0;

  private fb = inject(FormBuilder);
  public plannerService = inject(PlannerService);

  constructor() {
    super();
  }

  public plannerForm = this.fb.nonNullable.group({
    strMonth: ['', Validators.required],
    strYear: ['', Validators.required],
  });

  public incomeAllocationForm = this.fb.nonNullable.group({
    
  })

  public override ngOnInit(): void {
    this.dataSubscription = this.plannerForm.valueChanges
      .pipe(
        debounceTime(300),
        filter(() => this.plannerForm.valid),
        switchMap((formValues) => {
          let params: HttpParamValueInterface = {};
          params['strMonth'] = formValues.strMonth;
          params['strYear'] = formValues.strYear;
          return this.plannerService.generateIncome(params).pipe(
            map((res: ApiResponse<any>) => {
              this.currentIncome = <groupedIncome[] | null>res.Data }),
            catchError((error: Error) => of(this.throwApiError(error)))
          );
        })
      )
      .subscribe();
  }
}
