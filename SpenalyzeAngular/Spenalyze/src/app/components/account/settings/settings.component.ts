import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { ApiEndpointService } from '../../../services/common/api-endpoint.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MaterialModule } from '../../../libraries/material.module';
import { ErrorMessageComponent } from '../../../libraries/error.component';
import { Subscription } from 'rxjs';
import {
  ApiResponse,
  HttpParamValueInterface,
} from '../../../models/common/api.interface';

@Component({
  selector: 'app-user-settings',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MaterialModule,
    CommonModule,
    ErrorMessageComponent,
  ],
  templateUrl: './settings.component.html',
  // styleUrls: ['./login.component.scss'],
})
export class SettingsComponent implements OnInit, OnDestroy {
  private fb = inject(FormBuilder);
  private apiEndPointService = inject(ApiEndpointService);

  private apiSettingsUrl: string = '';
  private dataSubscription: Subscription | undefined;


  private cancelDataSubscription(): void {
    if (!this.dataSubscription) {
      return;
    }
    this.dataSubscription.unsubscribe();
    this.dataSubscription = undefined;
  }


  ngOnInit(): void {
    this.apiSettingsUrl = this.apiEndPointService.getFullApiUrl('/account/savecutoff');
  }

  ngOnDestroy(): void {
    this.cancelDataSubscription();
  }
}
