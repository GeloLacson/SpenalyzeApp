import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MaterialModule } from '../../../libraries/material.module';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ErrorMessageComponent } from '../../../libraries/error.component';
import { Observable, map, of, finalize, catchError } from 'rxjs';
import {
  ApiResponse,
  HttpParamValueInterface,
} from '../../../models/common/api.interface';
import { BaseComponent } from '../../base/base.component';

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
  // styleUrls: ['./login.component.scss'],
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
  }

  public userForm = this.fb.nonNullable.group({
    strFirstname: ['', Validators.required],
    strLastname: ['', Validators.required],
  });

  public cutOffForm = this.fb.nonNullable.group({
    intFirstCutOff: [
      '',
      [Validators.required, Validators.min(1), Validators.max(15)],
    ],
    intSecondCutOff: [
      '',
      [Validators.required, Validators.min(16), Validators.max(31)],
    ],
  });

  public onSubmitUser() {
    let params: HttpParamValueInterface = {};

    this.isProcessing$.set(true);

    this.userForm.markAllAsTouched();
    if (this.userForm.valid) {
      const formData = this.userForm.value;
      this.dataSubscription = this.saveUserInfo(
        <HttpParamValueInterface>this.userForm.getRawValue()
      )
        .pipe(
          map((res: ApiResponse) => this.saveSuccessful()),
          finalize(() => this.saveUserComplete()),
          catchError((error: Error) => of(this.throwApiError(error)))
        )
        .subscribe();
    } else {
      this.isProcessing$.set(false);
    }
  }

  public onSubmitCutoff() {
    let params: HttpParamValueInterface = {};

    this.isProcessing$.set(true);

    this.cutOffForm.markAllAsTouched();
    if (this.cutOffForm.valid) {
      const formData = this.cutOffForm.value;
      this.dataSubscription = this.saveCutOff(
        <HttpParamValueInterface>this.cutOffForm.getRawValue()
      )
        .pipe(
          map((res: ApiResponse) => this.saveSuccessful()),
          finalize(() => this.saveCutoffComplete()),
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

  private saveUserComplete(): void {
    this.cancelDataSubscription();
  }

  private saveCutoffComplete(): void {
    this.cancelDataSubscription();
  }

  private saveSuccessful(): void {
    this.snackbar.open('Save Successful', '', {
      duration: 3000,
      verticalPosition: 'top'
    });
  }
}
