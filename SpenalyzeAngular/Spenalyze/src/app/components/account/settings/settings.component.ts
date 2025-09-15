import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MaterialModule } from '../../../libraries/material.module';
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
import { SettingsService } from '../../../services/account/settings.service';

@Component({
  selector: 'app-user-settings',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MaterialModule,
    CommonModule
  ],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss'],
})
export class SettingsComponent extends BaseComponent {
  constructor() {
    super();
  }
  private fb = inject(FormBuilder);
  private settingsService = inject(SettingsService);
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
      this.dataSubscription = this.settingsService.saveUserInfo(
        <HttpParamValueInterface>this.userForm.getRawValue(),
        this.apiSaveUserUrl,
        this.authToken
      )
        .pipe(
          map((res: ApiResponse<user>) => {
            this.isProcessing$.set(false);
            this.settingsService.saveUserSuccessful(res.Data);
            this.loadUser();
          }),
          finalize(() => this.cancelDataSubscription()),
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
      this.dataSubscription = this.settingsService.saveCutOff(
        <HttpParamValueInterface>this.cutOffForm.getRawValue(),
        this.apiSaveCutoffUrl,
        this.authToken
      )
        .pipe(
          map((res: ApiResponse<cutoff>) => {
            this.settingsService.saveCutoffSuccessful(res.Data)
            this.isProcessing$.set(false);
            this.loadCutoff();
          }
          ),
          finalize(() => this.cancelDataSubscription()),
          catchError((error: Error) => of(this.throwApiError(error)))
        )
        .subscribe();
    } else {
      this.isProcessing$.set(false);
    }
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
