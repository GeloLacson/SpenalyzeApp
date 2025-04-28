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
import { ApiResponse, HttpParamValueInterface } from '../../../models/common/api.interface';
import { income } from '../../../models/core/income.interface';
import { MaterialModule } from '../../../libraries/material.module';
import { CurrencyPipe } from '@angular/common';
import {
  MatDialog,
} from '@angular/material/dialog';
import { IncomeDialogComponent } from './income-modal';

@Component({
  selector: 'income',
  imports: [MaterialModule],
  templateUrl: './income.html',
  providers: [CurrencyPipe]
})
export class IncomeComponent implements OnInit, OnDestroy {

  private apiEndpointService = inject(ApiEndpointService);
  private dialog = inject(MatDialog);
  private currencyPipe = inject(CurrencyPipe);

  private dataSubscription: Subscription | undefined;
  private apiIncomeGetUrl: string = '';
  private readonly authToken = localStorage.getItem('auth_token');

  
  
  private cancelDataSubscription(): void {
    if (!this.dataSubscription) {
      return;
    }
    this.dataSubscription.unsubscribe();
    // this.dataSubscription = undefined;
  }

  private getUserIncome(data: HttpParamValueInterface | null): Observable<any> {
    localStorage.getItem('auth_token')
    return this.apiEndpointService.executeQuery<{ income: income }>(
      'get',
      this.apiIncomeGetUrl,
      data,
      null,
      this.authToken
    );
  }

  private loadIncomeTable(data: income[]) : void {
    this.incomeData = data.map(item => {
      item.dblAmount = this.currencyPipe.transform(item.dblAmount, 'PHP', 'symbol', '1.0-2') || '';
      return item;
    });
  }

  private loadIncomeTableError(error: Error) : null {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 401){
        alert(`${error.error.Message}`); //to replace this with a global component for errors
      }
      else {
        alert(error.message);
      }
    }
      return null;
  }


  private loadIncomeTableComplete(): void {
    this.cancelDataSubscription();
  }

  private loadData () : void {
    this.dataSubscription = this.getUserIncome(null).pipe(
      map((res: ApiResponse<any>) => this.loadIncomeTable(res.Data)),
      finalize(() => this.loadIncomeTableComplete()),
      catchError((error: Error) => of(this.loadIncomeTableError(error)))
    
    ).subscribe();
  }
  

  public displayedColumns: string[] = ['strMonth', 'strYear', 'strCutoff', 'dblAmount', 'actions'];
  public incomeData: income[] = [];

  public openDialog(data?: any): void {
    const dialogRef = this.dialog.open(IncomeDialogComponent, {
      width: '400px',
      disableClose: true, 
      data: data
    });

    dialogRef.afterClosed().subscribe(()=>this.loadData());

  }

  ngOnInit(): void {
   
    this.apiIncomeGetUrl = this.apiEndpointService.getFullApiUrl(
      '/income/getuserincome'
    );

    this.loadData();

    
  }
  
  ngOnDestroy(): void {
    this.cancelDataSubscription();
  }
}
