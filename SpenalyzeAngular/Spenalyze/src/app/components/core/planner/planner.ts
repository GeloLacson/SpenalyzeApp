import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Subscription, pipe, map, catchError, finalize, Observable, of } from 'rxjs';
import { ApiEndpointService } from '../../../services/common/api-endpoint.service';
import { AuthenticateService } from '../../../services/authentication/authenticate.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'planner',
  imports: [],
  templateUrl: './planner.html'
})
export class PlannerComponent implements OnInit, OnDestroy {
  apiEndPointService = inject(ApiEndpointService);
  authService = inject(AuthenticateService)
  private apiUrl = '';
  public WelcomeHeader = '';
  dataSubscription: Subscription | undefined;
  firstName : any = '';
  lastName: any = '';

  ngOnInit(): void {
    this.apiUrl = this.apiEndPointService.getFullApiUrl('/Home/');
    this.dataSubscription = this.getWelcomeHeader().pipe(
              map((res: {message: string}) => this.WelcomeHeader = res.message),
              catchError((error: Error) => {
                
                if (error instanceof HttpErrorResponse) {
                  if (error.status === 401){
                    this.authService.Logout();
                  }
                  else {
                    alert(error.message);
                  }
                }
                else {
                  alert(error.message);
                }
                return of(error);
              }),
              finalize(() => this.cancelDataSubscription())
            )
            .subscribe();

  }

  private getWelcomeHeader() : Observable<{message: string}> {
    const token = localStorage.getItem('auth_token');
    return this.apiEndPointService.executeQuery<{message: string}>(
          'get',
          this.apiUrl,
          null,
          null,
          token
        );
  }

  private cancelDataSubscription(): void {
    if (!this.dataSubscription) {
      return;
    }
    this.dataSubscription.unsubscribe();
    this.dataSubscription = undefined;
  }

  ngOnDestroy(): void {
    this.cancelDataSubscription();
  }
}
