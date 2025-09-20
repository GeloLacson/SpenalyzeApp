import { inject, Injectable } from '@angular/core';
import { ApiEndpointService } from '../common/api-endpoint.service';
import { AuthenticateService } from '../authentication/authenticate.service';
import { Observable } from 'rxjs';
import { HttpParamValueInterface } from '../../models/common/api.interface';
import { cutoff, user } from '../../models/authentication/user.interface';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class SettingsService {
  public apiEndpointService = inject(ApiEndpointService);
  public authService = inject(AuthenticateService);
  public isEditUserMode = false;
  public isEditCutoffMode = false;
  private snackbar = inject(MatSnackBar);
  private readonly authToken = localStorage.getItem('auth_token');

  constructor() {}

  public saveCutOff(
    data: HttpParamValueInterface
  ): Observable<any> {
    return this.apiEndpointService.executeQuery<any>(
      'post',
      this.apiEndpointService.getFullApiUrl('/account/savecutoff'),
      data,
      null,
      this.authToken
    );
  }

  public saveUserInfo(
    data: HttpParamValueInterface): Observable<any> {
    return this.apiEndpointService.executeQuery<any>(
      'put',
      this.apiEndpointService.getFullApiUrl('/account/saveuser'),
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
