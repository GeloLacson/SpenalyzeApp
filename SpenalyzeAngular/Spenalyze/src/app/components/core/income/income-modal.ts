import { Component, inject, signal, OnDestroy, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { MaterialModule } from '../../../libraries/material.module';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ErrorMessageComponent } from '../../../libraries/error.component';
import {
  ApiResponse,
  HttpParamValueInterface,
} from '../../../models/common/api.interface';
import { ApiEndpointService } from '../../../services/common/api-endpoint.service';
import { income } from '../../../models/core/income.interface';
import { convertToUTC } from '../../../models/common/app.constants';
import {
  Subscription,
  pipe,
  map,
  catchError,
  finalize,
  Observable,
  of,
} from 'rxjs';

@Component({
  selector: 'income-modal',
  imports: [
    MaterialModule,
    ReactiveFormsModule,
    CommonModule,
    ErrorMessageComponent,
  ],
  templateUrl: './income-modal.html',
  providers: [CurrencyPipe],
})
export class IncomeDialogComponent implements OnInit, OnDestroy {
  private apiIncomeAddUrl: string = '';
  private apiIncomeEditUrl: string = '';
  private readonly authToken = localStorage.getItem('auth_token');

  private apiEndpointService = inject(ApiEndpointService);
  private dialogRef = inject(MatDialogRef<IncomeDialogComponent>);
  private fb = inject(FormBuilder);
  private dataSubscription: Subscription | undefined;

  private currencyPipe = inject(CurrencyPipe);

  
  private ProcessIncomeSaving(response: { income: income }): void {
    //reload table
  }

  private ProcessIncomeSavingComplete(): void {
    this.cancelDataSubscription();
    this.onClose();
  }

  private ProcessIncomeSavingError(error: Error): null {
    this.isProcessing$.set(false);
    if (error instanceof HttpErrorResponse) {
      if (error.status === 401) {
        alert(`${error.error.Message}`); //to replace this with a global component for errors
      } else {
        alert(error.message);
      }
    }
    return null;
  }

  private cancelDataSubscription(): void {
    if (!this.dataSubscription) {
      return;
    }
    this.dataSubscription.unsubscribe();
    this.dataSubscription = undefined;
  }

  private saveIncome(data: HttpParamValueInterface): Observable<any> {
    return this.apiEndpointService.executeQuery<any>(
      this.data ? 'put' : 'post',
      this.data ? this.apiIncomeEditUrl : this.apiIncomeAddUrl,
      data,
      null,
      this.authToken
    );
  }

  public data = inject(MAT_DIALOG_DATA);
  public isProcessing$ = signal(false);

  public incomeForm = this.fb.nonNullable.group({
    dtmDateSelected: [
      this.data ? this.data.dtmIncomeDate : '',
      Validators.required,
    ],
    dblAmount: [
      this.data ? this.data.dblAmount : '',
      [
        Validators.required,
        Validators.min(1),
        Validators.pattern('^₱?\\d+(?:,\\d{3})*(\\.\\d{1,4})?$'),
      ],
    ],
    intIncomeId: this.data ? this.data.intIncomeId : null,
  });

  public onAmountInput(event: any): void {
    if (this.incomeForm.controls['dblAmount'].valid) {
      let value = event.target.value;
      const numericValue = parseFloat(value);
    }
  }

  public onAmountInputBlur(event: any): void {
    let value = event.target.value;
    const numericValue = parseFloat(value);
    if (this.incomeForm.controls['dblAmount'].valid) {
      const formattedValue =
        this.currencyPipe.transform(numericValue, 'PHP', 'symbol', '1.0-2') ||
        '';
      this.incomeForm.controls['dblAmount'].setValue(formattedValue);
    }
  }

  public onAmountInputFocus(): void {
    const formattedValue = this.incomeForm.controls['dblAmount'].value;
    const origValue = formattedValue
      ? formattedValue.replace(/[₱,]/g, '').trim()
      : '';

    this.incomeForm.controls['dblAmount'].setValue(origValue);
  }

  public onClose() {
    this.dialogRef.close();
  }

  public onSubmit() {
    let params: HttpParamValueInterface = {};

    if (this.incomeForm.valid) {
      const formData = this.incomeForm.value;

      if (typeof formData.dtmDateSelected === 'string') {
        formData.dtmDateSelected = new Date(formData.dtmDateSelected);
      }

      const month = formData.dtmDateSelected.toLocaleString('default', {
        month: 'long',
      });
      const year = formData.dtmDateSelected.getFullYear().toString();
      const formattedValue = this.incomeForm.controls['dblAmount'].value;
      const origValue = formattedValue
        ? formattedValue.replace(/[₱,]/g, '').trim()
        : '';

      params['strMonth'] = month;
      params['strYear'] = year;
      params['strCutoff'] = '1st';
      params['dblAmount'] = origValue;
      params['dtmIncomeDate'] = convertToUTC(formData.dtmDateSelected);
      params['intIncomeId'] = formData.intIncomeId;
      this.dataSubscription = this.saveIncome(params)
        .pipe(
          map((res: ApiResponse<any>) => this.ProcessIncomeSaving(res.Data)),
          finalize(() => this.ProcessIncomeSavingComplete()),
          catchError((error: Error) => of(this.ProcessIncomeSavingError(error)))
        )
        .subscribe();
      console.log(params);
    } else {
      this.isProcessing$.set(false);
    }
  }

  ngOnInit(): void {
    this.apiIncomeAddUrl =
      this.apiEndpointService.getFullApiUrl('/income/AddIncome');
    this.apiIncomeEditUrl =
      this.apiEndpointService.getFullApiUrl('/income/EditIncome');
  }
  
  ngOnDestroy(): void {
    this.cancelDataSubscription();
  }
}
