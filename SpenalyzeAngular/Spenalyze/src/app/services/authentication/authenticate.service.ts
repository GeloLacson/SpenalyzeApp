import { Injectable, inject, signal, computed } from '@angular/core';
import { user } from '../../models/authentication/user.interface';
import { ApiEndpointService } from '../../services/common/api-endpoint.service';
import { catchError, map, of } from 'rxjs';
import { ApiResponse } from '../../models/common/api.interface';

@Injectable({
  providedIn: 'root',
})
export class AuthenticateService {
  public _user = signal<user | null>(null);

  apiEndPointService = inject(ApiEndpointService);

  public Login(user: user) {
    localStorage.setItem('auth_token', user.strToken ?? '');
    this._user.set(user);
  }

  public Logout() {
    localStorage.removeItem('auth_token');
    this._user.set(null);
  }

  public CheckTokenValidity() {
    const token = localStorage.getItem('auth_token');

    if (!token) {
      return of(null);
    }

    const apiValidateUrl = this.apiEndPointService.getFullApiUrl(
      `/account/tokenvalidate?token=${token}`
    );

    return this.apiEndPointService
      .executeQuery<ApiResponse<any>>('get', apiValidateUrl, null)
      .pipe(
        map((res) => { 
          this._user.set(<user>res.Data);        
          return <user>res.Data;
        }),
        catchError((error) => {
          this._user.set(null);
          return of(null)
        })
      );
  }
}
