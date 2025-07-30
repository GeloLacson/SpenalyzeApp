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
import { BaseComponent } from '../../base/base.component';

@Component({
  selector: 'income',
  imports: [MaterialModule, CommonModule],
  templateUrl: './income.html',
  styleUrls: ['./income.scss'],
  providers: [CurrencyPipe],
})
export class IncomeComponent extends BaseComponent {
  constructor() {
    super();
  }
  private dialog = inject(MatDialog);
  private currencyPipe = inject(CurrencyPipe);

  private apiIncomeGetUrl: string = '';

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
      const key = `${curr.strMonth}-${curr.strYear}-${curr.strCutoff}`;
  
      // If the group doesn't exist yet, initialize it
      if (!acc[key]) {
        acc[key] = {
          strMonth: curr.strMonth,
          strYear: curr.strYear,
          strCutoff: curr.strCutoff,
          dblAmount: 0,
          details: [] 
        };
      }
  
      const amount = parseFloat(curr.dblAmount?.toString() || '0');
      acc[key].dblAmount += amount;
      acc[key].details.push(curr); 
  
      return acc;
    }, {});
  
    return Object.values(grouped);
  }

  private loadIncomeTableComplete(): void {
    this.cancelDataSubscription();
  }

  private loadData(): void {
    this.dataSubscription = this.getUserIncome(null)
      .pipe(
        map((res: ApiResponse<any>) => this.loadIncomeTable(res.Data)),
        finalize(() => this.loadIncomeTableComplete()),
        catchError((error: Error) => of(this.throwApiError(error)))
      )
      .subscribe();
  }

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
    return this.expandedElement === row;
  }

  public toggleRow(row: groupedIncome): void {
    this.expandedElement = this.isExpanded(row) ? null : row;
  }

  override ngOnInit(): void {
    this.apiIncomeGetUrl = this.apiEndpointService.getFullApiUrl(
      '/income/getuserincome'
    );

    this.loadData();
  }
}
