import { inject, Injectable } from '@angular/core';
import {
  ApiResponse,
  HttpParamValueInterface,
} from '../../models/common/api.interface';
import { catchError, finalize, map, Observable, of, Subscription } from 'rxjs';
import { ApiEndpointService } from '../common/api-endpoint.service';
import { FormGroup } from '@angular/forms';
import { AuthenticateService } from '../authentication/authenticate.service';
import { userData } from '../../models/authentication/user.interface';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  public apiEndpointService = inject(ApiEndpointService);
  public authService = inject(AuthenticateService);

  constructor() {}

  public validateUserLogin(
    loginForm: FormGroup,
    apiLoginUrl: string
  ): Observable<any> {
    const formData = loginForm.value;

    if (formData.ysnRememberMe) {
      localStorage.setItem('strUsername', formData.strUsername ?? '');
      localStorage.setItem('strPassword', formData.strPassword ?? '');
      localStorage.setItem('ysnRememberMe', 'true');
    } else {
      localStorage.removeItem('strUsername');
      localStorage.removeItem('strPassword');
      localStorage.removeItem('ysnRememberMe');
    }
    return this.login(
      <HttpParamValueInterface>loginForm.getRawValue(),
      apiLoginUrl
    );
  }

  private login(
    data: HttpParamValueInterface,
    apiLoginUrl: string
  ): Observable<any> {
    return this.apiEndpointService.executeQuery<any>('post', apiLoginUrl, data);
  }

  public checkRememberMe(loginForm: FormGroup) {
    const rememberedUsername = localStorage.getItem('strUsername');
    const rememberedPassword = localStorage.getItem('strPassword');
    const rememberMe = localStorage.getItem('ysnRememberMe') === 'true';

    if (rememberMe && rememberedUsername) {
      loginForm.patchValue({
        strUsername: rememberedUsername,
        strPassword: rememberedPassword ?? '',
        ysnRememberMe: true,
      });
    }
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
