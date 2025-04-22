import { inject } from '@angular/core';
import {
  CanActivateFn,
  Router
} from '@angular/router';
import { AuthenticateService } from './authenticate.service';
import { map, catchError, EMPTY, of } from 'rxjs';

export const authChecker: CanActivateFn = () => {
  const authService = inject(AuthenticateService);
  const router = inject(Router);

  return authService.CheckTokenValidity().pipe(
    map((user) => {
      if (user) {
        return true;
      } else {
        router.navigate(['/login']);
        return false;
      }
    }),
    catchError((error) => {
      alert('Session Expired. Please login again');
      router.navigate(['/login']);
      return of(false);
    })
  );
};
