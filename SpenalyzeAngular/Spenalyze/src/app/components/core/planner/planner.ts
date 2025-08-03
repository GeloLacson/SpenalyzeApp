import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Subscription, pipe, map, catchError, finalize, Observable, of } from 'rxjs';
import { ApiEndpointService } from '../../../services/common/api-endpoint.service';
import { AuthenticateService } from '../../../services/authentication/authenticate.service';
import { HttpErrorResponse } from '@angular/common/http';
import { MaterialModule } from '../../../libraries/material.module';
import { BaseComponent } from '../../base/base.component';
import { Months, generateYears } from '../../../models/common/app.constants';

@Component({
  selector: 'planner',
  imports: [MaterialModule],
  templateUrl: './planner.html',
   styleUrls: ['./planner.scss'],
})
export class PlannerComponent extends BaseComponent implements OnInit  {
  private apiGetIncomeAllocationUrl: string = '';
  
  
  public months = Months;
  public years = generateYears();


  constructor(){
    super();
  }




}
