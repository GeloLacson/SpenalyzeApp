import {
  HttpClient,
  HttpErrorResponse,
  HttpHeaders,
  HttpParams,
  HttpParamsOptions,
} from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import {
  ApiResponse,
  HttpParamValueInterface,
} from '../../models/common/api.interface';

@Injectable({
  providedIn: 'root',
})
export class ApiEndpointService {
  public readonly API_URL = 'https://localhost:7034/api';

  http = inject(HttpClient);

  // Add any utility functions if necessary
  getFullApiUrl(endpoint: string): string {
    return `${this.API_URL}${endpoint}`;
  }

  public executeQuery<T>(
    method: string,
    url: string,
    requestBody: any,
    filter?: any,
    authToken?: any
  ): Observable<ApiResponse<T>> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: authToken ? `Bearer ${authToken}` : '',
    });

    const params = new HttpParams(<HttpParamsOptions>{
      fromObject: <HttpParamValueInterface>filter,
    });

    const requestOptions = { headers: headers, params: params };

    switch (method.toLowerCase()) {
      case 'post':
        return this.http
          .post<ApiResponse<T>>(url, requestBody, requestOptions)
          .pipe(
            catchError((err: HttpErrorResponse) => {
              return throwError(() => err);
            })
          );
      case 'put':
        return this.http
          .put<ApiResponse<T>>(url, requestBody, requestOptions)
          .pipe(
            catchError((err: HttpErrorResponse) => {
              return throwError(() => err);
            })
          );

      case 'delete':
        return this.http.delete<ApiResponse<T>>(url, requestOptions).pipe(
          catchError((err: HttpErrorResponse) => {
            return throwError(() => err);
          })
        );

      case 'get':
      default:
        return this.http.get<ApiResponse<T>>(url, requestOptions).pipe(
          catchError((err: HttpErrorResponse) => {
            return throwError(() => err);
          })
        );
    }
  }
}
