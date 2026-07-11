import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

import { HttpParamValueInterface } from '../../models/common/api.interface';
import { user } from '../../models/authentication/user.interface';

import { BaseService } from '../common/base.service';
import { AuthenticateService } from '../common/authenticate.service';

@Injectable({
  providedIn: 'root',
})
export class SettingsService extends BaseService {
  public isEditUserMode = false;

  private snackbar = inject(MatSnackBar);
  private authService = inject(AuthenticateService);

  constructor() {
    super();
  }

  public saveUserInfo(
    data: HttpParamValueInterface
  ): Observable<any> {
    return this.executeQuery<any>(
      'put',
      this.getFullApiUrl('/account/me'),
      data
    );
  }

  public saveUserSuccessful(user: user): void {
    this.authService._user.set(user);

    this.snackbar.open('Profile updated successfully.', '', {
      duration: 3000,
      verticalPosition: 'top',
      panelClass: 'custom-snackbar',
    });

    this.isEditUserMode = false;
  }

  public toggleEditUserMode(): void {
    this.isEditUserMode = !this.isEditUserMode;
  }
}