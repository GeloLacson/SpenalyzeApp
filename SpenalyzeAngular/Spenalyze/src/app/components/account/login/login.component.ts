import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { catchError, finalize, map, Observable, of, Subscription } from 'rxjs';
import { user } from '../../../models/authentication/user.interface';
import { MaterialModule } from '../../../libraries/material.module';
import { ApiEndpointService } from '../../../services/common/api-endpoint.service';
import { AuthenticateService } from '../../../services/authentication/authenticate.service';
import { ErrorMessageComponent } from '../../../libraries/error.component';
import {
  ApiResponse,
  HttpParamValueInterface,
} from '../../../models/common/api.interface';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    RouterOutlet,
    ReactiveFormsModule,
    MaterialModule,
    CommonModule,
    RouterLink,
    ErrorMessageComponent
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit, OnDestroy {
  private fb = inject(FormBuilder);
  private apiEndPointService = inject(ApiEndpointService);
  private authService = inject(AuthenticateService);
  private router = inject(Router);

  private apiLoginUrl: string = '';
  private dataSubscription: Subscription | undefined;

  private loadUserAuthentication(response: { user: user }): void {
    if (response) {
      this.authService.Login(<user>response);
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

  private loadUserAuthenticationError(error: Error): null {
    this.isProcessing$.set(false);
    if (error instanceof HttpErrorResponse) {
      if (error.status === 401) {
        alert(`${error.error.Message}`); //to replace this with a global component for errors
      } else {
        alert(error.message);
      }
    }
    this.authService.Logout();

    return null;
  }

  private authenticateUser(data: HttpParamValueInterface): Observable<any> {
    return this.apiEndPointService.executeQuery<any>(
      'post',
      this.apiLoginUrl,
      data
    );
  }

  private cancelDataSubscription(): void {
    if (!this.dataSubscription) {
      return;
    }
    this.dataSubscription.unsubscribe();
    this.dataSubscription = undefined;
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

  public isProcessing$ = signal(false);

  public onSubmit() {
    this.isProcessing$.set(true);
    this.loginForm.markAllAsTouched();
    if (this.loginForm.valid) {
      const formData = this.loginForm.value;
      this.dataSubscription = this.authenticateUser(
        <HttpParamValueInterface>this.loginForm.getRawValue()
      )
        .pipe(
          map((res: ApiResponse<any>) => this.loadUserAuthentication(res.Data)),
          finalize(() => this.loadUserAuthenticationComplete()),
          catchError((error: Error) =>
            of(this.loadUserAuthenticationError(error))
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

  ngOnInit(): void {
    this.apiLoginUrl = this.apiEndPointService.getFullApiUrl('/account/login');
    this.checkRememberMe();
  }

  ngOnDestroy(): void {
    this.cancelDataSubscription();
  }
}
