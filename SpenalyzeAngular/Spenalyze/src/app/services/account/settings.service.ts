import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpParamValueInterface } from '../../models/common/api.interface';
import { cutoff, user } from '../../models/authentication/user.interface';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BaseService } from '../common/base.service';
import { AuthenticateService } from '../base/authenticate.service';

@Injectable({
  providedIn: 'root',
})
export class SettingsService extends BaseService {
  public isEditUserMode = false;
  public isEditCutoffMode = false;
  private snackbar = inject(MatSnackBar);
  private authService = inject(AuthenticateService);
  private readonly authToken = localStorage.getItem('auth_token');

  constructor() {
    super();
  }

  public saveCutOff(
    data: HttpParamValueInterface
  ): Observable<any> {
    return this.executeQuery<any>(
      'post',
      this.getFullApiUrl('/account/savecutoff'),
      data,
      null,
      this.authToken
    );
  }

  public saveUserInfo(
    data: HttpParamValueInterface): Observable<any> {
    return this.executeQuery<any>(
      'put',
      this.getFullApiUrl('/account/saveuser'),
      data,
      null,
      this.authToken
    );
  }

  public saveCutoffSuccessful(cutoff: cutoff): void {
    this.snackbar.open('Save Successful', '', {
      duration: 3000,
      verticalPosition: 'top',
    });

    this.authService._cutoff.set(cutoff);
  }

  public saveUserSuccessful(user: user): void {
    this.snackbar.open('Save Successful', '', {
      duration: 3000,
      verticalPosition: 'top',
      panelClass: 'custom-snackbar',
    });
    this.authService._user.set(user);
  }

   public toggleEditUserMode() {
    this.isEditUserMode = !this.isEditUserMode;
  }

  public toggleEditCutoffMode() {
    this.isEditCutoffMode = !this.isEditCutoffMode;
  }
}
