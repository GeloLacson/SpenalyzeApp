import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { BaseService } from '../../services/common/base.service';

@Component({
  selector: 'base-component',
  standalone: true,
  imports: [CommonModule],
  template: '',
})
export class BaseComponent implements OnInit, OnDestroy {
  public dataSubscription: Subscription | undefined;
  public isProcessing$ = signal(false);
  public baseService = inject(BaseService);
  public readonly authToken = localStorage.getItem('auth_token');
  public readonly currentYear: number = new Date().getFullYear();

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
      switch (error.status) {
        case 401:
        case 500:
          alert(`${error.error.Message}`);
          console.error(error.error.Errors);
          break;
        default:
          console.log(error.message);
          alert('Unable to connect API Server network');
          break;
      }
    }
    this.cancelDataSubscription();
    return null;
  }
}
