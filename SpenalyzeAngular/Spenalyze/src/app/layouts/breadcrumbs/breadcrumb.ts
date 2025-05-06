import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { filter, map, Subscription } from 'rxjs';
import { MaterialModule } from '../../libraries/material.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-breadcrumb',
  templateUrl: './breadcrumb.html',
  styleUrls: ['./breadcrumb.scss'],
  imports: [MaterialModule, CommonModule, RouterModule]
})
export class BreadcrumbComponent implements OnInit, OnDestroy {
  breadcrumbs: Array<{ label: string, url: string }> = [];
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  private dataSubscription: Subscription | undefined;

  ngOnInit(): void {
    this.dataSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(() => {
        let root: ActivatedRoute = this.activatedRoute.root;
        this.breadcrumbs = [];
        this.createBreadcrumbs(root);
      })
    ).subscribe();
  }

  ngOnDestroy(): void {
    this.cancelDataSubscription();
  }

  private createBreadcrumbs(route: ActivatedRoute, url: string = '', breadcrumbs: Array<{ label: string, url: string }> = []): void {
    const children: ActivatedRoute[] = route.children;

    if (children.length === 0) {
      return;
    }

    for (const child of children) {
      const routeURL: string = child.snapshot.url.map(segment => segment.path).join('/');
      if (routeURL !== '') {
        const breadcrumbURL = `${url}${routeURL}/`;
        breadcrumbs.push({ label: `dashboard / ${routeURL}`, url: breadcrumbURL });
      }
      this.createBreadcrumbs(child, `${url}${routeURL}/`, breadcrumbs);
    }

    this.breadcrumbs = breadcrumbs;
  }

  private cancelDataSubscription(): void {
    if (!this.dataSubscription) {
      return;
    }
    this.dataSubscription.unsubscribe();
    this.dataSubscription = undefined;
  }
}
