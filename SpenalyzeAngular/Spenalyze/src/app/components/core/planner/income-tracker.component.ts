import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { map, catchError, of, debounceTime, filter, switchMap } from 'rxjs';
import {
  ApiResponse,
  HttpParamValueInterface,
} from '../../../models/common/api.interface';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MaterialModule } from '../../../libraries/material.module';
import { BaseComponent } from '../../base/base.component';
import { CurrencyPipe } from '@angular/common';
import { Months } from '../../../models/common/app.constants';
import { groupedIncome } from '../../../models/core/income.interface';
import { PlannerService } from '../../../services/core/planner.service';
import { generateYears } from '../../../models/common/app.functions';

@Component({
  selector: 'income-tracker',
  imports: [MaterialModule, ReactiveFormsModule],
  templateUrl: './income-tracker.component.html',
  styleUrls: ['./income-tracker.component.scss'],
  providers: [CurrencyPipe, PlannerService],
})
export class IncomeTrackerComponent extends BaseComponent implements OnInit {
  public months = Months;
  public years = generateYears();
  public currentIncome: groupedIncome[] | null = null;
  public income1st: number = 0.0;
  public income2nd: number = 0.0;
  private strMonth: string = "";
  private strYear: string = ""

  private fb = inject(FormBuilder);
  public plannerService = inject(PlannerService);

  constructor() {
    super();
  }

  public cutoffFilterForm = this.fb.nonNullable.group({
    strMonth: ['', Validators.required],
    strYear: ['', Validators.required],
  });

  public incomeAllocationForm = this.fb.nonNullable.group({
    allocations: this.fb.array(
      this.plannerService.allocations.map((a) =>
        this.fb.group({
          category: [a['category']],
          percentage: [
            a['percentage'] || 0,
            [Validators.required, Validators.min(0), Validators.max(100)],
          ],
        })
      )
    ),
  });

  public override ngOnInit(): void {
    this.dataSubscription = this.cutoffFilterForm.valueChanges
      .pipe(
        debounceTime(300),
        filter(() => this.cutoffFilterForm.valid),
        switchMap((formValues) => {
          this.strMonth = <string>formValues.strMonth;
          this.strYear = <string>formValues.strYear;
          let params: HttpParamValueInterface = {};
          params['strMonth'] = formValues.strMonth;
          params['strYear'] = formValues.strYear;
          return this.plannerService.generateIncome(params).pipe(
            map((res: ApiResponse<any>) => {
              this.currentIncome = <groupedIncome[] | null>res.Data;
              this.updateTotalPercentage();
            }),
            catchError((error: Error) => of(this.throwApiError(error)))
          );
        })
      )
      .subscribe();

    this.updateTotalPercentage();
  }

  public getPercentageControl(index: number): FormControl {
    return (this.incomeAllocationForm.get('allocations') as FormArray)
      .at(index)
      .get('percentage') as FormControl;
  }

  public onPercentageChange(index: number) {
    const percentageControl = this.getPercentageControl(index);
    const updatedPercentage = percentageControl.value;

    const originalPercentage = this.plannerService.allocations[index]['percentage'];

    if(updatedPercentage > 100) {
        percentageControl.setValue(originalPercentage, { emitEvent: true });
        this.plannerService.validateAllocation();
        this.updateTotalPercentage();
        return;
      }

    const allocations = this.incomeAllocationForm.get('allocations')?.value;
    setTimeout(() => {
      percentageControl.setValue(updatedPercentage, { emitEvent: true });
      this.updateTotalPercentage();
      this.setAllocations(allocations);
    }, 50);
  }

  public setAllocations(allocations: any[] | undefined) {
    const allocationFormArray = this.incomeAllocationForm.get(
      'allocations'
    ) as FormArray;

    while (allocationFormArray.length) {
      allocationFormArray.removeAt(0);
    }

    allocations?.forEach((allocation) => {
      allocationFormArray.push(
        new FormGroup({
          category: new FormControl(allocation.category),
          percentage: new FormControl(allocation.percentage, [
            Validators.required,
            Validators.min(0),
            Validators.max(100),
          ]),
        })
      );
    });

    this.plannerService.allocations = allocationFormArray.value;
  }

  public updateTotalPercentage() {
    const totalPercentage = this.incomeAllocationForm.value.allocations?.reduce(
      (total, allocation) => total + allocation.percentage,
      0
    );

    this.plannerService.totalPercentage = <number>totalPercentage;
  }

  public LoadPlanner() {
    this.isProcessing$.set(true);
    const allocationsToSave = this.plannerService.validateAllocation(this.strMonth, this.strYear);
    this.dataSubscription = this.plannerService.saveAllocationForCutOff(allocationsToSave).pipe(
      catchError((error: Error) => of(this.throwApiError(error)))
    ).subscribe();

    this.setAllocations(this.plannerService.allocations);
    this.updateTotalPercentage();
  }
}
