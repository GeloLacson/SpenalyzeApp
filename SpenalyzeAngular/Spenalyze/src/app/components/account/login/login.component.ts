import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { catchError, finalize, map, Observable, of, Subscription } from 'rxjs';
import { authDto, loginDto } from '../../../models/authentication/auth.interface';
import { MaterialModule } from '../../../material.module';
import { ApiEndpointService } from '../../../services/common/api-endpoint.service';
import { AuthenticateService } from '../../../services/authentication/authenticate.service';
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
  });

  isButtonClicked$ = signal(false);

  public ngOnInit(): void {
    this.apiLoginUrl = this.apiEndPointService.getFullApiUrl('/account/login');
  }

  public onSubmit() {
    this.isButtonClicked$.set(true);
    this.loginForm.markAllAsTouched();
    if (this.loginForm.valid) {
      this.dataSubscription = this.authenticateUser()
        .pipe(
          map((res: { user: authDto }) => this.loadUserAuthentication(res)),
          finalize(() => this.loadUserAuthenticationComplete()),
          catchError((error: Error) => of(this.loadUserAuthenticationError(error)))          
        )
        .subscribe();
    }
    else {
      this.isButtonClicked$.set(false);
    }
  }

  public loadUserAuthentication(response: { user: authDto }): void {
      if (response?.user) {
        this.authService.Login(response?.user);                
      }
      else {
        this.authService.Logout();
        alert('Error occured while trying to make an API Call');        
      }      
  }

  public loadUserAuthenticationComplete(): void {
    this.isButtonClicked$.set(false);
    this.cancelDataSubscription();
    this.router.navigate(['/']);
  }

  public loadUserAuthenticationError(error: Error): null {    
    this.isButtonClicked$.set(false);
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

  private authenticateUser(): Observable<{ user: authDto }> {
    let body: loginDto = <loginDto>this.loginForm.getRawValue();
    return this.apiEndPointService.executeQuery<{ user: authDto }>(
      'post',
      this.apiLoginUrl,
      body
    );
  }

  private cancelDataSubscription(): void {
    if (!this.dataSubscription) {
      return;
    }
    this.dataSubscription.unsubscribe();
    this.dataSubscription = undefined;
  }

  public ngOnDestroy(): void {
    this.cancelDataSubscription();
  }
}
