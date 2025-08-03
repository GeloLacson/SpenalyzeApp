import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { Subscription, Observable, map, of, finalize, catchError } from 'rxjs';
import { ApiEndpointService } from '../../services/common/api-endpoint.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'base-component',
  standalone: true,
  imports: [CommonModule],
  template: '',
})
export class BaseComponent implements OnInit, OnDestroy {
  public dataSubscription: Subscription | undefined;
  public isProcessing$ = signal(false);
  public apiEndpointService = inject(ApiEndpointService);
  public readonly authToken = localStorage.getItem('auth_token');

  ngOnInit(): void {}

  ngOnDestroy(): void {
    this.cancelDataSubscription();
  }

  public cancelDataSubscription(): void {
    if (!this.dataSubscription) {
      return;
    }
    this.dataSubscription.unsubscribe();
    this.dataSubscription = undefined;
  }

  public throwApiError(error: Error): null {
    this.isProcessing$.set(false);
    if (error instanceof HttpErrorResponse) {
      if (error.status === 401) {
        alert(`${error.error.Message}`);
      } else {
        console.log(error.message);
        alert("Unable to connect API Server network");
      }
    }
    this.cancelDataSubscription();
    return null;
  }
}
