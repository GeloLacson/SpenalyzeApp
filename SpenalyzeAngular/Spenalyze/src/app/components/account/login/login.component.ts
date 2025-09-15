import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { catchError, finalize, map, of } from 'rxjs';
import { MaterialModule } from '../../../libraries/material.module';
import { ErrorMessageComponent } from '../../../libraries/error.component';
import { ApiResponse } from '../../../models/common/api.interface';
import { BaseComponent } from '../../base/base.component';
import { LoginService } from '../../../services/account/login.service';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    RouterOutlet,
    ReactiveFormsModule,
    MaterialModule,
    CommonModule,
    RouterLink,
    ErrorMessageComponent,
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent extends BaseComponent {
  constructor() {
    super();
  }
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private loginService = inject(LoginService);

  private apiLoginUrl: string = '';

  public loginForm = this.fb.nonNullable.group({
    strUsername: ['', Validators.required],
    strPassword: ['', Validators.required],
    ysnRememberMe: [false],
  });

  public onSubmit() {
    this.isProcessing$.set(true);
    this.loginForm.markAllAsTouched();
    if (this.loginForm.valid) {
      this.dataSubscription = this.loginService
        .validateUserLogin(this.loginForm.getRawValue(), this.apiLoginUrl)
        .pipe(
          map((res: ApiResponse) =>
            this.loginService.authenticateUser(res.Data)
          ),
          finalize(() => {
            this.isProcessing$.set(false);
            this.cancelDataSubscription();
            this.router.navigate(['/']);
          }),
          catchError((error: Error) => of(this.throwApiError(error)))
        ).subscribe();
    } else {
      this.isProcessing$.set(false);
    }
  }

  public currentYear: number = new Date().getFullYear();

  override ngOnInit(): void {
    this.apiLoginUrl = this.apiEndpointService.getFullApiUrl('/account/login');
    this.checkRememberMe();
  }

  public checkRememberMe() {
    const rememberedUsername = localStorage.getItem('strUsername');
    const rememberedPassword = localStorage.getItem('strPassword');
    const rememberMe = localStorage.getItem('ysnRememberMe') === 'true';

    if (rememberMe && rememberedUsername) {
      this.loginForm.patchValue({
        strUsername: rememberedUsername,
        strPassword: rememberedPassword ?? '',
        ysnRememberMe: true,
      });
    }
  }
}
