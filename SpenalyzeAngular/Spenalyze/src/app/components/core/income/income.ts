import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import {
  Subscription,
  map,
  catchError,
  finalize,
  Observable,
  of,
} from 'rxjs';
import { ApiEndpointService } from '../../../services/common/api-endpoint.service';
import { HttpErrorResponse } from '@angular/common/http';
import {
  ApiResponse,
  HttpParamValueInterface,
} from '../../../models/common/api.interface';
import { income, groupedIncome } from '../../../models/core/income.interface';
import { MaterialModule } from '../../../libraries/material.module';
import { CurrencyPipe } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { IncomeDialogComponent } from './income-modal';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'income',
  imports: [MaterialModule, CommonModule],
  templateUrl: './income.html',
  styleUrls: ['./income.scss'],
  providers: [CurrencyPipe],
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
    this.dataSubscription = undefined;
  }

  private getUserIncome(data: HttpParamValueInterface | null): Observable<ApiResponse<any>> {
    localStorage.getItem('auth_token');
    return this.apiEndpointService.executeQuery<{ income: income[] }>(
      'get',
      this.apiIncomeGetUrl,
      data,
      null,
      this.authToken
    );
  }

  private loadIncomeTable(data: groupedIncome[]): void {
    this.incomeData = data.map(group => {
      // Transform group total amount
      group.dblTotalAmount = this.currencyPipe.transform(group.dblTotalAmount, 'PHP', 'symbol', '1.0-2') || '';
  
      // Now loop through Details and apply transformation to each detail's amount
      group.Details.map(d => {
        d.dblAmount = this.currencyPipe.transform(d.dblAmount, 'PHP', 'symbol', '1.0-2') || '';
      });
  
      return group;
    });
  

    // this.incomeData = data.map(item => {
    //   item.dblAmount = this.currencyPipe.transform(item.dblAmount, 'PHP', 'symbol', '1.0-2') || '';
    //   return item;
    // });
  }

  private groupData(data: income[]): any[] {
    const grouped = data.reduce((acc: { [key: string]: any }, curr: income) => {
      // Creating a key using strMonth, strYear, and strCutoff
      const key = `${curr.strMonth}-${curr.strYear}-${curr.strCutoff}`;
  
      // If the group doesn't exist yet, initialize it
      if (!acc[key]) {
        acc[key] = {
          strMonth: curr.strMonth,
          strYear: curr.strYear,
          strCutoff: curr.strCutoff,
          dblAmount: 0, // Initialize the total amount to 0
          details: []   // Initialize the details array
        };
      }
  
      // Add the current income's amount to the total and push the details
      const amount = parseFloat(curr.dblAmount?.toString() || '0');
      acc[key].dblAmount += amount;
      acc[key].details.push(curr);  // Store the detailed record
  
      return acc;
    }, {});
  
    return Object.values(grouped);
  }

  private loadIncomeTableError(error: Error): null {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 401) {
        alert(`${error.error.Message}`); //to replace this with a global component for errors
      } else {
        alert(error.message);
      }
    }
    return null;
  }

  private loadIncomeTableComplete(): void {
    this.cancelDataSubscription();
  }

  private loadData(): void {
    this.dataSubscription = this.getUserIncome(null)
      .pipe(
        map((res: ApiResponse<any>) => this.loadIncomeTable(res.Data)),
        finalize(() => this.loadIncomeTableComplete()),
        catchError((error: Error) => of(this.loadIncomeTableError(error)))
      )
      .subscribe();
  }

  public displayedColumnsDetails: string[] = [ 
    'strMonth',
    'strYear',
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
  
  public incomeData: groupedIncome[] = [];
  public expandedElement: groupedIncome | null = null;

  public openDialog(data?: income): void {
    const dialogRef = this.dialog.open(IncomeDialogComponent, {
      width: '400px',
      disableClose: true,
      data: data,
    });

    dialogRef.afterClosed().pipe(
      map(() => this.loadData())
    ).subscribe();
  }

  public isExpanded(row: groupedIncome): boolean {
    console.log('Checking if expanded: ', this.expandedElement === row);
    console.log(row);
    return this.expandedElement === row;
  }

  public toggleRow(row: groupedIncome): void {
    this.expandedElement = this.isExpanded(row) ? null : row;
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
