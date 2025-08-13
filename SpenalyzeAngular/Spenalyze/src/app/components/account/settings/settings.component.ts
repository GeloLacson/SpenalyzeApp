import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MaterialModule } from '../../../libraries/material.module';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ErrorMessageComponent } from '../../../libraries/error.component';
import { Observable, map, of, finalize, catchError } from 'rxjs';
import {
  EmailValidator,
  OrdinalFormat,
} from '../../../models/common/app.constants';
import {
  ApiResponse,
  HttpParamValueInterface,
} from '../../../models/common/api.interface';
import { BaseComponent } from '../../base/base.component';
import { AuthenticateService } from '../../../services/authentication/authenticate.service';
import { cutoff, user } from '../../../models/authentication/user.interface';

@Component({
  selector: 'app-user-settings',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MaterialModule,
    CommonModule,
    ErrorMessageComponent,
  ],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss'],
})
export class SettingsComponent extends BaseComponent {
  constructor() {
    super();
  }
  private fb = inject(FormBuilder);
  private snackbar = inject(MatSnackBar);
  private apiSaveUserUrl: string = '';
  private apiSaveCutoffUrl: string = '';

  override ngOnInit(): void {
    this.apiSaveUserUrl =
      this.apiEndpointService.getFullApiUrl('/account/saveuser');
    this.apiSaveCutoffUrl = this.apiEndpointService.getFullApiUrl(
      '/account/savecutoff'
    );

    this.loadUser();
    this.loadCutoff();
  }

  public userForm = this.fb.nonNullable.group({
    strFirstname: ['', Validators.required],
    strLastname: ['', Validators.required],
    strEmail: ['', EmailValidator()],
  });

  public cutOffForm = this.fb.nonNullable.group({
    intFirstCutOff: [
      1,
      [Validators.required, Validators.min(1), Validators.max(15)],
    ],
    intSecondCutOff: [
      16,
      [Validators.required, Validators.min(16), Validators.max(31)],
    ],
  });

  public isEditUserMode = false;
  public isEditCutoffMode = false;
  public authService = inject(AuthenticateService);
  public ordinalFirstCutoff: string = '';
  public ordinalSecondCutoff: string = '';
  public onSubmitUser() {
    this.isProcessing$.set(true);

    this.userForm.markAllAsTouched();
    if (this.userForm.valid) {
      this.dataSubscription = this.saveUserInfo(
        <HttpParamValueInterface>this.userForm.getRawValue()
      )
        .pipe(
          map((res: ApiResponse<user>) => this.saveUserSuccessful(res.Data)),
          finalize(() => this.apiComplete()),
          catchError((error: Error) => of(this.throwApiError(error)))
        )
        .subscribe();
    } else {
      this.isProcessing$.set(false);
    }
  }

  public onSubmitCutoff() {
    this.isProcessing$.set(true);

    this.cutOffForm.markAllAsTouched();
    if (this.cutOffForm.valid) {
      this.dataSubscription = this.saveCutOff(
        <HttpParamValueInterface>this.cutOffForm.getRawValue()
      )
        .pipe(
          map((res: ApiResponse<cutoff>) =>
            this.saveCutoffSuccessful(res.Data)
          ),
          finalize(() => this.apiComplete()),
          catchError((error: Error) => of(this.throwApiError(error)))
        )
        .subscribe();
    } else {
      this.isProcessing$.set(false);
    }
  }

  private saveUserInfo(data: HttpParamValueInterface): Observable<any> {
    return this.apiEndpointService.executeQuery<any>(
      'put',
      this.apiSaveUserUrl,
      data,
      null,
      this.authToken
    );
  }

  private saveCutOff(data: HttpParamValueInterface): Observable<any> {
    return this.apiEndpointService.executeQuery<any>(
      'post',
      this.apiSaveCutoffUrl,
      data,
      null,
      this.authToken
    );
  }

  private apiComplete(): void {
    this.cancelDataSubscription();
  }

  private saveUserSuccessful(user: user): void {
    this.snackbar.open('Save Successful', '', {
      duration: 3000,
      verticalPosition: 'top',
      panelClass: 'custom-snackbar'
    });

    this.isProcessing$.set(false);
    this.authService._user.set(user);
    this.loadUser();
  }

  private saveCutoffSuccessful(cutoff: cutoff): void {
    this.snackbar.open('Save Successful', '', {
      duration: 3000,
      verticalPosition: 'top',
    });

    this.isProcessing$.set(false);
    this.authService._cutoff.set(cutoff);
    this.loadCutoff();
  }

  private loadUser() {
    const user = this.authService._user();
    if (user) {
      this.userForm.patchValue({
        strFirstname: user.strFirstname,
        strLastname: user.strLastname,
        strEmail: user.strEmail,
      });
      this.isEditUserMode = false;
    }
  }

  private loadCutoff() {
    const cutoff = this.authService._cutoff();
    if (cutoff) {
      this.cutOffForm.patchValue({
        intFirstCutOff: cutoff.intFirstCutOff,
        intSecondCutOff: cutoff.intSecondCutOff,
      });
      this.isEditCutoffMode = false;
      this.ordinalFirstCutoff =
        OrdinalFormat(cutoff.intFirstCutOff) ?? '';
      this.ordinalSecondCutoff =
        OrdinalFormat(cutoff.intSecondCutOff) ?? '';
    }
  }

  public toggleEditUserMode() {
    this.isEditUserMode = !this.isEditUserMode;
  }

  public toggleEditCutoffMode() {
    this.isEditCutoffMode = !this.isEditCutoffMode;
  }
}
