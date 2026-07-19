import { Routes } from '@angular/router';
import { LoginComponent } from './components/account/login/login.component';
import { MainLayoutComponent } from './layouts/main.layout';
import { authChecker } from './services/common/auth.checker';
import { IncomeComponent } from './components/core/income/income.component';
import { SettingsComponent } from './components/account/settings/settings.component';
import { DashboardComponent } from './components/landing/dashboard/dashboard.component';
import { WelcomeComponent } from './components/landing/welcome/welcome.component';
import { CategoryComponent } from './components/core/category/category.component';
import { PlannerComponent } from './components/core/planner/planner.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'welcome', component: WelcomeComponent },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: 'category',
        component: CategoryComponent,
        canActivate: [authChecker],
      },
      {
        path: 'income',
        component: IncomeComponent,
        canActivate: [authChecker],
      },
      {
        path: 'settings',
        component: SettingsComponent,
        canActivate: [authChecker],
      },
      {
        path: 'dashboard',
        component: DashboardComponent,
        canActivate: [authChecker],
      },
      {
        path: 'planner',
        component: PlannerComponent,
        canActivate: [authChecker],
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },
];
