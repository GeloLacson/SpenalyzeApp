import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Category } from '../../models/core/category.interface';
import { BaseService } from '../common/base.service';

@Injectable({
  providedIn: 'root',
})
export class CategoryService extends BaseService {
  constructor() {
    super();
  }

  public getCategories(): Observable<any> {
    return this.executeQuery<Category[]>(
      'get',
      this.getFullApiUrl('/category')
    );
  }

  public saveCategory(
    data: Category,
    isEdit: boolean
  ): Observable<any> {
    return this.executeQuery<Category>(
      isEdit ? 'put' : 'post',
      isEdit
        ? this.getFullApiUrl(`/category/${data.intCategoryId}`)
        : this.getFullApiUrl('/category'),
      data
    );
  }

  public deleteCategory(
    intCategoryId: number
  ): Observable<any> {
    return this.executeQuery<any>(
      'delete',
      this.getFullApiUrl(`/category/${intCategoryId}`)
    );
  }
}