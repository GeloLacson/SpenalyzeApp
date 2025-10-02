import { Injectable, inject, signal, computed } from '@angular/core';
import { user, cutoff, userData } from '../../models/authentication/user.interface';
import { catchError, map, of } from 'rxjs';
import { ApiResponse } from '../../models/common/api.interface';
import { BaseService } from '../common/base.service';

@Injectable({
  providedIn: 'root',
})
export class AuthenticateService extends BaseService {
  public _user = signal<user | null>(null);
  public _cutoff = signal<cutoff | null>(null);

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

    const apiValidateUrl = this.getFullApiUrl(
      `/account/tokenvalidate?token=${token}`
    );

    return this.executeQuery<any>('get', apiValidateUrl, null)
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
