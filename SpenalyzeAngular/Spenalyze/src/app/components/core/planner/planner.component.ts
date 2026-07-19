import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { catchError, finalize, map, of } from 'rxjs';

import { MaterialModule } from '../../../libraries/material.module';
import { BaseComponent } from '../../base/base.component';

import { ApiResponse } from '../../../models/common/api.interface';

import {
  FinancialPlanner,
  FinancialPlannerList,
} from '../../../models/core/planner.interface';

import { PlannerService } from '../../../services/core/planner.service';
import { PlannerModalComponent } from './planner-modal.component';

@Component({
  selector: 'app-planner',
  standalone: true,
  imports: [CommonModule, MaterialModule],
  templateUrl: './planner.component.html',
  styleUrls: ['./planner.component.scss'],
})
export class PlannerComponent extends BaseComponent implements OnInit {
  private dialog = inject(MatDialog);

  private plannerService = inject(PlannerService);

  public planners: FinancialPlannerList[] = [];

  override ngOnInit(): void {
    this.loadPlanners();
  }

  public loadPlanners(): void {
    this.isProcessing$.set(true);

    this.dataSubscription = this.plannerService
      .getPlanners()
      .pipe(
        map((res: ApiResponse<FinancialPlanner[]>) => {
          this.planners = res.Data.map((planner) => ({
            intFinancialPlannerId: planner.intFinancialPlannerId!,

            dtmEffectiveFrom: planner.dtmEffectiveFrom,

            dtmEffectiveTo: planner.dtmEffectiveTo,

            dblTotalAllocation: planner.allocations.reduce(
              (total, allocation) =>
                total + allocation.dblAllocationPercentage,
              0,
            ),

            strStatus: this.getPlannerStatus(
              planner.dtmEffectiveFrom,
              planner.dtmEffectiveTo,
            ),
          }));
        }),

        finalize(() => {
          this.isProcessing$.set(false);
        }),

        catchError((error: Error) => {
          return of(this.throwApiError(error));
        }),
      )
      .subscribe();
  }

  public getPlannerStatus(
    from: Date | string,
    to: Date | string,
  ): string {
    const today = new Date();

    const effectiveFrom = new Date(from);

    const effectiveTo = new Date(to);

    today.setHours(0, 0, 0, 0);
    effectiveFrom.setHours(0, 0, 0, 0);
    effectiveTo.setHours(23, 59, 59, 999);

    if (today < effectiveFrom) {
      return 'Future';
    }

    if (today > effectiveTo) {
      return 'Expired';
    }

    return 'Active';
  }

  public openAddDialog(): void {
    const dialogRef = this.dialog.open(PlannerModalComponent, {
      width: '900px',
      disableClose: true,
      data: null,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadPlanners();
      }
    });
  }

  public openEditDialog(planner: FinancialPlannerList): void {
    const dialogRef = this.dialog.open(PlannerModalComponent, {
      width: '900px',
      disableClose: true,
      data: planner.intFinancialPlannerId,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadPlanners();
      }
    });
  }

  public deletePlanner(planner: FinancialPlannerList): void {
    if (!confirm('Delete this financial planner?')) {
      return;
    }

    this.isProcessing$.set(true);

    this.dataSubscription = this.plannerService
      .deletePlanner(planner.intFinancialPlannerId)
      .pipe(
        map(() => {
          this.loadPlanners();
        }),

        finalize(() => {
          this.isProcessing$.set(false);
        }),

        catchError((error: Error) => {
          return of(this.throwApiError(error));
        }),
      )
      .subscribe();
  }

  public canEdit(planner: FinancialPlannerList): boolean {
    return planner.strStatus !== 'Expired';
  }

  public canDelete(planner: FinancialPlannerList): boolean {
    return planner.strStatus !== 'Active';
  }
}