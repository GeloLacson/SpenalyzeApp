import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { catchError, finalize, map, Observable, of, Subscription } from 'rxjs';
import { userData } from '../../../models/authentication/user.interface';
import { MaterialModule } from '../../../libraries/material.module';
import { AuthenticateService } from '../../../services/authentication/authenticate.service';
import { ErrorMessageComponent } from '../../../libraries/error.component';
import {
  ApiResponse,
  HttpParamValueInterface,
} from '../../../models/common/api.interface';
import { BaseComponent } from '../../base/base.component';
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
  private authService = inject(AuthenticateService);
  private router = inject(Router);

  private apiLoginUrl: string = '';

  private loadUserAuthentication(response: userData): void {
    if (response) {
      this.authService.Login(<userData>response);
    } else {
      this.authService.Logout();
      alert('Error occured while trying to make an API Call');
    }
  }

  private loadUserAuthenticationComplete(): void {
    this.isProcessing$.set(false);
    this.cancelDataSubscription();
    this.router.navigate(['/']);
  }

  private authenticateUser(data: HttpParamValueInterface): Observable<any> {
    return this.apiEndpointService.executeQuery<any>(
      'post',
      this.apiLoginUrl,
      data
    );
  }

  private checkRememberMe() {
    const rememberedUsername = localStorage.getItem('strUsername');
    const rememberedPassword = localStorage.getItem('strPassword');
    const rememberMe = localStorage.getItem('ysnRememberMe') === 'true';

    if (rememberMe && rememberedUsername) {
      // Pre-fill the form with saved username and password
      this.loginForm.patchValue({
        strUsername: rememberedUsername,
        strPassword: rememberedPassword ?? '',
        ysnRememberMe: true,
      });
    }
  }

  public loginForm = this.fb.nonNullable.group({
    strUsername: ['', Validators.required],
    strPassword: ['', Validators.required],
    ysnRememberMe: [false],
  });

  public onSubmit() {
    this.isProcessing$.set(true);
    this.loginForm.markAllAsTouched();
    if (this.loginForm.valid) {
      const formData = this.loginForm.value;
      this.dataSubscription = this.authenticateUser(
        <HttpParamValueInterface>this.loginForm.getRawValue()
      )
        .pipe(
          map((res: ApiResponse) => this.loadUserAuthentication(res.Data)),
          finalize(() => this.loadUserAuthenticationComplete()),
          catchError((error: Error) =>
            of(this.throwApiError(error))
          )
        )
        .subscribe();
      if (formData.ysnRememberMe) {
        localStorage.setItem('strUsername', formData.strUsername ?? '');
        localStorage.setItem('strPassword', formData.strPassword ?? '');
        localStorage.setItem('ysnRememberMe', 'true');
      } else {
        localStorage.removeItem('strUsername');
        localStorage.removeItem('strPassword');
        localStorage.removeItem('ysnRememberMe');
      }
    } else {
      this.isProcessing$.set(false);
    }
  }

  public currentYear: number = new Date().getFullYear();

  override ngOnInit(): void {
    this.apiLoginUrl = this.apiEndpointService.getFullApiUrl('/account/login');
    this.checkRememberMe();
  }
}
