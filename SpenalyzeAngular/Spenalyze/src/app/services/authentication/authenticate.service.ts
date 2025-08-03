import { Injectable, inject, signal, computed } from '@angular/core';
import { user, cutoff, userData } from '../../models/authentication/user.interface';
import { ApiEndpointService } from '../../services/common/api-endpoint.service';
import { catchError, map, of } from 'rxjs';
import { ApiResponse } from '../../models/common/api.interface';

@Injectable({
  providedIn: 'root',
})
export class AuthenticateService {
  public _user = signal<user | null>(null);
  public _cutoff = signal<cutoff | null>(null);

  apiEndPointService = inject(ApiEndpointService);

  public Login(userData: userData) {
    localStorage.setItem('auth_token', userData.user.strToken ?? '');
    this._user.set(userData.user);
    this._cutoff.set(userData.cutoff);
  }

  public Logout() {
    localStorage.removeItem('auth_token');
    this._user.set(null);
    this._cutoff.set(null);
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
      .executeQuery<any>('get', apiValidateUrl, null)
      .pipe(
        map((res) => {
          this._user.set(res.Data.user);
          this._cutoff.set(<cutoff>res.Data.cutoff);
          return <userData>res.Data;
        }),
        catchError((error) => {
          this._user.set(null);
          this._cutoff.set(null);
          return of(null);
        })
      );
  }
}
