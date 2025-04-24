import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { catchError, finalize, map, Observable, of, Subscription } from 'rxjs';
import { user } from '../../../models/authentication/user.interface';
import { MaterialModule } from '../../../material.module';
import { ApiEndpointService } from '../../../services/common/api-endpoint.service';
import { AuthenticateService } from '../../../services/authentication/authenticate.service';
import { HttpParamValueInterface } from '../../../models/common/api.interface';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    RouterOutlet,
    ReactiveFormsModule,
    MaterialModule,
    CommonModule,
    RouterLink,
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit, OnDestroy {
  fb = inject(FormBuilder);
  apiEndPointService = inject(ApiEndpointService);
  authService = inject(AuthenticateService);
  router = inject(Router);

  apiLoginUrl: string = '';
  dataSubscription: Subscription | undefined;
  loginForm = this.fb.nonNullable.group({
    strUsername: ['', Validators.required],
    strPassword: ['', Validators.required],
    ysnRememberMe: [false]
  });

  isLoggingIn$ = signal(false);

  public ngOnInit(): void {
    this.apiLoginUrl = this.apiEndPointService.getFullApiUrl('/account/login');
    this.checkRememberMe();
  }

  public onSubmit() {
    this.isLoggingIn$.set(true);
    this.loginForm.markAllAsTouched();
    if (this.loginForm.valid) {
      const formData = this.loginForm.value;
      this.dataSubscription = this.authenticateUser(<HttpParamValueInterface>this.loginForm.getRawValue())
        .pipe(
          map((res: { user: user }) => this.loadUserAuthentication(res)),
          finalize(() => this.loadUserAuthenticationComplete()),
          catchError((error: Error) => of(this.loadUserAuthenticationError(error)))          
        )
        .subscribe();
        if (formData.ysnRememberMe){
          localStorage.setItem('strUsername', formData.strUsername?? "");
          localStorage.setItem('strPassword', formData.strPassword?? "");
          localStorage.setItem('ysnRememberMe', 'true');
        }
        else{
          localStorage.removeItem('strUsername');
          localStorage.removeItem('strPassword');
          localStorage.removeItem('ysnRememberMe');
        }
    }
    else {
      this.isLoggingIn$.set(false);
    }
  }

  private loadUserAuthentication(response: { user: user }): void {
      if (response?.user) {
        this.authService.Login(response?.user);                
      }
      else {
        this.authService.Logout();
        alert('Error occured while trying to make an API Call');        
      }      
  }

  private loadUserAuthenticationComplete(): void {
    this.isLoggingIn$.set(false);
    this.cancelDataSubscription();
    this.router.navigate(['/']);
  }

  private loadUserAuthenticationError(error: Error): null {    
    this.isLoggingIn$.set(false);
    if (error instanceof HttpErrorResponse) {
      if (error.status === 401){
        alert(`${error.error?.message}: ${error.error?.details}`); //to replace this with a global component for errors
      }
      else {
        alert(error.message);
      }
    }
    this.authService.Logout();

    return null;
  }

  private authenticateUser(data: HttpParamValueInterface): Observable<any> {
    return this.apiEndPointService.executeQuery<{ user: user }>(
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

  private checkRememberMe(){
    const rememberedUsername = localStorage.getItem('strUsername');
    const rememberedPassword = localStorage.getItem('strPassword');
    const rememberMe = localStorage.getItem('ysnRememberMe') === 'true';

    if (rememberMe && rememberedUsername) {
      // Pre-fill the form with saved username and password
      this.loginForm.patchValue({
        strUsername: rememberedUsername,
        strPassword: rememberedPassword?? "",
        ysnRememberMe: true
      });
    }
  }

  public ngOnDestroy(): void {
    this.cancelDataSubscription();
  }
}
