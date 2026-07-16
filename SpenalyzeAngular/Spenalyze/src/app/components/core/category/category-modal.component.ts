import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { catchError, finalize, map, of } from 'rxjs';

import { MaterialModule } from '../../../libraries/material.module';
import { BaseComponent } from '../../base/base.component';

import {
  ApiResponse,
  HttpParamValueInterface,
} from '../../../models/common/api.interface';

import { Category } from '../../../models/core/category.interface';
import { CategoryService } from '../../../services/core/category.service';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../../../models/common/app.constants';

@Component({
  selector: 'category-modal',
  standalone: true,
  imports: [CommonModule, MaterialModule, ReactiveFormsModule],
  templateUrl: './category-modal.component.html',
  providers: [CategoryService],

  styleUrls: ['./category-modal.component.scss'],
})
export class CategoryModalComponent extends BaseComponent {
  constructor() {
    super();
  }

  private dialogRef = inject(MatDialogRef<CategoryModalComponent>);
  private fb = inject(FormBuilder);
  private categoryService = inject(CategoryService);

  public data: Category | null = inject(MAT_DIALOG_DATA);

  public categoryIcons = CATEGORY_ICONS;
  public categoryColors = CATEGORY_COLORS;

  public categoryForm = this.fb.nonNullable.group({
    strCategoryName: [this.data?.strCategoryName ?? '', Validators.required],
    strIcon: [this.data?.strIcon ?? 'category', Validators.required],
    strColor: [this.data?.strColor ?? '#0ad74e', Validators.required],
  });

  public onClose(): void {
    this.dialogRef.close();
  }

  public onSubmit(): void {
    this.categoryForm.markAllAsTouched();

    if (!this.categoryForm.valid) {
      return;
    }

    this.isProcessing$.set(true);

    const params: Category = {
      intCategoryId: this.data?.intCategoryId ?? 0,
      ...this.categoryForm.getRawValue(),
    };

    this.dataSubscription = this.categoryService
      .saveCategory(params as HttpParamValueInterface, !!this.data)
      .pipe(
        map((res: ApiResponse<Category>) => {
          this.dialogRef.close(res.Data);
        }),
        finalize(() => {
          this.isProcessing$.set(false);
        }),
        catchError((error: Error) => of(this.throwApiError(error))),
      )
      .subscribe();
  }

  public selectColor(color: string): void {
    this.categoryForm.controls.strColor.setValue(color);
  }
}
