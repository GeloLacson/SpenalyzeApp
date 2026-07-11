import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { catchError, finalize, map, of } from 'rxjs';

import { MaterialModule } from '../../../libraries/material.module';
import { BaseComponent } from '../../base/base.component';

import {
  ApiResponse,
  HttpParamValueInterface,
} from '../../../models/common/api.interface';

import { user } from '../../../models/authentication/user.interface';
import { EmailValidator } from '../../../models/common/app.functions';

import { AuthenticateService } from '../../../services/common/authenticate.service';
import { SettingsService } from '../../../services/account/settings.service';

@Component({
  selector: 'app-user-settings',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MaterialModule,
  ],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss'],
})
export class SettingsComponent extends BaseComponent {
  constructor() {
    super();
  }

  private fb = inject(FormBuilder);

  public authService = inject(AuthenticateService);
  public settingsService = inject(SettingsService);

  override ngOnInit(): void {
    this.loadUser();
  }

  public userForm = this.fb.nonNullable.group({
    strFirstname: ['', Validators.required],
    strLastname: ['', Validators.required],
    strEmail: ['', EmailValidator()],
  });

  public onSubmitUser(): void {
    this.isProcessing$.set(true);

    this.userForm.markAllAsTouched();

    if (!this.userForm.valid) {
      this.isProcessing$.set(false);
      return;
    }

    this.dataSubscription = this.settingsService
      .saveUserInfo(
        this.userForm.getRawValue() as HttpParamValueInterface
      )
      .pipe(
        map((res: ApiResponse<user>) => {
          this.settingsService.saveUserSuccessful(res.Data);
          this.loadUser();
        }),
        finalize(() => {
          this.isProcessing$.set(false);
        }),
        catchError((error: Error) => of(this.throwApiError(error)))
      )
      .subscribe();
  }

  private loadUser(): void {
    const user = this.authService._user();

    if (!user) {
      return;
    }

    this.userForm.patchValue({
      strFirstname: user.strFirstname ?? '',
      strLastname: user.strLastname ?? '',
      strEmail: user.strEmail ?? '',
    });
  }
}