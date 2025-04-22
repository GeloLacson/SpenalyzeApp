import { Injectable, inject, signal, computed } from '@angular/core';
import { authDto } from '../../models/authentication/auth.interface';
import { ApiEndpointService } from '../../services/common/api-endpoint.service';
import { catchError, map, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthenticateService {
  public _user = signal<authDto | null>(null);

  apiEndPointService = inject(ApiEndpointService);

  public Login(user: authDto) {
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
      .executeQuery<{ user: authDto }>('get', apiValidateUrl, null)
      .pipe(
        map((res) => { 
          this._user.set(res.user);        
          return res.user;
        }),
        catchError((error) => {
          this._user.set(null);
          return of(null)
        })
      );
  }
}
