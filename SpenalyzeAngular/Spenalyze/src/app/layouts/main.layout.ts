import { Component, inject, OnInit } from '@angular/core';
import { MaterialModule } from '../libraries/material.module';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map, Subscription } from 'rxjs';
import { BreadcrumbComponent } from './breadcrumbs/breadcrumb';
import { AuthenticateService } from '../services/common/authenticate.service';

@Component({
  selector: 'app-main',
  imports: [RouterModule, MaterialModule, BreadcrumbComponent],
  templateUrl: './main.layout.html',
  styleUrls: ['./main.layout.scss']
})
export class MainLayoutComponent implements OnInit {
    authService = inject(AuthenticateService);
    router = inject(Router);
    breakpointObserver = inject(BreakpointObserver);
    isSidenavOpen = false;
    sidenavMode: 'over' | 'side' = 'side';
    private dataSubscription: Subscription | undefined;


    public onLogout() : void {
      this.authService.Logout();
      this.router.navigate(['/login']);

    }

    public onMenuClick() : void {
      this.dataSubscription = this.breakpointObserver.observe([Breakpoints.Small, Breakpoints.XSmall])
      .pipe(
        map((res: any)=> {
        if (res.matches) {
          this.sidenavMode = 'over';
          this.isSidenavOpen = false;
        } else {
          this.sidenavMode = 'side';
          this.isSidenavOpen = true;
        }
      })
      ).subscribe();
    }

    private cancelDataSubscription(): void {
      if (!this.dataSubscription) {
        return;
      }
      this.dataSubscription.unsubscribe();
      this.dataSubscription = undefined;
    }

    ngOnInit(): void {
      this.dataSubscription = this.breakpointObserver.observe([Breakpoints.Small, Breakpoints.XSmall])
      .pipe(
        map((res: any)=> {
        if (res.matches) {
          this.sidenavMode = 'over';
          this.isSidenavOpen = false;
        } else {
          this.sidenavMode = 'side';
          this.isSidenavOpen = false;
        }
      })
      ).subscribe();
    }

    ngOnDestroy(): void {
      this.cancelDataSubscription();
    }
}
