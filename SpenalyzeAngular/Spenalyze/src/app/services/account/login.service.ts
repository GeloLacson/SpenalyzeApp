import { inject, Injectable } from '@angular/core';
import {
  ApiResponse,
  HttpParamValueInterface,
} from '../../models/common/api.interface';
import { catchError, finalize, map, Observable, of, Subscription } from 'rxjs';
import { AuthenticateService } from '../common/authenticate.service';
import { userData } from '../../models/authentication/user.interface';
import { BaseService } from '../common/base.service';

@Injectable({
  providedIn: 'root',
})
export class LoginService extends BaseService {
  public authService = inject(AuthenticateService);

  constructor() {
    super();
  }

  public validateUserLogin(
    loginData: any
  ): Observable<any> {
    if (loginData.ysnRememberMe) {
      localStorage.setItem('strUsername', loginData.strUsername ?? '');
      localStorage.setItem('strPassword', loginData.strPassword ?? '');
      localStorage.setItem('ysnRememberMe', 'true');
    } else {
      localStorage.removeItem('strUsername');
      localStorage.removeItem('strPassword');
      localStorage.removeItem('ysnRememberMe');
    }
    return this.login(
      <HttpParamValueInterface>loginData,
      this.getFullApiUrl('/account/login')
    );
  }

  private login(
    data: HttpParamValueInterface,
    apiLoginUrl: string
  ): Observable<any> {
    return this.executeQuery<any>('post', apiLoginUrl, data);
  }

  public authenticateUser(response: userData): void {
    if (response) {
      this.authService.Login(<userData>response);
    } else {
      this.authService.Logout();
      alert('Error occured while trying to make an API Call');
    }
  }
}
