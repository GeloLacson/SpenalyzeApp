import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { catchError, finalize, map, of } from 'rxjs';

import { MaterialModule } from '../../../libraries/material.module';
import { BaseComponent } from '../../base/base.component';

import { ApiResponse } from '../../../models/common/api.interface';
import { Category } from '../../../models/core/category.interface';

import { CategoryService } from '../../../services/core/category.service';
import { CategoryModalComponent } from './category-modal.component';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [
    CommonModule,
    MaterialModule
  ],
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss']
})
export class CategoryComponent extends BaseComponent implements OnInit {

  private dialog = inject(MatDialog);
  private categoryService = inject(CategoryService);

  public categories: Category[] = [];

  override ngOnInit(): void {
    this.loadCategories();
  }

  public loadCategories(): void {
    this.isProcessing$.set(true);

    this.dataSubscription = this.categoryService
      .getCategories()
      .pipe(
        map((res: ApiResponse<Category[]>) => {
          this.categories = res.Data;
        }),
        finalize(() => {
          this.isProcessing$.set(false);
        }),
        catchError((error: Error) => of(this.throwApiError(error)))
      )
      .subscribe();
  }

  public openAddDialog(): void {
    const dialogRef = this.dialog.open(CategoryModalComponent, {
      width: '500px',
      disableClose: true,
      data: null
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadCategories();
      }
    });
  }

  public openEditDialog(category: Category): void {
    const dialogRef = this.dialog.open(CategoryModalComponent, {
      width: '500px',
      disableClose: true,
      data: category
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadCategories();
      }
    });
  }

  public deleteCategory(category: Category): void {

    if (!confirm(`Delete "${category.strCategoryName}"?`)) {
      return;
    }

    this.isProcessing$.set(true);

    this.dataSubscription = this.categoryService
      .deleteCategory(category.intCategoryId!)
      .pipe(
        map(() => this.loadCategories()),
        finalize(() => {
          this.isProcessing$.set(false);
        }),
        catchError((error: Error) => of(this.throwApiError(error)))
      )
      .subscribe();
  }

}