import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormArray,
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { catchError, finalize, map, of } from 'rxjs';

import { MaterialModule } from '../../../libraries/material.module';
import { BaseComponent } from '../../base/base.component';

import { ApiResponse } from '../../../models/common/api.interface';

import {
  FinancialPlanner,
  PlannerAllocation,
} from '../../../models/core/planner.interface';

import { Category } from '../../../models/core/category.interface';

import { PlannerService } from '../../../services/core/planner.service';

import { CategoryService } from '../../../services/core/category.service';
import { DateHelper } from '../../../helpers';

@Component({
  selector: 'planner-modal',
  standalone: true,
  imports: [CommonModule, MaterialModule, ReactiveFormsModule],
  templateUrl: './planner-modal.component.html',
  styleUrls: ['./planner-modal.component.scss'],
  providers: [PlannerService, CategoryService],
})
export class PlannerModalComponent extends BaseComponent {
  constructor() {
    super();
  }

  private dialogRef = inject(MatDialogRef<PlannerModalComponent>);

  private fb = inject(FormBuilder);

  private plannerService = inject(PlannerService);

  private categoryService = inject(CategoryService);

  public data: number | null = inject(MAT_DIALOG_DATA);

  public categories: Category[] = [];

  /**
   * Total categories saved by user
   */
  public categoryCount = 0;

  public totalAllocation = 0;

  public duplicateCategory = false;

  public plannerForm = this.fb.group({
    intFinancialPlannerId: [null as number | null],

    dtmEffectiveFrom: ['', Validators.required],

    dtmEffectiveTo: ['', Validators.required],

    allocations: this.fb.array([]),
  });

  override ngOnInit(): void {
    this.loadCategories();

    if (this.data) {
      this.loadPlanner(this.data);
    } else {
      this.addAllocation();
    }
  }

  public get allocations(): FormArray {
    return this.plannerForm.controls.allocations;
  }

  public get remainingAllocation(): number {
    return 100 - this.totalAllocation;
  }

  public get canAddAllocation(): boolean {
    return this.allocations.length < this.categoryCount;
  }

  /**
   * Used for UI marker
   * when all categories are already allocated
   */
  public get isCategoryLimitReached(): boolean {
    return this.allocations.length >= this.categoryCount;
  }

  public get isFormValid(): boolean {
    const hasNegative = this.allocations.controls.some(
      (control) => Number(control.value.dblAllocationPercentage) < 0,
    );

    return (
      this.plannerForm.valid &&
      this.allocations.length > 0 &&
      this.totalAllocation === 100 &&
      !this.duplicateCategory &&
      !hasNegative
    );
  }

  private loadCategories(): void {
    this.dataSubscription = this.categoryService
      .getCategories()

      .pipe(
        map((res: ApiResponse<Category[]>) => {
          this.categories = res.Data;

          this.categoryCount = this.categories.length;
        }),

        catchError((error: Error) => of(this.throwApiError(error))),
      )

      .subscribe();
  }

  private loadPlanner(intFinancialPlannerId: number): void {
    this.isProcessing$.set(true);

    this.dataSubscription = this.plannerService
      .getPlannerById(intFinancialPlannerId)

      .pipe(
        map((res: ApiResponse<FinancialPlanner>) => {
          const planner = res.Data;

          this.plannerForm.patchValue({
            intFinancialPlannerId: planner.intFinancialPlannerId,

            dtmEffectiveFrom: planner.dtmEffectiveFrom.toString(),

            dtmEffectiveTo: planner.dtmEffectiveTo.toString(),
          });

          planner.allocations.forEach((allocation) => {
            this.addAllocation(allocation);
          });

          this.calculateTotal();
        }),

        finalize(() => {
          this.isProcessing$.set(false);
        }),

        catchError((error: Error) => of(this.throwApiError(error))),
      )

      .subscribe();
  }

  public addAllocation(allocation?: PlannerAllocation): void {
    const form = this.fb.group({
      intPlannerAllocationId: [allocation?.intPlannerAllocationId ?? null],

      intCategoryId: [allocation?.intCategoryId ?? null, Validators.required],

      strCategoryName: [allocation?.strCategoryName ?? ''],

      dblAllocationPercentage: [
        allocation?.dblAllocationPercentage ?? 0,

        [Validators.required, Validators.min(0), Validators.max(100)],
      ],
    });

    form.get('dblAllocationPercentage')?.valueChanges.subscribe(() => {
      setTimeout(() => {
        this.calculateTotal();
      });
    });

    form.get('intCategoryId')?.valueChanges.subscribe(() => {
      this.validateDuplicateCategory();
    });

    this.allocations.push(form);
  }

  public removeAllocation(index: number): void {
    this.allocations.removeAt(index);

    this.calculateTotal();

    this.validateDuplicateCategory();
  }

  public isCategorySelected(
    categoryId: number | undefined,
    index: number,
  ): boolean {
    if (!categoryId) {
      return false;
    }

    return this.allocations.controls.some(
      (control, i) => i !== index && control.value.intCategoryId === categoryId,
    );
  }

  private validateDuplicateCategory(): void {
    const ids = this.allocations.controls

      .map((x) => x.value.intCategoryId)

      .filter((x) => x);

    this.duplicateCategory = ids.some((id, index) => ids.indexOf(id) !== index);
  }

  public calculateTotal(): void {
    this.totalAllocation = this.allocations.controls.reduce(
      (total, control) => {
        return total + Number(control.value.dblAllocationPercentage ?? 0);
      },

      0,
    );
  }

  public getAllocationError(): string {
    if (this.duplicateCategory) {
      return 'Duplicate categories are not allowed.';
    }

    if (this.totalAllocation < 100) {
      return `Allocation is incomplete. Current total: ${this.totalAllocation}%`;
    }

    if (this.totalAllocation > 100) {
      return `Allocation exceeds 100%. Current total: ${this.totalAllocation}%`;
    }

    const hasNegative = this.allocations.controls.some(
      (control) => Number(control.value.dblAllocationPercentage) < 0,
    );

    if (hasNegative) {
      return 'Negative allocation is not allowed.';
    }

    return '';
  }

  public onClose(): void {
    this.dialogRef.close();
  }

  public onSubmit(): void {
    this.plannerForm.markAllAsTouched();

    if (!this.isFormValid) {
      return;
    }

    this.isProcessing$.set(true);

    const params: FinancialPlanner = {
      intFinancialPlannerId:
        this.plannerForm.value.intFinancialPlannerId ?? undefined,

      dtmEffectiveFrom: DateHelper.toDateOnly(this.plannerForm.value.dtmEffectiveFrom),

      dtmEffectiveTo: DateHelper.toDateOnly(this.plannerForm.value.dtmEffectiveTo),

      allocations: this.allocations.value,
    };

    console.log(params);

    this.dataSubscription = this.plannerService

      .savePlanner(
        params,

        !!params.intFinancialPlannerId,
      )

      .pipe(
        map((res: ApiResponse<FinancialPlanner>) => {
          this.dialogRef.close(res.Data);
        }),

        finalize(() => {
          this.isProcessing$.set(false);
        }),

        catchError((error: Error) => of(this.throwApiError(error))),
      )

      .subscribe();
  }
}
