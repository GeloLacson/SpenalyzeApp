import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import {
  map,
  catchError,
  finalize,
  of,
} from 'rxjs';
import {
  ApiResponse,
} from '../../../models/common/api.interface';
import { income } from '../../../models/core/income.interface';
import { MaterialModule } from '../../../libraries/material.module';
import { MatDialog } from '@angular/material/dialog';
import { IncomeDialogComponent } from './income-modal.component';
import { CommonModule } from '@angular/common';
import { BaseComponent } from '../../base/base.component';
import { IncomeService } from '../../../services/core/income.service';
import { CurrencyPipe } from '@angular/common';


@Component({
  selector: 'income',
  imports: [MaterialModule, CommonModule],
  templateUrl: './income.component.html',
  styleUrls: ['./income.component.scss'],
  providers: [CurrencyPipe, IncomeService]
})
export class IncomeComponent extends BaseComponent {
  constructor() {
    super();
  }
  private dialog = inject(MatDialog);
  public incomeService = inject(IncomeService);

  private loadData(): void {
    this.dataSubscription = this.incomeService.getUserIncome(null, this.authToken)
      .pipe(
        map((res: ApiResponse<any>) => this.incomeService.loadIncomeTable(res.Data)),
        finalize(() => this.cancelDataSubscription()),
        catchError((error: Error) => of(this.throwApiError(error)))
      )
      .subscribe();
  }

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

  override ngOnInit(): void {
    this.loadData();
  }
}
